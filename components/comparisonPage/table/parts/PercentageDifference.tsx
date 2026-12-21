// Utils
import getPercentage from "@/utils/getPercentage";

// TypeScript types
interface PercentageDifferenceProps {
  firstValue: number;
  secondValue: number;
  even: boolean;
}

export default function PercentageDifference({
  firstValue,
  secondValue,
  even,
}: PercentageDifferenceProps) {
  return (
    <div
      aria-label="Comparison row percentage"
      className={`flex items-center justify-center w-1/4 px-1 ${even ? "bg-[#252525]/50" : "bg-[#353535]/50"}`}
    >
      {firstValue === 0 || secondValue === 0 ? (
        <div>N/A</div>
      ) : (
        <div>{getPercentage(firstValue, secondValue)}</div>
      )}
    </div>
  );
}
