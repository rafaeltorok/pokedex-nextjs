// Utils
import getPercentage from "@/utils/getPercentage";

// TypeScript types
interface PercentageDifferenceProps {
  firstValue: number;
  secondValue: number;
}

export default function PercentageDifference({
  firstValue,
  secondValue,
}: PercentageDifferenceProps) {
  return (
    <div
      aria-label="Comparison row percentage"
      className="flex items-center justify-center w-1/6 px-1 bg-[#252525]/50"
    >
      {firstValue === 0 || secondValue === 0 ? (
        <div>N/A</div>
      ) : (
        <div>{getPercentage(firstValue, secondValue)}</div>
      )}
    </div>
  );
}
