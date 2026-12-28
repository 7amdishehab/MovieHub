export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl px-4 pt-16 pb-8 sm:px-6">
      <p className="border-t border-rule pt-6 text-sm text-soft">
        Film and TV data from{" "}
        <a
          href="https://www.themoviedb.org"
          className="font-semibold text-ink underline underline-offset-4"
        >
          TMDB
        </a>
        . This product uses the TMDB API but is not endorsed or certified by
        TMDB.
      </p>
    </footer>
  );
}
