import Icon from "../../components/ui/Icon";
import ProductImage from "../../components/ui/ProductImage";
<<<<<<< HEAD
import { getCategoryImage, getProductImage } from "../../utils/productImage";
=======
import { getProductImage } from "../../utils/productImage";
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

function CartItemRow({ item, onChangeQuantity, onRemove }) {
  const maxed = typeof item.stock === "number" && item.quantity >= item.stock;

  return (
<<<<<<< HEAD
    <article className="cart-item grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-xl border border-border bg-white p-3.5 sm:grid-cols-[5rem_minmax(0,1fr)_6.5rem_7rem] sm:gap-4 sm:p-4">
      <ProductImage
        src={getProductImage(item)}
        fallbackSrc={getCategoryImage(item.category)}
        alt={item.name}
        className="h-[4.5rem] w-[4.5rem] rounded-lg bg-bg sm:h-20 sm:w-20"
      />

      <div className="min-w-0 self-center">
        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">{item.category}</p>
        <h2 className="mt-1 truncate text-sm font-extrabold text-ink sm:text-base">{item.name}</h2>
        {item.spec && <p className="mt-1 truncate text-xs text-muted">{item.spec}</p>}
        {maxed && <p className="mt-1 text-xs font-semibold text-danger">Only {item.stock} available</p>}
      </div>

      <div className="col-start-1 row-start-2 flex h-9 w-[4.5rem] items-center justify-between rounded-lg border border-border bg-white sm:col-start-3 sm:row-start-1 sm:w-full">
        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => onChangeQuantity(item.id, -1)} className="flex h-8 w-8 items-center justify-center rounded-md text-lg text-ink transition hover:bg-bg hover:text-primary">&minus;</button>
        <span className="min-w-5 text-center text-sm font-semibold text-ink">{item.quantity}</span>
        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => onChangeQuantity(item.id, 1)} disabled={maxed} className="flex h-8 w-8 items-center justify-center rounded-md text-lg text-ink transition hover:bg-bg hover:text-primary disabled:cursor-not-allowed disabled:opacity-40">+</button>
      </div>

      <div className="col-start-2 row-start-2 flex items-center justify-between gap-2 sm:col-start-4 sm:row-start-1 sm:block sm:text-right">
        <span className="text-xs text-muted sm:hidden">Subtotal</span>
        <div>
          <p className="hidden text-[10px] font-semibold uppercase tracking-wider text-muted sm:block">Subtotal</p>
          <p className="text-sm font-extrabold text-ink">Rs {(item.price * item.quantity).toLocaleString()}</p>
        </div>
        <button type="button" onClick={() => onRemove(item.id)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition hover:text-danger sm:mt-2 sm:justify-end"><Icon name="trash" className="h-3.5 w-3.5" /><span className="sm:hidden">Remove</span></button>
      </div>
      <p className="col-span-2 row-start-3 text-[11px] text-muted sm:hidden">Rs {item.price.toLocaleString()} each</p>
=======
    <article className="glass-panel flex flex-wrap items-center gap-4 rounded-2xl p-3.5 sm:p-4">
      <ProductImage
        src={getProductImage(item)}
        alt={item.name}
        className="h-20 w-20 rounded-xl sm:h-24 sm:w-24"
      />
      <div className="min-w-36 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
          {item.category}
        </p>
        <h3 className="mt-1 font-extrabold text-ink">{item.name}</h3>
        <p className="mt-1 text-xs text-muted">{item.spec}</p>
        {maxed && (
          <p className="mt-1 text-xs font-semibold text-danger">
            Only {item.stock} available
          </p>
        )}
      </div>
      <div className="flex items-center gap-2 rounded-full border border-border/80 bg-white/70 p-1">
        <button
          type="button"
          aria-label={`Decrease ${item.name} quantity`}
          onClick={() => onChangeQuantity(item.id, -1)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink hover:bg-primary/10 hover:text-primary"
        >
          −
        </button>
        <span className="min-w-5 text-center text-sm font-bold text-ink">
          {item.quantity}
        </span>
        <button
          type="button"
          aria-label={`Increase ${item.name} quantity`}
          onClick={() => onChangeQuantity(item.id, 1)}
          disabled={maxed}
          className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-ink hover:bg-primary/10 hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
        >
          +
        </button>
      </div>
      <div className="ml-auto min-w-24 text-right">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
          Subtotal
        </p>
        <p className="mt-1 font-black text-ink">
          Rs {(item.price * item.quantity).toLocaleString()}
        </p>
        <button
          type="button"
          onClick={() => onRemove(item.id)}
          className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-danger hover:underline"
        >
          <Icon name="x" className="h-3 w-3" />
          Remove
        </button>
      </div>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    </article>
  );
}

export default CartItemRow;
