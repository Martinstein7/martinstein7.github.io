import { useEffect, useRef } from "react";
import { CORES } from "../cena/cenario";
import { pintarFigura } from "../cena/figuras";

const AVISOS = ["Subindo no telhado", "Afiando a espada", "Escolhendo o lado"];

type Props = { progresso: number; ativo: boolean };

/** Abertura em estilo de jogo: os dois dividem a mesma lua enquanto a linha do corte desce com o progresso. */
export function Carregando({ progresso, ativo }: Props) {
  const tela = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = tela.current!;
    const ctx = canvas.getContext("2d")!;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pedido = 0;

    const desenhar = (agora: number) => {
      const [l, a] = [innerWidth, innerHeight];
      const dpr = Math.min(devicePixelRatio || 1, 1.75);
      const [cl, ca] = [Math.round(l * dpr), Math.round(a * dpr)];
      if (canvas.width !== cl || canvas.height !== ca) [canvas.width, canvas.height] = [cl, ca];
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, l, a);

      const r = Math.min(l * 0.42, a * 0.31);
      const [cx, cy] = [l / 2, a * 0.44];
      const chao = cy + r * 0.72;
      // A mesma inclinação da divisa em estilo.css (--inclina).
      const inclina = l * (l <= 760 ? 0.05 : 0.03);
      const divisa = (y: number) => cx + inclina * (1 - (2 * y) / a);
      const e = r / 100;
      const t = parado ? 0 : agora / 1000;

      for (const lado of [-1, 1]) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(divisa(0), 0);
        ctx.lineTo(lado < 0 ? 0 : l, 0);
        ctx.lineTo(lado < 0 ? 0 : l, chao);
        ctx.lineTo(divisa(chao), chao);
        ctx.clip();
        ctx.fillStyle = CORES[lado < 0 ? "azul" : "vermelha"].lua;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      pintarFigura(ctx, "azul", cx - r * 0.47, chao, e, t);
      // Espelhado, para a capa voar para fora da lua.
      ctx.save();
      ctx.translate(cx + r * 0.42, chao);
      ctx.scale(-1, 1);
      pintarFigura(ctx, "vermelha", 0, 0, e, t);
      ctx.restore();
      if (ativo && !parado) pedido = requestAnimationFrame(desenhar);
    };
    desenhar(performance.now());
    const medir = () => desenhar(performance.now());
    if (parado) addEventListener("resize", medir);
    return () => {
      cancelAnimationFrame(pedido);
      removeEventListener("resize", medir);
    };
  }, [ativo]);

  const aviso = AVISOS[Math.min(AVISOS.length - 1, Math.floor((progresso / 100) * AVISOS.length))];
  return (
    <div className="carregando" role="progressbar" aria-label="Carregando o portfólio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progresso}>
      <canvas ref={tela} aria-hidden="true" />
      <strong>{progresso}%</strong>
      <span>{aviso}</span>
    </div>
  );
}
