import { useEffect, useRef, type RefObject } from "react";
import type { Cena } from "../cena/Cena";
import { CORES, novaTela, type Postura } from "../cena/cenario";
import { pintarFigura } from "../cena/figuras";

type Props = { cena: RefObject<Cena | null>; postura: Postura };

const DURACAO_SALTO = 1000;
const suave = (k: number) => k * k * (3 - 2 * k);
const limitar = (k: number) => Math.min(1, Math.max(0, k));

/** Desenha a figura com um contorno claro, para a silhueta escura não sumir no fundo escuro. */
function criarContorno() {
  const [figura, f] = novaTela(1, 1);
  const [borda, b] = novaTela(1, 1);
  return (ctx: CanvasRenderingContext2D, dpr: number, p: Postura, x: number, y: number, e: number, t: number, ar: number, giro: number, forca: number) => {
    const meio = 135 * e; // cabe a figura inteira em qualquer giro
    const lado = Math.ceil(meio * 2 * dpr);
    // As telas só crescem: redimensionar a cada quadro custa caro.
    for (const c of [figura, borda]) if (c.width < lado) c.width = c.height = lado;
    f.setTransform(1, 0, 0, 1, 0, 0);
    f.clearRect(0, 0, figura.width, figura.height);
    f.setTransform(dpr, 0, 0, dpr, 0, 0);
    pintarFigura(f, p, meio, meio + 46 * e, e, t, ar, giro);

    b.globalCompositeOperation = "copy";
    b.drawImage(figura, 0, 0);
    b.globalCompositeOperation = "source-in";
    b.fillStyle = CORES[p].lua;
    b.fillRect(0, 0, borda.width, borda.height);

    const [ox, oy, l] = [x - meio, y - 46 * e - meio, lado / dpr];
    const grossura = Math.max(1.3, 1.5 * e);
    ctx.globalAlpha = forca;
    for (let i = 0; i < 12 && forca > 0; i++) {
      const an = (i / 12) * Math.PI * 2;
      ctx.drawImage(borda, 0, 0, lado, lado, ox + Math.cos(an) * grossura, oy + Math.sin(an) * grossura, l, l);
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(figura, 0, 0, lado, lado, ox, oy, l, l);
  };
}

/**
 * O personagem fora da abertura: salta do telhado quando a página começa a descer,
 * pousa em cima da nota de estilo e acompanha a rolagem. No topo, salta de volta.
 */
export function Companheiro({ cena, postura }: Props) {
  const tela = useRef<HTMLCanvasElement>(null);
  const posturaAtual = useRef(postura);
  posturaAtual.current = postura;

  useEffect(() => {
    const canvas = tela.current!;
    const ctx = canvas.getContext("2d")!;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const contornar = criarContorno();
    let k = 0; // 0 = no telhado, 1 = na nota de estilo
    let embalo = 0; // reação de quem já pousou à rolagem rápida
    let antes = performance.now();
    let rolagem = scrollY;
    let medida = "";
    let pedido = 0;

    const passo = (agora: number) => {
      pedido = requestAnimationFrame(passo);
      const dt = Math.min(50, agora - antes);
      antes = agora;
      const alvo = scrollY > innerHeight * 0.1 ? 1 : 0;
      const sentido = Math.sign(alvo - k);
      k = parado ? alvo : Math.min(1, Math.max(0, k + (sentido * dt) / DURACAO_SALTO));
      const velocidade = Math.abs(scrollY - rolagem) / Math.max(1, dt);
      rolagem = scrollY;
      const pressa = k === 1 && !parado ? Math.min(1, velocidade / 2.5) : 0;
      embalo += (pressa - embalo) * (1 - Math.exp(-dt / (pressa > embalo ? 90 : 220)));

      const palco = cena.current;
      palco?.mostrarFigura(k === 0);
      canvas.hidden = k === 0;
      const nota = document.querySelector(".estilo button")?.getBoundingClientRect();
      if (k === 0 || !palco || !nota) return;

      const pequeno = innerWidth < 760;
      const fim = { x: nota.left + nota.width / 2, y: nota.top + 2, e: pequeno ? 0.62 : 1.05 };

      // Em voo a tela cobre a janela; pousado, só a área em volta da nota.
      const voando = k < 1;
      const lado = 230 * fim.e;
      const caixa = voando ? { x: 0, y: 0, l: innerWidth, a: innerHeight } : { x: Math.round(fim.x - lado / 2), y: Math.round(fim.y - lado * 0.85), l: Math.round(lado), a: Math.round(lado) };
      const dpr = Math.min(devicePixelRatio || 1, voando ? 1.25 : 2);
      const chave = [caixa.x, caixa.y, caixa.l, caixa.a, dpr].join();
      if (chave !== medida) {
        medida = chave;
        canvas.width = Math.round(caixa.l * dpr);
        canvas.height = Math.round(caixa.a * dpr);
        canvas.style.cssText = `left:${caixa.x}px;top:${caixa.y}px;width:${caixa.l}px;height:${caixa.a}px`;
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, -caixa.x * dpr, -caixa.y * dpr);

      const s = suave(k);
      const ini = palco.figura();
      const x = ini.x + (fim.x - ini.x) * s;
      const arco = Math.sin(Math.PI * k);
      // Rolagem rápida tira o telhado da tela: o salto então entra pela borda de cima.
      const iniY = Math.max(0, ini.y);
      const altura = innerHeight * 0.24 * limitar(iniY / (innerHeight * 0.6));
      const y = iniY + (fim.y - iniY) * s - arco * altura - embalo * 8 * fim.e;
      const e = ini.e + (fim.e - ini.e) * s;
      const azul = posturaAtual.current === "azul";
      // A lua cresce atrás dele na descida e pousa junto.
      const lua = suave(limitar((k - 0.45) / 0.45));
      if (lua) {
        ctx.fillStyle = CORES[posturaAtual.current].lua;
        ctx.beginPath();
        ctx.arc(x, y + embalo * 8 * fim.e - 46 * e, 58 * fim.e * lua, 0, Math.PI * 2);
        ctx.fill();
      }
      const noAr = Math.min(1, arco * 1.7);
      const giro = azul ? s * Math.PI * 2 : arco * 0.3;
      contornar(ctx, dpr, posturaAtual.current, x, y, e, parado ? 0 : agora / 1000, noAr, voando ? giro : embalo * 0.1, limitar(k / 0.2));
    };
    pedido = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(pedido);
  }, [cena]);

  return <canvas ref={tela} className="companheiro" aria-hidden="true" hidden />;
}
