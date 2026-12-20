# dz-rtl-kit

> Ù…ÙƒØªØ¨Ø© Ø£Ø¯ÙˆØ§Øª ÙˆÙ…ÙƒÙˆÙ‘Ù†Ø§Øª RTL Ù„Ù„ÙˆØ§Ø¬Ù‡Ø§Øª Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© â€” ØµÙØ± ØªØ¨Ø¹ÙŠØ§Øª.

**By Oussama Boudinar** Â· [GitHub](https://github.com/dzopensource-lab)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![CI](https://github.com/dzopensource-lab/dz-rtl-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/dzopensource-lab/dz-rtl-kit/actions/workflows/ci.yml)
[![Version](https://img.shields.io/badge/version-0.2.0-blue.svg)](package.json)
[![Tests](https://img.shields.io/badge/tests-27%20passed-brightgreen.svg)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue.svg)]()

---

## âœ¨ Ù„Ù…Ø§Ø°Ø§ dz-rtl-kitØŸ

Ù…ÙƒØªØ¨Ø© TypeScript Ø®ÙÙŠÙØ© (**0 ØªØ¨Ø¹ÙŠØ§Øª**) Ù„Ø¨Ù†Ø§Ø¡ ÙˆØ§Ø¬Ù‡Ø§Øª **Ø¹Ø±Ø¨ÙŠØ© / RTL** Ø¨Ø³Ù‡ÙˆÙ„Ø©:

- ðŸ” ÙƒØ´Ù ØªÙ„Ù‚Ø§Ø¦ÙŠ Ù„Ø§ØªØ¬Ø§Ù‡ Ø§Ù„Ù†Øµ (RTL / LTR)
- ðŸ§® Ù…Ø¹Ø§Ù„Ø¬Ø© Ø§Ù„Ù†ØµÙˆØµ Ø§Ù„Ø¹Ø±Ø¨ÙŠØ© (ØªØ·Ø¨ÙŠØ¹ØŒ ØªØ´ÙƒÙŠÙ„ØŒ Ø£Ø±Ù‚Ø§Ù…ØŒ slugs)
- ðŸ”¢ ØªØ­ÙˆÙŠÙ„ Ø§Ù„Ø£Ø±Ù‚Ø§Ù… Ø¥Ù„Ù‰ ÙƒÙ„Ù…Ø§Øª Ø¹Ø±Ø¨ÙŠØ©
- ðŸ“… Ø§Ù„ØªÙ‚ÙˆÙŠÙ… Ø§Ù„Ù‡Ø¬Ø±ÙŠ (ØªØ­ÙˆÙŠÙ„ + Ø£Ø³Ù…Ø§Ø¡ Ø§Ù„Ø£Ø´Ù‡Ø±)
- ðŸ“š Ø§Ù„Ø¬Ù…Ø¹ Ø§Ù„Ø¹Ø±Ø¨ÙŠ Ø§Ù„ØµØ­ÙŠØ­ (Ù‚ÙˆØ§Ø¹Ø¯ Ø§Ù„Ø¹Ø¯Ø¯ ÙˆØ§Ù„Ù…Ø¹Ø¯ÙˆØ¯)
- ðŸ§© Web Components Ø¬Ø§Ù‡Ø²Ø© (framework-agnostic)
- ðŸŽ¨ Design tokens & stylesheet RTL

---

## ðŸ“¦ Ø§Ù„ØªØ«Ø¨ÙŠØª

```bash
npm install dz-rtl-kit
```

---

## ðŸš€ Ø¨Ø¯Ø§ÙŠØ© Ø³Ø±ÙŠØ¹Ø©

### TypeScript / JavaScript

```ts
import { detectDirection, toArabicWords, toHijri } from 'dz-rtl-kit';

detectDirection('Ù…Ø±Ø­Ø¨Ø§');        // 'rtl'
toArabicWords(1234);              // 'Ø£Ù„Ù ÙˆÙ…Ø¦ØªØ§Ù† ÙˆØ£Ø±Ø¨Ø¹Ø© ÙˆØ«Ù„Ø§Ø«ÙˆÙ†'
toHijri(new Date()).formatted;    // 'Ù¢Ù  Ø¬Ù…Ø§Ø¯Ù‰ Ø§Ù„Ø¢Ø®Ø±Ø© Ù¡Ù¤Ù¤Ù§ Ù‡Ù€'
```

### HTML + Web Components

```html
<ob-table id="tbl"></ob-table>
<ob-date-picker label="Ø§Ù„ØªØ§Ø±ÙŠØ®" hijri></ob-date-picker>

<script type="module">
  import 'dz-rtl-kit';
  const tbl = document.getElementById('tbl');
  tbl.columns = [
    { key: 'name', label: 'Ø§Ù„Ø§Ø³Ù…', sortable: true },
    { key: 'city', label: 'Ø§Ù„Ù…Ø¯ÙŠÙ†Ø©', sortable: true },
  ];
  tbl.data = [
    { name: 'Ø£Ø­Ù…Ø¯', city: 'Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±' },
    { name: 'Ø³Ø§Ø±Ø©', city: 'ÙˆÙ‡Ø±Ø§Ù†' },
  ];
</script>
```

---

## ðŸ“– API

### Core â€” direction

```ts
import { detectDirection, isRTLLanguage, applyDirection } from 'dz-rtl-kit';

detectDirection('Ù…Ø±Ø­Ø¨Ø§');         // 'rtl'
detectDirection('hello');         // 'ltr'
isRTLLanguage('ar-DZ');           // true
isRTLLanguage('fr');              // false
```

### Core â€” arabic

```ts
import {
  stripTashkeel, normalizeArabic, arabicSlug,
  toArabicNumerals, toLatinNumerals, wordCount,
} from 'dz-rtl-kit';

stripTashkeel('Ù…ÙŽØ±Ù’Ø­ÙŽØ¨Ù‹Ø§');       // 'Ù…Ø±Ø­Ø¨Ø§'
normalizeArabic('Ø£Ø­Ù…Ø¯');          // 'Ø§Ø­Ù…Ø¯'
arabicSlug('Ù…Ø±Ø­Ø¨Ø§ Ø¨Ø§Ù„Ø¹Ø§Ù„Ù…!');      // 'Ù…Ø±Ø­Ø¨Ø§-Ø¨Ø§Ù„Ø¹Ø§Ù„Ù…'
toArabicNumerals(2024);           // 'Ù¢Ù Ù¢Ù¤'
toLatinNumerals('Ù¢Ù Ù¢Ù¤');          // '2024'
wordCount('ÙˆØ§Ø­Ø¯ Ø§Ø«Ù†Ø§Ù† Ø«Ù„Ø§Ø«Ø©');     // 3
```

### Core â€” numbers

```ts
import { toArabicWords, toArabicCurrency } from 'dz-rtl-kit';

toArabicWords(0);                 // 'ØµÙØ±'
toArabicWords(21);                // 'ÙˆØ§Ø­Ø¯ ÙˆØ¹Ø´Ø±ÙˆÙ†'
toArabicWords(1234);              // 'Ø£Ù„Ù ÙˆÙ…Ø¦ØªØ§Ù† ÙˆØ£Ø±Ø¨Ø¹Ø© ÙˆØ«Ù„Ø§Ø«ÙˆÙ†'
toArabicWords(-5);                // 'Ø³Ø§Ù„Ø¨ Ø®Ù…Ø³Ø©'
toArabicCurrency(1500);           // 'Ø£Ù„Ù ÙˆØ®Ù…Ø³Ù…Ø¦Ø© Ø¯ÙŠÙ†Ø§Ø± Ø¬Ø²Ø§Ø¦Ø±ÙŠ'
```

### Core â€” hijri

```ts
import { toHijri, HIJRI_MONTHS } from 'dz-rtl-kit';

toHijri(new Date('2025-03-01'));
// { year: 1446, month: 9, day: 1, monthName: 'Ø±Ù…Ø¶Ø§Ù†',
//   formatted: 'Ù¡ Ø±Ù…Ø¶Ø§Ù† Ù¡Ù¤Ù¤Ù¦ Ù‡Ù€' }

HIJRI_MONTHS[0];   // 'Ù…Ø­Ø±Ù…'
HIJRI_MONTHS[8];   // 'Ø±Ù…Ø¶Ø§Ù†'
```

### Core â€” pluralize

```ts
import { arabicPlural, countArabic } from 'dz-rtl-kit';

const bookForms = {
  one: 'ÙƒØªØ§Ø¨ ÙˆØ§Ø­Ø¯',
  two: 'ÙƒØªØ§Ø¨Ø§Ù†',
  few: 'ÙƒØªØ¨',
  many: 'ÙƒØªØ§Ø¨Ø§Ù‹',
  other: 'ÙƒØªØ§Ø¨',
};

arabicPlural(1, bookForms);       // 'ÙƒØªØ§Ø¨ ÙˆØ§Ø­Ø¯'
arabicPlural(5, bookForms);       // 'ÙƒØªØ¨'
arabicPlural(20, bookForms);      // 'ÙƒØªØ§Ø¨Ø§Ù‹'
countArabic(5, bookForms);        // 'Ø®Ù…Ø³Ø© ÙƒØªØ¨'
```

### Component â€” <ob-table>

Ø¬Ø¯ÙˆÙ„ Ø¨ÙŠØ§Ù†Ø§Øª RTL Ù…Ø¹ ÙØ±Ø² ØªÙ„Ù‚Ø§Ø¦ÙŠ Ø¨Ø§Ù„Ù†Ù‚Ø± Ø¹Ù„Ù‰ Ø§Ù„Ø¹Ù†ÙˆØ§Ù†.

```html
<ob-table id="tbl"></ob-table>
<script type="module">
  import 'dz-rtl-kit';
  const tbl = document.getElementById('tbl');
  tbl.columns = [
    { key: 'id', label: 'Ø§Ù„Ø±Ù‚Ù…', sortable: true, align: 'center' },
    { key: 'name', label: 'Ø§Ù„Ø§Ø³Ù…', sortable: true },
    { key: 'city', label: 'Ø§Ù„Ù…Ø¯ÙŠÙ†Ø©', sortable: true },
  ];
  tbl.data = [
    { id: 1, name: 'Ø£Ø­Ù…Ø¯', city: 'Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±' },
    { id: 2, name: 'Ø³Ø§Ø±Ø©', city: 'ÙˆÙ‡Ø±Ø§Ù†' },
  ];
  tbl.addEventListener('ob-sort', (e) => console.log(e.detail));
</script>
```

### Component â€” <ob-date-picker>

Ø­Ù‚Ù„ ØªØ§Ø±ÙŠØ® Ù…Ø¹ Ø¹Ø±Ø¶ Ù‡Ø¬Ø±ÙŠ ØªÙ„Ù‚Ø§Ø¦ÙŠ.

```html
<ob-date-picker label="Ø§Ù„ØªØ§Ø±ÙŠØ®" hijri></ob-date-picker>
<script type="module">
  import 'dz-rtl-kit';
  document.querySelector('ob-date-picker')
    .addEventListener('ob-change', (e) => console.log(e.detail));
</script>
```

---

## ðŸŽ¨ Design tokens

```css
@import 'dz-rtl-kit/styles';

:root {
  --ob-font-arabic: "Cairo", "Tajawal", system-ui, sans-serif;
  --ob-color-primary: #2563eb;
  --ob-radius: 12px;
}
```

---

## ðŸ› ï¸ Ø§Ù„ØªØ·ÙˆÙŠØ±

```bash
git clone https://github.com/dzopensource-lab/dz-rtl-kit.git
cd dz-rtl-kit
npm install
npm test          # 27 tests
npm run build     # â†’ dist/
```

### Ø¹Ø±Ø¶ ØªØ¬Ø±ÙŠØ¨ÙŠ

Ø§ÙØªØ­ `examples/vanilla/index.html` ÙÙŠ Ø§Ù„Ù…ØªØµÙØ­.

---

## ðŸ“‹ Ø§Ù„Ù…ØªØ·Ù„Ø¨Ø§Øª

- Node.js â‰¥ 18
- TypeScript â‰¥ 5.4 (Ø§Ø®ØªÙŠØ§Ø±ÙŠ Ù„Ù„Ù…Ø´Ø±ÙˆØ¹)

---

## ðŸ¤ Ø§Ù„Ù…Ø³Ø§Ù‡Ù…Ø©

1. Fork
2. Branch: `feat/<name>` or `fix/<name>`
3. Tests: `npm test`
4. Commit + PR

Ø±Ø§Ø¬Ø¹ [CONTRIBUTING.md](CONTRIBUTING.md) Ù„Ù„ØªÙØ§ØµÙŠÙ„.

---

## ðŸ“„ Ø§Ù„ØªØ±Ø®ÙŠØµ

MIT Â© **Oussama Boudinar** (2025)

---

## ðŸ”— Ø±ÙˆØ§Ø¨Ø·

- ðŸ™ [GitHub](https://github.com/dzopensource-lab/dz-rtl-kit)
- ðŸ› [Issues](https://github.com/dzopensource-lab/dz-rtl-kit/issues)
- ðŸ“¦ [npm](https://www.npmjs.com/package/dz-rtl-kit)
