import type { HandLandmarkerResult } from '@mediapipe/tasks-vision';
import { Activity, Cpu, Scan, Wifi } from 'lucide-react';
import { useEffect, useState } from 'react';

interface OverlayProps {
    results: HandLandmarkerResult | null;
}

export const Overlay = ({ results }: OverlayProps) => {
    const isHandDetected = results && results.landmarks && results.landmarks.length > 0;
    const handedness = isHandDetected ? results.handedness[0][0].displayName : 'SEARCHING...';
    const score = isHandDetected ? (results.handedness[0][0].score * 100).toFixed(1) + '%' : '0%';

    const [serverStatus, setServerStatus] = useState({ status: 'OFFLINE', region: '---', latency: 0 });

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await fetch('/api/status');
                if (res.ok) {
                    const data = await res.json();
                    setServerStatus(data);
                }
            } catch (error) {
                console.log('Running in local mode or backend unreachable');
                // Fallback for local dev without Vercel CLI
                setServerStatus({ status: 'LOCAL', region: 'LOCALHOST', latency: 1 });
            }
        };

        fetchStatus();
        const interval = setInterval(fetchStatus, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 z-20 pointer-events-none p-8 flex flex-col justify-between text-neon-cyan font-mono">
            {/* Top Bar */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-4xl font-bold tracking-tighter animate-pulse drop-shadow-[0_0_10px_rgba(0,243,255,0.8)]">
                        NEURAL_LINK v1.0
                    </h1>
                    <div className="flex items-center gap-2 mt-2 text-sm opacity-80">
                        <div className={`w-2 h-2 rounded-full animate-ping ${serverStatus.status === 'ONLINE' || serverStatus.status === 'LOCAL' ? 'bg-neon-green' : 'bg-red-500'}`} />
                        <span>SYSTEM {serverStatus.status}</span>
                    </div>
                </div>
                <div className="text-right">
                    <div className="flex items-center gap-2 justify-end text-neon-magenta">
                        <Wifi className="w-5 h-5" />
                        <span>CONNECTED [{serverStatus.region}]</span>
                    </div>
                    <div className="text-xs mt-1 opacity-60">
                        LATENCY: {serverStatus.latency}ms
                    </div>
                </div>
            </div>

            {/* Center Reticle */}
            {!isHandDetected && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                        <Scan className="w-24 h-24 text-neon-magenta animate-spin-slow opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center text-xs tracking-widest animate-pulse">
                            SCANNING
                        </div>
                    </div>
                </div>
            )}

            {/* Bottom Bar */}
            <div className="flex justify-between items-end">
                <div className="space-y-2">
                    <div className="flex items-center gap-4 bg-black/50 p-4 border border-neon-cyan/30 backdrop-blur-sm rounded-lg">
                        <Activity className="w-6 h-6 text-neon-green" />
                        <div>
                            <div className="text-xs opacity-60">TRACKING STATUS</div>
                            <div className={`text-xl font-bold ${isHandDetected ? 'text-neon-green' : 'text-red-500'}`}>
                                {isHandDetected ? 'LOCKED' : 'NO SIGNAL'}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-2 text-right">
                    <div className="bg-black/50 p-4 border border-neon-magenta/30 backdrop-blur-sm rounded-lg">
                        <div className="flex items-center gap-2 justify-end mb-2">
                            <Cpu className="w-4 h-4" />
                            <span className="text-xs opacity-60">PROCESSOR</span>
                        </div>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm">
                            <span className="opacity-60">TARGET:</span>
                            <span className="font-bold">{handedness}</span>
                            <span className="opacity-60">CONFIDENCE:</span>
                            <span className="font-bold text-neon-green">{score}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
