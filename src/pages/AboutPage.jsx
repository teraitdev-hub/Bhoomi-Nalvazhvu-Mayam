import React from 'react';
import {
  MdArrowForward,
  MdBalance,
  MdEco,
  MdGroups,
  MdLightbulbOutline,
  MdLocalFlorist,
  MdPersonOutline,
  MdPsychology,
  MdSpa,
  MdWorkspacePremium,
} from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { Reveal } from '../components/Reveal';

const OUTCOME_ICONS = [MdSpa, MdBalance, MdPsychology, MdLightbulbOutline];
const PEOPLE_KEYS = ['parvathi', 'punniamurthy', 'parthasarathy'];

function SpaceNodeCard({ space }) {
  return (
    <div className={`about-space-card ${space.featured ? 'is-featured' : ''}`}>
      <div
        style={{
          fontSize: '0.74rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--color-bhoomi-green)',
          marginBottom: '0.2rem',
        }}
      >
        {space.year}
      </div>
      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '0.92rem', color: 'var(--color-ink)', lineHeight: 1.35 }}>
        {space.name}
      </div>
    </div>
  );
}

export function AboutPage() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div className="theme-about">
      {/* Top Dark-Green Opening Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="act-eyebrow" style={{ color: '#CBE293' }}>
            <span className="act-eyebrow-dot" />
            {a.eyebrow}
          </span>
          <h1>{a.heroTitle}</h1>
          <p>{a.heroLead}</p>
        </div>
      </section>

      {/* Section 1: Core Beliefs */}
      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
              {a.beliefsTitle}
            </h2>

            <div className="about-belief-banner">
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.08rem, 1.8vw, 1.32rem)',
                  fontWeight: 600,
                  color: 'var(--color-forest)',
                  lineHeight: 1.5,
                }}
              >
                {a.beliefsStatement}
              </p>
            </div>

            <div style={{ marginTop: '1.75rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  color: 'var(--color-ink)',
                }}
              >
                {a.beliefsLeadLabel}
              </div>

              <div className="about-outcomes-grid">
                {a.beliefOutcomes.map((item, idx) => {
                  const Icon = OUTCOME_ICONS[idx % OUTCOME_ICONS.length];
                  return (
                    <div key={idx} className="about-outcome-card">
                      <span
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 12,
                          background: 'var(--color-surface-sage)',
                          color: 'var(--color-bhoomi-green)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontWeight: 700,
                          fontSize: '1rem',
                          color: 'var(--color-ink)',
                        }}
                      >
                        {item.title}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: KNA for Education's Journey Towards Living in Harmony with Mother Earth */}
      <section className="section section-alt">
        <div className="container">
          <Reveal>
            <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)', maxWidth: '42ch' }}>
              {a.journeyTitle}
            </h2>

            <div className="about-wellness-chain">
              {a.wellnessChain.map((step, idx) => (
                <React.Fragment key={idx}>
                  <span className="about-wellness-pill">{step}</span>
                  {idx < a.wellnessChain.length - 1 && (
                    <MdArrowForward size={18} color="#5A7A28" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </Reveal>

          <div className="about-journey-stack">
            {a.journeyMilestones.map((item, idx) => (
              <Reveal key={item.num} delay={idx * 60}>
                <article className="about-journey-card">
                  <div className="about-journey-head">
                    <span className="about-journey-num">{item.num}</span>
                    <div>
                      <h3 style={{ fontSize: '1.16rem', margin: '0 0 0.25rem', color: 'var(--color-forest)' }}>
                        {item.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '0.96rem', color: 'var(--color-ink-muted)' }}>{item.subtitle}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}

            {/* 03: Bhoomi Network (Est. 2008) & Experiential Learning Platforms */}
            <Reveal delay={120}>
              <article className="about-journey-card">
                <div className="about-journey-head">
                  <span className="about-journey-num">{a.bhoomiNetworkCard.num}</span>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.18rem', margin: '0 0 0.2rem', color: 'var(--color-forest)' }}>
                      {a.bhoomiNetworkCard.title}
                    </h3>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', color: 'var(--color-bhoomi-green)', marginBottom: '0.85rem' }}>
                      {a.bhoomiNetworkCard.subtitle}
                    </div>

                    <p style={{ margin: '0 0 0.5rem', fontSize: '0.95rem' }}>{a.bhoomiNetworkCard.commitIntro}</p>
                    <ul style={{ margin: '0 0 1rem', paddingLeft: '1.25rem', display: 'grid', gap: '0.35rem', fontSize: '0.93rem' }}>
                      {a.bhoomiNetworkCard.commitPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>

                    <p style={{ margin: '0 0 0.25rem', fontSize: '0.95rem' }}>{a.bhoomiNetworkCard.platformsIntro}</p>
                    <div className="about-flow-rows">
                      {[
                        a.bhoomiNetworkCard.platforms.slice(0, 3),
                        a.bhoomiNetworkCard.platforms.slice(3, 5),
                        a.bhoomiNetworkCard.platforms.slice(5),
                      ]
                        .filter((row) => row.length > 0)
                        .map((row, rIdx, rows) => (
                          <React.Fragment key={rIdx}>
                            <div className="about-flow-row">
                              {row.map((platform, idx) => (
                                <React.Fragment key={idx}>
                                  <div className="about-flow-node">{platform}</div>
                                  {idx < row.length - 1 && <span className="about-flow-link" aria-hidden="true" />}
                                </React.Fragment>
                              ))}
                            </div>
                            {rIdx < rows.length - 1 && <span className="about-flow-vstep" aria-hidden="true" />}
                          </React.Fragment>
                        ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* 04: Experiential Learning Spaces / Locations */}
            <Reveal delay={160}>
              <article className="about-journey-card">
                <div className="about-journey-head">
                  <span className="about-journey-num">04</span>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.18rem', margin: '0 0 0.25rem', color: 'var(--color-forest)' }}>
                      {a.spacesTitle}
                    </h3>

                    <div className="about-spaces-flow">
                      <div className="about-spaces-pair is-col1">
                        {a.spaces[0] && <SpaceNodeCard space={a.spaces[0]} />}
                        <span className="about-spaces-joint" aria-hidden="true" />
                        {a.spaces[1] && <SpaceNodeCard space={a.spaces[1]} />}
                      </div>

                      <span className="about-spaces-gap-link" aria-hidden="true" />

                      <div className="about-spaces-pair is-col2">
                        {a.spaces[2] && <SpaceNodeCard space={a.spaces[2]} />}
                        <span className="about-spaces-joint" aria-hidden="true" />
                        {a.spaces[3] && <SpaceNodeCard space={a.spaces[3]} />}
                      </div>

                      <span className="about-spaces-gap-link" aria-hidden="true" />

                      <div className="about-spaces-single">
                        {a.spaces[4] && <SpaceNodeCard space={a.spaces[4]} />}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Bhoomi Nalvazhvu Maiyam (Bhoomi Farmers Center) (Est. 2018) */}
      <section className="section">
        <div className="container">
          <div className="split-grid">
            <div>
              <h2 className="heading-bar" style={{ fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)' }}>
                {a.centreTitle}
              </h2>
              <p style={{ fontSize: '1rem' }}>{a.centreBody1}</p>
              <p style={{ fontSize: '1rem', margin: 0 }}>{a.centreBody2}</p>
            </div>

            <div className="photo-collage">
              <div className="photo-frame" style={{ height: 320 }}>
                <img src={siteConfig.photos.tvmTransplanting} alt={a.centreCaption} />
                <div className="photo-caption-bar">{a.centreCaption}</div>
              </div>
              <div className="photo-frame" style={{ height: 240 }}>
                <img src={siteConfig.photos.gumlapuramCottage} alt={a.centreTitle} />
              </div>
            </div>
          </div>

          <Reveal delay={80}>
            <div style={{ marginTop: '2rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '0.96rem',
                  color: 'var(--color-forest)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                }}
              >
                <MdEco size={18} aria-hidden="true" />
                <span>{a.centreWorkshopsLabel}</span>
              </div>
              <div className="about-platforms-list">
                {a.centreWorkshops.map((item, idx) => (
                  <span key={idx} className="about-platform-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 4: Resource Persons, Collaborators & On-Ground Team (Preserved) */}
      <section className="section section-alt">
        <div className="container">
          <h2 className="heading-bar" style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.7rem)' }}>
            {a.peopleTitle}
          </h2>

          <div className="people-grid">
            {a.people.map((person, idx) => {
              const photoKey = PEOPLE_KEYS[idx];
              const photoUrl = siteConfig.peoplePhotos?.[photoKey];
              return (
                <article key={idx} className="person-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {photoUrl ? (
                    <div className="photo-frame" style={{ height: 220, borderWidth: 3 }}>
                      <img src={photoUrl} alt={person.name} style={{ objectPosition: 'top center' }} />
                    </div>
                  ) : (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem',
                        borderRadius: 14,
                        background: 'var(--color-surface-sage)',
                      }}
                    >
                      <span
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          background: 'var(--color-forest)',
                          color: '#FFFFFF',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {idx === 1 ? (
                          <MdWorkspacePremium size={22} color="#E4EE9B" aria-hidden="true" />
                        ) : idx === 0 ? (
                          <MdLocalFlorist size={22} color="#E4EE9B" aria-hidden="true" />
                        ) : (
                          <MdGroups size={22} color="#E4EE9B" aria-hidden="true" />
                        )}
                      </span>
                      <span className="person-role" style={{ margin: 0 }}>{person.role}</span>
                    </div>
                  )}

                  {photoUrl && <span className="person-role" style={{ margin: 0 }}>{person.role}</span>}
                  <h3 style={{ fontSize: '1.22rem', margin: 0 }}>{person.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.94rem' }}>{person.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5: Team & Trustees (Ready for Upcoming Photos) */}
      <section className="section">
        <div className="container">
          <div className="about-pending-grid">
            <div>
              <h2 className="heading-bar" style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.7rem)' }}>
                {a.teamTitle}
              </h2>
              <div className="about-pending-card">
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--color-surface-sage)',
                    color: 'var(--color-forest)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MdGroups size={24} aria-hidden="true" />
                </span>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-ink-muted)' }}>{a.teamNote}</p>
              </div>
            </div>

            <div>
              <h2 className="heading-bar" style={{ fontSize: 'clamp(1.3rem, 2.1vw, 1.7rem)' }}>
                {a.trusteesTitle}
              </h2>
              <div className="about-pending-card">
                <span
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '50%',
                    background: 'var(--color-surface-sage)',
                    color: 'var(--color-forest)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MdPersonOutline size={24} aria-hidden="true" />
                </span>
                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--color-ink-muted)' }}>{a.trusteesNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
