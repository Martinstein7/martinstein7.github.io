/** Desenho do obby: o bloco pula entre plataformas para fugir da fortaleza. */
export function Cidadela() {
  return (
    <svg className="cidadela" viewBox="0 0 400 250" aria-hidden="true">
      <path className="pedra" d="M0 250V70h18V52h18v18h18V52h18v18h18v180zM300 250V96h16V80h16v16h16V80h16v16h16V80h20v170z" />
      <path className="porta" d="M26 250v-54q0-22 20-30 20 8 20 30v54z" />
      <path className="lava" d="M90 250v-22q18-12 35 0t35 0 35 0 35 0 35 0 35 0v22z" />
      <path className="plataforma" d="M92 168h40v12H92zM158 138h40v12h-40zM224 166h40v12h-40z" />
      <path className="laser" d="M211 0v250" />
      <rect className="bloco" x="-11" y="-22" width="22" height="22" />
    </svg>
  );
}
