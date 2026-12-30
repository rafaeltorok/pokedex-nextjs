"use client";

// React
import { useEffect } from "react";
import { useSwipeable } from "react-swipeable";

// Components
import Item from "./Item";

// TypeScript types
import type { PokemonApiResource } from "@/types/pokemon";
import type { SwipeEventData } from "react-swipeable";

interface ListProps {
  paginatedData: PokemonApiResource[];
  regionName: string;
  totalPages: number;
  currentPage: number;
  isPending: boolean;
  navigate: (pageNumber: number) => void;
  searchQuery: string | undefined;
  type: string | undefined;
}

export default function List({
  paginatedData,
  regionName,
  totalPages,
  currentPage,
  isPending,
  navigate,
  searchQuery,
  type,
}: ListProps) {
  // Handles keyboard navigation
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // Left arrow key
      if (event.key === "ArrowLeft" && currentPage > 1) {
        navigate(currentPage - 1);
      }

      // Right arrow key
      if (event.key === "ArrowRight" && currentPage < totalPages) {
        navigate(currentPage + 1);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentPage, totalPages, navigate]);

  // Handles the Touch screen swipe to change the page
  const swipeHandler = useSwipeable({
    onSwiped: (eventData: SwipeEventData) => {
      // Previous page
      if (eventData.dir === "Right" && currentPage > 1) {
        navigate(currentPage - 1);
      }

      // Next page
      if (eventData.dir === "Left" && currentPage < totalPages) {
        navigate(currentPage + 1);
      }
    },
    delta: 50, // Define the min amount of pixels before a swipe is registered
  });

  return (
    <div
      {...swipeHandler}
      className={`
        mx-auto mt-2 mb-4
        max-w-[350px] sm:max-w-[750px]
        text-center
        ${isPending && "opacity-40 pointer-events-none"}
      `}
    >
      <ul className="flex flex-wrap justify-center gap-1">
        {paginatedData.map((p) => (
          <Item
            key={p.name}
            pokemon={p}
            regionName={regionName}
            id={p.id || 0}
            searchQuery={searchQuery}
            type={type}
          />
        ))}
      </ul>
    </div>
  );
}
