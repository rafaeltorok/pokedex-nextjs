// Services
import { getPokemonList, getPokemon } from "@/lib/data";

// Components
import SearchBar from "@/components/SearchBar";
import ListContainer from "./ListContainer";
import TypeSelector from "./TypeSelector";

// Utils
import filterPokemonByType from "@/utils/filterPokemonByType";

// TypeScript types
import type { PokemonApiResource } from "@/types/pokemon";

interface PageProps {
  query: string | undefined;
  requestedPage: number;
  baseUrl: string;
  regionName: string;
  itemsPerPage: number;
  type: string | undefined;
}

export default async function Page({
  query,
  requestedPage,
  baseUrl,
  regionName,
  itemsPerPage,
  type,
}: PageProps) {
  let pokemonList: PokemonApiResource[] = await getPokemonList(baseUrl);

  // Filter the list by Pokémon name
  if (query) {
    pokemonList = pokemonList.filter((p) => {
      return p.name.includes(query.trim().toLowerCase());
    });
  }

  // Filter the list based on a specific Pokémon type
  if (type) {
    pokemonList = await filterPokemonByType(type, pokemonList);
  }

  // Define the total amount of pages to be displayed
  const totalPages = Math.ceil(pokemonList.length / itemsPerPage);

  // Get the current page number
  const currentPage =
    Number.isInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= totalPages
      ? requestedPage
      : 1;

  // Define the offset
  const offset = (currentPage - 1) * itemsPerPage;
  const endIndex = offset + itemsPerPage;

  // Divide the amount of data based on the pagination number
  const paginatedData = pokemonList.slice(offset, endIndex);

  // Map each id to the page's respective items
  const paginatedDataWithIds = await Promise.all(
    paginatedData.map(async (d) => {
      const itemData = await getPokemon(d.url);

      return {
        ...d,
        id: itemData?.id || 0,
      };
    }),
  );

  return (
    <div className="mx-auto text-center">
      <SearchBar />

      {/* Filters the list based on a specific Pokémon type */}
      <TypeSelector />

      {paginatedDataWithIds.length > 0 ? (
        <ListContainer
          paginatedData={paginatedDataWithIds}
          regionName={regionName}
          totalPages={totalPages}
          currentPage={currentPage}
          searchQuery={query}
          totalPokemon={pokemonList.length}
          type={type}
        />
      ) : (
        <h2 className="my-5">No pokémon found</h2>
      )}
    </div>
  );
}
