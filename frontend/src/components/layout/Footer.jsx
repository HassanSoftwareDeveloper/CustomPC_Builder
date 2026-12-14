import { Link } from "react-router-dom";
import BrandLogo from "../ui/BrandLogo";

function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-white">
      <div className="content-width grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <BrandLogo size="small" />
          <p className="mt-3 max-w-md text-sm leading-6 text-muted">Custom PCs and components for your next build.</p>
        </div>
        <div>
          <h2 className="text-sm font-bold text-ink">Explore</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link className="hover:text-primary" to="/parts">Browse parts</Link>
            <Link className="hover:text-primary" to="/builder">PC builder</Link>
            <Link className="hover:text-primary" to="/cart">Your cart</Link>
          </div>
        </div>
        <div>
          <h2 className="text-sm font-bold text-ink">Support</h2>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link className="hover:text-primary" to="/contact">Contact our team</Link>
            <Link className="hover:text-primary" to="/account">Your account</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="content-width py-4 text-xs text-muted">© {new Date().getFullYear()} Apna PC.</div>
      </div>
    </footer>
  );
}

export default Footer;
