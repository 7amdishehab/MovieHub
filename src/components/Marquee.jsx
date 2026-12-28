import { useState } from "react";
import { Link } from "react-router-dom";
import { imageUrl } from "../api/tmdb";
import { titlePath } from "../lib/titles";

const ROWS = 5;

/** The letterboard over the entrance: titles on rails, a still beside them. */
export default function Marquee({ heading, titles }) {
  const [active, setActive] = useState(0);
  const rows = titles.filter((title) => title.backdrop_path).slice(0, ROWS);
  const loading = titles.length === 0;
  const shown = rows[active] ?? rows[0];

  return (
    <section
      aria-labelledby="board-heading"
      className="overflow-hidden rounded-[6px] bg-[#2a2c31] p-2 sm:p-3"
    >
      <div className="grid grid-cols-1 gap-2 sm:gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
        <div className="bg-board text-letter">
          <h1
            id="board-heading"
            className="board-text flex h-14 items-center border-b-2 border-rail px-4 text-3xl text-[#b41a23] sm:h-18 sm:px-6 sm:text-5xl"
          >
            {heading}
          </h1>
          <ol>
            {loading
              ? Array.from({ length: ROWS }, (_, index) => (
                  <li
                    key={index}
                    className="h-14 border-b-2 border-rail last:border-b-0 sm:h-18"
                  />
                ))
              : rows.map((title, index) => (
                  <li
                    key={title.id}
                    className="border-b-2 border-rail last:border-b-0"
                  >
                    <Link
                      to={titlePath(title)}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      className={`board-text flex h-14 items-center justify-between gap-4 px-4 text-3xl sm:h-18 sm:px-6 sm:text-5xl ${
                        index === active ? "lg:bg-letter lg:text-board" : ""
                      }`}
                    >
                      <span className="truncate py-1">{title.name}</span>
                      {title.rating ? (
                        <span className="shrink-0">
                          <span className="sr-only">Rated </span>
                          {title.rating}
                        </span>
                      ) : null}
                    </Link>
                  </li>
                ))}
          </ol>
        </div>

        <div className="relative hidden min-h-full overflow-hidden bg-letter lg:block">
          {rows.map((title, index) => (
            <img
              key={title.id}
              src={imageUrl(title.backdrop_path, "w1280")}
              alt=""
              loading={index === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${
                index === active ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          {shown?.overview ? (
            <p className="absolute inset-x-0 bottom-0 line-clamp-3 bg-letter/90 p-5 leading-relaxed text-board">
              {shown.overview}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
