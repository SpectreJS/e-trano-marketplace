import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { ListingCard } from "@/components/site/ListingCard";
import { Reveal } from "@/components/site/Reveal";
import { filterListings, listings, propertyTypes } from "@/lib/listings";
import { cn } from "@/lib/utils";

const searchSchema = z.object({
  transaction: z.string().optional().catch(undefined),
  type: z.string().optional().catch(undefined),
  q: z.string().optional().catch(undefined),
  min: z.number().optional().catch(undefined),
  max: z.number().optional().catch(undefined),
  beds: z.number().optional().catch(undefined),
  sort: z.string().optional().catch(undefined),
});

export const Route = createFileRoute("/annonces")({
  validateSearch: searchSchema,
  head: () => ({
    meta: [
      { title: "Annonces immobilières à Madagascar — e-trano" },
      { name: "description", content: "Toutes les annonces de villas, appartements, terrains et locaux à vendre ou à louer à Madagascar." },
      { property: "og:title", content: "Annonces immobilières — e-trano" },
      { property: "og:description", content: "Biens à vendre et à louer à Madagascar, prix en Ariary." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalogue,
});

function Catalogue() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const results = filterListings(listings, search);

  const set = (patch: Partial<typeof search>) =>
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev, ...patch };
        return Object.fromEntries(Object.entries(next).filter(([, v]) => v !== undefined && v !== "")) as typeof prev;
      },
      replace: true,
      resetScroll: false,
    });

  const heading =
    search.type === "Terrain" ? "Terrains" : search.transaction === "vente" ? "Biens à vendre" : search.transaction === "location" ? "Biens à louer" : "Toutes les annonces";
  const active = Object.values(search).some((v) => v !== undefined);

  const filters = (
    <div className="space-y-8">
      <Field label="Transaction">
        <div className="grid grid-cols-3 border border-border">
          {[
            { v: undefined, l: "Tout" },
            { v: "vente", l: "Acheter" },
            { v: "location", l: "Louer" },
          ].map((o) => (
            <button
              key={o.l}
              type="button"
              aria-pressed={search.transaction === o.v}
              onClick={() => set({ transaction: o.v })}
              className={cn("py-2.5 text-sm transition-colors", search.transaction === o.v ? "bg-primary text-primary-foreground" : "hover:bg-muted")}
            >
              {o.l}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Type de bien">
        <div className="flex flex-wrap gap-2">
          {["", ...propertyTypes].map((t) => (
            <button
              key={t || "all"}
              type="button"
              aria-pressed={(search.type ?? "") === t}
              onClick={() => set({ type: t || undefined })}
              className={cn(
                "rounded-full border px-4 py-2 text-xs transition-colors",
                (search.type ?? "") === t ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-accent",
              )}
            >
              {t || "Tous"}
            </button>
          ))}
        </div>
      </Field>
      <Field label="Mot-clé ou quartier">
        <input
          defaultValue={search.q ?? ""}
          key={search.q ?? ""}
          onKeyDown={(e) => e.key === "Enter" && set({ q: e.currentTarget.value.trim() || undefined })}
          onBlur={(e) => set({ q: e.currentTarget.value.trim() || undefined })}
          placeholder="Ex. Ivandry"
          className="w-full border-b border-border bg-transparent py-2 text-sm outline-hidden focus:border-accent"
        />
      </Field>
      <Field label="Budget (Ar)">
        <div className="grid grid-cols-2 gap-4">
          {(["min", "max"] as const).map((k) => (
            <input
              key={`${k}-${search[k] ?? ""}`}
              defaultValue={search[k] ?? ""}
              inputMode="numeric"
              aria-label={k === "min" ? "Budget minimum" : "Budget maximum"}
              placeholder={k === "min" ? "Min." : "Max."}
              onBlur={(e) => {
                const n = Number(e.currentTarget.value.replace(/\D/g, ""));
                set({ [k]: n > 0 ? n : undefined });
              }}
              className="w-full border-b border-border bg-transparent py-2 text-sm outline-hidden focus:border-accent"
            />
          ))}
        </div>
      </Field>
      <Field label="Chambres minimum">
        <div className="flex gap-2">
          {[undefined, 1, 2, 3, 4].map((b) => (
            <button
              key={String(b)}
              type="button"
              aria-pressed={search.beds === b}
              onClick={() => set({ beds: b })}
              className={cn(
                "h-10 min-w-10 rounded-full border px-3 text-xs transition-colors",
                search.beds === b ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-accent",
              )}
            >
              {b === undefined ? "Tous" : `${b}+`}
            </button>
          ))}
        </div>
      </Field>
      {active && (
        <Link to="/annonces" className="link-underline inline-flex items-center gap-2 text-sm text-muted-foreground">
          <X className="h-3.5 w-3.5" /> Réinitialiser les filtres
        </Link>
      )}
    </div>
  );

  return (
    <div className="container-lux pb-24 pt-32 md:pt-40">
      <Reveal className="grid gap-6 border-b border-border pb-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <p className="eyebrow text-accent">Catalogue</p>
          <h1 className="mt-4 text-6xl leading-none md:text-8xl">{heading}</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          <span className="font-display text-3xl text-foreground">{results.length}</span> résultat{results.length > 1 ? "s" : ""}
        </p>
      </Reveal>

      <div className="flex items-center justify-between gap-4 py-6">
        <button
          type="button"
          onClick={() => setShowFilters((s) => !s)}
          aria-expanded={showFilters}
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" /> Filtres
        </button>
        <label className="ml-auto flex items-center gap-3 text-sm text-muted-foreground">
          Trier par
          <select
            value={search.sort ?? ""}
            onChange={(e) => set({ sort: e.target.value || undefined })}
            className="border-b border-border bg-transparent py-1 text-foreground outline-hidden"
          >
            <option value="">Date</option>
            <option value="asc">Prix croissant</option>
            <option value="desc">Prix décroissant</option>
          </select>
        </label>
      </div>

      <div className="grid gap-12 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <aside className={cn("lg:block", showFilters ? "block" : "hidden")}>
          <div className="lg:sticky lg:top-28">{filters}</div>
        </aside>
        <div>
          {results.length === 0 ? (
            <div className="border border-dashed border-border px-8 py-24 text-center">
              <p className="font-display text-4xl">Aucun bien ne correspond</p>
              <p className="mt-3 text-sm text-muted-foreground">Élargissez votre budget ou changez de type de bien.</p>
              <Link to="/annonces" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground">
                Voir toutes les annonces
              </Link>
            </div>
          ) : (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 2xl:grid-cols-3">
              {results.map((l, i) => (
                <Reveal key={l.id} delay={(i % 3) * 90}>
                  <ListingCard listing={l} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow mb-3 text-[0.625rem] text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}
