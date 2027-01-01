import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync("index.html", "utf8");
const main = readFileSync("src/main.js", "utf8");
const css = readFileSync("src/styles.css", "utf8");
test("pagina em pt-BR com titulo, CSP fechada e exemplos", () => {
  assert.match(html, /lang="pt-BR"/); assert.match(html, /Vigência que Mudou API/);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /data-exemplo="risco"/); assert.match(html, /data-exemplo="seguro"/);
  assert.match(html, /id="painel" hidden/);
});
test("UI sem innerHTML e com estados", () => {
  assert.ok(!main.includes("innerHTML"));
  assert.match(main, /análise concluída/); assert.match(html, /Nenhuma análise ainda/);
});
test("identidade propria e alvos de toque", () => {
  assert.match(css, /--primary:#1e3a5f/);
  assert.match(css, /--alvo:44px/);
  assert.ok(!css.includes("#0A1628") && !css.includes("#00D4B8"));
});
test("estados carregando, vazio e erro reais na pagina", () => {
  assert.match(html, /data-estado="carregando"/);
  assert.match(html, /aria-busy="true"/);
  assert.match(html, /id="erro" class="erro" role="alert" hidden/);
  assert.match(main, /dataset\.estado="carregando"/);
  assert.match(main, /function mostrarErro/);
  assert.match(main, /data da operação precisa ser uma data real/);
  assert.match(main, /dataset\.estado="vazio"/);
  assert.match(css, /@media \(forced-colors: active\)/);
});
