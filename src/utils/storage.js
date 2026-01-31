const LIBRARY_KEY = 'essteam-library';

export function loadLibrary() {
  try {
    const raw = localStorage.getItem(LIBRARY_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export function saveLibrary(games) {
  try {
    const toSave = games.map((g) => {
      const base = {
        id: g.id,
        name: g.name,
        steamAppId: g.steamAppId ?? null,
        playUrl: g.playUrl ?? null,
        lastPlayed: g.lastPlayed ?? 'Never',
        notes: g.notes ?? '',
      };
      if (g.steamAppId) {
        return base;
      }
      return { ...base, heroImage: g.heroImage, capsuleImage: g.capsuleImage, logo: g.logo, headerImage: g.headerImage };
    });
    localStorage.setItem(LIBRARY_KEY, JSON.stringify(toSave));
  } catch {}
}

export function hydrateLibrary(saved) {
  const STEAM_CDN = 'https://cdn.cloudflare.steamstatic.com/steam/apps';
  return saved.map((g) => {
    if (g.steamAppId) {
      return {
        ...g,
        heroImage: `${STEAM_CDN}/${g.steamAppId}/library_hero.jpg`,
        capsuleImage: `${STEAM_CDN}/${g.steamAppId}/library_600x900_2x.jpg`,
        logo: `${STEAM_CDN}/${g.steamAppId}/logo.png`,
        headerImage: `${STEAM_CDN}/${g.steamAppId}/header.jpg`,
      };
    }
    return g;
  });
}
