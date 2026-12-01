// Reglas visuales de la tarjeta compartidas entre Astro (SSR) y el generador (navegador).
export const GW: Record<number, string> = { 6: '48%', 8: '62%', 10: '76%', 12: '88%' };
export function cardVars(color: string, sellos: number): string {
  const claro = color.toLowerCase() === '#ffe800';
  return [
    `--c:${color}`,
    `--t:${claro ? '#1c1c1c' : '#fff'}`,
    `--p:${claro ? '#fff' : '#ffe800'}`,
    `--c2:${claro ? '#1c1c1c' : color}`,
    `--p2:${claro ? '#ffe80088' : color + '22'}`,
    `--cols:${sellos / 2}`,
    `--gw:${GW[sellos]}`,
  ].join(';');
}
