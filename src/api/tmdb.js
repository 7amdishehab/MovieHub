const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p";
const API_KEY =
  import.meta.env.VITE_TMDB_API_KEY || "0d85979ff7ba1a761b6560fc46028835";

const cache = new Map();
const CACHE_MS = 5 * 60 * 1000;

export class TmdbError extends Error {
  constructor(status) {
    super(`TMDB answered ${status}`);
    this.status = status;
  }
}

/** Fetches a TMDB path. Answers are kept for five minutes. */
export async function tmdb(path, params = {}, { signal } = {}) {
  const url = new URL(BASE_URL + path);
  url.search = new URLSearchParams({ language: "en-US", ...params });

  const key = url.href;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.time < CACHE_MS) return hit.data;

  url.searchParams.set("api_key", API_KEY);
  const response = await fetch(url, { signal });
  if (!response.ok) throw new TmdbError(response.status);

  const data = await response.json();
  cache.set(key, { data, time: Date.now() });
  return data;
}

export const imageUrl = (path, size = "w342") =>
  path ? `${IMAGE_URL}/${size}${path}` : null;
