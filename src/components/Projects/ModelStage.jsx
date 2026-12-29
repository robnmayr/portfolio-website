import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { explodable, prepareParts } from './splitParts'
import styles from './ProjectStack.module.css'

// The project's 3D model on the front card, in motion: it puts itself together from its
// parts when it comes into view, comes apart while the pointer is over it, and turns a
// little after the pointer. Works for any GLB (see splitParts.js).
const FOV = 30
const ELEVATION = 34 // degrees above the horizon, unless project.md says otherwise
const TURN = 22 // degrees the model turns to each side after the pointer
const ASSEMBLE = 1.8 // seconds
const MARGIN = 0.98

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// The camera distance from which the box fills the view, looking from `direction`.
function fitDistance(box, direction, aspect, margin) {
  const center = box.getCenter(new THREE.Vector3())
  const right = new THREE.Vector3(0, 1, 0).cross(direction).normalize()
  const up = direction.clone().cross(right)
  const tanY = Math.tan(THREE.MathUtils.degToRad(FOV) / 2)
  const tanX = tanY * aspect
  let distance = 0
  const corner = new THREE.Vector3()
  for (let i = 0; i < 8; i++) {
    corner
      .set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z)
      .sub(center)
    const near = corner.dot(direction)
    distance = Math.max(distance, Math.abs(corner.dot(right)) / tanX + near, Math.abs(corner.dot(up)) / tanY + near)
  }
  return distance * margin
}

// Without `motionRef` the model moves by itself (the folder cards): it assembles when it comes
// into view. With it, the caller says how far apart (`explode`, 0 to 1) and how turned
// (`turn`, -1 to 1) it is, whether it is `shown` at all, and calls the `wake` set here after
// a change (ProjectStage drives it with the scroll position).
export default function ModelStage({ src, active, view, label, onReady, motionRef, margin = MARGIN, className = styles.model }) {
  const hostRef = useRef(null)
  const activeRef = useRef(active)
  const wakeRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const [failed, setFailed] = useState(false)
  activeRef.current = active

  useEffect(() => {
    const host = hostRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    } catch {
      setFailed(true)
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.toneMapping = THREE.NeutralToneMapping
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    const environment = pmrem.fromScene(new RoomEnvironment(), 0.04)
    scene.environment = environment.texture
    // Soft light from all round and one from the side, so that white parts keep their edges.
    scene.environmentIntensity = 0.38
    const sun = new THREE.DirectionalLight(0xffffff, 1.5)
    sun.position.set(-3, 2.5, 1.5)
    scene.add(sun)
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.01, 100)

    const uExplode = { value: reducedMotion ? 0 : 1 }
    const elevation = typeof view?.elevation === 'number' ? view.elevation : ELEVATION
    const azimuth = typeof view?.azimuth === 'number' ? view.azimuth : 0
    let model = null
    let closed = null
    let apart = null
    let frame = 0
    let last = 0
    let visible = false
    let wasShown = false
    // Where the pointer is over the card: whether it is over the model, and how far to the
    // side (-1 to 1).
    const pointer = { over: false, side: 0 }
    let turn = 0
    let assemble = reducedMotion ? 1 : 0 // 0 = in pieces, 1 = together
    let hover = 0

    const direction = new THREE.Vector3()
    const draw = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!model || !width || !height) return
      const size = renderer.getSize(new THREE.Vector2())
      if (size.x !== width || size.y !== height) renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      const open = uExplode.value
      const up = THREE.MathUtils.degToRad(elevation - open * 8)
      const driven = motionRef?.current.turn ?? 0
      const around = THREE.MathUtils.degToRad(azimuth + (turn * (motionRef ? 0.4 : 1) + driven) * TURN)
      direction.set(Math.sin(around) * Math.cos(up), Math.sin(up), Math.cos(around) * Math.cos(up))
      // Fit the box as it is now, between the closed and the taken-apart one. (The turn is
      // made by moving the camera, so the fit follows it.)
      const box = closed.clone()
      box.min.lerp(apart.min, open)
      box.max.lerp(apart.max, open)
      const center = box.getCenter(new THREE.Vector3())
      camera.position.copy(center).addScaledVector(direction, fitDistance(box, direction, camera.aspect, margin))
      camera.lookAt(center)
      renderer.render(scene, camera)
    }

    const tick = (time) => {
      frame = 0
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 1 / 60
      last = time
      const motion = motionRef?.current
      const shown = visible && activeRef.current && (!motion || motion.shown)
      // Coming into view (again): put itself together from the start.
      if (shown && !wasShown && !reducedMotion) assemble = 0
      wasShown = shown
      let busy = false
      if (!reducedMotion) {
        if (motion) assemble = 1
        else if (shown && assemble < 1) {
          assemble = Math.min(1, assemble + dt / ASSEMBLE)
          busy = true
        }
        const hoverTarget = shown && pointer.over ? 1 : 0
        hover += (hoverTarget - hover) * Math.min(1, dt * 5)
        const turnTarget = shown ? pointer.side : 0
        turn += (turnTarget - turn) * Math.min(1, dt * 4)
        if (Math.abs(hoverTarget - hover) > 0.002 || Math.abs(turnTarget - turn) > 0.002) busy = true
        uExplode.value = Math.max(1 - ease(assemble), hover, motion?.explode ?? 0)
      }
      draw()
      if (busy && shown) frame = requestAnimationFrame(tick)
      else last = 0
    }
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }
    wakeRef.current = wake
    if (motionRef) motionRef.current.wake = wake

    const card = host.closest('[data-model-surface], [data-part="body"]')
    const onMove = (event) => {
      if (event.pointerType === 'touch') return
      const box = card.getBoundingClientRect()
      pointer.side = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1))
      pointer.over = event.clientY > host.getBoundingClientRect().top
      wake()
    }
    const onLeave = () => {
      pointer.over = false
      pointer.side = 0
      wake()
    }
    card.addEventListener('pointermove', onMove)
    card.addEventListener('pointerleave', onLeave)

    const seen = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.5
        wake()
      },
      { threshold: [0, 0.5] },
    )
    seen.observe(host)
    const resized = new ResizeObserver(wake)
    resized.observe(host)

    // The model is only fetched once its card is within a screen of the view.
    let disposed = false
    const loader = new GLTFLoader()
    loader.setMeshoptDecoder(MeshoptDecoder)
    const load = () => loader.load(
      src,
      (gltf) => {
        if (disposed) return
        const group = new THREE.Group()
        const geometries = []
        const materials = new Set()
        gltf.scene.updateMatrixWorld(true)
        gltf.scene.traverse((node) => {
          if (!node.isMesh) return
          // All parts in the same coordinates.
          const geometry = node.geometry.clone().applyMatrix4(node.matrixWorld)
          node.geometry.dispose()
          const mesh = new THREE.Mesh(geometry, node.material)
          mesh.frustumCulled = false
          geometries.push(geometry)
          materials.add(node.material)
          group.add(mesh)
        })
        const box = new THREE.Box3()
        for (const geometry of geometries) {
          geometry.computeBoundingBox()
          box.union(geometry.boundingBox)
        }
        const exploded = prepareParts(geometries, box, THREE.BufferAttribute)
        materials.forEach((material) => explodable(material, uExplode))
        const scale = 1 / Math.max(...box.getSize(new THREE.Vector3()).toArray())
        group.scale.setScalar(scale)
        closed = box.clone()
        closed.min.multiplyScalar(scale)
        closed.max.multiplyScalar(scale)
        apart = exploded.clone()
        apart.min.multiplyScalar(scale)
        apart.max.multiplyScalar(scale)
        model = group
        scene.add(group)
        draw()
        onReady?.()
        wake()
      },
      undefined,
      () => {
        if (!disposed) setFailed(true)
      },
    )
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        load()
      },
      { rootMargin: '100% 0px' },
    )
    near.observe(host)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      near.disconnect()
      seen.disconnect()
      resized.disconnect()
      card.removeEventListener('pointermove', onMove)
      card.removeEventListener('pointerleave', onLeave)
      model?.traverse((node) => {
        if (!node.isMesh) return
        node.geometry.dispose()
        node.material.dispose()
      })
      environment.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [src, reducedMotion])

  useEffect(() => wakeRef.current?.(), [active])

  if (failed) return null
  return <div ref={hostRef} className={className} role="img" aria-label={label} />
}
