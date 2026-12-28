import { CORES, type Postura } from "./cenario";

type Ctx = CanvasRenderingContext2D;
type Ponto = [number, number];

/** Membro que afina de uma ponta à outra. */
function membro(ctx: Ctx, [x1, y1]: Ponto, r1: number, [x2, y2]: Ponto, r2: number) {
  const an = Math.atan2(y2 - y1, x2 - x1);
  ctx.beginPath();
  ctx.arc(x1, y1, r1, an + Math.PI / 2, an - Math.PI / 2);
  ctx.arc(x2, y2, r2, an - Math.PI / 2, an + Math.PI / 2);
  ctx.closePath();
  ctx.fill();
}

function poligono(ctx: Ctx, pontos: Ponto[]) {
  ctx.beginPath();
  pontos.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fill();
}

/** Ponto entre a pose parada e a pose no ar. */
const entre = ([x1, y1]: Ponto, [x2, y2]: Ponto, k: number): Ponto => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];

function pe(ctx: Ctx, [x, y]: Ponto, giro: number, pontos: Ponto[]) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(giro);
  poligono(ctx, pontos);
  ctx.restore();
}

/** Agachado na beirada, com um bastão em cada mão. No ar, encolhe para a cambalhota. */
function vigilante(ctx: Ctx, t: number, ar: number) {
  const cor = CORES.azul;
  const r = Math.sin(t * 1.6) * 0.7 * (1 - ar);
  const p = (x: number, y: number, ax: number, ay: number) => entre([x, y], [ax, ay], ar);
  const quadril = p(-7, -25, -8, -34);
  const peito = p(5, -50 + r, 6, -52);
  const cabeca = p(12, -65 + r, 16, -64);
  const joelhoTras = p(-22, -17, 6, -30);
  const peTras = p(-15, -2, -10, -17);
  const joelhoFrente = p(15, -28, 14, -36);
  const peFrente = p(10, -3, 1, -20);
  const cotoveloTras = p(-17, -46 + r, -11, -62);
  const maoTras = p(-27, -33 + r, -21, -72);
  const cotovelo = p(20, -43 + r, 21, -46);
  const mao = p(29, -31 + r, 31, -54);
  const bastao = (de: Ponto, ate: Ponto) => {
    ctx.lineCap = "round";
    ctx.strokeStyle = cor.tinta;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(...de);
    ctx.lineTo(...ate);
    ctx.stroke();
    ctx.strokeStyle = cor.brilho;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(...entre(de, ate, 0.36));
    ctx.lineTo(...ate);
    ctx.stroke();
  };

  bastao(maoTras, p(-52, -48 + r, -44, -88));
  ctx.fillStyle = cor.tinta;
  // perna de trás, braço de trás
  membro(ctx, quadril, 7, joelhoTras, 5);
  membro(ctx, joelhoTras, 4.8, peTras, 3);
  pe(ctx, peTras, ar * 0.9, [[-3, -2], [10, 1], [10, 2], [-4, 2]]);
  membro(ctx, [peito[0] - 6, peito[1] - 2], 5, cotoveloTras, 3.8);
  membro(ctx, cotoveloTras, 3.6, maoTras, 2.6);
  // tronco
  membro(ctx, quadril, 7, peito, 9.5);
  // perna da frente
  membro(ctx, quadril, 7.5, joelhoFrente, 5.6);
  membro(ctx, joelhoFrente, 5.2, peFrente, 3);
  pe(ctx, peFrente, ar * 0.9, [[-3, -1], [3, -1], [12, 2], [12, 3], [-3, 3]]);
  // cabeça e cabelo
  membro(ctx, peito, 4, cabeca, 3.6);
  const [cx, cy] = cabeca;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 3, 5.8, 7, 0.25, 0, Math.PI * 2);
  ctx.fill();
  poligono(ctx, [
    [cx - 7, cy + 1], [cx - 10, cy - 5], [cx - 6, cy - 6], [cx - 7, cy - 12],
    [cx - 1, cy - 10], [cx + 3, cy - 14], [cx + 5, cy - 9], [cx + 9, cy - 8], [cx + 5, cy - 4],
  ]);
  // braço da frente, com a faixa que desce do ombro
  const ombro: Ponto = [peito[0] + 3, peito[1] - 3];
  membro(ctx, ombro, 5.4, cotovelo, 3.9);
  membro(ctx, cotovelo, 3.7, mao, 2.7);
  ctx.strokeStyle = "#2f8bff";
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(peito[0] - 9, peito[1] - 2);
  ctx.lineTo(peito[0] + 1, peito[1] + 3);
  ctx.lineTo(peito[0] + 6, peito[1] - 3);
  ctx.lineTo(...cotovelo);
  ctx.lineTo(...mao);
  ctx.stroke();
  bastao(mao, p(47, -8 + r, 55, -68));
}

/** De pé, casaco ao vento e espada fincada no chão. No ar, a espada sobe e o casaco abre. */
function cacador(ctx: Ctx, t: number, ar: number) {
  const cor = CORES.vermelha;
  const p = (x: number, y: number, ax: number, ay: number) => entre([x, y], [ax, ay], ar);
  const vento = (i: number) => Math.sin(t * (2.4 + ar * 5) - i * 0.75) * (2 + i * 1.15);
  const aba = (lado: number, comprimento: number, largura: number, tom: string) => {
    const sobe = ar * 44;
    ctx.fillStyle = tom;
    ctx.beginPath();
    ctx.moveTo(-10, -54);
    for (let i = 0; i <= 8; i++) {
      const k = i / 8;
      ctx.lineTo(-10 - k * comprimento, -54 + k * largura + vento(i) * 0.7 + lado - k * k * sobe);
    }
    // barra rasgada
    for (let i = 0; i <= 4; i++) {
      const k = 1 - i / 4;
      const x = -4 - k * comprimento * 0.86;
      const y = k * largura * 0.62 + vento(8 * k) * 0.8 + lado - (0.25 + k * 0.75) * sobe * 0.8;
      ctx.lineTo(x - 3, -20 + y);
      ctx.lineTo(x + 5, -27 + y);
    }
    ctx.lineTo(9, -14 - sobe * 0.4);
    ctx.lineTo(9, -54);
    ctx.closePath();
    ctx.fill();
  };
  aba(-3, 62, 12, "#6e0a15");
  aba(4, 46, 24, cor.tinta);

  ctx.fillStyle = cor.tinta;
  const joelhoE = p(-9, -23, -13, -32);
  const peE = p(-13, -3, -24, -17);
  const joelhoD = p(9, -24, 16, -38);
  const peD = p(11, -3, 13, -16);
  membro(ctx, [-4, -46], 6, joelhoE, 4.6);
  membro(ctx, joelhoE, 4.6, peE, 3.4);
  pe(ctx, peE, ar * 0.9, [[-4, -2], [4, -2], [6, 3], [-8, 3]]);
  membro(ctx, [4, -46], 6, joelhoD, 4.6);
  membro(ctx, joelhoD, 4.6, peD, 3.4);
  pe(ctx, peD, ar * 0.5, [[-4, -2], [4, -2], [11, 3], [-4, 3]]);
  poligono(ctx, [[-14, -80], [14, -80], [16, -72], [9, -50], [11, -26 - ar * 14], [3, -34 - ar * 6], [-4, -26 - ar * 14], [-10, -28 - ar * 14], [-9, -50], [-16, -72]]);
  // gola alta
  poligono(ctx, [[-9, -78], [-7, -90], [0, -82], [7, -90], [9, -78]]);
  ctx.beginPath();
  ctx.ellipse(0, -92, 5.6, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // cabelo claro, com contorno escuro para destacar da lua
  const f = Math.sin(t * 2.4) * 1.2;
  ctx.beginPath();
  ctx.moveTo(5.5, -91);
  ctx.quadraticCurveTo(8.5, -99, 3, -102);
  ctx.quadraticCurveTo(-3, -104.5, -7, -100);
  ctx.lineTo(-13 - f, -100);
  ctx.lineTo(-9, -96);
  ctx.lineTo(-15 - f * 1.4, -92);
  ctx.lineTo(-9, -91);
  ctx.lineTo(-13 - f, -85);
  ctx.lineTo(-5, -87);
  ctx.quadraticCurveTo(-4, -94, 1, -96);
  ctx.quadraticCurveTo(2, -93, 5.5, -91);
  ctx.closePath();
  ctx.lineJoin = "round";
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = cor.tinta;
  ctx.stroke();
  ctx.fillStyle = "#fffaf0";
  ctx.fill();
  ctx.fillStyle = cor.tinta;
  // braço da cintura e braço da espada
  const cotoveloE = p(-22, -62, -25, -70);
  const cotoveloD = p(22, -62, 25, -82);
  const mao = p(29, -53, 30, -96);
  membro(ctx, [-13, -76], 4.8, cotoveloE, 3.8);
  membro(ctx, cotoveloE, 3.8, p(-10, -52, -36, -62), 2.8);
  membro(ctx, [13, -76], 4.8, cotoveloD, 3.8);
  membro(ctx, cotoveloD, 3.8, mao, 2.8);
  // espada, desenhada a partir da mão
  ctx.save();
  ctx.translate(...mao);
  ctx.rotate(ar * 3.9);
  poligono(ctx, [[-3.5, 7], [3.5, 7], [3.5, 46], [0, 54], [-3.5, 46]]);
  poligono(ctx, [[-12, 3], [-7, 6], [7, 6], [12, 3], [9, 10], [-9, 10]]);
  ctx.fillRect(-1.4, -9, 2.8, 16);
  ctx.beginPath();
  ctx.arc(0, -10, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = cor.brilho;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(3, 10);
  ctx.lineTo(3, 45);
  ctx.stroke();
  ctx.restore();
}

/** Beirada onde a figura fica: laje de prédio ou parapeito gótico. */
export function pintarBeirada(ctx: Ctx, p: Postura, x: number, y: number, e: number, l: number, a: number) {
  ctx.fillStyle = CORES[p].tinta;
  if (p === "azul") {
    ctx.fillRect(x - 74 * e, y, l, 9 * e);
    ctx.fillRect(x - 66 * e, y + 8 * e, l, a);
    ctx.fillStyle = CORES.azul.camadas[1];
    for (let i = 0; i < 40; i++) ctx.fillRect(x - 66 * e + (i * 30 + 12) * e, y + 26 * e, 12 * e, 22 * e);
  } else {
    ctx.fillRect(x - 70 * e, y, l, 7 * e);
    ctx.fillRect(x - 60 * e, y + 6 * e, l, a);
    poligono(ctx, [[x - 70 * e, y], [x - 60 * e, y + 7 * e], [x - 60 * e, y + 46 * e], [x - 78 * e, y + 12 * e], [x - 96 * e, y + 10 * e], [x - 88 * e, y + 2 * e], [x - 92 * e, y - 7 * e], [x - 80 * e, y - 1 * e]]);
    ctx.fillStyle = CORES.vermelha.camadas[1];
    for (let i = 0; i < 40; i++) {
      const cx = x - 60 * e + (i * 26 + 16) * e;
      ctx.beginPath();
      ctx.moveTo(cx - 7 * e, y + 56 * e);
      ctx.lineTo(cx - 7 * e, y + 34 * e);
      ctx.quadraticCurveTo(cx - 6 * e, y + 24 * e, cx, y + 18 * e);
      ctx.quadraticCurveTo(cx + 6 * e, y + 24 * e, cx + 7 * e, y + 34 * e);
      ctx.lineTo(cx + 7 * e, y + 56 * e);
      ctx.fill();
    }
  }
}

/** `ar` vai de 0 (parado) a 1 (no ar); `giro` roda o corpo em torno do quadril. */
export function pintarFigura(ctx: Ctx, p: Postura, x: number, y: number, e: number, t: number, ar = 0, giro = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(e, e);
  if (giro) {
    ctx.translate(0, -42);
    ctx.rotate(giro);
    ctx.translate(0, 42);
  }
  (p === "azul" ? vigilante : cacador)(ctx, t, ar);
  ctx.restore();
}
