/**
 * dz-rtl-kit · Hijri calendar utilities
 * @author Oussama Boudinar <oussama@dzopensource-lab.dev>
 * @license MIT
 */

export interface HijriDate {
  year: number;
  month: number;
  day: number;
  monthName: string;
  formatted: string;
}

export const HIJRI_MONTHS = [
  "محرم", "صفر", "ربيع الأول", "ربيع الثاني",
  "جمادى الأولى", "جمادى الثانية", "رجب", "شعبان",
  "رمضان", "شوال", "ذو القعدة", "ذو الحجة"
];

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
function toLatin(s: string): string {
  return s.replace(/[٠-٩]/g, d => String(AR_DIGITS.indexOf(d)));
}

export function toHijri(date: Date = new Date()): HijriDate {
  const fmt = new Intl.DateTimeFormat("ar-SA-u-ca-islamic", {
    year: "numeric", month: "numeric", day: "numeric"
  });
  const parts = fmt.formatToParts(date);
  const get = (t: string) => parts.find(p => p.type === t)?.value ?? "0";
  const year = parseInt(toLatin(get("year")).replace(/\D/g, "") || "0", 10);
  const month = parseInt(toLatin(get("month")), 10);
  const day = parseInt(toLatin(get("day")), 10);
  const monthName = HIJRI_MONTHS[month - 1] ?? "";
  return { year, month, day, monthName, formatted: day + " " + monthName + " " + year + " هـ" };
}
