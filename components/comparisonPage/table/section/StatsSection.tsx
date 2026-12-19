// Components
import ComparisonRow from "../parts/ComparisonRow";

// Utils
import calculateTotalStats from "@/utils/calculateTotalStats";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface StatsSectionProps {
  firstPokeData: Pokemon | undefined;
  secondPokeData: Pokemon | undefined;
}

export default function StatsSection({
  firstPokeData,
  secondPokeData,
}: StatsSectionProps) {
  return (
    <div>
      <div className="flex items-center justify-center bg-[#161616]/50 font-bold text-xl p-2 w-full h-[70px] sm:h-[50px]">
        Stats
      </div>

      <ComparisonRow
        header="HP"
        firstStatValue={firstPokeData?.stats[0].base_stat}
        secondStatValue={secondPokeData?.stats[0].base_stat}
      />
      <ComparisonRow
        header="Attack"
        firstStatValue={firstPokeData?.stats[1].base_stat}
        secondStatValue={secondPokeData?.stats[1].base_stat}
      />
      <ComparisonRow
        header="Defense"
        firstStatValue={firstPokeData?.stats[2].base_stat}
        secondStatValue={secondPokeData?.stats[2].base_stat}
      />
      <ComparisonRow
        header="Special Attack"
        firstStatValue={firstPokeData?.stats[3].base_stat}
        secondStatValue={secondPokeData?.stats[3].base_stat}
      />
      <ComparisonRow
        header="Special Defense"
        firstStatValue={firstPokeData?.stats[4].base_stat}
        secondStatValue={secondPokeData?.stats[4].base_stat}
      />
      <ComparisonRow
        header="Speed"
        firstStatValue={firstPokeData?.stats[5].base_stat}
        secondStatValue={secondPokeData?.stats[5].base_stat}
      />
      <ComparisonRow
        header="Total"
        firstStatValue={firstPokeData?.stats.reduce(calculateTotalStats, 0)}
        secondStatValue={secondPokeData?.stats.reduce(calculateTotalStats, 0)}
      />
    </div>
  );
}
