import React from 'react';
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import { SiGooglemaps } from 'react-icons/si';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';
import { BhoomiLogo } from './BhoomiLogo';

const SOCIAL_LINKS = [
  { key: 'facebook', label: 'Facebook', Icon: FaFacebookF },
  { key: 'instagram', label: 'Instagram', Icon: FaInstagram },
  { key: 'youtube', label: 'YouTube', Icon: FaYoutube },
  { key: 'whatsapp', label: 'WhatsApp', Icon: FaWhatsapp },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="site-footer">
      <div className="container" style={{ paddingTop: '2.25rem', position: 'relative', zIndex: 2 }}>
        <div className="footer-grid">
          <div>
            <div style={{ marginBottom: '0.85rem' }}>
              <BhoomiLogo height={44} variant="light" />
            </div>
            <p style={{ fontSize: '0.88rem', margin: 0 }}>{t.footer.about}</p>
          </div>

          <div className="footer-info-cluster">
            <div className="footer-info-columns">
              <div>
                <h3 className="footer-heading">{t.footer.centresTitle}</h3>
                <ul className="footer-links">
                  {t.footer.centres.map((centre, i) => (
                    <li key={i} style={{ opacity: 0.9 }}>
                      <a
                        href={siteConfig.centreMapUrls[i] || siteConfig.contact.addressMapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}
                      >
                        <SiGooglemaps size={14} color="#E4EE9B" aria-hidden="true" />
                        <span>{centre.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="footer-heading">{t.footer.contactTitle}</h3>
                <ul className="footer-links">
                  <li>
                    <a
                      href={siteConfig.contact.addressMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.4rem', textDecoration: 'none' }}
                    >
                      <SiGooglemaps size={15} color="#E4EE9B" style={{ flexShrink: 0, marginTop: 4 }} aria-hidden="true" />
                      <span>{siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={siteConfig.contact.registeredOfficeMapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'flex-start', gap: '0.4rem', textDecoration: 'none' }}
                    >
                      <SiGooglemaps size={15} color="#E4EE9B" style={{ flexShrink: 0, marginTop: 4 }} aria-hidden="true" />
                      <span>
                        <strong style={{ color: '#E4EE9B', fontWeight: 600 }}>{t.about.officeLabel}:</strong>{' '}
                        {t.about.officeAddress}
                      </span>
                    </a>
                  </li>
                  <li>{siteConfig.contact.phone}</li>
                  <li style={{ wordBreak: 'break-word' }}>{siteConfig.contact.email}</li>
                </ul>
              </div>
            </div>

            <div className="footer-social-row" aria-label="Social Media">
              {SOCIAL_LINKS.map(({ key, label, Icon }) => (
                <a
                  key={key}
                  href={siteConfig.social[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`footer-social-btn is-${key}`}
                  aria-label={label}
                  title={label}
                >
                  <Icon size={17} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
