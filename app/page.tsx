export default function Home() {
  return (
    <div
      className="
        flex flex-1 flex-col
        w-full max-w-3xl
        items-center
        justify-center
        py-16
        px-10
        sm:items-start
      "
    >
      <h1 className="mx-auto text-4xl font-bold [text-shadow:1px_1px_0_#000]">
        Pokédex Next
      </h1>

      <section className="mx-auto my-10">
        <p className="text-center">Built with Next.js and Tailwind CSS.</p>

        <div className="mt-5">
          Features:
          <ul className="list-disc">
            <li>
              The complete Pokédex from Generations I to VII (Kanto to Alola)
            </li>
            <li>Filter the Pokémon by name or a specific type</li>
            <li>Click on each type to get info about its damage relations</li>
            <li>Click on each ability for a short description</li>
            <li>Compare the Stats between two Pokémon</li>
          </ul>
        </div>

        <div className="mt-5">
          Pokémon info:
          <ul className="list-disc">
            <li>Base stats</li>
            <li>Types</li>
            <li>Normal and Hidden abilities</li>
            <li>Evolution chain</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
