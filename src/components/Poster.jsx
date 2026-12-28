import { useState } from "react";
import { imageUrl } from "../api/tmdb";

/** A poster, or the title in board letters when there is no picture. */
export default function Poster({ title, size = "w342", className = "", eager }) {
  const [failed, setFailed] = useState(null);
  const src = imageUrl(title.poster_path, size);

  if (!src || failed === src) {
    return (
      <div
        className={`flex aspect-2/3 items-center justify-center bg-board p-4 text-letter ${className}`}
      >
        <span className="board-text text-center text-3xl text-balance">
          {title.name}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={342}
      height={513}
      loading={eager ? "eager" : "lazy"}
      onError={() => setFailed(src)}
      className={`aspect-2/3 w-full bg-rule object-cover ${className}`}
    />
  );
}
