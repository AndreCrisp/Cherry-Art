import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { CubicBezierCurve3, SphereGeometry, Vector3, MathUtils } from 'three'

const left = new Vector3(-0.84, -0.24, 0.18)
const right = new Vector3(0.79, -0.37, -0.06)
const joint = new Vector3(0.22, 1.58, 0.01)

function Fruit({ center, scale, segments, rotation }) {
  const geometry = useMemo(() => {
    const shape = new SphereGeometry(1, segments, segments)
    const points = shape.attributes.position

    for (let i = 0; i < points.count; i++) {
      const x = points.getX(i)
      const y = points.getY(i)
      const z = points.getZ(i)
      const radius = 1 + 0.14 * y + 0.035 * x
      const dimple = Math.max(0, (y - 0.74) / 0.26) ** 2 * 0.22
      points.setXYZ(i, x * radius, y - dimple + 0.032 * x, z * radius)
    }

    shape.computeVertexNormals()
    return shape
  }, [segments])

  return (
    <mesh geometry={geometry} position={center} scale={scale} rotation={rotation}>
      <meshPhysicalMaterial color="#a00c18" roughness={0.22} clearcoat={1} clearcoatRoughness={0.14} metalness={0.08} />
    </mesh>
  )
}

function Sculpture({ hero, motion, compact, pointer }) {
  const group = useRef(null)
  const stems = useMemo(() => [
    new CubicBezierCurve3(
      left.clone().add(new Vector3(0.05, 0.64, 0)), new Vector3(-0.47, 0.87, 0.26),
      new Vector3(0.44, 1.06, 0.04), joint,
    ),
    new CubicBezierCurve3(
      right.clone().add(new Vector3(0, 0.58, 0)), new Vector3(0.55, 0.74, -0.20),
      new Vector3(0.94, 1.31, -0.15), joint,
    ),
    new CubicBezierCurve3(joint, new Vector3(0.02, 1.64, 0.04), new Vector3(-0.15, 1.72, 0.13), new Vector3(-0.28, 1.86, 0.19)),
  ], [])

  useFrame(({ clock }, delta) => {
    if (!motion) return
    const t = clock.elapsedTime
    const scroll = Math.max(-1, Math.min(0, (hero.current?.getBoundingClientRect().top || 0) / 800))
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, Math.sin(t * 0.58) * 0.24 + pointer.current.x * 0.3, 3, delta)
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, pointer.current.y * 0.14 + scroll * 0.22, 3, delta)
    group.current.rotation.z = -0.18 + Math.sin(t * 0.85) * 0.07
    group.current.position.y = -0.24 + Math.sin(t * 1.16) * 0.13 + scroll * 0.28
  })

  return (
    <group ref={group} rotation={[0, 0, -0.18]} position={[0, -0.24, 0]}>
      <Fruit center={left} scale={[0.84, 0.86, 0.79]} rotation={[0, 0, -0.08]} segments={compact ? 32 : 64} />
      <Fruit center={right} scale={[0.77, 0.81, 0.74]} rotation={[0, 0, 0.15]} segments={compact ? 32 : 64} />
      {stems.map((stem, index) => (
        <mesh key={index}>
          <tubeGeometry args={[stem, compact ? 24 : 48, index === 2 ? 0.053 : 0.042, 8, false]} />
          <meshStandardMaterial color={index === 2 ? '#574320' : '#4e5a26'} roughness={0.47} />
        </mesh>
      ))}
    </group>
  )
}

export default function Cherry3D({ hero, motion, visible, compact, pointer, fallback }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.3], fov: 39 }}
      frameloop={visible && motion ? 'always' : 'demand'}
      dpr={[1, compact ? 1.25 : 1.7]}
      gl={{ alpha: true, powerPreference: 'low-power' }}
      fallback={fallback}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[-4, 5, 5]} intensity={2.65} />
      <Environment resolution={compact ? 64 : 128}>
        <Lightformer intensity={4} position={[-3, 4, 3]} scale={[3, 5, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={2} position={[4, 1, -3]} scale={[2, 6, 1]} target={[0, 0, 0]} />
        <Lightformer intensity={1.4} position={[2, -3, 3]} scale={[3, 2, 1]} target={[0, 0, 0]} />
      </Environment>
      <Sculpture hero={hero} motion={motion} compact={compact} pointer={pointer} />
    </Canvas>
  )
}
