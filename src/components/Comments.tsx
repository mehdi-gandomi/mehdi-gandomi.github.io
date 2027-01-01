import { useEffect, useRef } from 'react'
import { useTranslation } from '../i18n'
import type { Lang } from '../data/site'

// Waline comment server (free Vercel deployment + Neon Postgres).
// Readers comment with just a name: no account, no GitHub login.
const COMMENTS_SERVER_URL = 'https://comments.mgandomi.ir'

const FA_LOCALE = {
  nick: 'نام',
  nickError: 'نام را وارد کنید',
  mail: 'ایمیل',
  mailError: 'ایمیل درست وارد کنید',
  link: 'وب‌سایت',
  optional: 'اختیاری',
  placeholder: 'نظر شما دربارهٔ این نوشته چیست؟',
  sofa: 'هنوز نظری ثبت نشده؛ اولین نفر باشید.',
  submit: 'ثبت نظر',
  reply: 'پاسخ',
  cancelReply: 'لغو پاسخ',
  comment: 'نظر',
  refresh: 'تازه‌سازی',
  more: 'نمایش بیشتر',
  preview: 'پیش‌نمایش',
  emoji: 'ایموجی',
  uploadImage: 'بارگذاری عکس',
  seconds: 'ثانیه پیش',
  minutes: 'دقیقه پیش',
  hours: 'ساعت پیش',
  days: 'روز پیش',
  now: 'همین حالا',
  uploading: 'در حال بارگذاری…',
  login: 'ورود',
  logout: 'خروج',
  admin: 'مدیر سایت',
  sticky: 'سنجاق‌شده',
  word: 'نویسه',
  wordHint: 'متن نظر باید بین $0 تا $1 نویسه باشد.\n تعداد فعلی: $2',
  anonymous: 'مهمان',
  level0: 'تازه‌وارد',
  level1: 'همراه',
  level2: 'فعال',
  level3: 'حرفه‌ای',
  level4: 'کارشناس',
  level5: 'استاد',
  gif: 'گیف',
  gifSearchPlaceholder: 'جست‌وجوی گیف',
  profile: 'پروفایل',
  approved: 'تأییدشده',
  waiting: 'در انتظار تأیید',
  spam: 'اسپم',
  unsticky: 'برداشتن سنجاق',
  oldest: 'قدیمی‌ترین',
  latest: 'تازه‌ترین',
  hottest: 'پربحث‌ترین',
  reactionTitle: 'دربارهٔ این نوشته چه حسی دارید؟',
}

export default function Comments({ lang }: { lang: Lang }) {
  const { t } = useTranslation()
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return
    let instance: { destroy: () => void } | undefined
    let cancelled = false

    const load = async () => {
      const [{ init }] = await Promise.all([
        import('@waline/client'),
        import('@waline/client/style'),
      ])
      if (cancelled || !mountRef.current) return
      instance = init({
        el: mountRef.current,
        serverURL: COMMENTS_SERVER_URL,
        path: window.location.pathname,
        lang: lang === 'fa' ? 'fa' : 'en',
        locale: lang === 'fa' ? FA_LOCALE : undefined,
        login: 'disable',
        meta: ['nick', 'mail'],
        requiredMeta: ['nick'],
        wordLimit: [1, 1000],
        pageSize: 10,
        dark: 'html[data-theme="dark"]',
        reaction: false,
        search: false,
        imageUploader: false,
        highlighter: false,
        texRenderer: false,
        noCopyright: true,
        commentSorting: 'latest',
      }) as { destroy: () => void } | undefined
    }

    // Load the comment widget only when it approaches the viewport,
    // so article pages stay fast.
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          void load()
        }
      },
      { rootMargin: '400px' },
    )
    observer.observe(el)

    return () => {
      cancelled = true
      observer.disconnect()
      instance?.destroy()
    }
  }, [lang])

  return (
    <section className="article-comments" aria-label={t('blog.commentsTitle')}>
      <h2>{t('blog.commentsTitle')}</h2>
      <p className="article-comments-note">{t('blog.commentsNote')}</p>
      <div ref={mountRef} dir={lang === 'fa' ? 'rtl' : 'ltr'} />
    </section>
  )
}
