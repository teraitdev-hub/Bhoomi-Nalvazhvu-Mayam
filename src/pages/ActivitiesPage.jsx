import React, { useEffect, useState } from 'react';
import { MdChevronLeft, MdChevronRight, MdClose, MdLocationOn, MdOpenInNew, MdZoomIn } from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';

export function ActivitiesPage() {
  const { t } = useLanguage();
  const act = t.activities;
  const [selectedIdx, setSelectedIdx] = useState(null);

  const photos = siteConfig.campPhotos || [];

  useEffect(() => {
    if (selectedIdx === null) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') setSelectedIdx(null);
      if (e.key === 'ArrowRight') setSelectedIdx((prev) => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelectedIdx((prev) => (prev - 1 + photos.length) % photos.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIdx, photos.length]);

  return (
    <div className="theme-activities">
      {/* Compact Hero Banner */}
      <section className="page-hero">
        <div className="container">
          <span className="act-eyebrow" style={{ color: '#CBE293' }}>
            <span className="act-eyebrow-dot" />
            {act.eyebrow}
          </span>
          <h1>{act.heroTitle}</h1>
          <p>{act.heroLead}</p>
        </div>
      </section>

      {/* Kurumapatti Camp 4 Key Highlights */}
      <section className="section">
        <div className="container">
          <Reveal>
            <a
              href={siteConfig.kurumapattiMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.32rem 0.78rem',
                borderRadius: 999,
                background: 'var(--color-surface-sage)',
                border: '1px solid rgba(90, 122, 40, 0.28)',
                color: 'var(--color-bhoomi-green)',
                fontWeight: 700,
                fontSize: '0.78rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                textDecoration: 'none',
                marginBottom: '0.65rem',
              }}
            >
              <MdLocationOn size={16} aria-hidden="true" />
              <span>{act.campTag}</span>
              <MdOpenInNew size={14} aria-hidden="true" />
            </a>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
              {act.campTitle}
            </h2>
          </Reveal>

          <div className="camp-points-grid">
            {act.campPoints.map((pt, idx) => (
              <Reveal key={pt.num} delay={idx * 50}>
                <article className="camp-point-card">
                  <span className="camp-point-num">{pt.num}</span>
                  <p style={{ margin: 0, fontSize: '0.96rem', fontWeight: 600, color: 'var(--color-ink)', lineHeight: 1.5 }}>
                    {pt.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3x3 Documentary Field Photo Gallery */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
              {act.galleryTitle}
            </h2>
            <p style={{ margin: '0 0 1.4rem', fontSize: '0.94rem', color: 'var(--color-ink-muted)' }}>
              {act.galleryHint}
            </p>
          </Reveal>

          <div className="camp-gallery-grid">
            {photos.map((src, idx) => {
              const caption = act.photos[idx] || '';
              return (
                <Reveal key={src} delay={(idx % 3) * 50}>
                  <button
                    type="button"
                    className="camp-gallery-card"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={caption || `Camp photo ${idx + 1}`}
                  >
                    <div className="camp-gallery-media">
                      <img src={src} alt={caption} loading="lazy" />
                      <span className="camp-gallery-zoom" aria-hidden="true">
                        <MdZoomIn size={18} />
                      </span>
                    </div>
                    <div className="camp-gallery-caption">
                      <span className="camp-gallery-index">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{caption}</span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedIdx !== null && photos[selectedIdx] && (
        <div
          className="camp-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={act.photos[selectedIdx] || act.galleryTitle}
          onClick={() => setSelectedIdx(null)}
        >
          <div className="camp-lightbox-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="camp-lightbox-close"
              onClick={() => setSelectedIdx(null)}
              aria-label="Close"
            >
              <MdClose size={22} />
            </button>

            <div className="camp-lightbox-stage">
              <button
                type="button"
                className="camp-lightbox-nav is-prev"
                onClick={() => setSelectedIdx((selectedIdx - 1 + photos.length) % photos.length)}
                aria-label="Previous photo"
              >
                <MdChevronLeft size={26} />
              </button>

              <img
                src={photos[selectedIdx]}
                alt={act.photos[selectedIdx] || ''}
                className="camp-lightbox-img"
              />

              <button
                type="button"
                className="camp-lightbox-nav is-next"
                onClick={() => setSelectedIdx((selectedIdx + 1) % photos.length)}
                aria-label="Next photo"
              >
                <MdChevronRight size={26} />
              </button>
            </div>

            <div className="camp-lightbox-footer">
              <span>{act.photos[selectedIdx]}</span>
              <span className="camp-lightbox-counter">
                {selectedIdx + 1} / {photos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
