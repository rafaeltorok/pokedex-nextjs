import type { Metadata } from "next";

// Components
import PokePage from "@/components/pokemonPage/PokePage";

// Utils
import capitalize from "@/utils/capitalize";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const { name } = await params;

  return {
    title: `${capitalize(name)} | Hoenn Pokédex`,
  };
}

export default async function HoennPokePage({
  params,
  searchParams,
}: {
  params: Promise<{ name: string }>;
  searchParams?: Promise<{
    query?: string;
    type?: string;
  }>;
}) {
  // Get the name from the URL
  const { name } = await params;

  // Extract the query search term
  const searchParamsPromise = await searchParams;
  const query = searchParamsPromise?.query?.trim() || "";
  const type = searchParamsPromise?.type?.trim().toLowerCase() || "";

  // Create the API url
  const baseUrl = "https://pokeapi.co/api/v2/pokemon?offset=251&limit=135";

  return (
    <section>
      <PokePage
        pokeName={name}
        baseUrl={baseUrl}
        regionName="hoenn"
        generationIcons="generation-iii"
        searchQuery={query}
        type={type}
      />
    </section>
  );
}
