interface DataFieldProps {
  value: number | undefined;
  even: boolean;
  order: string;
}

export default function DataField({ value, even, order }: DataFieldProps) {
  return (
    <div
      aria-label={`Comparison data field ${order} pokémon`}
      className={`flex items-center justify-center w-1/4 px-2 ${even ? "bg-[#050505]/50" : "bg-[#171717]/50"}`}
    >
      {value || "N/A"}
    </div>
  );
}
