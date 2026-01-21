import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ModernZoomPan} from '../components/ModernZoomPan';
import {GlassmorphicOverlay} from '../components/GlassmorphicOverlay';
import {ParticleField} from '../components/ParticleField';
import {StaggeredText} from '../components/StaggeredText';

interface ModernFeatureSceneProps {
  imageSrc: string;
  text: string;
  gradientColors?: {start: string; end: string};
}

export const ModernFeatureScene: React.FC<ModernFeatureSceneProps> = ({
  imageSrc,
  text,
  gradientColors = {start: '#0f0f23', end: '#533483'},
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `
          linear-gradient(135deg, ${gradientColors.start} 0%, #1a1a2e 25%, #16213e 50%, #0f3460 75%, ${gradientColors.end} 100%)
        `,
        display: 'flex',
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
            radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.25) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.12) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.08) 0%, transparent 50%)
          `,
        }}
      />

      {/* Particle field */}
      <ParticleField particleCount={25} color="rgba(124, 119, 198, 0.2)" />

      {/* Screenshot with modern animations */}
      <ModernZoomPan src={imageSrc} alt={text} delay={0} />

      {/* Glassmorphic text overlay */}
      <GlassmorphicOverlay delay={8} position="bottom">
        <StaggeredText
          text={text}
          delay={0}
          fontSize={40}
          fontWeight={700}
          color="#ffffff"
        />
      </GlassmorphicOverlay>
    </AbsoluteFill>
  );
};
