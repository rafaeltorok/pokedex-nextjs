// Components
import ComparisonRow from "../parts/ComparisonRow";

// Utils
import calculateTotalStats from "@/utils/calculateTotalStats";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface StatsSectionProps {
  firstPokeData: Pokemon | null;
  secondPokeData: Pokemon | null;
}

export default function StatsSection({
  firstPokeData,
  secondPokeData,
}: StatsSectionProps) {
  return (
    <div>
      <div className="flex items-center text-center bg-[#161616]/50 font-bold text-xl p-2 w-full h-[70px] sm:h-[50px]">
        <p className="w-4/5">Stats</p>
        <div className="w-1/5 text-sm">
          <p>Difference</p>
          <p>(in %)</p>
        </div>
      </div>

      <ComparisonRow
        header="HP"
        firstStatValue={firstPokeData?.stats[0].base_stat}
        secondStatValue={secondPokeData?.stats[0].base_stat}
        even={false}
      />
      <ComparisonRow
        header="Attack"
        firstStatValue={firstPokeData?.stats[1].base_stat}
        secondStatValue={secondPokeData?.stats[1].base_stat}
        even={true}
      />
      <ComparisonRow
        header="Defense"
        firstStatValue={firstPokeData?.stats[2].base_stat}
        secondStatValue={secondPokeData?.stats[2].base_stat}
        even={false}
      />
      <ComparisonRow
        header="Sp. Attack"
        firstStatValue={firstPokeData?.stats[3].base_stat}
        secondStatValue={secondPokeData?.stats[3].base_stat}
        even={true}
      />
      <ComparisonRow
        header="Sp. Defense"
        firstStatValue={firstPokeData?.stats[4].base_stat}
        secondStatValue={secondPokeData?.stats[4].base_stat}
        even={false}
      />
      <ComparisonRow
        header="Speed"
        firstStatValue={firstPokeData?.stats[5].base_stat}
        secondStatValue={secondPokeData?.stats[5].base_stat}
        even={true}
      />
      <ComparisonRow
        header="Total"
        firstStatValue={firstPokeData?.stats.reduce(calculateTotalStats, 0)}
        secondStatValue={secondPokeData?.stats.reduce(calculateTotalStats, 0)}
        even={false}
      />
    </div>
  );
}
