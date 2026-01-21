import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {ZoomPan} from '../components/ZoomPan';
import {TextOverlay} from '../components/TextOverlay';

interface FeatureSceneProps {
  imageSrc: string;
  text: string;
  backgroundColor?: string;
}

export const FeatureScene: React.FC<FeatureSceneProps> = ({
  imageSrc,
  text,
  backgroundColor = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
}) => {
  return (
    <AbsoluteFill
      style={{
        background: backgroundColor,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <ZoomPan src={staticFile(imageSrc)} alt={text} />
      <TextOverlay text={text} delay={10} fontSize={44} />
    </AbsoluteFill>
  );
};
