import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

interface StaggeredTextProps {
  text: string;
  delay?: number;
  fontSize?: number;
  fontWeight?: number;
  color?: string;
}

export const StaggeredText: React.FC<StaggeredTextProps> = ({
  text,
  delay = 0,
  fontSize = 48,
  fontWeight = 700,
  color = '#ffffff',
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '12px',
        fontSize: `${fontSize}px`,
        fontWeight,
        color,
        textAlign: 'center',
        textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
      }}
    >
      {words.map((word, index) => {
        const wordDelay = delay + index * 2; // Stagger by 2 frames

        const opacity = spring({
          frame: frame - wordDelay,
          fps,
          from: 0,
          to: 1,
          config: {
            damping: 15,
            stiffness: 150,
          },
        });

        const translateY = spring({
          frame: frame - wordDelay,
          fps,
          from: 20,
          to: 0,
          config: {
            damping: 15,
            stiffness: 120,
          },
        });

        const scale = spring({
          frame: frame - wordDelay,
          fps,
          from: 0.8,
          to: 1,
          config: {
            damping: 15,
            stiffness: 150,
          },
        });

        return (
          <span
            key={index}
            style={{
              display: 'inline-block',
              opacity,
              transform: `translateY(${translateY}px) scale(${scale})`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
