import { useHandTracking } from './hooks/useHandTracking';
import Webcam from './components/Webcam';
import { Scene } from './components/canvas/Scene';
import { Overlay } from './components/ui/Overlay';

function App() {
  const { videoRef, results } = useHandTracking();

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Background Video Input (Hidden but active) */}
      <Webcam ref={videoRef} className="opacity-20 grayscale contrast-125" />

      {/* 3D Scene Layer */}
      <Scene results={results} />

      {/* UI Overlay Layer */}
      <Overlay results={results} />

      {/* Vignette / Scanlines Effect Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/80 via-transparent to-black/80"></div>
    </div>
  );
}

export default App;
