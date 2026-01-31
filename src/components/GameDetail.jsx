import { useState } from 'react';
import './GameDetail.css';

export default function GameDetail({ game, onNotesChange, onPlay }) {
  const [notes, setNotes] = useState(game?.notes ?? '');
  const [logoError, setLogoError] = useState(false);

  const handleNotesChange = (e) => {
    const value = e.target.value;
    setNotes(value);
    onNotesChange?.(game?.id, value);
  };

  if (!game) return null;

  return (
    <div className="game-detail">
      <div className="game-detail-hero" style={{ backgroundImage: `url(${game.heroImage})` }}>
        <div className="game-detail-hero-overlay" />
        <div className="game-detail-hero-content">
          {!logoError && game.logo ? (
            <img
              src={game.logo}
              alt=""
              className="game-detail-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <h1 className="game-detail-title-fallback">{game.name}</h1>
          )}
        </div>
      </div>

      <div className="game-detail-actions">
        <div className="game-detail-play-row">
          <button
            className="game-detail-play-btn"
            onClick={() => game?.playUrl && onPlay?.(game)}
            disabled={!game?.playUrl}
            title={game?.playUrl ? 'Play game' : 'Not playable in browser'}
          >
            PLAY
          </button>
          <span className="game-detail-last-played">Last played: {game.lastPlayed}</span>
        </div>
      </div>

      <div className="game-detail-notes">
        <label className="notes-label">ACTIVITY</label>
        <textarea
          className="notes-textarea"
          placeholder="Write notes about this game."
          value={notes}
          onChange={handleNotesChange}
          rows={4}
        />
      </div>
    </div>
  );
}
