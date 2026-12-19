import { Combobox } from "@base-ui/react/combobox";
import { useState } from "react";

// Utils
import capitalize from "@/utils/capitalize";

// TypeScript types
import type { PokemonApiResource } from "@/types/pokemon";

interface SelectFieldProps {
  allPokemon: PokemonApiResource[];
  order: string;
  label: string;
  selectOption: string;
  setSelection: (option: string) => void;
}

export default function SelectField({
  allPokemon,
  order,
  label,
  selectOption,
  setSelection,
}: SelectFieldProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  let filteredPokemon: PokemonApiResource[] = [];

  // Displays the capitalized name for each Pokémon
  const items = Combobox.createItems(allPokemon, {
    getValue: (item) => item.name,
    getLabel: (item) => capitalize(item.name),
  });

  // Handles the search results filtering
  if (searchTerm.trim()) {
    filteredPokemon = allPokemon.filter((p: PokemonApiResource) => {
      return p.name.includes(searchTerm.toLowerCase());
    });
  }

  return (
    <Combobox.Root
      items={items}
      name={order}
      value={selectOption}
      onValueChange={(newValue) => setSelection(newValue || "")}
    >
      <label htmlFor={`${order}-search`}>
        {label}
        <Combobox.InputGroup className="flex w-full border-2 border-gray-700 rounded p-1 h-[60px] sm:h-[50px]">
          <Combobox.Input
            id={`${order}-search`}
            type="search"
            placeholder="Search Pokémon"
            className="w-full p-1"
            onChange={(e) => setSearchTerm(e.target.value.trimStart()) }
          />
        </Combobox.InputGroup>

        <Combobox.Portal className="w-full">
          <Combobox.Positioner>
            <Combobox.Popup>
              <Combobox.Empty>
                <span className="bg-black/75 pb-2 px-2">
                  No Pokémon were found
                </span>
              </Combobox.Empty>
              <Combobox.List
                className="
                  bg-black/25
                  border-1 border-gray-500
                  overflow-auto
                  max-h-[300px] min-w-[250px] max-w-[300px]
                "
              >
                {filteredPokemon.length > 10 ? (
                  <Combobox.Item
                    key={null}
                    value={null}
                    className="
                      odd:bg-black/75 even:bg-gray-800/80
                      p-2
                      hover:bg-gray-700 hover:underline
                      active:bg-gray-700 active:underline
                    "
                  >
                    <div className="flex">
                      <span>Too many results</span>
                    </div>
                  </Combobox.Item>
                ) : (
                  <>
                    {filteredPokemon.map((p: PokemonApiResource) => (
                      <Combobox.Item
                        key={p.name}
                        value={p.name}
                        className="
                          odd:bg-black/75 even:bg-gray-800/80
                          p-2
                          hover:bg-gray-700 hover:underline
                          active:bg-gray-700 active:underline
                        "
                      >
                        <div className="flex">
                          <span>{capitalize(p.name)}</span>
                        </div>
                      </Combobox.Item>
                    ))}
                  </>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </label>
    </Combobox.Root>
  );
}
