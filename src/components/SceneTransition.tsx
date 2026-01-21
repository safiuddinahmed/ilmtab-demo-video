import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface SceneTransitionProps {
  type?: 'slide' | 'zoom' | 'wipe' | 'morph' | 'rotate' | 'fade';
  duration?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  type = 'slide',
  duration = 12,
  direction = 'left',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Only show transition for the specified duration
  if (frame > duration) {
    return null;
  }

  const progress = interpolate(frame, [0, duration], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Slide transition
  if (type === 'slide') {
    const translateMap = {
      left: `translateX(${100 - progress * 100}%)`,
      right: `translateX(${-100 + progress * 100}%)`,
      up: `translateY(${100 - progress * 100}%)`,
      down: `translateY(${-100 + progress * 100}%)`,
    };

    return (
      <AbsoluteFill
        style={{
          background: 'linear-gradient(135deg, #0f0f23 0%, #533483 100%)',
          transform: translateMap[direction],
          zIndex: 100,
        }}
      />
    );
  }

  // Zoom transition (circular reveal)
  if (type === 'zoom' || type === 'morph') {
    const scale = interpolate(progress, [0, 1], [0, 3]);

    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle, transparent 0%, #0f0f23 50%)',
          transform: `scale(${scale})`,
          zIndex: 100,
          opacity: 1 - progress,
        }}
      />
    );
  }

  // Wipe transition with gradient
  if (type === 'wipe') {
    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(90deg, 
            transparent ${Math.max(0, progress * 100 - 50)}%,
            rgba(124, 119, 198, 0.8) ${progress * 100}%,
            #0f0f23 ${Math.min(100, progress * 100 + 10)}%
          )`,
          zIndex: 100,
        }}
      />
    );
  }

  // Rotate transition (3D flip)
  if (type === 'rotate') {
    const rotateY = interpolate(progress, [0, 1], [0, 90]);

    return (
      <AbsoluteFill
        style={{
          background: '#0f0f23',
          transformOrigin: 'center',
          transform: `perspective(1000px) rotateY(${rotateY}deg)`,
          zIndex: 100,
          opacity: progress < 0.5 ? 1 : 1 - (progress - 0.5) * 2,
        }}
      />
    );
  }

  // Fade transition (simple)
  return (
    <AbsoluteFill
      style={{
        background: '#0f0f23',
        opacity: 1 - progress,
        zIndex: 100,
      }}
    />
  );
};
