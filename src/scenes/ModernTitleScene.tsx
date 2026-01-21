import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {StaggeredText} from '../components/StaggeredText';
import {ParticleField} from '../components/ParticleField';

export const ModernTitleScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    from: 0.8,
    to: 1,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

  const logoOpacity = spring({
    frame,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 120,
    },
  });

  return (
    <AbsoluteFill
      style={{
        background: `
          linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)
        `,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial overlays from website */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.1) 0%, transparent 50%)
          `,
        }}
      />

      {/* Particle field */}
      <ParticleField particleCount={40} color="rgba(124, 119, 198, 0.25)" />

      {/* Logo/Brand */}
      <div
        style={{
          opacity: logoOpacity,
          transform: `scale(${logoScale})`,
          marginBottom: '40px',
        }}
      >
        <div
          style={{
            fontSize: '120px',
            fontWeight: 900,
            background: 'linear-gradient(135deg, #7c77c6 0%, #ff77c6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: '0 0 60px rgba(124, 119, 198, 0.5)',
            letterSpacing: '-2px',
          }}
        >
          IlmTab
        </div>
      </div>

      {/* Tagline with staggered animation */}
      <div style={{maxWidth: '900px', padding: '0 40px'}}>
        <StaggeredText
          text="Your Spiritual Sanctuary in Every New Tab"
          delay={15}
          fontSize={52}
          fontWeight={600}
          color="rgba(255, 255, 255, 0.95)"
        />
      </div>

      {/* Subtitle */}
      <div
        style={{
          marginTop: '30px',
          fontSize: '28px',
          fontWeight: 400,
          color: 'rgba(255, 255, 255, 0.7)',
          opacity: spring({
            frame: frame - 25,
            fps,
            from: 0,
            to: 1,
            config: {damping: 20, stiffness: 100},
          }),
        }}
      >
        Free • Privacy-First • Open Source
      </div>
    </AbsoluteFill>
  );
};
