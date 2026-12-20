import { useState, useEffect, useRef, useCallback, useId } from 'react';

const CHANNELS = [
  { id: 'CH 01', name: 'Vice Sunset', type: 'vice' },
  { id: 'CH 02', name: 'Think · Build · Evolve', type: 'journey' },
  { id: 'CH 03', name: 'Forest Falls', type: 'video' },
  { id: 'CH 04', name: 'No Signal', type: 'static' },
];

const PICTURE_PRESETS = [
  {
    id: 'NORMAL',
    label: 'Normal',
    filter: 'contrast(1.03) saturate(1.06) brightness(1)',
    glowOpacity: 0.72,
  },
  {
    id: 'CONTRAST',
    label: 'High Contrast Retro',
    filter: 'contrast(1.34) saturate(1.22) brightness(0.95)',
    glowOpacity: 0.84,
  },
  {
    id: 'VIVID',
    label: 'Bright Vivid',
    filter: 'contrast(1.12) saturate(1.36) brightness(1.18)',
    glowOpacity: 0.96,
  },
];

// Procedural 60fps retro CRT channel renderer (CH 01 Vice Sunset, CH 02 Think·Build·Evolve, CH 04 Static)
function CRTScreenCanvas({ channelType, isOn, isStaticFlash, isVisible, ariaLabel }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 320;
    const H = 240;
    canvas.width = W;
    canvas.height = H;

    let rafId = 0;
    const startTime = performance.now();

    const drawStatic = (t, showNoSignal) => {
      const img = ctx.createImageData(W, H);
      const data = img.data;
      let seed = Math.floor(t * 60) * 2654435761;
      for (let i = 0; i < data.length; i += 4) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const v = (seed >>> 24) & 0xff;
        const shade = Math.floor(v * 0.72);
        data[i] = shade;
        data[i + 1] = Math.min(255, shade + 6);
        data[i + 2] = shade;
        data[i + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);

      const barY = ((t * 90) % (H + 40)) - 20;
      const grad = ctx.createLinearGradient(0, barY - 12, 0, barY + 12);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.16)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, barY - 12, W, 24);

      if (showNoSignal) {
        ctx.fillStyle = 'rgba(10, 14, 12, 0.82)';
        ctx.fillRect(W / 2 - 74, H / 2 - 22, 148, 44);
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(W / 2 - 74, H / 2 - 22, 148, 44);

        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 14px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NO SIGNAL', W / 2, H / 2 - 4);
        ctx.font = '10px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(134, 239, 172, 0.85)';
        ctx.fillText('VIDEO INPUT 04', W / 2, H / 2 + 12);
      }
    };

    const drawPalmTree = (x, baseY, scale, sway) => {
      ctx.save();
      ctx.translate(x, baseY);
      ctx.strokeStyle = '#1b141a';
      ctx.lineWidth = Math.max(1.5, 4.2 * scale);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(3 * scale + sway * 1.5, -28 * scale, 5 * scale + sway * 3, -58 * scale);
      ctx.stroke();

      const topX = 5 * scale + sway * 3;
      const topY = -58 * scale;
      ctx.fillStyle = '#161116';
      const angles = [-2.6, -2.0, -1.4, -0.8, -0.2, 0.4, 1.0];
      for (const a of angles) {
        ctx.save();
        ctx.translate(topX, topY);
        ctx.rotate(a + sway * 0.04);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(15 * scale, -7 * scale, 26 * scale, 4 * scale);
        ctx.quadraticCurveTo(12 * scale, -1 * scale, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    };

    const drawViceSunset = (t) => {
      const horizonY = 122;

      // 1. Pastel Vice City sunset sky (lavender-blue -> warm rose -> peach/apricot)
      const sky = ctx.createLinearGradient(0, 0, 0, horizonY);
      sky.addColorStop(0, '#78779e');
      sky.addColorStop(0.32, '#c88da2');
      sky.addColorStop(0.68, '#f0a67c');
      sky.addColorStop(1, '#fbd08e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, horizonY + 4);

      // Soft warm sun glow on right horizon over the ocean
      const sunGlow = ctx.createRadialGradient(W * 0.68, horizonY - 12, 8, W * 0.68, horizonY - 12, 110);
      sunGlow.addColorStop(0, 'rgba(255, 244, 194, 0.85)');
      sunGlow.addColorStop(0.4, 'rgba(251, 168, 112, 0.42)');
      sunGlow.addColorStop(1, 'rgba(240, 166, 124, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, W, horizonY + 6);

      // Drifting pastel sunset clouds
      const cloudShift = Math.sin(t * 0.3) * 8;
      ctx.fillStyle = 'rgba(232, 154, 146, 0.55)';
      ctx.beginPath();
      ctx.ellipse(152 + cloudShift, 52, 42, 9, -0.05, 0, Math.PI * 2);
      ctx.ellipse(246 - cloudShift, 68, 46, 8, 0.04, 0, Math.PI * 2);
      ctx.ellipse(196 + cloudShift * 0.4, 34, 34, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // 2. Right side: Ocean horizon & seawall promenade
      const oceanGrad = ctx.createLinearGradient(0, horizonY, 0, horizonY + 26);
      oceanGrad.addColorStop(0, '#997c8a');
      oceanGrad.addColorStop(1, '#585c75');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(W * 0.54, horizonY, W * 0.46, 26);

      // Shimmering sunset ripples on the ocean
      ctx.fillStyle = 'rgba(253, 214, 154, 0.45)';
      for (let i = 0; i < 6; i++) {
        const rx = W * 0.62 + Math.sin(t * 1.8 + i) * 6;
        ctx.fillRect(rx, horizonY + 3 + i * 3, 28 - i * 3, 1.2);
      }

      // Distant city silhouettes near vanishing point
      ctx.fillStyle = '#4e425e';
      ctx.fillRect(142, horizonY - 22, 10, 22);
      ctx.fillRect(154, horizonY - 16, 8, 16);

      // 3. Wet Ocean Drive Boulevard in 1-point perspective
      const vpX = 160;
      const vpY = horizonY;

      // Wet reflective asphalt road
      const roadGrad = ctx.createLinearGradient(0, vpY, 0, H);
      roadGrad.addColorStop(0, '#5a5060');
      roadGrad.addColorStop(0.35, '#3b3842');
      roadGrad.addColorStop(1, '#26252b');
      ctx.fillStyle = roadGrad;
      ctx.beginPath();
      ctx.moveTo(vpX - 18, vpY);
      ctx.lineTo(vpX + 18, vpY);
      ctx.lineTo(W + 30, H);
      ctx.lineTo(-40, H);
      ctx.closePath();
      ctx.fill();

      // Sunset sky reflection down middle of wet asphalt
      const wetSkyRef = ctx.createLinearGradient(0, vpY, 0, H);
      wetSkyRef.addColorStop(0, 'rgba(251, 208, 142, 0.36)');
      wetSkyRef.addColorStop(0.5, 'rgba(200, 141, 162, 0.16)');
      wetSkyRef.addColorStop(1, 'rgba(38, 37, 43, 0)');
      ctx.fillStyle = wetSkyRef;
      ctx.beginPath();
      ctx.moveTo(vpX - 8, vpY);
      ctx.lineTo(vpX + 12, vpY);
      ctx.lineTo(W * 0.72, H);
      ctx.lineTo(W * 0.36, H);
      ctx.closePath();
      ctx.fill();

      // Cyan & pink neon reflections on left wet asphalt
      const cyanRef = ctx.createLinearGradient(0, vpY + 20, 0, H);
      cyanRef.addColorStop(0, 'rgba(34, 211, 238, 0.28)');
      cyanRef.addColorStop(1, 'rgba(34, 211, 238, 0.04)');
      ctx.fillStyle = cyanRef;
      ctx.beginPath();
      ctx.moveTo(vpX - 16, vpY + 10);
      ctx.lineTo(vpX - 4, vpY + 10);
      ctx.lineTo(86, H);
      ctx.lineTo(12, H);
      ctx.closePath();
      ctx.fill();

      const pinkRef = ctx.createLinearGradient(0, vpY + 20, 0, H);
      pinkRef.addColorStop(0, 'rgba(232, 121, 249, 0.26)');
      pinkRef.addColorStop(1, 'rgba(232, 121, 249, 0.03)');
      ctx.fillStyle = pinkRef;
      ctx.beginPath();
      ctx.moveTo(vpX - 12, vpY + 10);
      ctx.lineTo(vpX - 2, vpY + 10);
      ctx.lineTo(118, H);
      ctx.lineTo(54, H);
      ctx.closePath();
      ctx.fill();

      // Left double-yellow center line
      ctx.strokeStyle = '#d4a73c';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(vpX - 4, vpY);
      ctx.lineTo(56, H);
      ctx.moveTo(vpX - 1, vpY);
      ctx.lineTo(66, H);
      ctx.stroke();

      // Right dashed white lane line
      const dashCycle = (t * 2.8) % 1;
      ctx.fillStyle = 'rgba(226, 232, 240, 0.58)';
      for (let i = 0; i < 6; i++) {
        const p = (i + dashCycle) / 6;
        const y = vpY + Math.pow(p, 1.8) * (H - vpY);
        const x = vpX + 6 + Math.pow(p, 1.2) * 82;
        ctx.fillRect(x, y, 1.5 + p * 2.2, 2 + p * 10);
      }

      // Left & right sidewalks + ocean seawall
      ctx.fillStyle = '#332f3a';
      ctx.beginPath();
      ctx.moveTo(0, vpY);
      ctx.lineTo(vpX - 18, vpY);
      ctx.lineTo(-40, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#5c5356';
      ctx.beginPath();
      ctx.moveTo(vpX + 18, vpY);
      ctx.lineTo(W, vpY + 18);
      ctx.lineTo(W, H);
      ctx.lineTo(W + 30, H);
      ctx.closePath();
      ctx.fill();

      // Low beach promenade wall on right
      ctx.fillStyle = '#756664';
      ctx.beginPath();
      ctx.moveTo(vpX + 18, vpY - 4);
      ctx.lineTo(W, vpY + 10);
      ctx.lineTo(W, vpY + 20);
      ctx.lineTo(vpX + 18, vpY + 2);
      ctx.closePath();
      ctx.fill();

      // 4. Scrolling Art Deco Ocean Drive Hotels on Left (OCEAN VIEW cyan & pink neon)
      for (let i = 0; i < 4; i++) {
        const p = (((i / 4) + (t * 0.42)) % 1 + 1) % 1;
        const z = Math.pow(p, 1.7);
        const baseY = vpY + 2 + z * (H - vpY + 26);
        const bw = 24 + z * 86;
        const bh = 38 + z * 124;
        const bx = vpX - 20 - z * 116 - bw;

        // Art Deco pastel-slate facade
        ctx.fillStyle = i % 2 === 0 ? '#2b3042' : '#352b44';
        ctx.fillRect(bx, baseY - bh, bw, bh);

        // Right street-facing wall edge & roof trim
        ctx.fillStyle = i % 2 === 0 ? '#3a425a' : '#4a385c';
        ctx.fillRect(bx + bw - Math.max(4, bw * 0.22), baseY - bh, Math.max(4, bw * 0.22), bh);

        // Warm lit hotel windows
        for (let r = 0; r < 3; r++) {
          const wy = baseY - bh + 8 + r * (bh * 0.24);
          ctx.fillStyle = 'rgba(251, 191, 120, 0.52)';
          ctx.fillRect(bx + bw * 0.16, wy, bw * 0.24, Math.max(2, 5 * z));
          ctx.fillRect(bx + bw * 0.5, wy, bw * 0.22, Math.max(2, 5 * z));
        }

        // Neon hotel sign (cyan OCEAN VIEW / magenta neon strip)
        const isCyan = i % 2 === 0;
        const neonColor = isCyan ? '#22d3ee' : '#f472b6';
        const signY = baseY - bh * 0.46;
        ctx.fillStyle = neonColor;
        ctx.fillRect(bx + bw * 0.45, signY, bw * 0.48, Math.max(2, 4.5 * z));
        // Vertical Art Deco neon fin
        ctx.fillRect(bx + bw * 0.68, baseY - bh * 0.86, Math.max(1.5, 3 * z), bh * 0.38);

        // Soft neon halo
        const ng = ctx.createRadialGradient(bx + bw * 0.7, signY, 1, bx + bw * 0.7, signY, 10 + z * 26);
        ng.addColorStop(0, isCyan ? 'rgba(34, 211, 238, 0.5)' : 'rgba(244, 114, 182, 0.5)');
        ng.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = ng;
        ctx.beginPath();
        ctx.arc(bx + bw * 0.7, signY, 10 + z * 26, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Scrolling Palm Trees & Promenade Streetlamps on Both Sides
      for (let i = 0; i < 5; i++) {
        const p = (((i / 5) + (t * 0.45)) % 1 + 1) % 1;
        const z = Math.pow(p, 1.7);
        const py = vpY + 4 + z * (H - vpY + 18);
        const scale = 0.28 + z * 0.96;
        const sway = Math.sin(t * 1.8 + i);

        // Left sidewalk palm
        drawPalmTree(vpX - 24 - z * 116, py, scale, sway);
        // Right beach promenade palm
        drawPalmTree(vpX + 24 + z * 112, py, scale, -sway);

        // Right streetlamp every other slot
        if (i % 2 === 0 && z > 0.15) {
          const lx = vpX + 20 + z * 96;
          ctx.strokeStyle = '#272328';
          ctx.lineWidth = Math.max(1, 2 * z);
          ctx.beginPath();
          ctx.moveTo(lx, py);
          ctx.lineTo(lx, py - 34 * scale);
          ctx.lineTo(lx - 10 * scale, py - 34 * scale);
          ctx.stroke();
          ctx.fillStyle = 'rgba(253, 224, 138, 0.75)';
          ctx.beginPath();
          ctx.arc(lx - 10 * scale, py - 33 * scale, 1.5 + 1.5 * z, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 6. Teal-and-White Classic Open-Top Convertible (Ocean Drive)
      const bounce = Math.sin(t * 10) * 1.0;
      const carX = W / 2 + Math.sin(t * 1.1) * 5;
      const carY = H - 56 + bounce;

      // Ground shadow
      ctx.fillStyle = 'rgba(10, 10, 14, 0.78)';
      ctx.beginPath();
      ctx.ellipse(carX, carY + 23, 42, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Exhaust smoke puffs from dual tailpipes
      for (let e = 0; e < 2; e++) {
        const puffPhase = ((t * 2.2 + e * 0.5) % 1);
        const puffR = 3 + puffPhase * 7;
        const puffA = (1 - puffPhase) * 0.34;
        ctx.fillStyle = `rgba(226, 232, 240, ${puffA})`;
        ctx.beginPath();
        ctx.arc(carX - 18, carY + 18 + puffPhase * 10, puffR, 0, Math.PI * 2);
        ctx.arc(carX + 18, carY + 18 + puffPhase * 10, puffR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rear tires
      ctx.fillStyle = '#09090b';
      ctx.fillRect(carX - 35, carY + 10, 11, 13);
      ctx.fillRect(carX + 24, carY + 10, 11, 13);

      // Lower teal body + crisp white/cream deck trim
      ctx.fillStyle = '#2d8a8a';
      ctx.beginPath();
      ctx.moveTo(carX - 37, carY + 13);
      ctx.lineTo(carX - 34, carY - 1);
      ctx.lineTo(carX + 34, carY - 1);
      ctx.lineTo(carX + 37, carY + 13);
      ctx.closePath();
      ctx.fill();

      // Pastel sky specular reflection across trunk lid
      ctx.fillStyle = '#6ec2be';
      ctx.fillRect(carX - 32, carY - 1, 64, 3);

      // Cream/white interior rim & open convertible cabin
      ctx.fillStyle = '#e7dfd3';
      ctx.fillRect(carX - 28, carY - 4, 56, 3.5);
      ctx.fillStyle = '#18181b';
      ctx.fillRect(carX - 24, carY - 10, 48, 7);

      // Windshield frame & driver silhouette
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(carX - 24, carY - 4);
      ctx.lineTo(carX - 19, carY - 14);
      ctx.lineTo(carX + 19, carY - 14);
      ctx.lineTo(carX + 24, carY - 4);
      ctx.stroke();

      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(carX - 10, carY - 8, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Chrome rear bumper
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(carX - 35, carY + 11, 70, 3);
      ctx.fillStyle = '#64748b';
      ctx.fillRect(carX - 35, carY + 13, 70, 1.5);

      // Wide rectangular crimson/amber Vice City tail-lights + bloom
      const drawTailGlow = (lx, ly) => {
        const g = ctx.createRadialGradient(lx, ly, 1, lx, ly, 13);
        g.addColorStop(0, 'rgba(255, 56, 56, 0.6)');
        g.addColorStop(1, 'rgba(255, 56, 56, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(lx, ly, 13, 0, Math.PI * 2);
        ctx.fill();
      };
      drawTailGlow(carX - 23, carY + 6);
      drawTailGlow(carX + 23, carY + 6);

      ctx.fillStyle = '#ef233c';
      ctx.fillRect(carX - 32, carY + 4, 18, 5);
      ctx.fillRect(carX + 14, carY + 4, 18, 5);
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(carX - 26, carY + 5, 6, 3);
      ctx.fillRect(carX + 20, carY + 5, 6, 3);

      // License plate
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(carX - 7, carY + 5, 14, 5);

      // 7. Authentic Vice City HUD Overlay (safely inset from curved bezel & CH 01 OSD)
      // Bottom-left: Pink-bordered circular coastal beach/street radar
      const radX = 44;
      const radY = H - 40;
      const radR = 22;
      ctx.save();
      ctx.beginPath();
      ctx.arc(radX, radY, radR, 0, Math.PI * 2);
      ctx.clip();
      // Ocean left, sand strip, green park & buildings right
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(radX - radR, radY - radR, radR * 2, radR * 2);
      ctx.fillStyle = '#f3d9a4';
      ctx.fillRect(radX - 9, radY - radR, 7, radR * 2);
      ctx.fillStyle = '#4ade80';
      ctx.fillRect(radX - 2, radY - radR, 24, radR * 2);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(radX + 6, radY - 14, 10, 11);
      ctx.fillRect(radX + 6, radY + 3, 12, 12);
      // Black coastal avenue down center
      ctx.fillStyle = '#09090b';
      ctx.fillRect(radX - 3, radY - radR, 5, radR * 2);
      // Player white arrow blip
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(radX - 0.5, radY - 4);
      ctx.lineTo(radX - 4, radY + 4);
      ctx.lineTo(radX + 3, radY + 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(radX, radY, radR, 0, Math.PI * 2);
      ctx.stroke();

      // Top-right HUD (positioned cleanly below CH 01 OSD even on narrow screens)
      const wBoxX = W - 44;
      const wBoxY = 42;
      ctx.fillStyle = 'rgba(192, 132, 252, 0.48)';
      ctx.fillRect(wBoxX, wBoxY, 24, 24);
      ctx.strokeStyle = '#f472b6';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(wBoxX, wBoxY, 24, 24);
      // Crisp SMG pixel silhouette inside weapon box
      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(wBoxX + 5, wBoxY + 9, 14, 4);
      ctx.fillRect(wBoxX + 8, wBoxY + 13, 3, 6);
      ctx.fillRect(wBoxX + 14, wBoxY + 13, 2, 5);

      // Clock, cash, heart & stars with crisp dark outline for contrast on sunset sky
      ctx.textAlign = 'right';
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = 'rgba(12, 10, 18, 0.85)';

      ctx.font = 'bold 9px "JetBrains Mono", monospace';
      ctx.strokeText('18:45', wBoxX - 5, wBoxY + 8);
      ctx.fillStyle = '#93c5fd';
      ctx.fillText('18:45', wBoxX - 5, wBoxY + 8);

      ctx.strokeText('$004250', wBoxX - 5, wBoxY + 18);
      ctx.fillStyle = '#4ade80';
      ctx.fillText('$004250', wBoxX - 5, wBoxY + 18);

      ctx.font = 'bold 8px "JetBrains Mono", monospace';
      ctx.strokeText('♥ 100', wBoxX - 5, wBoxY + 27);
      ctx.fillStyle = '#f472b6';
      ctx.fillText('♥ 100', wBoxX - 5, wBoxY + 27);

      ctx.font = '7px "JetBrains Mono", monospace';
      ctx.strokeText('★★★★★★', wBoxX + 24, wBoxY + 36);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText('★★★★★★', wBoxX + 24, wBoxY + 36);

      // Bottom-right: Retro pink-and-white "VICE CITY" badge
      ctx.textAlign = 'right';
      ctx.font = 'bold 12px "Instrument Sans", sans-serif';
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#09090b';
      ctx.strokeText('VICE CITY', W - 20, H - 16);
      ctx.fillStyle = '#f472b6';
      ctx.fillText('VICE CITY', W - 20, H - 16);
    };

    const drawThinkBuildEvolve = (t) => {
      // 4-stage looping animation: THINK -> BUILD -> EVOLVE -> THINK · BUILD · EVOLVE
      const stageLen = 1.7;
      const totalLen = stageLen * 4;
      const loopT = ((t % totalLen) + totalLen) % totalLen;
      const stage = Math.floor(loopT / stageLen);
      const localT = loopT - stage * stageLen;

      // Snappy fade in/out envelope for each stage
      const fadeIn = Math.min(1, localT / 0.18);
      const fadeOut = Math.min(1, (stageLen - localT) / 0.18);
      const alpha = Math.max(0, Math.min(fadeIn, fadeOut));
      const pulse = 0.86 + Math.sin(t * 4.2) * 0.14;
      const cx = W / 2;

      // Deep black backdrop + warm amber radial aura
      ctx.fillStyle = '#040302';
      ctx.fillRect(0, 0, W, H);

      const aura = ctx.createRadialGradient(cx, 108, 8, cx, 108, 130);
      aura.addColorStop(0, 'rgba(249, 115, 22, 0.18)');
      aura.addColorStop(0.55, 'rgba(234, 88, 12, 0.05)');
      aura.addColorStop(1, 'rgba(4, 3, 2, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      const drawHorizonLine = (y, width = 128) => {
        const lineGrad = ctx.createLinearGradient(cx - width, y, cx + width, y);
        lineGrad.addColorStop(0, 'rgba(249, 115, 22, 0)');
        lineGrad.addColorStop(0.22, 'rgba(249, 115, 22, 0.45)');
        lineGrad.addColorStop(0.5, 'rgba(253, 186, 116, 0.98)');
        lineGrad.addColorStop(0.78, 'rgba(249, 115, 22, 0.45)');
        lineGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');

        ctx.save();
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 2;
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 12 * pulse;
        ctx.beginPath();
        ctx.moveTo(cx - width, y);
        ctx.lineTo(cx + width, y);
        ctx.stroke();

        const flare = ctx.createRadialGradient(cx, y, 1, cx, y, 48);
        flare.addColorStop(0, 'rgba(254, 215, 170, 0.55)');
        flare.addColorStop(0.42, 'rgba(249, 115, 22, 0.22)');
        flare.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = flare;
        ctx.fillRect(cx - 56, y - 16, 112, 32);
        ctx.restore();
      };

      const drawWordFooter = (word) => {
        const textY = 200;
        ctx.save();
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.52)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(42, textY);
        ctx.lineTo(86, textY);
        ctx.moveTo(W - 86, textY);
        ctx.lineTo(W - 42, textY);
        ctx.stroke();

        ctx.fillStyle = '#ea580c';
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 8 * pulse;
        ctx.font = '600 15px "Instrument Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(word, cx, textY + 1);
        ctx.restore();
      };

      ctx.save();
      ctx.globalAlpha = alpha;

      if (stage === 0) {
        // STAGE 1: THINK (Head profile + circuit brain + crown sparks)
        const lineY = 166;
        drawHorizonLine(lineY);

        ctx.save();
        ctx.translate(cx - 4, 0);
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 10 * pulse;

        ctx.beginPath();
        ctx.moveTo(22, lineY);
        ctx.quadraticCurveTo(20, 146, 26, 134);
        ctx.bezierCurveTo(46, 116, 52, 82, 34, 62);
        ctx.bezierCurveTo(18, 44, -22, 46, -30, 68);
        ctx.lineTo(-32, 84);
        ctx.lineTo(-42, 102);
        ctx.quadraticCurveTo(-43, 106, -34, 107);
        ctx.lineTo(-35, 112);
        ctx.lineTo(-31, 114);
        ctx.lineTo(-34, 118);
        ctx.quadraticCurveTo(-34, 128, -24, 130);
        ctx.lineTo(-10, 130);
        ctx.quadraticCurveTo(-6, 146, -6, lineY);
        ctx.stroke();

        // Brain & neural circuit
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#f97316';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.moveTo(4, 108);
        ctx.bezierCurveTo(-18, 112, -26, 94, -18, 78);
        ctx.bezierCurveTo(-14, 64, 10, 60, 22, 70);
        ctx.bezierCurveTo(34, 78, 32, 100, 18, 106);
        ctx.lineTo(14, 120);
        ctx.moveTo(8, 108);
        ctx.lineTo(8, 120);
        ctx.stroke();

        const traces = [
          [[-14, 86], [-2, 86], [4, 76], [16, 76]],
          [[-10, 96], [2, 96], [10, 88], [22, 88]],
          [[4, 76], [4, 66]],
          [[12, 96], [20, 96]],
        ];
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = '#fb923c';
        for (const pts of traces) {
          ctx.beginPath();
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
          ctx.stroke();
        }

        const nodes = [
          [-14, 86], [16, 76], [-10, 96], [22, 88], [4, 66], [20, 96], [8, 86],
        ];
        for (let i = 0; i < nodes.length; i++) {
          const [nx, ny] = nodes[i];
          const active = Math.sin(t * 4.2 - i * 0.9) > 0.35;
          ctx.fillStyle = active ? '#fed7aa' : '#9a3412';
          ctx.beginPath();
          ctx.arc(nx, ny, active ? 2.6 : 1.9, 0, Math.PI * 2);
          ctx.fill();
        }

        const sigP = ((t * 1.6) % 1 + 1) % 1;
        const sx = -14 + sigP * 30;
        const sy = sigP < 0.4 ? 86 : sigP < 0.65 ? 86 - ((sigP - 0.4) / 0.25) * 10 : 76;
        ctx.fillStyle = '#fff7ed';
        ctx.shadowColor = '#fdba74';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
        ctx.fill();

        const sparks = [
          [-14, 38, -20, 27],
          [1, 35, 1, 22],
          [16, 38, 22, 27],
        ];
        for (let i = 0; i < sparks.length; i++) {
          const [x1, y1, x2, y2] = sparks[i];
          const sAlpha = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 7.2 - i * 0.7));
          ctx.strokeStyle = `rgba(251, 146, 60, ${sAlpha})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
        ctx.restore();

        drawWordFooter('T  H  I  N  K');
      } else if (stage === 1) {
        // STAGE 2: BUILD (Laptop with </>, rotating gears, code editor frames)
        const lineY = 166;
        drawHorizonLine(lineY);

        // Background left & right code editor frames
        const drawCodeFrame = (fx, fy, fw, fh) => {
          ctx.save();
          ctx.strokeStyle = 'rgba(234, 88, 12, 0.22)';
          ctx.lineWidth = 1;
          ctx.strokeRect(fx, fy, fw, fh);
          ctx.beginPath();
          ctx.moveTo(fx, fy + 10);
          ctx.lineTo(fx + fw, fy + 10);
          ctx.stroke();
          ctx.fillStyle = 'rgba(234, 88, 12, 0.35)';
          for (let d = 0; d < 3; d++) {
            ctx.beginPath();
            ctx.arc(fx + 6 + d * 5, fy + 5, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
          for (let l = 0; l < 5; l++) {
            const lw = fw * (0.35 + ((l * 17) % 45) / 100);
            ctx.fillStyle = l % 2 === 0 ? 'rgba(249, 115, 22, 0.22)' : 'rgba(234, 88, 12, 0.14)';
            ctx.fillRect(fx + 8, fy + 16 + l * 8, lw, 2.5);
          }
          ctx.restore();
        };
        drawCodeFrame(30, 82, 66, 62);
        drawCodeFrame(W - 94, 92, 64, 54);

        // Rotating interlocking gears top-right
        const drawGear = (gx, gy, rOuter, rInner, teeth, rot, opacity) => {
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(rot);
          ctx.fillStyle = `rgba(194, 65, 12, ${opacity})`;
          ctx.strokeStyle = `rgba(251, 146, 60, ${opacity * 0.9})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let i = 0; i < teeth * 2; i++) {
            const ang = (i * Math.PI) / teeth;
            const r = i % 2 === 0 ? rOuter : rInner;
            const px = Math.cos(ang) * r;
            const py = Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#040302';
          ctx.beginPath();
          ctx.arc(0, 0, rInner * 0.48, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();
        };
        drawGear(cx + 50, 52, 20, 15, 8, t * 1.9, 0.72);
        drawGear(cx + 80, 72, 11, 8, 7, -t * 2.6 + 0.3, 0.52);

        // Center glowing laptop with </>
        ctx.save();
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 10 * pulse;

        // Laptop lid / screen
        const lidW = 106;
        const lidH = 74;
        const lidX = cx - lidW / 2;
        const lidY = 78;
        ctx.fillStyle = '#080503';
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.roundRect(lidX, lidY, lidW, lidH, 4);
        ctx.fill();
        ctx.stroke();

        // Laptop inner bezel
        ctx.strokeStyle = 'rgba(234, 88, 12, 0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(lidX + 5, lidY + 5, lidW - 10, lidH - 10);

        // Laptop base deck
        ctx.fillStyle = '#c2410c';
        ctx.strokeStyle = '#fdba74';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(cx - 68, lidY + lidH + 3, 136, 7, 2);
        ctx.fill();
        ctx.stroke();
        // Trackpad notch
        ctx.fillStyle = '#040302';
        ctx.fillRect(cx - 10, lidY + lidH + 3.5, 20, 2.5);

        // Glowing </> symbol inside laptop
        ctx.fillStyle = '#fb923c';
        ctx.font = '600 24px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('</>', cx, lidY + lidH / 2 + 1);
        ctx.restore();

        drawWordFooter('B  U  I  L  D');
      } else if (stage === 2) {
        // STAGE 3: EVOLVE (5 ascending bars + upward sweeping arrow)
        const lineY = 166;
        drawHorizonLine(lineY);

        const grow = Math.min(1, localT / 0.42);
        const easeGrow = 1 - Math.pow(1 - grow, 3);
        const barHeights = [24, 38, 56, 78, 106];
        const barW = 19;
        const barGap = 11;
        const startX = cx - ((barHeights.length * barW + (barHeights.length - 1) * barGap) / 2);

        ctx.save();
        for (let i = 0; i < barHeights.length; i++) {
          const bh = barHeights[i] * easeGrow;
          const bx = startX + i * (barW + barGap);
          const by = lineY - bh;

          const barGrad = ctx.createLinearGradient(bx, by, bx, lineY);
          const brightness = 0.25 + (i / 4) * 0.75;
          barGrad.addColorStop(0, `rgba(251, 146, 60, ${brightness})`);
          barGrad.addColorStop(1, `rgba(154, 52, 18, ${brightness * 0.45})`);

          ctx.fillStyle = barGrad;
          ctx.fillRect(bx, by, barW, bh);

          ctx.strokeStyle = `rgba(253, 186, 116, ${0.35 + (i / 4) * 0.6})`;
          ctx.lineWidth = 1.2;
          ctx.strokeRect(bx, by, barW, bh);
        }

        // Upward sweeping growth arrow above bars
        const arrowProg = Math.min(1, Math.max(0, (localT - 0.08) / 0.42));
        if (arrowProg > 0.05) {
          ctx.strokeStyle = '#fb923c';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.shadowColor = '#f97316';
          ctx.shadowBlur = 10 * pulse;

          const ax0 = startX + 4;
          const ay0 = lineY - 36;
          const acx = cx + 8;
          const acy = lineY - 70;
          const ax1 = startX + 4 * (barW + barGap) + barW / 2 + 4;
          const ay1 = lineY - 126;

          ctx.beginPath();
          ctx.moveTo(ax0, ay0);
          const tipX = (1 - arrowProg) * (1 - arrowProg) * ax0 + 2 * (1 - arrowProg) * arrowProg * acx + arrowProg * arrowProg * ax1;
          const tipY = (1 - arrowProg) * (1 - arrowProg) * ay0 + 2 * (1 - arrowProg) * arrowProg * acy + arrowProg * arrowProg * ay1;
          const ctrlX = (1 - arrowProg) * ax0 + arrowProg * acx;
          const ctrlY = (1 - arrowProg) * ay0 + arrowProg * acy;
          ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
          ctx.stroke();

          if (arrowProg > 0.7) {
            ctx.fillStyle = '#fb923c';
            ctx.beginPath();
            ctx.moveTo(tipX + 6, tipY - 6);
            ctx.lineTo(tipX - 8, tipY - 4);
            ctx.lineTo(tipX + 1, tipY + 6);
            ctx.closePath();
            ctx.fill();
          }
        }
        ctx.restore();

        drawWordFooter('E  V  O  L  V  E');
      } else {
        // STAGE 4: THINK · BUILD · EVOLVE (Glowing Infinity Loop + Orbiting Pulse)
        drawHorizonLine(206, 120);

        // Glowing figure-8 lemniscate
        const rx = 68;
        const ry = 36;
        const iy = 94;

        ctx.save();
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 14 * pulse;

        // Multi-ribbon infinity stroke
        for (let r = 0; r < 3; r++) {
          ctx.beginPath();
          for (let s = 0; s <= 120; s++) {
            const ang = (s / 120) * Math.PI * 2;
            const denom = 1 + Math.sin(ang) * Math.sin(ang);
            const px = cx + ((rx + r * 2.5) * Math.cos(ang)) / denom;
            const py = iy + ((ry + r * 1.8) * Math.sin(ang) * Math.cos(ang)) / denom * 1.65;
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = r === 1 ? '#fb923c' : 'rgba(234, 88, 12, 0.45)';
          ctx.lineWidth = r === 1 ? 3.2 : 1.4;
          ctx.stroke();
        }

        // Orbiting bright energy spark tracing around infinity loop
        const ang = t * 4.0;
        const denom = 1 + Math.sin(ang) * Math.sin(ang);
        const sx = cx + ((rx + 2) * Math.cos(ang)) / denom;
        const sy = iy + ((ry + 2) * Math.sin(ang) * Math.cos(ang)) / denom * 1.65;
        ctx.fillStyle = '#fff7ed';
        ctx.shadowColor = '#fdba74';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // THINK · BUILD · EVOLVE lockup
        const textY = 172;
        ctx.save();
        ctx.font = '600 13px "Instrument Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = '#f97316';
        ctx.shadowBlur = 8 * pulse;

        ctx.fillStyle = '#ea580c';
        ctx.fillText('T H I N K', cx - 78, textY);
        ctx.fillStyle = '#fdba74';
        ctx.fillText('·', cx - 36, textY);
        ctx.fillStyle = '#fff7ed';
        ctx.fillText('B U I L D', cx, textY);
        ctx.fillStyle = '#fdba74';
        ctx.fillText('·', cx + 38, textY);
        ctx.fillStyle = '#ea580c';
        ctx.fillText('E V O L V E', cx + 82, textY);
        ctx.restore();
      }

      ctx.restore();
    };

    const renderFrame = (now) => {
      const t = Math.max(0, (now - startTime) / 1000);
      if (!isOn) {
        ctx.fillStyle = '#060807';
        ctx.fillRect(0, 0, W, H);
        return;
      }
      if (isStaticFlash) {
        drawStatic(t, false);
      } else if (channelType === 'vice') {
        drawViceSunset(t);
      } else if (channelType === 'journey') {
        drawThinkBuildEvolve(t);
      } else if (channelType === 'static') {
        drawStatic(t, true);
      }

      if (isVisible) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (channelType !== 'video' || isStaticFlash || !isOn) {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [channelType, isOn, isStaticFlash, isVisible]);

  return <canvas ref={canvasRef} className="w-full h-full block" role="img" aria-label={ariaLabel} />;
}

const DIAL_LABELS = ['0', '11', '10', '9', '', '7', '', '5', '', '3', '', '1'];

export default function RetroCRT({ prefersReducedMotion = false }) {
  const uid = useId().replace(/:/g, '');
  const clipId = `crt-tube-${uid}`;

  const [isOn, setIsOn] = useState(true);
  const [powerPhase, setPowerPhase] = useState('on');
  const [channelIdx, setChannelIdx] = useState(0);
  const [channelKnobAngle, setChannelKnobAngle] = useState(0);
  const [pictureIdx, setPictureIdx] = useState(0);
  const [pictureKnobAngle, setPictureKnobAngle] = useState(0);
  const [isStaticFlash, setIsStaticFlash] = useState(false);
  const [osdText, setOsdText] = useState('CH 01');
  const [showOsd, setShowOsd] = useState(true);
  const [scanlinesEnabled, setScanlinesEnabled] = useState(true);
  const [isVisible, setIsVisible] = useState(true);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const osdTimerRef = useRef(null);
  const staticTimerRef = useRef(null);
  const powerTimerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const currentChannel = CHANNELS[channelIdx];
  const currentPreset = PICTURE_PRESETS[pictureIdx];

  const triggerOsd = useCallback((label) => {
    setOsdText(label);
    setShowOsd(true);
    if (osdTimerRef.current) clearTimeout(osdTimerRef.current);
    osdTimerRef.current = setTimeout(() => setShowOsd(false), 1800);
  }, []);

  useEffect(() => {
    osdTimerRef.current = setTimeout(() => setShowOsd(false), 2000);
    return () => {
      if (osdTimerRef.current) clearTimeout(osdTimerRef.current);
      if (staticTimerRef.current) clearTimeout(staticTimerRef.current);
      if (powerTimerRef.current) clearTimeout(powerTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isOn && currentChannel.type === 'video' && isVisible) {
      video.play().catch(() => { });
    } else {
      video.pause();
    }
  }, [isOn, currentChannel.type, isVisible]);

  const handleTogglePower = () => {
    if (powerTimerRef.current) clearTimeout(powerTimerRef.current);
    if (isOn) {
      setIsOn(false);
      setShowOsd(false);
      setPowerPhase('collapsing');
      powerTimerRef.current = setTimeout(() => setPowerPhase('off'), 380);
    } else {
      setIsOn(true);
      setPowerPhase('warming');
      triggerOsd(currentChannel.id);
      powerTimerRef.current = setTimeout(() => setPowerPhase('on'), 280);
    }
  };

  const handleNextChannel = () => {
    setChannelKnobAngle((prev) => prev + 45);
    if (!isOn) return;

    const nextIdx = (channelIdx + 1) % CHANNELS.length;
    setChannelIdx(nextIdx);
    triggerOsd(CHANNELS[nextIdx].id);

    if (staticTimerRef.current) clearTimeout(staticTimerRef.current);
    setIsStaticFlash(true);
    staticTimerRef.current = setTimeout(() => setIsStaticFlash(false), 150);
  };

  const handleCyclePicture = () => {
    setPictureKnobAngle((prev) => prev + 45);
    if (!isOn) return;

    const nextIdx = (pictureIdx + 1) % PICTURE_PRESETS.length;
    setPictureIdx(nextIdx);
    triggerOsd(`${currentChannel.id} · ${PICTURE_PRESETS[nextIdx].id}`);
  };

  const handleToggleScanlines = () => {
    if (!isOn) return;
    setScanlinesEnabled((prev) => {
      const next = !prev;
      triggerOsd(next ? 'SCAN: ON' : 'SCAN: OFF');
      return next;
    });
  };

  const renderKnobSvg = (cx, cy, angle) => (
    <g>
      {/* Recessed Dial Collar */}
      <circle cx={cx} cy={cy} r="46" fill="#0d0f11" stroke="rgba(255,255,255,0.08)" strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r="43" fill="none" stroke="rgba(0,0,0,0.9)" strokeWidth="2.5" />

      {/* Dial Scale Ticks & Numbers */}
      {DIAL_LABELS.map((lbl, idx) => {
        const deg = idx * 30;
        const rad = ((deg - 90) * Math.PI) / 180;
        const tx = cx + Math.cos(rad) * 39;
        const ty = cy + Math.sin(rad) * 39;
        return (
          <g key={idx}>
            <line
              x1={cx}
              y1={cy - 44}
              x2={cx}
              y2={cy - (idx % 3 === 0 ? 40.5 : 42)}
              stroke={idx === 0 ? '#e4e4e7' : 'rgba(212,212,216,0.45)'}
              strokeWidth={idx === 0 ? '1.6' : '1'}
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
            {lbl && (
              <text
                x={tx}
                y={ty}
                fill={lbl === '0' ? '#e4e4e7' : 'rgba(180,184,190,0.72)'}
                fontSize={lbl === '0' ? '7.5' : '5.5'}
                fontFamily="'JetBrains Mono', monospace"
                fontWeight="600"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {lbl}
              </text>
            )}
          </g>
        );
      })}

      {/* Rotating Conical Knob + 3D Tapered Bar Grip */}
      <g
        style={{
          transform: `rotate(${angle + 42}deg)`,
          transformOrigin: `${cx}px ${cy}px`,
          transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <circle cx={cx} cy={cy} r="32" fill={`url(#knobBase-${uid})`} stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="28" fill="none" stroke="rgba(0,0,0,0.65)" strokeWidth="1.5" />
        {/* Raised 3D Bar Grip across diameter */}
        <rect
          x={cx - 6}
          y={cy - 30}
          width="12"
          height="60"
          rx="3"
          fill={`url(#knobGrip-${uid})`}
          stroke="rgba(0,0,0,0.85)"
          strokeWidth="1"
        />
        {/* Crisp Specular Edge on Bar Grip */}
        <line
          x1={cx - 4.5}
          y1={cy - 27}
          x2={cx - 4.5}
          y2={cy + 27}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1"
        />
        {/* Indicator Notch */}
        <rect x={cx - 1.5} y={cy - 28} width="3" height="8" rx="1" fill="#d4d4d8" />
      </g>
    </g>
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive vintage CRT television"
      className="relative w-full select-none"
    >
      {/* Hidden SVG ClipPath for Barrel-Curved Glass Screen */}
      <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.03,0.032 Q 0.5,0.002 0.97,0.032 Q 0.996,0.5 0.97,0.968 Q 0.5,0.998 0.03,0.968 Q 0.004,0.5 0.03,0.032 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Rich Emerald-Green Phosphor Ambient Glow Behind TV Cabinet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 blur-2xl sm:-inset-14 sm:blur-3xl rounded-[40px] sm:rounded-[56px] transition-opacity duration-500 ease-craft"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(52, 211, 153, 0.34) 0%, rgba(16, 185, 129, 0.16) 44%, transparent 74%)',
          opacity: isOn ? currentPreset.glowOpacity : 0.05,
        }}
      />

      {/* Soft Ground Contact Reflection / Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 -bottom-4 h-10 rounded-full blur-xl transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.18) 0%, rgba(0, 0, 0, 0.72) 52%, transparent 80%)',
          opacity: isOn ? 0.9 : 0.5,
        }}
      />

      {/* Aspect-Locked TV Container */}
      <div className="relative w-full aspect-[800/520]">
        {/* Layer 1: Live Curved CRT Screen Positioned Inside the Left Screen Window */}
        <div
          className="absolute overflow-hidden bg-[#040605]"
          style={{
            left: '6.2%',
            top: '6.8%',
            width: '69.8%',
            height: '81.6%',
            clipPath: `url(#${clipId})`,
          }}
        >
          {/* Media Layer */}
          <div
            className={`relative w-full h-full ${powerPhase === 'collapsing'
              ? 'crt-collapse'
              : powerPhase === 'warming'
                ? 'crt-expand'
                : ''
              }`}
            style={{
              filter: isOn ? currentPreset.filter : 'none',
              opacity: powerPhase === 'off' ? 0 : 1,
            }}
          >
            {currentChannel.type === 'video' && !isStaticFlash ? (
              <video
                ref={videoRef}
                src="./hero-video.mp4"
                poster="./hero-poster.jpg"
                autoPlay={isOn}
                loop
                muted
                playsInline
                aria-label="Waterfall forest scene on CRT channel 03"
                className="w-full h-full object-cover"
              />
            ) : (
              <CRTScreenCanvas
                channelType={currentChannel.type}
                isOn={isOn}
                isStaticFlash={isStaticFlash}
                isVisible={isVisible}
                ariaLabel={
                  isOn
                    ? `Retro CRT screen displaying ${currentChannel.id}: ${currentChannel.name}`
                    : 'Retro CRT screen powered off'
                }
              />
            )}
          </div>

          {/* Power-Off Thin White Line Collapse */}
          {powerPhase === 'collapsing' && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="crt-line-flash w-full h-[2px] bg-white/95 shadow-[0_0_12px_#ffffff]" />
            </div>
          )}

          {/* Subtle Horizontal CRT Scanlines */}
          {scanlinesEnabled && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(to bottom, rgba(0, 0, 0, 0.24) 0px, rgba(0, 0, 0, 0.24) 1px, transparent 1px, transparent 3px)',
              }}
            />
          )}

          {/* Tube Edge Vignette + Faint Curved Glass Reflection */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(0, 0, 0, 0.52) 100%), linear-gradient(128deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.025) 26%, transparent 45%)',
            }}
          />

          {/* Retro Phosphor Green OSD Label (Top-Right Corner) */}
          {isOn && showOsd && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-3 right-3.5 sm:top-4 sm:right-4 px-2 py-0.5 rounded bg-black/60 font-mono text-[10px] sm:text-xs font-medium tracking-wider text-[#4ade80]"
              style={{ textShadow: '0 0 8px rgba(74, 222, 128, 0.8)' }}
            >
              {osdText}
            </div>
          )}
        </div>

        {/* Layer 2: Photorealistic Sculpted 1980s Metallic CRT Cabinet SVG Frame */}
        <svg
          viewBox="0 0 800 520"
          className="relative w-full h-full pointer-events-none drop-shadow-[0_18px_32px_rgba(0,0,0,0.62)]"
          aria-hidden="true"
        >
          <defs>
            {/* Cabinet Brushed Gunmetal Gradients */}
            <linearGradient id={`cabBody-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#35393e" />
              <stop offset="6%" stopColor="#23262a" />
              <stop offset="92%" stopColor="#16181b" />
              <stop offset="100%" stopColor="#0f1113" />
            </linearGradient>

            <linearGradient id={`panelBg-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#26292e" />
              <stop offset="50%" stopColor="#191b1f" />
              <stop offset="100%" stopColor="#121417" />
            </linearGradient>

            {/* Contoured 3D CRT Bezel Surround (Catches Light on Bottom Slope) */}
            <linearGradient id={`bezelSlope-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#181a1d" />
              <stop offset="18%" stopColor="#101214" />
              <stop offset="82%" stopColor="#141619" />
              <stop offset="94%" stopColor="#2b2f35" />
              <stop offset="100%" stopColor="#1b1e22" />
            </linearGradient>

            <linearGradient id={`knobBase-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2e3238" />
              <stop offset="55%" stopColor="#1b1e22" />
              <stop offset="100%" stopColor="#0f1113" />
            </linearGradient>

            <linearGradient id={`knobGrip-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#202328" />
              <stop offset="45%" stopColor="#454a52" />
              <stop offset="100%" stopColor="#1a1c20" />
            </linearGradient>

            <radialGradient id={`ledOn-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffb3b3" />
              <stop offset="45%" stopColor="#ff2e2e" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>

            <filter id={`ledGlow-${uid}`} x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Mask cutting out the curved screen hole from the cabinet SVG */}
            <mask id={`screenHole-${uid}`}>
              <rect x="0" y="0" width="800" height="520" fill="white" />
              <path
                d="M 67,49 Q 329,36 591,49 Q 608,248 591,446 Q 329,459 67,446 Q 50,248 67,49 Z"
                fill="black"
              />
            </mask>
          </defs>

          {/* Full-Width Recessed Base Plinth */}
          <rect
            x="38"
            y="494"
            width="724"
            height="18"
            rx="3"
            fill="#111316"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Main Outer Cabinet Shell (With Barrel-Curved Screen Cutout) */}
          <g mask={`url(#screenHole-${uid})`}>
            <rect
              x="10"
              y="10"
              width="780"
              height="488"
              rx="8"
              fill={`url(#cabBody-${uid})`}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1.4"
            />

            {/* Top Metallic Specular Rim Highlight */}
            <line
              x1="18"
              y1="11.5"
              x2="782"
              y2="11.5"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.2"
            />

            {/* Outer Recessed Seam Frame */}
            <rect
              x="22"
              y="22"
              width="756"
              height="464"
              rx="5"
              fill="#0c0d0f"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />

            {/* Left Sculpted CRT Bezel Housing */}
            <rect
              x="25"
              y="25"
              width="606"
              height="458"
              rx="6"
              fill={`url(#bezelSlope-${uid})`}
              stroke="rgba(0,0,0,0.9)"
              strokeWidth="1.5"
            />

            {/* Inner Bezel Molded Chamfer Lines (3D Sloped Contour) */}
            <path
              d="M 46,37 Q 329,26 612,37 Q 624,248 612,459 Q 329,470 46,459 Q 34,248 46,37 Z"
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1.2"
            />
            <path
              d="M 54,42 Q 329,31 604,42 Q 617,248 604,454 Q 329,465 54,454 Q 41,248 54,42 Z"
              fill="#070809"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.1"
            />
          </g>

          {/* Crisp Inner Tube Lip Highlight Around the Barrel-Curved Cutout */}
          <path
            d="M 67,49 Q 329,36 591,49 Q 608,248 591,446 Q 329,459 67,446 Q 50,248 67,49 Z"
            fill="none"
            stroke="rgba(255,255,255,0.11)"
            strokeWidth="1.4"
          />

          {/* Vertical Metallic Seam Separating Screen & Right Control Column */}
          <line x1="635" y1="22" x2="635" y2="486" stroke="#060708" strokeWidth="2.5" />
          <line x1="637" y1="23" x2="637" y2="485" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

          {/* Right Hardware Control Column */}
          <rect
            x="638"
            y="25"
            width="137"
            height="458"
            rx="4"
            fill={`url(#panelBg-${uid})`}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
          />

          {/* Top Rotary Channel Knob */}
          {renderKnobSvg(706.5, 88, channelKnobAngle)}

          {/* Horizontal Divider */}
          <line x1="646" y1="146" x2="767" y2="146" stroke="#090a0c" strokeWidth="1.5" />
          <line x1="646" y1="147.2" x2="767" y2="147.2" stroke="rgba(255,255,255,0.07)" strokeWidth="0.8" />

          {/* Bottom Rotary Picture Knob */}
          {renderKnobSvg(706.5, 204, pictureKnobAngle)}

          {/* Top Speaker Ridge */}
          <line x1="646" y1="262" x2="767" y2="262" stroke="#090a0c" strokeWidth="2" />
          <line x1="646" y1="263.5" x2="767" y2="263.5" stroke="rgba(255,255,255,0.09)" strokeWidth="0.9" />

          {/* 20-Slat Horizontal Louvered Speaker Grille */}
          {Array.from({ length: 20 }).map((_, idx) => {
            const y = 272 + idx * 7.2;
            return (
              <g key={idx}>
                <rect x="647" y={y} width="119" height="3.2" rx="1" fill="#070809" />
                <line
                  x1="647"
                  y1={y + 3.6}
                  x2="766"
                  y2={y + 3.6}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}

          {/* Bottom Control Panel Divider */}
          <line x1="646" y1="422" x2="767" y2="422" stroke="#090a0c" strokeWidth="2" />
          <line x1="646" y1="423.5" x2="767" y2="423.5" stroke="rgba(255,255,255,0.09)" strokeWidth="0.9" />

          {/* Recessed Lower Switch Bay */}
          <rect
            x="648"
            y="432"
            width="117"
            height="42"
            rx="3"
            fill="#121417"
            stroke="rgba(0,0,0,0.85)"
            strokeWidth="1.2"
          />
          <rect
            x="649"
            y="433"
            width="115"
            height="40"
            rx="2.5"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="0.8"
          />

          {/* Left Micro Push Switch (Scanlines Toggle) */}
          <rect
            x="662"
            y="442"
            width="24"
            height="22"
            rx="3"
            fill="#1d2025"
            stroke="#060708"
            strokeWidth="1.5"
          />
          <circle
            cx="674"
            cy="453"
            r="4.5"
            fill={isOn && scanlinesEnabled ? '#3f444d' : '#15171a'}
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="0.8"
          />

          {/* Right Square Red Power Button + LED */}
          <rect
            x="726"
            y="442"
            width="26"
            height="22"
            rx="3"
            fill="#0d0f11"
            stroke="#050607"
            strokeWidth="1.5"
          />
          <rect
            x="730"
            y="445.5"
            width="18"
            height="15"
            rx="2"
            fill={isOn ? `url(#ledOn-${uid})` : '#3b0a0a'}
            filter={isOn ? `url(#ledGlow-${uid})` : undefined}
            stroke={isOn ? 'rgba(255,200,200,0.45)' : 'rgba(0,0,0,0.8)'}
            strokeWidth="0.8"
          />
        </svg>

        {/* Layer 3: Transparent Positioned Interactive Hotspots */}
        {/* Top Rotary Knob Hotspot (Channel Dial) */}
        <button
          type="button"
          onClick={handleNextChannel}
          aria-label={`Channel dial (${currentChannel.id}: ${currentChannel.name}). Click to switch channel`}
          title={`Channel: ${currentChannel.id} (${currentChannel.name})`}
          style={{
            left: '81.5%',
            top: '6.5%',
            width: '13.6%',
            height: '21%',
          }}
          className="absolute rounded-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
        />

        {/* Bottom Rotary Knob Hotspot (Picture / Contrast Control) */}
        <button
          type="button"
          onClick={handleCyclePicture}
          aria-label={`Picture control (${currentPreset.label}). Click to cycle visual preset`}
          title={`Picture: ${currentPreset.label}`}
          style={{
            left: '81.5%',
            top: '28.8%',
            width: '13.6%',
            height: '21%',
          }}
          className="absolute rounded-full cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
        />

        {/* Bottom-Left Switch Hotspot (Scanline Toggle) */}
        <button
          type="button"
          onClick={handleToggleScanlines}
          aria-label={scanlinesEnabled ? 'Disable scanlines' : 'Enable scanlines'}
          title={scanlinesEnabled ? 'Scanlines: On' : 'Scanlines: Off'}
          style={{
            left: '80.5%',
            top: '81.5%',
            width: '7.5%',
            height: '11%',
          }}
          className="absolute rounded cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ade80]"
        />

        {/* Bottom-Right Red Power Button Hotspot */}
        <button
          type="button"
          onClick={handleTogglePower}
          aria-label={isOn ? 'Turn CRT television off' : 'Turn CRT television on'}
          aria-pressed={isOn}
          title={isOn ? 'Power: On' : 'Power: Standby'}
          style={{
            left: '88.5%',
            top: '81.5%',
            width: '7.8%',
            height: '11%',
          }}
          className="absolute rounded cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        />
      </div>
    </div>
  );
}
