import assert from "node:assert/strict";
import { test } from "node:test";
import { JSON_DEMO } from "../src/demo.ts";
import { criarServidor } from "../src/servidor.ts";

async function comServidor(fn: (base: string) => Promise<void>): Promise<void> {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  assert.ok(endereco && typeof endereco === "object");
  try {
    await fn(`http://127.0.0.1:${endereco.port}`);
  } finally {
    servidor.close();
  }
}

test("health, demo, analisar e página", async () => {
  await comServidor(async (base) => {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(
      { ok: health.ok, agente: health.agente, porta: health.porta },
      { ok: true, agente: "ara777", porta: 7770 },
    );

    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.total, 8);
    assert.equal(demo.falharam, 1);

    const analise = await (
      await fetch(`${base}/api/analisar`, { method: "POST", body: JSON_DEMO })
    ).json();
    assert.equal(analise.prontas, 2);

    const erro = await fetch(`${base}/api/analisar`, { method: "POST", body: "lixo" });
    assert.equal(erro.status, 400);

    const pagina = await (await fetch(`${base}/`)).text();
    assert.match(pagina, /vitrine/);
    assert.match(pagina, /manequim/);

    assert.equal((await fetch(`${base}/nada`)).status, 404);
    assert.equal((await fetch(`${base}/api/demo`, { method: "DELETE" })).status, 405);
  });
});
