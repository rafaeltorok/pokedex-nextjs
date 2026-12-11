import capitalize from "@/utils/capitalize";

// TypeScript types
import type { PokemonStats } from "@/types/pokemon";

interface StatsProps {
  stats: PokemonStats[];
}

export default function Stats({ stats }: StatsProps) {
  return (
    <div className="max-h-[500px] sm:w-1/2 sm:flex sm:flex-col sm:m-2 sm:ml-0.75 sm:mb-0.75">
      <p className="text-center text-xl text-bold p-2 lg:h-[60px] lg:pt-3 bg-gradient-to-b from-gray-500 via-gray-700 to-gray-800">
        Stats
      </p>
      {stats.map((s, index) => (
        <div
          key={s.stat.name}
          className="flex text-center lg:h-[55px]"
          aria-label="Stat row"
        >
          <p
            className={`
              w-1/2 text-left 
              border-1 border-gray-500
              p-2
              ${
                index % 2 === 0
                  ? "bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800"
                  : "bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700"
              }
            `}
            aria-label="Stat name"
          >
            {capitalize(s.stat.name)}
          </p>
          <p
            className={`
              w-1/2
              border-1 border-gray-500
              p-2
              ${
                index % 2 === 0
                  ? "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600"
                  : "bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500"
              }
            `}
            aria-label="Stat value"
          >
            {s.base_stat}
          </p>
        </div>
      ))}
      <div className="flex text-center sm:h-[50px] lg:h-[60px]" aria-label="Stat row">
        <p
          className="w-1/2 text-left border-1 border-gray-500 p-2 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-600"
          aria-label="Stat name"
        >
          Total
        </p>
        <p
          className="w-1/2 border-1 border-gray-500 p-2 bg-gradient-to-b from-gray-800 via-gray-700 to-gray-600"
          aria-label="Stat value"
        >
          {stats.reduce(calculateTotalStats, 0)}
        </p>
      </div>
    </div>
  );
}

// Helper function
// Calculate the total sum of all base stats
function calculateTotalStats(total: number, stat: { base_stat: number }) {
  return total + stat.base_stat;
}
