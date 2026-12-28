import { Link, useLocation, useSearchParams } from "react-router-dom";

// TMDB refuses pages above 500, whatever total it reports.
const MAX_PAGE = 500;

function pageNumbers(current, total) {
  const near = [current - 1, current, current + 1];
  const pages = [...new Set([1, ...near, total])].filter(
    (page) => page >= 1 && page <= total
  );
  return pages.flatMap((page, index) =>
    index > 0 && page - pages[index - 1] > 1 ? [`gap-${page}`, page] : [page]
  );
}

export default function Pagination({ page, totalPages }) {
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const total = Math.min(totalPages || 1, MAX_PAGE);
  if (total <= 1) return null;

  const to = (target) => {
    const next = new URLSearchParams(params);
    if (target > 1) next.set("page", target);
    else next.delete("page");
    return { pathname, search: next.toString() };
  };

  const itemClass =
    "inline-flex min-h-11 min-w-11 items-center justify-center rounded-[4px] px-3 font-semibold";

  return (
    <nav aria-label="Pages" className="mt-12 flex flex-wrap items-center gap-1">
      {page > 1 ? (
        <Link className={`${itemClass} hover:bg-panel`} to={to(page - 1)}>
          Previous
        </Link>
      ) : null}
      {pageNumbers(page, total).map((item) =>
        typeof item === "string" ? (
          <span key={item} className="px-1 text-soft">
            …
          </span>
        ) : (
          <Link
            key={item}
            to={to(item)}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={`${itemClass} ${
              item === page ? "bg-ink text-wall" : "hover:bg-panel"
            }`}
          >
            {item}
          </Link>
        )
      )}
      {page < total ? (
        <Link className={`${itemClass} hover:bg-panel`} to={to(page + 1)}>
          Next
        </Link>
      ) : null}
    </nav>
  );
}
