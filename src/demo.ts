// Vitrine de demonstração determinística (dados fictícios fixos,
// referência fixa 2026-12-16 01:45 America/Sao_Paulo).

import { analisar, type Entrada, type Resumo } from "./nucleo.ts";

export const ENTRADA_DEMO: Entrada = {
  referencia: "2026-12-16T01:45:00-03:00",
  previews: [
    { pr: 412, titulo: "Checkout com Pix", branch: "feat/checkout-pix", autor: "marina", statusBuild: "pronto", criadoEm: "2026-12-15T16:00:00-03:00", expiraEm: "2026-12-18T16:00:00-03:00", comentarios: 3, commits: 14 },
    { pr: 415, titulo: "Onboarding novo", branch: "feat/onboarding", autor: "lucas", statusBuild: "buildando", criadoEm: "2026-12-16T01:30:00-03:00", expiraEm: "2026-12-18T01:30:00-03:00", comentarios: 0, commits: 5 },
    { pr: 408, titulo: "Login no Safari", branch: "fix/login-safari", autor: "rafael", statusBuild: "pronto", criadoEm: "2026-12-13T04:00:00-03:00", expiraEm: "2026-12-16T04:00:00-03:00", comentarios: 7, commits: 9 },
    { pr: 399, titulo: "Busca v2", branch: "feat/busca-v2", autor: "julia", statusBuild: "falhou", criadoEm: "2026-12-14T10:00:00-03:00", expiraEm: "2026-12-17T10:00:00-03:00", comentarios: 2, commits: 22 },
    { pr: 391, titulo: "Atualiza dependências", branch: "chore/deps", autor: "pedro", statusBuild: "pronto", criadoEm: "2026-12-10T09:00:00-03:00", expiraEm: "2026-12-13T09:00:00-03:00", comentarios: 1, commits: 3 },
    { pr: 417, titulo: "Página de preços", branch: "feat/precos", autor: "ana", statusBuild: "pronto", criadoEm: "2026-12-15T20:00:00-03:00", expiraEm: "2026-12-19T20:00:00-03:00", comentarios: 4, commits: 8 },
    { pr: 410, titulo: "Cache da home", branch: "fix/cache-home", autor: "marina", statusBuild: "fila", criadoEm: "2026-12-16T01:40:00-03:00", expiraEm: "2026-12-18T01:40:00-03:00", comentarios: 0, commits: 2 },
    { pr: 402, titulo: "Exportar CSV", branch: "feat/export-csv", autor: "julia", statusBuild: "pronto", criadoEm: "2026-12-15T08:00:00-03:00", expiraEm: "2026-12-16T05:45:00-03:00", comentarios: 5, commits: 11 },
  ],
};

export const JSON_DEMO = JSON.stringify(ENTRADA_DEMO, null, 2);

export function resumoDemo(): Resumo {
  return analisar(ENTRADA_DEMO);
}
