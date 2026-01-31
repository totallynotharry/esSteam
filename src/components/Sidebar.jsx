import { useRef } from 'react';
import './Sidebar.css';

export default function Sidebar({ games, selectedGameId, onSelectGame, onAddGames, searchQuery, onSearchChange }) {
  const fileInputRef = useRef(null);
  const folderInputRef = useRef(null);

  const handleAddClick = () => {
    fileInputRef.current?.click();
  };

  const handleFolderClick = () => {
    folderInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const files = e.target.files;
    if (files?.length > 0) {
      onAddGames?.(Array.from(files));
    }
    e.target.value = '';
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-title">Games and Software</span>
      </div>
      <div className="sidebar-search">
        <svg className="search-icon" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
          <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
        </svg>
        <input
          type="text"
          placeholder="Search by name"
          className="search-input"
          value={searchQuery ?? ''}
          onChange={(e) => onSearchChange?.(e.target.value)}
        />
      </div>
      <nav className="game-list">
        {(games ?? []).map((game) => (
          <button
            key={game.id}
            className={`game-list-item ${selectedGameId === game.id ? 'game-list-item--selected' : ''}`}
            onClick={() => onSelectGame(game.id)}
          >
            <span className="game-list-item-name">{game.name}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="add-game-area">
          <button className="add-game-btn" onClick={handleAddClick} title="Upload HTML5 game files (.html, .zip)">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z" />
            </svg>
            <span>Add Game</span>
          </button>
          <button className="add-game-btn add-game-btn--secondary" onClick={handleFolderClick} title="Upload folder with HTML5 game">
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M10 4H4c-1.11 0-2 .89-2 2v12c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2h-8l-2-2z" />
            </svg>
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".html,.htm,.zip,application/zip"
          className="add-game-input"
          onChange={handleFileChange}
          aria-hidden
        />
        <input
          ref={folderInputRef}
          type="file"
          multiple
          webkitdirectory=""
          directory=""
          className="add-game-input"
          onChange={handleFileChange}
          aria-hidden
        />
      </div>
    </aside>
  );
}
