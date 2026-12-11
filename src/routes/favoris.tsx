import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ListingCard } from "@/components/site/ListingCard";
import { Reveal } from "@/components/site/Reveal";
import { useFavorites } from "@/lib/favorites";
import { listings } from "@/lib/listings";

export const Route = createFileRoute("/favoris")({
  head: () => ({
    meta: [
      { title: "Mes favoris — e-trano" },
      { name: "description", content: "Les biens immobiliers que vous avez enregistrés sur e-trano." },
      { property: "og:title", content: "Mes favoris — e-trano" },
      { property: "og:description", content: "Vos biens immobiliers enregistrés." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Favoris,
});

function Favoris() {
  const favs = useFavorites();
  const items = listings.filter((l) => favs.includes(l.id));
  return (
    <div className="container-lux min-h-[70vh] pb-24 pt-32 md:pt-40">
      <Reveal className="border-b border-border pb-10">
        <p className="eyebrow text-accent">Sélection personnelle</p>
        <h1 className="mt-4 text-6xl leading-none md:text-8xl">Mes favoris</h1>
      </Reveal>
      {items.length === 0 ? (
        <div className="mx-auto max-w-md py-28 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-border">
            <Heart className="h-5 w-5 text-accent" />
          </span>
          <p className="mt-8 font-display text-4xl">Aucun favori pour l'instant</p>
          <p className="mt-3 text-sm text-muted-foreground">Touchez le cœur d'une annonce pour la retrouver ici.</p>
          <Link to="/annonces" className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground transition-colors hover:bg-accent">
            Parcourir les annonces
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
