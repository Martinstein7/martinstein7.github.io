import { useEffect, useRef, useState } from "react";
import type { Postura } from "../cena/cenario";
import { RostoAsaNoturna, RostoDante } from "./Rostos";

type Props = { aoEscolher: (p: Postura) => void };

const ESPERA_MINIMA = 1100;
const ESPERA_MAXIMA = 3000;
const SAIDA = 420;

const dormir = (ms: number) => new Promise((ok) => setTimeout(ok, ms));

/** Tela de entrada: o corte se desenha enquanto as fontes carregam e vira a divisa entre os dois rostos. */
export function Escolha({ aoEscolher }: Props) {
  const [fase, setFase] = useState<"carregando" | "escolha" | "saindo">("carregando");
  const [lado, setLado] = useState<Postura | null>(null);
  const azul = useRef<HTMLButtonElement>(null);
  const vermelha = useRef<HTMLButtonElement>(null);
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    let vivo = true;
    const fontes = Promise.all([document.fonts.load('800 40px "Big Shoulders Variable"'), document.fonts.load('700 40px "Grenze Gotisch Variable"')]).catch(() => {});
    const imagens = Promise.all(
      ["/personagens/asa-noturna.png", "/personagens/dante.png"].map(
        (src) =>
          new Promise<void>((ok) => {
            const img = new Image();
            img.onload = () => ok();
            img.onerror = () => ok();
            img.src = src;
          }),
      ),
    );
    const pronto = Promise.all([fontes, imagens, dormir(semMovimento ? 0 : ESPERA_MINIMA)]);
    Promise.race([pronto, dormir(ESPERA_MAXIMA)]).then(() => vivo && setFase("escolha"));
    return () => {
      vivo = false;
    };
  }, [semMovimento]);

  useEffect(() => {
    if (fase !== "escolha") return;
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") azul.current?.focus();
      if (e.key === "ArrowRight") vermelha.current?.focus();
    };
    addEventListener("keydown", teclas);
    return () => removeEventListener("keydown", teclas);
  }, [fase]);

  const escolher = (p: Postura) => {
    if (fase === "saindo") return;
    setLado(p);
    setFase("saindo");
    setTimeout(() => aoEscolher(p), semMovimento ? 0 : SAIDA);
  };

  const opcao = (p: Postura, ref: typeof azul, nome: string) => (
    <button
      ref={ref}
      type="button"
      className={`opcao opcao-${p}`}
      onClick={() => escolher(p)}
      onPointerEnter={(e) => e.pointerType === "mouse" && fase === "escolha" && setLado(p)}
      onPointerLeave={() => fase === "escolha" && setLado(null)}
      onFocus={(e) => fase === "escolha" && e.currentTarget.matches(":focus-visible") && setLado(p)}
      onBlur={() => fase === "escolha" && setLado(null)}
    >
      <strong>{nome}</strong>
    </button>
  );

  return (
    <div className="escolha" role="dialog" aria-modal="true" aria-labelledby="titulo-escolha" data-fase={fase} data-lado={lado ?? undefined}>
      <div className="lados">
        <div className="lado lado-azul">
          <RostoAsaNoturna />
        </div>
        <div className="lado lado-vermelho">
          <RostoDante />
        </div>
        <div className="divisa" />
      </div>
      <div className="opcoes" inert={fase === "carregando"}>
        {opcao("azul", azul, "Azul")}
        {opcao("vermelha", vermelha, "Vermelho")}
      </div>
      <h2 id="titulo-escolha">Escolha seu estilo</h2>
      <button type="button" className="pular-escolha" onClick={() => escolher(document.documentElement.dataset.postura as Postura)}>
        Pular
      </button>
    </div>
  );
}
