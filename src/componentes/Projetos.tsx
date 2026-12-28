import { useState } from "react";
import { PROJETOS, type Projeto } from "../dados";
import type { Feito } from "./Estilo";
import { Cidadela } from "./Cidadela";
import { Previa } from "./Previa";

export function Projetos({ aoAbrir }: { aoAbrir: (id: Feito) => void }) {
  const [abertos, setAbertos] = useState<Projeto["id"][]>([]);

  return (
    <section className="projetos" id="projetos" aria-labelledby="titulo-projetos">
      <h2 id="titulo-projetos">Projetos</h2>
      <ul>
        {PROJETOS.map((p) => {
          const ativo = abertos.includes(p.id);
          return (
            <li key={p.id} className="projeto" data-aberto={ativo}>
              <h3>
                <button
                  type="button"
                  aria-expanded={ativo}
                  aria-controls={`detalhe-${p.id}`}
                  onClick={() => {
                    setAbertos((antes) => (ativo ? antes.filter((id) => id !== p.id) : [...antes, p.id]));
                    if (!ativo) aoAbrir(p.id);
                  }}
                >
                  <span className="projeto-nome">{p.nome}</span>
                  <span className="projeto-frase">{p.frase}</span>
                  <span className="projeto-stack">{p.stack.join(", ")}</span>
                  <span className="projeto-sinal" aria-hidden="true" />
                </button>
              </h3>
              <div className="projeto-detalhe" id={`detalhe-${p.id}`} inert={!ativo}>
                <div className="projeto-dobra">
                  <div className="projeto-miolo">
                    {p.telas ? <Previa nome={p.nome} telas={p.telas} /> : <Cidadela />}
                    <div>
                      <p className="projeto-resumo">{p.resumo}</p>
                      <ul>
                        {p.pontos.map((ponto) => (
                          <li key={ponto}>{ponto}</li>
                        ))}
                      </ul>
                      {p.link && (
                        <a className="botao" href={p.link} target="_blank" rel="noreferrer">
                          Ver código do {p.nome}
                        </a>
                      )}
                      {p.aviso && <p className="aviso">{p.aviso}</p>}
                    </div>
                  </div>
                  <div className="projeto-historia">
                    {p.detalhes.map((d) => (
                      <section key={d.titulo}>
                        <h4>{d.titulo}</h4>
                        <p>{d.texto}</p>
                      </section>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
