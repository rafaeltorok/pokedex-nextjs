// Build the return link with the optional URL params, for the Pokémon data page navigation
export default function formatPokemonLinkParams(
  regionName: string,
  searchQuery: string | undefined,
  type: string | undefined,
  pokemon?: string,
): string {
  let url = `/${regionName}`;

  // Add the next or previous Pokémon name
  if (pokemon) {
    url += `/${pokemon}`;
  }

  if (searchQuery) {
    // Adds an ampersand if another param is already available
    url += url.includes("?") ? "&" : "?";

    // Add the search query param
    url += `query=${encodeURIComponent(searchQuery)}`;
  }

  if (type) {
    // Adds an ampersand if another param is already available
    url += url.includes("?") ? "&" : "?";

    // Add the type param
    url += `type=${encodeURIComponent(type)}`;
  }

  return url;
}
