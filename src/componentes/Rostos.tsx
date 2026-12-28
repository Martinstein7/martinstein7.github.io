/**
 * Os dois rostos da tela de escolha: Asa Noturna (esquerda/azul) e Dante (direita/vermelho).
 * Ambas as ilustrações compartilham o mesmo enquadramento (olhos, nariz, boca e queixo),
 * para as metades formarem um rosto só na linha do corte.
 */
export function RostoAsaNoturna() {
  return (
    <img
      className="rosto"
      src="/personagens/asa-noturna.png"
      alt=""
      aria-hidden="true"
      width={864}
      height={1152}
      decoding="sync"
      fetchPriority="high"
      draggable={false}
    />
  );
}

export function RostoDante() {
  return (
    <img
      className="rosto"
      src="/personagens/dante.png"
      alt=""
      aria-hidden="true"
      width={864}
      height={1152}
      decoding="sync"
      fetchPriority="high"
      draggable={false}
    />
  );
}
