"use client";

import { useSearchParams, usePathname, useRouter } from "next/navigation";

// Constants
import allPokemonTypes from "@/constants/allPokemonTypes";

// Utils
import capitalize from "@/utils/capitalize";

export default function TypeSelector() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // Get the current type option from the URL, if available
  const type = searchParams.get("type");
  const normalizedType = type?.trim().toLowerCase() || "";

  // Guards against invalid Pokémon types to filter the list
  const validType = allPokemonTypes.includes(normalizedType)
    ? normalizedType
    : "none";

  function handleTypeSelection(type: string): void {
    const params = new URLSearchParams(searchParams);

    // Reset the current page to 1
    params.set("page", "1");

    // Add the type option into the URL params
    if (type === "none") {
      // Remove the type URL param when the user selects none
      params.delete("type");
    } else {
      params.set("type", type);
    }

    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="mt-1 mb-4">
      <label htmlFor="type-filter">Filter by type:</label>
      <select
        className="bg-black color-white border border-gray-700 rounded px-1 ml-2"
        name="type-filter"
        id="type-filter"
        value={validType}
        onChange={(e) =>
          handleTypeSelection(e.target.value.trim().toLowerCase())
        }
      >
        <option value="none">- select -</option>
        {allPokemonTypes.map((value) => (
          <option key={value} value={value}>
            {capitalize(value)}
          </option>
        ))}
      </select>
    </div>
  );
}
