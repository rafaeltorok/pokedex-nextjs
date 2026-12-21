export default function ComparisonLoading() {
  return (
    <div className="animate-pulse mx-auto w-[100vw] sm:w-[550px]">
      {/* Loading message on the top of the page */}
      <div
        className="
          text-center text-2xl font-bold
          text-gray-200 dark:text-gray-500/75
          my-3
        "
      >
        Loading comparison page...
      </div>

      {/* Wrapper for the comparison selection form */}
      <div
        className="
          w-full sm:w-[400px]
          mt-2 mb-10 mx-auto
        "
      >
        {/* Comparison selection */}
        <div
          className="
            flex flex-col gap-2
            bg-black/75
            rounded-xl
            mx-auto
            p-5
          "
        >
          {/* Wrapper for the Pokémon selection fields */}
          <div className="mb-2 mt-9 flex flex-col gap-9">
            {/* First Pokémon selection */}
            {renderSelectionField()}

            {/* Second Pokémon selection */}
            {renderSelectionField()}
          </div>

          {/* Selection buttons */}
          <div
            className="
              h-[100px]
              rounded-xl
              bg-gray-700 dark:bg-gray-900/75
            "
          />
        </div>
      </div>

      {/* Wrapper for the comparison table */}
      <div
        className="
          flex flex-col
          w-full max-w-[550px]
          mx-auto
          rounded-xl
          bg-black/75
          p-2
        "
      >
        {/* Comparison Pokémon info section */}
        <div
          className="
            flex flex-col
            bg-gray-700 dark:bg-gray-900/50
            rounded-t-xl
          "
        >
          {/* Pokémon IDs and names row */}
          <div className="h-[100px] bg-black/50 w-full mx-auto" />

          {/* Sprite pictures row */}
          <div className="h-[200px] sm:h-[265px] bg-gray-700 dark:bg-gray-900/50 w-full mx-auto" />

          {/* Pokémon types row */}
          <div className="h-[50px] bg-black/50 w-full mx-auto" />
        </div>

        {/* Stats section */}
        <div className="flex flex-col">
          <div className="bg-gray-600 dark:bg-gray-800/75 w-full h-[45px]" />

          <div className="h-[350px] bg-gray-700 dark:bg-gray-900/75 w-full" />
        </div>
      </div>
    </div>
  );
}

function renderSelectionField() {
  return (
    <div className="flex bg-gray-600 dark:bg-gray-900/75 rounded h-[65px] sm:h-[50px]" />
  );
}
