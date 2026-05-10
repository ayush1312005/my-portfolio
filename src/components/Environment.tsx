import { RigidBody } from '@react-three/rapier';
import { PortfolioArea } from './PortfolioArea';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export function Environment() {
    return (
        <group>
            {/* Main Desk / Floor */}
            <RigidBody type="fixed" friction={0.5}>
                <mesh receiveShadow position={[0, -0.5, 0]}>
                    <boxGeometry args={[100, 1, 100]} />
                    <meshStandardMaterial color="#1a1c2c" roughness={0.9} />
                </mesh>
            </RigidBody>

            {/* Glowing Grid Floor */}
            <gridHelper args={[100, 100, '#ffffff', '#ffffff']} position={[0, 0.01, 0]} material-opacity={0.05} material-transparent={true} />

            {/* Walls (Desk Boundaries) */}
            <RigidBody type="fixed">
                 <mesh receiveShadow position={[0, 2, -50]}>
                    <boxGeometry args={[100, 5, 1]} />
                    <meshStandardMaterial color="#3e2723" />
                </mesh>
                <mesh receiveShadow position={[0, 2, 50]}>
                    <boxGeometry args={[100, 5, 1]} />
                    <meshStandardMaterial color="#3e2723" />
                </mesh>
                <mesh receiveShadow position={[-50, 2, 0]}>
                    <boxGeometry args={[1, 5, 100]} />
                    <meshStandardMaterial color="#3e2723" />
                </mesh>
                <mesh receiveShadow position={[50, 2, 0]}>
                    <boxGeometry args={[1, 5, 100]} />
                    <meshStandardMaterial color="#3e2723" />
                </mesh>
            </RigidBody>

            {/* Ramps */}
            <RigidBody type="fixed" colliders="trimesh" position={[-20, 0, -10]}>
                <mesh castShadow receiveShadow>
                     <meshStandardMaterial color="#d4a373" />
                     {/* create a wedge shape */}
                     <bufferGeometry onUpdate={(self) => self.computeVertexNormals()}>
                        <float32BufferAttribute 
                            attach="attributes-position"
                            args={[new Float32Array([
                                // Base
                                -2, 0, 4,
                                2, 0, 4,
                                -2, 0, -4,
                                2, 0, -4,
                                
                                // Ramp front
                                -2, 0, 4,
                                2, 0, 4,
                                -2, 2, -4,
                                2, 2, -4,
                                
                                // Back
                                -2, 0, -4,
                                2, 0, -4,
                                -2, 2, -4,
                                2, 2, -4,

                                // Side Left
                                -2, 0, 4,
                                -2, 0, -4,
                                -2, 2, -4,

                                // Side Right
                                2, 0, 4,
                                2, 0, -4,
                                2, 2, -4
                            ]), 3]} 
                        />
                         <bufferAttribute
                            attach="index"
                            args={[new Uint16Array([
                                // Base
                                0, 2, 1, 1, 2, 3,
                                // Ramp
                                4, 5, 6, 5, 7, 6,
                                // Back
                                8, 9, 10, 9, 11, 10,
                                // Left
                                12, 13, 14,
                                // Right
                                15, 17, 16
                            ]), 1]}
                        />
                     </bufferGeometry>
                </mesh>
            </RigidBody>

            <RigidBody type="fixed" colliders="trimesh" position={[15, 0, -25]} rotation={[0, -Math.PI/4, 0]}>
                <mesh castShadow receiveShadow>
                     <meshStandardMaterial color="#d4a373" />
                     <bufferGeometry onUpdate={(self) => self.computeVertexNormals()}>
                        <float32BufferAttribute attach="attributes-position" args={[new Float32Array([-2,0,4, 2,0,4, -2,0,-4, 2,0,-4, -2,0,4, 2,0,4, -2,4,-4, 2,4,-4, -2,0,-4, 2,0,-4, -2,4,-4, 2,4,-4, -2,0,4, -2,0,-4, -2,4,-4, 2,0,4, 2,0,-4, 2,4,-4]), 3]} />
                         <bufferAttribute attach="index" args={[new Uint16Array([0,2,1, 1,2,3, 4,5,6, 5,7,6, 8,9,10, 9,11,10, 12,13,14, 15,17,16]), 1]} />
                     </bufferGeometry>
                </mesh>
            </RigidBody>

            {/* Interactive Physics Objects */}
            {/* Box Stack */}
            {Array.from({ length: 3 }).map((_, i) => (
                Array.from({ length: 3 }).map((_, j) => (
                    Array.from({ length: 3 }).map((_, k) => {
                        const colors = ['#ff6b6b', '#48dbfb', '#1dd1a1', '#feca57'];
                        const color = colors[(i + j + k) % colors.length];
                        return (
                        <RigidBody key={`box-${i}-${j}-${k}`} position={[-15 + i*1.1, 0.5 + j*1.1, 15 + k*1.1]} mass={0.5}>
                             <mesh castShadow receiveShadow>
                                <boxGeometry args={[1, 1, 1]} />
                                <meshStandardMaterial color={color} roughness={0.6} />
                            </mesh>
                        </RigidBody>
                        );
                    })
                ))
            ))}

            {/* Bowling Pins */}
             {Array.from({ length: 4 }).map((_, row) => (
                Array.from({ length: 4 - row }).map((_, col) => {
                    const z = 30 + row * 1.5;
                    const x = 20 + col * 1.5 - (3 - row) * 0.75;
                    return (
                        <RigidBody key={`pin-${row}-${col}`} position={[x, 1, z]} colliders="hull" mass={0.2}>
                            <mesh castShadow receiveShadow position={[0, -0.5, 0]}>
                                <cylinderGeometry args={[0.3, 0.5, 2, 16]} />
                                <meshStandardMaterial color="#ffffff" roughness={0.1} />
                            </mesh>
                             <mesh castShadow receiveShadow position={[0, 0.8, 0]}>
                                <sphereGeometry args={[0.4, 16, 16]} />
                                <meshStandardMaterial color="#ffffff" roughness={0.1} />
                            </mesh>
                             <mesh castShadow receiveShadow position={[0, 0.4, 0]}>
                                <cylinderGeometry args={[0.35, 0.35, 0.2, 16]} />
                                <meshStandardMaterial color="#ef4444" roughness={0.1} />
                            </mesh>
                        </RigidBody>
                    );
                })
             ))}

            {/* Portfolio Zones */}
            <PortfolioArea id="about" position={[0, 0, -20]} title="About Me" color="#3b82f6" />
            <PortfolioArea id="projects" position={[-30, 0, -30]} title="Arcade Zone" color="#ff6b6b" size={[8, 3, 8]} />
            <PortfolioArea id="ai_lab" position={[30, 0, 0]} title="AI Lab" color="#a855f7" />
            <PortfolioArea id="cinema" position={[-30, 0, 30]} title="Cinema Hall" color="#3b82f6" />
            <PortfolioArea id="trophies" position={[20, 0, 20]} title="Trophies" color="#feca57" />

            {/* Decorative Props */}
            {/* Books */}
            <RigidBody type="fixed" position={[20, 1.5, -20]} rotation={[0, 0.2, 0]}>
                <mesh castShadow receiveShadow>
                    <boxGeometry args={[6, 3, 4]} />
                    <meshStandardMaterial color="#1e3a8a" />
                </mesh>
            </RigidBody>
             <RigidBody type="fixed" position={[20, 4, -20]} rotation={[0, -0.1, 0]}>
                <mesh castShadow receiveShadow>
                    <boxGeometry args={[5.5, 2, 4.5]} />
                    <meshStandardMaterial color="#7f1d1d" />
                </mesh>
            </RigidBody>

            {/* A Pencil */}
            <RigidBody type="fixed" position={[-10, 0.5, 15]} rotation={[0, Math.PI / 3, Math.PI / 2]}>
                <mesh castShadow receiveShadow>
                    <cylinderGeometry args={[0.3, 0.3, 15, 6]} />
                    <meshStandardMaterial color="#fbbf24" roughness={0.7} />
                </mesh>
            </RigidBody>

            {/* Eraser */}
            <RigidBody position={[-8, 0.5, 10]} mass={2}>
                 <mesh castShadow receiveShadow>
                    <boxGeometry args={[2, 1, 4]} />
                    <meshStandardMaterial color="#f472b6" roughness={0.9} />
                </mesh>
            </RigidBody>

            {/* Traffic Cones */}
            {Array.from({ length: 5 }).map((_, i) => (
                 <RigidBody key={`cone-${i}`} position={[-20 + i * 2, 0.5, 5]} colliders="hull" mass={0.1}>
                    <mesh castShadow receiveShadow>
                        <coneGeometry args={[0.4, 1.2, 16]} />
                        <meshStandardMaterial color="#ff7f50" roughness={0.3} />
                    </mesh>
                    <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
                        {/* White stripe */}
                        <cylinderGeometry args={[0.31, 0.35, 0.3, 16]} />
                        <meshStandardMaterial color="#ffffff" roughness={0.3} />
                    </mesh>
                </RigidBody>
            ))}

            {/* Cardboard Boxes Wall */}
            {Array.from({ length: 5 }).map((_, i) => (
                 Array.from({ length: 2 }).map((_, j) => (
                    <RigidBody key={`cardboard-${i}-${j}`} position={[10 + i * 1.5, 0.75 + j * 1.5, -15]} mass={0.3}>
                        <mesh castShadow receiveShadow>
                            <boxGeometry args={[1.4, 1.4, 1.4]} />
                            <meshStandardMaterial color="#d4a373" roughness={0.9} />
                        </mesh>
                    </RigidBody>
                 ))
            ))}

            {/* Coffee Mug (Giant relative to car) */}
             <RigidBody type="fixed" position={[35, 0, 35]}>
                <mesh castShadow receiveShadow position={[0, 4, 0]}>
                    <cylinderGeometry args={[4, 4, 8, 32]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.2} />
                </mesh>
                {/* Handle */}
                <mesh castShadow receiveShadow position={[-4, 4, 0]} rotation={[0, 0, Math.PI / 2]}>
                    <torusGeometry args={[2, 0.5, 16, 32]} />
                    <meshStandardMaterial color="#ffffff" roughness={0.2} />
                </mesh>
            </RigidBody>

        </group>
    );
}
