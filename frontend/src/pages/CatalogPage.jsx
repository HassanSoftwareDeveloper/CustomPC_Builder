import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Button from "../components/ui/Button";
import Icon from "../components/ui/Icon";
import { BUILDER_SLOTS } from "../data/builderSlots";
import CatalogFilters from "../features/catalog/CatalogFilters";
import ProductCard from "../features/catalog/ProductCard";
import { useProducts } from "../hooks/useProducts";

const CATEGORIES = ["All parts", ...BUILDER_SLOTS];

function CatalogPage() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get("category") || "All parts";
  const category = CATEGORIES.includes(requestedCategory)
    ? requestedCategory
    : "All parts";

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const query = search.trim().toLowerCase();
      const matchesSearch =
        `${product.name} ${product.category} ${product.spec}`
          .toLowerCase()
          .includes(query);
      return (
        matchesSearch &&
        (category === "All parts" || product.category === category)
      );
    });
    if (sort === "price-low")
      return [...filtered].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      return [...filtered].sort((a, b) => b.price - a.price);
    if (sort === "name")
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [category, products, search, sort]);

  const handleCategoryChange = (nextCategory) => {
    if (nextCategory === "All parts") setSearchParams({});
    else setSearchParams({ category: nextCategory });
  };

  const handleClear = () => {
    setSearch("");
    setSort("featured");
    handleCategoryChange("All parts");
  };

<<<<<<< HEAD
  return (
    <div className="catalog-page content-width py-6 sm:py-10">
      <section className="catalog-hero mb-7 overflow-hidden rounded-[1.75rem]">
        <div className="catalog-hero__inner relative grid items-center gap-7 px-6 py-8 sm:px-9 sm:py-10 lg:grid-cols-[1fr_auto] lg:px-12 lg:py-12">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-emerald-100 backdrop-blur">
              <Icon name="box" className="h-3.5 w-3.5" /> Components catalog
            </div>
            <h1 className="mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Parts for the PC <span className="text-lime-300">you imagine.</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70 sm:text-base">
              Explore the essentials, compare your options, and build a setup around what matters to you.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/70">
              <span className="inline-flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-lime-300" /> Compatibility checks in builder</span>
              <span className="inline-flex items-center gap-2"><Icon name="cart" className="h-4 w-4 text-lime-300" /> Add parts to your cart</span>
            </div>
          </div>
          <Link to="/builder" className="group relative z-10 inline-flex min-h-12 items-center justify-center gap-2 self-end rounded-xl bg-lime-300 px-5 text-sm font-extrabold text-slate-950 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:bg-lime-200 lg:self-center">
            <Icon name="cpu" className="h-4 w-4" /> Start a PC build <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <span className="catalog-hero__orb" aria-hidden="true" />
        </div>
      </section>

=======
  if (loading) return <p className="content-width py-12">Loading parts...</p>;
  if (error) return <p className="content-width py-12">{error}</p>;

  return (
    <div className="content-width py-9 sm:py-12">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary">
            <Icon name="box" className="h-3.5 w-3.5" />
            Components
          </div>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-4xl">
            Find your next part
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-muted sm:text-base">
            Explore trusted components for a PC that works the way you do.
          </p>
        </div>
        <Link
          to="/builder"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border/80 bg-white/75 px-5 text-sm font-bold text-ink transition hover:border-primary/25 hover:bg-primary/5 hover:text-primary"
        >
          <Icon name="cpu" className="h-4 w-4" />
          Open PC builder
        </Link>
      </div>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      <CatalogFilters
        search={search}
        category={category}
        categories={CATEGORIES}
        sort={sort}
        onSearchChange={setSearch}
        onCategoryChange={handleCategoryChange}
        onSortChange={setSort}
      />
<<<<<<< HEAD
      <div className="catalog-results-bar mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-muted">
          {loading ? "Loading the catalog…" : error ? "Catalog unavailable" : <><span className="font-black text-ink">{visibleProducts.length}</span>{" "}{visibleProducts.length === 1 ? "part" : "parts"} found</>}
          {category !== "All parts" && <span className="ml-2 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary">{category}</span>}
=======
      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">
          <span className="font-black text-ink">{visibleProducts.length}</span>{" "}
          {visibleProducts.length === 1 ? "part" : "parts"} found
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        </p>
        {(search || category !== "All parts" || sort !== "featured") && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-bold text-primary hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>
<<<<<<< HEAD
      {loading ? (
        <div className="product-grid mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading parts" aria-busy="true">
          {[0, 1, 2, 3].map((item) => <div key={item} className="catalog-skeleton overflow-hidden rounded-2xl border border-border bg-white"><div className="aspect-[4/3] bg-bg" /><div className="space-y-3 p-4"><div className="h-4 w-2/3 rounded bg-bg" /><div className="h-3 w-full rounded bg-bg" /><div className="h-10 rounded bg-bg" /></div></div>)}
        </div>
      ) : error ? (
        <div className="catalog-empty mt-4 rounded-2xl border border-border bg-white p-8 text-center sm:p-12"><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-danger/10 text-danger"><Icon name="box" /></span><h2 className="mt-4 text-lg font-extrabold text-ink">We couldn’t load the parts</h2><p className="mt-1 text-sm text-muted">{error}</p></div>
      ) : visibleProducts.length === 0 ? (
=======
      {visibleProducts.length === 0 ? (
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        <div className="glass-panel mt-4 rounded-2xl p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon name="search" />
          </span>
          <h2 className="mt-4 text-lg font-extrabold text-ink">
            No parts found
          </h2>
          <p className="mt-1 text-sm text-muted">
            Try another search or reset your filters.
          </p>
          <Button variant="ghost" onClick={handleClear} className="mt-4">
            Clear filters
          </Button>
        </div>
      ) : (
<<<<<<< HEAD
        <div className="catalog-product-grid product-grid mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
=======
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default CatalogPage;
