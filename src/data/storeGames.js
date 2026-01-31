// Store games - free to add to library
const STEAM_CDN = 'https://cdn.cloudflare.steamstatic.com/steam/apps';
const SGDB_CDN = 'https://cdn2.steamgriddb.com';

function steamGame(id, name, steamAppId, description, tags, playUrl = null) {
  return {
    id,
    name,
    steamAppId,
    description,
    tags,
    playUrl,
    get headerImage() {
      return `${STEAM_CDN}/${steamAppId}/header.jpg`;
    },
    get capsuleImage() {
      return `${STEAM_CDN}/${steamAppId}/library_600x900_2x.jpg`;
    },
    get capsule616() {
      return `${STEAM_CDN}/${steamAppId}/capsule_616x353.jpg`;
    },
    get logo() {
      return `${STEAM_CDN}/${steamAppId}/logo.png`;
    },
    get heroImage() {
      return `${STEAM_CDN}/${steamAppId}/library_hero.jpg`;
    },
    get screenshots() {
      return [
        `${STEAM_CDN}/${steamAppId}/header.jpg`,
        `${STEAM_CDN}/${steamAppId}/capsule_616x353.jpg`,
        `${STEAM_CDN}/${steamAppId}/library_hero.jpg`,
      ];
    },
  };
}

function createMinecraft() {
  const hero = `${SGDB_CDN}/hero/ecd812da02543c0269cfc2c56ab3c3c0.jpg`;
  const logo = `${SGDB_CDN}/logo/90915208c601cc8c86ad01250ee90c12.png`;
  return {
    id: 'minecraft',
    name: 'Minecraft',
    steamAppId: null,
    description:
      'Create, explore and survive in a blocky, procedurally-generated world. Mine blocks, craft tools, build structures, and fight mobs in this sandbox adventure.',
    tags: ['Sandbox', 'Building', 'Survival', 'Crafting', 'Adventure'],
    playUrl: 'https://mcraft.fun/',
    headerImage: hero,
    capsuleImage: hero,
    capsule616: hero,
    logo,
    heroImage: hero,
    screenshots: [hero, logo],
  };
}

export const storeGames = [
  steamGame(
    '10-minutes-till-dawn',
    "10 Minutes Till Dawn",
    1888430,
    "Survive the night in 10 Minutes Till Dawn, a roguelike survival shooter. Choose your character, pick up upgrades, and fend off hordes of monsters until dawn.",
    ['Roguelike', 'Survival', 'Shooter', 'Pixel Graphics'],
    'https://10minutestilldawnonline.github.io/a7/10-minutes-till-dawn'
  ),
  steamGame(
    'undertale',
    'Undertale',
    391540,
    "UNDERTALE! The RPG game where you don't have to destroy anyone. Navigate bullet hell, solve puzzles, and choose your path in this unique RPG.",
    ['RPG', 'Indie', 'Story Rich', 'Pixel Graphics'],
    'https://solararcade.github.io/cdn/undertale'
  ),
  steamGame(
    'cookie-clicker',
    'Cookie Clicker',
    1454400,
    "A game where you click a cookie. Bake cookies, buy upgrades, and expand your cookie empire in this classic idle clicker game.",
    ['Idle', 'Casual', 'Clicker', 'Simulation'],
    'https://orteil.dashnet.org/cookieclicker/'
  ),
  createMinecraft(),
  steamGame(
    'balatro',
    'Balatro',
    2379780,
    "A roguelike deckbuilder where you play illegal poker hands. Build synergies and overcome the ante.",
    ['Roguelike', 'Deck Builder', 'Poker', 'Card Game'],
    null
  ),
  steamGame(
    'baldis-basics',
    "Baldi's Basics Education & Learning Classic Remastered",
    1712830,
    "A surreal horror comedy puzzle game. Collect notebooks and escape the school.",
    ['Horror', 'Indie', 'Comedy', 'Puzzle'],
    'https://solararcade.github.io/cdn/baldisbasics'
  ),
  steamGame(
    'fnaf1',
    "Five Nights at Freddy's",
    319510,
    "Welcome to your new summer job at Freddy Fazbear's Pizza. You must survive five nights as a security guard while animatronics come to life at night.",
    ['Horror', 'Indie', 'Survival', 'Puzzle'],
    'https://solararcade.github.io/cdn/fnaf1'
  ),
  steamGame(
    'thats-not-my-neighbor',
    "That's Not My Neighbor",
    3431040,
    "A doorman simulator where you must verify residents in your building. Spot imposters and keep everyone safe.",
    ['Horror', 'Indie', 'Puzzle', 'Simulation'],
    'https://solararcade.github.io/cdn/thatsnotmyneighbor'
  ),
];

export function storeGameToLibrary(game) {
  const STEAM_CDN = 'https://cdn.cloudflare.steamstatic.com/steam/apps';
  const SGDB_CDN = 'https://cdn2.steamgriddb.com';
  const placeholder = (w, h, label) =>
    'data:image/svg+xml,' +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect fill="%23222" width="${w}" height="${h}"/><text x="50%" y="50%" fill="%23666" text-anchor="middle" dy=".3em" font-size="14">${label}</text></svg>`
    );

  if (game.steamAppId) {
    return {
      id: game.id,
      name: game.name,
      steamAppId: game.steamAppId,
      playUrl: game.playUrl,
      lastPlayed: 'Never',
      notes: '',
      get heroImage() {
        return `${STEAM_CDN}/${this.steamAppId}/library_hero.jpg`;
      },
      get capsuleImage() {
        return `${STEAM_CDN}/${this.steamAppId}/library_600x900_2x.jpg`;
      },
      get logo() {
        return `${STEAM_CDN}/${this.steamAppId}/logo.png`;
      },
      get headerImage() {
        return `${STEAM_CDN}/${this.steamAppId}/header.jpg`;
      },
    };
  }

  return {
    id: game.id,
    name: game.name,
    steamAppId: null,
    playUrl: game.playUrl,
    lastPlayed: 'Never',
    notes: '',
    heroImage: game.heroImage,
    capsuleImage: game.capsuleImage,
    logo: game.logo,
    headerImage: game.headerImage,
  };
}
