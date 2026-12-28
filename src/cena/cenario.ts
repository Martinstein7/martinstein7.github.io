export type Postura = "azul" | "vermelha";

/** Sorteio com semente, para o cenário sair igual em todo carregamento. */
export function sorteio(semente: number) {
  let s = semente;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const CORES = {
  azul: { topo: "#071c57", base: "#2f7be0", lua: "#e9f3ff", camadas: ["#1c58b8", "#103a8a", "#071f55"], tinta: "#040d26", brilho: "#8fe3ff" },
  vermelha: { topo: "#5c0713", base: "#d3202c", lua: "#f7e6cc", camadas: ["#a81722", "#7c0d19", "#4d0610"], tinta: "#1c0307", brilho: "#ffd08a" },
} as const;

type Ctx = CanvasRenderingContext2D;

export function novaTela(l: number, a: number): [HTMLCanvasElement, Ctx] {
  const tela = document.createElement("canvas");
  tela.width = Math.max(1, Math.round(l));
  tela.height = Math.max(1, Math.round(a));
  return [tela, tela.getContext("2d")!];
}

export function pintarCeu(ctx: Ctx, l: number, a: number, p: Postura, lua: { x: number; y: number; r: number }) {
  const cor = CORES[p];
  const g = ctx.createLinearGradient(0, 0, 0, a);
  g.addColorStop(0, cor.topo);
  g.addColorStop(1, cor.base);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, l, a);
  ctx.fillStyle = cor.lua;
  ctx.beginPath();
  ctx.arc(lua.x, lua.y, lua.r, 0, Math.PI * 2);
  ctx.fill();
}

/** Fileira de prédios com antenas, caixas-d'água e janelas acesas. */
function cidade(ctx: Ctx, l: number, a: number, chao: number, escala: number, cor: string, luz: CanvasGradient, r: () => number) {
  let x = -20;
  while (x < l + 20) {
    const w = (38 + r() * 66) * escala;
    const h = (70 + r() * r() * 270) * escala;
    const y = chao - h;
    ctx.fillStyle = cor;
    ctx.fillRect(x, y, w + 1, a - y);
    const tipo = r();
    if (tipo < 0.3) {
      ctx.fillRect(x + w * 0.2, y - 16 * escala, w * 0.6, 17 * escala);
      ctx.fillRect(x + w * 0.48, y - 66 * escala, 2.5 * escala, 52 * escala);
    } else if (tipo < 0.5) {
      const cx = x + w * 0.5;
      ctx.fillRect(cx - 11 * escala, y - 14 * escala, 2 * escala, 15 * escala);
      ctx.fillRect(cx + 9 * escala, y - 14 * escala, 2 * escala, 15 * escala);
      ctx.fillRect(cx - 13 * escala, y - 34 * escala, 26 * escala, 21 * escala);
      ctx.beginPath();
      ctx.moveTo(cx - 15 * escala, y - 34 * escala);
      ctx.lineTo(cx, y - 44 * escala);
      ctx.lineTo(cx + 15 * escala, y - 34 * escala);
      ctx.fill();
    } else if (tipo < 0.65) {
      ctx.beginPath();
      ctx.moveTo(x, y + 1);
      ctx.lineTo(x + w, y - 34 * escala);
      ctx.lineTo(x + w, y + 1);
      ctx.fill();
    }
    ctx.fillStyle = luz;
    const passo = 11 * escala;
    for (let jy = y + 12 * escala; jy < chao; jy += passo * 1.5)
      for (let jx = x + 7 * escala; jx < x + w - 8 * escala; jx += passo)
        if (r() < 0.13) ctx.fillRect(jx, jy, 4 * escala, 7 * escala);
    x += w + (r() < 0.25 ? 10 * escala : 0);
  }
}

function arco(ctx: Ctx, cx: number, base: number, w: number, h: number) {
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, base);
  ctx.lineTo(cx - w / 2, base - h * 0.5);
  ctx.quadraticCurveTo(cx - w / 2, base - h * 0.85, cx, base - h);
  ctx.quadraticCurveTo(cx + w / 2, base - h * 0.85, cx + w / 2, base - h * 0.5);
  ctx.lineTo(cx + w / 2, base);
  ctx.fill();
}

function torre(ctx: Ctx, x: number, w: number, topo: number, a: number, e: number) {
  const agulha = w * 2.3;
  ctx.fillRect(x, topo, w, a - topo);
  ctx.beginPath();
  ctx.moveTo(x - 4 * e, topo + 1);
  ctx.lineTo(x + w / 2, topo - agulha);
  ctx.lineTo(x + w + 4 * e, topo + 1);
  ctx.fill();
  const cx = x + w / 2;
  ctx.fillRect(cx - 1.2 * e, topo - agulha - 15 * e, 2.4 * e, 20 * e);
  ctx.fillRect(cx - 5 * e, topo - agulha - 10 * e, 10 * e, 2.4 * e);
  for (const px of [x, x + w]) {
    ctx.beginPath();
    ctx.moveTo(px - 5 * e, topo + 14 * e);
    ctx.lineTo(px, topo - 26 * e);
    ctx.lineTo(px + 5 * e, topo + 14 * e);
    ctx.fill();
  }
}

/** Cidade gótica: torres com agulha, naves com rosácea e janelas em ogiva. */
function gotica(ctx: Ctx, l: number, a: number, chao: number, escala: number, cor: string, luz: CanvasGradient, r: () => number) {
  let x = -30;
  while (x < l + 30) {
    const e = escala;
    ctx.fillStyle = cor;
    if (r() < 0.45) {
      const w = (30 + r() * 24) * e;
      const topo = chao - (110 + r() * 170) * e;
      torre(ctx, x, w, topo, a, e);
      ctx.fillStyle = luz;
      if (r() < 0.75) arco(ctx, x + w / 2, topo + 48 * e, w * 0.26, 32 * e);
      if (r() < 0.4) arco(ctx, x + w / 2, topo + 104 * e, w * 0.26, 32 * e);
      x += w;
    } else {
      const w = (90 + r() * 80) * e;
      const topo = chao - (60 + r() * 70) * e;
      ctx.fillRect(x, topo, w + 1, a - topo);
      ctx.beginPath();
      ctx.moveTo(x - 3 * e, topo + 1);
      ctx.lineTo(x + w / 2, topo - w * 0.55);
      ctx.lineTo(x + w + 3 * e, topo + 1);
      ctx.fill();
      if (r() < 0.6) {
        const cy = topo - w * 0.12;
        const raio = w * 0.13;
        ctx.fillStyle = luz;
        ctx.beginPath();
        ctx.arc(x + w / 2, cy, raio, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = cor;
        ctx.lineWidth = 1.8 * e;
        for (let i = 0; i < 4; i++) {
          const an = (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(x + w / 2 - Math.cos(an) * raio, cy - Math.sin(an) * raio);
          ctx.lineTo(x + w / 2 + Math.cos(an) * raio, cy + Math.sin(an) * raio);
          ctx.stroke();
        }
      }
      ctx.fillStyle = luz;
      for (let i = 1; i < 5; i++) if (r() < 0.35) arco(ctx, x + (w * i) / 5, topo + 58 * e, w * 0.07, 38 * e);
      x += w;
    }
  }
}

/** Três camadas pré-desenhadas; a cena só as desloca a cada quadro. */
export function pintarCamadas(l: number, a: number, p: Postura): HTMLCanvasElement[] {
  const cor = CORES[p];
  const porte = Math.min(1.25, Math.max(0.7, a / 820));
  return cor.camadas.map((tom, i) => {
    const [tela, ctx] = novaTela(l * 1.08, a);
    const r = sorteio(p === "azul" ? 41 + i * 97 : 13 + i * 71);
    const chao = a * (0.8 + i * 0.09);
    const escala = porte * (0.72 + i * 0.22);
    const desenhar = p === "azul" ? cidade : gotica;
    // As luzes nascem apagadas à esquerda, onde fica o texto.
    const luz = ctx.createLinearGradient(tela.width * 0.3, 0, tela.width * 0.55, 0);
    luz.addColorStop(0, tom);
    luz.addColorStop(1, i === 0 ? cor.base : cor.brilho);
    desenhar(ctx, tela.width, a, chao, escala, tom, luz, r);
    return tela;
  });
}
