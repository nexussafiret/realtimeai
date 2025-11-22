import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { HandLandmarkerResult } from '@mediapipe/tasks-vision';
import * as THREE from 'three';

interface HandModelProps {
    results: HandLandmarkerResult | null;
}

const CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4], // Thumb
    [0, 5], [5, 6], [6, 7], [7, 8], // Index
    [5, 9], [9, 13], [13, 17], [0, 17], // Palm base
    [9, 10], [10, 11], [11, 12], // Middle
    [13, 14], [14, 15], [15, 16], // Ring
    [17, 18], [18, 19], [19, 20], // Pinky
];

export const HandModel = ({ results }: HandModelProps) => {
    const pointsRef = useRef<THREE.Group>(null);
    const linesRef = useRef<THREE.Group>(null);

    useFrame(() => {
        if (!results || !results.landmarks || results.landmarks.length === 0) {
            if (pointsRef.current) pointsRef.current.visible = false;
            if (linesRef.current) linesRef.current.visible = false;
            return;
        }

        if (pointsRef.current) pointsRef.current.visible = true;
        if (linesRef.current) linesRef.current.visible = true;

        const landmarks = results.landmarks[0]; // First hand

        // Update Points (Joints)
        if (pointsRef.current) {
            landmarks.forEach((landmark, index) => {
                const object = pointsRef.current?.children[index];
                if (object) {
                    // Map normalized coordinates to 3D space
                    // x: -1 to 1 (inverted), y: -1 to 1 (inverted), z: depth
                    const x = (0.5 - landmark.x) * 10;
                    const y = (0.5 - landmark.y) * 8;
                    const z = -landmark.z * 20;
                    object.position.set(x, y, z);
                }
            });
        }

        // Update Lines (Bones)
        if (linesRef.current && pointsRef.current) {
            CONNECTIONS.forEach((connection, index) => {
                const line = linesRef.current?.children[index] as THREE.Line;
                const startIdx = connection[0];
                const endIdx = connection[1];

                const startObj = pointsRef.current?.children[startIdx];
                const endObj = pointsRef.current?.children[endIdx];

                if (line && startObj && endObj) {
                    const positions = line.geometry.attributes.position;
                    positions.setXYZ(0, startObj.position.x, startObj.position.y, startObj.position.z);
                    positions.setXYZ(1, endObj.position.x, endObj.position.y, endObj.position.z);
                    positions.needsUpdate = true;
                }
            });
        }
    });

    return (
        <group>
            {/* Joints */}
            <group ref={pointsRef}>
                {Array.from({ length: 21 }).map((_, i) => (
                    <mesh key={i}>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshStandardMaterial
                            color="#00f3ff"
                            emissive="#00f3ff"
                            emissiveIntensity={2}
                            roughness={0.1}
                            metalness={0.8}
                        />
                    </mesh>
                ))}
            </group>

            {/* Bones */}
            <group ref={linesRef}>
                {CONNECTIONS.map((_, i) => (
                    <line key={i}>
                        <bufferGeometry>
                            <bufferAttribute
                                attach="attributes-position"
                                count={2}
                                array={new Float32Array(6)}
                                itemSize={3}
                                args={[new Float32Array(6), 3]}
                            />
                        </bufferGeometry>
                        <lineBasicMaterial color="#ff00ff" linewidth={2} transparent opacity={0.6} />
                    </line>
                ))}
            </group>
        </group>
    );
};
