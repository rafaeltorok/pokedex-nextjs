// Components
import Header from "./Header";
import DataField from "./DataField";
import PercentageDifference from "./PercentageDifference";

// TypeScript Types
interface ComparisonRowProps {
  header: string;
  firstStatValue: number | undefined;
  secondStatValue:  number | undefined;
}

export default function ComparisonRow({
  header,
  firstStatValue,
  secondStatValue,
}: ComparisonRowProps) {
  return (
    <div
      aria-label="Comparison row"
      className="flex mx-auto text-center align-center"
    >
      <Header header={header} />

      <DataField value={firstStatValue} />
      <DataField value={secondStatValue} />

      <PercentageDifference
        firstValue={firstStatValue || 0}
        secondValue={secondStatValue || 0}
      />
    </div>
  );
}
