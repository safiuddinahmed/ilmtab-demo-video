import React from 'react';
import {spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface FeatureHeaderProps {
  title: string;
  subtitle: string;
  icon?: string;
  delay?: number;
}

export const FeatureHeader: React.FC<FeatureHeaderProps> = ({
  title,
  subtitle,
  icon,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const titleOpacity = spring({
    frame: frame - delay,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 120,
    },
  });

  const titleY = spring({
    frame: frame - delay,
    fps,
    from: -30,
    to: 0,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

  const subtitleOpacity = spring({
    frame: frame - delay - 5,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 120,
    },
  });

  const subtitleY = spring({
    frame: frame - delay - 5,
    fps,
    from: -20,
    to: 0,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '16px',
        padding: '32px 48px',
        background: 'rgba(255, 255, 255, 0.05)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderRadius: '16px',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
        maxWidth: '90%',
      }}
    >
      {/* Icon circle (matches website feature cards) */}
      {icon && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'rgba(20, 184, 166, 0.2)', // teal accent from theme
            fontSize: '32px',
            opacity: titleOpacity,
          }}
        >
          {icon}
        </div>
      )}

      {/* Title */}
      <h2
        style={{
          fontSize: '42px',
          fontWeight: 500,
          margin: 0,
          color: '#ffffff',
          textAlign: 'center',
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h2>

      {/* Subtitle */}
      <p
        style={{
          fontSize: '24px',
          fontWeight: 400,
          margin: 0,
          color: 'rgba(255, 255, 255, 0.7)',
          textAlign: 'center',
          opacity: subtitleOpacity,
          transform: `translateY(${subtitleY}px)`,
          lineHeight: 1.6,
        }}
      >
        {subtitle}
      </p>
    </div>
  );
};
