import { STACK } from "../dados";

export function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="titulo-sobre">
      <div className="sobre-miolo">
        <div className="sobre-texto">
          <h2 id="titulo-sobre">Vejo um problema, construo o sistema</h2>
          <p>O que eu mais gosto é de desenvolver e de cibersegurança.</p>
          <p>
            No trabalho, me apresentaram dois projetos e eu decidi seguir com eles: o Portal de Ativos, que organiza os equipamentos da empresa, e o
            Ktalents, que cuida do recrutamento.
          </p>
          <p>
            Por conta própria, criei o Trilho, para estudar qualquer tema, o Janela, para planejar viagens, e o Atmus, que transforma um clima em
            playlist.
          </p>
          <p>
            Fora do trabalho, estou me aventurando em um jogo na Unity com C# e brinco de fazer outro no Roblox.
          </p>
          <p>E o motivo do site ser nesse estilo? Ele foi inspirado em coisas que gosto e nos meus personagens favoritos.</p>
        </div>
        <div className="sobre-lado">
          <h3>Com o que eu trabalho</h3>
          <ul className="tecnologias">
            {STACK.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <h3>Formação</h3>
          <p>Ciência da Computação na UNIP, até dezembro de 2028</p>
        </div>
      </div>
    </section>
  );
}
