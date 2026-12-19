import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MdAgriculture, MdArrowForward, MdEco, MdFavorite, MdSpa } from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { assetUrl, siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';
import { AnimatedStat } from '../components/AnimatedStat';
import { LeaderLineAnatomy } from '../components/LeaderLineAnatomy';

const PILLAR_KEYS = ['soil', 'livestock', 'human'];
const PILLAR_ICONS = {
  soil: MdSpa,
  livestock: MdAgriculture,
  human: MdFavorite,
};

export function HomePage() {
  const { t } = useLanguage();
  const [activePillar, setActivePillar] = useState('soil');
  const active = t.home.pillars[activePillar];

  const ecosystemAnatomyItems = [
    {
      title: t.home.pillars.soil.name,
      desc: t.home.pillars.soil.summary,
      color: '#4F7A28',
      Icon: MdSpa,
    },
    {
      title: t.home.pillars.livestock.name,
      desc: t.home.pillars.livestock.summary,
      color: '#BA7D24',
      Icon: MdAgriculture,
    },
    {
      title: t.home.pillars.human.name,
      desc: t.home.pillars.human.summary,
      color: '#A63D2F',
      Icon: MdFavorite,
    },
  ];

  return (
    <div className="theme-home">
      {/* 1. Full-Bleed Atmospheric Hero */}
      <section className="hero-fullbleed">
        <img src={siteConfig.photos.heroFarm} alt={t.home.photoCaption} className="hero-bg-img" />
        <div className="hero-bg-scrim" aria-hidden="true" />

        <div className="container hero-content-wrap">
          <div className="hero-split-bottom">
            <div>
              <span className="act-eyebrow hero-mobile-hide-kicker" style={{ color: 'var(--color-lime-cream)' }}>
                <span className="act-eyebrow-dot" />
                {t.home.kicker}
              </span>

              <h1 className="hero-display-title">
                {t.home.titleFirst ? (
                  <>
                    <span style={{ fontSize: '0.75em', color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>
                      {t.home.titleLeadSmall}
                    </span>{' '}
                    <span>{t.home.titleFirst}</span>{' '}
                    <span>{t.home.titleSecond}</span>{' '}
                    <span style={{ fontSize: '0.75em', color: 'rgba(255,255,255,0.9)', fontWeight: 700 }}>
                      {t.home.titleAndSmall}
                    </span>{' '}
                    <span>{t.home.titleThird}</span>
                  </>
                ) : (
                  <>
                    {t.home.titlePart1} <span>{t.home.titleAccent}</span>
                  </>
                )}
              </h1>

              <p className="hero-lead" style={{ marginBottom: 0 }}>{t.home.lead}</p>
            </div>

            <div className="hero-glass-pair">
              <div className="hero-glass-photo-card">
                <img src={siteConfig.photos.bhoomiCampusCover} alt="Bhoomi Network" />
                <a
                  href="https://bhoominetwork.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'absolute',
                    left: '12px',
                    right: '12px',
                    bottom: '12px',
                    textAlign: 'center',
                    background: 'transparent',
                    border: 'none',
                    textDecoration: 'none',
                    color: '#FFFFFF',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    textShadow: '0 2px 10px rgba(0, 0, 0, 0.92), 0 1px 3px rgba(0, 0, 0, 0.95)',
                  }}
                >
                  bhoominetwork.org
                </a>
              </div>

              <div className="hero-glass-note">
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'rgba(228, 238, 155, 0.2)',
                    border: '1px solid rgba(228, 238, 155, 0.5)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--color-lime-cream)',
                  }}
                >
                  <MdEco size={18} aria-hidden="true" />
                </span>
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '0.25rem' }}>
                    {t.home.heroGlassTitle}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.84)', lineHeight: 1.45 }}>
                    {t.home.heroGlassBody}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-strip">
          <div className="hero-marquee-viewport">
            <div className="hero-marquee-track">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  className="hero-marquee-group"
                  aria-hidden={dupIdx === 1 ? 'true' : undefined}
                >
                  {[...siteConfig.networkPartners, ...siteConfig.networkPartners].map((partner, idx) => (
                    <a
                      key={`${dupIdx}-${idx}-${partner.name}`}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-partner-logo-link"
                      title={partner.name}
                      aria-label={dupIdx === 0 && idx < siteConfig.networkPartners.length ? partner.name : undefined}
                      tabIndex={dupIdx === 1 || idx >= siteConfig.networkPartners.length ? -1 : 0}
                    >
                      <img src={partner.logo} alt={dupIdx === 0 ? partner.name : ''} className="hero-partner-logo-img" />
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Deep Sunlit Olive Spotlight — Interactive 3-Circle Ecosystem (Directly after Marquee) */}
      <section className="olive-spotlight">
        <div className="container">
          <span className="act-eyebrow olive-top-eyebrow">
            <span className="act-eyebrow-dot" />
            {t.home.triadEyebrow}
          </span>

          <div className="olive-stage-grid">
            <div key={activePillar} className="panel-swap">
              <div className="olive-objective-tag">
                {active.tag}
              </div>
              <h2 style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', color: '#FFFFFF', marginBottom: '0.8rem' }}>
                {active.name}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: '0.98rem', lineHeight: 1.62, marginBottom: '0.85rem' }}>
                {active.summary}
              </p>
              {active.detail && (
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.92rem', lineHeight: 1.6, margin: 0 }}>
                  {active.detail}
                </p>
              )}
            </div>

            <Reveal>
              <div className="triad-stage" role="group" aria-label={t.home.triadTitle}>
                <button
                  type="button"
                  className={`triad-label-btn is-soil ${activePillar === 'soil' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('soil')}
                >
                  {t.home.pillars.soil.name}
                </button>

                <button
                  type="button"
                  className={`triad-orb-btn is-soil ${activePillar === 'soil' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('soil')}
                  aria-label={t.home.pillars.soil.name}
                  aria-pressed={activePillar === 'soil'}
                >
                  <img src={siteConfig.photos.livingSoil} alt={t.home.pillars.soil.name} />
                </button>

                <button
                  type="button"
                  className={`triad-orb-btn is-human ${activePillar === 'human' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('human')}
                  aria-label={t.home.pillars.human.name}
                  aria-pressed={activePillar === 'human'}
                >
                  <img src={siteConfig.photos.rawFood} alt={t.home.pillars.human.name} />
                </button>

                <button
                  type="button"
                  className={`triad-orb-btn is-livestock ${activePillar === 'livestock' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('livestock')}
                  aria-label={t.home.pillars.livestock.name}
                  aria-pressed={activePillar === 'livestock'}
                >
                  <img src={siteConfig.photos.livestockCare} alt={t.home.pillars.livestock.name} />
                </button>

                <div className="triad-center-title" aria-hidden="true">
                  <span>Nature-Based</span>
                  <span style={{ color: 'var(--color-lime-cream)' }}>Wellbeing</span>
                </div>

                <button
                  type="button"
                  className={`triad-label-btn is-human ${activePillar === 'human' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('human')}
                >
                  {t.home.pillars.human.name}
                </button>

                <button
                  type="button"
                  className={`triad-label-btn is-livestock ${activePillar === 'livestock' ? 'is-active' : ''}`}
                  onClick={() => setActivePillar('livestock')}
                >
                  {t.home.pillars.livestock.name}
                </button>
              </div>
            </Reveal>

            <div>
              <div className="olive-callout-list" role="tablist" aria-label={t.home.triadTitle}>
                {PILLAR_KEYS.map((key) => {
                  const Icon = PILLAR_ICONS[key];
                  const item = t.home.pillars[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={activePillar === key}
                      className={`olive-callout-btn ${activePillar === key ? 'is-active' : ''}`}
                      onClick={() => setActivePillar(key)}
                    >
                      <span className="olive-icon-ring">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div>
                        <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.2rem' }}>
                          {item.name}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.78)', lineHeight: 1.4 }}>
                          {item.tag}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div key={`${activePillar}-brief`} className="olive-brief-block panel-swap">
            <div className="olive-brief-heading">
              <span className="act-eyebrow-dot" style={{ color: 'var(--color-lime-cream)' }} aria-hidden="true" />
              <span className="olive-brief-heading-name">{active.name}</span>
              <span className="olive-brief-heading-tag">· {active.tag}</span>
            </div>
            <div className="olive-horizontal-brief">
              {active.points.map((pt, i) => (
                <div key={i} className="olive-brief-card">
                  <span className="olive-brief-num">0{i + 1}</span>
                  <p>{pt}</p>
                </div>
              ))}
              <div className="olive-brief-card is-link">
                <span className="olive-brief-num">{t.home.bridgeHeading}</span>
                <p>{active.bridge}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAIY-Style Leader-Line Ecosystem Anatomy (Three interconnected forms of wellbeing) */}
      <section className="section section-sunlit sunlit-stage">
        <img src={siteConfig.elements.botanicalLeaves} alt="" aria-hidden="true" className="corner-leaf-decor corner-leaf-right" />
        <img src={siteConfig.elements.botanicalLeaves} alt="" aria-hidden="true" className="corner-leaf-decor corner-leaf-left" />

        <div className="container">
          <Reveal>
            <LeaderLineAnatomy
              title={t.home.triadTitle}
              imageSrc={siteConfig.elements.wellbeingIsland}
              imageAlt={t.home.triadTitle}
              items={ecosystemAnatomyItems}
            />
          </Reveal>
        </div>
      </section>

      {/* 4. Asymmetric Bento Photo Mosaic — Vision, Mission & Living Roots */}
      <section className="section section-sunlit">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: '46rem', marginInline: 'auto' }}>
              <span className="act-eyebrow">
                <span className="act-eyebrow-dot" />
                {t.home.visionMissionEyebrow}
              </span>
              <h2 style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', marginBottom: 0 }}>
                {t.home.bentoTitleMuted}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bento-mosaic">
              <article className="bento-photo-tile is-tall">
                <img src={siteConfig.photos.seedGerminating} alt={t.home.pillars.soil.name} />
                <div className="bento-glass-caption">
                  <span className="bento-glass-tag">{t.home.pillars.soil.tag}</span>
                  <h3 style={{ color: '#FFFFFF', fontSize: '1.22rem', marginBottom: '0.35rem' }}>
                    {t.home.pillars.soil.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.88)' }}>
                    {t.home.pillars.soil.summary}
                  </p>
                </div>
              </article>

              <div className="bento-right-stack">
                <article className="bento-photo-tile" style={{ minHeight: 255 }}>
                  <img src={siteConfig.photos.ecoFarmTerrace} alt={t.home.vision.title} />
                  <div className="bento-glass-caption">
                    <span className="bento-glass-tag">{t.home.vision.label}</span>
                    <h3 style={{ color: '#FFFFFF', fontSize: '1.22rem', marginBottom: '0.3rem' }}>
                      {t.home.vision.title}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.88rem', color: 'rgba(255,255,255,0.88)' }}>
                      {t.home.vision.body}
                    </p>
                  </div>
                </article>

                <div className="bento-right-bottom">
                  <article className="bento-photo-tile">
                    <img src={siteConfig.photos.womenFarmersField} alt={t.home.mission.title} />
                    <div className="bento-glass-caption">
                      <span className="bento-glass-tag">{t.home.mission.label}</span>
                      <h3 style={{ color: '#FFFFFF', fontSize: '1.08rem', marginBottom: '0.25rem' }}>
                        {t.home.mission.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.88)' }}>
                        {t.home.mission.body}
                      </p>
                    </div>
                  </article>

                  <article className="bento-photo-tile">
                    <img src={siteConfig.photos.tvmPongalCow} alt={t.home.pillars.livestock.name} />
                    <div className="bento-glass-caption">
                      <span className="bento-glass-tag">{t.home.pillars.livestock.tag}</span>
                      <h3 style={{ color: '#FFFFFF', fontSize: '1.08rem', marginBottom: '0.25rem' }}>
                        {t.home.pillars.livestock.name}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.82rem', color: 'rgba(255,255,255,0.88)' }}>
                        {t.home.pillars.livestock.summary}
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Minimalist Impact Numbers Bar (Scroll Count-Up) */}
      <section className="section section-sunlit impact-wheat-section" style={{ paddingTop: '1.5rem' }}>
        <img src={siteConfig.elements.wheatEdge} alt="" aria-hidden="true" className="impact-wheat-corner is-left" />
        <img src={siteConfig.elements.wheatEdge} alt="" aria-hidden="true" className="impact-wheat-corner is-right" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <Reveal>
            <div className="impact-strip-header">
              <h2 style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', margin: 0 }}>
                {t.home.impactTitleDark}
              </h2>
              <p style={{ margin: 0, fontSize: '0.96rem' }}>{t.home.impactSummary}</p>
            </div>

            <div className="impact-numbers-grid">
              {t.home.impactStats.map((stat, idx) => (
                <div key={idx}>
                  <div className="impact-big-num">
                    <AnimatedStat value={stat.value} />
                  </div>
                  <div style={{ fontSize: '0.88rem', marginTop: '0.3rem' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Frosted-Glass Page Portals on Sunlit Cream */}
      <section className="section section-sunlit">
        <div className="container">
          <Reveal>
            <span className="act-eyebrow">
              <span className="act-eyebrow-dot" />
              {t.home.portalsEyebrow}
            </span>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
              {t.home.portalsTitle}
            </h2>
          </Reveal>

          <Reveal delay={90}>
            <div className="portals-grid">
              {t.home.portals.map((card) => (
                <Link key={card.to} to={card.to} className="portal-card">
                  <img src={assetUrl(card.image)} alt={card.title} />
                  <div className="portal-card-body">
                    <h3 style={{ fontSize: '1.18rem', margin: 0 }}>{card.title}</h3>
                    <p style={{ fontSize: '0.86rem', margin: 0, color: 'rgba(255,255,255,0.84)' }}>{card.desc}</p>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 700, color: 'var(--color-lime-cream)', fontSize: '0.88rem', marginTop: '0.25rem' }}>
                      <span>{card.cta}</span>
                      <MdArrowForward size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
