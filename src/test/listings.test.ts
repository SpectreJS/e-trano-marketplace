import { describe, expect, it } from "vitest";
import { filterListings, listings, priceValue } from "@/lib/listings";

describe("catalogue filters", () => {
  it("reads Ariary prices and treats 'Prix sur demande' as unknown", () => {
    const onRequest = listings.find((l) => l.priceAr === "Prix sur demande");
    expect(onRequest && priceValue(onRequest)).toBeNull();
    expect(listings.some((l) => (priceValue(l) ?? 0) > 0)).toBe(true);
  });
  it("keeps only rentals under the max budget", () => {
    const r = filterListings(listings, { transaction: "location", max: 3_000_000 });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((l) => l.transaction === "location" && (priceValue(l) ?? Infinity) <= 3_000_000)).toBe(true);
  });
  it("sorts by ascending price with unpriced listings last", () => {
    const r = filterListings(listings, { sort: "asc" });
    const prices = r.map(priceValue).filter((p): p is number => p !== null);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(priceValue(r[r.length - 1]!)).toBeNull();
  });
});
