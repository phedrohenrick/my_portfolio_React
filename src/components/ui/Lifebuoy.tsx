// Boia salva-vidas: anel laranja, quatro faixas refletivas e a corda em volta.
// Desenhada em SVG para ficar nítida em qualquer tamanho. viewBox centrado em 0,0.
const R = 12; // raio do meio do anel
const RING = 7; // espessura do anel
const C = 2 * Math.PI * R;
const BAND = 4.6; // comprimento de cada faixa refletiva
// As faixas ficam a 45°, 135°, 225° e 315°; o traço do SVG começa em 0° (3 horas).
const bandOffset = -(C / 8 - BAND / 2);

// Cada laço sai de uma faixa (no aro externo) e faz uma barriga para fora até a faixa seguinte.
const polar = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};
const ROPE = [45, 135, 225, 315]
  .map((d) => `M ${polar(R + RING / 2, d)} Q ${polar(23, d + 45)} ${polar(R + RING / 2, d + 90)}`)
  .join(" ");

const Lifebuoy = ({ size = 38, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="-21 -21 42 42" aria-hidden="true" className={className}>
    {/* corda: quatro laços soltos, presos nas faixas */}
    <path d={ROPE} fill="none" stroke="#a8977a" strokeWidth={2.2} strokeLinecap="round" />
    <path d={ROPE} fill="none" stroke="#f4efe6" strokeWidth={1.2} strokeLinecap="round" />
    {/* anel */}
    <circle r={R} fill="none" stroke="#f28a4e" strokeWidth={RING} />
    {/* sombra interna, para dar volume */}
    <circle r={R - RING / 2 + 0.9} fill="none" stroke="#c9622c" strokeWidth={1.2} opacity={0.55} />
    {/* faixas refletivas */}
    <circle
      r={R}
      fill="none"
      stroke="#dfe7ea"
      strokeWidth={RING}
      strokeDasharray={`${BAND} ${C / 4 - BAND}`}
      strokeDashoffset={bandOffset}
    />
    {/* contorno */}
    <circle r={R + RING / 2} fill="none" stroke="#b8582a" strokeWidth={0.8} />
    <circle r={R - RING / 2} fill="none" stroke="#b8582a" strokeWidth={0.8} />
    {/* brilho */}
    <path d="M -10.5 -6.5 A 12 12 0 0 1 -4 -11.3" fill="none" stroke="#ffffff" strokeWidth={1.4} strokeLinecap="round" opacity={0.45} />
  </svg>
);

export default Lifebuoy;
