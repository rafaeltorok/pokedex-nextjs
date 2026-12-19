// Services
import { getPokemon, getPokemonList } from "@/lib/data";

// Components
import Selection from "@/components/comparisonPage/PokemonSelector";
import ComparisonTable from "@/components/comparisonPage/ComparisonTable";

// TypeScript types
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compare Pokémon Stats | Pokédex Next",
};

export default async function Page(props: {
  searchParams?: Promise<{
    first?: string;
    second?: string;
  }>;
}) {
  // Get all Pokémon from each generation
  const kantoPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon/?limit=151",
  );
  const johtoPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=151&limit=100",
  );
  const hoennPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=251&limit=135",
  );
  const sinnohPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=386&limit=107",
  );
  const unovaPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=493&limit=156",
  );
  const kalosPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=649&limit=72",
  );
  const alolaPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=721&limit=88",
  );
  const galarPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=809&limit=96",
  );
  const paldeaPokedex = await getPokemonList(
    "https://pokeapi.co/api/v2/pokemon?offset=905&limit=120",
  );

  const allPokemon = [
    ...kantoPokedex,
    ...johtoPokedex,
    ...hoennPokedex,
    ...sinnohPokedex,
    ...unovaPokedex,
    ...kalosPokedex,
    ...alolaPokedex,
    ...galarPokedex,
    ...paldeaPokedex,
  ];

  // Get the pokemon names from the URL
  const searchParams = await props.searchParams;
  const firstPokemon = allPokemon.find(
    (p) => p.name === searchParams?.first?.toLowerCase().trim(),
  );
  const secondPokemon = allPokemon.find(
    (p) => p.name === searchParams?.second?.toLowerCase().trim(),
  );

  // Fetch the data for each of the selected Pokémon
  const firstPokeData = await getPokemon(firstPokemon?.url || "");
  const secondPokeData = await getPokemon(secondPokemon?.url || "");

  return (
    <main>
      <Selection allPokemon={allPokemon} />

      <ComparisonTable
        firstPokeData={firstPokeData}
        secondPokeData={secondPokeData}
      />
    </main>
  );
}
