import { useCallback, useRef, useState } from "react";
import type { Cena } from "./cena/Cena";
import { Abertura } from "./componentes/Abertura";
import { Cabecalho } from "./componentes/Cabecalho";
import { Companheiro } from "./componentes/Companheiro";
import { Contato } from "./componentes/Contato";
import { Estilo, type Feito } from "./componentes/Estilo";
import { Projetos } from "./componentes/Projetos";
import { Sobre } from "./componentes/Sobre";
import { usePostura } from "./usePostura";

export function App() {
  const cena = useRef<Cena | null>(null);
  const { postura, trocar } = usePostura();
  const [feitos, setFeitos] = useState<ReadonlySet<Feito>>(new Set());

  const marcar = useCallback((f: Feito) => setFeitos((antes) => (antes.has(f) ? antes : new Set(antes).add(f))), []);
  const trocarPostura = useCallback(() => {
    trocar();
    marcar("postura");
  }, [trocar, marcar]);

  return (
    <>
      <a className="pular" href="#projetos">Ir para os projetos</a>
      <Cabecalho postura={postura} aoTrocar={trocarPostura} />
      <main>
        <Abertura cena={cena} postura={postura} aoCortar={() => marcar("corte")} />
        <Projetos aoAbrir={marcar} />
        <Sobre />
      </main>
      <Contato />
      <Companheiro cena={cena} postura={postura} />
      <Estilo feitos={feitos} />
    </>
  );
}
