import { CuboidCollider } from '@react-three/rapier';
import { Text } from '@react-three/drei';
import { useStore } from '../store';
import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PortfolioAreaProps {
  id: string;
  position: [number, number, number];
  title: string;
  color?: string;
  size?: [number, number, number];
}

export function PortfolioArea({ id, position, title, color = "#3b82f6", size = [4, 2, 4] }: PortfolioAreaProps) {
  const setActiveSection = useStore((state) => state.setActiveSection);
  const activeSection = useStore((state) => state.activeSection);
  const [isHovered, setIsHovered] = useState(false);
  const markerRef = useRef<THREE.Group>(null);
  
  const isActive = activeSection === id;

  useFrame((state) => {
    if (markerRef.current) {
        markerRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2 + 1;
        markerRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      {/* Trigger Area */}
      <CuboidCollider
        args={[size[0] / 2, size[1] / 2, size[2] / 2]}
        sensor
        onIntersectionEnter={(e) => {
            if(e.other.rigidBodyObject?.name === 'car' || true) { // We can tag the car later if needed Let's just trigger on anything for now or assume player
                setActiveSection(id);
                setIsHovered(true);
            }
        }}
        onIntersectionExit={() => {
            setActiveSection(null);
            setIsHovered(false);
        }}
      />
      
      {/* Visual Marker */}
      <group ref={markerRef}>
        <mesh castShadow receiveShadow>
            <octahedronGeometry args={[0.5]} />
            <meshStandardMaterial 
                color={isActive ? "#10b981" : color} 
                emissive={isActive ? "#10b981" : color} 
                emissiveIntensity={isActive ? 2 : 0.5} 
                wireframe={!isHovered}
            />
        </mesh>
        
        {/* Hologram text */}
        <Text
            position={[0, 1.2, 0]}
            fontSize={0.4}
            color={isActive ? "#10b981" : "#ffffff"}
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
        >
            {title}
        </Text>
      </group>
      
      {/* Area Boundary Visual */}
      <mesh position={[0, -size[1]/2 + 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[size[0], size[2]]} />
        <meshBasicMaterial color={color} transparent opacity={isHovered ? 0.3 : 0.1} />
      </mesh>
    </group>
  );
}
