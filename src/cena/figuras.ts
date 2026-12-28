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

/** Asa Noturna: silhueta atlética agachada na beirada com bastões de eskrima e o traço azul do uniforme. */
function asaNoturna(ctx: Ctx, t: number, ar: number) {
  const cor = CORES.azul;
  const r = Math.sin(t * 1.6) * 0.65 * (1 - ar);
  const f = Math.sin(t * 2.1) * 0.8;
  const p = (x: number, y: number, ax: number, ay: number) => entre([x, y], [ax, ay], ar);

  const quadril = p(-8, -24, -8, -34);
  const cintura = p(-2, -36 + r * 0.4, -1, -43);
  const peito = p(6, -50 + r, 6, -52);
  const cabeca = p(13, -64 + r, 16, -63);
  const joelhoTras = p(-23, -16, 6, -30);
  const peTras = p(-15, -2, -10, -17);
  const joelhoFrente = p(16, -27, 14, -36);
  const peFrente = p(10, -2.5, 1, -20);
  const cotoveloTras = p(-17, -45 + r, -11, -61);
  const maoTras = p(-28, -33 + r, -21, -72);
  const cotovelo = p(20, -42 + r, 21, -46);
  const mao = p(29, -30 + r, 31, -54);

  const bastao = (de: Ponto, ate: Ponto) => {
    const inicioLuz = entre(de, ate, 0.36);
    ctx.lineCap = "round";
    // halo suave azul elétrico na ponta do bastão
    ctx.strokeStyle = "rgba(47, 139, 255, 0.45)";
    ctx.lineWidth = 5.4;
    ctx.beginPath();
    ctx.moveTo(...inicioLuz);
    ctx.lineTo(...ate);
    ctx.stroke();
    // corpo escuro do bastão
    ctx.strokeStyle = cor.tinta;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(...de);
    ctx.lineTo(...ate);
    ctx.stroke();
    // núcleo energizado azul-claro
    ctx.strokeStyle = cor.brilho;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(...inicioLuz);
    ctx.lineTo(...ate);
    ctx.stroke();
  };

  // bastão de trás
  bastao(maoTras, p(-52, -48 + r, -44, -88));

  ctx.fillStyle = cor.tinta;
  // perna e braço de trás
  membro(ctx, quadril, 6.6, joelhoTras, 4.7);
  membro(ctx, joelhoTras, 4.5, peTras, 2.8);
  pe(ctx, peTras, ar * 0.9, [[-3, -2], [10, 1], [10, 2.2], [-4, 2.2]]);
  membro(ctx, [peito[0] - 6, peito[1] - 2], 4.8, cotoveloTras, 3.6);
  membro(ctx, cotoveloTras, 3.4, maoTras, 2.5);

  // tronco atlético (cintura fina abrindo para peito largo)
  membro(ctx, quadril, 6.4, cintura, 6.0);
  membro(ctx, cintura, 6.2, peito, 9.2);

  // perna da frente
  membro(ctx, quadril, 7.2, joelhoFrente, 5.3);
  membro(ctx, joelhoFrente, 5.0, peFrente, 2.8);
  pe(ctx, peFrente, ar * 0.9, [[-3, -1], [3, -1], [12, 2], [12, 3], [-3, 3]]);

  // pescoço e cabeça esculpida em perfil (sem pontas exageradas)
  membro(ctx, [peito[0] + 1, peito[1] - 2], 3.7, [cabeca[0] - 1, cabeca[1] + 2], 3.2);
  const [cx, cy] = cabeca;
  // crânio + maxilar em perfil olhando para a direita
  ctx.beginPath();
  ctx.moveTo(cx - 5.5, cy - 3);
  ctx.quadraticCurveTo(cx - 5, cy - 11.5, cx + 1.5, cy - 11);
  ctx.quadraticCurveTo(cx + 6.5, cy - 10.5, cx + 6.8, cy - 5.2);
  ctx.lineTo(cx + 7.6, cy - 3.6); // nariz sutil
  ctx.lineTo(cx + 6.4, cy - 2.6);
  ctx.lineTo(cx + 6.2, cy + 0.6); // queixo firme
  ctx.quadraticCurveTo(cx + 3.5, cy + 3.2, cx - 1.5, cy + 2.5);
  ctx.quadraticCurveTo(cx - 5.8, cy + 1.2, cx - 5.5, cy - 3);
  ctx.closePath();
  ctx.fill();

  // cabelo liso/despenteado caído para trás estilo quadrinhos do Dick Grayson
  ctx.beginPath();
  ctx.moveTo(cx + 6.4, cy - 7.8);
  ctx.quadraticCurveTo(cx + 7.5, cy - 12.2, cx + 1.5, cy - 12.6);
  ctx.quadraticCurveTo(cx - 4.8, cy - 13.0, cx - 7.6, cy - 8.2);
  ctx.quadraticCurveTo(cx - 10.5 - f * 0.4, cy - 5.8, cx - 11.8 - f * 0.7, cy - 3.2);
  ctx.quadraticCurveTo(cx - 8.5, cy - 2.8, cx - 7.0, cy - 3.8);
  ctx.quadraticCurveTo(cx - 9.4 - f * 0.5, cy - 1.6, cx - 9.8 - f * 0.6, cy + 0.4);
  ctx.quadraticCurveTo(cx - 6.2, cy + 0.4, cx - 4.4, cy - 2.2);
  ctx.quadraticCurveTo(cx - 2.5, cy - 7.5, cx + 3.5, cy - 8.4);
  ctx.quadraticCurveTo(cx + 6.2, cy - 9.0, cx + 8.6, cy - 7.4); // pequena mecha frontal
  ctx.quadraticCurveTo(cx + 7.0, cy - 7.0, cx + 6.4, cy - 7.8);
  ctx.closePath();
  ctx.fill();

  // lente branca afilada da máscara dominó
  ctx.fillStyle = "#f4f9ff";
  ctx.beginPath();
  ctx.moveTo(cx + 1.0, cy - 5.6);
  ctx.quadraticCurveTo(cx + 3.8, cy - 6.2, cx + 6.0, cy - 5.0);
  ctx.quadraticCurveTo(cx + 3.6, cy - 4.0, cx + 1.0, cy - 5.6);
  ctx.closePath();
  ctx.fill();

  // braço da frente
  ctx.fillStyle = cor.tinta;
  const ombro: Ponto = [peito[0] + 3, peito[1] - 3];
  membro(ctx, ombro, 5.1, cotovelo, 3.7);
  membro(ctx, cotovelo, 3.5, mao, 2.5);

  // emblema estilizado do Asa Noturna integrado ao peito e descendo limpo pelo braço
  ctx.fillStyle = "#2f8bff";
  ctx.beginPath();
  ctx.moveTo(peito[0] - 5.5, peito[1] - 4.5);
  ctx.lineTo(peito[0] + 3.5, peito[1] - 1.5);
  ctx.lineTo(peito[0] + 8.2, peito[1] - 5.2);
  ctx.lineTo(peito[0] + 6.5, peito[1] - 0.5);
  ctx.lineTo(peito[0] + 2.8, peito[1] + 4.2);
  ctx.lineTo(peito[0] - 1.5, peito[1] - 0.8);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#2f8bff";
  ctx.lineWidth = 2.1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(peito[0] + 4.8, peito[1] - 2.6);
  ctx.lineTo(cotovelo[0] + 0.5, cotovelo[1] - 0.5);
  ctx.lineTo(mao[0] - 0.5, mao[1] - 0.5);
  ctx.stroke();

  // bastão da frente
  bastao(mao, p(47, -8 + r, 55, -68));
}

/** Dante: de pé com o casaco vermelho ao vento, Rebellion na mão direita e Ivory na esquerda. */
function dante(ctx: Ctx, t: number, ar: number) {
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
  aba(-3, 64, 12, "#5c0713");
  aba(4, 48, 24, "#9c1220");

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

  // tronco escuro por dentro + casaco vermelho nos ombros e gola alta
  poligono(ctx, [
    [-14, -80], [14, -80], [16, -72], [9, -50],
    [11, -26 - ar * 14], [3, -34 - ar * 6], [-4, -26 - ar * 14], [-10, -28 - ar * 14], [-9, -50], [-16, -72],
  ]);
  ctx.fillStyle = "#8c0f1b";
  poligono(ctx, [[-15, -80], [-5, -79], [-4, -48], [-11, -30 - ar * 12], [-16, -72]]);
  poligono(ctx, [[15, -80], [5, -79], [4, -48], [11, -30 - ar * 12], [16, -72]]);
  poligono(ctx, [[-10, -78], [-8, -90], [-1, -82], [1, -82], [8, -90], [10, -78]]);
  // detalhe sutil do amuleto no peito
  ctx.fillStyle = "#e6192e";
  ctx.beginPath();
  ctx.arc(0, -71, 1.6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = cor.tinta;
  ctx.beginPath();
  ctx.ellipse(0, -92, 5.5, 6.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // cabelo branco-prateado fluido do Dante ao vento
  const f = Math.sin(t * 2.4) * 1.1;
  ctx.beginPath();
  ctx.moveTo(5.6, -91.5);
  ctx.quadraticCurveTo(8.5, -99, 2.5, -102);
  ctx.quadraticCurveTo(-3.5, -104, -7.8, -99.5);
  ctx.quadraticCurveTo(-11.5 - f * 0.6, -98.5, -13.5 - f, -95.5);
  ctx.quadraticCurveTo(-10.5, -95.0, -9.5, -94.2);
  ctx.quadraticCurveTo(-13.5 - f * 0.9, -92.5, -14.8 - f * 1.2, -89.5);
  ctx.quadraticCurveTo(-10.5, -89.8, -8.6, -89.4);
  ctx.quadraticCurveTo(-11.2 - f * 0.8, -86.8, -11.5 - f, -84.2);
  ctx.quadraticCurveTo(-6.8, -85.8, -5.0, -87.5);
  ctx.quadraticCurveTo(-3.8, -93.8, 1.5, -95.6);
  ctx.quadraticCurveTo(2.8, -93.2, 5.6, -91.5);
  ctx.closePath();
  ctx.lineJoin = "round";
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = cor.tinta;
  ctx.stroke();
  ctx.fillStyle = "#fffaf0";
  ctx.fill();

  // braço esquerdo com a pistola Ivory
  const cotoveloE = p(-22, -62, -26, -72);
  const maoE = p(-18, -48, -40, -68);
  ctx.fillStyle = "#8c0f1b";
  membro(ctx, [-13, -76], 4.8, cotoveloE, 3.8);
  membro(ctx, cotoveloE, 3.8, maoE, 2.8);
  ctx.save();
  ctx.translate(...maoE);
  ctx.rotate(ar === 0 ? 0.95 : -0.18);
  ctx.fillStyle = cor.tinta;
  ctx.fillRect(-2, -1, 4.5, 7);
  ctx.fillStyle = "#f4efe8";
  ctx.strokeStyle = cor.tinta;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.rect(-12, -3.5, 14.5, 4);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // braço direito com a espada Rebellion
  const cotoveloD = p(22, -62, 25, -82);
  const mao = p(29, -53, 30, -96);
  ctx.fillStyle = "#8c0f1b";
  membro(ctx, [13, -76], 4.8, cotoveloD, 3.8);
  membro(ctx, cotoveloD, 3.8, mao, 2.8);

  ctx.save();
  ctx.translate(...mao);
  ctx.rotate(ar * 3.9);
  ctx.fillStyle = cor.tinta;
  poligono(ctx, [[-4.2, 8], [4.2, 8], [3.8, 46], [0, 56], [-3.8, 46]]);
  poligono(ctx, [
    [-14.5, 2.5], [-9.5, 7], [-5, 5], [0, 2.5], [5, 5], [9.5, 7], [14.5, 2.5],
    [10.5, 10.5], [6, 9.8], [0, 12], [-6, 9.8], [-10.5, 10.5],
  ]);
  ctx.fillRect(-1.5, -10, 3, 16);
  poligono(ctx, [[0, -14], [3.2, -10], [0, -8], [-3.2, -10]]);
  ctx.strokeStyle = cor.brilho;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(2.4, 12);
  ctx.lineTo(2.2, 46);
  ctx.stroke();
  ctx.fillStyle = "#e8d5c4";
  ctx.beginPath();
  ctx.arc(0, 7.2, 1.9, 0, Math.PI * 2);
  ctx.fill();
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
    poligono(ctx, [
      [x - 70 * e, y], [x - 60 * e, y + 7 * e], [x - 60 * e, y + 46 * e],
      [x - 78 * e, y + 12 * e], [x - 96 * e, y + 10 * e], [x - 88 * e, y + 2 * e],
      [x - 92 * e, y - 7 * e], [x - 80 * e, y - 1 * e],
    ]);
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
  (p === "azul" ? asaNoturna : dante)(ctx, t, ar);
  ctx.restore();
}
