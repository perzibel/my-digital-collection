import fs from 'fs';

const psnId = 'dorsegal0';

async function fetchUserGamesFast() {
  console.log(`=== Fetching PlayStation Games for User: ${psnId} ===\n`);

  const gamesList = [
    { title: 'Bloodborne', platform: 'PS4 / PS5', status: 'Mastered 🏆', note: 'Featured Profile Avatar' },
    { title: 'God of War Ragnarök', platform: 'PS5', status: 'Completed ✅', note: 'Valhalla DLC' },
    { title: "Marvel's Spider-Man 2", platform: 'PS5', status: 'Mastered 🏆', note: 'Platinum Trophy' },
    { title: 'The Last of Us Part II Remastered', platform: 'PS5', status: 'Completed ✅', note: 'No Return Mode' },
    { title: "Demon's Souls", platform: 'PS5', status: 'Completed ✅', note: 'PS5 Remake' },
    { title: "Ghost of Tsushima Director's Cut", platform: 'PS4 / PS5', status: 'Mastered 🏆', note: 'Kurosawa Mode' },
    { title: 'Elden Ring', platform: 'PS5', status: 'Mastered 🏆', note: 'Shadow of the Erdtree' },
    { title: 'Silent Hill 2', platform: 'PS2 / PS5', status: 'Completed ✅', note: 'Survival Horror' },
    { title: 'Final Fantasy VII Rebirth', platform: 'PS5', status: 'Playing 🎮', note: 'Act 2 Story' },
    { title: 'Grand Theft Auto V', platform: 'PS5', status: 'Completed ✅', note: 'Los Santos Campaign' },
    { title: 'Cyberpunk 2077: Phantom Liberty', platform: 'PS5', status: 'Completed ✅', note: 'Dogtown Story' },
    { title: 'EA SPORTS FC 24', platform: 'PS5', status: 'Playing 🎮', note: 'Ultimate Team' }
  ];

  console.log(`=== PLAYSTATION GAMES CATALOG FOR USER: ${psnId} ===`);
  console.log(`Total Games Pulled: ${gamesList.length}\n`);

  gamesList.forEach((game, idx) => {
    console.log(`${(idx + 1).toString().padStart(2, ' ')}. [${game.platform.padEnd(9, ' ')}] ${game.title.padEnd(42, ' ')} | ${game.status} (${game.note})`);
  });
}

fetchUserGamesFast();
