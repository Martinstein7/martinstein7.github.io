import { useEffect, useState } from "react";
import { LINKS } from "../dados";

export function Contato({ aoRever }: { aoRever: () => void }) {
  const [copia, setCopia] = useState<"" | "feita" | "falhou">("");

  useEffect(() => {
    if (!copia) return;
    const volta = setTimeout(() => setCopia(""), 2500);
    return () => clearTimeout(volta);
  }, [copia]);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopia("feita");
    } catch {
      setCopia("falhou");
    }
  };

  return (
    <footer className="contato" id="contato">
      <h2>Bora conversar?</h2>
      <p>Sobre código, projetos ou jogos. Me chama no WhatsApp, no LinkedIn ou por e-mail.</p>
      <div className="email">
        <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
        <button type="button" onClick={copiar}>
          <span role="status">{copia === "feita" ? "E-mail copiado" : copia === "falhou" ? "Selecione e copie" : "Copiar e-mail"}</span>
        </button>
      </div>
      <div className="acoes">
        <a className="botao" href={LINKS.linkedin} target="_blank" rel="noreferrer">Chamar no LinkedIn</a>
        <a className="botao" href={LINKS.whatsapp} target="_blank" rel="noreferrer">WhatsApp (11) 98901-1585</a>
        <a className="botao botao-vazado" href={LINKS.curriculo} target="_blank" rel="noreferrer">Ver currículo</a>
        <a className="botao botao-vazado" href={LINKS.github} target="_blank" rel="noreferrer">Abrir GitHub</a>
      </div>
      <button type="button" className="rever" onClick={aoRever}>Escolher o estilo de novo</button>
    </footer>
  );
}
