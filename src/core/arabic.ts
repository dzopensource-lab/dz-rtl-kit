/**
 * dz-rtl-kit Arabic text utilities
 * @author Oussama Boudinar
 */
const TASHKEEL = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
export function stripTashkeel(t: string): string { return t.replace(TASHKEEL, ""); }
