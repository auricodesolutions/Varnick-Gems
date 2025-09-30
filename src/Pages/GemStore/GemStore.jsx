import React, { useMemo, useState } from "react";
import GemFilters from "./GemFilters/GemFilters";
import GemProductList from "./GemProductList/GemProductList";

// Example: import or fetch your real products
import { products as ALL_PRODUCTS } from "../../data/products.mock";

export default function GemStorePage({ products = ALL_PRODUCTS }) {
  const [filters, setFilters] = useState({
    category: null,
    shapes: new Set(), // strings like "Round", "Oval", ...
    colors: new Set(), // strings like "Red", "Blue", ...
    carat: null,       // {min,max}
  });

  const filtered = useMemo(() => applyGemFilters(products, filters), [products, filters]);

  return (
    <div style={{ background:"#fff" }}>
      <GemFilters value={filters} onChange={setFilters} />

      {/* Results bar */}
      <div style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        maxWidth:1200, margin:"16px auto 2px", padding:"0 12px", color:"#556"
      }}>
        <p style={{margin:0}}>{filtered.length} results</p>
        {/* You can add a compact view toggle here if you want to control GemProductList via props later */}
      </div>

      <GemProductList products={filtered} />
    </div>
  );
}

/* ---------- Filtering logic (simple & readable) ---------- */
function applyGemFilters(list, f) {
  return list.filter((p) => {
    if (f.category && p.category !== f.category) return false;

    if (f.shapes.size) {
      // normalize cut/shape string
      const shape = (p.cut || p.shape || "").trim().toLowerCase();
      const match = Array.from(f.shapes).some((s) => shape.includes(s.toLowerCase()));
      if (!match) return false;
    }

    if (f.colors.size) {
      const c = (p.color || "").toLowerCase();
      const match = Array.from(f.colors).some((x) => c.includes(x.toLowerCase()));
      if (!match) return false;
    }

    if (f.carat) {
      const w = Number(p.carat || p.weight || 0);
      const minOk = w >= f.carat.min;
      const maxOk = f.carat.max == null ? true : w < f.carat.max;
      if (!(minOk && maxOk)) return false;
    }

    return true;
  });
}
