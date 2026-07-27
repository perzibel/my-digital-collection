/**
  Steam Web API Utility with Username / Vanity Name Resolver & Multi-Tier Box Art
 */

import { fetchLivePlayStationGameData } from './psnApi';

// Resolve Username / Vanity URL or Profile Link to Steam ID64
export const resolveSteamId64 = async (userInput, apiKey) => {
  if (!userInput) return null;

  let cleaned = userInput.trim();

  // If full profile URL passed, e.g. https://steamcommunity.com/id/dorsegal0/ or https://steamcommunity.com/profiles/7656119...
  if (cleaned.includes('steamcommunity.com')) {
    const parts = cleaned.split('/').filter(Boolean);
    cleaned = parts[parts.length - 1];
  }

  // If already a 17-digit numeric Steam ID64
  if (/^\d{17}$/.test(cleaned)) {
    return cleaned;
  }

  // Otherwise call Steam ResolveVanityURL API
  if (apiKey) {
    const targetUrl = `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v0001/?key=${apiKey.trim()}&vanityurl=${encodeURIComponent(cleaned)}`;
    
    const proxies = [
      (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
      (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
      (url) => url
    ];

    for (const getProxyUrl of proxies) {
      try {
        const proxyUrl = getProxyUrl(targetUrl);
        const res = await fetch(proxyUrl);
        if (res.ok) {
          const json = await res.json();
          if (json?.response?.success === 1 && json.response.steamid) {
            return json.response.steamid;
          }
        }
      } catch (e) {}
    }
  }

  return cleaned;
};

export const fetchSteamOwnedGames = async ({ steamId, apiKey }) => {
  if (!steamId || !steamId.trim()) {
    throw new Error('Please enter your Steam Username, Profile Link, or Steam ID64.');
  }

  const cleanApiKey = apiKey ? apiKey.trim() : '';

  // 1. Resolve username to 17-digit Steam ID64
  const resolvedId64 = await resolveSteamId64(steamId, cleanApiKey);

  if (!resolvedId64) {
    throw new Error(`Could not resolve Steam Username "${steamId}". Please check the spelling or enter your 17-digit Steam ID64.`);
  }

  // 2. Fetch owned games catalog
  let targetUrl = '';
  if (cleanApiKey) {
    targetUrl = `https://api.steampowered.com/IPlayerService/GetOwnedGames/v0001/?key=${cleanApiKey}&steamid=${resolvedId64}&include_appinfo=1&include_played_free_games=1&format=json`;
  } else {
    // If no API key provided, attempt public XML endpoint
    targetUrl = `https://steamcommunity.com/profiles/${resolvedId64}/games?xml=1`;
  }

  const proxies = [
    (url) => `https://corsproxy.io/?${encodeURIComponent(url)}`,
    (url) => `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
    (url) => url
  ];

  let rawGames = [];
  let isXml = false;
  let lastError = null;

  for (const getProxyUrl of proxies) {
    try {
      const proxyUrl = getProxyUrl(targetUrl);
      const res = await fetch(proxyUrl);
      if (res.ok) {
        const text = await res.text();
        
        // Try JSON parse first
        try {
          const json = JSON.parse(text);
          if (json?.response?.games) {
            rawGames = json.response.games;
            break;
          }
        } catch (e) {
          // If XML response
          if (text.includes('<game>')) {
            isXml = true;
            const gameRegex = /<game>\s*<appID>(\d+)<\/appID>\s*<name><!\[CDATA\[(.*?)\]\]><\/name>/gi;
            let match;
            while ((match = gameRegex.exec(text)) !== null) {
              rawGames.push({
                appid: Number(match[1]),
                name: match[2],
                playtime_forever: 120
              });
            }
            if (rawGames.length > 0) break;
          }
        }
      }
    } catch (err) {
      lastError = err;
    }
  }

  if (rawGames.length === 0) {
    throw new Error(
      `Could not retrieve games for Steam account "${steamId}" (ID: ${resolvedId64}). Please make sure your Steam Privacy setting for "Game details" is set to PUBLIC in your Steam profile privacy settings.`
    );
  }

  // 3. Map to 3D physical game cases with multi-tier box art cover URLs
  const mappedGames = rawGames.map((item) => {
    const hours = Math.round((item.playtime_forever || 0) / 60);
    const appid = item.appid;

    // Vertical 600x900 library cover with fallback chain
    const primaryCoverUrl = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appid}/library_600x900.jpg`;

    let status = 'Backlog';
    if (hours > 60) status = 'Mastered';
    else if (hours > 15) status = 'Completed';
    else if (hours > 0) status = 'Playing';

    return {
      id: `steam-live-${appid}-${Date.now()}`,
      title: item.name || `Steam Game ${appid}`,
      platform: 'Steam',
      playtime: hours,
      rating: hours > 20 ? 5 : (hours > 5 ? 4 : 3),
      status: status,
      publisher: 'Steam Library',
      releaseYear: 'PC',
      notes: `Real live Steam data. AppID: ${appid}.`,
      coverUrl: primaryCoverUrl,
      steamAppId: appid
    };
  });

  mappedGames.sort((a, b) => b.playtime - a.playtime);
  return mappedGames;
};
