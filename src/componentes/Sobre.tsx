import { STACK, TRAJETORIA } from "../dados";

export function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="titulo-sobre">
      <div className="sobre-miolo">
        <div className="sobre-texto">
          <h2 id="titulo-sobre">Vejo um problema, construo o sistema</h2>
          <p>O que eu mais gosto é de desenvolver e de cibersegurança.</p>
          <p>
            No Klubi, me apresentaram dois projetos e eu decidi seguir com eles: o Portal de Ativos, que organiza os equipamentos da empresa, e o
            Ktalents, que cuida do recrutamento.
          </p>
          <p>
            Por conta própria, criei o Trilho, para estudar qualquer tema, o Janela, para planejar viagens, e o Atmus, que transforma um clima em
            playlist.
          </p>
          <p>
            Fora do trabalho, estou me aventurando em um jogo na Unity com C# e brinco de fazer outro no Roblox. Asa Noturna e Devil May Cry explicam o
            resto do site.
          </p>
          <h3>Com o que eu trabalho</h3>
          <p className="stack">{STACK.join(", ")}</p>
        </div>
        <ol className="trajetoria" aria-label="Trajetória">
          {TRAJETORIA.map((t) => (
            <li key={t.onde}>
              <strong>{t.onde}</strong>
              <span>{t.oque}</span>
              <time>{t.quando}</time>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
