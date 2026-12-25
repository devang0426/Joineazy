import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

// `items` is a list of { label, to }. The last one is the current page.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {items.map(({ label, to }, i) => (
          <li key={label} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
            {i < items.length - 1 ? (
              <Link to={to} className="font-semibold text-accent hover:underline">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="break-words">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
