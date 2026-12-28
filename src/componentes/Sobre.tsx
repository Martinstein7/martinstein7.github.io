import { STACK, TRAJETORIA } from "../dados";

export function Sobre() {
  return (
    <section className="sobre" id="sobre" aria-labelledby="titulo-sobre">
      <div className="sobre-miolo">
        <div className="sobre-texto">
          <h2 id="titulo-sobre">Vejo um problema, construo o sistema</h2>
          <p>
            Entrei no Klubi como aprendiz de TI e, por iniciativa própria, comecei a construir sistemas internos. Primeiro veio o Portal de Ativos,
            depois o Routine Tracker, até chegar ao Ktalents.
          </p>
          <p>Meu foco é back-end e cibersegurança, e meu próximo passo é trabalhar 100% com desenvolvimento.</p>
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
