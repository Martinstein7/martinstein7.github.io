import { useEffect, useRef, type RefObject } from "react";
import type { Cena } from "../cena/Cena";
import { CORES, type Postura } from "../cena/cenario";
import { pintarFigura } from "../cena/figuras";

type Props = { cena: RefObject<Cena | null>; postura: Postura };

const DURACAO_SALTO = 1000;
const suave = (k: number) => k * k * (3 - 2 * k);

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
    let k = 0; // 0 = no telhado, 1 = na nota de estilo
    let ar = 0;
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
      ar += (pressa - ar) * (pressa > ar ? 0.2 : 0.07);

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
      const y = ini.y + (fim.y - ini.y) * s - arco * innerHeight * 0.24 - ar * 20 * fim.e;
      const e = ini.e + (fim.e - ini.e) * s;
      const azul = posturaAtual.current === "azul";
      // Uma lua atrás dele no pouso, para a silhueta aparecer também no fundo escuro.
      const lua = suave(Math.max(0, (k - 0.6) / 0.4));
      if (lua) {
        ctx.fillStyle = CORES[posturaAtual.current].lua;
        ctx.beginPath();
        ctx.arc(fim.x, fim.y - 46 * fim.e, 58 * fim.e * lua, 0, Math.PI * 2);
        ctx.fill();
      }
      const noAr = Math.max(Math.min(1, arco * 1.7), ar);
      const giro = azul ? s * Math.PI * 2 : arco * 0.3;
      pintarFigura(ctx, posturaAtual.current, x, y, e, parado ? 0 : agora / 1000, noAr, voando ? giro : ar * 0.12);
    };
    pedido = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(pedido);
  }, [cena]);

  return <canvas ref={tela} className="companheiro" aria-hidden="true" hidden />;
}
