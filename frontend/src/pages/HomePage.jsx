<<<<<<< HEAD
import { useMemo, useState } from "react";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import ProductImage from "../components/ui/ProductImage";
import StepCard from "../components/ui/StepCard";
import ProductCard from "../features/catalog/ProductCard";
<<<<<<< HEAD
import TiltCard from "../components/ui/TiltCard";
import { BUILDER_SLOTS } from "../data/builderSlots";
import { getCategoryImage, getProductImage } from "../utils/productImage";
import { useProducts } from "../hooks/useProducts";

const BUDGETS = [
  { label: "Under Rs 25k", min: 0, max: 25000 },
  { label: "Rs 25k–75k", min: 25000, max: 75000 },
  { label: "Rs 75k+", min: 75000, max: Infinity },
];

function HomePage() {
  const { products, loading, error } = useProducts();
  const [budget, setBudget] = useState(null);
  const budgetProducts = useMemo(() => {
    if (!budget) return products.slice(0, 4);
    return products
      .filter((product) => product.price >= budget.min && product.price < budget.max)
      .slice(0, 4);
  }, [budget, products]);

  return (
    <div className="pb-16">
      <div className="announcement-bar" aria-label="Apna PC service highlights">
        <div className="announcement-track">
          {[0, 1].map((copy) => (
            <div className="announcement-group" key={copy} aria-hidden={copy === 1}>
              <span><Icon name="cpu" className="h-4 w-4" /> Build your setup, your way</span>
              <span className="announcement-dot">✦</span>
              <span><Icon name="check" className="h-4 w-4" /> Check component compatibility as you build</span>
              <span className="announcement-dot">✦</span>
              <span><Icon name="cart" className="h-4 w-4" /> Save your parts in one cart</span>
              <span className="announcement-dot">✦</span>
              <span><Icon name="message" className="h-4 w-4" /> Need a hand? Talk to our team</span>
              <span className="announcement-dot">✦</span>
            </div>
          ))}
        </div>
      </div>

      <section className="content-width pt-6 sm:pt-10">
        <div className="home-hero relative overflow-hidden rounded-[1.75rem]">
          <div className="home-hero__glow" aria-hidden="true" />
          <div className="relative grid items-center gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1fr_0.92fr] lg:gap-12 lg:px-14 lg:py-14">
            <div className="hero-copy relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold tracking-wide text-emerald-100 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_12px_#bef264]" />
                YOUR BUILD. YOUR RULES.
              </div>
              <h1 className="mt-5 max-w-2xl text-4xl font-black leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[3.8rem]">
                The right PC starts with <span className="text-lime-300">your idea.</span>
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
                Pick parts that work together, watch your build take shape, and find a setup that fits your needs and budget.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/builder" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-lime-300 px-5 text-sm font-extrabold text-slate-950 shadow-lg shadow-lime-950/25 transition hover:-translate-y-0.5 hover:bg-lime-200">
                  Start your build <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link to="/parts" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/35 bg-white px-5 text-sm font-bold text-slate-900 shadow-md shadow-black/10 transition hover:-translate-y-0.5 hover:bg-lime-50">
                  Explore components <Icon name="box" className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-white/65 sm:text-sm">
                <span className="inline-flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-lime-300" /> Compatibility guidance</span>
                <span className="inline-flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-lime-300" /> Live build total</span>
              </div>
            </div>
            <TiltCard className="hero-visual relative z-10">
              <div className="tilt-card__content hero-image-frame relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl shadow-black/30">
                <ProductImage src="/images/hero.jpg" alt="Custom desktop PC setup" loading="eager" className="hero-photo h-64 w-full object-cover sm:h-[25rem]" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-lime-300">BUILD STUDIO</p>
                    <p className="mt-1 text-lg font-extrabold text-white">Make every part count.</p>
                  </div>
                  <Link to="/builder" aria-label="Open the PC builder" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lime-300 text-slate-950 transition hover:scale-105"><Icon name="arrow" className="h-5 w-5" /></Link>
                </div>
              </div>
              <div className="hero-float-card absolute -bottom-4 -left-2 hidden items-center gap-3 rounded-xl border border-white/15 bg-slate-900/90 px-4 py-3 shadow-xl backdrop-blur sm:flex lg:-left-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime-300/15 text-lime-300"><Icon name="check" className="h-5 w-5" /></span>
                <span><span className="block text-xs font-bold text-white">Parts that work together</span><span className="mt-0.5 block text-[10px] text-white/55">Compatibility checks built in</span></span>
              </div>
            </TiltCard>
=======
import { BUILDER_SLOTS } from "../data/builderSlots";
import { getProductImage } from "../utils/productImage";
import { useProducts } from "../hooks/useProducts";

function HomePage() {
  const { products, loading, error } = useProducts();
  if (loading) return <p className="content-width py-12">Loading...</p>;
  if (error) return <p className="content-width py-12">{error}</p>;
  return (
    <div className="pb-8">
      <section className="content-width pt-8 sm:pt-12">
        <div className="glass-panel relative overflow-hidden rounded-2xl p-5 sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
            <div className="py-2 lg:py-8">
              <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl">
                Build a PC that fits your needs.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-muted">
                Choose your components, check compatibility, and keep an eye on
                the total as you go.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/builder"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
                >
                  Build your PC <Icon name="arrow" className="h-4 w-4" />
                </Link>
                <Link
                  to="/parts"
                  className="inline-flex min-h-11 items-center rounded-lg border border-border bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  Explore parts
                </Link>
              </div>
            </div>
            <ProductImage
              src="/images/hero.jpg"
              alt="A desktop PC photographed for Apna PC"
              loading="eager"
              className="h-72 w-full rounded-xl border border-border object-cover sm:h-[26rem] lg:h-[30rem]"
            />
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          </div>
        </div>
      </section>

<<<<<<< HEAD
      <section className="content-width mt-7">
        <div className="trust-strip grid grid-cols-2 overflow-hidden rounded-2xl border border-border bg-white sm:grid-cols-4">
          {[
            ["cpu", "Build your own", "Choose every component"],
            ["check", "Compatibility", "Catch mismatches early"],
            ["cart", "Simple checkout", "Your parts in one place"],
            ["message", "Real support", "We can help you decide"],
          ].map(([icon, title, caption], index) => (
            <div key={title} className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${index % 2 === 0 ? "border-r border-border sm:border-r" : "sm:border-r"} ${index > 1 ? "border-t border-border sm:border-t-0" : ""} ${index === 3 ? "sm:border-r-0" : ""}`}>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon name={icon} className="h-5 w-5" /></span>
              <span><span className="block text-xs font-extrabold text-ink sm:text-sm">{title}</span><span className="mt-0.5 block text-[10px] leading-4 text-muted sm:text-xs">{caption}</span></span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-width mt-14 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="section-eyebrow">START WITH THE BASICS</p><h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">Shop by component</h2><p className="mt-2 text-sm text-muted">Jump straight to the part you need.</p></div>
          <Link to="/parts" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">All components <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BUILDER_SLOTS.map((category, index) => {
            const product = products.find((item) => item.category === category);
            return <TiltCard key={category}>
              <Link to={`/parts?category=${encodeURIComponent(category)}`} className="tilt-card__content component-tile group block overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                <div className="relative h-28 overflow-hidden bg-bg sm:h-36"><ProductImage src={product ? getProductImage(product) : getCategoryImage(category)} fallbackSrc={getCategoryImage(category)} alt="" className="product-tilt-image h-full w-full object-cover" /><span className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary opacity-0 shadow transition group-hover:opacity-100"><Icon name="arrow" className="h-4 w-4" /></span></div>
                <div className="px-3 py-3 sm:px-4"><p className="text-xs font-extrabold text-ink sm:text-sm">{category}</p><p className="mt-1 text-[10px] font-medium text-muted sm:text-xs">Browse parts <span className="text-primary">↗</span></p></div>
              </Link>
            </TiltCard>;
=======
      <section className="content-width mt-14 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Shop by component
            </h2>
          </div>
          <Link
            to="/parts"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            All parts <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {BUILDER_SLOTS.map((category) => {
            const product = products.find((item) => item.category === category);
            return (
              <Link
                key={category}
                to={`/parts?category=${encodeURIComponent(category)}`}
                className="group glass-panel overflow-hidden rounded-xl transition-colors hover:border-primary/40"
              >
                <div className="h-28 overflow-hidden bg-bg sm:h-32">
                  <ProductImage
                    src={product ? getProductImage(product) : null}
                    alt=""
                    className="h-full w-full transition duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="px-3 py-3 text-sm font-semibold text-ink">
                  {category}
                </div>
              </Link>
            );
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          })}
        </div>
      </section>

      <section className="content-width mt-14 sm:mt-20">
<<<<<<< HEAD
        <div className="budget-panel grid items-center gap-6 rounded-3xl border border-border bg-white p-5 sm:p-8 lg:grid-cols-[0.8fr_1.2fr] lg:p-10">
          <div><p className="section-eyebrow">A GOOD PLACE TO START</p><h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">Find parts for your budget.</h2><p className="mt-2 max-w-md text-sm leading-6 text-muted">Choose a price range to see matching components from the catalog.</p><Link to="/parts" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">See all parts <Icon name="arrow" className="h-4 w-4" /></Link></div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {BUDGETS.map((option, index) => <button key={option.label} type="button" aria-pressed={budget === option} onClick={() => setBudget(budget === option ? null : option)} className={`budget-choice group rounded-2xl border p-4 text-left transition hover:-translate-y-1 hover:shadow-lg ${budget === option ? "border-primary bg-primary text-white shadow-lg shadow-primary/20" : "border-border bg-bg/70 hover:border-primary/40 hover:bg-primary/5"}`}>
              <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${budget === option ? "bg-white/15 text-lime-200" : "bg-white text-primary"}`}><Icon name={index === 0 ? "sparkles" : index === 1 ? "cpu" : "chart"} className="h-4 w-4" /></span>
              <span className="mt-5 block text-sm font-extrabold">{option.label}</span>
              <span className={`mt-1 block text-[11px] ${budget === option ? "text-white/70" : "text-muted"}`}>Explore matching parts <span aria-hidden="true">↗</span></span>
            </button>)}
          </div>
        </div>
      </section>

      <section className="content-width mt-14 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="section-eyebrow">PICKED FROM THE CATALOG</p><h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">{budget ? `Parts · ${budget.label}` : "Popular parts"}</h2><p className="mt-2 text-sm text-muted">Add a part now, or open the builder to plan a complete setup.</p></div>
          <Link to="/parts" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline">Browse catalog <Icon name="arrow" className="h-4 w-4" /></Link>
        </div>
        {!loading && !error && budgetProducts.length > 0 && <div className="popular-marquee mt-5" aria-label="Popular parts scrolling highlights">
          <div className="popular-marquee__track" aria-hidden="true">
            {[0, 1].map((copy) => <div className="popular-marquee__group" key={copy}>{budgetProducts.map((product) => <span key={`${copy}-${product.id}`}><Icon name="sparkles" className="h-3.5 w-3.5 text-lime-300" />{product.name}<b>Rs {product.price.toLocaleString()}</b></span>)}</div>)}
          </div>
        </div>}
        <div className="mt-5">
          {loading ? <p className="py-10 text-sm text-muted">Loading components…</p> : error ? <p className="py-10 text-sm text-danger">{error}</p> : budgetProducts.length ? <div className="product-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{budgetProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="rounded-2xl border border-border bg-white p-7 text-center"><p className="font-bold text-ink">No parts in this range yet</p><p className="mt-1 text-sm text-muted">Browse all available components to find the right fit.</p><Link to="/parts" className="mt-4 inline-flex text-sm font-bold text-primary">Explore the catalog <Icon name="arrow" className="ml-1 h-4 w-4" /></Link></div>}
=======
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Popular parts
            </h2>
          </div>
          <Link
            to="/parts"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Browse the catalog <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        </div>
      </section>

      <section className="content-width mt-14 sm:mt-20">
<<<<<<< HEAD
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="section-eyebrow">FROM IDEA TO READY</p><h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">Your build, step by step</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Everything you need to choose components with confidence.</p></div><Link to="/builder" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-strong">Open PC builder <Icon name="arrow" className="h-4 w-4" /></Link></div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <StepCard number="01" title="Choose your parts" text="Explore processors, graphics cards, memory, storage, and the rest of your component list." />
          <StepCard number="02" title="Check your build" text="Review component compatibility and see your running total while you make selections." />
          <StepCard number="03" title="Review and order" text="Add your finished build to the cart and continue through the checkout flow." />
        </div>
      </section>

      <section className="content-width mt-14 sm:mt-20">
        <div className="support-banner flex flex-col gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime-300 text-slate-950"><Icon name="message" className="h-6 w-6" /></span><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-lime-300">NEED A SECOND OPINION?</p><h2 className="mt-1 text-xl font-black text-white sm:text-2xl">We can help you plan the right setup.</h2><p className="mt-2 max-w-xl text-sm leading-6 text-white/65">Tell us what you want to do with your PC and we’ll help you figure out where to start.</p></div></div>
          <Link to="/contact" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 text-sm font-bold text-white transition hover:bg-white/15">Talk to our team <Icon name="arrow" className="h-4 w-4" /></Link>
=======
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            How it works
          </h2>
          <p className="mt-2 max-w-2xl text-muted">
            Choose your parts, check the list, then add the finished build to
            your cart.
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <StepCard
            number="01"
            title="Choose your parts"
            text="Browse processors, graphics cards, memory, storage, and other components."
          />
          <StepCard
            number="02"
            title="Check compatibility"
            text="Review your selections and see any compatibility issues in the builder."
          />
          <StepCard
            number="03"
            title="Review your build"
            text="Check the parts and total, then add everything to your cart."
          />
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
        </div>
      </section>
    </div>
  );
}

export default HomePage;
