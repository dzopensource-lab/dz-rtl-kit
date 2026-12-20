import { describe, it, expect, beforeEach } from "vitest";
import "../src/components/ob-table.js";

describe("ob-table", () => {
  beforeEach(() => { document.body.innerHTML = ""; });

  it("is registered as custom element", () => {
    expect(customElements.get("ob-table")).toBeDefined();
  });

  it("renders data rows", () => {
    const el = document.createElement("ob-table") as any;
    el.columns = [{ key: "name", label: "الاسم" }];
    el.data = [{ name: "أحمد" }, { name: "سارة" }];
    document.body.appendChild(el);
    expect(el.shadowRoot?.textContent).toContain("أحمد");
    expect(el.shadowRoot?.textContent).toContain("سارة");
  });

  it("sorts on header click", () => {
    const el = document.createElement("ob-table") as any;
    el.columns = [{ key: "n", label: "رقم", sortable: true }];
    el.data = [{ n: 3 }, { n: 1 }, { n: 2 }];
    document.body.appendChild(el);
    const th = el.shadowRoot.querySelector("th[data-sortable]") as HTMLElement;
    th.click();
    const firstRow = el.shadowRoot.querySelector("tbody tr td")?.textContent;
    expect(firstRow).toBe("1");
  });
});
