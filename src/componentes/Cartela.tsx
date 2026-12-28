import { useEffect, useState } from "react";

const ESPERA_FONTE = 1500;

/** Cartela de abertura, como em filme: o nome surge devagar, fica um instante e some. */
export function Cartela({ aoTerminar }: { aoTerminar: () => void }) {
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    // Só começa com a fonte certa, para o nome não trocar de letra no meio.
    const comecar = () => setPronta(true);
    const limite = setTimeout(comecar, ESPERA_FONTE);
    document.fonts.load('500 40px "Big Shoulders Variable"').then(comecar, comecar);
    return () => clearTimeout(limite);
  }, []);

  return (
    <div className="cartela" data-pronta={pronta} onClick={aoTerminar} onAnimationEnd={(e) => e.target === e.currentTarget && aoTerminar()}>
      <p className="cartela-nome">Willian Martins</p>
      <p className="cartela-papel">Martinstein, dev full stack</p>
    </div>
  );
}
