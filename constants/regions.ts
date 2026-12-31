import type { Region } from "@/types/regions";

const regions: Region = {
  kanto: {
    name: "Kanto",
    baseUrl: "https://pokeapi.co/api/v2/pokemon/?limit=151",
    generationIcons: "generation-iii",
  },
  johto: {
    name: "Johto",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=151&limit=100",
    generationIcons: "generation-iii",
  },
  hoenn: {
    name: "Hoenn",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=251&limit=135",
    generationIcons: "generation-iii",
  },
  sinnoh: {
    name: "Sinnoh",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=386&limit=107",
    generationIcons: "generation-iv",
  },
  unova: {
    name: "Unova",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=493&limit=156",
    generationIcons: "generation-vi",
  },
  kalos: {
    name: "Kalos",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=649&limit=72",
    generationIcons: "generation-vii",
  },
  alola: {
    name: "Alola",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=721&limit=88",
    generationIcons: "generation-vii",
  },
  galar: {
    name: "Galar",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=809&limit=96",
    generationIcons: "generation-viii",
  },
  paldea: {
    name: "Paldea",
    baseUrl: "https://pokeapi.co/api/v2/pokemon?offset=905&limit=120",
    generationIcons: "generation-ix",
  },
};

export default regions;
