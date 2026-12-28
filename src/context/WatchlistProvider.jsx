import { useCallback, useEffect, useMemo, useState } from "react";
import { WatchlistContext } from "./watchlist";
import { toTitle } from "../lib/titles";

const STORAGE_KEY = "wishlist";

function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved)) return [];
    // Lists saved by earlier versions hold whole TMDB records.
    return saved
      .filter((item) => item?.id)
      .map((item) => ({ ...toTitle(item), year: item.year ?? toTitle(item).year, rating: item.rating ?? toTitle(item).rating }));
  } catch {
    return [];
  }
}

export default function WatchlistProvider({ children }) {
  const [items, setItems] = useState(readSaved);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Private mode or full storage: the list lasts until the tab closes.
    }
  }, [items]);

  const has = useCallback(
    ({ id, type }) => items.some((item) => item.id === id && item.type === type),
    [items]
  );

  const toggle = useCallback((title) => {
    setItems((current) => {
      const rest = current.filter(
        (item) => item.id !== title.id || item.type !== title.type
      );
      return rest.length < current.length ? rest : [title, ...current];
    });
  }, []);

  const value = useMemo(() => ({ items, has, toggle }), [items, has, toggle]);

  return <WatchlistContext value={value}>{children}</WatchlistContext>;
}
