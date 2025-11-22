import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import type { HandLandmarkerResult } from '@mediapipe/tasks-vision';
import * as THREE from 'three';

interface InteractiveCubeProps {
    results: HandLandmarkerResult | null;
}

export const InteractiveCube = ({ results }: InteractiveCubeProps) => {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (!meshRef.current) return;

        const time = state.clock.getElapsedTime();
        meshRef.current.rotation.x = time * 0.5;
        meshRef.current.rotation.y = time * 0.3;

        // Interaction Logic
        if (results && results.landmarks && results.landmarks.length > 0) {
            const landmarks = results.landmarks[0];
            const indexTip = landmarks[8]; // Index finger tip

            // Convert normalized coordinates to 3D space (matching HandModel scaling)
            const x = (0.5 - indexTip.x) * 10;
            const y = (0.5 - indexTip.y) * 8;
            const z = -indexTip.z * 20;

            const fingerPos = new THREE.Vector3(x, y, z);
            const distance = fingerPos.distanceTo(meshRef.current.position);

            if (distance < 1.5) {
                setHovered(true);
                meshRef.current.scale.setScalar(1.2);
            } else {
                setHovered(false);
                meshRef.current.scale.setScalar(1);
            }
        } else {
            setHovered(false);
            meshRef.current.scale.setScalar(1);
        }
    });

    return (
        <mesh ref={meshRef} position={[0, 0, -2]}>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
                color={hovered ? "#ff00ff" : "#00f3ff"}
                wireframe
                emissive={hovered ? "#ff00ff" : "#00f3ff"}
                emissiveIntensity={2}
            />
        </mesh>
    );
};
