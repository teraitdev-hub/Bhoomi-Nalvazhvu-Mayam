import React, { useState } from 'react';
import { MdEco, MdLocalFlorist, MdSpa } from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { LeaderLineAnatomy } from '../components/LeaderLineAnatomy';
import { Reveal } from '../components/Reveal';

const FIELDWORK_IMAGES = [
  siteConfig.photos.tvmFestivalOutreach,
  siteConfig.photos.bhoomiHallWorkshop,
  siteConfig.photos.tvmAgriTraining,
  siteConfig.photos.turmericHerbalRows,
  siteConfig.photos.communityGrainSort,
];

export function EvmFieldworkPage() {
  const { t } = useLanguage();
  const [mode, setMode] = useState('broken');

  const isHealing = mode === 'healing';
  const cycle = isHealing ? t.evm.healingMode : t.evm.brokenMode;

  const evmAnatomyItems = t.evm.ap3Cards.map((card, idx) => ({
    title: card.title,
    desc: card.body,
    color: idx === 0 ? '#BA7D24' : '#4F7A28',
    Icon: idx === 0 ? MdLocalFlorist : MdSpa,
  }));

  return (
    <div className="theme-evm">
      <section className="page-hero">
        <div className="container">
          <span className="act-eyebrow" style={{ color: '#F6D594' }}>
            <span className="act-eyebrow-dot" />
            {t.evm.eyebrow}
          </span>
          <h1>{t.evm.heroTitle}</h1>
          <p>{t.evm.heroLead}</p>
        </div>
      </section>

      {/* Appendix 3: CAIY-Style Siddha EVM Formula Anatomy */}
      <section className="section section-sunlit sunlit-stage">
        <img src={siteConfig.elements.botanicalLeaves} alt="" aria-hidden="true" className="corner-leaf-decor corner-leaf-right" />
        <div className="container">
          <LeaderLineAnatomy
            eyebrow=""
            title={t.evm.ap3Title}
            imageSrc={siteConfig.elements.siddhaCutout}
            imageAlt={t.evm.ap3Title}
            items={evmAnatomyItems}
            accentColor="#BA7D24"
          />
        </div>
      </section>

      {/* Interactive Broken Loop vs Nalvazhvu Healing Circle */}
      <section className="section section-forest">
        <div className="container">
          <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', maxWidth: '34ch' }}>
            {t.evm.cycleTitle}
          </h2>
          <p style={{ color: 'rgba(247, 242, 232, 0.88)', maxWidth: '68ch' }}>{t.evm.cycleIntro}</p>

          <div style={{ display: 'flex', justifyContent: 'center', marginBlock: '1.5rem 2rem' }}>
            <div className="cycle-toggle" role="group" aria-label="Cycle Switcher">
              <button
                type="button"
                className={`cycle-toggle-btn ${!isHealing ? 'is-broken' : ''}`}
                onClick={() => setMode('broken')}
              >
                {t.evm.toggleBroken}
              </button>
              <button
                type="button"
                className={`cycle-toggle-btn ${isHealing ? 'is-healing' : ''}`}
                onClick={() => setMode('healing')}
              >
                {t.evm.toggleHealing}
              </button>
            </div>
          </div>

          <div key={mode} className="split-grid panel-swap">
            <div
              style={{
                padding: '1.5rem',
                borderRadius: 22,
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.16)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: '#CBE293', marginBottom: '0.75rem' }}>
                {isHealing && <MdEco size={18} aria-hidden="true" />}
                <span>{isHealing ? t.evm.toggleHealing : t.evm.toggleBroken}</span>
              </div>
              <div className="photo-frame" style={{ height: 240, marginBottom: '1rem' }}>
                <img
                  src={isHealing ? siteConfig.photos.stoneMortarHerbs : siteConfig.photos.tractorHarvest}
                  alt={cycle.headline}
                />
              </div>
              <h3 style={{ fontSize: '1.28rem', marginBottom: '0.45rem' }}>{cycle.headline}</h3>
              <p style={{ margin: 0, color: 'rgba(247, 242, 232, 0.88)', fontSize: '0.94rem' }}>{cycle.summary}</p>
            </div>

            <div style={{ display: 'grid', gap: '0.8rem' }}>
              {cycle.nodes.map((node) => (
                <div key={node.step} className="cycle-node-card">
                  <span
                    className="cycle-node-step"
                    style={{
                      backgroundColor: isHealing ? '#8DBB48' : '#CBE293',
                      color: '#16281F',
                    }}
                  >
                    {node.step}
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.02rem', color: '#FFFFFF' }}>
                      {node.title}
                    </div>
                    <div style={{ fontSize: '0.88rem', color: 'rgba(247, 242, 232, 0.84)' }}>{node.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2.1: ALL 5 Active Chengam Outreach Activities Displayed Openly With Own Photos */}
      <section className="section section-sunlit">
        <div className="container">
          <Reveal>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
              {t.evm.fieldTitle}
            </h2>
            <p style={{ maxWidth: '70ch', marginBottom: '1.5rem' }}>{t.evm.fieldIntro}</p>
          </Reveal>

          <div className="fieldwork-open-list">
            {t.evm.activities.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 60}>
                <article className={`fieldwork-story-row ${idx % 2 === 1 ? 'is-reversed' : ''}`}>
                  <div className="fieldwork-story-media">
                    <img
                      src={FIELDWORK_IMAGES[idx % FIELDWORK_IMAGES.length]}
                      alt={item.title}
                    />
                  </div>

                  <div style={{ paddingInline: '0.35rem' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.22rem 0.7rem',
                        borderRadius: 999,
                        background: 'var(--color-surface-sage)',
                        color: 'var(--color-forest)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        fontSize: '0.8rem',
                        letterSpacing: '0.04em',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {item.num}
                    </span>
                    <h3 style={{ fontSize: 'clamp(1.22rem, 2vw, 1.48rem)', marginBottom: '0.6rem', color: 'var(--color-forest)' }}>
                      {item.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.98rem', color: 'var(--color-ink-muted)' }}>
                      {item.detail}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
