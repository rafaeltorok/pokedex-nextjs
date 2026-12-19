// Components
import Title from "./table/parts/Title";
import StatsSection from "./table/section/StatsSection";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface ComparisonTableProps {
  firstPokeData: Pokemon | undefined;
  secondPokeData: Pokemon | undefined;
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
            min-w-[300px]
            max-w-[500px]
            mx-auto
            p-1
            bg-black/50
            border-4 border-gray-700 rounded-xl
          "
        >
          {/* Wrapper to the main title containing both cards' model names */}
          <ComparisonTitle
            firstModelName={firstGpuData?.model || "N/A"}
            secondModelName={secondGpuData?.model || "N/A"}
            firstGpuClass={firstGpuClass}
            secondGpuClass={secondGpuClass}
          />

          {/* Wrapper for the Specifications section */}
          <Specifications
            firstGpuData={firstGpuData}
            secondGpuData={secondGpuData}
            firstGpuClass={firstGpuClass}
            secondGpuClass={secondGpuClass}
            editMode={editMode}
          />
        </div>
      </section>
    </main>
  );
}
