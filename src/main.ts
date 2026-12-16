// CLI do ARA 777 · Preview Environments: demo, analisar, grafico, serve.

import { readFileSync } from "node:fs";
import { resumoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { analisar, lerEntrada, relatorioTexto } from "./nucleo.ts";
import { servir } from "./servidor.ts";

const VERSAO = "1.0.0";

const AJUDA = `ARA 777 · Preview Environments — cada PR ganha sua vitrine
URL de prévia por PR, status de build, comentários e expiração.

Uso:
  ara777 demo                        vitrine de demonstração
  ara777 analisar <previews.json>    analisa o seu JSON de prévias
  ara777 analisar <arquivo> --json   resumo em JSON
  ara777 grafico                     imprime o SVG da vitrine (stdout)
  ara777 serve [porta]               vitrine interativa em http://127.0.0.1:7770/
  ara777 --version                   versão
  ara777 --help                      esta ajuda

Formato: {"referencia":"2026-12-16T01:45:00-03:00","previews":[{"pr":412,
"titulo":"Checkout com Pix","branch":"feat/checkout-pix","autor":"marina",
"statusBuild":"pronto","criadoEm":"...","expiraEm":"...","comentarios":3,"commits":14}]}
URLs fictícias e locais: nenhum site real é publicado. Sem rede nem telemetria.`;

const [comando = "--help", ...resto] = process.argv.slice(2);

switch (comando) {
  case "demo":
    console.log("ARA 777 · Preview Environments — vitrine de demonstração");
    process.stdout.write(relatorioTexto(resumoDemo()));
    break;
  case "analisar": {
    const arquivo = resto[0];
    if (!arquivo) {
      console.error("uso: ara777 analisar <previews.json> [--json]");
      process.exit(1);
    }
    try {
      const r = analisar(lerEntrada(readFileSync(arquivo, "utf-8")));
      if (resto.includes("--json")) {
        console.log(JSON.stringify(r, null, 2));
      } else {
        console.log("ARA 777 · Preview Environments");
        process.stdout.write(relatorioTexto(r));
      }
      if (r.falharam > 0) process.exit(2);
    } catch (e) {
      console.error(e instanceof Error ? e.message : e);
      process.exit(1);
    }
    break;
  }
  case "grafico":
    process.stdout.write(graficoSvg());
    break;
  case "serve":
    servir(resto[0] ? Number(resto[0]) : undefined);
    break;
  case "--version":
  case "-V":
  case "version":
    console.log(`ara777 ${VERSAO}`);
    break;
  case "--help":
  case "-h":
  case "help":
    console.log(AJUDA);
    break;
  default:
    console.error(`comando desconhecido: ${comando}`);
    console.log(AJUDA);
    process.exit(1);
}
