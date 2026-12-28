import { CORES, novaTela, pintarCamadas, pintarCeu, sorteio, type Postura } from "./cenario";
import { pintarBeirada, pintarFigura } from "./figuras";

type Corte = { x1: number; y1: number; x2: number; y2: number; inicio: number };

const DURACAO_CORTE = 900;

/** Cenário da abertura: camadas com paralaxe, partículas, figura e cortes. */
export class Cena {
  private ctx: CanvasRenderingContext2D;
  private l = 0;
  private a = 0;
  private dpr = 1;
  private fundo!: HTMLCanvasElement;
  private camadas: HTMLCanvasElement[] = [];
  private quadro!: HTMLCanvasElement;
  private quadroCtx!: CanvasRenderingContext2D;
  private particulas: { x: number; y: number; v: number; t: number }[] = [];
  private mira = { x: 0, y: 0 };
  private olhar = { x: 0, y: 0 };
  private rastro: { x: number; y: number }[] = [];
  private cortes: Corte[] = [];
  private comFigura = true;
  private pedido = 0;
  private observador: ResizeObserver;

  constructor(private tela: HTMLCanvasElement, private postura: Postura, private parado: boolean) {
    this.ctx = tela.getContext("2d")!;
    const r = sorteio(7);
    this.particulas = Array.from({ length: 90 }, () => ({ x: r(), y: r(), v: 0.5 + r(), t: r() * 6 }));
    this.medir();
    this.observador = new ResizeObserver(() => this.medir());
    this.observador.observe(tela);
  }

  private medir() {
    const caixa = this.tela.getBoundingClientRect();
    if (!caixa.width || !caixa.height) return;
    this.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.l = caixa.width;
    this.a = caixa.height;
    this.tela.width = Math.round(this.l * this.dpr);
    this.tela.height = Math.round(this.a * this.dpr);
    [this.quadro, this.quadroCtx] = novaTela(this.tela.width, this.tela.height);
    this.preparar();
    this.desenhar(performance.now());
  }

  private get pose() {
    const estreito = this.l < 760;
    const e = estreito ? Math.min(this.l / 210, this.a / 330) : Math.min(this.a / 235, this.l / 380);
    return { x: this.l * (estreito ? 0.62 : 0.76), y: this.a * (estreito ? 0.86 : 0.83), e };
  }

  private preparar() {
    const { x, y, e } = this.pose;
    const [fundo, ctx] = novaTela(this.l * this.dpr, this.a * this.dpr);
    ctx.scale(this.dpr, this.dpr);
    pintarCeu(ctx, this.l, this.a, this.postura, { x: x + 8 * e, y: y - 78 * e, r: 70 * e });
    this.fundo = fundo;
    this.camadas = pintarCamadas(this.l * this.dpr, this.a * this.dpr, this.postura);
  }

  trocar(p: Postura) {
    if (p === this.postura) return;
    this.postura = p;
    this.cortes = [];
    this.preparar();
    this.desenhar(performance.now());
  }

  /** Onde a figura está agora, em coordenadas da janela. */
  figura() {
    const caixa = this.tela.getBoundingClientRect();
    const { x, y, e } = this.pose;
    return { x: caixa.left + x - this.olhar.x * 34, y: caixa.top + y, e };
  }

  /** Some com a figura enquanto ela acompanha a página fora do cenário. */
  mostrarFigura(sim: boolean) {
    if (sim === this.comFigura) return;
    this.comFigura = sim;
    this.desenhar(performance.now());
  }

  olharPara(x: number, y: number) {
    this.mira = { x: x / this.l - 0.5, y: y / this.a - 0.5 };
  }

  arrastar(x: number, y: number) {
    this.rastro.push({ x, y });
    if (this.rastro.length > 40) this.rastro.shift();
  }

  /** Fecha o arrasto. Devolve true se ele foi longo o bastante para cortar. */
  soltar(): boolean {
    const [de, ate] = [this.rastro[0], this.rastro.at(-1)];
    this.rastro = [];
    if (!de || !ate || Math.hypot(ate.x - de.x, ate.y - de.y) < 70) return false;
    this.cortar(de.x, de.y, ate.x, ate.y);
    return true;
  }

  cortarSozinho() {
    const { x, y, e } = this.pose;
    const lado = Math.random() < 0.5 ? 1 : -1;
    const alt = (Math.random() - 0.5) * 30 * e;
    this.cortar(x - 80 * e * lado, y - 95 * e + alt, x + 80 * e * lado, y - 20 * e + alt);
  }

  private cortar(x1: number, y1: number, x2: number, y2: number) {
    // Prolonga a linha até sair da tela: o corte divide a cena inteira.
    const d = Math.hypot(x2 - x1, y2 - y1) || 1;
    const f = (this.l + this.a) / d;
    const [dx, dy] = [(x2 - x1) * f, (y2 - y1) * f];
    this.cortes = [...this.cortes.slice(-2), { x1: x1 - dx, y1: y1 - dy, x2: x2 + dx, y2: y2 + dy, inicio: performance.now() }];
    if (this.parado) {
      // Sem movimento: só mostra a linha do corte por um instante.
      this.desenhar(performance.now());
      setTimeout(() => this.desenhar(performance.now()), DURACAO_CORTE);
    }
  }

  iniciar() {
    if (this.parado || this.pedido) return;
    const passo = (agora: number) => {
      this.desenhar(agora);
      this.pedido = requestAnimationFrame(passo);
    };
    this.pedido = requestAnimationFrame(passo);
  }

  pausar() {
    cancelAnimationFrame(this.pedido);
    this.pedido = 0;
  }

  destruir() {
    this.pausar();
    this.observador.disconnect();
  }

  private desenhar(agora: number) {
    if (!this.l) return;
    const t = this.parado ? 0 : agora / 1000;
    const { l, a, dpr, quadroCtx: q } = this;
    this.olhar.x += (this.mira.x - this.olhar.x) * 0.06;
    this.olhar.y += (this.mira.y - this.olhar.y) * 0.06;

    q.setTransform(1, 0, 0, 1, 0, 0);
    q.drawImage(this.fundo, 0, 0);
    this.camadas.forEach((c, i) => {
      const folga = c.width - this.quadro.width;
      q.drawImage(c, -folga / 2 - this.olhar.x * folga * (0.3 + i * 0.35), -this.olhar.y * dpr * (3 + i * 5));
    });
    q.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.pintarParticulas(q, t);
    const { x, y, e } = this.pose;
    const px = x - this.olhar.x * 34;
    pintarBeirada(q, this.postura, px, y, e, l, a);
    if (this.comFigura) pintarFigura(q, this.postura, px, y, e, t);

    const ctx = this.ctx;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.quadro, 0, 0);
    this.cortes = this.cortes.filter((c) => agora - c.inicio < DURACAO_CORTE);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const c of this.cortes) this.pintarCorte(ctx, c, agora);
    this.pintarRastro(ctx);
  }

  private pintarParticulas(q: CanvasRenderingContext2D, t: number) {
    const { l, a } = this;
    if (this.postura === "azul") {
      q.strokeStyle = "rgba(200,232,255,.42)";
      q.lineWidth = 1;
      q.beginPath();
      for (const p of this.particulas) {
        const y = ((p.y + t * p.v * 0.95) % 1.1) * a;
        const x = (((p.x - t * p.v * 0.05) % 1) + 1) % 1 * l;
        q.moveTo(x, y);
        q.lineTo(x - 2.5, y + 15 * p.v);
      }
      q.stroke();
    } else {
      q.fillStyle = CORES.vermelha.brilho;
      for (const p of this.particulas.slice(0, 55)) {
        const k = (((p.y - t * p.v * 0.055) % 1) + 1) % 1;
        const x = ((((p.x - t * 0.02 * p.v) % 1) + 1) % 1) * l + Math.sin(t + p.t) * 12;
        q.globalAlpha = Math.min(1, k * 1.4) * (0.55 + 0.45 * Math.sin(t * 3 + p.t));
        q.fillRect(x, k * a, 2.2 * p.v, 2.2 * p.v);
      }
      q.globalAlpha = 1;
    }
  }

  /** Separa as duas metades do quadro ao longo do corte e as junta de novo. */
  private pintarCorte(ctx: CanvasRenderingContext2D, c: Corte, agora: number) {
    const { l, a } = this;
    const k = (agora - c.inicio) / DURACAO_CORTE;
    const vao = k < 0.12 ? k / 0.12 : Math.pow(1 - (k - 0.12) / 0.88, 3);
    const d = Math.hypot(c.x2 - c.x1, c.y2 - c.y1);
    const [ux, uy] = [(c.x2 - c.x1) / d, (c.y2 - c.y1) / d];
    const [nx, ny] = [-uy, ux];
    const longe = l + a;
    if (!this.parado && c === this.cortes.at(-1)) {
      for (const s of [1, -1]) {
        ctx.save();
        ctx.translate(nx * s * 9 * vao + ux * s * 16 * vao, ny * s * 9 * vao + uy * s * 16 * vao);
        ctx.beginPath();
        ctx.moveTo(c.x1, c.y1);
        ctx.lineTo(c.x2, c.y2);
        ctx.lineTo(c.x2 + nx * s * longe, c.y2 + ny * s * longe);
        ctx.lineTo(c.x1 + nx * s * longe, c.y1 + ny * s * longe);
        ctx.clip();
        ctx.drawImage(this.quadro, 0, 0, l, a);
        ctx.restore();
      }
    }
    ctx.strokeStyle = CORES[this.postura].lua;
    ctx.globalAlpha = Math.min(1, (1 - k) * 2);
    ctx.lineWidth = 1 + 17 * vao;
    ctx.beginPath();
    ctx.moveTo(c.x1, c.y1);
    ctx.lineTo(c.x2, c.y2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  private pintarRastro(ctx: CanvasRenderingContext2D) {
    const r = this.rastro;
    if (r.length < 2) return;
    ctx.strokeStyle = CORES[this.postura].lua;
    ctx.lineCap = "round";
    for (let i = 1; i < r.length; i++) {
      ctx.lineWidth = (i / r.length) * 6;
      ctx.beginPath();
      ctx.moveTo(r[i - 1].x, r[i - 1].y);
      ctx.lineTo(r[i].x, r[i].y);
      ctx.stroke();
    }
  }
}
