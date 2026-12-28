import { Star } from "lucide-react";
import { Link } from "react-router-dom";
import { titlePath } from "../lib/titles";
import Poster from "./Poster";
import WatchlistButton from "./WatchlistButton";

const gridClass =
  "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 md:grid-cols-4 lg:grid-cols-5";

function TitleCard({ title, showType }) {
  return (
    <li className="group flex flex-col">
      <Link to={titlePath(title)} className="block">
        <Poster
          title={title}
          className="ring-ink transition-shadow duration-150 group-hover:ring-3"
        />
      </Link>
      <div className="mt-2 flex items-start justify-between gap-1">
        <div className="min-w-0 pt-1.5">
          <Link
            to={titlePath(title)}
            tabIndex={-1}
            className="line-clamp-2 leading-snug font-semibold hover:underline"
          >
            {title.name}
          </Link>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 text-sm text-soft">
            {title.year ? <span>{title.year}</span> : null}
            {title.rating ? (
              <span className="inline-flex items-center gap-1">
                <Star size={13} fill="currentColor" aria-hidden="true" />
                <span className="sr-only">Rated </span>
                {title.rating}
              </span>
            ) : null}
            {showType ? (
              <span>{title.type === "tv" ? "TV show" : "Movie"}</span>
            ) : null}
          </p>
        </div>
        <WatchlistButton title={title} compact />
      </div>
    </li>
  );
}

export default function TitleGrid({ titles, showType = false }) {
  return (
    <ul className={gridClass}>
      {titles.map((title) => (
        <TitleCard
          key={`${title.type}-${title.id}`}
          title={title}
          showType={showType}
        />
      ))}
    </ul>
  );
}

export function TitleGridSkeleton({ count = 10 }) {
  return (
    <div role="status" className={gridClass}>
      <span className="sr-only">Loading titles</span>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} aria-hidden="true">
          <div className="aspect-2/3 animate-pulse bg-rule" />
          <div className="mt-3 h-4 w-3/4 bg-rule" />
          <div className="mt-2 h-3 w-1/3 bg-rule" />
        </div>
      ))}
    </div>
  );
}
