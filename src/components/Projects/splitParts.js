import { Vector3 } from 'three'

// Splits a model into its separate bodies, whatever way it was exported (parts merged by
// material included): vertices at the same place are joined, and what hangs together through
// triangles is one part. Instead of cutting the meshes apart, every vertex is told where its
// part goes when the model is taken apart (`aOffset`) and how late it starts (`aDelay`); the
// vertex shader does the moving, so it costs nothing per frame.
function partsOf(geometry, grain) {
  const position = geometry.attributes.position
  const count = position.count
  const index = geometry.index?.array
  const parent = new Int32Array(count)
  for (let i = 0; i < count; i++) parent[i] = i
  const find = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]]
    return i
  }
  const join = (a, b) => {
    parent[find(a)] = find(b)
  }

  // Vertices at the same place: a small hash table over their rounded coordinates.
  let size = 1
  while (size < count * 2) size *= 2
  const table = new Int32Array(size).fill(-1)
  const q = new Int32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const x = (q[i * 3] = Math.round(position.getX(i) / grain))
    const y = (q[i * 3 + 1] = Math.round(position.getY(i) / grain))
    const z = (q[i * 3 + 2] = Math.round(position.getZ(i) / grain))
    let at = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & (size - 1)
    for (;;) {
      const other = table[at]
      if (other < 0) {
        table[at] = i
        break
      }
      if (q[other * 3] === x && q[other * 3 + 1] === y && q[other * 3 + 2] === z) {
        join(i, other)
        break
      }
      at = (at + 1) & (size - 1)
    }
  }
  const corners = index ? index.length : count
  for (let i = 0; i + 2 < corners; i += 3) {
    const a = index ? index[i] : i
    join(a, index ? index[i + 1] : i + 1)
    join(a, index ? index[i + 2] : i + 2)
  }

  const ids = new Int32Array(count).fill(-1)
  const partOfVertex = new Int32Array(count)
  const boxes = []
  for (let i = 0; i < count; i++) {
    const root = find(i)
    if (ids[root] < 0) {
      ids[root] = boxes.length
      boxes.push([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity])
    }
    const part = (partOfVertex[i] = ids[root])
    const box = boxes[part]
    const x = position.getX(i)
    const y = position.getY(i)
    const z = position.getZ(i)
    if (x < box[0]) box[0] = x
    if (y < box[1]) box[1] = y
    if (z < box[2]) box[2] = z
    if (x > box[3]) box[3] = x
    if (y > box[4]) box[4] = y
    if (z > box[5]) box[5] = z
  }
  return { partOfVertex, boxes }
}

// How far the parts go apart, as a share of the model's largest side.
const SPREAD = 0.55

// Adds `aOffset` and `aDelay` to every geometry (all already in the same coordinates, their
// bounds given as `box`) and returns the box of the taken-apart model. The parts move up and
// down according to their height (an exploded view keeps the order of the layers), and a
// little to the sides; they start one after another from left to right.
export function prepareParts(geometries, box, Attribute) {
  const size = box.getSize(new Vector3())
  const center = box.getCenter(new Vector3())
  const largest = Math.max(size.x, size.y, size.z)
  const factor = {
    x: 0.08,
    y: Math.min(14, Math.max(0.35, (SPREAD * largest) / Math.max(size.y, largest * 0.01) - 1)),
    z: 0.08,
  }
  const apart = box.clone()
  const point = new Vector3()

  for (const geometry of geometries) {
    const { partOfVertex, boxes } = partsOf(geometry, largest * 2e-5)
    const moves = boxes.map((b) => {
      const offset = [
        ((b[0] + b[3]) / 2 - center.x) * factor.x,
        ((b[1] + b[4]) / 2 - center.y) * factor.y,
        ((b[2] + b[5]) / 2 - center.z) * factor.z,
      ]
      apart.expandByPoint(point.set(b[0] + offset[0], b[1] + offset[1], b[2] + offset[2]))
      apart.expandByPoint(point.set(b[3] + offset[0], b[4] + offset[1], b[5] + offset[2]))
      return { offset, delay: ((b[0] + b[3]) / 2 - box.min.x) / (size.x || 1) }
    })
    const offsets = new Float32Array(partOfVertex.length * 3)
    const delays = new Float32Array(partOfVertex.length)
    partOfVertex.forEach((part, i) => {
      offsets.set(moves[part].offset, i * 3)
      delays[i] = moves[part].delay
    })
    geometry.setAttribute('aOffset', new Attribute(offsets, 3))
    geometry.setAttribute('aDelay', new Attribute(delays, 1))
  }
  return apart
}

// Makes a material move its vertices apart by `uExplode` (0 = together, 1 = apart).
export function explodable(material, uniform) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uExplode = uniform
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aOffset;\nattribute float aDelay;\nuniform float uExplode;')
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float part = clamp(uExplode * 1.6 - aDelay * 0.6, 0.0, 1.0);
        transformed += aOffset * part * part * (3.0 - 2.0 * part);`,
      )
  }
  material.customProgramCacheKey = () => 'explode'
}
