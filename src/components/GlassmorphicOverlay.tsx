import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface GlassmorphicOverlayProps {
  children: React.ReactNode;
  delay?: number;
  position?: 'bottom' | 'top' | 'center';
}

export const GlassmorphicOverlay: React.FC<GlassmorphicOverlayProps> = ({
  children,
  delay = 5,
  position = 'bottom',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Fast entrance animation
  const opacity = spring({
    frame: frame - delay,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 120,
    },
  });

  const translateY = spring({
    frame: frame - delay,
    fps,
    from: position === 'bottom' ? 50 : position === 'top' ? -50 : 0,
    to: 0,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

  const scale = spring({
    frame: frame - delay,
    fps,
    from: 0.9,
    to: 1,
    config: {
      damping: 20,
      stiffness: 120,
    },
  });

  const positionStyles =
    position === 'bottom'
      ? {bottom: '10%'}
      : position === 'top'
      ? {top: '10%'}
      : {top: '50%', transform: `translateY(-50%) translateY(${translateY}px) scale(${scale})`};

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        ...positionStyles,
        transform:
          position === 'center'
            ? positionStyles.transform
            : `translateX(-50%) translateY(${translateY}px) scale(${scale})`,
        opacity,
        maxWidth: '85%',
        padding: '24px 48px',
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderRadius: '20px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: `
          0 8px 32px rgba(0, 0, 0, 0.4),
          inset 0 1px 0 rgba(255, 255, 255, 0.1)
        `,
      }}
    >
      {children}
    </div>
  );
};
