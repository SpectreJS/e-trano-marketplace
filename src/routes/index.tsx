import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero-villa.jpg.asset.json";
import { SearchBar } from "@/components/site/SearchBar";
import { ListingCard } from "@/components/site/ListingCard";
import { Reveal, FadeImage } from "@/components/site/Reveal";
import { ETRANO, listings } from "@/lib/listings";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "e-trano — Villas, appartements et terrains à Madagascar" },
      { name: "description", content: "Trouvez votre bien à vendre ou à louer à Antananarivo et partout à Madagascar. Annonces vérifiées d'agences locales." },
      { property: "og:title", content: "e-trano — L'immobilier à Madagascar" },
      { property: "og:description", content: "Villas, appartements et terrains à vendre et à louer à Madagascar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NEWS = [
  { title: "Conseils pratiques pour faire face aux délestages", date: "09 juin 2023", img: "https://dwn4w70gzhy37.cloudfront.net/media/photos/2023/06/09/Power_cuts.jpg" },
  { title: "Quelques conseils pour se protéger à l'arrivée d'un cyclone", date: "25 janvier 2023", img: "https://dwn4w70gzhy37.cloudfront.net/media/photos/2023/01/25/mesures-urgence-intemperie.jpg" },
  { title: "Quelques astuces pour réduire sa facture JIRAMA", date: "28 octobre 2022", img: "https://dwn4w70gzhy37.cloudfront.net/media/photos/2022/10/28/Light_bulb_cropped.jpg" },
];

function Index() {
  const rentals = listings.filter((l) => l.transaction === "location");
  const sales = listings.filter((l) => l.transaction === "vente");
  const latest = [...listings].slice(0, 5);
  const villas = sales.filter((l) => l.kind?.startsWith("Villa")).slice(0, 3);
  const [lead, ...rest] = latest;

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] overflow-hidden bg-ink text-ink-foreground">
        <img
          src={hero.url}
          alt="Villa contemporaine dominant les collines d'Antananarivo"
          fetchPriority="high"
          className="animate-hero-zoom absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/40 to-ink/10" />
        <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-ink/30" />

        <div className="container-lux relative flex min-h-[100svh] flex-col justify-end pb-10 pt-28 md:pb-20 md:pt-36">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">
              <p className="eyebrow animate-rise text-accent" style={{ ["--d" as string]: "100ms" }}>
                Immobilier · Madagascar
              </p>
              <h1 className="mt-6 text-[clamp(3rem,8vw,7.5rem)] leading-[0.92]">
                <span className="block overflow-hidden pb-[0.12em]"><span className="animate-rise block" style={{ ["--d" as string]: "200ms" }}>Trouvez la maison</span></span>
                <span className="block overflow-hidden pb-[0.12em]"><span className="animate-rise block italic text-ink-foreground/90" style={{ ["--d" as string]: "350ms" }}>qui vous ressemble.</span></span>
              </h1>
            </div>
            <div className="flex items-end lg:col-span-4">
              <p className="animate-rise max-w-sm text-base leading-relaxed text-ink-foreground/80" style={{ ["--d" as string]: "550ms" }}>
                Villas, appartements et terrains à vendre ou à louer, sélectionnés auprès des agences d'Antananarivo et de toute l'île.
              </p>
            </div>
          </div>
          <div className="animate-rise mt-8 text-foreground md:mt-12" style={{ ["--d" as string]: "700ms" }}>
            <SearchBar />
          </div>
          <div className="mt-10 hidden items-center gap-4 text-ink-foreground/70 md:flex">
            <span className="relative block h-10 w-px overflow-hidden bg-ink-foreground/20">
              <span className="animate-scroll-cue absolute inset-x-0 top-0 h-1/2 bg-ink-foreground" />
            </span>
            <span className="eyebrow">Découvrir</span>
          </div>
        </div>
      </section>

      {/* STATS / INTRO */}
      <section className="container-lux grid gap-12 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-accent">Le portail</p>
          <h2 className="mt-5 text-5xl leading-[1.02] md:text-6xl">
            L'immobilier malgache, <em>avec clarté.</em>
          </h2>
        </Reveal>
        <Reveal delay={150} className="md:col-span-6 md:col-start-7">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Chaque annonce affiche son prix en Ariary, sa localisation et l'agence qui la représente. Comparez, enregistrez vos favoris et contactez directement les professionnels.
          </p>
          <dl className="mt-12 grid grid-cols-3 border-t border-border">
            {[
              { n: rentals.length, l: "Locations récentes" },
              { n: sales.length, l: "Ventes récentes" },
              { n: new Set(listings.map((l) => l.agency)).size, l: "Agences partenaires" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col border-r border-border pt-6 pr-4 last:border-r-0">
                <dt className="order-2 mt-2 text-xs text-muted-foreground">{s.l}</dt>
                <dd className="font-display text-5xl">{String(s.n).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      {/* LATEST — editorial grid */}
      <section className="container-lux pb-24 md:pb-32">
        <Reveal className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-accent">Nouveautés</p>
            <h2 className="mt-4 text-5xl md:text-6xl">Les dernières annonces</h2>
          </div>
          <Link to="/annonces" className="group inline-flex items-center gap-3 text-sm">
            <span className="link-underline">Voir tout le catalogue</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
          {lead && (
            <Reveal className="md:col-span-7">
              <ListingCard listing={lead} size="tall" index={0} />
            </Reveal>
          )}
          <div className="grid gap-y-16 md:col-span-5 md:pt-24">
            {rest.slice(0, 2).map((l, i) => (
              <Reveal key={l.id} delay={i * 120}>
                <ListingCard listing={l} index={i + 1} />
              </Reveal>
            ))}
          </div>
          {rest.slice(2, 4).map((l, i) => (
            <Reveal key={l.id} delay={i * 120} className={i === 0 ? "md:col-span-5" : "md:col-span-7"}>
              <ListingCard listing={l} size={i === 0 ? "default" : "wide"} index={i + 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* VILLAS — dark section */}
      {villas.length > 0 && (
        <section className="bg-ink py-24 text-ink-foreground md:py-32">
          <div className="container-lux">
            <Reveal className="grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-7">
                <p className="eyebrow text-accent">Collection</p>
                <h2 className="mt-4 text-5xl leading-[1.02] md:text-7xl">Villas à vendre</h2>
              </div>
              <p className="text-ink-muted md:col-span-4 md:col-start-9">
                Des résidences avec jardin, piscine ou vue dégagée, à Antananarivo et sur les côtes.
              </p>
            </Reveal>
            <div className="mt-16 grid gap-10 md:grid-cols-3 [&_h3]:text-ink-foreground [&_li]:text-ink-muted [&_.border-border]:border-ink-foreground/10">
              {villas.map((l, i) => (
                <Reveal key={l.id} delay={i * 120} className={i === 1 ? "md:translate-y-16" : ""}>
                  <ListingCard listing={l} size="tall" />
                </Reveal>
              ))}
            </div>
            <div className="mt-28 flex justify-center">
              <Link
                to="/annonces"
                search={{ transaction: "vente", type: "Villa" }}
                className="rounded-full border border-ink-foreground/25 px-8 py-4 text-sm transition-colors hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                Toutes les villas
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CATEGORIES */}
      <section className="container-lux py-24 md:py-32">
        <Reveal><p className="eyebrow text-accent">Explorer par usage</p></Reveal>
        <ul className="mt-10 border-t border-border">
          {[
            { label: "Acheter", sub: `${sales.length} biens à vendre`, search: { transaction: "vente" } },
            { label: "Louer", sub: `${rentals.length} biens à louer`, search: { transaction: "location" } },
            { label: "Terrains", sub: "Parcelles constructibles", search: { type: "Terrain" } },
          ].map((c, i) => (
            <Reveal as="li" key={c.label} delay={i * 80} className="border-b border-border">
              <Link to="/annonces" search={c.search} className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 py-8 md:grid-cols-[6rem_minmax(0,1fr)_auto]">
                <span className="hidden font-display text-xl text-muted-foreground md:block">0{i + 1}</span>
                <span className="min-w-0">
                  <span className="block font-display text-5xl transition-transform duration-700 ease-[var(--ease-lux)] group-hover:translate-x-4 md:text-7xl">{c.label}</span>
                  <span className="mt-2 block text-sm text-muted-foreground">{c.sub}</span>
                </span>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* NEWS */}
      <section className="border-t border-border bg-card py-24 md:py-32">
        <div className="container-lux">
          <Reveal className="mb-12 flex items-end justify-between gap-6">
            <h2 className="text-5xl md:text-6xl">Actualités</h2>
            <a href={`${ETRANO}/actualite/`} className="link-underline text-sm">Toutes les actualités</a>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {NEWS.map((n, i) => (
              <Reveal as="article" key={n.title} delay={i * 100}>
                <a href={`${ETRANO}/actualite/`} className="group block">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <div className="h-full w-full transition-transform duration-[1400ms] group-hover:scale-105">
                      <FadeImage src={n.img} alt={n.title} />
                    </div>
                  </div>
                  <p className="eyebrow mt-5 text-muted-foreground">{n.date}</p>
                  <h3 className="mt-2 text-2xl leading-snug">{n.title}</h3>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-lux py-24 md:py-32">
        <Reveal className="grid gap-10 border border-border bg-card p-10 md:grid-cols-12 md:items-center md:p-16">
          <h2 className="text-5xl leading-[1.02] md:col-span-7 md:text-6xl">
            Vous êtes une agence ou un propriétaire&nbsp;?
          </h2>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-muted-foreground">Publiez votre bien et touchez des milliers d'acheteurs et de locataires chaque mois.</p>
            <a href={`${ETRANO}/annonce/deposer/`} className="mt-6 inline-flex rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
              Déposer une annonce
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
