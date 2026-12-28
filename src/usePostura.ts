import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Postura } from "./cena/cenario";

const FUNDO = { azul: "#0b2f86", vermelha: "#8c0f1b" };

export function usePostura() {
  const [postura, setPostura] = useState<Postura>(() => (document.documentElement.dataset.postura === "vermelha" ? "vermelha" : "azul"));

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", FUNDO[postura]);
    try {
      localStorage.setItem("postura", postura);
    } catch {
      // navegação privada: a escolha só vale para esta visita
    }
  }, [postura]);

  /** `junto` roda na mesma virada de página, por baixo do corte. */
  const vestir = useCallback((nova: Postura, junto?: () => void) => {
    const aplicar = () => {
      document.documentElement.dataset.postura = nova;
      flushSync(() => {
        setPostura(nova);
        junto?.();
      });
    };
    const semMovimento = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // O corte em si é o CSS de ::view-transition; sem suporte, a troca é direta.
    if (document.startViewTransition && !semMovimento) document.startViewTransition(aplicar);
    else aplicar();
  }, []);

  const trocar = useCallback(() => vestir(document.documentElement.dataset.postura === "azul" ? "vermelha" : "azul"), [vestir]);

  return { postura, trocar, vestir };
}
