// Gráfico SVG determinístico: manequins da vitrine por estado.

import { resumoDemo } from "./demo.ts";

export function graficoSvg(): string {
  const r = resumoDemo();
  const barras: Array<[string, number, string]> = [
    ["prontas", r.prontas, "#2f9e44"],
    ["buildando", r.buildando, "#1971c2"],
    ["expirando", r.expirando, "#f08c00"],
    ["falharam", r.falharam, "#c92a2a"],
    ["expiradas", r.expiradas, "#868e96"],
  ];
  const maximo = Math.max(1, ...barras.map((b) => b[1]));
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="430" viewBox="0 0 760 430">\n`;
  s += `<rect width="760" height="430" fill="#fff7ed"/>\n`;
  // toldo listrado da vitrine
  for (let i = 0; i < 19; i++) {
    s += `<rect x="${i * 40}" y="0" width="40" height="46" fill="${i % 2 ? "#fff7ed" : "#c92a2a"}"/>\n`;
  }
  s += `<text x="40" y="92" font-family="Georgia,serif" font-size="26" fill="#7a1f1f">ARA 777 · vitrine de prévias</text>\n`;
  s += `<text x="40" y="120" font-family="Georgia,serif" font-size="15" fill="#5c4a3a">${r.total} prévias · prontidão ${r.prontidao}/100 · ${r.comentariosAbertos} comentários abertos</text>\n`;
  barras.forEach(([rotulo, valor, cor], i) => {
    const y = 150 + i * 44;
    const largura = Math.max(4, Math.round((valor / maximo) * 300));
    s += `<text x="40" y="${y + 18}" font-family="Georgia,serif" font-size="16" fill="#3d2c1e">${rotulo}</text>\n`;
    s += `<rect x="160" y="${y}" width="${largura}" height="24" rx="4" fill="${cor}"/>\n`;
    s += `<text x="${170 + largura}" y="${y + 18}" font-family="Georgia,serif" font-size="16" fill="#3d2c1e">${valor}</text>\n`;
  });
  // manequins
  const cores = ["#2f9e44", "#1971c2", "#f08c00"];
  cores.forEach((cor, i) => {
    const x = 580 + i * 56;
    s += `<circle cx="${x}" cy="190" r="13" fill="none" stroke="${cor}" stroke-width="4"/>\n`;
    s += `<path d="M${x} 203 v58 M${x - 18} 226 h36 M${x} 261 l-16 44 M${x} 261 l16 44" stroke="${cor}" stroke-width="4" fill="none"/>\n`;
    s += `<rect x="${x - 16}" y="312" width="32" height="18" fill="${cor}"/>\n`;
  });
  s += `<text x="40" y="404" font-family="Georgia,serif" font-size="14" fill="#7a1f1f">${r.veredito}</text>\n`;
  s += `</svg>\n`;
  return s;
}
