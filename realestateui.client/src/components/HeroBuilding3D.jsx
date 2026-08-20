import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function useScrollOrbit(progressRef, groupRef, options = {}) {
  const {
    rotationFrom = -0.55,
    rotationSpan = 1.5,
    yFrom = -0.7,
    ySpan = -0.8,
    zFrom = 10,
    zSpan = -2.2,
    lookAt = [0, 1.5, 0],
  } = options;

  useFrame((state) => {
    if (!groupRef.current) return;
    const progress = progressRef.current || 0;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      rotationFrom + progress * rotationSpan,
      0.05,
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      yFrom + progress * ySpan,
      0.05,
    );
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, zFrom + progress * zSpan, 0.04);
    state.camera.lookAt(...lookAt);
  });
}

function ProceduralTower({ progressRef }) {
  const groupRef = useRef();
  const floors = useMemo(() => Array.from({ length: 22 }, (_, index) => index), []);
  useScrollOrbit(progressRef, groupRef);

  return (
    <group ref={groupRef} position={[0, -0.7, 0]} rotation={[0, -0.55, 0]}>
      <mesh position={[0, 3.4, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.15, 8.3, 2.15]} />
        <meshPhysicalMaterial color="#77746d" metalness={0.4} roughness={0.3} />
      </mesh>

      {floors.map((floor) => {
        const y = -0.45 + floor * 0.36;
        return (
          <group key={floor}>
            <mesh position={[0, y, 1.086]}>
              <boxGeometry args={[2.75, 0.17, 0.025]} />
              <meshStandardMaterial
                color={floor % 3 === 0 ? '#d9bd82' : '#718081'}
                emissive={floor % 3 === 0 ? '#8f6b33' : '#263839'}
                emissiveIntensity={0.8}
              />
            </mesh>
            <mesh position={[1.586, y, 0]} rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[1.8, 0.17, 0.025]} />
              <meshStandardMaterial color="#718081" emissive="#263839" emissiveIntensity={0.65} />
            </mesh>
          </group>
        );
      })}

      <mesh position={[0, 7.62, 0]}>
        <boxGeometry args={[2.55, 0.34, 1.7]} />
        <meshStandardMaterial color="#a99b88" metalness={0.55} roughness={0.28} />
      </mesh>

      <mesh position={[0, -0.82, 0]} receiveShadow>
        <cylinderGeometry args={[3.7, 4.5, 0.3, 6]} />
        <meshStandardMaterial color="#454841" roughness={0.9} />
      </mesh>
    </group>
  );
}

function GlbTower({ progressRef, url }) {
  const groupRef = useRef();
  const { scene } = useGLTF(url);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  useScrollOrbit(progressRef, groupRef, {
    rotationFrom: 0.2,
    rotationSpan: Math.PI * 0.7,
    yFrom: -1.1,
    ySpan: -0.4,
    zFrom: 9,
    zSpan: -2,
    lookAt: [0, 1.2, 0],
  });

  return (
    <group ref={groupRef} position={[0, -1.1, 0]} scale={1.15}>
      <primitive object={cloned} />
    </group>
  );
}

export default function HeroBuilding3D({ progressRef, modelUrl = '/models/building.glb' }) {
  const [hasModel, setHasModel] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(modelUrl, { method: 'HEAD' })
      .then((response) => {
        if (!cancelled) setHasModel(response.ok);
      })
      .catch(() => {
        if (!cancelled) setHasModel(false);
      });
    return () => {
      cancelled = true;
    };
  }, [modelUrl]);

  return (
    <Canvas
      dpr={[1, 1.6]}
      shadows
      camera={{ position: [5.2, 3.3, 10], fov: 38 }}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#171a18']} />
      <fog attach="fog" args={['#171a18', 9, 22]} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 9, 5]} intensity={3.2} color="#f2ddba" castShadow />
      <pointLight position={[-5, 2, 3]} intensity={2.2} color="#8da3a0" />
      <Suspense fallback={null}>
        {hasModel ? (
          <GlbTower progressRef={progressRef} url={modelUrl} />
        ) : (
          <ProceduralTower progressRef={progressRef} />
        )}
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
