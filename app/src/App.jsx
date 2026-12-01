import { lazy, Suspense, useEffect, useState } from "react";

// Each page loads on first visit.
const Home = lazy(() => import("./pages/Home.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));
const Terms = lazy(() => import("./pages/Terms.jsx"));
const IndexPricing = lazy(() => import("./pages/IndexPricing.jsx"));
const Index = lazy(() => import("./pages/Index.jsx"));
const ShopSei = lazy(() => import("./pages/ShopSei.jsx"));
const ShopUji = lazy(() => import("./pages/ShopUji.jsx"));
const ShopKyo = lazy(() => import("./pages/ShopKyo.jsx"));
const IndexSei = lazy(() => import("./pages/IndexSei.jsx"));
const IndexUji = lazy(() => import("./pages/IndexUji.jsx"));
const IndexKyo = lazy(() => import("./pages/IndexKyo.jsx"));
const IndexEn = lazy(() => import("./pages/IndexEn.jsx"));
const IndexRei = lazy(() => import("./pages/IndexRei.jsx"));
const IndexKo = lazy(() => import("./pages/IndexKo.jsx"));

const BASE = import.meta.env.BASE_URL;
const ROUTES = {
  "/": { page: Home, title: "ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/terms/": { page: Terms, title: "ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/pricing/": { page: IndexPricing, title: "ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/": { page: Index, title: "ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/shop/sei/": { page: ShopSei, title: "0100, SEI -  ISSEI—EN", description: "An umami—forward matcha with rich texture and depth, originating from Uji, Kyoto. Sei uses Ujihikari, a rare and highly prized single cultivar, grown reed shaded and hand-picked." },
  "/shop/uji/": { page: ShopUji, title: "0110, UJI -  ISSEI—EN", description: "UJIHIKARI, SAMIDORI" },
  "/shop/kyo/": { page: ShopKyo, title: "0120, KYO -  ISSEI—EN", description: "UJIHIKARI, SAMIDORI" },
  "/index/sei/": { page: IndexSei, title: "SEI, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/uji/": { page: IndexUji, title: "UJI, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/kyo/": { page: IndexKyo, title: "KYO, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/en/": { page: IndexEn, title: "EN, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/rei/": { page: IndexRei, title: "REI, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
  "/index/ko/": { page: IndexKo, title: "KO, ISSEI—EN", description: "ISSEI—EN is a distributor of high-grade ceremonial matcha sourced exclusively from Japan." },
};
const NOT_FOUND = { page: NotFound, title: "ISSEI—EN", description: "" };

/** The route for the current address, e.g. "/shop/kyo/". */
function current() {
  let p = location.pathname.startsWith(BASE) ? "/" + location.pathname.slice(BASE.length) : location.pathname;
  p = p.replace(/index\.html$/, "");
  if (!p.endsWith("/")) p += "/";
  return p;
}

export default function App() {
  const [route, setRoute] = useState(current);

  useEffect(() => {
    const onPop = () => setRoute(current());
    // Links inside the site switch pages without reloading.
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const url = new URL(a.getAttribute("href"), location.href);
      if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
      e.preventDefault();
      if (url.pathname !== location.pathname) history.pushState(null, "", url.pathname + url.search + url.hash);
      setRoute(current());
      if (!url.hash) scrollTo(0, 0);
    };
    addEventListener("popstate", onPop);
    document.addEventListener("click", onClick);
    return () => {
      removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const entry = ROUTES[route] || NOT_FOUND;
  useEffect(() => {
    if (!entry) return;
    document.title = entry.title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) meta = Object.assign(document.head.appendChild(document.createElement("meta")), { name: "description" });
    meta.content = entry.description;
  }, [entry]);

  if (!entry) return null;
  const Page = entry.page;
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  );
}
