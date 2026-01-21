import React from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {ModernTitleScene} from './scenes/ModernTitleScene';
import {EnhancedFeatureScene} from './scenes/EnhancedFeatureScene';
import {StatsScene} from './scenes/StatsScene';
import {ModernCTAScene} from './scenes/ModernCTAScene';
import {SceneTransition} from './components/SceneTransition';

export const IlmTabPortraitEnhanced: React.FC = () => {
  // Ultra-fast for TikTok/Reels at 30fps
  const TITLE_DURATION = 66; // 2.2 seconds (+10%)
  const FEATURE_DURATION = 81; // 2.7 seconds each (-10%)
  const STATS_DURATION = 120; // 4 seconds
  const CTA_DURATION = 150; // 5 seconds
  const TRANSITION_DURATION = 10; // 0.33 seconds (faster for social)

  // ALL 7 features in correct order: Quran, Hadith, Dua, Prayer, Search, Favorites, 99 Names
  const features = [
    {
      image: 'images/QuranMode.png',
      title: 'Quran',
      subtitle: '159 translations',
      icon: '📖',
      gradient: {start: '#16213e', end: '#533483'},
      transition: 'zoom' as const,
    },
    {
      image: 'images/HadithMode.png',
      title: 'Hadith',
      subtitle: '14,840+ authentic',
      icon: '📜',
      gradient: {start: '#0f0f23', end: '#533483'},
      transition: 'slide' as const,
    },
    {
      image: 'images/DuaMode.png',
      title: 'Duas',
      subtitle: '100+ with audio',
      icon: '🤲',
      gradient: {start: '#16213e', end: '#0f3460'},
      transition: 'wipe' as const,
    },
    {
      image: 'images/PrayerSettings.png',
      title: 'Prayer Times',
      subtitle: 'Auto-location',
      icon: '🕌',
      gradient: {start: '#1a1a2e', end: '#0f3460'},
      transition: 'rotate' as const,
    },
    {
      image: 'images/QuranSearch.png',
      title: 'Search',
      subtitle: '41 languages',
      icon: '🔍',
      gradient: {start: '#16213e', end: '#0f3460'},
      transition: 'zoom' as const,
    },
    {
      image: 'images/Favorites.png',
      title: 'Favorites',
      subtitle: 'Save with notes',
      icon: '⭐',
      gradient: {start: '#1a1a2e', end: '#533483'},
      transition: 'slide' as const,
    },
    {
      image: 'images/99NamesOfAllah.png',
      title: '99 Names',
      subtitle: 'Beautiful meanings',
      icon: '✨',
      gradient: {start: '#0f0f23', end: '#533483'},
      transition: 'wipe' as const,
    },
  ];

  let currentFrame = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Title Scene */}
      <Sequence from={currentFrame} durationInFrames={TITLE_DURATION}>
        <ModernTitleScene />
      </Sequence>

      {/* Feature Scenes with Transitions */}
      {features.map((feature, index) => {
        currentFrame += index === 0 ? TITLE_DURATION : FEATURE_DURATION;
        const sceneStart = currentFrame;

        return (
          <React.Fragment key={feature.image}>
            {/* Transition before scene (except first) */}
            {index > 0 && (
              <Sequence from={sceneStart} durationInFrames={TRANSITION_DURATION}>
                <SceneTransition type={features[index - 1].transition} duration={TRANSITION_DURATION} />
              </Sequence>
            )}

            {/* Feature Scene */}
            <Sequence from={sceneStart} durationInFrames={FEATURE_DURATION}>
              <EnhancedFeatureScene
                imageSrc={staticFile(feature.image)}
                title={feature.title}
                subtitle={feature.subtitle}
                icon={feature.icon}
                gradientColors={feature.gradient}
              />
            </Sequence>
          </React.Fragment>
        );
      })}

      {/* Transition to Stats */}
      <Sequence
        from={currentFrame + FEATURE_DURATION}
        durationInFrames={TRANSITION_DURATION}
      >
        <SceneTransition type="zoom" duration={TRANSITION_DURATION} />
      </Sequence>

      {/* Stats Scene */}
      <Sequence
        from={currentFrame + FEATURE_DURATION}
        durationInFrames={STATS_DURATION}
      >
        <StatsScene />
      </Sequence>

      {/* Transition to CTA */}
      <Sequence
        from={currentFrame + FEATURE_DURATION + STATS_DURATION}
        durationInFrames={TRANSITION_DURATION}
      >
        <SceneTransition type="slide" duration={TRANSITION_DURATION} />
      </Sequence>

      {/* CTA Scene */}
      <Sequence
        from={currentFrame + FEATURE_DURATION + STATS_DURATION}
        durationInFrames={CTA_DURATION}
      >
        <ModernCTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
