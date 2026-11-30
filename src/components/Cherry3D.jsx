import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { CubicBezierCurve3, CurvePath, SphereGeometry, Vector3, MathUtils } from 'three'

const left = new Vector3(-0.84, -0.24, 0.18)
const right = new Vector3(0.79, -0.37, -0.06)
const joint = new Vector3(-0.04, 1.58, 0.08)
const stemTip = new Vector3(0.66, 1.30, 0.14)
const stemColor = '#800b12'
const stemTipColor = '#173b26'
const stemRadius = 0.067

function groupStemMaterials(geometry) {
  if (!geometry) return
  const { path, tubularSegments, radialSegments } = geometry.parameters
  const indicesPerRing = radialSegments * 6
  const jointRing = Math.round(tubularSegments * path.curves[0].getLength() / path.getLength())
  const tipStart = jointRing * indicesPerRing
  geometry.clearGroups()
  geometry.addGroup(0, tipStart, 0)
  geometry.addGroup(tipStart, geometry.index.count - tipStart, 1)
}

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
  const [mainStem, branchStem] = useMemo(() => {
    const mainStem = new CurvePath()
    mainStem.add(new CubicBezierCurve3(
      left.clone().add(new Vector3(0.05, 0.64, 0)), new Vector3(-0.67, 0.94, 0.24),
      new Vector3(-0.31, 1.43, 0.12), joint,
    ))
    mainStem.add(new CubicBezierCurve3(
      joint, new Vector3(0.45, 1.85, 0.01), new Vector3(0.76, 1.63, 0.08), stemTip,
    ))

    return [
      mainStem,
      new CubicBezierCurve3(
        right.clone().add(new Vector3(0, 0.58, 0)), new Vector3(0.42, 0.60, -0.16),
        new Vector3(-0.10, 0.99, -0.08), joint,
      ),
    ]
  }, [])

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
      <mesh>
        <tubeGeometry ref={groupStemMaterials} args={[mainStem, compact ? 32 : 64, stemRadius, 10, false]} />
        <meshStandardMaterial attach="material-0" color={stemColor} roughness={0.36} />
        <meshStandardMaterial attach="material-1" color={stemTipColor} roughness={0.36} />
      </mesh>
      <mesh>
        <tubeGeometry args={[branchStem, compact ? 32 : 64, 0.055, 10, false]} />
        <meshStandardMaterial color={stemColor} roughness={0.36} />
      </mesh>
      <mesh position={stemTip}>
        <sphereGeometry args={[stemRadius, 12, 8]} />
        <meshStandardMaterial color={stemTipColor} roughness={0.36} />
      </mesh>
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
