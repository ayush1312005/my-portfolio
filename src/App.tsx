/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Canvas } from '@react-three/fiber';
import { KeyboardControls } from '@react-three/drei';
import { Scene } from './Scene';
import { UI } from './components/UI';

const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'brake', keys: ['ShiftLeft', 'ShiftRight'] },
  { name: 'respawn', keys: ['KeyR'] },
];

export default function App() {
  return (
    <KeyboardControls map={keyboardMap}>
      <div className="w-full h-screen bg-[#1a1c2c] overflow-hidden relative">
        <Canvas shadows camera={{ position: [0, 10, 20], fov: 45 }}>
          <color attach="background" args={['#1a1c2c']} />
          <fog attach="fog" args={['#1a1c2c', 20, 80]} />
          <Scene />
        </Canvas>
        
        {/* Ambient Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2d1b4d] to-[#1a1c2c] opacity-50 pointer-events-none"></div>
        
        <UI />
      </div>
    </KeyboardControls>
  );
}

