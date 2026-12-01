import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { BottomNav } from "./BottomNav";
import { Footer } from "./Footer";
import { Sabilytics } from "../sections/Sabilytics";

export function Layout() {
  const { pathname, hash } = useLocation();

  // Start each new page at the top, unless the link points to a section
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const t = window.setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper">
      <Sabilytics />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
}
