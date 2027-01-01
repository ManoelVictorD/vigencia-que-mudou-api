import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { regraNaData, VIGENCIAS } from "../src/lib/nucleo.js";

// Ramificacoes (A204, ESP-14) de regraNaData: tributo certo e errado,
// data dentro, antes e depois da janela, e janela aberta sem fim.
test("ramificacoes de regraNaData", () => {
  const cbs = VIGENCIAS.find((v) => v.tributo === "CBS");
  assert.ok(cbs, "existe vigencia de CBS no recorte");
  assert.equal(regraNaData("CBS", cbs.de)?.tributo, "CBS");
  assert.equal(regraNaData("CBS", "2020-01-01"), null);
  assert.equal(regraNaData("ICMS", cbs.de), null);
  const fechada = VIGENCIAS.find((v) => v.ate);
  if (fechada) {
    assert.equal(regraNaData(fechada.tributo, fechada.ate)?.tributo, fechada.tributo);
    assert.equal(regraNaData(fechada.tributo, "2099-01-01")?.tributo === fechada.tributo && regraNaData(fechada.tributo, "2099-01-01")?.ate === fechada.ate, false);
  }
  const aberta = VIGENCIAS.find((v) => !v.ate);
  if (aberta) assert.equal(regraNaData(aberta.tributo, "2099-01-01")?.tributo, aberta.tributo);
});
test("artefatos A204 presentes", () => {
  assert.ok(readFileSync("docs/REVISAO-DESENHO-SEGURANCA.md", "utf8").includes("PW.2"));
  assert.ok(readFileSync("docs/SLO.md", "utf8").includes("DiRT"));
  assert.ok(readFileSync("docs/ESPECIALISTAS.md", "utf8").includes("2027-01-01"));
});
