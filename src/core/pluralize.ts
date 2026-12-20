/**
 * dz-rtl-kit · Arabic pluralization
 * @author Oussama Boudinar <oussama@dzopensource-lab.dev>
 * @license MIT
 */

import { toArabicWords } from "./numbers.js";

export interface PluralForms {
  zero?: string;
  one: string;
  two: string;
  few: string;
  many: string;
  other: string;
}

export function arabicPlural(count: number, forms: PluralForms): string {
  const n = Math.abs(count);
  if (n === 0) return forms.zero ?? forms.other;
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  if (n >= 3 && n <= 10) return forms.few;
  if (n >= 11 && n <= 99) return forms.many;
  return forms.other;
}

export function countArabic(count: number, forms: PluralForms): string {
  return toArabicWords(count) + " " + arabicPlural(count, forms);
}
