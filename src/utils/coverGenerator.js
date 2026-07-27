import { PLATFORMS } from '../data/platformSpecs';

export const generateProceduralCoverDataUrl = (title, platformId, themeStyle = 'default') => {
  const canvas = document.createElement('canvas');
  canvas.width = 400;
  canvas.height = 560;
  const ctx = canvas.getContext('2d');

  const spec = PLATFORMS[platformId] || PLATFORMS.PS5;

  // Background gradient based on theme/title hash
  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;

  const bgGrad = ctx.createLinearGradient(0, 0, 400, 560);
  bgGrad.addColorStop(0, `hsl(${hue}, 65%, 22%)`);
  bgGrad.addColorStop(0.5, `hsl(${(hue + 40) % 360}, 50%, 14%)`);
  bgGrad.addColorStop(1, `hsl(${(hue + 80) % 360}, 70%, 8%)`);

  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 400, 560);

  // Background artwork pattern / geometry
  ctx.save();
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = '#FFFFFF';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    const r = (i + 1) * 35;
    ctx.arc(200, 280, r, 0, Math.PI * 2);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();
  }
  ctx.restore();

  // Central Emblem / Logo Graphic
  ctx.save();
  ctx.translate(200, 240);
  ctx.rotate((hash % 45) * Math.PI / 180);
  const size = 90;

  const glowGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, size * 1.5);
  glowGrad.addColorStop(0, `hsl(${hue}, 90%, 65%)`);
  glowGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGrad;
  ctx.fillRect(-size * 1.5, -size * 1.5, size * 3, size * 3);

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size, 0);
  ctx.lineTo(0, size);
  ctx.lineTo(-size, 0);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Title Box & Typography
  ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
  ctx.fillRect(15, 340, 370, 140);
  ctx.strokeStyle = spec.accentColor || '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 345, 360, 130);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';

  // Dynamic font scaling
  let fontSize = 28;
  if (title.length > 20) fontSize = 22;
  if (title.length > 30) fontSize = 18;

  ctx.font = `bold ${fontSize}px "Segoe UI", Roboto, sans-serif`;
  
  // Wrap text up to 3 lines
  const words = title.split(' ');
  let line = '';
  let lines = [];
  for (let n = 0; n < words.length; n++) {
    let testLine = line + words[n] + ' ';
    let metrics = ctx.measureText(testLine);
    if (metrics.width > 330 && n > 0) {
      lines.push(line);
      line = words[n] + ' ';
    } else {
      line = testLine;
    }
  }
  lines.push(line);

  let startY = 410 - (lines.length - 1) * 14;
  lines.forEach((l, idx) => {
    ctx.fillText(l.trim(), 200, startY + idx * 28);
  });

  // Top Console Header Banner
  ctx.fillStyle = spec.headerBg || '#000000';
  ctx.fillRect(0, 0, 400, 50);

  ctx.fillStyle = spec.headerTextColor || '#FFFFFF';
  ctx.font = 'bold 20px "Segoe UI", Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(spec.name.toUpperCase(), 20, 32);

  // ESRB Rating Box
  ctx.fillStyle = '#000000';
  ctx.fillRect(330, 490, 50, 55);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  ctx.strokeRect(332, 492, 46, 51);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Arial, sans-serif';
  ctx.fillText('M', 355, 528);

  return canvas.toDataURL('image/png');
};
