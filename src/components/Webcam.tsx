import { forwardRef } from 'react';

interface WebcamProps {
    className?: string;
}

const Webcam = forwardRef<HTMLVideoElement, WebcamProps>(({ className }, ref) => {
    return (
        <video
            ref={ref}
            className={`absolute top-0 left-0 w-full h-full object-cover -scale-x-100 ${className}`}
            autoPlay
            playsInline
            muted
        />
    );
});

export default Webcam;
