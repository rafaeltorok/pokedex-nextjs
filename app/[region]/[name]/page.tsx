import type { Metadata } from "next";

// Constants
import allPokemonTypes from "@/constants/allPokemonTypes";
import regions from "@/constants/regions";

// Components
import PokePage from "@/components/pokemonPage/PokePage";

// Utils
import capitalize from "@/utils/capitalize";

// Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{
    region: string;
    name: string
  }>;
}): Promise<Metadata> {
  const { region, name } = await params;
  
  // Extract the respective region data
  const regionData = regions[region as keyof typeof regions];

  return {
    title: `${capitalize(name)} | ${regionData.name} Pokédex`,
  };
}

// Page
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{
    region: string;
    name: string;
  }>;
  searchParams?: Promise<{
    query?: string;
    type?: string;
  }>;
}) {
  // Get the Pokémon name and Region from the URL params
  const { region, name } = await params;

  // Extract the respective region data
  const regionData = regions[region as keyof typeof regions];

  // Extract the query search term
  const searchParamsPromise = await searchParams;
  const query = searchParamsPromise?.query?.trim().toLowerCase() || "";
  const normalizedType = searchParamsPromise?.type?.trim().toLowerCase() || "";

  // Guards against invalid Pokémon types to filter the list
  const validType = allPokemonTypes.includes(normalizedType ?? "")
    ? normalizedType
    : undefined;

  return (
    <section>
      <PokePage
        pokeName={name}
        baseUrl={regionData.baseUrl}
        regionName={regionData.name.toLowerCase()}
        generationIcons={regionData.generationIcons}
        searchQuery={query}
        type={validType}
      />
    </section>
  );
}
