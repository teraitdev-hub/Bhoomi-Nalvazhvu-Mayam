import React, { useState } from 'react';
import { MdAccessTime, MdEmail, MdPhone, MdSend, MdVerifiedUser } from 'react-icons/md';
import { SiGooglemaps } from 'react-icons/si';
import { useLanguage } from '../i18n/LanguageContext';
import { siteConfig } from '../config/siteConfig';

export function ContactPage() {
  const { t, lang } = useLanguage();
  const [role, setRole] = useState('partner');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: 'idle', message: '', id: '' });

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim());
    if (!formData.name.trim() || !emailOk || !formData.message.trim()) {
      setStatus({ type: 'error', message: t.contact.form.validationError, id: '' });
      return;
    }

    setStatus({ type: 'submitting', message: '', id: '' });
    const payload = { role, language: lang, ...formData, submittedAt: new Date().toISOString() };

    try {
      if (siteConfig.formMode === 'apps-script' || (siteConfig.appsScriptUrl && siteConfig.formMode === 'auto')) {
        const res = await fetch(siteConfig.appsScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        setStatus({
          type: 'success',
          message: t.contact.form.successAutoReply,
          id: data.inquiryId || `BNM-${Date.now().toString().slice(-6)}`,
        });
        setFormData({ name: '', email: '', phone: '', organization: '', message: '' });
        return;
      }

      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || 'Server error');
      }

      const result = await response.json();
      setStatus({
        type: 'success',
        message: t.contact.form.successAutoReply,
        id: result.inquiryId || `BNM-${Date.now().toString().slice(-6)}`,
      });
      setFormData({ name: '', email: '', phone: '', organization: '', message: '' });
    } catch (err) {
      if (siteConfig.formMode === 'auto' && err.message !== 'Server error') {
        setStatus({
          type: 'success',
          message: `${t.contact.form.successAutoReply} (Frontend preview mode — start backend or set Apps Script URL for live Gmail.)`,
          id: `PREVIEW-${Date.now().toString().slice(-5)}`,
        });
        setFormData({ name: '', email: '', phone: '', organization: '', message: '' });
      } else {
        setStatus({ type: 'error', message: `${t.contact.form.errorTitle}: ${err.message}`, id: '' });
      }
    }
  };

  return (
    <div className="theme-contact">
      <section className="page-hero">
        <div className="container">
          {t.contact.eyebrow && (
            <span className="act-eyebrow" style={{ color: '#CBE293' }}>
              <span className="act-eyebrow-dot" />
              {t.contact.eyebrow}
            </span>
          )}
          <h1>{t.contact.heroTitle}</h1>
          <p>{t.contact.heroLead}</p>
        </div>
      </section>

      <section className="section section-sunlit">
        <div className="container join-grid">
          <aside className="join-info-card">
            <h2 style={{ fontSize: '1.14rem', marginBottom: '0.85rem' }}>{t.contact.contactHeading}</h2>

            <div style={{ display: 'grid', gap: '0.72rem', fontSize: '0.84rem' }}>
              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <SiGooglemaps size={16} color="#CBE293" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, color: '#CBE293', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    {t.contact.labels.location}
                  </div>
                  <a
                    href={siteConfig.contact.addressMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    <div>{siteConfig.contact.addressLine1}</div>
                    <div>{siteConfig.contact.addressLine2}</div>
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MdVerifiedUser size={16} color="#CBE293" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, color: '#CBE293', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    {t.contact.labels.trust}
                  </div>
                  <a
                    href={siteConfig.contact.trustMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                  >
                    {siteConfig.contact.trustName}
                  </a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MdPhone size={16} color="#CBE293" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, color: '#CBE293', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    {t.contact.labels.phone}
                  </div>
                  <div>{siteConfig.contact.phone}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MdEmail size={16} color="#CBE293" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div style={{ minWidth: 0, wordBreak: 'break-word' }}>
                  <div style={{ fontWeight: 700, color: '#CBE293', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    {t.contact.labels.email}
                  </div>
                  <div>{siteConfig.contact.email}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <MdAccessTime size={16} color="#CBE293" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <div style={{ fontWeight: 700, color: '#CBE293', fontSize: '0.7rem', textTransform: 'uppercase' }}>
                    {t.contact.labels.hours}
                  </div>
                  <div>{siteConfig.contact.hours}</div>
                </div>
              </div>
            </div>
          </aside>

          <form className="form-card" onSubmit={handleSubmit} noValidate>
            <div style={{ fontWeight: 700, color: 'var(--color-ink)', marginBottom: '0.5rem', fontSize: '0.86rem' }}>
              {t.contact.form.roleLabel}
            </div>

            <div className="role-pills" role="group" aria-label={t.contact.form.roleLabel}>
              {t.contact.roles.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`role-pill ${role === item.id ? 'is-active' : ''}`}
                  onClick={() => setRole(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="form-row form-row-2">
              <div className="form-field">
                <label htmlFor="bnm-name">{t.contact.form.name} *</label>
                <input id="bnm-name" type="text" required value={formData.name} onChange={handleChange('name')} placeholder={t.contact.form.namePlaceholder} />
              </div>
              <div className="form-field">
                <label htmlFor="bnm-email">{t.contact.form.email} *</label>
                <input id="bnm-email" type="email" required value={formData.email} onChange={handleChange('email')} placeholder={t.contact.form.emailPlaceholder} />
              </div>
            </div>

            <div className="form-row form-row-2">
              <div className="form-field">
                <label htmlFor="bnm-phone">{t.contact.form.phone}</label>
                <input id="bnm-phone" type="tel" value={formData.phone} onChange={handleChange('phone')} placeholder={t.contact.form.phonePlaceholder} />
              </div>
              <div className="form-field">
                <label htmlFor="bnm-org">{t.contact.form.organization}</label>
                <input id="bnm-org" type="text" value={formData.organization} onChange={handleChange('organization')} placeholder={t.contact.form.orgPlaceholder} />
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="bnm-message">{t.contact.form.message} *</label>
                <textarea id="bnm-message" rows={3} required value={formData.message} onChange={handleChange('message')} placeholder={t.contact.form.messagePlaceholder} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={status.type === 'submitting'} style={{ width: '100%', paddingBlock: '0.68rem', fontSize: '0.9rem' }}>
              <MdSend size={17} aria-hidden="true" />
              <span>{status.type === 'submitting' ? t.contact.form.submitting : t.contact.form.submit}</span>
            </button>

            {status.type === 'success' && (
              <div className="form-alert form-alert-success" role="status">
                <strong>{t.contact.form.successTitle}</strong> ({t.contact.form.successNotePrefix} <code>{status.id}</code>)
                <div style={{ marginTop: '0.35rem' }}>{status.message}</div>
              </div>
            )}

            {status.type === 'error' && (
              <div className="form-alert form-alert-error" role="alert">
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
