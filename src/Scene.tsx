import { Environment as DreiEnvironment, Sky, OrbitControls } from '@react-three/drei';
import { Physics } from '@react-three/rapier';
import { Car } from './components/Car';
import { Environment } from './components/Environment';
import { useStore } from './store';

export function Scene() {
  const hasStarted = useStore((state) => state.hasStarted);

  return (
    <>
      <ambientLight intensity={0.5} color="#2d1b4d" />
      <directionalLight
        castShadow
        position={[20, 40, 20]}
        intensity={1.2}
        color="#ffedd5"
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
      />
      <pointLight position={[0, 10, 0]} intensity={100} color="#00ffff" distance={20} />

      {!hasStarted && (
        <OrbitControls 
          autoRotate 
          autoRotateSpeed={0.5} 
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 3}
        />
      )}

      <Physics gravity={[0, -20, 0]}>
        <Environment />
        {hasStarted && <Car position={[0, 2, 0]} />}
      </Physics>
      
      {/* Tiny bit of global contact shadow for polish */}
      {/* <ContactShadows position={[0, 0.01, 0]} opacity={0.4} scale={100} blur={2} far={10} /> */}
    </>
  );
}
