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
// With named parts the model can also put itself together after loading (`assemble`): from
// apart, layer by layer from the bottom. A part with a `_wave` value per vertex (0..1, e.g. a
// keyboard's keys from left to right) lands piece by piece, as a wave.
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

// The assembly happens in the vertex shader, so that single keys can move without being
// objects of their own.
function assembly(layers, shift) {
  const time = { value: 0 }
  const materials = new Set()
  layers.forEach((layer, number) => {
    for (const { part } of layer.items) {
      part.traverse((mesh) => {
        if (!mesh.isMesh) return
        const count = mesh.geometry.attributes.position.count
        const wave = mesh.geometry.attributes._wave
        // How far above (or below) its place the layer starts, in the mesh's own coordinates.
        const lift = new THREE.Vector3(0, layer.lift - shift, 0).applyMatrix3(
          new THREE.Matrix3().setFromMatrix4(mesh.matrixWorld.clone().invert()),
        )
        const offsets = new Float32Array(count * 3)
        const starts = new Float32Array(count)
        for (let i = 0; i < count; i++) {
          lift.toArray(offsets, i * 3)
          starts[i] = number * LAYER_STEP + (wave ? wave.getX(i) * WAVE : 0)
        }
        mesh.geometry.setAttribute('aAssemble', new THREE.BufferAttribute(offsets, 3))
        mesh.geometry.setAttribute('aStart', new THREE.BufferAttribute(starts, 1))
        mesh.frustumCulled = false
        for (const material of [mesh.material].flat()) materials.add(material)
      })
    }
  })
  materials.forEach((material) => {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uAssemble = time
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute vec3 aAssemble;\nattribute float aStart;\nuniform float uAssemble;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          float landed = clamp((uAssemble - aStart) / ${LANDING.toFixed(3)}, 0.0, 1.0);
          transformed += aAssemble * (1.0 - landed * landed * landed * (landed * (landed * 6.0 - 15.0) + 10.0));`,
        )
    }
    material.customProgramCacheKey = () => 'assemble'
  })
  return {
    seconds: (layers.length - 1) * LAYER_STEP + WAVE + LANDING,
    set: (seconds) => {
      time.value = seconds
    },
  }
}

function byParts(object, parts) {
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
  return {
    object,
    apart,
    set: (k) => moves.forEach(({ part, home, away }) => part.position.lerpVectors(home, away, k)),
    assemble: assembly(layers, shift),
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
