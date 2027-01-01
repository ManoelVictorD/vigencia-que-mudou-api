// Injecao de falha executavel: roda o verificador de rede de verdade
// e exige a prova de latencia, corte e timeout na saida.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
test("falha de rede simulada: latencia, corte e timeout com retry limitado", () => {
  const saida = execFileSync(process.execPath, ["scripts/falha-rede-check.mjs"], { encoding: "utf8", timeout: 30000 });
  assert.match(saida, /simula latencia, corte e timeout/);
  assert.match(saida, /degradacao visivel/);
});
