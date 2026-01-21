import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface AnimatedCounterProps {
  value: number;
  label: string;
  delay?: number;
  suffix?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  label,
  delay = 0,
  suffix = '',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const count = spring({
    frame: frame - delay,
    fps,
    from: 0,
    to: value,
    config: {
      damping: 30,
      stiffness: 80,
    },
  });

  const opacity = spring({
    frame: frame - delay,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

  const scale = spring({
    frame: frame - delay,
    fps,
    from: 0.5,
    to: 1,
    config: {
      damping: 15,
      stiffness: 120,
    },
  });

  // Highlight pulse when counter reaches target
  const pulse = interpolate(
    frame - delay,
    [30, 35, 40],
    [1, 1.1, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  const displayValue = Math.floor(count);

  return (
    <div
      style={{
        opacity,
        transform: `scale(${scale})`,
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          fontSize: '64px',
          fontWeight: 800,
          background: 'linear-gradient(135deg, #7c77c6 0%, #ff77c6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          transform: `scale(${pulse})`,
          textShadow: '0 0 40px rgba(124, 119, 198, 0.5)',
        }}
      >
        {displayValue.toLocaleString()}{suffix}
      </div>
      <div
        style={{
          fontSize: '24px',
          fontWeight: 500,
          color: 'rgba(255, 255, 255, 0.8)',
          marginTop: '8px',
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}
      >
        {label}
      </div>
    </div>
  );
};
