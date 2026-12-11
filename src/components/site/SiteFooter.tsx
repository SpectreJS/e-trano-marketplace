import { Link } from "@tanstack/react-router";
import { ETRANO } from "@/lib/listings";
import { Logo } from "./SiteHeader";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-lux py-20">
        <div className="grid gap-14 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm font-display text-3xl leading-snug text-ink-foreground/90">
              Le moteur de recherche immobilier de Madagascar.
            </p>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Explorer</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><Link to="/annonces" search={{ transaction: "vente" }} className="link-underline">Biens à vendre</Link></li>
              <li><Link to="/annonces" search={{ transaction: "location" }} className="link-underline">Biens à louer</Link></li>
              <li><Link to="/annonces" search={{ type: "Terrain" }} className="link-underline">Terrains</Link></li>
              <li><Link to="/favoris" className="link-underline">Mes favoris</Link></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Professionnels</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={`${ETRANO}/annonce/deposer/`} className="link-underline">Déposer une annonce</a></li>
              <li><a href={`${ETRANO}/compte/connexion/`} className="link-underline">Espace agence</a></li>
            </ul>
          </div>
          <div>
            <p className="eyebrow text-ink-muted">Ressources</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li><a href={`${ETRANO}/actualite/`} className="link-underline">Actualités</a></li>
              <li><a href={ETRANO} className="link-underline">e-trano.com</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-ink-foreground/10 pt-8 text-xs text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} e-trano · Antananarivo, Madagascar</p>
          <p>Prix affichés en Ariary · Conversion indicative en euro</p>
        </div>
      </div>
    </footer>
  );
}
