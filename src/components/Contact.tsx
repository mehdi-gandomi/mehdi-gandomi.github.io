import { Mail, Globe } from 'lucide-react'
import { useTranslation } from '../i18n'
import { GithubIcon, LinkedinIcon, InstagramIcon, TelegramIcon, WhatsAppIcon } from './Icons'
import { useReveal } from '../hooks/useReveal'
import ContactForm from './ContactForm'
import { PAGE_MAX_WIDTH } from '../constants/layout'

export default function Contact() {
  const ref = useReveal()
  const { t, i18n } = useTranslation()
  const lang = i18n.language === 'fa' ? 'fa' : 'en'

  const socials: { label: string; value: string; href: string; icon: React.ReactNode; wide?: boolean }[] = [
    {
      label: t('contact.socials.email'),
      value: 'mgandomi.ir@gmail.com',
      href: 'mailto:mgandomi.ir@gmail.com',
      icon: <Mail size={18} />,
      wide: true,
    },
    {
      label: t('contact.socials.github'),
      value: 'mehdi-gandomi',
      href: 'https://github.com/mehdi-gandomi',
      icon: <GithubIcon size={18} />,
    },
    {
      label: t('contact.socials.linkedin'),
      value: 'mehdi-gandomi',
      href: 'https://linkedin.com/in/mehdi-gandomi',
      icon: <LinkedinIcon size={18} />,
    },
    {
      label: t('contact.socials.instagram'),
      value: lang === 'fa' ? '@mgandomi.ir — مهدی گندمی' : '@mgandomi.ir — Mehdi Gandomi',
      href: 'https://www.instagram.com/mgandomi.ir/',
      icon: <InstagramIcon size={18} />,
      wide: true,
    },
    {
      label: t('contact.socials.telegram'),
      value: 'mehdigandomi',
      href: 'https://t.me/mehdigandomi',
      icon: <TelegramIcon size={18} />,
    },
    {
      label: t('contact.socials.whatsapp'),
      value: '+98 938 931 8493',
      href: 'https://wa.me/989389318493',
      icon: <WhatsAppIcon size={18} />,
    },
    {
      label: t('contact.socials.website'),
      value: 'mgandomi.ir',
      href: 'https://mgandomi.ir',
      icon: <Globe size={18} />,
    },
  ]

  return (
    <section
      id="contact"
      ref={ref}
      className="section-reveal"
      style={{
        maxWidth: PAGE_MAX_WIDTH,
        margin: '0 auto',
        padding: '3rem 2rem 3.5rem',
        width: '100%',
      }}
    >
      <span className="section-label">{t('contact.label')}</span>

      <div style={{ marginTop: '1.25rem', marginBottom: '1.5rem' }}>
        <h2
          style={{
            fontSize: '1.7rem',
            fontWeight: 600,
            color: 'var(--heading)',
            letterSpacing: '-0.02em',
            marginBottom: '0.4rem',
          }}
        >
          {t('contact.title')}
        </h2>
        <p style={{ color: 'var(--muted)', lineHeight: 1.7, marginBottom: '0', fontSize: '0.95rem' }}>
          {t('contact.description')}
        </p>


      </div>

      <div className="contact-layout">
        <ContactForm />

        <div className="contact-grid">
        {socials.map(s => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className={s.wide ? 'contact-card contact-card--wide' : 'contact-card'}
          >
            <span className="contact-card-icon" aria-hidden="true">{s.icon}</span>
            <span className="contact-card-text">
              <span className="contact-card-label" style={{ display: 'block' }}>{s.label}</span>
              <span className="contact-card-value" dir="auto" style={{ display: 'block' }}>{s.value}</span>
            </span>
          </a>
        ))}
        </div>
      </div>
    </section>
  )
}
