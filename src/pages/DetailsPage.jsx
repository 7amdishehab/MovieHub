import { Play } from "lucide-react";
import { useParams } from "react-router-dom";
import { imageUrl } from "../api/tmdb";
import { LoadError } from "../components/Message";
import Poster from "../components/Poster";
import TitleGrid from "../components/TitleGrid";
import WatchlistButton from "../components/WatchlistButton";
import { usePageTitle } from "../hooks/usePageTitle";
import { useTmdb } from "../hooks/useTmdb";
import { languageName, runtimeText, toTitle } from "../lib/titles";
import NotFoundPage from "./NotFoundPage";

const money = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

function factsFor(type, item) {
  const crew = item.credits?.crew ?? [];
  const facts =
    type === "tv"
      ? [
          ["Created by", item.created_by?.map((person) => person.name).join(", ")],
          ["Seasons", item.number_of_seasons],
          ["Episodes", item.number_of_episodes],
        ]
      : [
          [
            "Director",
            crew
              .filter((person) => person.job === "Director")
              .map((person) => person.name)
              .join(", "),
          ],
          ["Budget", item.budget > 0 && money.format(item.budget)],
          ["Box office", item.revenue > 0 && money.format(item.revenue)],
        ];
  return [
    ...facts,
    ["Status", item.status],
    ["Language", languageName(item.original_language)],
  ].filter(([, value]) => value);
}

function DetailsSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading details</span>
      <div className="aspect-21/9 animate-pulse bg-rule" />
      <div className="mt-8 h-14 w-2/3 bg-rule" />
    </div>
  );
}

export default function DetailsPage({ type }) {
  const { id } = useParams();
  const { data, error, retry } = useTmdb(`/${type}/${id}`, {
    append_to_response: "credits,recommendations,videos",
  });
  const title = data ? toTitle(data, type) : null;
  usePageTitle(title?.name);

  if (error?.status === 404) return <NotFoundPage />;
  if (error) return <LoadError error={error} retry={retry} />;
  if (!title) return <DetailsSkeleton />;

  const trailer = data.videos?.results.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );
  const cast = data.credits?.cast.slice(0, 8) ?? [];
  const more = (data.recommendations?.results ?? [])
    .slice(0, 10)
    .map((item) => toTitle(item, type));
  const meta = [
    title.year,
    type === "movie" ? runtimeText(data.runtime) : "",
    data.genres?.map((genre) => genre.name).join(", "),
  ].filter(Boolean);

  return (
    <>
      <article>
        {title.backdrop_path ? (
          <img
            src={imageUrl(title.backdrop_path, "w1280")}
            alt=""
            width={1280}
            height={549}
            className="aspect-video w-full bg-rule object-cover sm:aspect-21/9"
          />
        ) : null}
        <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] md:gap-12">
          <div
            className={`hidden md:block ${
              title.backdrop_path ? "relative -mt-28 pl-6" : ""
            }`}
          >
            <Poster
              title={title}
              size="w500"
              eager
              className="border-6 border-board"
            />
          </div>
          <div className="pt-8">
            <h1 className="board-text text-6xl text-balance sm:text-8xl">
              {title.name}
            </h1>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-lg text-soft">
              {meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
              {title.rating ? (
                <span className="font-semibold text-ink">
                  {title.rating} out of 10
                </span>
              ) : null}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {trailer ? (
                <a
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button-red"
                >
                  <Play size={17} fill="currentColor" aria-hidden="true" />
                  Watch the trailer
                </a>
              ) : null}
              <WatchlistButton title={title} />
            </div>
            <p className="mt-8 max-w-[65ch] text-lg leading-relaxed">
              {title.overview || "TMDB has no summary for this title yet."}
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5 border-t border-rule pt-6">
              {factsFor(type, data).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm text-soft">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
            {cast.length > 0 ? (
              <section className="mt-10">
                <h2 className="board-text text-4xl">Cast</h2>
                <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
                  {cast.map((person) => (
                    <li
                      key={person.credit_id ?? person.id}
                      className="flex justify-between gap-4 border-b border-rule py-2.5"
                    >
                      <span className="font-semibold">{person.name}</span>
                      <span className="text-right text-soft">
                        {person.character}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
        </div>
      </article>
      {more.length > 0 ? (
        <section className="mt-16">
          <h2 className="board-text mb-6 text-4xl">Shown to the same crowd</h2>
          <TitleGrid titles={more} />
        </section>
      ) : null}
    </>
  );
}
