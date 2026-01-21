import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface GeometricPatternProps {
  opacity?: number;
}

export const GeometricPattern: React.FC<GeometricPatternProps> = ({
  opacity = 0.1,
}) => {
  const frame = useCurrentFrame();

  // Slow rotation for subtle movement
  const rotation = interpolate(frame, [0, 300], [0, 360], {
    extrapolateRight: 'wrap',
  });

  return (
    <div
      style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Pattern 1: Large Star */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: '400px',
          height: '400px',
          transform: `rotate(${rotation}deg)`,
          opacity: opacity * 0.8,
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <polygon
            points="50,10 61,35 88,35 66,52 73,78 50,63 27,78 34,52 12,35 39,35"
            fill="none"
            stroke="rgba(124, 119, 198, 0.5)"
            strokeWidth="0.5"
          />
          <circle
            cx="50"
            cy="50"
            r="30"
            fill="none"
            stroke="rgba(255, 119, 198, 0.3)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Pattern 2: Geometric Grid */}
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '5%',
          width: '300px',
          height: '300px',
          transform: `rotate(${-rotation * 0.5}deg)`,
          opacity: opacity * 0.6,
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <path
            d="M25,25 L75,25 L75,75 L25,75 Z M50,25 L50,75 M25,50 L75,50 M25,25 L75,75 M75,25 L25,75"
            fill="none"
            stroke="rgba(120, 219, 255, 0.4)"
            strokeWidth="0.5"
          />
          <circle
            cx="50"
            cy="50"
            r="20"
            fill="none"
            stroke="rgba(124, 119, 198, 0.3)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Pattern 3: Corner Ornament */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '250px',
          height: '250px',
          opacity: opacity,
        }}
      >
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <path
            d="M0,0 Q30,0 30,30 T60,60"
            fill="none"
            stroke="rgba(124, 119, 198, 0.4)"
            strokeWidth="0.5"
          />
          <path
            d="M0,20 Q25,20 25,45 T50,70"
            fill="none"
            stroke="rgba(255, 119, 198, 0.3)"
            strokeWidth="0.5"
          />
        </svg>
      </div>

      {/* Pattern 4: Small Decorative Elements */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 360) / 8;
        const radius = 45;
        const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
        const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: '30px',
              height: '30px',
              transform: `translate(-50%, -50%) rotate(${rotation + angle}deg)`,
              opacity: opacity * 0.5,
            }}
          >
            <svg viewBox="0 0 20 20" width="100%" height="100%">
              <polygon
                points="10,2 12,8 18,8 13,12 15,18 10,14 5,18 7,12 2,8 8,8"
                fill="rgba(124, 119, 198, 0.2)"
                stroke="rgba(255, 119, 198, 0.3)"
                strokeWidth="0.5"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};
