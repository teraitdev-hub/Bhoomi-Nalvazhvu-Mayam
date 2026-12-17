import React from 'react';
import { MdArrowDownward, MdMedication } from 'react-icons/md';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';

/**
 * Compact Circular-Routed Food-Chain Life Cycle Diagram:
 * Desktop (>= 820px) fits comfortably in a single viewport with curved SVG routing;
 * Mobile (< 820px) renders compact horizontal pill nodes inside a 2-branch loop.
 */
export function AmrLifecycleDiagram() {
  const { t } = useLanguage();
  const nodes = t.crisis.lifecycleNodes;

  const orbitNodes = [
    { id: 'animals', photo: siteConfig.photos.gumlapuramPloughCattle, label: nodes.animals, left: '50%', top: '13%' },
    { id: 'rawFood', photo: siteConfig.photos.bhoomiSantheMarket, label: nodes.rawFood, left: '84%', top: '50%' },
    { id: 'humans', photo: siteConfig.photos.villageWorkshop, label: nodes.humans, left: '50%', top: '87%', isHumans: true },
    { id: 'water', photo: siteConfig.photos.ruralPondWater, label: nodes.water, left: '20.5%', top: '79%' },
    { id: 'soil', photo: siteConfig.photos.tvmMilletHarvest, label: nodes.environment, left: '11.5%', top: '50%' },
    { id: 'manure', photo: siteConfig.photos.waterChannel, label: nodes.manure, left: '20.5%', top: '21%' },
  ];

  return (
    <div className="lifecycle-board">
      <h3 style={{ fontSize: 'clamp(1.18rem, 2vw, 1.42rem)', marginBottom: '0.25rem' }}>
        {t.crisis.lifecycleTitle}
      </h3>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.9rem' }}>{t.crisis.lifecycleSub}</p>

      {/* Top Trigger: Antimicrobial Drugs */}
      <div className="lifecycle-trigger-wrap">
        <div className="lifecycle-trigger-pill">
          <MdMedication size={16} aria-hidden="true" />
          <span>{nodes.drugs}</span>
        </div>
        <span className="lifecycle-trigger-stem" aria-hidden="true">
          <MdArrowDownward size={18} />
        </span>
      </div>

      {/* Desktop Compact Circular Orbit (>= 820px) */}
      <div className="lifecycle-orbit-stage">
        <svg className="lifecycle-orbit-svg" viewBox="0 0 620 390" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <marker id="amr-arrow-direct" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#A13029" />
            </marker>
            <marker id="amr-arrow-indirect" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#5A7A28" />
            </marker>
          </defs>

          <ellipse
            cx="310"
            cy="195"
            rx="224"
            ry="145"
            fill="none"
            stroke="rgba(90, 122, 40, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />

          {/* Right Semicircle: Direct Animal Food Chain Route */}
          <path d="M 384 58 Q 506 76 518 140" className="lifecycle-flow-path" stroke="#A13029" markerEnd="url(#amr-arrow-direct)" />
          <path d="M 518 250 Q 504 316 384 334" className="lifecycle-flow-path" stroke="#A13029" markerEnd="url(#amr-arrow-direct)" />

          {/* Left Semicircle: Indirect Manure -> Soil -> Water -> Humans Route */}
          <path d="M 236 54 Q 214 58 198 66" className="lifecycle-flow-path" stroke="#5A7A28" markerEnd="url(#amr-arrow-indirect)" />
          <path d="M 88 128 Q 76 136 72 144" className="lifecycle-flow-path" stroke="#5A7A28" markerEnd="url(#amr-arrow-indirect)" />
          <path d="M 72 248 Q 76 256 88 264" className="lifecycle-flow-path" stroke="#5A7A28" markerEnd="url(#amr-arrow-indirect)" />
          <path d="M 198 326 Q 214 334 236 338" className="lifecycle-flow-path" stroke="#5A7A28" markerEnd="url(#amr-arrow-indirect)" />
        </svg>

        <div className="lifecycle-orbit-hub">{t.crisis.goiCenter}</div>

        {orbitNodes.map((node) => (
          <div
            key={node.id}
            className={`lifecycle-orbit-node ${node.isHumans ? 'is-humans' : ''}`}
            style={{ left: node.left, top: node.top }}
          >
            <img src={node.photo} alt={node.label} className="lifecycle-orbit-img" />
            <span className="lifecycle-orbit-label">{node.label}</span>
          </div>
        ))}
      </div>

      {/* Tablet & Mobile Compact Loop (< 820px) */}
      <div className="lifecycle-mobile-flow">
        <div className="lifecycle-mobile-card">
          <img src={siteConfig.photos.gumlapuramPloughCattle} alt={nodes.animals} className="lifecycle-orbit-img" />
          <span className="lifecycle-orbit-label">{nodes.animals}</span>
        </div>

        <div className="lifecycle-mobile-branches">
          <div className="lifecycle-mobile-branch">
            <MdArrowDownward size={16} color="#A13029" aria-hidden="true" />
            <div className="lifecycle-mobile-card">
              <img src={siteConfig.photos.bhoomiSantheMarket} alt={nodes.rawFood} className="lifecycle-orbit-img" />
              <span className="lifecycle-orbit-label">{nodes.rawFood}</span>
            </div>
            <MdArrowDownward size={16} color="#A13029" aria-hidden="true" />
          </div>

          <div className="lifecycle-mobile-branch">
            <MdArrowDownward size={16} color="#5A7A28" aria-hidden="true" />
            <div className="lifecycle-mobile-card">
              <img src={siteConfig.photos.waterChannel} alt={nodes.manure} className="lifecycle-orbit-img" />
              <span className="lifecycle-orbit-label">{nodes.manure}</span>
            </div>
            <MdArrowDownward size={16} color="#5A7A28" aria-hidden="true" />
            <div className="lifecycle-mobile-card">
              <img src={siteConfig.photos.tvmMilletHarvest} alt={nodes.environment} className="lifecycle-orbit-img" />
              <span className="lifecycle-orbit-label">{nodes.environment}</span>
            </div>
            <MdArrowDownward size={16} color="#5A7A28" aria-hidden="true" />
            <div className="lifecycle-mobile-card">
              <img src={siteConfig.photos.ruralPondWater} alt={nodes.water} className="lifecycle-orbit-img" />
              <span className="lifecycle-orbit-label">{nodes.water}</span>
            </div>
            <MdArrowDownward size={16} color="#5A7A28" aria-hidden="true" />
          </div>
        </div>

        <div className="lifecycle-mobile-card is-humans">
          <img src={siteConfig.photos.villageWorkshop} alt={nodes.humans} className="lifecycle-orbit-img" />
          <span className="lifecycle-orbit-label">{nodes.humans}</span>
        </div>
      </div>
    </div>
  );
}
