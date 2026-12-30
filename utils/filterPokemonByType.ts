import allPokemonTypes from "@/constants/allPokemonTypes";
import { getPokemonByType } from "@/lib/data";
import type { TypeListEntry, PokemonApiResource } from "@/types/pokemon";

// Filter the list based on a specific Pokémon type
export default async function filterPokemonByType(
  type: string | undefined,
  pokemonList: PokemonApiResource[],
): Promise<PokemonApiResource[]> {
  // Guards against invalid Pokémon type names
  if (type && allPokemonTypes.includes(type?.trim().toLowerCase())) {
    const response = await getPokemonByType(type.trim().toLowerCase());
    const pokemonByType: TypeListEntry[] | undefined = response?.pokemon;

    if (pokemonByType) {
      const formattedPokemonTypeList = pokemonByType.map((p: TypeListEntry) =>
        p.pokemon.name.toLowerCase(),
      );

      return pokemonList.filter((p: PokemonApiResource) => {
        return formattedPokemonTypeList.includes(p.name.toLowerCase());
      });
    }
  }

  return pokemonList;
}
