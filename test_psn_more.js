const psnId = 'dorsegal0';

async function testMoreSources() {
  const sources = [
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(`https://psntrophies.com/user/${psnId}`)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(`https://www.truetrophies.com/gamer/${psnId}`)}`,
    `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(`https://exophase.com/psn/user/${psnId}/`)}`
  ];

  for (const url of sources) {
    try {
      console.log('\n--- Testing ---:', url);
      const res = await fetch(url);
      console.log('Status:', res.status);
      if (res.ok) {
        const text = await res.text();
        console.log('Length:', text.length);

        // Extract game titles from TrueTrophies or PSNTrophies or Exophase
        const titles = [];
        const matches = text.match(/<a [^>]*href="[^"]*(?:\/game\/|\/game-title\/|\/trophies\/)[^"]*"[^>]*>([^<]+)<\/a>/gi);
        if (matches) {
          matches.forEach(m => {
            const clean = m.replace(/<[^>]+>/g, '').trim();
            if (clean && clean.length > 2 && !titles.includes(clean)) {
              titles.push(clean);
            }
          });
        }
        console.log('Extracted titles:', titles.slice(0, 15));
      }
    } catch(e) {
      console.log('Error:', e.message);
    }
  }
}

testMoreSources();
