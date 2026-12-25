import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer
      style={{
        borderTop: '1px solid #141414',
        padding: '2rem',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.72rem',
          color: '#333',
          letterSpacing: '0.06em',
        }}
      >
        {t('footer.designedBy')}{' '}
        <span style={{ color: '#4ade80' }}>Mehdi Gandomi</span> · {new Date().getFullYear()}
      </p>
    </footer>
  )
}
