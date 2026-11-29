'use client';

import { useState, useRef } from 'react';
import { Mail, Linkedin, Github, CheckCircle2, Send, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useLanguage } from '@/context/LanguageContext';
import { useInView } from '@/hooks/use-intersection-observer';
import styles from './Contact.module.scss';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  message: z.string().min(10, 'Message is required'),
  privacyConsent: z.boolean().refine((value) => value, 'Privacy consent is required'),
});
type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { t, language } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const emailFull = 'info@maiderbarrutia.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailFull);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const { ref: sectionRef, isVisible } = useInView<HTMLDivElement>({ threshold: 0.1 });

  const onSubmit = async (data: ContactFormData) => {
    setApiError(null);
    const { privacyConsent: _privacyConsent, ...contactData } = data;
    try {
      const keyRes = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contactData, privacyConsent: data.privacyConsent }),
      });
      if (!keyRes.ok) {
        const errData = await keyRes.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to send');
      }
      const { accessKey } = await keyRes.json();

      const wfRes = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ access_key: accessKey, ...contactData }),
      });
      const wfData = await wfRes.json();
      if (!wfRes.ok || !wfData.success) {
        throw new Error(wfData.message || 'Failed to send');
      }

      reset();
    } catch (e) {
      setApiError(e instanceof Error ? e.message : 'Failed to send');
    }
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.contact__container} ref={sectionRef}>
        <div className={`${styles.contact__header} ${isVisible ? styles['contact__header--visible'] : ''}`}>
          <span className={styles['contact__section-tag']}>{t('contact.tag')}</span>
          <h2 className={styles.contact__title}>{t('contact.title')} <span className={styles['contact__title-action']}>{t('contact.titleAction')}</span></h2>
          <p className={styles.contact__subtitle}>{t('contact.subtitle')}</p>
        </div>

        <div className={`${styles.contact__content} ${isVisible ? styles['contact__content--visible'] : ''}`}>
          <div className={styles.contact__info}>
            <h3 className={styles['contact__info-title']}>{t('contact.letsConnect')}</h3>

            <div className={styles.contact__availability}>
              <p className={styles['contact__availability-status']}>
                <span className={styles['contact__availability-dot']} aria-hidden="true" />
                {t('contact.availabilityStatus')}
              </p>
              <p className={styles['contact__availability-text']}>{t('contact.availabilityText')}</p>
              <p className={styles['contact__availability-text']}>{t('contact.availabilityText2')}</p>
              <ul className={styles['contact__availability-chips']}>
                <li>{t('contact.availabilityRemote')}</li>
                <li>{t('contact.availabilityHybrid')}</li>
              </ul>
            </div>

            <p className={styles['contact__info-text']}>{t('contact.description')}</p>

            <div className={styles.contact__links}>
              <button onClick={handleCopyEmail} data-umami-event="copy-email" className={styles.contact__link} aria-label="Copy email">
                <Mail size={20} />
                {copied ? (
                  <><CheckCircle2 size={16} /> {t('contact.emailCopied')}</>
                ) : (
                  'Email'
                )}
              </button>
              <a href="https://linkedin.com/in/maiderbarrutiaunzueta" data-umami-event="social-click" data-umami-event-network="linkedin" data-umami-event-location="contact" target="_blank" rel="noopener noreferrer" className={styles.contact__link} aria-label="LinkedIn">
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a href="https://github.com/maiderbarrutia" data-umami-event="social-click" data-umami-event-network="github" data-umami-event-location="contact" target="_blank" rel="noopener noreferrer" className={styles.contact__link} aria-label="GitHub">
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>

          <form className={styles.contact__form} onSubmit={handleSubmit(onSubmit)} noValidate>
            {isSubmitSuccessful ? (
              <div className={`${styles.contact__success} ${styles['contact__success--visible']}`} role="status" aria-live="polite">
                <CheckCircle2 size={48} />
                <p>{t('contact.success')}</p>
              </div>
            ) : (
              <>
                <div className={styles.contact__field}>
                  <label htmlFor="name">{t('contact.name')}</label>
                  <input
                    type="text"
                    id="name"
                    {...register('name')}
                    placeholder={t('contact.namePlaceholder')}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className={styles.contact__error}>{errors.name.message}</span>
                  )}
                </div>
                <div className={styles.contact__field}>
                  <label htmlFor="email">{t('contact.email')}</label>
                  <input
                    type="email"
                    id="email"
                    {...register('email')}
                    placeholder={t('contact.emailPlaceholder')}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <span id="email-error" className={styles.contact__error}>{errors.email.message}</span>
                  )}
                </div>
                <div className={styles.contact__field}>
                  <label htmlFor="message">{t('contact.message')}</label>
                  <textarea
                    id="message"
                    {...register('message')}
                    rows={5}
                    placeholder={t('contact.messagePlaceholder')}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message && (
                    <span id="message-error" className={styles.contact__error}>{errors.message.message}</span>
                  )}
                </div>
                <div className={styles.contact__consent}>
                  <label className={styles['contact__consent-label']}>
                    <input type="checkbox" {...register('privacyConsent')} aria-invalid={errors.privacyConsent ? 'true' : 'false'} aria-describedby={errors.privacyConsent ? 'privacy-consent-error' : undefined} />
                    <span>
                      {t('contact.privacyConsent')}{' '}
                      <a href={language === 'en' ? '/en/legal' : '/legal'} target="_blank" rel="noopener noreferrer">
                        {t('contact.privacyLinkLabel')}
                      </a>
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <span id="privacy-consent-error" className={styles.contact__error}>{t('contact.privacyError')}</span>
                  )}
                </div>
                {apiError && <p className={styles.contact__error} role="alert">{apiError}</p>}
                <button type="submit" data-umami-event="contact-submit" className={styles.contact__submit} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <><Loader2 size={16} className={styles.contact__spinner} /> {t('contact.sending')}</>
                  ) : (
                    <><Send size={16} /> {t('contact.send')}</>
                  )}
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
