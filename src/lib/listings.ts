import { listingsData } from "@/data/listings";

export type Transaction = "vente" | "location";

export interface Listing {
  id: number;
  transaction: Transaction;
  title: string;
  kind: string | null;
  priceAr: string;
  priceEur: string | null;
  surface: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  location: string | null;
  availability: string | null;
  agency: string | null;
  agencyLogo: string | null;
  phone: string | null;
  published: string;
  images: string[];
}

export const listings = listingsData as unknown as Listing[];

/** Property type, e.g. "Villa" from "Villa à vendre". */
export function propertyType(l: Listing): string {
  return (l.kind ?? "Bien").replace(/\s+à\s+(vendre|louer)$/i, "");
}

/** Numeric price in Ariary, or null for "Prix sur demande". */
export function priceValue(l: Listing): number | null {
  const m = l.priceAr.replace(/[\s\u00a0\u202f]/g, "").match(/^(\d+)Ar/);
  return m?.[1] ? Number(m[1]) : null;
}

export function priceLabel(l: Listing): { amount: string; suffix: string } {
  const v = priceValue(l);
  if (v === null) return { amount: l.priceAr || "Prix sur demande", suffix: "" };
  const amount = new Intl.NumberFormat("fr-FR").format(v) + " Ar";
  return { amount, suffix: /par mois/.test(l.priceAr) ? "/ mois" : "" };
}

export function eurLabel(l: Listing): string | null {
  return l.priceEur ? l.priceEur.replace(" par mois", " / mois") : null;
}

export function city(l: Listing): string {
  return l.location?.split(",")[0]?.trim() ?? "Madagascar";
}

export const propertyTypes = Array.from(new Set(listings.map(propertyType))).sort();

export function getListing(id: number): Listing | undefined {
  return listings.find((l) => l.id === id);
}

export interface ListingFilters {
  transaction?: string | undefined;
  type?: string | undefined;
  q?: string | undefined;
  min?: number | undefined;
  max?: number | undefined;
  beds?: number | undefined;
  sort?: string | undefined;
}

export function filterListings(all: Listing[], f: ListingFilters): Listing[] {
  const q = f.q?.trim().toLowerCase();
  const out = all.filter((l) => {
    if (f.transaction && l.transaction !== f.transaction) return false;
    if (f.type && propertyType(l) !== f.type) return false;
    if (q && !`${l.title} ${l.location ?? ""} ${l.agency ?? ""}`.toLowerCase().includes(q)) return false;
    const p = priceValue(l);
    if (f.min !== undefined && (p === null || p < f.min)) return false;
    if (f.max !== undefined && (p === null || p > f.max)) return false;
    if (f.beds !== undefined && (l.bedrooms ?? 0) < f.beds) return false;
    return true;
  });
  if (f.sort === "asc" || f.sort === "desc") {
    const dir = f.sort === "asc" ? 1 : -1;
    out.sort((a, b) => {
      const pa = priceValue(a);
      const pb = priceValue(b);
      if (pa === null) return 1;
      if (pb === null) return -1;
      return (pa - pb) * dir;
    });
  }
  return out;
}

export const ETRANO = "https://e-trano.com";
