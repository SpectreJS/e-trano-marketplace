import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Heart, Menu, X } from "lucide-react";
import { useFavorites } from "@/lib/favorites";
import { ETRANO } from "@/lib/listings";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Acheter", search: { transaction: "vente" } },
  { label: "Louer", search: { transaction: "location" } },
  { label: "Terrains", search: { type: "Terrain" } },
] as const;

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={cn("group flex items-baseline gap-1", light ? "text-ink-foreground" : "text-foreground")} aria-label="e-trano, accueil">
      <span className="font-display text-[1.75rem] leading-none italic">e</span>
      <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
      <span className="font-display text-[1.75rem] leading-none tracking-tight">trano</span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const favs = useFavorites();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const transparent = overHero && !scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-lux)]",
        transparent ? "bg-transparent py-6" : "border-b border-border bg-background/90 py-3 backdrop-blur-xl",
      )}
    >
      <div className="container-lux flex items-center justify-between gap-6">
        <Logo light={transparent} />
        <nav aria-label="Navigation principale" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.label}
              to="/annonces"
              search={n.search}
              className={cn("link-underline text-sm", transparent ? "text-ink-foreground" : "text-foreground")}
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/favoris"
            className={cn("link-underline flex items-center gap-2 text-sm", transparent ? "text-ink-foreground" : "text-foreground")}
          >
            Favoris
            {favs.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[0.65rem] text-accent-foreground">
                {favs.length}
              </span>
            )}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={`${ETRANO}/compte/connexion/`}
            className={cn("link-underline hidden text-sm md:inline", transparent ? "text-ink-foreground" : "text-foreground")}
          >
            Connexion
          </a>
          <a
            href={`${ETRANO}/annonce/deposer/`}
            className={cn(
              "hidden rounded-full px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex",
              transparent
                ? "bg-ink-foreground text-ink hover:bg-accent hover:text-accent-foreground"
                : "bg-primary text-primary-foreground hover:bg-accent",
            )}
          >
            Déposer une annonce
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={cn("flex h-10 w-10 items-center justify-center lg:hidden", transparent ? "text-ink-foreground" : "text-foreground")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "grid overflow-hidden transition-all duration-500 ease-[var(--ease-lux)] lg:hidden",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0">
          <nav aria-label="Menu mobile" className="container-lux flex flex-col py-6">
            {NAV.map((n) => (
              <Link key={n.label} to="/annonces" search={n.search} className="border-b border-border py-4 font-display text-3xl text-foreground">
                {n.label}
              </Link>
            ))}
            <Link to="/favoris" className="flex items-center justify-between border-b border-border py-4 font-display text-3xl text-foreground">
              Favoris
              <span className="flex items-center gap-2 font-sans text-sm text-muted-foreground">
                <Heart className="h-4 w-4" /> {favs.length}
              </span>
            </Link>
            <a href={`${ETRANO}/compte/connexion/`} className="border-b border-border py-4 font-display text-3xl text-foreground">
              Connexion
            </a>
            <a
              href={`${ETRANO}/annonce/deposer/`}
              className="mt-6 rounded-full bg-primary px-6 py-4 text-center text-sm font-medium text-primary-foreground"
            >
              Déposer une annonce
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
