import React from 'react';
import {AbsoluteFill} from 'remotion';
import {AnimatedCounter} from '../components/AnimatedCounter';
import {ParticleField} from '../components/ParticleField';
import {StaggeredText} from '../components/StaggeredText';

export const StatsScene: React.FC = () => {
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
      <ParticleField particleCount={35} color="rgba(124, 119, 198, 0.25)" />

      {/* Title */}
      <div style={{marginBottom: '60px'}}>
        <StaggeredText
          text="Trusted by Muslims Worldwide"
          delay={0}
          fontSize={56}
          fontWeight={700}
          color="#ffffff"
        />
      </div>

      {/* Stats Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '80px',
          padding: '0 100px',
        }}
      >
        <AnimatedCounter value={159} label="Translations" delay={10} suffix="+" />
        <AnimatedCounter value={14840} label="Hadith" delay={20} suffix="+" />
        <AnimatedCounter value={100} label="Duas" delay={30} suffix="+" />
      </div>

      {/* Bottom text */}
      <div style={{marginTop: '60px'}}>
        <StaggeredText
          text="Everything you need for your spiritual journey"
          delay={40}
          fontSize={32}
          fontWeight={400}
          color="rgba(255, 255, 255, 0.7)"
        />
      </div>
    </AbsoluteFill>
  );
};
