import React from 'react';
import {AbsoluteFill, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {StaggeredText} from '../components/StaggeredText';
import {ParticleField} from '../components/ParticleField';

export const ModernCTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const badgeScale = spring({
    frame: frame - 20,
    fps,
    from: 0.8,
    to: 1,
    config: {
      damping: 15,
      stiffness: 120,
    },
  });

  const badgeOpacity = spring({
    frame: frame - 20,
    fps,
    from: 0,
    to: 1,
    config: {
      damping: 20,
      stiffness: 100,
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
      {/* Radial overlays */}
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

      {/* Main CTA */}
      <div style={{marginBottom: '50px'}}>
        <StaggeredText
          text="Start Your Spiritual Journey Today"
          delay={0}
          fontSize={64}
          fontWeight={800}
          color="#ffffff"
        />
      </div>

      {/* Feature badges */}
      <div
        style={{
          display: 'flex',
          gap: '30px',
          marginBottom: '50px',
          opacity: badgeOpacity,
          transform: `scale(${badgeScale})`,
        }}
      >
        {['100% Free', 'Privacy-First', 'Open Source'].map((feature, i) => (
          <div
            key={feature}
            style={{
              padding: '18px 36px',
              borderRadius: '16px',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              fontSize: '28px',
              fontWeight: 600,
              color: '#ffffff',
              boxShadow: `
                0 8px 32px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.1)
              `,
            }}
          >
            {feature}
          </div>
        ))}
      </div>

      {/* Browser availability */}
      <div style={{marginTop: '20px'}}>
        <StaggeredText
          text="Available for Chrome • Firefox • Edge"
          delay={25}
          fontSize={36}
          fontWeight={500}
          color="rgba(255, 255, 255, 0.8)"
        />
      </div>

      {/* Download hint */}
      <div
        style={{
          marginTop: '40px',
          padding: '16px 40px',
          borderRadius: '50px',
          background: 'linear-gradient(135deg, #7c77c6 0%, #ff77c6 100%)',
          fontSize: '32px',
          fontWeight: 700,
          color: '#ffffff',
          boxShadow: '0 12px 40px rgba(124, 119, 198, 0.4)',
          opacity: spring({
            frame: frame - 35,
            fps,
            from: 0,
            to: 1,
            config: {damping: 20, stiffness: 100},
          }),
          transform: `scale(${spring({
            frame: frame - 35,
            fps,
            from: 0.9,
            to: 1,
            config: {damping: 15, stiffness: 120},
          })})`,
        }}
      >
        Get Started Now
      </div>
    </AbsoluteFill>
  );
};
