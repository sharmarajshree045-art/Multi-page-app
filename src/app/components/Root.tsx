import { Link, NavLink, Outlet, useLocation } from "react-router";
import { useEffect } from "react";

export default function Root() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="text-lg font-semibold tracking-tight hover:text-accent transition-colors"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            MultiPage&nbsp; Product base Project
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/products", label: "Products" },
              { to: "/contact", label: "Contact" },
            ].map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `text-sm tracking-wide transition-colors ${
                    isActive
                      ? "text-accent font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <MobileMenu />
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-secondary mt-16">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <span className="text-base font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>
               Multipage Demo
            </span>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              Thoughtfully made objects for everyday life. Small batches, honest materials.
            </p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Navigate</p>
            <ul className="space-y-2 text-sm">
              {["Home", "About", "Products", "Contact"].map((label) => (
                <li key={label}>
                  <Link
                    to={label === "Home" ? "/" : `/${label.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Contact</p>
            <address className="not-italic text-sm text-muted-foreground space-y-1">
              <p>Rajsharee.sharma2024@rnbglobal.ac.in</p>
              <p>+91 99999 99999</p>
              <p>GangaShahar,Biakner, Rajasthan pin 334401</p>
            </address>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">© 2026 Rajshree Mulitpage app.</p>
            <p className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
              
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MobileMenu() {
  return (
    <div className="md:hidden flex items-center">
      <details className="group relative">
        <summary className="list-none cursor-pointer p-2 text-muted-foreground hover:text-foreground transition-colors">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="2" y1="5" x2="18" y2="5" />
            <line x1="2" y1="10" x2="18" y2="10" />
            <line x1="2" y1="15" x2="18" y2="15" />
          </svg>
        </summary>
        <nav className="absolute right-0 top-full mt-1 w-44 bg-card border border-border rounded-lg shadow-lg overflow-hidden z-50">
          {[
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/products", label: "Products" },
            { to: "/contact", label: "Contact" },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `block px-4 py-3 text-sm border-b border-border last:border-0 transition-colors ${
                  isActive ? "text-accent bg-secondary font-medium" : "text-foreground hover:bg-secondary"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </details>
    </div>
  );
}
