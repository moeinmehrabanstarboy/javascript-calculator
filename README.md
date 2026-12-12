<p align="center"><img src="assets/cover.svg" alt="CALC — A focused, keyboard-first calculator" width="100%"></p>
<h1 align="center">CALC — ماشین‌حساب دقیق و سریع</h1>
<p align="center"><strong>Small surface. Thoughtful behavior. Zero dependencies.</strong></p>
<p align="center"><img src="https://img.shields.io/badge/JavaScript-Vanilla-f7df1e?logo=javascript&logoColor=111827" alt="Vanilla JavaScript"> <img src="https://img.shields.io/badge/Dependencies-0-16a34a" alt="Zero dependencies"> <img src="https://img.shields.io/badge/Layout-Responsive-6366f1" alt="Responsive"> <img src="https://img.shields.io/badge/Language-fa--IR-0ea5e9" alt="Persian interface"></p>

**CALC** یک ماشین‌حساب سبک با رابط فارسی و راست‌چین است؛ طراحی مینیمال آن با ورودی صفحه‌کلید، نمایش عبارت و بازخورد فوری همراه شده است. هدف پروژه نمایش این است که حتی یک ابزار کوچک هم می‌تواند دقیق، خوش‌ساخت و قابل‌استفاده باشد.

## ✦ What makes it different
- **Keyboard first:** ورود اعداد و عملگرها، Enter برای محاسبه، Backspace برای حذف و Escape برای پاک‌کردن.
- **Readable expression:** عبارت و نتیجه در دو سطح بصری مجزا نمایش داده می‌شوند.
- **Safe evaluation:** محاسبات با parser محدود و بدون اجرای کد پویا انجام می‌شوند.
- **Responsive by design:** کلیدها و نمایشگر در صفحه‌های کوچک هم خوانا می‌مانند.
- **Accessible feedback:** وضعیت و نتیجه با ناحیه‌های live برای فناوری‌های کمکی اعلام می‌شوند.
- **Zero dependencies:** بدون framework، نصب یا build step.

## ▶ Run locally
<pre><code>git clone https://github.com/moeinmehrabanstarboy/javascript-calculator.git
cd javascript-calculator</code></pre>
فایل <code>index.html</code> را مستقیماً در مرورگر باز کنید؛ سرور یا نصب پکیج لازم نیست.

## ⌨ Keyboard map
| Key | Action |
|---|---|
| 0–9 | واردکردن عدد |
| +, -, *, /, % | عملگر |
| . | اعشار |
| Enter یا = | محاسبه |
| Backspace | حذف آخرین ورودی |
| Escape | پاک‌کردن عبارت |

## 🧩 Project structure
<pre><code>javascript-calculator/
├── index.html
├── style.css
├── app.js
└── README.md</code></pre>

## Quality notes
The application is intentionally framework-free. The expression parser accepts only calculator tokens and arithmetic grammar; it never evaluates arbitrary JavaScript. Divide-by-zero and malformed expressions are handled as visible calculator errors.

## Roadmap
- [ ] Calculation history with recall
- [ ] Theme switch with saved preference
- [ ] Automated browser interaction tests

## فارسی
این پروژه نمونه‌ای از طراحی یک ابزار کوچک با توجه به جزئیات است: سرعت، دسترس‌پذیری، تجربه صفحه‌کلید و امنیت اجرای عبارت‌ها، همگی بخشی از محصول هستند.

<p align="center"><sub>Built with care · HTML · CSS · Vanilla JavaScript</sub></p>