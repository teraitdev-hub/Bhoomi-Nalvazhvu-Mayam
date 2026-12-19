import React from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Renders the transparent Bhoomi globe-and-people emblem paired with the
 * official website title "Bhoomi Nalvazhvu Mayam".
 * - variant="dark"  (for light header pill)
 * - variant="light" (for dark living-soil footer)
 */
export function BhoomiLogo({ height = 40, variant = 'dark', wordmarkColor }) {
  const src = variant === 'light' ? siteConfig.logoLightUrl : siteConfig.logoUrl;
  const textColor = wordmarkColor || (variant === 'light' ? '#F6F7F4' : '#171D18');

  return (
    <span className="bhoomi-brand-lockup">
      <img
        src={src}
        alt="Bhoomi Nalvazhvu Mayam Emblem"
        style={{ height, width: 'auto', objectFit: 'contain', display: 'block', flexShrink: 0 }}
      />
      <span className="bhoomi-brand-wordmark" style={{ color: textColor }}>
        Bhoomi Nalvazhvu Mayam
      </span>
    </span>
  );
}
