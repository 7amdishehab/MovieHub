import { useSearchParams } from "react-router-dom";
import Marquee from "../components/Marquee";
import { LoadError } from "../components/Message";
import Pagination from "../components/Pagination";
import TitleGrid, { TitleGridSkeleton } from "../components/TitleGrid";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTmdb } from "../hooks/useTmdb";
import { pageFrom } from "../lib/page";
import { toTitle } from "../lib/titles";

const lists = {
  movie: { path: "/movie/now_playing", heading: "Now showing", title: "" },
  tv: { path: "/tv/popular", heading: "Popular on TV", title: "TV shows" },
};

export default function ListPage({ type }) {
  const { path, heading, title } = lists[type];
  const [params] = useSearchParams();
  const page = pageFrom(params);
  const { data, error, loading, retry } = useTmdb(path, { page });
  const titles = (data?.results ?? []).map((item) => toTitle(item, type));
  usePageTitle(title);

  if (error) return <LoadError error={error} retry={retry} />;

  return (
    <>
      {page === 1 ? (
        <Marquee key={type} heading={heading} titles={titles} />
      ) : (
        <h1 className="board-text text-5xl">
          {heading}, page {page}
        </h1>
      )}
      <div className="mt-10">
        {loading ? <TitleGridSkeleton /> : <TitleGrid titles={titles} />}
      </div>
      {data ? <Pagination page={page} totalPages={data.total_pages} /> : null}
    </>
  );
}
