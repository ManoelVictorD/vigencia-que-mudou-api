import { test } from "node:test";
import assert from "node:assert/strict";
import * as nucleo from "../src/lib/nucleo.js";
const { analisar, relatorioMarkdown, EXEMPLOS, FONTE_CASO } = nucleo;
test("exemplo de risco reprova com achados nomeados", () => {
  const r = analisar(EXEMPLOS.risco);
  assert.ok(r.nota < 60, "nota de risco " + r.nota);
  assert.ok(r.achados.length >= 2);
  for (const a of r.achados) { assert.match(a.codigo, /^[A-Z][0-9]{2}$/); assert.ok(a.titulo && a.detalhe); }
});
test("exemplo seguro passa sem achado alto", () => {
  const r = analisar(EXEMPLOS.seguro);
  assert.ok(r.nota >= 85, "nota segura " + r.nota);
  assert.equal(r.achados.filter((a) => a.severidade === "alta").length, 0);
});
test("entrada vazia e hostil nao quebra", () => {
  for (const entrada of [{}, "", "{json quebrado", null, undefined, 42, []]) {
    const r = analisar(entrada);
    assert.equal(typeof r.classificacao, "string");
    assert.ok(r.nota >= 0 && r.nota <= 100);
    assert.ok(Array.isArray(r.achados) && Array.isArray(r.itens) && Array.isArray(r.roteiro));
  }
});
test("relatorio markdown carrega nota, achados e fonte", () => {
  const md = relatorioMarkdown(analisar(EXEMPLOS.risco), "2026-12-31");
  assert.match(md, /Nota:/); assert.match(md, /Fonte do caso:/); assert.ok(!md.includes("\u2014"));
});
test("fonte com frescor declarado", () => {
  assert.ok(FONTE_CASO.fonte.length > 10); assert.equal(FONTE_CASO.verificadoEm, "2026-12-31");
  assert.ok(FONTE_CASO.validadeDias > 0);
});
test("ramos: mistura de campos e tipos nao quebra", () => {
  const chaves=Object.keys(EXEMPLOS.risco);
  for(const chave of chaves){
    analisar({...EXEMPLOS.seguro,[chave]:EXEMPLOS.risco[chave]});
    analisar({...EXEMPLOS.risco,[chave]:""});
    analisar({...EXEMPLOS.risco,[chave]:null});
    analisar({...EXEMPLOS.risco,[chave]:-999});
  }
  analisar(JSON.stringify(EXEMPLOS.risco));
  relatorioMarkdown(analisar(EXEMPLOS.seguro),"2026-12-31");
});
test("determinismo: mesma entrada, mesmo veredito", () => {
  assert.deepEqual(analisar(EXEMPLOS.risco), analisar(EXEMPLOS.risco));
});
test("vigencia por data",()=>{assert.equal(nucleo.regraNaData("CBS","2027-02-28").regra,"teste sem cobrança");assert.equal(nucleo.regraNaData("CBS","2027-03-01").regra,"cobrança vigente");assert.equal(nucleo.regraNaData("CBS","2020-01-01"),null);assert.equal(nucleo.payloadWebhook().cobrancaAPartirDe,"2027-03-01");});
test("fronteiras da vigencia: ultimo dia de teste e primeiro de cobranca", () => {
  assert.equal(nucleo.regraNaData("IBS", "2027-02-28").regra, "teste sem cobrança");
  assert.equal(nucleo.regraNaData("IBS", "2027-03-01").regra, "cobrança vigente");
  assert.equal(nucleo.regraNaData("Imposto Seletivo", "2027-02-28").regra, "cobrança adiada");
  assert.equal(nucleo.regraNaData("PIS", "2027-02-28").regra, "vigente nos meses de teste");
});
test("calendario do sistema errado gera V03 e o certo nao", () => {
  const errado = analisar({ ...EXEMPLOS.seguro, calendarioSistema: "2027-01-01" });
  assert.ok(errado.achados.some((a) => a.codigo === "V03" && a.severidade === "alta"));
  const certo = analisar(EXEMPLOS.seguro);
  assert.ok(!certo.achados.some((a) => a.codigo === "V03"));
});
test("janeiro e fevereiro de 2027 geram V04, marco nao", () => {
  const fev = analisar({ ...EXEMPLOS.risco, data: "2027-02-15", calendarioSistema: "2027-03-01" });
  assert.ok(fev.achados.some((a) => a.codigo === "V04"));
  const mar = analisar(EXEMPLOS.seguro);
  assert.ok(!mar.achados.some((a) => a.codigo === "V04"));
});
test("imposto seletivo adiado gera V02 em janeiro", () => {
  const r = analisar({ tributo: "Imposto Seletivo", regime: "regime regular", data: "2027-01-15", documento: "NF-e 55", calendarioSistema: "2027-03-01" });
  assert.ok(r.achados.some((a) => a.codigo === "V02"));
});
test("nota desconta severidade alta mais que media e baixa", () => {
  const alta = nucleo.resultado([nucleo.achado("X01", "alta", "t", "d", "a")], [], []);
  const media = nucleo.resultado([nucleo.achado("X02", "media", "t", "d", "a")], [], []);
  const baixa = nucleo.resultado([nucleo.achado("X03", "baixa", "t", "d", "a")], [], []);
  assert.equal(alta.nota, 75); assert.equal(media.nota, 88); assert.equal(baixa.nota, 95);
  assert.match(nucleo.resultado([], [], []).classificacao, /Caminho seguro/);
});
test("faixa de classificacao: nota 88 ainda e caminho seguro", () => {
  const r = nucleo.resultado([nucleo.achado("X02", "media", "t", "d", "a")], [], []);
  assert.equal(r.nota, 88);
  assert.match(r.classificacao, /Caminho seguro/);
});
