import React, { useState, useEffect, useRef } from 'react';

// Since vanta.js is loaded from a script tag, we need to declare its types for TypeScript
declare global {
  interface Window {
    VANTA: any;
    THREE: any;
  }
}

const VantaBackground: React.FC = () => {
  const vantaRef = useRef<HTMLDivElement>(null);
  const [vantaEffect, setVantaEffect] = useState<any>(null);

  useEffect(() => {
    // Ensure VANTA is loaded and the ref is attached
    if (!window.VANTA || !vantaRef.current) return;

    // Initialize Vanta effect only once
    if (!vantaEffect) {
      const effect = window.VANTA.RINGS({
        el: vantaRef.current,
        THREE: window.THREE, // Pass the THREE object
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        scale: 1.00,
        scaleMobile: 1.00,
        color: 0x88ff00,
        backgroundColor: 0x202428,
      });
      setVantaEffect(effect);
    }

    // Cleanup function to destroy the effect on component unmount
    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]); // Dependency array ensures this runs correctly

  return (
    <div
      ref={vantaRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1, // Place it behind all other content
      }}
    />
  );
};

export default VantaBackground;
