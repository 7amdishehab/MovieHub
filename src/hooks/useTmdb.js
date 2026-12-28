import { useCallback, useEffect, useState } from "react";
import { tmdb } from "../api/tmdb";

/**
 * Loads a TMDB path and drops answers that arrive after the path changed.
 * Pass null as the path to load nothing.
 */
export function useTmdb(path, params) {
  const query = new URLSearchParams(params).toString();
  const [attempt, setAttempt] = useState(0);
  const key = path ? `${path}?${query}#${attempt}` : null;
  const [result, setResult] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    if (!key) return;
    const controller = new AbortController();

    tmdb(path, Object.fromEntries(new URLSearchParams(query)), {
      signal: controller.signal,
    })
      .then((data) => setResult({ key, data, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") {
          setResult({ key, data: null, error });
        }
      });

    return () => controller.abort();
  }, [key, path, query]);

  const settled = result.key === key;
  return {
    data: settled ? result.data : null,
    error: settled ? result.error : null,
    loading: key !== null && !settled,
    retry: useCallback(() => setAttempt((value) => value + 1), []),
  };
}
