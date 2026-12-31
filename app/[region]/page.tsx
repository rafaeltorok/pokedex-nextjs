import type { Metadata } from "next";
import { notFound } from "next/navigation";

// Constants
import itemsPerPageOptions from "@/constants/itemsPerPageOptions";
import allPokemonTypes from "@/constants/allPokemonTypes";
import regions from "@/constants/regions";

// Components
import Page from "@/components/pokemonList/Page";

// Metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{
    region: string;
  }>;
}): Promise<Metadata> {
  const { region } = await params;
  
  // Extract the respective region data
  const regionData = regions[region as keyof typeof regions];

  return {
    title: `${regionData.name} Pokédex | Pokédex App`,
  };
}

// Page
export default async function Region({
  params,
  searchParams,
}: {
  params: Promise<{
    region: string;
    name: string;
  }>;
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    type?: string;
  }>;
}) {
  // Get the Region name from the URL params
  const { region } = await params;

  // Extract the respective region data
  const regionData = regions[region as keyof typeof regions];

  // Guards against invalid region names
  if (!regionData) notFound();

  // Extract the query search term
  const searchParamsPromise = await searchParams;
  const query = searchParamsPromise?.query?.trim().toLowerCase();
  const page = Number(searchParamsPromise?.page) || 1;
  const normalizedType = searchParamsPromise?.type?.trim().toLowerCase();
  let itemsPerPage = String(searchParamsPromise?.limit);

  // Guards against invalid Pokémon per page values
  if (!itemsPerPageOptions.includes(itemsPerPage)) {
    itemsPerPage = "8";
  }

  // Guards against invalid Pokémon types to filter the list
  const validType = allPokemonTypes.includes(normalizedType ?? "")
    ? normalizedType
    : undefined;

  return (
    <section>
      <h1
        className="
          mx-auto mt-8 mb-2
          text-4xl text-center
          font-bold
          [text-shadow:1px_1px_0_#000]
        "
      >
        {regionData.name} Pokédex
      </h1>

      <Page
        query={query}
        requestedPage={page}
        baseUrl={regionData.baseUrl}
        regionName={regionData.name.toLowerCase()}
        itemsPerPage={Number(itemsPerPage)}
        type={validType}
      />
    </section>
  );
}
