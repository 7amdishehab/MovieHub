import { Bookmark } from "lucide-react";
import { useWatchlist } from "../context/watchlist";

export default function WatchlistButton({ title, compact = false }) {
  const { has, toggle } = useWatchlist();
  const saved = has(title);
  const label = saved ? "Remove from watchlist" : "Add to watchlist";

  if (compact) {
    return (
      <button
        type="button"
        aria-pressed={saved}
        aria-label={`${title.name}: ${label.toLowerCase()}`}
        title={label}
        onClick={() => toggle(title)}
        className="-mr-2.5 flex size-11 shrink-0 items-center justify-center text-soft hover:text-red aria-pressed:text-red"
      >
        <Bookmark
          size={20}
          fill={saved ? "currentColor" : "none"}
          aria-hidden="true"
        />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggle(title)}
      className="button-plain"
    >
      <Bookmark
        size={18}
        fill={saved ? "currentColor" : "none"}
        className={saved ? "text-red" : ""}
        aria-hidden="true"
      />
      {label}
    </button>
  );
}
