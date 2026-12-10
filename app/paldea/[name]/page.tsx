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
    title: `${capitalize(name)} | Paldea Pokédex`,
  };
}

export default async function PaldeaPokePage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  // Get the name from the URL
  const { name } = await params;

  // Create the API url
  const baseUrl = "https://pokeapi.co/api/v2/pokemon?offset=905&limit=120";

  return (
    <section>
      <PokePage
        pokeName={name}
        baseUrl={baseUrl}
        regionName="paldea"
        generationIcons="generation-ix"
      />
    </section>
  );
}
