import { useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <div className="relative mx-auto max-w-3xl px-5 py-10">
      <ScrollToTop />

      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-3 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
      >
        SALTAR AL CONTENIDO
      </a>

      <header>
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="-ml-2 px-2 py-2 text-sm font-black tracking-[0.2em]"
          >
            SONGDNA
          </Link>
          <Link
            to="/canciones"
            className="-mr-2 px-2 py-2 font-mono text-xs tracking-wider underline"
          >
            CANCIONES
          </Link>
        </div>
        <div className="mt-2 h-1 bg-ink" />
      </header>

      <main id="contenido" tabIndex={-1} className="mt-8 focus:outline-none">
        <Outlet />
      </main>
    </div>
  );
}
