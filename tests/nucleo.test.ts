import assert from "node:assert/strict";
import { test } from "node:test";
import { ENTRADA_DEMO, resumoDemo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { analisar, classificar, lerEntrada, urlPreview } from "../src/nucleo.ts";

test("demo determinística e conhecida", () => {
  const a = resumoDemo();
  assert.deepEqual(a, resumoDemo());
  assert.equal(a.total, 8);
  // prontas 412/417, buildando 415/410, expirando 408/402, falhou 399, expirada 391
  assert.equal(a.prontas, 2);
  assert.equal(a.buildando, 2);
  assert.equal(a.expirando, 2);
  assert.equal(a.falharam, 1);
  assert.equal(a.expiradas, 1);
  assert.equal(a.comentariosAbertos, 22);
  assert.equal(a.previews[0].estado, "falhou");
});

test("URL de prévia é local e por PR", () => {
  assert.equal(urlPreview(412), "http://pr-412.preview.localhost:7770/");
});

test("classificação prioriza expiração e falha", () => {
  const base = ENTRADA_DEMO.previews[0];
  assert.equal(classificar(base, ENTRADA_DEMO.referencia).estado, "pronta");
  assert.equal(
    classificar({ ...base, statusBuild: "falhou" }, ENTRADA_DEMO.referencia).estado,
    "falhou",
  );
  assert.equal(
    classificar({ ...base, expiraEm: "2026-12-15T00:00:00-03:00", statusBuild: "falhou" }, ENTRADA_DEMO.referencia)
      .estado,
    "expirada",
  );
});

test("lerEntrada valida", () => {
  assert.throws(() => lerEntrada("lixo"));
  assert.throws(() => lerEntrada('{"previews":[]}'));
  assert.throws(() => lerEntrada('{"previews":[{"pr":0,"expiraEm":"2026-12-20T00:00:00-03:00"}]}'));
  const e = lerEntrada(JSON.stringify(ENTRADA_DEMO));
  assert.equal(analisar(e).total, 8);
});

test("gráfico determinístico", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.match(graficoSvg(), /vitrine de prévias/);
});
