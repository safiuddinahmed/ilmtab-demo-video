import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

export const TitleScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  const titleScale = interpolate(frame, [0, 30], [0.8, 1], {
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [15, 45], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          opacity: titleOpacity,
          transform: `scale(${titleScale})`,
          color: 'white',
          fontSize: '120px',
          fontWeight: 700,
          textShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          marginBottom: '20px',
        }}
      >
        IlmTab
      </div>
      <div
        style={{
          opacity: subtitleOpacity,
          color: 'white',
          fontSize: '42px',
          fontWeight: 300,
          textShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
          textAlign: 'center',
          maxWidth: '80%',
        }}
      >
        Your Spiritual Sanctuary in Every New Tab
      </div>
    </AbsoluteFill>
  );
};
