import { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { useTranslation } from '../i18n'

type Status = 'idle' | 'sending' | 'success' | 'error'

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: '#111',
  border: '1px solid #262626',
  borderRadius: 10,
  color: '#e2e2e2',
  padding: '0.7rem 0.9rem',
  fontFamily: 'inherit',
  fontSize: '0.92rem',
  outline: 'none',
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '0.82rem',
  color: '#a3a3a3',
  marginBottom: '0.4rem',
}

export default function ContactForm() {
  const { t } = useTranslation()
  const [status, setStatus] = useState<Status>('idle')
  const types = t<string[]>('contact.form.types', { returnObjects: true })
  const budgets = t<string[]>('contact.form.budgets', { returnObjects: true })
  const timelines = t<string[]>('contact.form.timelines', { returnObjects: true })

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    setStatus('sending')
    try {
      const res = await fetch('https://comments.mgandomi.ir/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('success')
      e.currentTarget.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <div
      style={{
        border: '1px solid #222',
        borderRadius: 16,
        padding: '1.75rem',
        marginBottom: '2.5rem',
        background: '#0d0d0d',
      }}
    >
      <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: '#f0f0f0', marginBottom: '0.5rem' }}>
        {t('contact.form.title')}
      </h3>
      <p style={{ color: '#8f8f8f', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
        {t('contact.form.description')}
      </p>
      <form onSubmit={onSubmit}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
          }}
        >
          <div>
            <label style={labelStyle} htmlFor="cf-name">{t('contact.form.name')} *</label>
            <input id="cf-name" name="name" required maxLength={80} style={inputStyle} placeholder={t('contact.form.namePlaceholder')} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="cf-contact">{t('contact.form.contact')} *</label>
            <input id="cf-contact" name="contact" required maxLength={120} style={inputStyle} placeholder={t('contact.form.contactPlaceholder')} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="cf-type">{t('contact.form.type')}</label>
            <select id="cf-type" name="type" style={inputStyle} defaultValue={Array.isArray(types) ? types[0] : ''}>
              {Array.isArray(types) && types.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle} htmlFor="cf-budget">{t('contact.form.budget')}</label>
            <select id="cf-budget" name="budget" style={inputStyle} defaultValue={Array.isArray(budgets) ? budgets[0] : ''}>
              {Array.isArray(budgets) && budgets.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle} htmlFor="cf-timeline">{t('contact.form.timeline')}</label>
            <select id="cf-timeline" name="timeline" style={inputStyle} defaultValue={Array.isArray(timelines) ? timelines[0] : ''}>
              {Array.isArray(timelines) && timelines.map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </div>
        <div style={{ marginTop: '1rem' }}>
          <label style={labelStyle} htmlFor="cf-message">{t('contact.form.message')} *</label>
          <textarea
            id="cf-message"
            name="message"
            required
            maxLength={3000}
            rows={5}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.9 }}
            placeholder={t('contact.form.messagePlaceholder')}
          />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '1.25rem', flexWrap: 'wrap' }}>
          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.55rem',
              padding: '0.7rem 1.9rem',
              background: '#16a34a',
              color: '#fff',
              border: '1px solid #16a34a',
              borderRadius: 10,
              fontFamily: 'inherit',
              fontSize: '0.92rem',
              fontWeight: 600,
              cursor: status === 'sending' ? 'wait' : 'pointer',
              opacity: status === 'sending' ? 0.7 : 1,
            }}
          >
            {status === 'sending' ? <Loader2 size={16} /> : <Send size={16} />}
            {status === 'sending' ? t('contact.form.sending') : t('contact.form.submit')}
          </button>
          {status === 'success' && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#4ade80', fontSize: '0.9rem' }}>
              <CheckCircle2 size={16} /> {t('contact.form.success')}
            </span>
          )}
          {status === 'error' && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#f87171', fontSize: '0.9rem' }}>
              <AlertCircle size={16} /> {t('contact.form.error')}
            </span>
          )}
        </div>
      </form>
    </div>
  )
}
