# MovieHub

What is in cinemas now, what people are watching on TV, and a watchlist to keep
the ones you like. Data comes from [TMDB](https://www.themoviedb.org).

## Run it

```bash
npm install
npm run dev
```

To use your own TMDB key, copy `.env.example` to `.env` and set
`VITE_TMDB_API_KEY`.

`npm run build` makes the production files and `npm run lint` checks the code.

## Pages

- `/` films now in cinemas, `/tv` popular TV shows (both take `?page=2`)
- `/movie/:id` and `/tv/:id` summary, cast, trailer and similar titles
- `/search?search=dune&type=tv` search in movies or TV shows
- `/wishlist` the watchlist, saved in the browser

## Where things are

- `src/api/tmdb.js`: requests, with answers kept for five minutes
- `src/hooks/useTmdb.js`: loading, error and retry, and dropping late answers
- `src/lib/titles.js`: turns a movie or a TV show into one shape, so every
  component handles both
- `src/components/Marquee.jsx`: the letterboard on the list pages
- `src/index.css`: colours and type, light and dark

Built with React 19, React Router 7, Vite and Tailwind CSS 4.

This product uses the TMDB API but is not endorsed or certified by TMDB.
