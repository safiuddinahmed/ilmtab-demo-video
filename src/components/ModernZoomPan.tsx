import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig, Img} from 'remotion';

interface ModernZoomPanProps {
  src: string;
  alt: string;
  delay?: number;
}

export const ModernZoomPan: React.FC<ModernZoomPanProps> = ({
  src,
  alt,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fast zoom with overshoot
  const scale = spring({
    frame: frame - delay,
    fps,
    from: 1.15,
    to: 1,
    config: {
      damping: 20,
      stiffness: 100,
      mass: 0.5,
    },
  });

  // Quick fade in
  const opacity = interpolate(
    frame - delay,
    [0, 10],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Subtle parallax movement
  const translateY = spring({
    frame: frame - delay,
    fps,
    from: 30,
    to: 0,
    config: {
      damping: 25,
      stiffness: 120,
    },
  });

  // Slight rotation for depth
  const rotateX = interpolate(
    frame - delay,
    [0, 15],
    [2, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <Img
      src={src}
      alt={alt}
      style={{
        width: '85%',
        maxWidth: '1300px',
        height: 'auto',
        transform: `
          scale(${scale})
          translateY(${translateY}px)
          perspective(1200px)
          rotateX(${rotateX}deg)
        `,
        opacity,
        borderRadius: '20px',
        boxShadow: `
          0 40px 80px rgba(0, 0, 0, 0.5),
          0 0 0 1px rgba(255, 255, 255, 0.1)
        `,
      }}
    />
  );
};
