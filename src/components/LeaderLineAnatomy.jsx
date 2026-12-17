import React from 'react';

/**
 * CAIY "The Formula Behind The Care" style angled leader-line anatomy diagram:
 * Displays a transparent PNG centerpiece on the left with crisp horizontal/angled
 * pointer lines extending to each concept explanation on the right.
 */
export function LeaderLineAnatomy({
  eyebrow,
  title,
  mutedTitle = '',
  imageSrc,
  imageAlt,
  items = [],
  accentColor = '#4F7A28',
}) {
  return (
    <div className="leader-anatomy">
      <div className="leader-anatomy-copy">
        {eyebrow && (
          <span className="act-eyebrow">
            <span className="act-eyebrow-dot" />
            {eyebrow}
          </span>
        )}
        <h2 style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', marginBottom: '0.5rem' }}>
          {title}{' '}
          {mutedTitle && <span className="heading-two-tone-muted">{mutedTitle}</span>}
        </h2>
      </div>

      <div className="leader-anatomy-stage">
        <div className="leader-centerpiece">
          <img src={imageSrc} alt={imageAlt} className="leader-png-cutout" />
        </div>

        <div className="leader-callouts">
          {items.map((item, idx) => {
            const Icon = item.Icon;
            const color = item.color || accentColor;
            return (
              <div key={idx} className="leader-callout-row">
                {Icon ? (
                  <span
                    className="leader-badge"
                    aria-hidden="true"
                    style={{
                      color,
                      backgroundColor: `${color}18`,
                      borderColor: `${color}45`,
                    }}
                  >
                    <Icon size={21} aria-hidden="true" />
                  </span>
                ) : (
                  <div className="leader-pointer" aria-hidden="true">
                    <span className="leader-pointer-dot" style={{ backgroundColor: color }} />
                    <span className="leader-pointer-stem" />
                  </div>
                )}
                <div className="leader-callout-text">
                  <div className="leader-callout-title" style={{ color }}>
                    {item.title}
                  </div>
                  <p className="leader-callout-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
