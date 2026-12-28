// Components
import SpritePicture from "@/components/pokemonPage/dataTable/sections/SpritePicture";

// Utils
import capitalize from "@/utils/capitalize";

// TypeScript types
import type { Pokemon } from "@/types/pokemon";

interface PokemonInfoProps {
  pokemonInfo: Pokemon | null;
}

export default function PokemonInfo({ pokemonInfo }: PokemonInfoProps) {
  const typeColor = (name: string) => `var(--type-${name})`;

  return (
    <div className="flex flex-col">
      <div className="overflow-auto h-[75px] scrollbar-none mb-2 p-1">
        <p className="text-[1.25rem]"># {pokemonInfo?.id || "0"}</p>
        <p className="text-[1.7rem] overflow-auto overflow-x-scroll scrollbar-none">
          {pokemonInfo?.name || "N/A"}
        </p>
      </div>

      <SpritePicture
        url={pokemonInfo?.sprites.other.home.front_default || ""}
      />

      <div className="flex" aria-label="Types row">
        {pokemonInfo?.types.length === 1 ? (
          <div
            aria-label="Type name"
            style={{
              backgroundImage: `linear-gradient(140deg, ${typeColor(pokemonInfo.types[0].type.name)} 50%, white 100%)`,
            }}
            className="
              w-full
              text-center text-[1rem]
              font-bold
              p-2
              border-1
              border-gray-600
              [-webkit-text-stroke:0.25px_#303030]
            "
          >
            {capitalize(pokemonInfo?.types[0].type.name)}
          </div>
        ) : (
          pokemonInfo?.types.map((t) => (
            <div
              aria-label="Type name"
              key={t.type.name}
              style={{
                backgroundImage: `linear-gradient(140deg, ${typeColor(t.type.name)} 50%, white 100%)`,
              }}
              className="
                w-1/2
                text-center text-[1rem]
                font-bold
                p-2
                border-1
                border-gray-600
                [-webkit-text-stroke:0.25px_#303030]
              "
            >
              {capitalize(t.type.name)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
