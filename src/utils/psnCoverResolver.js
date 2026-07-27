import { generateProceduralCoverDataUrl } from './coverGenerator';

/**
 * High-Res 600x900 Vertical Box Art Dictionary for PlayStation & PC Games
 */
export const PSN_COVER_ART_DATABASE = {
  // EA SPORTS FC Series (FC 26, FC 25, FC 24)
  "ea sports fc 26": "https://media.rawg.io/media/games/266/2669320_fc26.jpg",
  "ea sports fc™ 26": "https://media.rawg.io/media/games/266/2669320_fc26.jpg",
  "fc 26": "https://media.rawg.io/media/games/266/2669320_fc26.jpg",
  "ea fc 26": "https://media.rawg.io/media/games/266/2669320_fc26.jpg",
  "fc26": "https://media.rawg.io/media/games/266/2669320_fc26.jpg",

  "ea sports fc 25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",
  "ea sports fc™ 25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",
  "fc 25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",
  "ea fc 25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",
  "fc25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",

  "ea sports fc 24": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg",
  "ea sports fc™ 24": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg",
  "fc 24": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg",
  "ea fc 24": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2195250/library_600x900.jpg",

  // PlayStation Heavy Hitters
  "rise of the ronin": "https://media.rawg.io/media/games/0d3/0d3b6f254b1f4864190c2a29c7d42cfd.jpg",
  "final fantasy xvi": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1831540/library_600x900.jpg",
  "marvel's spider-man 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2651280/library_600x900.jpg",
  "spider-man 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2651280/library_600x900.jpg",
  "ghost of tsushima": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/library_600x900.jpg",
  "skyrim": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/489830/library_600x900.jpg",
  "lies of p": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1627720/library_600x900.jpg",
  "dragon's dogma 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2054970/library_600x900.jpg",
  "god of war ragnarök": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900.jpg",
  "god of war ragnarok": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2322010/library_600x900.jpg",
  "cyberpunk 2077": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/library_600x900.jpg",
  "diablo iv": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2344520/library_600x900.jpg",
  "horizon zero dawn": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2567870/library_600x900.jpg",
  "star wars jedi: survivor": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1774580/library_600x900.jpg",
  "hogwarts legacy": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/library_600x900.jpg",
  "the witcher 3": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg",
  "the witcher 3: wild hunt": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/library_600x900.jpg",
  "assassin's creed mirage": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2033780/library_600x900.jpg",
  "dragon ball: sparking! zero": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1790600/library_600x900.jpg",
  "the elder scrolls online": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/306130/library_600x900.jpg",
  "marvel's spider-man remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/library_600x900.jpg",
  "immortals fenyx rising": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2222130/library_600x900.jpg",
  "granblue fantasy: relink": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/881020/library_600x900.jpg",
  "wo long: fallen dynasty": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448440/library_600x900.jpg",
  "v rising": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1604030/library_600x900.jpg",
  "mafia: definitive edition": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030830/library_600x900.jpg",
  "warframe": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/library_600x900.jpg",
  "honkai: star rail": "https://media.rawg.io/media/games/62c/62c5b54a151a051515760773d274f885.jpg",
  "high on life": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1583230/library_600x900.jpg",
  "wwe 2k25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/library_600x900.jpg",
  "battlefield 1": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1238840/library_600x900.jpg",
  "forspoken": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1680880/library_600x900.jpg",
  "sniper elite 5": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1029690/library_600x900.jpg",
  "banishers: ghosts of new eden": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1493640/library_600x900.jpg",
  "new world: aeternum": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1063730/library_600x900.jpg",
  "sifu": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2138710/library_600x900.jpg",
  "skull and bones": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2821770/library_600x900.jpg",
  "nba 2k25": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2878980/library_600x900.jpg",
  "destiny 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/library_600x900.jpg",
  "fortnite": "https://media.rawg.io/media/games/d82/d8236db928c536034d699e7458bce457.jpg",
  "far cry 6": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2369390/library_600x900.jpg",
  "conan exiles": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/440900/library_600x900.jpg",
  "suicide squad: kill the justice league": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/315210/library_600x900.jpg",
  "like a dragon gaiden": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2375550/library_600x900.jpg",
  "need for speed hot pursuit remastered": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1328660/library_600x900.jpg",
  "sackboy: a big adventure": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/library_600x900.jpg",
  "throne and liberty": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2429660/library_600x900.jpg",
  "crisis core final fantasy vii reunion": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1608070/library_600x900.jpg",
  "remnant 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1282100/library_600x900.jpg",
  "monster hunter rise": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1446780/library_600x900.jpg",
  "bloodborne": "https://media.rawg.io/media/games/214/214b29a13c364c77b674e359a997a659.jpg",
  "demon's souls": "https://media.rawg.io/media/games/6a3/6a3a411516eec28d39e3ec015a995642.jpg",
  "silent hill 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/library_600x900.jpg",
  "elden ring": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/library_600x900.jpg",
  "stellar blade": "https://media.rawg.io/media/games/63f/63f1737be26a2f7c00e1ec0ffbfaed38.jpg",
  "black myth: wukong": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/library_600x900.jpg",
  "astro bot": "https://media.rawg.io/media/games/11f/11f592652b313ef02b1154564c76b92f.jpg",
  "the last of us part i": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888930/library_600x900.jpg",
  "the last of us part ii": "https://media.rawg.io/media/games/909/909970d421d011fbcf6e51147576a8d6.jpg",
  "the last of us part ii remastered": "https://media.rawg.io/media/games/909/909970d421d011fbcf6e51147576a8d6.jpg",
  "ratchet & clank: rift apart": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1895860/library_600x900.jpg",
  "returnal": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1649240/library_600x900.jpg",
  "death stranding": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1850570/library_600x900.jpg",
  "persona 5 royal": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/library_600x900.jpg",
  "final fantasy vii rebirth": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2308810/library_600x900.jpg",
  "final fantasy vii remake": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1462040/library_600x900.jpg",
  "tekken 8": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/library_600x900.jpg",
  "street fighter 6": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1364780/library_600x900.jpg",
  "helldivers 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/library_600x900.jpg",
  "resident evil 4": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/library_600x900.jpg",
  "resident evil village": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/library_600x900.jpg",
  "dead space": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1698200/library_600x900.jpg",
  "alan wake ii": "https://media.rawg.io/media/games/63f/63f1737be26a2f7c00e1ec0ffbfaed38.jpg",
  "baldur's gate 3": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/library_600x900.jpg",
  "armored core vi": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888160/library_600x900.jpg",
  "grand theft auto v": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg",
  "gta v": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg",
  "red dead redemption 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg",
  "it takes two": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/library_600x900.jpg",
  "dead island 2": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/934700/library_600x900.jpg",
  "atomic heart": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/668580/library_600x900.jpg",
  "stray": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1332010/library_600x900.jpg",
  "gran turismo 7": "https://media.rawg.io/media/games/25b/25b3064d50937a0df452140a7cf61081.jpg"
};

// Helper: Normalize title by removing special symbols ™, ®, ©
const normalizeTitle = (str) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/[™®©]/g, '')
    .replace(/[:\-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
};

export const getPsnGameCoverUrl = (gameTitle, rawImageUrl, platform = 'PS5') => {
  if (!gameTitle) {
    return rawImageUrl || generateProceduralCoverDataUrl('PlayStation Game', platform);
  }

  const rawLower = gameTitle.toLowerCase().trim();
  const normalized = normalizeTitle(gameTitle);

  // 1. Exact match
  if (PSN_COVER_ART_DATABASE[rawLower]) {
    return PSN_COVER_ART_DATABASE[rawLower];
  }
  if (PSN_COVER_ART_DATABASE[normalized]) {
    return PSN_COVER_ART_DATABASE[normalized];
  }

  // 2. Strict partial match (only key phrases >= 4 chars)
  for (const [key, url] of Object.entries(PSN_COVER_ART_DATABASE)) {
    const normKey = normalizeTitle(key);
    if (normKey.length >= 4 && (normalized.includes(normKey) || normKey.includes(normalized))) {
      return url;
    }
  }

  // 3. Valid external URL
  if (rawImageUrl && !rawImageUrl.includes('placeholder') && rawImageUrl.startsWith('http')) {
    return rawImageUrl;
  }

  // 4. Procedurally generated crisp 600x900 cover art
  return generateProceduralCoverDataUrl(gameTitle, platform);
};
