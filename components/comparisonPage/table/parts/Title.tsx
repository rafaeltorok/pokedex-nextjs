interface TitleProps {
  firstPokemonName: string;
  secondPokemonName: string;
}

export default function Title({
  firstPokemonName,
  secondPokemonName,
}: TitleProps) {
  return (
    <div aria-label="Comparison title" className="flex mx-auto">
      <div className="w-1/4"></div>

      <div
        className="
          w-1/4
          bg-black/25
          p-5
          text-2xl font-extrabold
          rounded-tl-xl
          text-center
          overflow-auto
          scrollbar-none
        "
      >
        {firstPokemonName}
      </div>
      <div
        className="
          w-1/4
          bg-black/25
          p-5
          text-2xl font-extrabold
          rounded-tr-xl
          text-center
          overflow-auto
          scrollbar-none
        "
      >
        {secondPokemonName}
      </div>

      <div
        className="
          w-1/4
          bg-black/25
          p-5
          text-md font-extrabold
          rounded-tr-xl
          text-center
          overflow-auto
          scrollbar-none
        "
      >
        Difference (in %)
      </div>
    </div>
  );
}
