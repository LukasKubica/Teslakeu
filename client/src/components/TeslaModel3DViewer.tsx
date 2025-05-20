import React, { useEffect, useRef } from 'react';
import '@google/model-viewer';

// Need to extend the types for React to recognize the model-viewer custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement> & {
        src: string;
        alt?: string;
        poster?: string;
        'shadow-intensity'?: string;
        'camera-controls'?: boolean | string;
        'auto-rotate'?: boolean | string;
        ar?: boolean | string;
        'ar-modes'?: string;
        'ar-scale'?: string;
        'environment-image'?: string;
        'exposure'?: string;
        'interaction-prompt'?: string;
        'interaction-prompt-style'?: string;
        'interaction-prompt-threshold'?: string;
        loading?: string;
        'reveal'?: string;
        'skybox-image'?: string;
        'tone-mapping'?: string;
        'touch-action'?: string;
      }, HTMLElement>;
    }
  }
}

interface TeslaModel3DViewerProps {
  className?: string;
}

export default function TeslaModel3DViewer({ className = '' }: TeslaModel3DViewerProps) {
  const modelViewerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Optional: Add any initialization code here
    return () => {
      // Optional: Clean up code
    };
  }, []);

  return (
    <div className={`tesla-model-viewer ${className}`}>
      <model-viewer
        ref={modelViewerRef}
        src="https://modelviewer.dev/shared-assets/models/Astronaut.glb"
        alt="Tesla Model 3D model (placeholder)"
        shadow-intensity="0.4"
        camera-controls
        auto-rotate
        rotation-per-second="30deg"
        camera-orbit="0deg 75deg 105%"
        environment-image="neutral"
        exposure="1"
        ar-status="not-presenting"
        style={{ width: '100%', height: '100%', minHeight: '350px', backgroundColor: 'transparent' }}
      >
        <div className="poster" slot="poster">
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black"></div>
          </div>
        </div>
      </model-viewer>
    </div>
  );
}