import { useState } from "react";
import { LINKS, PROJETOS, type Projeto } from "../dados";

export type Feito = "postura" | "corte" | Projeto["id"];

const NOTAS = [
  ["D", "Discreto"],
  ["C", "Curioso"],
  ["B", "Brabo"],
  ["A", "Afiado"],
  ["S", "Sinistro"],
  ["SS", "Sem dó"],
  ["SSS", "Sem limites"],
] as const;

const DESAFIOS: { id: Feito; texto: string }[] = [
  { id: "postura", texto: "Trocar de postura" },
  { id: "corte", texto: "Cortar o cenário" },
  ...PROJETOS.map((p) => ({ id: p.id, texto: `Abrir o ${p.nome}` })),
];

/** Nota de estilo da visita: sobe conforme a pessoa explora o site. */
export function Estilo({ feitos }: { feitos: ReadonlySet<Feito> }) {
  const [aberto, setAberto] = useState(false);
  const completo = feitos.size === DESAFIOS.length;
  // SSS só com tudo feito, seja qual for o número de projetos.
  const posicao = Math.ceil((feitos.size / DESAFIOS.length) * (NOTAS.length - 1));
  const [nota, nome] = NOTAS[completo ? NOTAS.length - 1 : Math.min(NOTAS.length - 2, posicao)];

  return (
    <aside className="estilo" aria-label="Nota de estilo">
      {aberto && (
        <div className="estilo-lista" id="estilo-lista">
          <ul>
            {DESAFIOS.map((d) => (
              <li key={d.id} data-feito={feitos.has(d.id)}>
                {d.texto}
                <span className="so-leitor">{feitos.has(d.id) ? " (feito)" : " (falta)"}</span>
              </li>
            ))}
          </ul>
          {completo && (
            <p>
              Você viu tudo. <a href={LINKS.linkedin} target="_blank" rel="noreferrer">Me chama no LinkedIn</a>.
            </p>
          )}
        </div>
      )}
      <button type="button" aria-expanded={aberto} aria-controls="estilo-lista" onClick={() => setAberto(!aberto)}>
        <span key={nota} className="estilo-nota">{nota}</span>
        <span className="estilo-nome" role="status">{nome}</span>
      </button>
    </aside>
  );
}
