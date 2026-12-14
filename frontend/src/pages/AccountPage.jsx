import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
import { useAuth } from "../hooks/useAuth";
import { clearMyOrderHistory, getMyOrders } from "../services/orderService";

<<<<<<< HEAD
const formatDate = (value) => new Date(value).toLocaleDateString(undefined, {
  year: "numeric",
  month: "short",
  day: "numeric",
});

function AccountPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isClearing, setIsClearing] = useState(false);
  const [historyError, setHistoryError] = useState("");

  async function loadOrderHistory() {
    setIsLoading(true);
    setHistoryError("");
    try {
      setOrders(await getMyOrders());
    } catch (error) {
      setHistoryError(error.message || "Could not load your order history. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    let active = true;
    getMyOrders()
      .then((data) => {
        if (!active) return;
        setOrders(data);
        setIsLoading(false);
      })
      .catch((error) => {
        if (!active) return;
        setHistoryError(error.message || "Could not load your order history. Please try again.");
        setIsLoading(false);
      });
    return () => {
      active = false;
    };
=======
function AccountPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isClearing, setIsClearing] = useState(false);
  const [historyError, setHistoryError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch(() => setOrders([]));
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  }, []);

  async function handleClearHistory() {
    const confirmed = window.confirm(
      "Clear your order history from this account? Admin order records and reports will be kept.",
    );
    if (!confirmed) return;

    setIsClearing(true);
    setHistoryError("");
    try {
      await clearMyOrderHistory();
      setOrders([]);
    } catch (error) {
<<<<<<< HEAD
      setHistoryError(error.message || "Could not clear your order history. Please try again.");
=======
      setHistoryError(
        error.message ||
          "Could not clear your order history. Please try again.",
      );
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    } finally {
      setIsClearing(false);
    }
  }

<<<<<<< HEAD
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);

  return (
    <main className="account-page content-width py-7 sm:py-10">
      <header className="account-heading mb-6 border-b border-border pb-5">
        <p className="text-xs font-bold uppercase tracking-[.12em] text-primary">Your account</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">Account overview</h1>
        <p className="mt-1.5 text-sm text-muted">Your profile information and order history.</p>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className="account-profile rounded-xl border border-border bg-white p-5">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-lg font-bold uppercase text-white">{user.name?.trim()?.[0] || "U"}</span>
            <span className="min-w-0"><span className="block truncate text-sm font-extrabold text-ink">{user.name}</span><span className="mt-0.5 block text-xs text-muted">Customer account</span></span>
          </div>
          <h2 className="mt-4 text-sm font-extrabold text-ink">Profile details</h2>
          <dl className="mt-3 flex flex-col gap-3">
            <div><dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Full name</dt><dd className="mt-1 break-words text-sm font-semibold text-ink">{user.name}</dd></div>
            <div><dt className="text-[10px] font-bold uppercase tracking-wider text-muted">Email address</dt><dd className="mt-1 break-all text-sm font-semibold text-ink">{user.email}</dd></div>
          </dl>
          <Link to="/contact" className="mt-5 inline-flex items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-primary transition hover:text-primary-strong"><Icon name="message" className="h-4 w-4" /> Contact support <Icon name="arrow" className="h-3.5 w-3.5" /></Link>
        </aside>

        <section className="account-orders min-w-0" aria-labelledby="orders-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div><p className="text-xs font-bold uppercase tracking-[.12em] text-primary">Order history</p><h2 id="orders-title" className="mt-1 text-xl font-black tracking-tight text-ink">Your orders</h2></div>
            {!isLoading && !historyError && orders.length > 0 && <div className="flex items-center gap-2"><span className="rounded-md border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-muted">{orders.length} {orders.length === 1 ? "order" : "orders"}</span><button type="button" onClick={handleClearHistory} disabled={isClearing} className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border bg-white px-3 text-xs font-semibold text-muted transition hover:border-danger/30 hover:text-danger disabled:cursor-not-allowed disabled:opacity-60"><Icon name="trash" className="h-3.5 w-3.5" />{isClearing ? "Clearing…" : "Clear history"}</button></div>}
          </div>

          {historyError && <div role="alert" className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-danger/20 bg-white px-4 py-3 text-sm text-danger"><span>{historyError}</span><button type="button" onClick={loadOrderHistory} className="font-bold underline underline-offset-2">Try again</button></div>}

          {isLoading ? (
            <div className="mt-4 flex flex-col gap-2" aria-label="Loading orders" aria-busy="true">{[0, 1, 2].map((item) => <div key={item} className="account-order-skeleton h-24 rounded-xl border border-border bg-white" />)}</div>
          ) : historyError ? null : orders.length === 0 ? (
            <div className="account-empty mt-4 rounded-xl border border-border bg-white px-5 py-10 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-bg text-primary"><Icon name="box" className="h-5 w-5" /></span>
              <h3 className="mt-3 text-base font-extrabold text-ink">No orders yet</h3>
              <p className="mt-1 text-sm text-muted">Orders you place will appear here.</p>
              <Link to="/parts" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white transition hover:bg-primary-strong">Browse parts <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
          ) : (
            <>
              <div className="account-order-metrics mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-border bg-white px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-wider text-muted">Orders placed</p><p className="mt-1 text-lg font-extrabold text-ink">{orders.length}</p></div>
                <div className="rounded-lg border border-border bg-white px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-wider text-muted">Order total</p><p className="mt-1 text-lg font-extrabold text-ink">Rs {totalSpent.toLocaleString()}</p></div>
              </div>
              <div className="mt-3 flex flex-col gap-2">
                {orders.map((order) => {
                  const units = order.items.reduce((sum, item) => sum + item.quantity, 0);
                  const statusClass = order.status === "Cancelled" ? "bg-danger/10 text-danger" : order.status === "Delivered" ? "bg-primary/10 text-primary" : "bg-bg text-ink";
                  return <article key={order.id} className="account-order-row flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white p-4">
                    <div className="min-w-0"><p className="truncate text-sm font-extrabold text-ink">Order {order.id}</p><p className="mt-1 text-xs text-muted">{formatDate(order.createdAt)} <span className="px-1">·</span> {units} {units === 1 ? "item" : "items"}</p></div>
                    <span className={`rounded-md px-2.5 py-1.5 text-[11px] font-bold ${statusClass}`}>{order.status}</span>
                    <div className="ml-auto flex items-center gap-3"><span className="text-sm font-extrabold text-ink">Rs {order.total.toLocaleString()}</span><Link to={`/track-order/${order.id}`} aria-label={`Track order ${order.id}`} className="flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs font-bold text-primary transition hover:border-primary/40 hover:bg-primary/5">Track <Icon name="arrow" className="h-3.5 w-3.5" /></Link></div>
                  </article>;
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
=======
  return (
    <div className="content-width py-9 sm:py-12">
      <div className="glass-panel relative overflow-hidden rounded-[1.7rem] p-5 sm:p-8">
        <div className="absolute -right-8 -top-16 h-56 w-56 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-4">
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-primary text-2xl font-black uppercase text-white shadow-lg shadow-primary/20">
            {user.name?.trim()?.[0] || "U"}
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.15em] text-primary">
              Your account
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Welcome, {user.name}
            </h1>
            <p className="mt-1 text-sm text-muted">
              Manage your details and keep up with your orders.
            </p>
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="glass-panel rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2">
            <Icon name="user" className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-black text-ink">Profile details</h2>
          </div>
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-border/70 bg-white/65 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Full name
              </p>
              <p className="mt-1 font-bold text-ink">{user.name}</p>
            </div>
            <div className="rounded-xl border border-border/70 bg-white/65 p-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Email address
              </p>
              <p className="mt-1 break-all font-bold text-ink">{user.email}</p>
            </div>
          </div>
        </section>
        <section>
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.15em] text-primary">
                Order history
              </p>
              <h2 className="mt-1 text-xl font-black text-ink">Your orders</h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-muted">
                {orders.length} total
              </span>
              {orders.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearHistory}
                  disabled={isClearing}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-red-200 bg-white/80 px-3 text-xs font-bold text-red-700 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Icon name="trash" className="h-4 w-4" />
                  {isClearing ? "Clearing…" : "Clear history"}
                </button>
              )}
            </div>
          </div>
          {historyError && (
            <p
              role="alert"
              className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
            >
              {historyError}
            </p>
          )}
          {orders.length === 0 ? (
            <div className="glass-panel mt-4 rounded-2xl p-7 text-center sm:p-10">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Icon name="box" />
              </span>
              <h3 className="mt-4 font-extrabold text-ink">
                Your order history will show up here
              </h3>
              <p className="mt-1 text-sm text-muted">
                Start browsing and build your next setup.
              </p>
              <Link
                to="/parts"
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-bold text-white shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:bg-primary-strong"
              >
                Browse parts <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-4 flex flex-col gap-3">
              {orders.map((order) => (
                <Link
                  key={order.id}
                  to={`/track-order/${order.id}`}
                  className="glass-panel flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <div>
                    <p className="font-extrabold text-ink">Order {order.id}</p>
                    <p className="mt-1 text-xs text-muted">
                      {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                      {order.items.length} items
                    </p>
                  </div>
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold capitalize text-primary">
                    {order.status}
                  </span>
                  <span className="font-black text-ink">
                    Rs {order.total.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  );
}

export default AccountPage;
