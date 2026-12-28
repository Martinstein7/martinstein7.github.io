import { useCallback, useEffect, useRef, useState } from "react";
import type { Cena } from "./cena/Cena";
import type { Postura } from "./cena/cenario";
import { Abertura } from "./componentes/Abertura";
import { Cabecalho } from "./componentes/Cabecalho";
import { Companheiro } from "./componentes/Companheiro";
import { Contato } from "./componentes/Contato";
import { Escolha } from "./componentes/Escolha";
import { Estilo, type Feito } from "./componentes/Estilo";
import { Projetos } from "./componentes/Projetos";
import { Sobre } from "./componentes/Sobre";
import { usePostura } from "./usePostura";

/** A escolha aparece na primeira visita, e não para quem chega por um link direto a uma seção. */
function primeiraVisita() {
  try {
    return !location.hash && !localStorage.getItem("escolheu");
  } catch {
    return !location.hash;
  }
}

export function App() {
  const cena = useRef<Cena | null>(null);
  const { postura, trocar, vestir } = usePostura();
  const [feitos, setFeitos] = useState<ReadonlySet<Feito>>(new Set());

  const [escolhendo, setEscolhendo] = useState(primeiraVisita);

  useEffect(() => {
    document.documentElement.classList.toggle("travada", escolhendo);
  }, [escolhendo]);

  const escolher = (p: Postura) => {
    try {
      localStorage.setItem("escolheu", "sim");
    } catch {
      // navegação privada: a tela volta na próxima visita
    }
    scrollTo({ top: 0, behavior: "instant" });
    vestir(p, () => setEscolhendo(false));
  };

  const marcar = useCallback((f: Feito) => setFeitos((antes) => (antes.has(f) ? antes : new Set(antes).add(f))), []);
  const trocarPostura = useCallback(() => {
    trocar();
    marcar("postura");
  }, [trocar, marcar]);

  return (
    <>
      {escolhendo && <Escolha aoEscolher={escolher} />}
      <div inert={escolhendo}>
        <a className="pular" href="#projetos">Ir para os projetos</a>
        <Cabecalho postura={postura} aoTrocar={trocarPostura} />
        <main>
          <Abertura cena={cena} postura={postura} aoCortar={() => marcar("corte")} />
          <Projetos aoAbrir={marcar} />
          <Sobre />
        </main>
        <Contato aoRever={() => setEscolhendo(true)} />
        <Companheiro cena={cena} postura={postura} />
        <Estilo feitos={feitos} />
      </div>
    </>
  );
}
