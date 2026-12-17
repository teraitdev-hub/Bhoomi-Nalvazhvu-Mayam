import React from 'react';

/**
 * Organic torn-earth / natural soil-horizon edge transition (TerraFirma style)
 * connecting dark atmospheric heroes or soil bands cleanly into the sunlit cream canvas.
 */
export function OrganicEdge({ fill = '#F5EFE4', flip = false, overlap = true }) {
  return (
    <div
      className={`organic-edge ${flip ? 'is-flipped' : ''} ${overlap ? 'is-overlapping' : ''}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none" fill="none">
        <path
          d="M0 36 C 72 28, 128 48, 210 38 C 285 28, 330 16, 420 28 C 510 40, 560 54, 650 38 C 735 22, 810 14, 900 32 C 980 48, 1040 52, 1130 34 C 1220 18, 1320 26, 1440 42 L 1440 72 L 0 72 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
