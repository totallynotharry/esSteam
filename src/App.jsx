import { useState, useCallback, useMemo, useEffect } from 'react';
import TopNav from './components/TopNav';
import Sidebar from './components/Sidebar';
import GameGrid from './components/GameGrid';
import GameDetail from './components/GameDetail';
import GamePlay from './components/GamePlay';
import Store from './components/Store';
import { initialGames } from './data/games';
import { storeGameToLibrary } from './data/storeGames';
import { loadLibrary, saveLibrary, hydrateLibrary } from './utils/storage';
import './App.css';

function App() {
  const [view, setView] = useState('library');
  const [games, setGames] = useState(() => {
    const saved = loadLibrary();
    return saved ? hydrateLibrary(saved) : initialGames;
  });
  const [selectedGameId, setSelectedGameId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [playingGame, setPlayingGame] = useState(null);

  useEffect(() => {
    saveLibrary(games);
  }, [games]);

  const libraryGameIds = useMemo(() => new Set(games.map((g) => g.id)), [games]);

  const filteredGames = useMemo(() => {
    if (!searchQuery.trim()) return games;
    const q = searchQuery.toLowerCase().trim();
    return games.filter((g) => g.name.toLowerCase().includes(q));
  }, [games, searchQuery]);

  const selectedGame = selectedGameId
    ? games.find((g) => g.id === selectedGameId)
    : null;

  const handleNotesChange = useCallback((gameId, notes) => {
    setGames((prev) =>
      prev.map((g) => (g.id === gameId ? { ...g, notes } : g))
    );
  }, []);

  const handleAddToLibrary = useCallback((storeGame) => {
    if (libraryGameIds.has(storeGame.id)) return;
    const libGame = storeGameToLibrary(storeGame);
    setGames((prev) => [...prev, libGame]);
  }, [libraryGameIds]);

  const handlePlay = useCallback((game) => {
    const now = new Date();
    const today = now.toDateString();
    const lastPlayedStr = today === new Date().toDateString() ? 'Today' : now.toLocaleDateString();
    setGames((prev) =>
      prev.map((g) => (g.id === game.id ? { ...g, lastPlayed: lastPlayedStr } : g))
    );
    setPlayingGame(game);
  }, []);

  const handleSelectGame = useCallback((id) => {
    setSelectedGameId((prev) => (prev === id ? null : id));
  }, []);

  const handleBrowseGames = useCallback(() => {
    setView('store');
  }, []);

  const handleAddGames = useCallback((files) => {
    const placeholderSvg = (w, h, label) =>
      'data:image/svg+xml,' +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect fill="%23222" width="${w}" height="${h}"/><text x="50%" y="50%" fill="%23666" text-anchor="middle" dy=".3em" font-size="14">${label}</text></svg>`
      );

    const isFolderUpload = files[0]?.webkitRelativePath?.includes('/');

    let entries;
    if (isFolderUpload) {
      const byFolder = {};
      for (const file of files) {
        const topDir = file.webkitRelativePath.split('/')[0];
        if (!byFolder[topDir]) byFolder[topDir] = [];
        byFolder[topDir].push(file);
      }
      entries = Object.entries(byFolder).map(([folderName]) => ({
        name: folderName,
        files: byFolder[folderName],
      }));
    } else {
      entries = files.map((file) => ({
        name: file.name.replace(/\.(html|htm|zip)$/i, '') || 'Untitled Game',
        files: [file],
      }));
    }

    const newGames = entries.map((entry, i) => ({
      id: `custom-${Date.now()}-${i}`,
      name: entry.name,
      steamAppId: null,
      playUrl: null,
      lastPlayed: 'Never',
      notes: '',
      heroImage: placeholderSvg(460, 215, 'Custom Game'),
      capsuleImage: placeholderSvg(600, 900, 'Custom Game'),
      logo: null,
      headerImage: placeholderSvg(460, 215, 'Custom Game'),
    }));
    setGames((prev) => [...prev, ...newGames]);
  }, []);

  if (playingGame) {
    return (
      <div className="app">
        <GamePlay game={playingGame} onBack={() => setPlayingGame(null)} />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <TopNav currentView={view} onNavigate={setView} />
      </header>
      <div className={`app-body ${view === 'store' ? 'app-body--store' : ''}`}>
        {view === 'library' && (
          <Sidebar
            games={filteredGames}
            selectedGameId={selectedGameId}
            onSelectGame={handleSelectGame}
            onAddGames={handleAddGames}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}
        <main className="app-main">
          {view === 'store' ? (
            <Store
              libraryGameIds={Array.from(libraryGameIds)}
              onAddToLibrary={handleAddToLibrary}
            />
          ) : selectedGame ? (
            <GameDetail
              game={selectedGame}
              onNotesChange={handleNotesChange}
              onPlay={handlePlay}
            />
          ) : (
            <GameGrid
              games={filteredGames}
              onSelectGame={handleSelectGame}
              onBrowseGames={handleBrowseGames}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
