import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { HandModel } from './HandModel';
import { InteractiveCube } from './InteractiveCube';
import type { HandLandmarkerResult } from '@mediapipe/tasks-vision';
import { OrbitControls } from '@react-three/drei';

interface SceneProps {
    results: HandLandmarkerResult | null;
}

export const Scene = ({ results }: SceneProps) => {
    return (
        <div className="absolute inset-0 z-10">
            <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
                <color attach="background" args={['#050505']} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} color="#ff00ff" intensity={0.5} />

                <HandModel results={results} />
                <InteractiveCube results={results} />

                <OrbitControls enableZoom={false} enablePan={false} />

                <EffectComposer>
                    <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
                    <Vignette eskil={false} offset={0.1} darkness={1.1} />
                </EffectComposer>
            </Canvas>
        </div>
    );
};
