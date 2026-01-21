import React from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {ModernTitleScene} from './scenes/ModernTitleScene';
import {ModernFeatureScene} from './scenes/ModernFeatureScene';
import {StatsScene} from './scenes/StatsScene';
import {ModernCTAScene} from './scenes/ModernCTAScene';

export const IlmTabPortrait: React.FC = () => {
  // Ultra-fast for TikTok/Reels at 30fps
  const TITLE_DURATION = 66; // 2.2 seconds - quick hook (+10%)
  const FEATURE_DURATION = 81; // 2.7 seconds each - fast cuts (-10%)
  const STATS_DURATION = 120; // 4 seconds - highlight stats
  const CTA_DURATION = 150; // 5 seconds - longer CTA

  // Select top 5 features for portrait (shorter video)
  const features = [
    {
      image: 'images/QuranMode.png',
      text: 'Daily Quran with 159 translations',
      gradient: {start: '#16213e', end: '#533483'},
    },
    {
      image: 'images/PrayerSettings.png',
      text: 'Never miss prayer times',
      gradient: {start: '#1a1a2e', end: '#0f3460'},
    },
    {
      image: 'images/HadithMode.png',
      text: '14,840+ authentic Hadith',
      gradient: {start: '#0f0f23', end: '#533483'},
    },
    {
      image: 'images/QuranSearch.png',
      text: 'Search in 41 languages',
      gradient: {start: '#16213e', end: '#0f3460'},
    },
    {
      image: 'images/Favorites.png',
      text: 'Save favorites with notes',
      gradient: {start: '#1a1a2e', end: '#533483'},
    },
  ];

  let currentFrame = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Title Scene - 2s */}
      <Sequence from={currentFrame} durationInFrames={TITLE_DURATION}>
        <ModernTitleScene />
      </Sequence>

      {/* Feature Scenes - 3s each (5 features = 15s) */}
      {features.map((feature, index) => {
        currentFrame += index === 0 ? TITLE_DURATION : FEATURE_DURATION;
        return (
          <Sequence
            key={feature.image}
            from={currentFrame}
            durationInFrames={FEATURE_DURATION}
          >
            <ModernFeatureScene
              imageSrc={staticFile(feature.image)}
              text={feature.text}
              gradientColors={feature.gradient}
            />
          </Sequence>
        );
      })}

      {/* Stats Scene - 4s */}
      <Sequence
        from={currentFrame + FEATURE_DURATION}
        durationInFrames={STATS_DURATION}
      >
        <StatsScene />
      </Sequence>

      {/* CTA Scene - 5s */}
      <Sequence
        from={currentFrame + FEATURE_DURATION + STATS_DURATION}
        durationInFrames={CTA_DURATION}
      >
        <ModernCTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
