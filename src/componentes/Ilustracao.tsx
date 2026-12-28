import type { Projeto } from "../dados";

/** Um desenho simples do que cada sistema faz. As cores vêm da postura. */
export function Ilustracao({ id }: { id: Projeto["id"] }) {
  return (
    <svg className={`ilustracao ilustracao-${id}`} viewBox="0 0 400 260" aria-hidden="true">
      {DESENHOS[id]}
    </svg>
  );
}

const DESENHOS = {
  ktalents: (
    <>
      {[0, 1, 2].map((c) => (
        <rect key={c} className="f2" x={20 + c * 124} y="24" width="112" height="212" />
      ))}
      {[[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]].map(([c, l]) => (
        <g key={`${c}${l}`} transform={`translate(${30 + c * 124} ${36 + l * 62})`}>
          <rect className="f3" width="92" height="52" />
          <circle className="f1" cx="17" cy="19" r="8" />
          <path className="t1" d="M33 16h46M33 25h28M10 40h50" />
        </g>
      ))}
      <g className="cartao-anda">
        <rect className="f1" width="92" height="52" />
        <circle className="f2" cx="17" cy="19" r="8" />
        <path className="t2" d="M33 16h46M33 25h28M10 40h50" />
      </g>
    </>
  ),
  trilho: (
    <>
      <path className="linha-b" d="M20 210H130L210 130V20" />
      <path className="linha-a" d="M20 70H110L200 160H380" />
      {[[50, 70], [110, 70], [200, 160], [270, 160], [350, 160], [70, 210], [210, 60]].map(([x, y]) => (
        <circle key={`${x}-${y}`} className="estacao" cx={x} cy={y} r="10" />
      ))}
      <rect className="trem f1" x="-17" y="-9" width="34" height="18" rx="5" />
    </>
  ),
  portal: (
    <>
      {["livre", "uso", "uso", "vence", "uso", "livre"].map((s, i) => (
        <g key={i} transform={`translate(${24 + (i % 3) * 122} ${34 + Math.floor(i / 3) * 106})`}>
          <rect className="f2" width="108" height="68" />
          <rect className={s === "livre" ? "f3" : "f1"} x="7" y="7" width="94" height="54" opacity={s === "uso" ? 0.55 : 1} />
          <path className="base" d="M-6 72h120l-8 10H2z" />
          {s === "vence" && <path className="pisca t2" d="M54 18v20M54 46v3" />}
        </g>
      ))}
    </>
  ),
  atmus: (
    <>
      {Array.from({ length: 23 }, (_, i) => {
        const h = 30 + Math.abs(Math.sin(i * 0.9) * 95) + Math.abs(Math.cos(i * 0.37) * 70);
        return <rect key={i} className="barra f1" x={22 + i * 15.6} y={130 - h / 2} width="8" height={h} style={{ animationDelay: `${-i * 0.17}s` }} />;
      })}
    </>
  ),
};
