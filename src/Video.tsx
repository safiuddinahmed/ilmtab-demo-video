import React from 'react';
import {AbsoluteFill, Sequence, staticFile} from 'remotion';
import {TitleScene} from './scenes/TitleScene';
import {FeatureScene} from './scenes/FeatureScene';
import {CTAScene} from './scenes/CTAScene';

export const IlmTabDemo: React.FC = () => {
  // Scene durations at 30fps
  const TITLE_DURATION = 150; // 5 seconds
  const FEATURE_DURATION = 240; // 8 seconds each
  const CTA_DURATION = 150; // 5 seconds

  const scenes = [
    {
      image: 'images/QuranMode.png',
      text: 'Daily Quran verses with 159 translations',
      bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
      image: 'images/PrayerSettings.png',
      text: 'Never miss prayer times - Auto location detection',
      bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
      image: 'images/HadithMode.png',
      text: '14,840+ authentic Hadith from trusted sources',
      bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
    {
      image: 'images/DuaMode.png',
      text: '100+ daily supplications with audio playback',
      bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    },
    {
      image: 'images/QuranSearch.png',
      text: 'Powerful search across 41 languages',
      bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    },
    {
      image: 'images/Favorites.png',
      text: 'Save favorites with personal notes',
      bg: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    },
    {
      image: 'images/99NamesOfAllah.png',
      text: 'Explore the 99 Names of Allah',
      bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    },
  ];

  let currentFrame = 0;

  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {/* Title Scene */}
      <Sequence from={currentFrame} durationInFrames={TITLE_DURATION}>
        <TitleScene />
      </Sequence>

      {/* Feature Scenes */}
      {scenes.map((scene, index) => {
        currentFrame += index === 0 ? TITLE_DURATION : FEATURE_DURATION;
        return (
          <Sequence
            key={scene.image}
            from={currentFrame}
            durationInFrames={FEATURE_DURATION}
          >
            <FeatureScene
              imageSrc={scene.image}
              text={scene.text}
              backgroundColor={scene.bg}
            />
          </Sequence>
        );
      })}

      {/* CTA Scene */}
      <Sequence
        from={currentFrame + FEATURE_DURATION}
        durationInFrames={CTA_DURATION}
      >
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
