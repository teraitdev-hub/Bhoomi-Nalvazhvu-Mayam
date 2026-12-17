import React from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function FloatingCallButton() {
  const { t } = useLanguage();
  const telHref = `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`;
  const label = `${t.footer?.reachTitle || 'Call'} — ${siteConfig.contact.phone}`;

  return (
    <a
      href={telHref}
      className="floating-call-btn"
      aria-label={label}
      title={label}
    >
      <img src={siteConfig.elements.callIcon} alt={label} />
    </a>
  );
}
