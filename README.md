# Pokédex Next

## Table of Contents
- [About](#about)
- [Usage](#usage)
- [Tests](#tests)


## About

- A Pokédex style web app that presents a list containing all of the Pokémon from **Generations I to IX** (Kanto, Johto, Hoenn, Sinnoh, Unova, Kalos, Alola, Galar and Paldea).

- Users can select each Pokémon to obtain more info about their **base stats**, **types**, **abilities** and **evolutions**.

- Compare two Pokémon stats values on the **Compare** page.

- Filter the Pokédex list by name or by a Pokémon type.

### Screenshots

#### Desktop web UI

<div style="display: flex; gap: 0.5rem;">
  <img src="./resources/screenshots/pokedex-list-view.png" alt="Pokédex list view" height=325 />
  <img src="./resources/screenshots/pokemon-info-view.png" alt="Pokémon info card view" height=325 />
  <img src="./resources/screenshots/pokemon-stats-comparison.png" alt="Pokémon stats comparison" height=325 />
</div>

#### Mobile web UI

<div style="display: flex; gap: 0.75rem;">
  <img src="./resources/screenshots/mobile-pokedex-list-view.png" alt="Pokédex list view on mobile" height=400 />
  <img src="./resources/screenshots/mobile-pokemon-info-view-1.png" alt="Pokémon info card view on mobile" height=400 />
  <img src="./resources/screenshots/mobile-pokemon-info-view-2.png" alt="Pokémon info card view on mobile" height=400 />
  <img src="./resources/screenshots/mobile-pokemon-info-view-3.png" alt="Pokémon info card view on mobile" height=400 />
</div>

## Usage

Install dependencies
```bash
cd ./pokedex-next && npm install
```

### Production mode

Build the app
```bash
npm run build
```

Start the app
```bash
npm run start
```

### Development mode

Start the Next dev server (supports hot-reloading)
```bash
npm run dev
```


## Tests

### E2E

Install dependencies
```bash
npm install
```

Run the tests in CLI
```bash
npm run e2e
```

Run the tests in UI mode
```bash
npm run e2e:ui
```
