import { useFrame } from '@react-three/fiber';
import { useKeyboardControls, Trail } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import { RigidBody, RapierRigidBody, useRevoluteJoint, useRapier } from '@react-three/rapier';
import { useStore } from '../store';

const CAR_BODY_MASS = 1.5;

export function Car({ position = [0, 5, 0] }: { position?: [number, number, number] }) {
  const bodyRef = useRef<RapierRigidBody>(null);
  const [, getKeys] = useKeyboardControls();
  const setCarSpeed = useStore((state) => state.setCarSpeed);
  const respawnTrigger = useStore((state) => state.respawnTrigger);
  const lastRespawn = useRef(0);
  const jumpPressed = useRef(false);

  const { rapier, world } = useRapier();

  // Simple arcade physics parameters
  const engineForce = 800;
  const maxSpeed = 20;
  const turnSpeed = 25;
  const breakForce = 120;
  const jumpForce = 15;
  
  // Ref for camera target
  const cameraTarget = useRef(new THREE.Vector3());
  const cameraPosition = useRef(new THREE.Vector3());

  useFrame((state, delta) => {
    if (!bodyRef.current) return;

    const keys = getKeys();
    const virtualKeys = useStore.getState().virtualKeys;

    const forward = keys.forward || virtualKeys.forward;
    const backward = keys.backward || virtualKeys.backward;
    const left = keys.left || virtualKeys.left;
    const right = keys.right || virtualKeys.right;
    const jump = keys.jump || virtualKeys.jump;
    const brake = keys.brake || virtualKeys.brake;
    const respawn = keys.respawn;
    
    if (respawn || respawnTrigger !== lastRespawn.current) {
        lastRespawn.current = respawnTrigger;
        bodyRef.current.setTranslation({ x: 0, y: 5, z: 0 }, true);
        bodyRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true);
        bodyRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true);
        bodyRef.current.setRotation({ x: 0, y: 0, z: 0, w: 1 }, true);
        return; // Skip other physics this frame
    }

    
    // Get current velocity and position
    const velocity = bodyRef.current.linvel();
    const position = bodyRef.current.translation();
    const rotation = bodyRef.current.rotation();
    
    // Calculate speed
    const currentSpeed = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);
    setCarSpeed(currentSpeed);

    // Create a vector for the forward direction
    const forwardDirection = new THREE.Vector3(0, 0, -1).applyQuaternion(
      new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)
    );
    
    // Apply acceleration
    if (forward && currentSpeed < maxSpeed) {
      bodyRef.current.applyImpulse({
        x: forwardDirection.x * engineForce * delta,
        y: 0,
        z: forwardDirection.z * engineForce * delta
      }, true);
    }
    
    if (backward) {
      bodyRef.current.applyImpulse({
        x: -forwardDirection.x * engineForce * 0.5 * delta,
        y: 0,
        z: -forwardDirection.z * engineForce * 0.5 * delta
      }, true);
    }

    // Jump Logic
    const rayOrigin = { x: position.x, y: position.y, z: position.z };
    const rayDir = { x: 0, y: -1, z: 0 };
    const ray = new rapier.Ray(rayOrigin, rayDir);
    const hit = world.castRay(ray, 1.0, false);
    
    if (jump && !jumpPressed.current && hit && (hit as any).toi < 0.6) {
      bodyRef.current.applyImpulse({ x: 0, y: jumpForce, z: 0 }, true);
      jumpPressed.current = true;
    } else if (!jump) {
      jumpPressed.current = false;
    }

    // Apply turning
    if (currentSpeed > 0.5) { // Only turn if moving
      const dot = velocity.x * forwardDirection.x + velocity.z * forwardDirection.z;
      const turnModifier = dot >= -0.1 ? 1 : -1;
      
      if (left) {
        bodyRef.current.applyTorqueImpulse({ x: 0, y: turnSpeed * turnModifier * delta, z: 0 }, true);
      }
      if (right) {
        bodyRef.current.applyTorqueImpulse({ x: 0, y: -turnSpeed * turnModifier * delta, z: 0 }, true);
      }
    }

    // Apply brakes or natural friction
    if (brake) {
        const brakeDir = new THREE.Vector3(velocity.x, 0, velocity.z).normalize().multiplyScalar(-breakForce * delta);
        if(currentSpeed > 0.1) {
            bodyRef.current.applyImpulse(brakeDir, true);
        }
    } else if (!forward && !backward && currentSpeed > 0) {
      // Natural deceleration
      const frictionDir = new THREE.Vector3(velocity.x, 0, velocity.z).normalize().multiplyScalar(-engineForce * 0.2 * delta);
       if(currentSpeed > 0.1) {
            bodyRef.current.applyImpulse(frictionDir, true);
       }
    }

    // Camera logic (smooth follow)
    const targetPos = new THREE.Vector3(position.x, position.y + 4, position.z);
    
    // Calculate an offset behind the car
    const cameraOffset = new THREE.Vector3(0, 4, 10).applyQuaternion(
      new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)
    );
    
    const idealCameraPos = targetPos.clone().add(cameraOffset);
    
    cameraPosition.current.lerp(idealCameraPos, 5 * delta);
    cameraTarget.current.lerp(targetPos, 5 * delta);

    state.camera.position.copy(cameraPosition.current);
    state.camera.lookAt(cameraTarget.current);
  });

  return (
    <RigidBody
      ref={bodyRef}
      position={position}
      colliders="cuboid"
      mass={CAR_BODY_MASS}
      linearDamping={1.5}
      angularDamping={2.5}
      enabledRotations={[false, true, false]}
    >
      <group>
        {/* Main Body */}
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.5, 2.4]} />
          <meshStandardMaterial color="#feca57" roughness={0.3} metalness={0.2} />
        </mesh>
        
        {/* Top Cabin */}
        <mesh position={[0, 0.8, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[1, 0.4, 1.2]} />
          <meshStandardMaterial color="#2e86de" roughness={0.1} metalness={0.8} />
        </mesh>

        {/* Headlights */}
        <mesh position={[-0.4, 0.4, -1.21]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>
        <mesh position={[0.4, 0.4, -1.21]}>
          <boxGeometry args={[0.2, 0.1, 0.05]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} />
        </mesh>
        
        {/* Taillights */}
        <mesh position={[-0.4, 0.4, 1.21]}>
            <boxGeometry args={[0.2, 0.1, 0.05]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1} />
        </mesh>
        <mesh position={[0.4, 0.4, 1.21]}>
            <boxGeometry args={[0.2, 0.1, 0.05]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1} />
        </mesh>

        {/* Wheels (Visual only, physics is handled by main body) */}
        <Wheel position={[-0.7, 0.25, -0.8]} />
        <Wheel position={[0.7, 0.25, -0.8]} />
        
        <Trail width={0.2} color="#111111" length={5} decay={2} local={false} attenuation={(t) => t * t}>
            <Wheel position={[-0.7, 0.25, 0.8]} />
        </Trail>
        <Trail width={0.2} color="#111111" length={5} decay={2} local={false} attenuation={(t) => t * t}>
            <Wheel position={[0.7, 0.25, 0.8]} />
        </Trail>
      </group>
    </RigidBody>
  );
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.25, 0.25, 0.2, 16]} />
      <meshStandardMaterial color="#111827" roughness={0.8} />
    </mesh>
  );
}
