import { Heart } from "lucide-react";
import { toast } from "sonner";
import { toggleFavorite, useFavorites } from "@/lib/favorites";
import { cn } from "@/lib/utils";

export function FavoriteButton({ id, className, label = false }: { id: number; className?: string; label?: boolean }) {
  const favs = useFavorites();
  const active = favs.includes(id);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const now = toggleFavorite(id);
        toast(now ? "Ajouté à vos favoris" : "Retiré de vos favoris");
      }}
      className={cn(
        "group/fav inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/90 text-foreground backdrop-blur-md transition-all duration-300 hover:border-accent active:scale-90",
        label ? "h-11 px-5 text-sm" : "h-10 w-10",
        className,
      )}
    >
      <Heart
        className={cn(
          "h-4 w-4 transition-all duration-300",
          active ? "fill-accent text-accent scale-110" : "group-hover/fav:text-accent",
        )}
      />
      {label && <span>{active ? "Dans vos favoris" : "Ajouter aux favoris"}</span>}
    </button>
  );
}
