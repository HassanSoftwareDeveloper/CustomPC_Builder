import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import CartItemRow from "../features/cart/CartItemRow";
import { useCart } from "../hooks/useCart";

function CartPage() {
  const { items, totalPrice, changeQuantity, removeFromCart } = useCart();
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="cart-page content-width py-8 sm:py-12">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-primary">Your selection</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-ink">Shopping cart</h1>
        <section className="cart-empty mt-6 rounded-2xl border border-border bg-white px-5 py-12 text-center sm:py-16">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-bg text-primary"><Icon name="cart" className="h-6 w-6" /></span>
          <h2 className="mt-4 text-xl font-extrabold text-ink">Your cart is empty</h2>
          <p className="mt-2 text-sm text-muted">Browse components or start a build to add parts to your cart.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link to="/parts" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-white transition hover:bg-primary-strong">Browse parts <Icon name="arrow" className="h-4 w-4" /></Link>
            <Link to="/builder" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-white px-5 text-sm font-bold text-ink transition hover:border-primary hover:text-primary"><Icon name="cpu" className="h-4 w-4" /> Open PC builder</Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cart-page content-width py-8 sm:py-12">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.12em] text-primary">Your selection</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">Shopping cart</h1>
          <p className="mt-2 text-sm text-muted">{itemCount} {itemCount === 1 ? "item" : "items"} in your cart</p>
        </div>
        <Link to="/parts" className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary transition hover:underline"><Icon name="arrow" className="h-4 w-4 rotate-180" /> Continue shopping</Link>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-label="Cart items" className="flex flex-col gap-3">
          {items.map((item) => <CartItemRow key={item.id} item={item} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />)}
        </section>

        <aside className="cart-summary rounded-2xl border border-border bg-white p-5 lg:sticky lg:top-24">
          <h2 className="text-lg font-extrabold text-ink">Order summary</h2>
          <div className="mt-5 flex justify-between text-sm text-muted"><span>Items ({itemCount})</span><span>Rs {totalPrice.toLocaleString()}</span></div>
          <div className="mt-3 flex justify-between border-t border-border pt-4 text-sm text-muted"><span>Delivery</span><span>Calculated at checkout</span></div>
          <div className="mt-4 flex justify-between border-t border-border pt-4 text-base font-extrabold text-ink"><span>Total</span><span>Rs {totalPrice.toLocaleString()}</span></div>
          <Link to="/checkout" className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-bold text-white transition hover:bg-primary-strong">Continue to checkout <Icon name="arrow" className="h-4 w-4" /></Link>
          <p className="mt-3 text-center text-xs text-muted">Delivery and payment details are confirmed at checkout.</p>
        </aside>
      </div>
    </div>
  );
}

export default CartPage;
