import { Link } from "react-router-dom";
import Message from "../components/Message";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFoundPage() {
  usePageTitle("Page not found");
  return (
    <Message
      as="h1"
      title="No screen at this address"
      action={
        <Link to="/" className="button-red">
          See what’s showing
        </Link>
      }
    >
      The link may be old, or the title may have been removed from TMDB.
    </Message>
  );
}
