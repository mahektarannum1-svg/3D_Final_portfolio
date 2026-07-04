import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type ArcPoint = {
  start: [number, number, number];
  end: [number, number, number];
  color: string;
};

const arcs: ArcPoint[] = [
  { start: [0.7, 0.5, 0.2], end: [-0.55, 0.2, 0.65], color: "#5eead4" },
  { start: [-0.2, 0.65, -0.55], end: [0.65, -0.05, 0.45], color: "#38bdf8" },
  { start: [0.15, -0.45, 0.8], end: [-0.72, -0.1, -0.25], color: "#818cf8" },
  { start: [-0.6, 0.4, 0.35], end: [0.42, 0.55, -0.45], color: "#2dd4bf" },
  { start: [0.5, -0.35, -0.55], end: [-0.25, 0.7, 0.35], color: "#60a5fa" },
];

function normalizePoint(point: [number, number, number]) {
  return new THREE.Vector3(...point).normalize().multiplyScalar(1.03);
}

function GlobeArc({ start, end, color }: ArcPoint) {
  const curve = useMemo(() => {
    const startPoint = normalizePoint(start);
    const endPoint = normalizePoint(end);
    const midPoint = startPoint
      .clone()
      .add(endPoint)
      .normalize()
      .multiplyScalar(1.45);

    return new THREE.QuadraticBezierCurve3(startPoint, midPoint, endPoint);
  }, [start, end]);

  const points = useMemo(() => curve.getPoints(48), [curve]);
  const geometry = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(points),
    [points]
  );
  const material = useMemo(
    () => new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85 }),
    [color]
  );
  const line = useMemo(() => new THREE.Line(geometry, material), [geometry, material]);

  return <primitive object={line} />;
}

function ContactGlobeScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.18;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -0.12,
        0.02
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} color="#d9fffb" />
      <pointLight position={[-3, 2, 4]} intensity={2} color="#5eead4" />
      <Stars radius={20} depth={8} count={320} factor={2} fade speed={0.4} />
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            color="#062056"
            emissive="#07334f"
            emissiveIntensity={0.45}
            roughness={0.55}
            metalness={0.15}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.025, 48, 48]} />
          <meshBasicMaterial color="#5eead4" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.14, 64, 64]} />
          <meshBasicMaterial color="#5eead4" transparent opacity={0.08} side={THREE.BackSide} />
        </mesh>
        {arcs.map((arc, index) => (
          <GlobeArc key={`${arc.color}-${index}`} {...arc} />
        ))}
      </group>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI - Math.PI / 3}
      />
    </>
  );
}

const ContactGlobe = () => {
  return (
    <div className="contact-globe" aria-hidden="true">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 45 }} dpr={[1, 1.6]}>
        <ContactGlobeScene />
      </Canvas>
    </div>
  );
};

export default ContactGlobe;
