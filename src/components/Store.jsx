import { useState } from 'react';
import { storeGames, storeGameToLibrary } from '../data/storeGames';
import './Store.css';

export default function Store({ libraryGameIds, onAddToLibrary }) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [browseAll, setBrowseAll] = useState(false);
  const [selectedStoreGame, setSelectedStoreGame] = useState(null);

  const featured = storeGames[featuredIndex % storeGames.length];
  const browseItems = [...storeGames];
  const itemsPerRow = 4;
  const browsePages = Math.ceil(browseItems.length / itemsPerRow);
  const currentBrowseItems = browseAll ? browseItems : browseItems.slice(0, itemsPerRow);

  if (selectedStoreGame) {
    return (
      <StoreGameDetail
        game={selectedStoreGame}
        inLibrary={libraryGameIds.includes(selectedStoreGame.id)}
        onAddToLibrary={() => onAddToLibrary(selectedStoreGame)}
        onBack={() => setSelectedStoreGame(null)}
      />
    );
  }

  return (
    <div className="store">
      <div className="store-header-graphic">
        <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7v10h2v4h16v-4h2V7L12 2zm0 2.18l6 3.33v2.49H6V7.51l6-3.33zM8 14h8v2H8v-2z" />
        </svg>
        <span className="store-header-label">STORE</span>
      </div>
      <section className="store-section store-featured">
        <h2 className="store-section-title">FEATURED & RECOMMENDED</h2>
        <div className="featured-carousel">
          <button
            className="carousel-arrow carousel-arrow--left"
            onClick={() => setFeaturedIndex((i) => (i - 1 + storeGames.length) % storeGames.length)}
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            className="featured-card"
            onClick={() => setSelectedStoreGame(featured)}
          >
            <div className="featured-main">
              <div className="featured-image" style={{ backgroundImage: `url(${featured.capsule616 || featured.headerImage})` }} />
              <div className="featured-details">
                <h3 className="featured-title">{featured.name}</h3>
                <div className="featured-thumbnails">
                  {(featured.screenshots || [featured.capsule616, featured.headerImage]).slice(0, 4).map((src, i) => (
                    <div
                      key={i}
                      className="featured-thumb"
                      style={{ backgroundImage: src ? `url(${src})` : undefined }}
                    />
                  ))}
                </div>
                <div className="featured-tags">
                  {featured.tags?.slice(0, 3).map((tag) => (
                    <span key={tag} className="featured-tag">{tag}</span>
                  ))}
                </div>
                <div className="featured-action">
                  {libraryGameIds.includes(featured.id) ? (
                    <span className="featured-in-library">In Library</span>
                  ) : (
                    <button
                      className="featured-get-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToLibrary(featured);
                      }}
                    >
                      Add to Library
                    </button>
                  )}
                </div>
              </div>
            </div>
          </button>
          <button
            className="carousel-arrow carousel-arrow--right"
            onClick={() => setFeaturedIndex((i) => (i + 1) % storeGames.length)}
            aria-label="Next"
          >
            ›
          </button>
        </div>
        <div className="carousel-indicators">
          {storeGames.map((_, i) => (
            <span
              key={i}
              className={`indicator-dot ${i === featuredIndex ? 'indicator-dot--active' : ''}`}
              onClick={() => setFeaturedIndex(i)}
            />
          ))}
        </div>
      </section>

      <section className="store-section store-browse">
        <div className="store-section-header">
          <h2 className="store-section-title">BROWSE GAMES</h2>
          <button
            className="browse-more-btn"
            onClick={() => setBrowseAll(!browseAll)}
          >
            {browseAll ? 'SHOW LESS' : 'BROWSE MORE'}
          </button>
        </div>
        <div className="browse-grid-full">
          {currentBrowseItems.map((game) => (
            <button
              key={game.id}
              className="browse-tile"
              onClick={() => setSelectedStoreGame(game)}
            >
              <div className="browse-tile-image" style={{ backgroundImage: `url(${game.capsule616 || game.capsuleImage})` }} />
              <div className="browse-tile-info">
                <span className="browse-tile-title">{game.name}</span>
                {libraryGameIds.includes(game.id) ? (
                  <span className="browse-tile-badge browse-tile-badge--library">In Library</span>
                ) : (
                  <button
                    className="browse-tile-get"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToLibrary(game);
                    }}
                  >
                    Add to Library
                  </button>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function StoreGameDetail({ game, inLibrary, onAddToLibrary, onBack }) {
  const cd = 'https://cdn.cloudflare.steamstatic.com/steam/apps';
  const thumbnails = game.screenshots?.length
    ? game.screenshots
    : game.steamAppId
    ? [
        `${cd}/${game.steamAppId}/header.jpg`,
        `${cd}/${game.steamAppId}/capsule_616x353.jpg`,
        `${cd}/${game.steamAppId}/library_hero.jpg`,
      ]
    : [game.capsule616, game.headerImage, game.capsuleImage].filter(Boolean);

  return (
    <div className="store-detail">
      <div className="store-detail-breadcrumb">
        <button className="breadcrumb-link" onClick={onBack}>Store</button>
        <span className="breadcrumb-sep">›</span>
        <span>{game.name}</span>
      </div>
      <h1 className="store-detail-title">{game.name}</h1>
      <div className="store-detail-content">
        <div className="store-detail-media">
          <div
            className="store-detail-main-image"
            style={{ backgroundImage: `url(${thumbnails[0]})` }}
          />
          <div className="store-detail-gallery">
            <button className="gallery-arrow">‹</button>
            <div className="gallery-thumbs">
              {thumbnails.map((src, i) => (
                <div
                  key={i}
                  className="gallery-thumb"
                  style={{ backgroundImage: `url(${src})` }}
                />
              ))}
            </div>
            <button className="gallery-arrow">›</button>
          </div>
        </div>
        <div className="store-detail-info">
          <div
            className="store-detail-cover"
            style={{ backgroundImage: `url(${game.capsule616 || game.headerImage})` }}
          />
          <p className="store-detail-desc">{game.description}</p>
          <div className="store-detail-meta">
            <p><strong>Release:</strong> Free to play</p>
            <p><strong>Developer:</strong> Various</p>
          </div>
          <div className="store-detail-tags">
            <span className="tags-label">Popular tags:</span>
            {game.tags?.map((tag) => (
              <span key={tag} className="info-tag">{tag}</span>
            ))}
          </div>
          <div className="store-detail-actions">
            {inLibrary ? (
              <span className="in-library-badge">In Library</span>
            ) : (
              <button className="store-get-btn" onClick={onAddToLibrary}>
                Add to Library
              </button>
            )}
            <button className="store-back-btn" onClick={onBack}>Back to Store</button>
          </div>
        </div>
      </div>
    </div>
  );
}
