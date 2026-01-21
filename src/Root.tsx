import React from 'react';
import {Composition} from 'remotion';
import {IlmTabLandscapeEnhanced} from './VideoLandscapeEnhanced';
import {IlmTabPortraitEnhanced} from './VideoPortraitEnhanced';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* ENHANCED Landscape Video - ProductHunt/YouTube (1920x1080) */}
      {/* Title: 3.3s + Features: 7×4.5s = 31.5s + Stats: 5s + CTA: 5s = ~45s total (1350 frames) */}
      <Composition
        id="IlmTab-Landscape-Enhanced"
        component={IlmTabLandscapeEnhanced}
        durationInFrames={1350}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{}}
      />

      {/* ENHANCED Portrait Video - TikTok/Instagram (1080x1920) */}
      {/* Title: 2.2s + Features: 5×2.7s = 13.5s + Stats: 4s + CTA: 5s = ~25s total (750 frames) */}
      <Composition
        id="IlmTab-Portrait-Enhanced"
        component={IlmTabPortraitEnhanced}
        durationInFrames={750}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{}}
      />
    </>
  );
};
