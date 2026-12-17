import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { AmrLifecycleDiagram } from '../components/AmrLifecycleDiagram';
import { GoIAmrGraphic } from '../components/GoIAmrGraphic';
import { Reveal } from '../components/Reveal';
import { AnimatedStat } from '../components/AnimatedStat';

function TenPersonScale({ filledCount }) {
  const dots = Array.from({ length: 10 }, (_, idx) => {
    const pos = idx + 1;
    if (pos <= Math.floor(filledCount)) return 'is-filled';
    if (pos === Math.ceil(filledCount) && filledCount % 1 >= 0.3) return 'is-half';
    return '';
  });

  return (
    <div className="dot-scale" aria-hidden="true">
      {dots.map((state, idx) => (
        <span key={idx} className={`dot-unit ${state}`} />
      ))}
    </div>
  );
}

export function CrisisPage() {
  const { t } = useLanguage();

  return (
    <div className="theme-crisis">
      <section className="page-hero">
        <div className="container">
          <span className="act-eyebrow" style={{ color: '#F7C9B6' }}>
            <span className="act-eyebrow-dot" />
            {t.crisis.eyebrow}
          </span>
          <h1>{t.crisis.heroTitle}</h1>
          <p>{t.crisis.heroLead}</p>
        </div>
      </section>

      {/* Appendix 1: Anaemia & Nutrient Deficiencies */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="act-eyebrow" style={{ color: 'var(--color-terracotta)' }}>
                <span className="act-eyebrow-dot" />
                {t.crisis.ap1Tag}
              </span>
              <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
                {t.crisis.ap1Title}
              </h2>
              <p style={{ fontSize: '1.02rem' }}>{t.crisis.ap1Body}</p>
              <div className="bridge-box">
                <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--color-ink)' }}>
                  {t.crisis.ap1Solution}
                </div>
              </div>
            </div>

            <div className="photo-frame" style={{ height: 340 }}>
              <img src={siteConfig.photos.tvmFoodStall} alt={t.crisis.ap1Title} />
              <div className="photo-caption-bar">{t.crisis.ap1Source}</div>
            </div>
          </div>

          <div className="stat-human-list">
            {t.crisis.ap1Stats.map((stat, idx) => (
              <div key={idx} className="stat-human-card">
                <span className="stat-figure">
                  <AnimatedStat value={stat.value} />
                </span>
                <div style={{ fontWeight: 700, color: 'var(--color-ink)', marginTop: '0.35rem' }}>
                  {stat.title}
                </div>
                <TenPersonScale filledCount={stat.dots} />
                <p style={{ margin: 0, fontSize: '0.88rem' }}>{stat.note}</p>
              </div>
            ))}
          </div>

          <Reveal delay={80}>
            <div style={{ marginTop: '2.25rem' }}>
              <h3 style={{ fontSize: '1.22rem', marginBottom: '0.4rem' }}>{t.crisis.ap1ChainTitle}</h3>
              <div className="cause-chain-grid">
                {t.crisis.ap1Chain.map((node, idx) => (
                  <div key={idx} className={`cause-chain-node ${node.solution ? 'is-solution' : ''}`}>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', color: node.solution ? 'var(--color-bhoomi-green)' : 'var(--color-terracotta)' }}>
                      {node.step}
                    </span>
                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-ink)' }}>{node.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Appendix 2: Livestock Antibiotics, Food Chain Lifecycle & GoI MoHFW AMR Graphic */}
      <section className="section section-alt">
        <div className="container">
          <span className="act-eyebrow" style={{ color: 'var(--color-alert-crimson)' }}>
            <span className="act-eyebrow-dot" />
            {t.crisis.ap2Tag}
          </span>
          <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', maxWidth: '34ch' }}>
            {t.crisis.ap2Title}
          </h2>
          <p style={{ maxWidth: '75ch', fontSize: '1.02rem' }}>{t.crisis.ap2Body}</p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '1rem',
              marginTop: '1.25rem',
            }}
          >
            {t.crisis.ap2Stats.map((item, idx) => (
              <div
                key={idx}
                style={{
                  padding: '1.15rem',
                  borderRadius: 16,
                  background: 'var(--color-forest)',
                  color: '#FFFFFF',
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.7rem', color: '#F6D594', fontWeight: 700 }}>
                  <AnimatedStat value={item.value} />
                </div>
                <div style={{ fontSize: '0.88rem', marginTop: '0.25rem' }}>{item.label}</div>
              </div>
            ))}
          </div>

          {/* PDF Page 6 Framed Photo Life-Cycle Diagram */}
          <AmrLifecycleDiagram />

          {/* PDF Page 7 Official Government of India MoHFW AMR Graphic */}
          <div style={{ marginTop: '2.25rem' }}>
            <GoIAmrGraphic />
          </div>

          {/* 3 Stakeholder Communities */}
          <div
            style={{
              marginTop: '2rem',
              padding: '1.35rem 1.5rem',
              borderRadius: 18,
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
            }}
          >
            <div style={{ fontWeight: 700, color: 'var(--color-ink)', marginBottom: '0.65rem' }}>
              {t.crisis.stakeholdersTitle}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
              {t.crisis.stakeholders.map((group, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: '0.48rem 0.95rem',
                    borderRadius: 999,
                    background: 'var(--color-forest)',
                    color: '#FFFFFF',
                    fontSize: '0.86rem',
                    fontWeight: 600,
                  }}
                >
                  {group}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
