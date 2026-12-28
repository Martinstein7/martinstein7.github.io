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

/** Agachado na beirada, com um bastão em cada mão. */
function vigilante(ctx: Ctx, t: number) {
  const cor = CORES.azul;
  const respiro = Math.sin(t * 1.6) * 0.7;
  const quadril: Ponto = [-7, -25];
  const peito: Ponto = [5, -50 + respiro];
  const cabeca: Ponto = [12, -65 + respiro];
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
    ctx.moveTo(de[0] + (ate[0] - de[0]) * 0.36, de[1] + (ate[1] - de[1]) * 0.36);
    ctx.lineTo(...ate);
    ctx.stroke();
  };

  bastao([-27, -33 + respiro], [-52, -48 + respiro]);
  ctx.fillStyle = cor.tinta;
  // perna de trás, braço de trás
  membro(ctx, quadril, 7, [-22, -17], 5);
  membro(ctx, [-22, -17], 4.8, [-15, -2], 3);
  poligono(ctx, [[-18, -4], [-5, -1], [-5, 0], [-19, 0]]);
  membro(ctx, [-1, -52 + respiro], 5, [-17, -46 + respiro], 3.8);
  membro(ctx, [-17, -46 + respiro], 3.6, [-27, -33 + respiro], 2.6);
  // tronco
  membro(ctx, quadril, 7, peito, 9.5);
  // perna da frente
  membro(ctx, quadril, 7.5, [15, -28], 5.6);
  membro(ctx, [15, -28], 5.2, [10, -3], 3);
  poligono(ctx, [[7, -4], [13, -4], [22, -1], [22, 0], [7, 0]]);
  // cabeça e cabelo
  membro(ctx, peito, 4, cabeca, 3.6);
  ctx.beginPath();
  ctx.ellipse(cabeca[0], cabeca[1] - 3, 5.8, 7, 0.25, 0, Math.PI * 2);
  ctx.fill();
  poligono(ctx, [
    [cabeca[0] - 7, cabeca[1] + 1], [cabeca[0] - 10, cabeca[1] - 5], [cabeca[0] - 6, cabeca[1] - 6], [cabeca[0] - 7, cabeca[1] - 12],
    [cabeca[0] - 1, cabeca[1] - 10], [cabeca[0] + 3, cabeca[1] - 14], [cabeca[0] + 5, cabeca[1] - 9], [cabeca[0] + 9, cabeca[1] - 8], [cabeca[0] + 5, cabeca[1] - 4],
  ]);
  // braço da frente, com a faixa que desce do ombro
  const cotovelo: Ponto = [20, -43 + respiro];
  const mao: Ponto = [29, -31 + respiro];
  membro(ctx, [8, -53 + respiro], 5.4, cotovelo, 3.9);
  membro(ctx, cotovelo, 3.7, mao, 2.7);
  ctx.strokeStyle = "#2f8bff";
  ctx.lineWidth = 2.2;
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(-4, -52 + respiro);
  ctx.lineTo(6, -47 + respiro);
  ctx.lineTo(11, -53 + respiro);
  ctx.lineTo(...cotovelo);
  ctx.lineTo(...mao);
  ctx.stroke();
  bastao(mao, [47, -8 + respiro]);
}

/** De pé, casaco ao vento e espada fincada no chão. */
function cacador(ctx: Ctx, t: number) {
  const cor = CORES.vermelha;
  const vento = (i: number) => Math.sin(t * 2.4 - i * 0.75) * (2 + i * 1.15);
  const aba = (lado: number, comprimento: number, largura: number, tom: string) => {
    ctx.fillStyle = tom;
    ctx.beginPath();
    ctx.moveTo(-10 * 1, -54);
    for (let i = 0; i <= 8; i++) {
      const k = i / 8;
      ctx.lineTo(-10 - k * comprimento, -54 + k * largura + vento(i) * 0.7 + lado);
    }
    // barra rasgada
    for (let i = 0; i <= 4; i++) {
      const k = 1 - i / 4;
      const x = -4 - k * comprimento * 0.86;
      ctx.lineTo(x - 3, -20 + k * largura * 0.62 + vento(8 * k) * 0.8 + lado);
      ctx.lineTo(x + 5, -27 + k * largura * 0.62 + vento(8 * k) * 0.8 + lado);
    }
    ctx.lineTo(9, -14);
    ctx.lineTo(9, -54);
    ctx.closePath();
    ctx.fill();
  };
  aba(-3, 62, 12, "#6e0a15");
  aba(4, 46, 24, cor.tinta);

  ctx.fillStyle = cor.tinta;
  membro(ctx, [-4, -46], 6, [-9, -23], 4.6);
  membro(ctx, [-9, -23], 4.6, [-13, -3], 3.4);
  poligono(ctx, [[-17, -5], [-9, -5], [-7, 0], [-21, 0]]);
  membro(ctx, [4, -46], 6, [9, -24], 4.6);
  membro(ctx, [9, -24], 4.6, [11, -3], 3.4);
  poligono(ctx, [[7, -5], [15, -5], [22, 0], [7, 0]]);
  poligono(ctx, [[-14, -80], [14, -80], [16, -72], [9, -50], [11, -26], [3, -34], [-4, -26], [-10, -28], [-9, -50], [-16, -72]]);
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
  membro(ctx, [-13, -76], 4.8, [-22, -62], 3.8);
  membro(ctx, [-22, -62], 3.8, [-10, -52], 2.8);
  membro(ctx, [13, -76], 4.8, [22, -62], 3.8);
  membro(ctx, [22, -62], 3.8, [29, -53], 2.8);
  // espada
  poligono(ctx, [[25.5, -46], [32.5, -46], [32.5, -7], [29, 1], [25.5, -7]]);
  poligono(ctx, [[17, -50], [22, -47], [36, -47], [41, -50], [38, -43], [20, -43]]);
  ctx.fillRect(27.6, -62, 2.8, 16);
  ctx.beginPath();
  ctx.arc(29, -63, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = cor.brilho;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.moveTo(32, -43);
  ctx.lineTo(32, -8);
  ctx.stroke();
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

export function pintarFigura(ctx: Ctx, p: Postura, x: number, y: number, e: number, t: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(e, e);
  (p === "azul" ? vigilante : cacador)(ctx, t);
  ctx.restore();
}
