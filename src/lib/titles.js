/** Movies and TV shows in one shape, so every component handles both. */
export function toTitle(item, type = item.type ?? item.media_type ?? "movie") {
  const date = item.release_date || item.first_air_date || "";
  return {
    id: item.id,
    type: type === "tv" ? "tv" : "movie",
    name: item.title || item.name || "Untitled",
    year: date.slice(0, 4),
    rating: item.vote_average > 0 ? item.vote_average.toFixed(1) : null,
    overview: item.overview || "",
    poster_path: item.poster_path ?? null,
    backdrop_path: item.backdrop_path ?? null,
  };
}

export const titlePath = ({ type, id }) => `/${type}/${id}`;

const languageNames = new Intl.DisplayNames(["en"], { type: "language" });

export function languageName(code) {
  try {
    return code ? languageNames.of(code) : "";
  } catch {
    return code;
  }
}

export function runtimeText(minutes) {
  if (!minutes) return "";
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  if (!hours) return `${rest} min`;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
}
