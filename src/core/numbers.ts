/**
 * dz-rtl-kit · Arabic number utilities
 * @author Oussama Boudinar <oussama@dzopensource-lab.dev>
 * @license MIT
 */

const ONES = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة"];
const TEENS = ["عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"];
const TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"];
const HUNDREDS = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"];

function below100(n: number): string {
  if (n === 0) return "";
  if (n < 10) return ONES[n];
  if (n < 20) return TEENS[n - 10];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u ? ONES[u] + " و" + TENS[t] : TENS[t];
}

function below1000(n: number): string {
  if (n === 0) return "";
  if (n < 100) return below100(n);
  const h = Math.floor(n / 100);
  const r = n % 100;
  return r ? HUNDREDS[h] + " و" + below100(r) : HUNDREDS[h];
}

function section(n: number, one: string, two: string, plural: string): string {
  if (n === 1) return one;
  if (n === 2) return two;
  if (n >= 3 && n <= 10) return below1000(n) + " " + plural;
  return below1000(n) + " " + one;
}

export function toArabicWords(value: number): string {
  if (!Number.isFinite(value)) throw new Error("Invalid number");
  const negative = value < 0;
  const n = Math.floor(Math.abs(value));
  if (n === 0) return "صفر";
  if (n >= 1e9) throw new Error("Number too large (max 999,999,999)");
  const parts: string[] = [];
  const millions = Math.floor(n / 1e6);
  const thousands = Math.floor((n % 1e6) / 1000);
  const remainder = n % 1000;
  if (millions) parts.push(section(millions, "مليون", "مليونان", "ملايين"));
  if (thousands) parts.push(section(thousands, "ألف", "ألفان", "آلاف"));
  if (remainder) parts.push(below1000(remainder));
  const words = parts.filter(Boolean).join(" و");
  return negative ? "سالب " + words : words;
}

export function toArabicCurrency(value: number, currency: string = "دينار جزائري"): string {
  return toArabicWords(value) + " " + currency;
}
