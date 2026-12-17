import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';

const IMPACT_ACCENTS = ['#0284C7', '#059669', '#EA580C', '#4F46E5', '#B45309'];

/**
 * Displays the official Ministry of Health & Family Welfare (Government of India)
 * "Impact of Antimicrobial Resistance" graphic in a compact side-by-side frame
 * alongside translated impact highlights.
 */
export function GoIAmrGraphic() {
  const { t } = useLanguage();

  return (
    <figure className="goi-amr-card" style={{ margin: 0 }}>
      <div className="goi-amr-grid">
        <div className="goi-amr-media">
          <img
            src={siteConfig.photos.mohfwAmr}
            alt={t.crisis.goiTitle}
            style={{ width: '100%', height: 'auto', display: 'block' }}
          />
        </div>

        <div>
          <figcaption
            style={{
              fontSize: '0.76rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              color: '#475569',
              marginBottom: '0.35rem',
            }}
          >
            {t.crisis.goiCaption}
          </figcaption>

          <h3 style={{ fontSize: 'clamp(1.14rem, 2vw, 1.4rem)', margin: 0, color: '#1A2433' }}>
            {t.crisis.goiTitle}
          </h3>

          <div className="goi-impact-list">
            {t.crisis.goiImpacts.map((impact, idx) => (
              <div key={idx} className="goi-impact-row">
                <span
                  className="goi-impact-num"
                  style={{ backgroundColor: IMPACT_ACCENTS[idx % IMPACT_ACCENTS.length] }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{impact}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </figure>
  );
}
