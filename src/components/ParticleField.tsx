import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';

interface ParticleFieldProps {
  particleCount?: number;
  color?: string;
}

export const ParticleField: React.FC<ParticleFieldProps> = ({
  particleCount = 30,
  color = 'rgba(124, 119, 198, 0.3)',
}) => {
  const frame = useCurrentFrame();

  const particles = Array.from({length: particleCount}, (_, i) => {
    const seed = i * 1000;
    const x = random(`x-${seed}`) * 100;
    const y = random(`y-${seed}`) * 100;
    const size = random(`size-${seed}`) * 4 + 2;
    const speed = random(`speed-${seed}`) * 0.5 + 0.2;
    const delay = random(`delay-${seed}`) * 30;

    const opacity = interpolate(
      frame - delay,
      [0, 20, 100],
      [0, random(`opacity-${seed}`) * 0.4 + 0.1, random(`opacity2-${seed}`) * 0.3 + 0.1],
      {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      }
    );

    const translateY = ((frame - delay) * speed) % 120;

    return {
      x,
      y,
      size,
      opacity,
      translateY,
    };
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {particles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            borderRadius: '50%',
            background: color,
            opacity: particle.opacity,
            transform: `translateY(${particle.translateY}px)`,
            boxShadow: `0 0 ${particle.size * 2}px ${color}`,
          }}
        />
      ))}
    </div>
  );
};
