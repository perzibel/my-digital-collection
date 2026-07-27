export const PLATFORMS = {
  PS5: {
    id: 'PS5',
    name: 'PlayStation 5',
    short: 'PS5',
    caseType: 'PS5 White Top Blue Case',
    headerBg: '#FFFFFF',
    headerTextColor: '#000000',
    plasticColor: 'rgba(0, 114, 206, 0.85)',
    spineBg: 'linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 22px, #0050b3 22px, #002e70 100%)',
    spineTextColor: '#FFFFFF',
    headerLogo: 'PS5',
    accentColor: '#0072CE',
    badgeBg: '#0072CE',
    aspectRatio: '0.72'
  },
  PS4: {
    id: 'PS4',
    name: 'PlayStation 4',
    short: 'PS4',
    caseType: 'PS4 Blue Blu-ray Case',
    headerBg: '#006FE6',
    headerTextColor: '#FFFFFF',
    plasticColor: 'rgba(0, 105, 210, 0.85)',
    spineBg: 'linear-gradient(180deg, #006FE6 0%, #004b9c 100%)',
    spineTextColor: '#FFFFFF',
    headerLogo: 'PS4',
    accentColor: '#006FE6',
    badgeBg: '#006FE6',
    aspectRatio: '0.72'
  },
  PS3: {
    id: 'PS3',
    name: 'PlayStation 3',
    short: 'PS3',
    caseType: 'PS3 Clear Blu-ray Case',
    headerBg: '#111111',
    headerTextColor: '#E50914',
    plasticColor: 'rgba(230, 230, 235, 0.75)',
    spineBg: 'linear-gradient(180deg, #1f1f1f 0%, #3a3a3a 100%)',
    spineTextColor: '#E50914',
    headerLogo: 'PS3',
    accentColor: '#E50914',
    badgeBg: '#E50914',
    aspectRatio: '0.72'
  },
  PS2: {
    id: 'PS2',
    name: 'PlayStation 2',
    short: 'PS2',
    caseType: 'PS2 Classic Blue DVD Case',
    headerBg: '#000000',
    headerTextColor: '#FFFFFF',
    plasticColor: 'rgba(0, 50, 140, 0.9)',
    spineBg: 'linear-gradient(180deg, #001f5c 0%, #0038a8 100%)',
    spineTextColor: '#FFFFFF',
    headerLogo: 'PS2',
    accentColor: '#0038a8',
    badgeBg: '#0038a8',
    aspectRatio: '0.70'
  },
  PS1: {
    id: 'PS1',
    name: 'PlayStation 1',
    short: 'PS1',
    caseType: 'PS1 Classic Jewel Case',
    headerBg: '#111111',
    headerTextColor: '#00C9FF',
    plasticColor: 'rgba(240, 240, 245, 0.8)',
    spineBg: 'linear-gradient(180deg, #2b2b2b 0%, #151515 100%)',
    spineTextColor: '#00C9FF',
    headerLogo: 'PS1',
    accentColor: '#00C9FF',
    badgeBg: '#333333',
    aspectRatio: '0.88'
  },
  Steam: {
    id: 'Steam',
    name: 'Steam / PC',
    short: 'Steam',
    caseType: 'Matte Black Steam Box',
    headerBg: 'linear-gradient(90deg, #1b2838 0%, #2a475e 100%)',
    headerTextColor: '#66c0f4',
    plasticColor: 'rgba(23, 29, 37, 0.95)',
    spineBg: 'linear-gradient(180deg, #1b2838 0%, #101822 100%)',
    spineTextColor: '#66c0f4',
    headerLogo: 'STEAM',
    accentColor: '#66c0f4',
    badgeBg: '#1b2838',
    aspectRatio: '0.72'
  },
  Xbox: {
    id: 'Xbox',
    name: 'Xbox Series X / One',
    short: 'Xbox',
    caseType: 'Translucent Emerald Green Case',
    headerBg: '#107C41',
    headerTextColor: '#FFFFFF',
    plasticColor: 'rgba(16, 124, 65, 0.9)',
    spineBg: 'linear-gradient(180deg, #107C41 0%, #0b502a 100%)',
    spineTextColor: '#FFFFFF',
    headerLogo: 'XBOX',
    accentColor: '#107C41',
    badgeBg: '#107C41',
    aspectRatio: '0.72'
  },
  Switch: {
    id: 'Switch',
    name: 'Nintendo Switch',
    short: 'Switch',
    caseType: 'Slim Nintendo Red Case',
    headerBg: '#E60012',
    headerTextColor: '#FFFFFF',
    plasticColor: 'rgba(230, 0, 18, 0.92)',
    spineBg: 'linear-gradient(180deg, #E60012 0%, #b3000e 100%)',
    spineTextColor: '#FFFFFF',
    headerLogo: 'SWITCH',
    accentColor: '#E60012',
    badgeBg: '#E60012',
    aspectRatio: '0.65'
  },
  Retro: {
    id: 'Retro',
    name: 'Retro Collector',
    short: 'Retro',
    caseType: 'Gold / Special Edition Box',
    headerBg: '#B8860B',
    headerTextColor: '#FFFFFF',
    plasticColor: 'rgba(180, 134, 11, 0.9)',
    spineBg: 'linear-gradient(180deg, #B8860B 0%, #684b00 100%)',
    spineTextColor: '#FFD700',
    headerLogo: 'RETRO',
    accentColor: '#FFD700',
    badgeBg: '#B8860B',
    aspectRatio: '0.75'
  }
};

const BASE_THEMES = {
  darkOak: {
    id: 'darkOak',
    name: 'Luxury Dark Oak',
    woodBg: 'linear-gradient(180deg, #2c1d11 0%, #1c120a 100%)',
    shelfBorder: '#4a3321',
    shelfShadow: 'rgba(0, 0, 0, 0.7)',
    backdrop: 'radial-gradient(circle at 50% 30%, #1e2430 0%, #0b0d12 100%)',
    ambientLight: 'rgba(255, 200, 120, 0.15)',
    accent: '#d4af37'
  },
  cyberpunk: {
    id: 'cyberpunk',
    name: 'Cyberpunk Neon Glass',
    woodBg: 'linear-gradient(180deg, #0d111a 0%, #05080e 100%)',
    shelfBorder: '#00f0ff',
    shelfShadow: 'rgba(0, 240, 255, 0.25)',
    backdrop: 'radial-gradient(circle at 50% 30%, #150d2a 0%, #030208 100%)',
    ambientLight: 'rgba(255, 0, 128, 0.2)',
    accent: '#00f0ff'
  },
  mahogany: {
    id: 'mahogany',
    name: 'Retro Mahogany',
    woodBg: 'linear-gradient(180deg, #4a150e 0%, #2b0b08 100%)',
    shelfBorder: '#6d2319',
    shelfShadow: 'rgba(0, 0, 0, 0.8)',
    backdrop: 'radial-gradient(circle at 50% 30%, #2c1a16 0%, #0d0605 100%)',
    ambientLight: 'rgba(255, 180, 100, 0.18)',
    accent: '#e59866'
  },
  industrial: {
    id: 'industrial',
    name: 'Industrial Matte Steel',
    woodBg: 'linear-gradient(180deg, #2b303a 0%, #1a1d24 100%)',
    shelfBorder: '#4a5363',
    shelfShadow: 'rgba(0, 0, 0, 0.65)',
    backdrop: 'radial-gradient(circle at 50% 30%, #1c2029 0%, #090a0d 100%)',
    ambientLight: 'rgba(100, 200, 255, 0.12)',
    accent: '#64b5f6'
  },
  whiteBirch: {
    id: 'whiteBirch',
    name: 'Minimalist Birch White',
    woodBg: 'linear-gradient(180deg, #e8e6df 0%, #cfcdc5 100%)',
    shelfBorder: '#ab9f93',
    shelfShadow: 'rgba(0, 0, 0, 0.3)',
    backdrop: 'radial-gradient(circle at 50% 30%, #2b3542 0%, #121820 100%)',
    ambientLight: 'rgba(255, 255, 255, 0.25)',
    accent: '#2b3542'
  }
};

export const SHELF_THEMES = {
  ...BASE_THEMES,
  cyberpunkGlass: BASE_THEMES.cyberpunk,
  industrialSteel: BASE_THEMES.industrial,
  birchWhite: BASE_THEMES.whiteBirch
};
