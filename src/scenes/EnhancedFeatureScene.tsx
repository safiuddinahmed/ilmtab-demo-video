import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BrowserMockup} from '../components/BrowserMockup';
import {FeatureHeader} from '../components/FeatureHeader';
import {ParticleField} from '../components/ParticleField';
import {GeometricPattern} from '../components/GeometricPattern';

interface EnhancedFeatureSceneProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  icon: string;
  gradientColors?: {start: string; end: string};
}

export const EnhancedFeatureScene: React.FC<EnhancedFeatureSceneProps> = ({
  imageSrc,
  title,
  subtitle,
  icon,
  gradientColors = {start: '#0f0f23', end: '#533483'},
}) => {
  return (
    <AbsoluteFill
      style={{
        // Exact background from website theme
        background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, #533483 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        fontFamily: 'Arial, Helvetica, sans-serif',
        position: 'relative',
        overflow: 'hidden',
        padding: '60px 40px',
      }}
    >
      {/* Radial overlays - exact from website theme */}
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

      {/* Geometric pattern overlay */}
      <GeometricPattern opacity={0.06} />

      {/* Particle field */}
      <ParticleField particleCount={15} color="rgba(124, 119, 198, 0.15)" />

      {/* Feature Header - Top positioned (centered) */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          width: '90%',
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <FeatureHeader title={title} subtitle={subtitle} icon={icon} delay={0} />
      </div>

      {/* Screenshot in Browser Mockup - Centered */}
      <div
        style={{
          position: 'absolute',
          top: '52%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 5,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <BrowserMockup imageSrc={imageSrc} imageAlt={title} delay={5} />
      </div>
    </AbsoluteFill>
  );
};
