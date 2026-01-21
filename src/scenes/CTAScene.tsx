import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const featureOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const ctaOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #1e3a8a 0%, #7c3aed 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        padding: '60px',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          color: 'white',
          fontSize: '72px',
          fontWeight: 700,
          textShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          marginBottom: '60px',
        }}
      >
        Get Started Today
      </div>

      <div
        style={{
          opacity: featureOpacity,
          display: 'flex',
          gap: '40px',
          marginBottom: '60px',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        {['100% Free', 'Privacy-First', 'Open Source'].map((feature) => (
          <div
            key={feature}
            style={{
              color: 'white',
              fontSize: '36px',
              fontWeight: 500,
              padding: '20px 40px',
              borderRadius: '12px',
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(10px)',
              border: '2px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            {feature}
          </div>
        ))}
      </div>

      <div
        style={{
          opacity: ctaOpacity,
          color: 'white',
          fontSize: '38px',
          fontWeight: 400,
          textAlign: 'center',
          textShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
        }}
      >
        Available for Chrome, Firefox & Edge
      </div>
    </AbsoluteFill>
  );
};
