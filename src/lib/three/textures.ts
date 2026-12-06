import * as THREE from "three";

type TextureKind =
  | "calacatta"
  | "nero-marquina"
  | "travertine"
  | "oak-floor"
  | "fluted-walnut"
  | "linen"
  | "venetian-plaster";

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function generateTexture(kind: TextureKind, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const [canvas, ctx] = createCanvas(512);
  const w = canvas.width;
  const h = canvas.height;

  if (kind === "calacatta") {
    ctx.fillStyle = "#f4f0e8";
    ctx.fillRect(0, 0, w, h);

    // Subtle warm cloudy undertones
    for (let i = 0; i < 14; i++) {
      const grad = ctx.createRadialGradient(
        (i * 97) % w,
        (i * 151) % h,
        10,
        (i * 97) % w,
        (i * 151) % h,
        160
      );
      grad.addColorStop(0, "rgba(218, 206, 188, 0.25)");
      grad.addColorStop(1, "rgba(244, 240, 232, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    // Gold and warm grey marble veining
    for (let v = 0; v < 12; v++) {
      ctx.beginPath();
      let x = (v * 63) % w;
      let y = 0;
      ctx.moveTo(x, y);
      while (y < h) {
        y += 18;
        x += Math.sin(y * 0.025 + v) * 16 + (v % 2 === 0 ? 5 : -4);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 3 === 0 ? "rgba(185, 152, 95, 0.42)" : "rgba(135, 128, 120, 0.32)";
      ctx.lineWidth = v % 3 === 0 ? 2.2 : 1.4;
      ctx.stroke();
    }
  } else if (kind === "nero-marquina") {
    ctx.fillStyle = "#161514";
    ctx.fillRect(0, 0, w, h);

    for (let v = 0; v < 10; v++) {
      ctx.beginPath();
      let x = 0;
      let y = (v * 57) % h;
      ctx.moveTo(x, y);
      while (x < w) {
        x += 16;
        y += Math.cos(x * 0.02 + v * 1.3) * 14 + 3;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle =
        v % 4 === 0 ? "rgba(214, 182, 118, 0.45)" : "rgba(242, 238, 232, 0.55)";
      ctx.lineWidth = v % 4 === 0 ? 1.8 : 1.1;
      ctx.stroke();
    }
  } else if (kind === "travertine") {
    ctx.fillStyle = "#dfd5c5";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      const alpha = 0.04 + (Math.sin(y * 0.14) + 1) * 0.05;
      ctx.fillStyle = y % 6 === 0 ? `rgba(170,153,128,${alpha})` : `rgba(245,238,225,${alpha})`;
      ctx.fillRect(0, y, w, 2);
    }
  } else if (kind === "oak-floor") {
    ctx.fillStyle = "#8a6846";
    ctx.fillRect(0, 0, w, h);
    const plankHeight = 64;
    for (let row = 0; row < h / plankHeight; row++) {
      const y = row * plankHeight;
      const shade = (row % 3) * 8 - 8;
      ctx.fillStyle = `rgb(${136 + shade}, ${102 + shade}, ${69 + shade})`;
      ctx.fillRect(0, y, w, plankHeight - 2);

      // Wood grain lines
      for (let g = 0; g < 14; g++) {
        ctx.strokeStyle = "rgba(62, 42, 24, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        const gy = y + 4 + g * 4;
        ctx.moveTo(0, gy);
        ctx.bezierCurveTo(w * 0.33, gy + 2, w * 0.66, gy - 2, w, gy);
        ctx.stroke();
      }
      // Plank seam
      ctx.fillStyle = "rgba(42, 28, 16, 0.55)";
      ctx.fillRect(0, y + plankHeight - 2, w, 2);
      const jointX = ((row * 173 + 90) % (w - 40)) + 20;
      ctx.fillRect(jointX, y, 2, plankHeight);
    }
  } else if (kind === "fluted-walnut") {
    ctx.fillStyle = "#4b3423";
    ctx.fillRect(0, 0, w, h);
    const fluteWidth = 16;
    for (let x = 0; x < w; x += fluteWidth) {
      const grad = ctx.createLinearGradient(x, 0, x + fluteWidth, 0);
      grad.addColorStop(0, "#2b1c12");
      grad.addColorStop(0.35, "#6b4c35");
      grad.addColorStop(0.65, "#593e2a");
      grad.addColorStop(1, "#23170e");
      ctx.fillStyle = grad;
      ctx.fillRect(x, 0, fluteWidth, h);
    }
  } else if (kind === "linen") {
    ctx.fillStyle = "#ebe4d8";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(180, 168, 152, 0.22)";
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
  } else {
    // venetian-plaster
    ctx.fillStyle = "#e8e0d3";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 24; i++) {
      const cx = (i * 89) % w;
      const cy = (i * 137) % h;
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 120);
      grad.addColorStop(0, "rgba(255, 250, 242, 0.22)");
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
