import { STACK, TRAJETORIA } from "../dados";

export function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="titulo-sobre">
      <div className="sobre-miolo">
        <div className="sobre-texto">
          <h2 id="titulo-sobre">Vejo um problema, construo o sistema</h2>
          <p>
            No Klubi, vi processos que davam trabalho demais e, por iniciativa própria, comecei a construir sistemas para resolvê-los. Primeiro veio o
            Portal de Ativos, depois o Routine Tracker, até chegar ao Ktalents.
          </p>
          <p>Meu foco é back-end e cibersegurança, e gosto de cuidar do projeto inteiro, do banco de dados à tela.</p>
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
