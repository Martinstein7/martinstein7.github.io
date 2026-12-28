import { useEffect, useRef, type PointerEvent, type RefObject } from "react";
import { Cena } from "../cena/Cena";
import type { Postura } from "../cena/cenario";

type Props = { cena: RefObject<Cena | null>; postura: Postura; aoCortar: () => void };

export function Abertura({ cena, postura, aoCortar }: Props) {
  const tela = useRef<HTMLCanvasElement>(null);
  const arrastando = useRef(false);

  useEffect(() => {
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inicial = document.documentElement.dataset.postura as Postura;
    const c = new Cena(tela.current!, inicial, parado);
    cena.current = c;
    // Só anima enquanto a abertura está visível.
    const vigia = new IntersectionObserver(([e]) => (e.isIntersecting ? c.iniciar() : c.pausar()));
    vigia.observe(tela.current!);
    return () => {
      vigia.disconnect();
      c.destruir();
      cena.current = null;
    };
  }, [cena]);

  useEffect(() => cena.current?.trocar(postura), [cena, postura]);

  const posicao = (e: PointerEvent) => {
    const caixa = tela.current!.getBoundingClientRect();
    return [e.clientX - caixa.left, e.clientY - caixa.top] as const;
  };

  const soltar = () => {
    if (!arrastando.current) return;
    arrastando.current = false;
    if (cena.current?.soltar()) aoCortar();
  };

  return (
    <section
      className="abertura"
      aria-labelledby="nome"
      onPointerDown={(e) => {
        if (e.button !== 0 || (e.target as Element).closest("a, button")) return;
        arrastando.current = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        cena.current?.arrastar(...posicao(e));
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") cena.current?.olharPara(...posicao(e));
        if (arrastando.current) cena.current?.arrastar(...posicao(e));
      }}
      onPointerUp={soltar}
      onPointerCancel={soltar}
    >
      <canvas ref={tela} aria-hidden="true" />
      <div className="abertura-texto">
        <h1 id="nome">
          <span>Willian</span> <span>Martins</span>
        </h1>
        <p>Dev back-end e full stack. Construo sistemas de ponta a ponta, do banco de dados à tela.</p>
        <div className="acoes">
          <a className="botao" href="#projetos">Ver projetos</a>
          <button
            className="botao botao-vazado"
            type="button"
            onClick={() => {
              cena.current?.cortarSozinho();
              aoCortar();
            }}
          >
            Cortar o cenário
          </button>
        </div>
        <p className="dica">Ou arraste em qualquer ponto da cena.</p>
      </div>
    </section>
  );
}
