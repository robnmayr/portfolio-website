import * as THREE from 'three'
import { explodable, prepareParts } from './splitParts'

// Takes a loaded model apart for the project window.
//
// The normal way: every named object at the top level of the file is one part and moves as a
// whole, with everything in it. The parts are stacked apart by their height, so that nothing
// overlaps. A file can also say what lies on what: a custom property `layer` (0 = bottom) on
// every part, for models where heights mislead (assets/blender/export-web.py does that).
// With `auto` (for a file without named parts) every separate body moves by itself
// (splitParts.js).
//
// Objects whose name starts with `wires_` are rigid cables between parts. They are no parts
// of their own: they show only while the model is together, as apart they would hang in the
// air.
//
// With named parts the model can also put itself together after loading (`assemble`): from
// apart, the bottom layer stays where it is and the others come down onto it one after the
// other; with the last piece the whole model glides to the middle. A part with a `_wave`
// value per vertex (0..1, e.g. a keyboard's keys from left to right) lands piece by piece, as
// a wave.
//
// Returns null when there is nothing to take apart, else `object` (to be shown instead of the
// given one), `set(k)` (0 = together, 1 = apart) and `apart`, the bounds when fully apart.
// All bounds are in the coordinates of `object` before it is moved.

const GAP = 0.09 // between two layers, as a share of the model's largest side
const SAME_LEVEL = 0.05 // parts whose middles differ by less than this share of the height form one layer

// The assembly, in seconds: from one layer to the next, from the first piece of a layer to its
// last, and what one piece takes to land.
const LAYER_STEP = 0.25
const WAVE = 0.8
const LANDING = 0.7

const isWires = (object) => Boolean(object.userData.name?.startsWith('wires_'))

// The wires show only when the model is neither apart nor still putting itself together.
function wiring(wires) {
  let apart = false
  let assembling = false
  const show = () => wires.forEach((wire) => (wire.visible = !apart && !assembling))
  return {
    setApart: (value) => {
      apart = value
      show()
    },
    setAssembling: (value) => {
      assembling = value
      show()
    },
  }
}

function namedParts(object) {
  let root = object
  // A single wrapper around everything is not a part.
  while (root.children.length === 1 && !root.children[0].isMesh) root = root.children[0]
  const parts = root.children.filter((child) => {
    let has = false
    child.traverse((node) => {
      has ||= Boolean(node.isMesh)
    })
    return has
  })
  // (`userData.name` is set only for names that are in the file; the loader makes up others.)
  return parts.length > 1 && parts.every((part) => part.userData.name) ? parts : null
}

const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10)

// The assembly happens in the vertex shader, so that single keys can move without being
// objects of their own.
function assembly(layers, shift) {
  const time = { value: 0 }
  const settle = { value: 0 } // when the last piece sets off
  const materials = new Set()
  let begin = -LAYER_STEP
  let below = 0 // the latest start of a piece that moves, in the layers underneath
  layers.forEach((layer) => {
    const meshes = []
    for (const { part } of layer.items) {
      part.traverse((mesh) => {
        if (mesh.isMesh) meshes.push(mesh)
      })
    }
    // Whatever lands as a whole would pass through pieces underneath that have not set off
    // yet. (A wave does not: it reaches each place after the wave below it.)
    const whole = meshes.some((mesh) => !mesh.geometry.attributes._wave)
    begin = Math.max(begin + LAYER_STEP, whole ? below : 0)
    for (const mesh of meshes) {
      const count = mesh.geometry.attributes.position.count
      const wave = mesh.geometry.attributes._wave
      // Both heights in the mesh's own coordinates: how far above the bottom layer this one
      // starts, and how far below its place the bottom layer waits.
      const toMesh = new THREE.Matrix3().setFromMatrix4(mesh.matrixWorld.clone().invert())
      const drop = new THREE.Vector3(0, layer.lift, 0).applyMatrix3(toMesh)
      const glide = new THREE.Vector3(0, shift, 0).applyMatrix3(toMesh)
      const drops = new Float32Array(count * 3)
      const glides = new Float32Array(count * 3)
      const starts = new Float32Array(count)
      for (let i = 0; i < count; i++) {
        drop.toArray(drops, i * 3)
        glide.toArray(glides, i * 3)
        starts[i] = begin + (wave ? wave.getX(i) * WAVE : 0)
        settle.value = Math.max(settle.value, starts[i])
        if (layer.lift > 0) below = Math.max(below, starts[i])
      }
      mesh.geometry.setAttribute('aDrop', new THREE.BufferAttribute(drops, 3))
      mesh.geometry.setAttribute('aGlide', new THREE.BufferAttribute(glides, 3))
      mesh.geometry.setAttribute('aStart', new THREE.BufferAttribute(starts, 1))
      mesh.frustumCulled = false
      for (const material of [mesh.material].flat()) materials.add(material)
    }
  })
  materials.forEach((material) => {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uAssemble = time
      shader.uniforms.uSettle = settle
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          attribute vec3 aDrop;
          attribute vec3 aGlide;
          attribute float aStart;
          uniform float uAssemble;
          uniform float uSettle;
          float landed(float start) {
            float t = clamp((uAssemble - start) / ${LANDING.toFixed(3)}, 0.0, 1.0);
            return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
          }`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          transformed += aDrop * (1.0 - landed(aStart)) - aGlide * (1.0 - landed(uSettle));`,
        )
    }
    material.customProgramCacheKey = () => 'assemble'
  })
  return {
    seconds: settle.value + LANDING,
    // Returns how far the model as a whole has come to the middle (0..1).
    set: (seconds) => {
      time.value = seconds
      return ease(Math.min(Math.max((seconds - settle.value) / LANDING, 0), 1))
    },
  }
}

function byParts(object, named) {
  const parts = named.filter((part) => !isWires(part))
  const wires = wiring(named.filter(isWires))
  object.updateMatrixWorld(true)
  const bounds = new THREE.Box3().setFromObject(object)
  const size = bounds.getSize(new THREE.Vector3())
  const largest = Math.max(size.x, size.y, size.z)
  const stated = parts.every((part) => Number.isFinite(part.userData.layer))
  const items = parts
    .map((part) => ({ part, box: new THREE.Box3().setFromObject(part) }))
    .map((item) => ({ ...item, middle: stated ? item.part.userData.layer : (item.box.min.y + item.box.max.y) / 2 }))
    .sort((a, b) => a.middle - b.middle)

  const layers = []
  for (const item of items) {
    const layer = layers.at(-1)
    if (layer && item.middle - layer.middle < (stated ? 0.5 : size.y * SAME_LEVEL)) layer.items.push(item)
    else layers.push({ middle: item.middle, items: [item] })
  }
  // Each layer is lifted until it clears the one below.
  let top = -Infinity
  for (const layer of layers) {
    const low = Math.min(...layer.items.map((item) => item.box.min.y))
    const high = Math.max(...layer.items.map((item) => item.box.max.y))
    layer.lift = Math.max(0, top + largest * GAP - low)
    top = high + layer.lift
  }
  if (layers.length < 2) return null
  // Spread around the middle, so the model does not wander off upwards.
  const shift = layers.at(-1).lift / 2

  const apart = new THREE.Box3()
  const moves = layers.flatMap((layer) =>
    layer.items.map(({ part, box }) => {
      const lift = layer.lift - shift
      apart.union(box.clone().translate(new THREE.Vector3(0, lift, 0)))
      // The lift is up in the world; the part's position is in its parent's coordinates.
      const world = part.getWorldPosition(new THREE.Vector3())
      world.y += lift
      const home = part.position.clone()
      const away = part.parent.worldToLocal(world)
      return { part, home, away }
    }),
  )
  const assemble = assembly(layers, shift)
  // It starts apart (the assembly's time is 0), unless the caller sets it to its end at once.
  wires.setAssembling(true)
  return {
    object,
    apart,
    set: (k) => {
      moves.forEach(({ part, home, away }) => part.position.lerpVectors(home, away, k))
      wires.setApart(k > 0)
    },
    assemble: {
      seconds: assemble.seconds,
      set: (seconds) => {
        const settled = assemble.set(seconds)
        wires.setAssembling(seconds < assemble.seconds)
        return settled
      },
    },
  }
}

function byBodies(object) {
  object.updateMatrixWorld(true)
  const group = new THREE.Group()
  const geometries = []
  const materials = new Set()
  object.traverse((node) => {
    if (!node.isMesh) return
    // All bodies in the same coordinates.
    const geometry = node.geometry.clone().applyMatrix4(node.matrixWorld)
    node.geometry.dispose()
    const mesh = new THREE.Mesh(geometry, node.material)
    mesh.frustumCulled = false
    geometries.push(geometry)
    for (const material of [node.material].flat()) materials.add(material)
    group.add(mesh)
  })
  if (!geometries.length) return null
  const box = new THREE.Box3()
  for (const geometry of geometries) {
    geometry.computeBoundingBox()
    box.union(geometry.boundingBox)
  }
  const apart = prepareParts(geometries, box, THREE.BufferAttribute)
  const uniform = { value: 0 }
  materials.forEach((material) => explodable(material, uniform))
  return {
    object: group,
    apart,
    set: (k) => {
      uniform.value = k
    },
  }
}

export function explodeModel(object, auto) {
  const parts = namedParts(object)
  if (parts) return byParts(object, parts)
  return auto ? byBodies(object) : null
}
