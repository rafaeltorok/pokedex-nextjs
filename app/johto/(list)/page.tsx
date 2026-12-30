import type { Metadata } from "next";
import itemsPerPageOptions from "@/constants/itemsPerPageOptions";

// Components
import Page from "@/components/pokemonList/Page";

export const metadata: Metadata = {
  title: "Johto Pokédex | Pokédex App",
};

export default async function JohtoList(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
    limit?: string;
    type?:  string;
  }>;
}) {
  // Define the region API link
  const baseUrl = "https://pokeapi.co/api/v2/pokemon?offset=151&limit=100";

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
        Johto Pokédex
      </h1>

      <Page
        query={query}
        requestedPage={page}
        baseUrl={baseUrl}
        regionName="johto"
        itemsPerPage={Number(itemsPerPage)}
        type={type}
      />
    </section>
  );
}
