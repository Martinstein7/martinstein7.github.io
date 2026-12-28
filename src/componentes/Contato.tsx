import { LINKS } from "../dados";

export function Contato({ aoRever }: { aoRever: () => void }) {
  return (
    <footer className="contato" id="contato">
      <h2>Bora conversar?</h2>
      <p>Sobre código, projetos ou jogos. O caminho mais rápido é o LinkedIn.</p>
      <div className="acoes">
        <a className="botao" href={LINKS.linkedin} target="_blank" rel="noreferrer">Chamar no LinkedIn</a>
        <a className="botao botao-vazado" href={LINKS.curriculo} target="_blank" rel="noreferrer">Ver currículo</a>
        <a className="botao botao-vazado" href={LINKS.github} target="_blank" rel="noreferrer">Abrir GitHub</a>
      </div>
      <button type="button" className="rever" onClick={aoRever}>Escolher a postura de novo</button>
    </footer>
  );
}
