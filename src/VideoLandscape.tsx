import React from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {ModernTitleScene} from './scenes/ModernTitleScene';
import {ModernFeatureScene} from './scenes/ModernFeatureScene';
import {StatsScene} from './scenes/StatsScene';
import {ModernCTAScene} from './scenes/ModernCTAScene';

export const IlmTabLandscape: React.FC = () => {
  // Optimized scene durations at 30fps
  const TITLE_DURATION = 99; // 3.3 seconds (+10%)
  const FEATURE_DURATION = 135; // 4.5 seconds each (-10%)
  const STATS_DURATION = 150; // 5 seconds
  const CTA_DURATION = 150; // 5 seconds

  const features = [
    {
      image: 'images/QuranMode.png',
      text: 'Daily Quran verses with 159 translations',
      gradient: {start: '#16213e', end: '#533483'},
    },
    {
      image: 'images/PrayerSettings.png',
      text: 'Never miss prayer times with auto location',
      gradient: {start: '#1a1a2e', end: '#0f3460'},
    },
    {
      image: 'images/HadithMode.png',
      text: '14,840+ authentic Hadith from trusted sources',
      gradient: {start: '#0f0f23', end: '#533483'},
    },
    {
      image: 'images/DuaMode.png',
      text: '100+ daily supplications with audio',
      gradient: {start: '#16213e', end: '#0f3460'},
    },
    {
      image: 'images/QuranSearch.png',
      text: 'Powerful search across 41 languages',
      gradient: {start: '#1a1a2e', end: '#533483'},
    },
    {
      image: 'images/Favorites.png',
      text: 'Save favorites with personal notes',
      gradient: {start: '#0f0f23', end: '#0f3460'},
    },
    {
      image: 'images/99NamesOfAllah.png',
      text: 'Explore the 99 Names of Allah',
      gradient: {start: '#16213e', end: '#533483'},
    },
  ];

  let currentFrame = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Title Scene - 3s */}
      <Sequence from={currentFrame} durationInFrames={TITLE_DURATION}>
        <ModernTitleScene />
      </Sequence>

      {/* Feature Scenes - 5s each */}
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

      {/* Stats Scene - 5s */}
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
