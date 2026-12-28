import { Bookmark, Moon, Search, Sun } from "lucide-react";
import { Link, NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useWatchlist } from "../context/watchlist";
import { useTheme } from "../hooks/useTheme";

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center gap-1.5 border-b-3 px-2 font-semibold sm:px-3 ${
    isActive ? "border-red" : "border-transparent hover:border-rule"
  }`;

function SearchForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const current = params.get("search") ?? "";

  function submit(event) {
    event.preventDefault();
    const text = new FormData(event.currentTarget).get("search").trim();
    if (!text) return;
    const next = new URLSearchParams({ search: text });
    if (params.get("type") === "tv") next.set("type", "tv");
    navigate(`/search?${next}`);
  }

  return (
    <form
      key={current}
      role="search"
      onSubmit={submit}
      className="flex w-full md:max-w-sm"
    >
      <label htmlFor="site-search" className="sr-only">
        Search movies and TV shows
      </label>
      <input
        id="site-search"
        name="search"
        type="search"
        defaultValue={current}
        placeholder="Film or show title"
        className="h-11 min-w-0 flex-1 rounded-l-[4px] border border-r-0 border-rule bg-panel px-3 text-base placeholder:text-soft"
      />
      <button
        type="submit"
        aria-label="Search"
        className="flex w-12 items-center justify-center rounded-r-[4px] bg-ink text-wall hover:bg-red-fill hover:text-white"
      >
        <Search size={18} aria-hidden="true" />
      </button>
    </form>
  );
}

export default function Header() {
  const { items } = useWatchlist();
  const { theme, toggle } = useTheme();

  return (
    <header className="mx-auto flex w-full max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
      <Link
        to="/"
        className="board-text inline-flex min-h-11 items-center text-4xl"
      >
        MovieHub
      </Link>
      <nav aria-label="Main" className="order-3 -ml-2 flex md:order-none md:ml-0">
        <NavLink to="/" end className={linkClass}>
          Movies
        </NavLink>
        <NavLink to="/tv" end className={linkClass}>
          TV shows
        </NavLink>
        <NavLink to="/wishlist" className={linkClass}>
          <Bookmark size={17} aria-hidden="true" className="max-sm:hidden" />
          Watchlist
          {items.length > 0 ? (
            <span className="text-red">{items.length}</span>
          ) : null}
        </NavLink>
      </nav>
      <div className="order-4 w-full md:order-none md:ml-auto md:w-auto md:flex-1 md:justify-items-end">
        <SearchForm />
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-label={theme === "dark" ? "Use light colours" : "Use dark colours"}
        className="-mr-2.5 ml-auto flex size-11 items-center justify-center hover:text-red md:ml-0"
      >
        {theme === "dark" ? (
          <Sun size={20} aria-hidden="true" />
        ) : (
          <Moon size={20} aria-hidden="true" />
        )}
      </button>
    </header>
  );
}
