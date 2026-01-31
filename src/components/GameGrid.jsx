import './GameGrid.css';

export default function GameGrid({ games, onSelectGame, onBrowseGames }) {
  if (!games?.length) {
    return (
      <div className="game-grid-empty">
        <div className="game-grid-empty-graphic">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="20" width="160" height="160" rx="12" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.3" />
            <rect x="50" y="50" width="100" height="100" rx="8" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.2" />
            <path d="M100 70v60M70 100h60" stroke="currentColor" strokeWidth="2" opacity="0.4" />
          </svg>
        </div>
        <p className="game-grid-empty-title">Browse Games</p>
        <p className="game-grid-empty-desc">Your library is empty. Discover games in the store.</p>
        <button className="game-grid-empty-btn" onClick={onBrowseGames}>
          Browse Games
        </button>
      </div>
    );
  }

  return (
    <div className="game-grid-with-header">
      <div className="game-grid-header-graphic">
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z" />
        </svg>
        <span className="game-grid-header-label">LIBRARY</span>
      </div>
      <div className="game-grid">
      {games.map((game) => (
        <button
          key={game.id}
          className="game-cover-card"
          onClick={() => onSelectGame(game.id)}
        >
          <img
            src={game.capsuleImage}
            alt={game.name}
            className="game-cover-image"
            loading="lazy"
            onError={(e) => {
              e.target.src = game.headerImage || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450"><rect fill="%23333" width="300" height="450"/><text x="50%" y="50%" fill="%23999" text-anchor="middle" dy=".3em" font-size="14">No image</text></svg>';
            }}
          />
          <span className="game-cover-title">{game.name}</span>
        </button>
      ))}
      </div>
    </div>
  );
}
