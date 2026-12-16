// Núcleo do Preview Environments: URL de prévia por PR, status de build,
// comentários, expiração e prontidão para revisão. Só stdlib do Node.

export interface PreviewEntrada {
  pr: number;
  titulo: string;
  branch: string;
  autor: string;
  statusBuild: string; // pronto | buildando | falhou | fila
  criadoEm: string; // ISO
  expiraEm: string; // ISO
  comentarios: number;
  commits: number;
}

export interface Entrada {
  referencia: string; // ISO — "agora" da análise (determinístico)
  previews: PreviewEntrada[];
}

export type Estado = "pronta" | "buildando" | "falhou" | "expirando" | "expirada";

export interface Preview {
  pr: number;
  titulo: string;
  branch: string;
  autor: string;
  url: string;
  estado: Estado;
  horasRestantes: number;
  comentarios: number;
  commits: number;
  acao: string;
}

export interface Resumo {
  referencia: string;
  total: number;
  prontas: number;
  buildando: number;
  falharam: number;
  expirando: number;
  expiradas: number;
  comentariosAbertos: number;
  prontidao: number; // 0-100
  veredito: string;
  previews: Preview[];
}

export const PORTA = 7770;

/** URL fictícia local da prévia de um PR (nunca resolve de verdade). */
export function urlPreview(pr: number): string {
  return `http://pr-${pr}.preview.localhost:${PORTA}/`;
}

function horasEntre(deISO: string, ateISO: string): number {
  const ms = Date.parse(ateISO) - Date.parse(deISO);
  return Math.round((ms / 3_600_000) * 10) / 10;
}

export function classificar(p: PreviewEntrada, referencia: string): Preview {
  const restantes = horasEntre(referencia, p.expiraEm);
  const status = p.statusBuild.toLowerCase().trim();
  let estado: Estado;
  let acao: string;
  if (restantes <= 0) {
    estado = "expirada";
    acao = "vitrine apagada: reconstruir se o PR ainda precisa de revisão";
  } else if (status === "falhou" || status === "erro") {
    estado = "falhou";
    acao = "consertar o build: manequim caído não vende revisão";
  } else if (status === "buildando" || status === "fila" || status === "pendente") {
    estado = "buildando";
    acao = "aguardar o build e avisar os revisores quando acender";
  } else if (restantes <= 6) {
    estado = "expirando";
    acao = "revisar hoje ou renovar a expiração: a vitrine apaga em horas";
  } else {
    estado = "pronta";
    acao = "compartilhar a URL com os revisores";
  }
  return {
    pr: p.pr,
    titulo: p.titulo,
    branch: p.branch,
    autor: p.autor,
    url: urlPreview(p.pr),
    estado,
    horasRestantes: restantes,
    comentarios: p.comentarios,
    commits: p.commits,
    acao,
  };
}

export function analisar(entrada: Entrada): Resumo {
  const previews = entrada.previews.map((p) => classificar(p, entrada.referencia));
  const ordem: Record<Estado, number> = { falhou: 0, expirada: 1, expirando: 2, buildando: 3, pronta: 4 };
  previews.sort((a, b) => ordem[a.estado] - ordem[b.estado] || a.pr - b.pr);
  const conta = (e: Estado) => previews.filter((p) => p.estado === e).length;
  const prontas = conta("pronta");
  const expirando = conta("expirando");
  const falharam = conta("falhou");
  const expiradas = conta("expirada");
  const buildando = conta("buildando");
  const prontidao = Math.max(
    0,
    Math.round(((prontas + expirando * 0.7 + buildando * 0.4) / Math.max(1, previews.length)) * 100),
  );
  const veredito =
    falharam > 0
      ? "há manequim caído na vitrine: build quebrado trava a revisão"
      : expiradas > 0
        ? "algumas vitrines já apagaram: reconstruir ou fechar o PR"
        : expirando > 0
          ? "vitrines acesas, mas algumas apagam hoje: revisar já"
          : "vitrine toda acesa: cada PR com sua prévia pronta";
  return {
    referencia: entrada.referencia,
    total: previews.length,
    prontas,
    buildando,
    falharam,
    expirando,
    expiradas,
    comentariosAbertos: previews.reduce((s, p) => s + p.comentarios, 0),
    prontidao,
    veredito,
    previews,
  };
}

export function lerEntrada(texto: string): Entrada {
  let dados: unknown;
  try {
    dados = JSON.parse(texto);
  } catch {
    throw new Error("JSON inválido");
  }
  const obj = dados as Partial<Entrada>;
  if (!Array.isArray(obj.previews) || obj.previews.length === 0) {
    throw new Error('nenhuma prévia: esperado {"referencia":"...","previews":[{"pr":123,...}]}');
  }
  for (const p of obj.previews) {
    if (!Number.isInteger(p.pr) || p.pr <= 0) throw new Error("prévia sem número de PR válido");
    if (Number.isNaN(Date.parse(p.expiraEm))) throw new Error(`PR #${p.pr} sem expiraEm ISO válido`);
  }
  return {
    referencia: obj.referencia ?? "2026-12-16T01:45:00-03:00",
    previews: obj.previews,
  };
}

export function relatorioTexto(r: Resumo): string {
  const linhas: string[] = [];
  linhas.push(`Vitrine de prévias · referência ${r.referencia}`);
  linhas.push(
    `Prévias: ${r.total} (${r.prontas} prontas, ${r.buildando} buildando, ${r.falharam} falharam, ${r.expirando} expirando, ${r.expiradas} expiradas) · prontidão ${r.prontidao}/100`,
  );
  linhas.push(`Comentários de revisão abertos: ${r.comentariosAbertos}`);
  linhas.push(`Veredito: ${r.veredito}`);
  linhas.push("");
  for (const p of r.previews) {
    linhas.push(
      `  [${p.estado.toUpperCase().padEnd(9)}] PR #${p.pr} ${p.titulo} (${p.autor}, ${p.commits} commits, ${p.comentarios} comentários)`,
    );
    linhas.push(`              ${p.url} · expira em ${p.horasRestantes.toFixed(1).replace(".", ",")}h`);
    linhas.push(`              → ${p.acao}`);
  }
  linhas.push("");
  linhas.push("URLs fictícias e locais (.preview.localhost): nenhum site real é publicado por esta ferramenta.");
  return linhas.join("\n") + "\n";
}
