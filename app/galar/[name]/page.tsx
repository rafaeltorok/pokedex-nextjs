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
    title: `${capitalize(name)} | Galar Pokédex`,
  };
}

export default async function GalarPokePage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  // Get the name from the URL
  const { name } = await params;

  // Create the API url
  const baseUrl = "https://pokeapi.co/api/v2/pokemon?offset=809&limit=96";

  return (
    <section>
      <PokePage
        pokeName={name}
        baseUrl={baseUrl}
        regionName="galar"
        generationIcons="generation-viii"
      />
    </section>
  );
}
