import type { Metadata } from "next";
import itemsPerPageOptions from "@/constants/itemsPerPageOptions";

// Components
import Page from "@/components/pokemonList/Page";

export const metadata: Metadata = {
  title: "Paldea Pokédex | Pokédex App",
};

export default async function PaldeaList(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    type?: string;
  }>;
}) {
  // Define the region API link
  const baseUrl = "https://pokeapi.co/api/v2/pokemon?offset=905&limit=120";

  // Extract the query search term
  const searchParams = await props.searchParams;
  const query = searchParams?.query;
  const page = Number(searchParams?.page) || 1;
  const type = searchParams?.type;
  let itemsPerPage = String(searchParams?.limit);

  // Guards against invalid limits set directly on the URL
  if (!itemsPerPageOptions.includes(itemsPerPage)) {
    itemsPerPage = "8";
  }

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
        Paldea Pokédex
      </h1>

      <Page
        query={query}
        requestedPage={page}
        baseUrl={baseUrl}
        regionName="paldea"
        itemsPerPage={Number(itemsPerPage)}
        type={type}
      />
    </section>
  );
}
