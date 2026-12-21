import PokemonInfo from "./PokemonInfo";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface InfoSectionProps {
  firstPokemonData: Pokemon | null;
  secondPokemonData: Pokemon | null;
}

export default function InfoSection({
  firstPokemonData,
  secondPokemonData,
}: InfoSectionProps) {
  return (
    <div aria-label="Comparison title" className="flex mx-auto gap-1">
      <div
        className="
          w-1/2
          bg-black/25
          text-2xl font-extrabold
          rounded-tl-xl
          text-center
          overflow-auto
          scrollbar-none
          pt-5
        "
      >
        <PokemonInfo pokemonInfo={firstPokemonData} />
      </div>

      <div
        className="
          w-1/2
          bg-black/25
          text-2xl font-extrabold
          rounded-tr-xl
          text-center
          overflow-auto
          scrollbar-none
          pt-5
        "
      >
        <PokemonInfo pokemonInfo={secondPokemonData} />
      </div>
    </div>
  );
}
