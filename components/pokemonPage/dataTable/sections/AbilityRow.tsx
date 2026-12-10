// Utils
import capitalize from "@/utils/capitalize";

// TypeScript types
interface AbilityRowProps {
  label: string;
  name: string;
  setShowMessage: (show: boolean) => void;
  setMessage: (message: string) => void;
  description: string;
}

export default function AbilityRow({
  label,
  name,
  setShowMessage,
  setMessage,
  description,
}: AbilityRowProps) {
  return (
    <div className="flex w-full" aria-label="Ability row">
      <label
        aria-label="Ability type"
        htmlFor={label}
        className={`
          w-1/2
          bg-gray-600
          p-2
          border-1 border-gray-500
          ${
            label === "Normal ability"
              ? "bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800"
              : "bg-gradient-to-r from-gray-500 via-gray-600 to-gray-700"
          }
          hover:bg-none active:bg-none hover:bg-gray-500 active:bg-gray-400
          cursor-pointer
        `}
      >
        {label}
      </label>
      <button
        id={label}
        aria-label="Ability name"
        className={`
          w-1/2
          p-2
          text-center
          border-1 border-gray-500
          ${
            label === "Normal ability"
              ? "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-600"
              : "bg-gradient-to-r from-gray-700 via-gray-600 to-gray-500"
          }
          hover:bg-none active:bg-none hover:bg-gray-500 active:bg-gray-400
          cursor-pointer
        `}
        onClick={() => {
          setMessage(description || "No description available");
          setShowMessage(true);
        }}
      >
        {capitalize(name)}
      </button>
    </div>
  );
}
