import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { BUILDER_SLOTS } from "../data/builderSlots";
import PartSlot from "../features/builder/PartSlot";
import SummaryPanel from "../features/builder/SummaryPanel";
import { checkBuild } from "../services/buildService";
import { useCart } from "../hooks/useCart";
import { useProducts } from "../hooks/useProducts";
import Icon from "../components/ui/Icon";
<<<<<<< HEAD
import { normalizeProductCategory } from "../services/productService";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

function BuilderPage() {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();
  const [selected, setSelected] = useState(() => {
    const category = searchParams.get("category");
    const product = searchParams.get("product");
    return category && product && BUILDER_SLOTS.includes(category)
      ? { [category]: product }
      : {};
  });
  const [issues, setIssues] = useState([]);

  const handleChange = (slot, productId) => {
    setSelected((current) => ({ ...current, [slot]: productId }));
  };

  const chosenCount = BUILDER_SLOTS.filter((slot) => selected[slot]).length;

  const chosenParts = BUILDER_SLOTS.map((slot) =>
    products.find((product) => String(product.id) === String(selected[slot])),
  ).filter((part) => part !== undefined);

  // Ask the backend whenever the chosen parts change
  useEffect(() => {
    const parts = BUILDER_SLOTS.map((slot) =>
      products.find((p) => String(p.id) === String(selected[slot])),
    ).filter(Boolean);

    if (parts.length === 0) return;

    let active = true;
    checkBuild(parts)
      .then((result) => active && setIssues(result.errors))
      .catch(() => active && setIssues(["Could not check compatibility."]));
    return () => {
      active = false;
    };
  }, [selected, products]);

<<<<<<< HEAD
  if (loading) return <div className="content-width builder-loading py-10"><div className="builder-loading__hero rounded-3xl p-8"><span className="block h-3 w-28 rounded bg-white/15" /><span className="mt-5 block h-8 max-w-md rounded bg-white/15" /><span className="mt-3 block h-4 max-w-xl rounded bg-white/10" /></div><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{BUILDER_SLOTS.map((slot) => <div key={slot} className="builder-skeleton h-36 rounded-2xl border border-border bg-white" />)}</div></div>;
  if (error) return <div className="content-width py-12"><div className="builder-error rounded-2xl border border-danger/20 bg-white p-8 text-center"><Icon name="cpu" className="mx-auto h-8 w-8 text-danger" /><h1 className="mt-3 text-xl font-black text-ink">Builder unavailable</h1><p className="mt-2 text-sm text-muted">{error}</p></div></div>;
=======
  if (loading) return <p className="content-width py-12">Loading parts...</p>;
  if (error) return <p className="content-width py-12">{error}</p>;
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

  let total = 0;
  for (const part of chosenParts) {
    total = total + part.price;
  }

  const shownIssues = chosenParts.length === 0 ? [] : issues;
  const isComplete = chosenParts.length === BUILDER_SLOTS.length;

  const handleAddBuild = () => {
    for (const part of chosenParts) {
      addToCart(part);
    }
  };

  return (
<<<<<<< HEAD
    <div className="builder-page content-width py-6 sm:py-10">
      <section className="builder-hero relative mb-6 overflow-hidden rounded-[1.75rem]">
        <div className="relative z-10 grid items-end gap-7 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[1fr_auto] lg:px-12 lg:py-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-emerald-100 backdrop-blur"><Icon name="cpu" className="h-4 w-4" /> Build studio</div>
            <h1 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">Create a PC that’s <span className="text-lime-300">yours.</span></h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">Choose your components one by one. We’ll keep your total in view and check compatibility as your build takes shape.</p>
          </div>
          <div className="builder-progress-card rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur sm:min-w-64">
            <div className="flex items-center justify-between gap-4"><div><p className="text-sm font-extrabold text-white">Build progress</p><p className="mt-1 text-xs text-white/65">{chosenCount} of {BUILDER_SLOTS.length} components selected</p></div><span className="text-xl font-black text-lime-300">{Math.round((chosenCount / BUILDER_SLOTS.length) * 100)}%</span></div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/20"><div className="builder-progress-fill h-full rounded-full bg-lime-300 transition-all duration-500" style={{ width: `${(chosenCount / BUILDER_SLOTS.length) * 100}%` }} /></div>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">{BUILDER_SLOTS.map((slot) => <span key={slot} className={`h-1.5 flex-1 rounded-full ${selected[slot] ? "bg-lime-300" : "bg-white/20"}`} />)}</div>
          </div>
          <span className="builder-hero__orb" aria-hidden="true" />
        </div>
      </section>

      <div className="builder-layout flex flex-col gap-6 lg:flex-row lg:items-start">
        <section className="min-w-0 flex-1" aria-label="Choose PC components">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><p className="section-eyebrow">YOUR COMPONENTS</p><h2 className="mt-1 text-xl font-black tracking-tight text-ink sm:text-2xl">Choose your parts</h2></div><span className="rounded-full border border-border bg-white px-3 py-1.5 text-xs font-bold text-muted">{chosenCount}/{BUILDER_SLOTS.length} selected</span></div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {BUILDER_SLOTS.map((slot, index) => (
            <PartSlot
              key={slot}
              index={index}
              slot={slot}
              options={products.filter((product) => normalizeProductCategory(product.category) === slot)}
=======
    <div className="content-width py-9 sm:py-12">
      <div className="mb-7">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary">
          <Icon name="cpu" className="h-4 w-4" />
          Build studio
        </div>
        <h1 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
          Create your PC build
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Choose a component for each slot. Your parts and estimated total
          update as you go.
        </p>
      </div>

      <div className="glass-panel mb-5 rounded-2xl p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-extrabold text-ink">Build progress</p>
            <p className="mt-1 text-xs text-muted">
              {chosenCount} of {BUILDER_SLOTS.length} components selected
            </p>
          </div>
          <span className="text-lg font-black text-primary">
            {Math.round((chosenCount / BUILDER_SLOTS.length) * 100)}%
          </span>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-primary/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
            style={{ width: `${(chosenCount / BUILDER_SLOTS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="grid flex-1 gap-3 md:grid-cols-2">
          {BUILDER_SLOTS.map((slot) => (
            <PartSlot
              key={slot}
              slot={slot}
              options={products.filter((product) => product.category === slot)}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
              selectedId={selected[slot]}
              onChange={handleChange}
            />
          ))}
<<<<<<< HEAD
          </div>
        </section>

        <div className="builder-summary-wrap lg:w-[21rem] lg:shrink-0">
=======
        </div>

        <div className="lg:w-80">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          <SummaryPanel
            parts={chosenParts}
            total={total}
            issues={shownIssues}
            isComplete={isComplete}
            onAddBuild={handleAddBuild}
          />
        </div>
      </div>
    </div>
  );
}

export default BuilderPage;
