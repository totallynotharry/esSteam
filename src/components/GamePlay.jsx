import { useRef, useCallback } from 'react';
import './GamePlay.css';

export default function GamePlay({ game, onBack }) {
  const frameRef = useRef(null);

  const handleFullscreen = useCallback(() => {
    const el = frameRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  }, []);

  if (!game?.playUrl) return null;

  return (
    <div className="game-play">
      <header className="game-play-header">
        <button className="game-play-back" onClick={onBack} aria-label="Back">
          <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
            <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
          </svg>
        </button>
        <button
          className="game-play-fullscreen"
          onClick={handleFullscreen}
          aria-label="Fullscreen"
          title="Fullscreen"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
            <rect x="3" y="3" width="18" height="18" rx="2" />
          </svg>
        </button>
      </header>
      <div className="game-play-frame-wrapper" ref={frameRef}>
        <iframe
          src={game.playUrl}
          title={game.name}
          className="game-play-iframe"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gamepad; gyroscope; microphone; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
