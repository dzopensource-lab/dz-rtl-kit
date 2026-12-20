/**
 * dz-rtl-kit · <ob-table> — RTL-aware sortable data table
 * @author Oussama Boudinar <oussama@dzopensource-lab.dev>
 * @license MIT
 */

export interface OBTableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  align?: "start" | "end" | "center";
}

const CSS = [
  ":host { display: block; font-family: var(--ob-font-arabic, system-ui); }",
  "table { width: 100%; border-collapse: collapse; background: var(--ob-table-bg, #fff); }",
  "th, td { padding: 0.625rem 0.875rem; border-bottom: 1px solid var(--ob-table-border, #e5e7eb); text-align: start; }",
  "th { font-weight: 600; background: var(--ob-table-header-bg, #f9fafb); }",
  "th[data-sortable] { cursor: pointer; user-select: none; }",
  "th[data-sortable]:hover { background: #f3f4f6; }",
  ".sort-ind { margin-inline-start: 0.25rem; opacity: 0.6; font-size: 0.75em; }",
  "tr:hover td { background: var(--ob-table-hover, #f9fafb); }"
].join("\n");

export class OBTable extends HTMLElement {
  private _root: ShadowRoot;
  private _columns: OBTableColumn[] = [];
  private _data: Record<string, unknown>[] = [];
  private _sort: { key: string; dir: "asc" | "desc" } | null = null;

  constructor() {
    super();
    this._root = this.attachShadow({ mode: "open" });
  }

  set columns(v: OBTableColumn[]) { this._columns = v; this._render(); }
  get columns(): OBTableColumn[] { return this._columns; }
  set data(v: Record<string, unknown>[]) { this._data = v; this._render(); }
  get data(): Record<string, unknown>[] { return this._data; }

  connectedCallback(): void {
    if (!this.hasAttribute("dir")) this.setAttribute("dir", "rtl");
    this._render();
  }

  private _sorted(): Record<string, unknown>[] {
    if (!this._sort) return this._data;
    const { key, dir } = this._sort;
    const m = dir === "asc" ? 1 : -1;
    return [...this._data].sort((a, b) => {
      const av = a[key], bv = b[key];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * m;
      return String(av).localeCompare(String(bv), "ar") * m;
    });
  }

  private _render(): void {
    const rows = this._sorted();
    const thead = this._columns.map(c => {
      const sortable = c.sortable ? "data-sortable" : "";
      const ind = this._sort?.key === c.key ? (this._sort.dir === "asc" ? "▲" : "▼") : "";
      const align = c.align === "end" ? "end" : c.align === "center" ? "center" : "start";
      return "<th " + sortable + " data-key=\"" + c.key + "\" style=\"text-align:" + align + "\">" + c.label + "<span class=\"sort-ind\">" + ind + "</span></th>";
    }).join("");
    const tbody = rows.map(row => {
      const cells = this._columns.map(c => {
        const align = c.align === "end" ? "end" : c.align === "center" ? "center" : "start";
        const val = row[c.key];
        return "<td style=\"text-align:" + align + "\">" + (val == null ? "—" : String(val)) + "</td>";
      }).join("");
      return "<tr>" + cells + "</tr>";
    }).join("");
    this._root.innerHTML = "<style>" + CSS + "</style><table><thead><tr>" + thead + "</tr></thead><tbody>" + tbody + "</tbody></table>";
    this._root.querySelectorAll("th[data-sortable]").forEach(th => {
      th.addEventListener("click", () => {
        const key = (th as HTMLElement).dataset.key!;
        if (this._sort?.key === key) {
          this._sort = { key, dir: this._sort.dir === "asc" ? "desc" : "asc" };
        } else {
          this._sort = { key, dir: "asc" };
        }
        this._render();
        this.dispatchEvent(new CustomEvent("ob-sort", { detail: this._sort, bubbles: true }));
      });
    });
  }
}

if (!customElements.get("ob-table")) customElements.define("ob-table", OBTable);
