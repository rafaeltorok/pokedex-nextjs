// Components
import Header from "./Header";
import DataField from "./DataField";
import PercentageDifference from "./PercentageDifference";

// TypeScript Types
interface ComparisonRowProps {
  header: string;
  firstStatValue: number | undefined;
  secondStatValue: number | undefined;
  even: boolean;
}

export default function ComparisonRow({
  header,
  firstStatValue,
  secondStatValue,
  even,
}: ComparisonRowProps) {
  return (
    <div
      aria-label="Comparison row"
      className="flex mx-auto text-center h-[50px]"
    >
      <Header header={header} even={even} />

      <DataField value={firstStatValue} even={even} order="first" />
      <DataField value={secondStatValue} even={even} order="second" />

      <PercentageDifference
        firstValue={firstStatValue || 0}
        secondValue={secondStatValue || 0}
        even={even}
      />
    </div>
  );
}
