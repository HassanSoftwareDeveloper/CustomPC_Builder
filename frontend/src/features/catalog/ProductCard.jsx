import { Link } from "react-router-dom";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import ProductImage from "../../components/ui/ProductImage";
<<<<<<< HEAD
import TiltCard from "../../components/ui/TiltCard";
import { useCart } from "../../hooks/useCart";
import { getCategoryImage, getProductImage } from "../../utils/productImage";
=======
import { useCart } from "../../hooks/useCart";
import { getProductImage } from "../../utils/productImage";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
<<<<<<< HEAD
    <TiltCard className="h-full">
    <article className="catalog-product-card tilt-card__content group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white">
      <Link
        to={`/parts/${product.id}`}
        aria-label={`View ${product.name}`}
        className="catalog-product-card__image relative block overflow-hidden bg-bg"
      >
        <ProductImage
          src={getProductImage(product)}
          fallbackSrc={getCategoryImage(product.category)}
          alt={product.name}
          className="product-tilt-image aspect-[4/3] w-full"
        />
        <span className="product-tilt-chip absolute left-3 top-3 rounded-lg border border-white/70 bg-white/95 px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-primary shadow-sm">
          {product.category}
        </span>
        <span className="catalog-product-card__view absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-primary shadow-lg"><Icon name="arrow" className="h-4 w-4" /></span>
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link
          to={`/parts/${product.id}`}
          className="catalog-product-card__title line-clamp-2 text-[15px] font-extrabold leading-snug text-ink transition-colors hover:text-primary"
        >
          {product.name}
        </Link>
        <p className="mt-2 min-h-10 text-xs leading-5 text-muted">
=======
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white transition-colors hover:border-primary/40">
      <Link
        to={`/parts/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block overflow-hidden bg-bg"
      >
        <ProductImage
          src={getProductImage(product)}
          alt={product.name}
          className="aspect-[4/3] w-full transition duration-500 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-primary">
          {product.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link
          to={`/parts/${product.id}`}
          className="text-base font-extrabold leading-snug text-ink transition hover:text-primary"
        >
          {product.name}
        </Link>
        <p className="mt-1.5 min-h-10 text-xs leading-5 text-muted">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
          {product.spec}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/70 pt-4">
          <div>
<<<<<<< HEAD
            <p className="text-[9px] font-extrabold uppercase tracking-[.15em] text-muted">
=======
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
              Price
            </p>
            <p className="mt-0.5 text-lg font-black tracking-tight text-ink">
              Rs {product.price.toLocaleString()}
            </p>
          </div>
          <Button
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="min-h-10 px-4"
          >
            <Icon name="cart" className="h-4 w-4" />
            <span className="hidden sm:inline">Add</span>
          </Button>
        </div>
      </div>
    </article>
<<<<<<< HEAD
    </TiltCard>
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  );
}

export default ProductCard;
