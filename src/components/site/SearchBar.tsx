import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { propertyTypes } from "@/lib/listings";
import { cn } from "@/lib/utils";

export function SearchBar({ className }: { className?: string }) {
  const navigate = useNavigate();
  const [transaction, setTransaction] = useState<"location" | "vente">("location");
  const [type, setType] = useState("");
  const [q, setQ] = useState("");
  const [max, setMax] = useState("");

  return (
    <form
      role="search"
      aria-label="Recherche immobilière"
      onSubmit={(e) => {
        e.preventDefault();
        const maxN = Number(max.replace(/\D/g, ""));
        void navigate({
          to: "/annonces",
          search: {
            transaction,
            ...(type ? { type } : {}),
            ...(q.trim() ? { q: q.trim() } : {}),
            ...(maxN > 0 ? { max: maxN } : {}),
          },
        });
      }}
      className={cn("border border-border bg-card shadow-[var(--shadow-soft)]", className)}
    >
      <div className="flex border-b border-border">
        {(["location", "vente"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTransaction(t)}
            aria-pressed={transaction === t}
            className={cn(
              "eyebrow relative px-6 py-4 transition-colors",
              transaction === t ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t === "location" ? "Louer" : "Acheter"}
            <span
              className={cn(
                "absolute inset-x-6 -bottom-px h-px bg-accent transition-transform duration-500 origin-left",
                transaction === t ? "scale-x-100" : "scale-x-0",
              )}
            />
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_auto]">
        <label className="flex flex-col gap-1 border-b border-border px-6 py-4 md:border-b-0 md:border-r">
          <span className="eyebrow text-[0.625rem] text-muted-foreground">Localisation</span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Ivandry, Antananarivo…"
            className="bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 outline-hidden"
          />
        </label>
        <label className="flex flex-col gap-1 border-b border-border px-6 py-4 md:border-b-0 md:border-r">
          <span className="eyebrow text-[0.625rem] text-muted-foreground">Type de bien</span>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="bg-transparent text-base text-foreground outline-hidden"
          >
            <option value="">Tout type</option>
            {propertyTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 border-b border-border px-6 py-4 md:border-b-0 md:border-r">
          <span className="eyebrow text-[0.625rem] text-muted-foreground">Budget max (Ar)</span>
          <input
            value={max}
            inputMode="numeric"
            onChange={(e) => setMax(e.target.value)}
            placeholder="Indifférent"
            className="bg-transparent text-base text-foreground placeholder:text-muted-foreground/70 outline-hidden"
          />
        </label>
        <button
          type="submit"
          className="group flex items-center justify-center gap-3 bg-primary px-8 py-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
        >
          <Search className="h-4 w-4 transition-transform group-hover:scale-110" />
          Rechercher
        </button>
      </div>
    </form>
  );
}
