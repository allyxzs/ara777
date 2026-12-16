// Servidor local: só 127.0.0.1:7770, API JSON + página da vitrine.

import { createServer, type Server } from "node:http";
import { resumoDemo } from "./demo.ts";
import { analisar, lerEntrada, PORTA } from "./nucleo.ts";
import { pagina } from "./pagina.ts";

function json(res: import("node:http").ServerResponse, status: number, valor: unknown): void {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(valor));
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const caminho = (req.url ?? "/").split("?")[0];
    if (caminho === "/") {
      if (req.method !== "GET") return json(res, 405, { erro: "método não permitido nesta rota" });
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(pagina());
      return;
    }
    if (caminho === "/api/health") {
      if (req.method !== "GET") return json(res, 405, { erro: "método não permitido nesta rota" });
      return json(res, 200, { ok: true, agente: "ara777", nome: "Preview Environments", porta: PORTA });
    }
    if (caminho === "/api/demo") {
      if (req.method !== "GET") return json(res, 405, { erro: "método não permitido nesta rota" });
      return json(res, 200, resumoDemo());
    }
    if (caminho === "/api/analisar") {
      if (req.method !== "POST") return json(res, 405, { erro: "método não permitido nesta rota" });
      let corpo = "";
      req.on("data", (trecho) => {
        corpo += trecho;
        if (corpo.length > 1_048_576) req.destroy();
      });
      req.on("end", () => {
        try {
          json(res, 200, analisar(lerEntrada(corpo)));
        } catch (e) {
          json(res, 400, { erro: e instanceof Error ? e.message : "JSON inválido" });
        }
      });
      return;
    }
    json(res, 404, { erro: "rota não encontrada" });
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 777 · Preview Environments — vitrine em http://127.0.0.1:${porta}/ (Ctrl+C para fechar)`);
  });
  return servidor;
}
