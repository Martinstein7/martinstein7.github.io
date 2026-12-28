import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Postura } from "../cena/cenario";
import { Carregando } from "./Carregando";
import { Cartela } from "./Cartela";
import { RostoAsaNoturna, RostoDante } from "./Rostos";

type Props = { aoEscolher: (p: Postura) => void };

const ESPERA_MINIMA = 2600;
const ESPERA_REVER = 700;
const ESPERA_MAXIMA = 10000;
const RESPIRO = 260;
const SAIDA = 420;

let jaCarregou = false;

/** Tela de entrada: depois da cartela com o nome, o corte desce com o carregamento e vira a divisa entre os dois rostos. */
export function Escolha({ aoEscolher }: Props) {
  const [fase, setFase] = useState<"carregando" | "escolha" | "saindo">("carregando");
  const [progresso, setProgresso] = useState(0);
  const [lado, setLado] = useState<Postura | null>(null);
  const azul = useRef<HTMLButtonElement>(null);
  const vermelha = useRef<HTMLButtonElement>(null);
  const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [cartela, setCartela] = useState(!semMovimento && !jaCarregou);
  const arquivos = useRef(0);

  // Os arquivos já vão carregando por trás da cartela.
  useEffect(() => {
    let vivo = true;
    const itens: Promise<unknown>[] = [
      document.fonts.load('800 40px "Big Shoulders Variable"'),
      document.fonts.load('700 40px "Grenze Gotisch Variable"'),
      ...["/personagens/asa-noturna.png", "/personagens/dante.png"].map((src) => {
        const img = new Image();
        img.src = src;
        return img.decode();
      }),
    ];
    let prontos = 0;
    // Um arquivo que falhar conta como pronto: a escolha funciona sem ele.
    itens.forEach((item) =>
      item.catch(() => {}).then(() => {
        if (vivo) arquivos.current = ++prontos / itens.length;
      }),
    );
    return () => {
      vivo = false;
    };
  }, []);

  useEffect(() => {
    if (cartela) return;
    const inicio = performance.now();
    const minima = semMovimento ? 0 : jaCarregou ? ESPERA_REVER : ESPERA_MINIMA;
    let pedido = 0;
    let espera = 0;
    // O número mostra o que estiver mais atrasado: os arquivos ou o tempo da abertura.
    const passo = () => {
      const passou = performance.now() - inicio;
      const carregados = passou > ESPERA_MAXIMA ? 1 : arquivos.current;
      const k = Math.min(carregados, minima ? passou / minima : 1);
      setProgresso((antes) => Math.max(antes, Math.floor(k * 100)));
      if (k < 1) {
        pedido = requestAnimationFrame(passo);
        return;
      }
      jaCarregou = true;
      espera = setTimeout(() => setFase((f) => (f === "carregando" ? "escolha" : f)), semMovimento ? 0 : RESPIRO);
    };
    pedido = requestAnimationFrame(passo);
    return () => {
      cancelAnimationFrame(pedido);
      clearTimeout(espera);
    };
  }, [semMovimento, cartela]);

  useEffect(() => {
    if (fase !== "escolha") return;
    const teclas = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") azul.current?.focus();
      if (e.key === "ArrowRight") vermelha.current?.focus();
    };
    addEventListener("keydown", teclas);
    return () => removeEventListener("keydown", teclas);
  }, [fase]);

  const escolher = (p: Postura) => {
    if (fase === "saindo") return;
    setLado(p);
    setFase("saindo");
    setTimeout(() => aoEscolher(p), semMovimento ? 0 : SAIDA);
  };

  const opcao = (p: Postura, ref: typeof azul, nome: string) => (
    <button
      ref={ref}
      type="button"
      className={`opcao opcao-${p}`}
      onClick={() => escolher(p)}
      onPointerEnter={(e) => e.pointerType === "mouse" && fase === "escolha" && setLado(p)}
      onPointerLeave={() => fase === "escolha" && setLado(null)}
      onFocus={(e) => fase === "escolha" && e.currentTarget.matches(":focus-visible") && setLado(p)}
      onBlur={() => fase === "escolha" && setLado(null)}
    >
      <strong>{nome}</strong>
    </button>
  );

  return (
    <div className="escolha" role="dialog" aria-modal="true" aria-labelledby="titulo-escolha" data-fase={fase} data-lado={lado ?? undefined} style={{ "--carga": `${progresso}%` } as CSSProperties}>
      <Carregando progresso={progresso} ativo={fase === "carregando"} />
      <div className="lados">
        <div className="lado lado-azul">
          <RostoAsaNoturna />
        </div>
        <div className="lado lado-vermelho">
          <RostoDante />
        </div>
        <div className="divisa" />
      </div>
      <div className="opcoes" inert={fase === "carregando"}>
        {opcao("azul", azul, "Azul")}
        {opcao("vermelha", vermelha, "Vermelho")}
      </div>
      {cartela && <Cartela aoTerminar={() => setCartela(false)} />}
      <h2 id="titulo-escolha">Escolha seu estilo</h2>
      <button type="button" className="pular-escolha" onClick={() => escolher(document.documentElement.dataset.postura as Postura)}>
        Pular
      </button>
    </div>
  );
}
