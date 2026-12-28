import { Link } from "react-router-dom";
import Message from "../components/Message";
import TitleGrid from "../components/TitleGrid";
import { useWatchlist } from "../context/watchlist";
import { usePageTitle } from "../hooks/usePageTitle";

export default function WatchlistPage() {
  const { items } = useWatchlist();
  usePageTitle("Watchlist");

  if (items.length === 0) {
    return (
      <Message
        as="h1"
        title="Nothing saved yet"
        action={
          <Link to="/" className="button-red">
            See what’s showing
          </Link>
        }
      >
        Use the bookmark on any film or show to keep it here. The list is saved
        in this browser.
      </Message>
    );
  }

  return (
    <>
      <h1 className="board-text mb-8 text-5xl sm:text-6xl">Your watchlist</h1>
      <TitleGrid titles={items} showType />
    </>
  );
}
