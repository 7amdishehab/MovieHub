import { Link, useSearchParams } from "react-router-dom";
import Message, { LoadError } from "../components/Message";
import Pagination from "../components/Pagination";
import TitleGrid, { TitleGridSkeleton } from "../components/TitleGrid";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTmdb } from "../hooks/useTmdb";
import { pageFrom } from "../lib/page";
import { toTitle } from "../lib/titles";

const types = [
  { type: "movie", label: "Movies" },
  { type: "tv", label: "TV shows" },
];

export default function SearchPage() {
  const [params] = useSearchParams();
  const search = (params.get("search") ?? "").trim();
  const type = params.get("type") === "tv" ? "tv" : "movie";
  const page = pageFrom(params);
  const { data, error, loading, retry } = useTmdb(
    search ? `/search/${type}` : null,
    { query: search, page }
  );
  usePageTitle(search ? `Search: ${search}` : "Search");

  if (!search) {
    return (
      <Message as="h1" title="What do you want to watch?">
        Type a film or show title in the search box above.
      </Message>
    );
  }

  const titles = (data?.results ?? []).map((item) => toTitle(item, type));

  return (
    <>
      <h1 className="board-text text-5xl break-words sm:text-6xl">{search}</h1>
      <div className="mt-6 mb-8 flex flex-wrap items-center gap-2">
        {types.map((item) => (
          <Link
            key={item.type}
            to={{
              search: new URLSearchParams({
                search,
                ...(item.type === "tv" && { type: "tv" }),
              }).toString(),
            }}
            aria-current={item.type === type ? "page" : undefined}
            className={`button ${
              item.type === type
                ? "bg-ink text-wall"
                : "border border-rule bg-panel hover:border-ink"
            }`}
          >
            {item.label}
          </Link>
        ))}
        {data ? (
          <p role="status" className="ml-2 text-soft">
            {data.total_results.toLocaleString("en")}{" "}
            {data.total_results === 1 ? "result" : "results"}
          </p>
        ) : null}
      </div>
      {error ? <LoadError error={error} retry={retry} /> : null}
      {loading ? <TitleGridSkeleton /> : null}
      {data && titles.length > 0 ? <TitleGrid titles={titles} /> : null}
      {data && titles.length === 0 ? (
        <Message title="Nothing by that name">
          Check the spelling, try fewer words, or look under{" "}
          {type === "tv" ? "Movies" : "TV shows"} instead.
        </Message>
      ) : null}
      {data ? <Pagination page={page} totalPages={data.total_pages} /> : null}
    </>
  );
}
