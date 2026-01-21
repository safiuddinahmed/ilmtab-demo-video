import React from 'react';
import {spring, useCurrentFrame, useVideoConfig, Img} from 'remotion';

interface BrowserMockupProps {
  children?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  delay?: number;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  children,
  imageSrc,
  imageAlt = 'Screenshot',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame: frame - delay,
    fps,
    from: 0.95,
    to: 1,
    config: {
      damping: 20,
      stiffness: 100,
    },
  });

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

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        opacity,
        width: '85%',
        maxWidth: '1200px',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: `
          0 40px 100px rgba(0, 0, 0, 0.6),
          0 0 0 1px rgba(255, 255, 255, 0.1),
          0 0 60px rgba(124, 119, 198, 0.3)
        `,
      }}
    >
      {/* Browser Chrome */}
      <div
        style={{
          background: 'linear-gradient(180deg, #2d2d2d 0%, #1f1f1f 100%)',
          padding: '12px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {/* Traffic lights */}
        <div style={{display: 'flex', gap: '6px'}}>
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#ff5f56',
            }}
          />
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#ffbd2e',
            }}
          />
          <div
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#27c93f',
            }}
          />
        </div>

        {/* URL bar */}
        <div
          style={{
            flex: 1,
            background: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '6px',
            padding: '6px 12px',
            fontSize: '13px',
            color: 'rgba(255, 255, 255, 0.7)',
            fontFamily: 'monospace',
          }}
        >
          🔒 ilmtab.vercel.app
        </div>
      </div>

      {/* Content Area */}
      <div
        style={{
          background: '#fff',
          position: 'relative',
        }}
      >
        {imageSrc ? (
          <Img
            src={imageSrc}
            alt={imageAlt}
            style={{
              width: '100%',
              height: 'auto',
              display: 'block',
              // Image enhancement filters for better clarity
              filter: 'contrast(1.05) saturate(1.08)',
              imageRendering: '-webkit-optimize-contrast',
            }}
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
};
