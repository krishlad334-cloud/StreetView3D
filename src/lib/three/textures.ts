import * as THREE from "three";

export type TextureKind =
  | "calacatta"
  | "nero-marquina"
  | "travertine"
  | "oak-floor"
  | "fluted-walnut"
  | "linen"
  | "venetian-plaster"
  | "lawn"
  | "pool-tile";

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function drawTileGrid(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cols: number,
  rows: number,
  groutColor: string
) {
  ctx.strokeStyle = groutColor;
  ctx.lineWidth = 2;
  const cellW = w / cols;
  const cellH = h / rows;
  for (let c = 1; c < cols; c++) {
    ctx.beginPath();
    ctx.moveTo(c * cellW, 0);
    ctx.lineTo(c * cellW, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * cellH);
    ctx.lineTo(w, r * cellH);
    ctx.stroke();
  }
}

function generateTexture(
  kind: TextureKind,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  const w = canvas.width;
  const h = canvas.height;

  if (kind === "calacatta") {
    ctx.fillStyle = "#f2eee6";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 16; i++) {
      const grad = ctx.createRadialGradient(
        (i * 97) % w,
        (i * 151) % h,
        10,
        (i * 97) % w,
        (i * 151) % h,
        170
      );
      grad.addColorStop(0, "rgba(212, 200, 182, 0.28)");
      grad.addColorStop(1, "rgba(242, 238, 230, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    for (let v = 0; v < 14; v++) {
      ctx.beginPath();
      let x = (v * 63) % w;
      let y = 0;
      ctx.moveTo(x, y);
      while (y < h) {
        y += 16;
        x += Math.sin(y * 0.025 + v) * 16 + (v % 2 === 0 ? 5 : -4);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0 ? "rgba(185, 130, 92, 0.38)" : "rgba(125, 122, 118, 0.3)";
      ctx.lineWidth = v % 3 === 0 ? 2.1 : 1.3;
      ctx.stroke();
    }
    drawTileGrid(ctx, w, h, 2, 2, "rgba(175, 168, 158, 0.45)");
  } else if (kind === "nero-marquina") {
    ctx.fillStyle = "#15171c";
    ctx.fillRect(0, 0, w, h);

    for (let v = 0; v < 12; v++) {
      ctx.beginPath();
      let x = 0;
      let y = (v * 53) % h;
      ctx.moveTo(x, y);
      while (x < w) {
        x += 16;
        y += Math.cos(x * 0.02 + v * 1.3) * 14 + 3;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 4 === 0 ? "rgba(208, 136, 98, 0.42)" : "rgba(235, 238, 242, 0.48)";
      ctx.lineWidth = v % 4 === 0 ? 1.8 : 1.1;
      ctx.stroke();
    }
    drawTileGrid(ctx, w, h, 2, 2, "rgba(45, 48, 54, 0.65)");
  } else if (kind === "travertine") {
    ctx.fillStyle = "#dcd2c2";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      const alpha = 0.045 + (Math.sin(y * 0.16) + 1) * 0.05;
      ctx.fillStyle =
        y % 6 === 0
          ? `rgba(164,148,125,${alpha})`
          : `rgba(244,238,226,${alpha})`;
      ctx.fillRect(0, y, w, 2);
    }
    drawTileGrid(ctx, w, h, 2, 4, "rgba(140, 128, 112, 0.42)");
  } else if (kind === "oak-floor") {
    ctx.fillStyle = "#8a6745";
    ctx.fillRect(0, 0, w, h);
    const plankHeight = 64;
    for (let row = 0; row < h / plankHeight; row++) {
      const y = row * plankHeight;
      const shade = (row % 3) * 8 - 8;
      ctx.fillStyle = `rgb(${134 + shade}, ${100 + shade}, ${67 + shade})`;
      ctx.fillRect(0, y, w, plankHeight - 2);

      for (let g = 0; g < 14; g++) {
        ctx.strokeStyle = "rgba(58, 38, 22, 0.22)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const gy = y + 4 + g * 4;
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + 2, w * 0.66, gy - 2, w, gy);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(40, 26, 15, 0.55)";
      ctx.fillRect(0, y + plankHeight - 2, w, 2);
      const jointX = ((row * 173 + 90) % (w - 40)) + 20;
      ctx.fillRect(jointX, y, 2, plankHeight);
    }
  } else if (kind === "fluted-walnut") {
    ctx.fillStyle = "#483121";
    ctx.fillRect(0, 0, w, h);
    const fluteWidth = 16;
    for (let x = 0; x < w; x += fluteWidth) {
      const grad = ctx.createLinearGradient(x, 0, x + fluteWidth, 0);
      grad.addColorStop(0, "#26180f");
      grad.addColorStop(0.35, "#6b4b34");
      grad.addColorStop(0.65, "#563b27");
      grad.addColorStop(1, "#20140c");
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, fluteWidth, h);
    }
  } else if (kind === "linen") {
    ctx.fillStyle = "#eae3d7";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(175, 163, 147, 0.22)";
    ctx.lineWidth = 1;
    for (let i = 0; i < w; i += 6) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(w, i);
      ctx.stroke();
    }
  } else if (kind === "lawn") {
    ctx.fillStyle = "#223322";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 650; i++) {
      const gx = (i * 79) % w;
      const gy = (i * 131) % h;
      ctx.fillStyle = i % 2 === 0 ? "#2b4129" : "#1c2b1c";
      ctx.fillRect(gx, gy, 3, 6);
    }
  } else if (kind === "pool-tile") {
    ctx.fillStyle = "#123442";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      const grad = ctx.createRadialGradient(
        (i * 113) % w,
        (i * 179) % h,
        5,
        (i * 113) % w,
        (i * 179) % h,
        90
      );
      grad.addColorStop(0, "rgba(92, 200, 224, 0.22)");
      grad.addColorStop(1, "rgba(18, 52, 66, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
    drawTileGrid(ctx, w, h, 8, 8, "rgba(11, 34, 44, 0.55)");
  } else {
    ctx.fillStyle = "#e6dfd4";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) {
      const cx = (i * 89) % w;
      const cy = (i * 137) % h;
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 120);
      grad.addColorStop(0, "rgba(255, 250, 242, 0.24)");
      grad.addColorStop(1, "rgba(210, 198, 180, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function getProceduralTexture(
  kind: TextureKind,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const key = `${kind}:${repeatX}x${repeatY}`;
  const existing = textureCache.get(key);
  if (existing) return existing;

  const created = generateTexture(kind, repeatX, repeatY);
  textureCache.set(key, created);
  return created;
}

export function disposeAllProceduralTextures() {
  textureCache.forEach((tex) => tex.dispose());
  textureCache.clear();
}
