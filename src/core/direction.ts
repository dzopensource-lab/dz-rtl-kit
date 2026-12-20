/**
 * dz-rtl-kit direction detection
 * @author Oussama Boudinar
 */
export type Direction = "rtl" | "ltr";
const RTL_RE = /[\u0591-\u07FF\uFB1D-\uFDFF\uFE70-\uFEFF]/u;
export function detectDirection(text: string): Direction {
  if (!text) return "ltr";
  return RTL_RE.test(text) ? "rtl" : "ltr";
}
