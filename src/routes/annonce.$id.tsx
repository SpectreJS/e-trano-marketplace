import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Calendar, ExternalLink, MapPin, Phone } from "lucide-react";
import { FavoriteButton } from "@/components/site/FavoriteButton";
import { ListingCard } from "@/components/site/ListingCard";
import { Reveal } from "@/components/site/Reveal";
import { ETRANO, eurLabel, getListing, listings, priceLabel, propertyType } from "@/lib/listings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/annonce/$id")({
  loader: ({ params }) => {
    const listing = getListing(Number(params.id));
    if (!listing) throw notFound();
    return { listing };
  },
  head: ({ loaderData }) => {
    const l = loaderData?.listing;
    if (!l) return { meta: [{ title: "Annonce introuvable — e-trano" }, { name: "robots", content: "noindex" }] };
    const p = priceLabel(l);
    const desc = `${l.title} — ${p.amount} ${p.suffix}. ${l.location ?? ""}`.trim();
    return {
      meta: [
        { title: `${l.title} — e-trano` },
        { name: "description", content: desc },
        { property: "og:title", content: l.title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        ...(l.images[0] ? [{ property: "og:image", content: l.images[0] }, { name: "twitter:image", content: l.images[0] }] : []),
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Detail,
  notFoundComponent: () => (
    <div className="container-lux py-48 text-center">
      <h1 className="text-6xl">Annonce introuvable</h1>
      <p className="mt-4 text-muted-foreground">Ce bien n'est plus disponible ou a été retiré.</p>
      <Link to="/annonces" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">Voir les annonces</Link>
    </div>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className="container-lux py-48 text-center">
      <h1 className="text-5xl">Impossible d'afficher ce bien</h1>
      <p className="mt-4 text-muted-foreground">{error instanceof Error ? error.message : "Réessayez dans un instant."}</p>
    </div>
  ),
});

function Detail() {
  const { listing: l } = Route.useLoaderData();
  const [active, setActive] = useState(0);
  const price = priceLabel(l);
  const eur = eurLabel(l);
  const imgs = l.images;
  const similar = listings.filter((x) => x.id !== l.id && x.transaction === l.transaction).slice(0, 3);
  const go = (d: number) => setActive((a) => (a + d + imgs.length) % imgs.length);

  return (
    <div className="pt-24 md:pt-28">
      <div className="container-lux">
        <Link to="/annonces" search={{ transaction: l.transaction }} className="group inline-flex items-center gap-2 py-6 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          {l.transaction === "vente" ? "Biens à vendre" : "Biens à louer"}
        </Link>

        {/* Gallery */}
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_14rem]">
          <div className="relative aspect-[4/3] overflow-hidden bg-muted md:aspect-[16/10]">
            {imgs.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${l.title} — photo ${i + 1}`}
                loading={i === 0 ? "eager" : "lazy"}
                className={cn("absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[var(--ease-lux)]", i === active ? "scale-100 opacity-100" : "scale-105 opacity-0")}
              />
            ))}
            {imgs.length > 1 && (
              <div className="absolute bottom-4 right-4 flex items-center gap-2">
                <span className="eyebrow rounded-full bg-card/90 px-3 py-2 text-[0.625rem] backdrop-blur-md">{active + 1} / {imgs.length}</span>
                <button type="button" aria-label="Photo précédente" onClick={() => go(-1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-card/90 backdrop-blur-md hover:bg-card">
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Photo suivante" onClick={() => go(1)} className="flex h-10 w-10 items-center justify-center rounded-full bg-card/90 backdrop-blur-md hover:bg-card">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
          <div className="flex gap-3 overflow-x-auto md:flex-col md:overflow-y-auto md:max-h-[38rem]">
            {imgs.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Afficher la photo ${i + 1}`}
                onClick={() => setActive(i)}
                className={cn("relative aspect-[4/3] w-28 shrink-0 overflow-hidden md:w-full", i === active ? "ring-2 ring-accent" : "opacity-60 hover:opacity-100")}
              >
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="grid gap-16 py-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-accent">{propertyType(l)} · {l.transaction === "vente" ? "À vendre" : "À louer"}</p>
            <h1 className="mt-4 text-5xl leading-[1.02] md:text-7xl">{l.title}</h1>
            <p className="mt-5 flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> {l.location}
            </p>
            <div className="mt-10 grid grid-cols-3 border-y border-border">
              {[
                { k: "Chambres", v: l.bedrooms },
                { k: "Salles de bain", v: l.bathrooms },
                { k: "Surface", v: l.surface ? `${l.surface} m²` : null },
              ].map((s) => (
                <div key={s.k} className="border-r border-border py-6 pr-4 last:border-r-0 [&:not(:first-child)]:pl-6">
                  <p className="font-display text-4xl">{s.v ?? "—"}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{s.k}</p>
                </div>
              ))}
            </div>
            <dl className="mt-10 grid gap-x-10 gap-y-5 text-sm sm:grid-cols-2">
              <div className="flex justify-between gap-4 border-b border-border pb-3"><dt className="text-muted-foreground">Disponibilité</dt><dd>{l.availability ?? "—"}</dd></div>
              <div className="flex justify-between gap-4 border-b border-border pb-3"><dt className="text-muted-foreground">Publiée le</dt><dd className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5" />{l.published}</dd></div>
              <div className="flex justify-between gap-4 border-b border-border pb-3"><dt className="text-muted-foreground">Référence</dt><dd>#{l.id}</dd></div>
              <div className="flex justify-between gap-4 border-b border-border pb-3"><dt className="text-muted-foreground">Type</dt><dd>{propertyType(l)}</dd></div>
            </dl>
            <a href={`${ETRANO}/annonce/${l.id}`} className="link-underline mt-10 inline-flex items-center gap-2 text-sm text-muted-foreground">
              Description complète sur e-trano.com <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </Reveal>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="border border-border bg-card p-8 lg:sticky lg:top-28">
              <p className="eyebrow text-muted-foreground">Prix</p>
              <p className="mt-3 font-display text-5xl leading-none">
                {price.amount}
                {price.suffix && <span className="ml-2 font-sans text-sm text-muted-foreground">{price.suffix}</span>}
              </p>
              {eur && <p className="mt-2 text-sm text-muted-foreground">≈ {eur}</p>}
              <div className="mt-8 flex flex-col gap-3">
                {l.phone && (
                  <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent">
                    <Phone className="h-4 w-4" /> Appeler · {l.phone}
                  </a>
                )}
                <a href={`${ETRANO}/annonce/${l.id}`} className="flex items-center justify-center gap-2 rounded-full border border-border px-6 py-4 text-sm transition-colors hover:border-accent">
                  Écrire à l'agence
                </a>
                <FavoriteButton id={l.id} label className="w-full" />
              </div>
              {l.agency && (
                <div className="mt-8 flex items-center gap-4 border-t border-border pt-6">
                  {l.agencyLogo && <img src={l.agencyLogo} alt={`Logo ${l.agency}`} className="h-12 w-12 shrink-0 rounded-full border border-border object-cover" loading="lazy" />}
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Proposé par</p>
                    <p className="truncate font-medium">{l.agency}</p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="border-t border-border bg-card py-24">
          <div className="container-lux">
            <h2 className="mb-12 text-5xl">Biens similaires</h2>
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => <ListingCard key={s.id} listing={s} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
