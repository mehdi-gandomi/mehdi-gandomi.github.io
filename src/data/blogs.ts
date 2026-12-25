export type BlogPostContent = {
  title: string
  excerpt: string
  content: string[]
}

export type BlogPost = {
  slug: string
  date: string
  readTime: number
  en: BlogPostContent
  fa: BlogPostContent
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'scalable-laravel-apis',
    date: '2025-03-12',
    readTime: 5,
    en: {
      title: 'Building Scalable Laravel APIs',
      excerpt:
        'Practical patterns for structuring controllers, services, and validation in production Laravel APIs.',
      content: [
        'When an API grows beyond a handful of endpoints, the biggest risk is not performance — it is structure. Controllers that accumulate business logic become hard to test and harder to change.',
        'A simple service layer keeps controllers thin. Move orchestration into dedicated classes, inject dependencies through the container, and return consistent response shapes using API resources or DTOs.',
        'Validation belongs at the boundary. Form requests for HTTP input, custom rules for domain constraints, and explicit authorization policies so every endpoint declares who can do what.',
        'Version your API early. Even a `/v1` prefix saves pain when mobile clients or third parties depend on stable contracts. Document breaking changes and deprecate with headers before removal.',
        'Finally, observe what you ship: structured logs, request IDs, and slow-query alerts. Scalable APIs are as much about operability as they are about clean code.',
      ],
    },
    fa: {
      title: 'ساخت APIهای مقیاس‌پذیر با Laravel',
      excerpt:
        'الگوهای عملی برای ساختاردهی کنترلر، سرویس و اعتبارسنجی در APIهای Laravel.',
      content: [
        'وقتی API از چند endpoint فراتر می‌رود، بزرگ‌ترین ریسک معمولاً ساختار است نه عملکرد. کنترلرهایی که منطق کسب‌وکار را جمع می‌کنند، تست و تغییرشان سخت می‌شود.',
        'یک لایه سرویس ساده کنترلرها را نازک نگه می‌دارد. هماهنگی را در کلاس‌های اختصاصی بگذارید، وابستگی‌ها را از container تزریق کنید و پاسخ یکنواخت با Resource یا DTO برگردانید.',
        'اعتبارسنجی در مرز سیستم است: Form Request برای ورودی HTTP، Rule سفارشی برای قواعد دامنه، و Policy صریح برای اینکه هر endpoint بگوید چه کسی چه کاری می‌تواند بکند.',
        'API را زود نسخه‌بندی کنید. حتی prefix `/v1` وقتی کلاینت موبایل یا طرف سوم به قرارداد پایدار وابسته است، دردسر را کم می‌کند.',
        'در نهایت آنچه deploy می‌کنید را رصد کنید: لاگ ساختاریافته، request ID و هشدار query کند. API مقیاس‌پذیر به اندازه کد تمیز، به قابلیت عملیاتی هم وابسته است.',
      ],
    },
  },
  {
    slug: 'redis-caching-patterns',
    date: '2025-02-08',
    readTime: 4,
    en: {
      title: 'Redis Caching Patterns for Backend Services',
      excerpt:
        'Cache-aside, TTL strategy, and invalidation approaches that work in real Laravel and Node projects.',
      content: [
        'Caching is easy to add and hard to get right. The cache-aside pattern — read from cache, on miss load from DB and populate — remains the default for good reason.',
        'Choose TTL based on how stale your users can tolerate data. Catalog listings might live for minutes; user session flags might need seconds. Document the trade-off per key namespace.',
        'Invalidation beats guessing TTL when correctness matters. Tag-based cache flush in Laravel, or explicit key deletion on write paths, prevents serving outdated inventory or permissions.',
        'Watch memory and hot keys. A single unbounded list or JSON blob can evict everything else. Use Redis memory policies and monitor hit rate — a cache that always misses is just latency.',
        'Treat Redis as a performance layer, not a source of truth. Persistence and backups are for recovery, not for skipping your primary database design.',
      ],
    },
    fa: {
      title: 'الگوهای کش Redis برای سرویس‌های بک‌اند',
      excerpt:
        'Cache-aside، استراتژی TTL و باطل‌سازی کش در پروژه‌های واقعی Laravel و Node.',
      content: [
        'اضافه کردن کش آسان است؛ درست پیاده‌سازی کردنش سخت. الگوی cache-aside — خواندن از کش، در miss بارگذاری از DB و پر کردن کش — همچنان پیش‌فرض مناسب است.',
        'TTL را بر اساس تحمل کاربر به داده کهنه انتخاب کنید. لیست محصولات شاید چند دقیقه بماند؛ پرچم session کاربر شاید چند ثانیه. trade-off هر namespace را مستند کنید.',
        'وقتی صحت مهم است، invalidation بهتر از حدس TTL است. flush بر اساس tag در Laravel یا حذف صریح key در مسیر write، موجودی یا permission کهنه را نشان نمی‌دهد.',
        'حافظه و hot key را رصد کنید. یک لیست یا JSON بدون bound می‌تواند بقیه را evict کند. policy حافظه Redis و hit rate را ببینید — کش همیشه miss فقط latency اضافه می‌کند.',
        'Redis لایه عملکرد است نه source of truth. persistence و backup برای بازیابی است، نه جایگزین طراحی دیتابیس اصلی.',
      ],
    },
  },
  {
    slug: 'maintaining-long-running-php',
    date: '2025-01-15',
    readTime: 6,
    en: {
      title: 'Lessons from Maintaining Long-Running PHP Codebases',
      excerpt:
        'What a decade of Laravel maintenance taught me about upgrades, debt, and team velocity.',
      content: [
        'Long-lived PHP projects do not fail on syntax — they fail on coupling. Hidden dependencies between modules make every Laravel upgrade a archaeology expedition.',
        'Invest in automated tests around critical paths first: checkout, auth, billing, integrations. You do not need 100% coverage; you need confidence where money moves.',
        'Upgrade PHP and framework versions on a schedule, not when security forces your hand. Small incremental jumps beat a two-major-version leap every three years.',
        'Replace copy-paste with shared packages only when the duplication is real and stable. Premature extraction creates versioning pain across repos.',
        'Document the weird stuff: cron jobs, queue workers, manual SQL fixes. Future you — or the next developer — will thank you when production behaves differently from staging.',
      ],
    },
    fa: {
      title: 'درس‌های نگهداری کدبیس PHP قدیمی',
      excerpt:
        'یک دهه نگهداری Laravel: ارتقا، بدهی فنی و سرعت تیم.',
      content: [
        'پروژه‌های PHP قدیمی معمولاً روی syntax شکست نمی‌خورند — روی coupling. وابستگی پنهان بین ماژول‌ها هر upgrade Laravel را به حفاری تبدیل می‌کند.',
        'اول روی مسیرهای حیاتی تست خودکار بگذارید: checkout، auth، billing، integration. ۱۰۰٪ coverage لازم نیست؛ جایی که پول جابه‌جا می‌شود اطمینان لازم است.',
        'PHP و framework را طبق برنامه ارتقا دهید، نه وقتی امنیت مجبورتان می‌کند. پرش‌های کوچک بهتر از دو major version یک‌جا هر چند سال است.',
        'copy-paste را فقط وقتی به package مشترک تبدیل کنید که تکرار واقعی و پایدار است. استخراج زودهنگام versioning در چند repo دردسر می‌سازد.',
        'چیزهای عجیب را مستند کنید: cron، queue worker، SQL دستی. خود آینده‌تان — یا dev بعدی — وقتی production مثل staging نیست تشکر می‌کند.',
      ],
    },
  },
  {
    slug: 'nestjs-greenfield-node',
    date: '2024-12-02',
    readTime: 4,
    en: {
      title: 'Why I Choose NestJS for Greenfield Node Services',
      excerpt:
        'When a new backend needs structure, TypeScript, and room to grow — NestJS has been my default.',
      content: [
        'Express gets you moving fast; NestJS gets you organized fast. Modules, providers, and decorators mirror patterns Laravel teams already understand.',
        'TypeScript from day one catches integration bugs at compile time — especially valuable when DTOs define API contracts shared with frontend teams.',
        'Built-in support for validation, configuration, scheduling, and microservice transports means less glue code and fewer ad-hoc libraries.',
        'The learning curve is real. New contributors need to understand dependency injection and module boundaries before shipping features.',
        'For small scripts or prototypes, NestJS is overkill. For services expected to live years with multiple developers, the structure pays for itself.',
      ],
    },
    fa: {
      title: 'چرا NestJS را برای سرویس Node جدید انتخاب می‌کنم',
      excerpt:
        'وقتی بک‌اند جدید به ساختار، TypeScript و رشد بلندمدت نیاز دارد — NestJS پیش‌فرض من است.',
      content: [
        'Express سریع شروع می‌کند؛ NestJS سریع منظم می‌کند. Module، provider و decorator الگوهایی شبیه Laravel دارد که تیم‌ها می‌شناسند.',
        'TypeScript از روز اول باگ integration را compile-time می‌گیرد — مخصوصاً وقتی DTO قرارداد API با فرانت را تعریف می‌کند.',
        'پشتیبانی داخلی validation، config، scheduling و microservice یعنی glue code و کتابخانه ad-hoc کمتر.',
        'منحنی یادگیری واقعی است. contributor جدید باید DI و مرز module را بفهمد قبل از feature.',
        'برای script کوچک یا prototype، NestJS زیاد است. برای سرویسی که سال‌ها با چند dev زنده می‌ماند، ساختار هزینه‌اش را برمی‌گرداند.',
      ],
    },
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug)
}

export function getBlogContent(post: BlogPost, lang: string): BlogPostContent {
  return lang === 'fa' ? post.fa : post.en
}
