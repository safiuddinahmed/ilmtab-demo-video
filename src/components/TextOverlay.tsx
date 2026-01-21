import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface TextOverlayProps {
  text: string;
  delay?: number;
  fontSize?: number;
}

export const TextOverlay: React.FC<TextOverlayProps> = ({
  text,
  delay = 10,
  fontSize = 48,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [delay, delay + 15],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const translateY = interpolate(
    frame,
    [delay, delay + 20],
    [30, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '15%',
        left: '50%',
        transform: `translateX(-50%) translateY(${translateY}px)`,
        opacity,
        color: 'white',
        fontSize: `${fontSize}px`,
        fontWeight: 600,
        textAlign: 'center',
        textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        padding: '20px 40px',
        borderRadius: '12px',
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(10px)',
        maxWidth: '80%',
      }}
    >
      {text}
    </div>
  );
};
