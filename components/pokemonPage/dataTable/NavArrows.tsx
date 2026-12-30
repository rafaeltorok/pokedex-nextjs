"use client";

import Link from "next/link";

// Utils
import formatPokemonLinkParams from "@/utils/formatPokemonLinkParams";

// TypeScript types
interface NavArrowsProps {
  previous: string;
  next: string;
  regionName: string;
  searchQuery: string | undefined;
  type: string | undefined;
}

export default function NavArrows({
  previous,
  next,
  regionName,
  searchQuery,
  type,
}: NavArrowsProps) {
  return (
    <div>
      {/* Previous arrow */}
      {previous && (
        <div
          className="
            absolute
            -left-9
            text-4xl
            p-1
            rounded
            bg-gray-900/50
            hover:bg-gray-700/50 active:bg-gray-600/50
            sm:top-1/2 sm:right-full -translate-y-1/2
          "
        >
          <Link
            href={formatPokemonLinkParams(
              regionName,
              searchQuery,
              type,
              previous,
            )}
          >
            ◀
          </Link>
        </div>
      )}

      {/* Next arrow */}
      {next && (
        <div
          className="
            absolute
            -right-9
            text-4xl
            p-1
            rounded
            bg-gray-900/50
            hover:bg-gray-700/50 active:bg-gray-600/50
            sm:top-1/2 sm:left-full -translate-y-1/2
          "
        >
          <Link
            href={formatPokemonLinkParams(regionName, searchQuery, type, next)}
          >
            ▶
          </Link>
        </div>
      )}
    </div>
  );
}
