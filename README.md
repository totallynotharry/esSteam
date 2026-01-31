# esSteam

A web-based recreation of Steam's library UI. Browse your games, add custom HTML5 games, and write notes—all with a Material You theme.

## Features

- **Library UI**: Steam-style layout with top nav (← → STORE LIBRARY), sidebar game list, and main content area
- **Game covers grid**: Shown when no game is selected (no "What's New" section)
- **Game detail view**: Hero background, logo/title, green PLAY button, Last played, and notes textarea
- **Add Game**: File and folder upload for HTML5 games (.html, .zip)
- **Material You theme**: Dark theme with green accents
- **Steam assets**: Uses Steam CDN for Balatro and Baldi's Basics; [SteamGridDB](https://www.steamgriddb.com/) can be integrated for custom assets

## Run

```bash
npm install
npm run dev
```

Open http://localhost:5173/

## Built With

- [Vite](https://vitejs.dev/) + [React](https://react.dev/)
- Steam CDN for game artwork
- Material You design tokens

## Roadmap

- [ ] Store page
- [ ] HTML5 game launch functionality
- [ ] SteamGridDB API integration for custom game assets
- [ ] Persist games and notes (localStorage or backend)
