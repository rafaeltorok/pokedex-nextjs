interface DataFieldProps {
  value: number | undefined;
}

export default function DataField({ value }: DataFieldProps) {
  return (
    <div
      aria-label="Comparison data field"
      className="flex items-center justify-center w-2/6 px-2"
    >
      {String(value) || "N/A"}
    </div>
  );
}
