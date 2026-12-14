<<<<<<< HEAD
import Icon from "../../components/ui/Icon";
import ProductImage from "../../components/ui/ProductImage";
import { Link } from "react-router-dom";
import { getCategoryImage, getProductImage } from "../../utils/productImage";

const SLOT_ICONS = {
  Processor: "cpu",
  Motherboard: "box",
  "Graphics card": "chart",
  Memory: "cpu",
  Storage: "box",
  "Power supply": "wallet",
};

function PartSlot({ slot, index = 0, options, selectedId, onChange }) {
  const chosen = options.find((product) => String(product.id) === String(selectedId));
  const categoryImage = getCategoryImage(slot);

  return (
      <article className={`builder-slot flex h-full flex-col overflow-hidden rounded-2xl border bg-white ${chosen ? "builder-slot--selected" : ""}`}>
        <div className="builder-slot__preview relative h-28 overflow-hidden bg-bg sm:h-32">
          <ProductImage
            src={chosen ? getProductImage(chosen) : categoryImage}
            fallbackSrc={categoryImage}
            alt=""
            className="product-tilt-image h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent" />
          <span className="builder-slot__number absolute left-3 top-3 flex h-7 min-w-7 items-center justify-center rounded-lg border border-white/30 bg-slate-950/45 px-2 text-[10px] font-extrabold text-white backdrop-blur">{String(index + 1).padStart(2, "0")}</span>
          <span className={`absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-xl backdrop-blur ${chosen ? "bg-lime-300 text-slate-950" : "bg-white/90 text-primary"}`}><Icon name={chosen ? "check" : SLOT_ICONS[slot]} className="h-4 w-4" /></span>
          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2"><span className="text-sm font-extrabold text-white drop-shadow">{slot}</span>{chosen && <span className="rounded-full bg-lime-300 px-2 py-1 text-[9px] font-extrabold uppercase tracking-wide text-slate-950">Selected</span>}</div>
        </div>

        <div className="flex flex-1 flex-col p-3.5 sm:p-4">
          <label className="mt-3 block">
            <span className="mb-2 block text-[10px] font-extrabold uppercase tracking-[.14em] text-muted">Choose {slot.toLowerCase()}</span>
            <select
              value={selectedId || ""}
              onChange={(event) => onChange(slot, event.target.value)}
              disabled={options.length === 0}
              className="builder-slot__select h-12 w-full rounded-xl border border-border bg-white px-3 text-sm font-semibold text-ink focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-bg disabled:text-muted"
            >
              <option value="">{options.length ? "Select a component…" : "No products available"}</option>
              {options.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name} — Rs {product.price.toLocaleString()}
                </option>
              ))}
            </select>
          </label>

          {chosen ? (
            <div className="builder-slot__selected mt-3 flex min-h-14 items-center justify-between gap-3 rounded-xl bg-bg/80 px-3 py-2.5">
              <span className="flex min-w-0 items-center gap-2"><Icon name="check" className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0"><span className="block truncate text-xs font-extrabold text-ink">{chosen.name}</span><span className="mt-0.5 block truncate text-[10px] text-muted">{chosen.spec}</span></span></span>
              <span className="shrink-0 text-xs font-extrabold text-ink">Rs {chosen.price.toLocaleString()}</span>
            </div>
          ) : options.length === 0 ? (
            <p className="mt-3 flex min-h-14 items-center gap-2 text-[11px] leading-5 text-muted"><Icon name="box" className="h-3.5 w-3.5 shrink-0 text-accent" />No {slot.toLowerCase()} products yet. <Link to={`/parts?category=${encodeURIComponent(slot)}`} className="shrink-0 font-bold text-primary underline-offset-2 hover:underline">View catalog</Link></p>
          ) : (
            <p className="mt-3 flex min-h-14 items-center gap-2 text-[11px] leading-5 text-muted"><Icon name="arrow" className="h-3.5 w-3.5 text-primary" />Choose a part to add it to your build</p>
          )}
        </div>
      </article>
=======
function PartSlot({ slot, options, selectedId, onChange }) {
  const chosen = options.find((product) => String(product.id) === String(selectedId));

  return (
    <div className="glass-panel rounded-2xl p-4 transition hover:border-primary/20">
      <label className="block">
        <span className="text-sm text-muted">{slot}</span>
        <select
          value={selectedId || ""}
          onChange={(event) => onChange(slot, event.target.value)}
          className="mt-2 h-12 w-full rounded-xl border border-border/80 bg-white/80 px-3 text-sm text-ink focus:border-primary/40 focus:outline-none focus:ring-4 focus:ring-primary/10"
        >
          <option value="">Choose a part</option>
          {options.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </select>
      </label>

      {chosen && (
        <p className="mt-3 text-sm text-muted">
          {chosen.spec} · Rs {chosen.price.toLocaleString()}
        </p>
      )}
    </div>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  );
}

export default PartSlot;
