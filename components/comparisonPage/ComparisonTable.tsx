// Components
import InfoSection from "./table/section/InfoSection";
import StatsSection from "./table/section/StatsSection";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface ComparisonTableProps {
  firstPokeData: Pokemon | null;
  secondPokeData: Pokemon | null;
}

export default function ComparisonTable({
  firstPokeData,
  secondPokeData,
}: ComparisonTableProps) {
  return (
    <main>
      <section>
        <div
          aria-label="Comparison table"
          className="
            flex flex-col
            overflow-auto
            min-w-[300px] max-w-[100vw] sm:max-w-[550px]
            mx-auto
            p-1
            bg-black/50
            border-4 border-gray-700 rounded-xl
            mb-10
          "
        >
          {/* Wrapper to the main table section containing the Pokémon ID, name, sprite picture and types */}
          <InfoSection
            firstPokemonData={firstPokeData}
            secondPokemonData={secondPokeData}
          />

          {/* Wrapper for the Stats section */}
          <StatsSection
            firstPokeData={firstPokeData}
            secondPokeData={secondPokeData}
          />
        </div>
      </section>
    </main>
  );
}
