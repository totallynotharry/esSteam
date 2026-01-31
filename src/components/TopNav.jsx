import './TopNav.css';

export default function TopNav({ currentView, onNavigate }) {
  return (
    <nav className="top-nav">
      <div className="nav-arrows">
        <button className="nav-btn" aria-label="Back" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
          </svg>
        </button>
        <button className="nav-btn" aria-label="Forward" disabled>
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" />
          </svg>
        </button>
      </div>
      <div className="nav-tabs">
        <button
          className={`nav-tab ${currentView === 'store' ? 'nav-tab--active' : ''}`}
          onClick={() => onNavigate?.('store')}
        >
          <svg className="nav-tab-icon" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          </svg>
          STORE
        </button>
        <button
          className={`nav-tab ${currentView === 'library' ? 'nav-tab--active' : ''}`}
          onClick={() => onNavigate?.('library')}
        >
          <svg className="nav-tab-icon" viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z" />
          </svg>
          LIBRARY
        </button>
      </div>
    </nav>
  );
}
