import { useRef, useState } from "react";
import type { Projeto } from "../dados";

/** Telas do projeto: uma grande, as outras como miniatura. Clicar amplia. */
export function Previa({ nome, telas }: { nome: string; telas: NonNullable<Projeto["telas"]> }) {
  const [atual, setAtual] = useState(0);
  const ampliada = useRef<HTMLDialogElement>(null);
  const tela = telas[atual];

  return (
    <div className="previa">
      <button type="button" className="previa-tela" onClick={() => ampliada.current?.showModal()} aria-label={`Ampliar: ${tela.legenda}`}>
        <img src={tela.src} alt={`${nome}: ${tela.legenda}`} width="1280" height="800" loading="lazy" />
      </button>
      <div className="previa-opcoes">
        {telas.length > 1 ? (
          telas.map((t, i) => (
            <button key={t.src} type="button" aria-pressed={i === atual} onClick={() => setAtual(i)}>
              {t.legenda}
            </button>
          ))
        ) : (
          <p>{tela.legenda}</p>
        )}
      </div>
      <dialog ref={ampliada} className="ampliada" aria-label={`${nome}: ${tela.legenda}`} onClick={() => ampliada.current?.close()}>
        <img src={tela.src} alt={`${nome}: ${tela.legenda}`} width="1280" height="800" loading="lazy" />
        <button type="button" className="botao">Fechar</button>
      </dialog>
    </div>
  );
}
