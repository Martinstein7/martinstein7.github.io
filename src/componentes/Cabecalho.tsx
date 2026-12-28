import { useEffect, useState } from "react";
import type { Postura } from "../cena/cenario";

type Props = { postura: Postura; aoTrocar: () => void };

export function Cabecalho({ postura, aoTrocar }: Props) {
  // Fora da abertura o botão encolhe, para não cobrir o conteúdo.
  const [compacto, setCompacto] = useState(false);
  useEffect(() => {
    const medir = () => setCompacto(scrollY > innerHeight * 0.6);
    medir();
    addEventListener("scroll", medir, { passive: true });
    return () => removeEventListener("scroll", medir);
  }, []);

  return (
    <header className="cabecalho">
      <nav aria-label="Principal">
        <a href="#projetos">Projetos</a>
        <a href="#sobre">Sobre</a>
        <a href="#contato">Contato</a>
      </nav>
      <button className="troca" data-compacto={compacto} type="button" onClick={aoTrocar} aria-label={`Trocar para a postura ${postura === "azul" ? "vermelha" : "azul"}`}>
        <svg viewBox="0 0 84 40" aria-hidden="true">
          <g className="arma arma-azul">
            <path d="M8 33 32 7M32 33 8 7" />
          </g>
          <g className="arma arma-vermelha">
            <path d="M64 4v8M56 13h16M64 13v23" />
          </g>
        </svg>
        <span>Trocar postura</span>
      </button>
    </header>
  );
}
