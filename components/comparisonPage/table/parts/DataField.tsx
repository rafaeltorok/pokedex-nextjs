interface DataFieldProps {
  value: number | undefined;
}

export default function DataField({ value }: DataFieldProps) {
  return (
    <div aria-label="Comparison data field" className="w-1/4 p-2">
      {String(value) || "N/A"}
    </div>
  );
}
