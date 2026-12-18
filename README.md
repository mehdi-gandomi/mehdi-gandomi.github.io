# سایت مهدی گندمی

GitHub Pages فایل‌های پوشهٔ `docs/` را از شاخهٔ `main` روی [mgandomi.ir](https://mgandomi.ir/) منتشر می‌کند. پنل مقاله روی سیستم خودت اجرا می‌شود.

## ۱. راه‌اندازی روی ویندوز

PowerShell را باز کن و این فرمان‌ها را یک بار اجرا کن. برای ساخت خروجی از Edge یا Chrome همین سیستم استفاده می‌شود.

```powershell
cd 'E:\projects\mehdi-gandomi.github.io'
npm ci
```

## ۲. ساخت مقاله در پنل

1. در PowerShell اجرا کن.

   ```powershell
   npm run editor
   ```

2. اگر مرورگر خودکار باز نشد، [پنل محلی](http://127.0.0.1:8081/) را باز کن. اگر دکمهٔ **Login** دیدی، بزن تا به پنل محلی وارد شوی.
3. وارد **Articles → New Article** شو. در **URL slug** یک نشانی کوتاه انگلیسی مثل `laravel-queue-retries` وارد کن. تاریخ و زمان تقریبی مطالعه به دقیقه را وارد کن.
4. در بخش **English**، **فارسی** یا هر دو، عنوان و خلاصه را پر کن. در کادر متن روی **Rich Text** بمان و با نوار ابزار تیتر، لینک، فهرست، تصویر یا کد اضافه کن. اگر مقاله یک‌زبانه است، بخش زبان دیگر را خالی بگذار.
5. در پنل **Publish** را بزن. مقاله در پوشهٔ پروژه روی سیستم تو ذخیره می‌شود.

## ۳. انتشار روی GitHub Pages

در یک پنجرهٔ دیگر PowerShell، از داخل پوشهٔ پروژه این فرمان را اجرا کن.

```powershell
npm run publish
```

این فرمان HTML، فهرست مقاله‌ها و sitemap را می‌سازد، تغییرهای مقاله‌ها و `docs/` را ثبت می‌کند و آن‌ها را روی `main` پوش می‌کند. پس از اتمام استقرار **Pages build and deployment** در [GitHub Actions](https://github.com/mehdi-gandomi/mehdi-gandomi.github.io/actions)، لینک مقاله را از بخش نوشته‌های سایت باز کن. مسیر نمونه برای مقالهٔ فارسی `/fa/blog/laravel-queue-retries/` است. برای ساخت و بررسی محلی، `npm run build` را اجرا کن.

مقاله‌های اصلی در `content/articles/` هستند. تصویرهایی که از پنل بارگذاری می‌کنی در `docs/uploads/` قرار می‌گیرند. برای نگه داشتن لینک‌های قدیمی، **URL slug** مقالهٔ منتشرشده را عوض نکن.

## ۴. ثبت سایت و درخواست ایندکس

1. در [Google Search Console](https://search.google.com/search-console/) یک **Domain property** برای `mgandomi.ir` بساز. اگر از قبل تأییدش کرده‌ای، همان property را باز کن. در غیر این صورت رکورد **TXT** داده‌شده را در پنل DNS دامنه اضافه کن و **Verify** بزن. [راهنمای تأیید مالکیت](https://support.google.com/webmasters/answer/9008080)
2. در **Sitemaps**، [https://mgandomi.ir/sitemap.xml](https://mgandomi.ir/sitemap.xml) را ثبت کن. بعد از هر انتشار همان فایل به‌روز می‌شود. برای مطمئن شدن از خواندن نقشهٔ سایت، وضعیت **Success** را در گزارش بررسی کن. [راهنمای Sitemaps](https://support.google.com/webmasters/answer/7451001)
3. در **URL Inspection** ابتدا [صفحهٔ اصلی](https://mgandomi.ir/) و [نسخهٔ فارسی](https://mgandomi.ir/fa/) را یکی‌یکی وارد کن. **Test Live URL** را بزن. اگر صفحه در دسترس بود، **Request Indexing** بزن. برای مقاله‌های مهم تازه هم می‌توانی همین کار را بکنی. [راهنمای درخواست خزش](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
4. چند روز بعد، همان URLها را در **URL Inspection** بررسی کن. **Google-selected canonical** باید به URL مورد انتظار اشاره کند. در **Performance**، عبارت‌های «مهدی گندمی» و «Mehdi Gandomi» را جداگانه بررسی کن تا دیده‌شدن در جست‌وجوی اسم را دنبال کنی.

برای Bing هم می‌توانی property را از Search Console به [Bing Webmaster Tools](https://www.bing.com/webmasters/) وارد کنی. Bing می‌تواند sitemap ثبت‌شده را همراه سایت وارد کند. [راهنمای تأیید سایت در Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b)

## ۵. دیده‌شدن در جست‌وجوی هوش مصنوعی

Google AI Mode از همان پایه‌های جست‌وجوی گوگل استفاده می‌کند. صفحه باید ایندکس شود و امکان نمایش snippet داشته باشد. امکان حضور در پاسخ‌های AI به رتبه و ارتباط محتوا با پرسش هم بستگی دارد. [راهنمای AI Mode برای صاحبان سایت](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)

نام فارسی و انگلیسی، پروفایل GitHub و LinkedIn و نشانی نویسندهٔ مقاله‌ها در داده‌های ساختاریافته به هم وصل شده‌اند. برای مقاله‌های بعدی، تجربه‌ای که خودت داشته‌ای، مثال واقعی و لینک منبع یا پروژه را در متن بیاور. از پروفایل‌های عمومی‌ات هم به دامنهٔ `https://mgandomi.ir/` لینک بده. [راهنمای محتوای مفید گوگل](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
