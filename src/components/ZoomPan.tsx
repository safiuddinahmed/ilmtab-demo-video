import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Img} from 'remotion';

interface ZoomPanProps {
  src: string;
  alt: string;
}

export const ZoomPan: React.FC<ZoomPanProps> = ({src, alt}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const scale = spring({
    frame,
    fps,
    from: 0.95,
    to: 1,
    config: {
      damping: 200,
    },
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: 'clamp',
  });

  return (
    <Img
      src={src}
      alt={alt}
      style={{
        width: '90%',
        maxWidth: '1400px',
        height: 'auto',
        transform: `scale(${scale})`,
        opacity,
        borderRadius: '16px',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)',
      }}
    />
  );
};
