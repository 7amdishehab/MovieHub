import { createContext, useContext } from "react";

export const WatchlistContext = createContext(null);
export const useWatchlist = () => useContext(WatchlistContext);
