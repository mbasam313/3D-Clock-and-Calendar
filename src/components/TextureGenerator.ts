import * as THREE from 'three';

// Helper to generate textures using canvas API
export function createCardTexture(num: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  const dpr = 2; // high res
  const width = 256 * dpr;
  const height = 400 * dpr;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, width, height);

  const margin = 20 * dpr;
  const cardWidth = width - margin * 2;
  const cardRadius = 32 * dpr;
  
  const redTop = margin + 30 * dpr; 
  const cardSpaceHeight = height - margin * 2 - 30 * dpr; 

  // --- RED BACK CARD ---
  // A gradient from orange to red
  const redGrad = ctx.createLinearGradient(0, redTop, width, redTop);
  redGrad.addColorStop(0, '#ff8c1c');     // Orange
  redGrad.addColorStop(1, '#ff2a55');     // Red/Pink
  ctx.fillStyle = redGrad;
  drawRoundedRect(ctx, margin, redTop, cardWidth, cardSpaceHeight, cardRadius);
  ctx.fill();

  // --- WHITE FRONT CARD ---
  // The white card sits below the red top, and covers the rest of the height
  const whiteCardY = redTop + 55 * dpr; 
  const whiteCardHeight = height - margin - whiteCardY;

  // Add shadow for front card
  ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
  ctx.shadowBlur = 15 * dpr;
  ctx.shadowOffsetY = -5 * dpr;

  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, margin, whiteCardY, cardWidth, whiteCardHeight, cardRadius);
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';
  ctx.shadowOffsetY = 0;

  // --- RED BLUSH EFFECT INSIDE WHITE CARD ---
  ctx.save();
  drawRoundedRect(ctx, margin, whiteCardY, cardWidth, whiteCardHeight, cardRadius);
  ctx.clip();
  
  // A soft gradient fading down
  const blushGrad = ctx.createLinearGradient(0, whiteCardY, 0, whiteCardY + 120 * dpr);
  blushGrad.addColorStop(0, 'rgba(255, 42, 85, 0.5)'); // Same pink/red, but transparent
  blushGrad.addColorStop(1, 'rgba(255, 42, 85, 0)');
  ctx.fillStyle = blushGrad;
  ctx.fillRect(margin, whiteCardY, cardWidth, 120 * dpr);
  ctx.restore();

  // --- RINGS (Two white pills at top) ---
  const ringWidth = 24 * dpr;
  const ringHeight = 70 * dpr;
  const ringRadius = 12 * dpr;
  const leftRingX = margin + cardWidth * 0.25 - ringWidth / 2;
  const rightRingX = margin + cardWidth * 0.75 - ringWidth / 2;
  const ringY = margin; // extending above the redTop

  // Ring shadow
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 8 * dpr;
  ctx.shadowOffsetY = 4 * dpr;

  ctx.fillStyle = '#ffffff';
  drawRoundedRect(ctx, leftRingX, ringY, ringWidth, ringHeight, ringRadius);
  ctx.fill();
  drawRoundedRect(ctx, rightRingX, ringY, ringWidth, ringHeight, ringRadius);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.shadowOffsetY = 0;
  ctx.shadowBlur = 0;

  // --- DIGIT ---
  // Positioned in the center of the white card
  ctx.fillStyle = '#111111';
  // Adjust font size based on character count
  const fontSize = num.length > 1 ? 110 * dpr : 150 * dpr;
  ctx.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  
  const textX = width / 2;
  const textY = whiteCardY + whiteCardHeight * 0.55; 

  ctx.fillText(num, textX, textY);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
