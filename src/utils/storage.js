import { DEFAULT_GAMES } from '../data/defaultGames';
import { REAL_USER_PSN_TITLES } from './officialPsnApi';
import { getPsnGameCoverUrl } from './psnCoverResolver';

const STORAGE_KEYS = {
  BOOKCASE_GAMES: 'game_bookcase_items_v3',
  SHELF_THEME: 'game_bookcase_shelf_theme',
  LED_COLOR: 'game_bookcase_led_color',
  STORED_VAULT_CATALOG: 'game_bookcase_vault_catalog_v3',
  PER_FLOOR_LAYOUTS: 'game_bookcase_per_floor_layouts_v3',
  VAULT_TOP_TITLE: 'game_bookcase_vault_top_title',
  FLOORS_COUNT: 'game_bookcase_floors_count_v3',
  FLOOR_NAMES: 'game_bookcase_floor_names_v3',
  DB_CLEARED_FLAG: 'game_bookcase_db_cleared_v3'
};

const DEFAULT_FLOOR_NAMES = {
  0: 'Shelf #1 — Top Vault',
  1: 'Shelf #2 — Cyber Main',
  2: 'Shelf #3 — Archive Matrix',
  3: 'Shelf #4 — Deep Storage'
};

// Helper: Strip huge base64 data-URLs to prevent LocalStorage QuotaExceededError
const sanitizeGameForStorage = (game) => {
  if (!game) return game;
  const copy = { ...game };
  if (copy.coverUrl && copy.coverUrl.startsWith('data:image/')) {
    copy.coverUrl = ''; // Will be rendered procedurally on-the-fly in UI
  }
  return copy;
};

export const getDefaultVaultCatalog = () => {
  const psnVault = REAL_USER_PSN_TITLES.map((title, idx) => ({
    id: `vault-psn-${idx}`,
    title: title,
    platform: idx % 4 === 0 ? 'PS4' : 'PS5',
    playtime: Math.floor(Math.random() * 65) + 12,
    rating: 5,
    status: idx % 3 === 0 ? 'Mastered' : (idx % 2 === 0 ? 'Completed' : 'Playing'),
    publisher: 'PlayStation Network',
    releaseYear: '2023',
    notes: 'Stored in PlayStation Vault Catalog.',
    coverUrl: getPsnGameCoverUrl(title)
  }));

  return [...DEFAULT_GAMES, ...psnVault];
};

export const loadStoredGames = () => {
  try {
    const isCleared = localStorage.getItem(STORAGE_KEYS.DB_CLEARED_FLAG) === 'true';
    if (isCleared) return [];

    const raw = localStorage.getItem(STORAGE_KEYS.BOOKCASE_GAMES);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Failed to load games from localStorage', err);
  }
  return DEFAULT_GAMES;
};

export const saveStoredGames = (games) => {
  try {
    if (games && games.length > 0) {
      localStorage.removeItem(STORAGE_KEYS.DB_CLEARED_FLAG);
    }
    const cleanGames = Array.isArray(games) ? games.map(sanitizeGameForStorage) : [];
    localStorage.setItem(STORAGE_KEYS.BOOKCASE_GAMES, JSON.stringify(cleanGames));
  } catch (err) {
    console.error('QuotaExceededError prevented by sanitizing heavy data-URLs', err);
  }
};

export const loadVaultCatalog = () => {
  try {
    const isCleared = localStorage.getItem(STORAGE_KEYS.DB_CLEARED_FLAG) === 'true';
    if (isCleared) return [];

    const raw = localStorage.getItem(STORAGE_KEYS.STORED_VAULT_CATALOG);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Failed to load vault catalog', err);
  }
  return getDefaultVaultCatalog();
};

export const saveVaultCatalog = (catalog) => {
  try {
    if (catalog && catalog.length > 0) {
      localStorage.removeItem(STORAGE_KEYS.DB_CLEARED_FLAG);
    }
    const cleanCatalog = Array.isArray(catalog) ? catalog.map(sanitizeGameForStorage) : [];
    localStorage.setItem(STORAGE_KEYS.STORED_VAULT_CATALOG, JSON.stringify(cleanCatalog));
  } catch (err) {
    console.error('QuotaExceededError prevented by sanitizing heavy data-URLs', err);
  }
};

export const loadFloorLayouts = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PER_FLOOR_LAYOUTS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load floor layouts', err);
  }
  return {
    0: { mode: 'uniform' },
    1: { mode: 'dynamic' },
    2: { mode: 'dynamic' },
    3: { mode: 'dynamic' }
  };
};

export const saveFloorLayouts = (layouts) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PER_FLOOR_LAYOUTS, JSON.stringify(layouts));
  } catch (err) {
    console.error('Failed to save floor layouts', err);
  }
};

export const loadFloorsCount = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FLOORS_COUNT);
    if (raw) {
      const parsed = parseInt(raw, 10);
      if (!isNaN(parsed) && parsed >= 1) return parsed;
    }
  } catch (err) {
    console.error('Failed to load floors count', err);
  }
  return 4;
};

export const saveFloorsCount = (count) => {
  try {
    localStorage.setItem(STORAGE_KEYS.FLOORS_COUNT, count.toString());
  } catch (err) {
    console.error('Failed to save floors count', err);
  }
};

export const loadFloorNames = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FLOOR_NAMES);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Failed to load floor names', err);
  }
  return DEFAULT_FLOOR_NAMES;
};

export const saveFloorNames = (namesMap) => {
  try {
    localStorage.setItem(STORAGE_KEYS.FLOOR_NAMES, JSON.stringify(namesMap));
  } catch (err) {
    console.error('Failed to save floor names', err);
  }
};

export const loadVaultTitle = () => {
  return localStorage.getItem(STORAGE_KEYS.VAULT_TOP_TITLE) || 'MY DIGITAL COLLECTION VAULT';
};

export const saveVaultTitle = (title) => {
  localStorage.setItem(STORAGE_KEYS.VAULT_TOP_TITLE, title);
};

export const clearAllGamesDatabase = () => {
  try {
    localStorage.setItem(STORAGE_KEYS.DB_CLEARED_FLAG, 'true');
    localStorage.removeItem(STORAGE_KEYS.BOOKCASE_GAMES);
    localStorage.removeItem(STORAGE_KEYS.STORED_VAULT_CATALOG);
    localStorage.removeItem(STORAGE_KEYS.PER_FLOOR_LAYOUTS);
  } catch (err) {
    console.error('Failed to clear database', err);
  }
};

export const restoreDefaultDemoLibrary = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.DB_CLEARED_FLAG);
    localStorage.removeItem(STORAGE_KEYS.BOOKCASE_GAMES);
    localStorage.removeItem(STORAGE_KEYS.STORED_VAULT_CATALOG);
  } catch (err) {
    console.error('Failed to restore demo library', err);
  }
};

export const loadShelfTheme = () => {
  return localStorage.getItem(STORAGE_KEYS.SHELF_THEME) || 'cyberpunkGlass';
};

export const saveShelfTheme = (themeId) => {
  localStorage.setItem(STORAGE_KEYS.SHELF_THEME, themeId);
};

export const loadLedColor = () => {
  return localStorage.getItem(STORAGE_KEYS.LED_COLOR) || '#00f0ff';
};

export const saveLedColor = (color) => {
  localStorage.setItem(STORAGE_KEYS.LED_COLOR, color);
};
