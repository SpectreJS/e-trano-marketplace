import { Link } from "@tanstack/react-router";
import { BedDouble, Bath, Maximize2, MapPin } from "lucide-react";
import { type Listing, priceLabel, propertyType } from "@/lib/listings";
import { FavoriteButton } from "./FavoriteButton";
import { FadeImage } from "./Reveal";
import { cn } from "@/lib/utils";

export function ListingCard({
  listing,
  size = "default",
  index,
}: {
  listing: Listing;
  size?: "default" | "tall" | "wide";
  index?: number;
}) {
  const price = priceLabel(listing);
  const ratio = size === "tall" ? "aspect-[4/5]" : size === "wide" ? "aspect-[16/10]" : "aspect-[5/4]";
  return (
    <article className="group relative">
      <Link to="/annonce/$id" params={{ id: String(listing.id) }} className="block focus-visible:outline-2 focus-visible:outline-accent">
        <div className={cn("relative overflow-hidden bg-muted", ratio)}>
          <div className="h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.045]">
            <FadeImage src={listing.images[0] ?? ""} alt={listing.title} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/55 via-transparent to-transparent opacity-80" />
          <div className="absolute left-4 top-4 flex items-center gap-2">
            <span className="eyebrow rounded-full bg-card/90 px-3 py-1.5 text-[0.625rem] text-foreground backdrop-blur-md">
              {listing.transaction === "vente" ? "À vendre" : "À louer"}
            </span>
            {index !== undefined && (
              <span className="eyebrow text-[0.625rem] text-ink-foreground/80">N°{String(index + 1).padStart(2, "0")}</span>
            )}
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-ink-foreground">
            <p className="font-display text-2xl leading-none md:text-3xl">
              {price.amount}
              {price.suffix && <span className="ml-1 font-sans text-xs opacity-80">{price.suffix}</span>}
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-accent">{propertyType(listing)}</p>
            <h3 className="mt-1.5 truncate text-2xl leading-tight text-foreground">{listing.title}</h3>
            <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{listing.location}</span>
            </p>
          </div>
        </div>
        <ListingSpecs listing={listing} className="mt-4 border-t border-border pt-3" />
      </Link>
      <FavoriteButton id={listing.id} className="absolute right-4 top-4" />
    </article>
  );
}

export function ListingSpecs({ listing, className }: { listing: Listing; className?: string }) {
  const items = [
    { icon: BedDouble, value: listing.bedrooms, label: "ch." },
    { icon: Bath, value: listing.bathrooms, label: "sdb" },
    { icon: Maximize2, value: listing.surface, label: "m²" },
  ];
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground", className)}>
      {items.map(({ icon: Icon, value, label }) => (
        <li key={label} className="flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5" />
          <span>{value === null || value === undefined ? "—" : value} {label}</span>
        </li>
      ))}
    </ul>
  );
}
