// Mutacao dirigida da vigencia: cada mutant troca uma regra real do
// nucleo (data de cobranca, fronteira de fevereiro, desconto de
// severidade, regra adiada) e precisa ser morto pela suite.
// thresholds.break e 100: mutant sobrevivente reprova. O arquivo
// original e sempre restaurado, mesmo em falha.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
const thresholds = { break: 100 };
const caminho = new URL("../src/lib/nucleo.js", import.meta.url);
const original = readFileSync(caminho, "utf8");
const mutantes = [
  ["calendario certo vira 2027-01-01", 'texto(e.calendarioSistema)!=="2027-03-01"', 'texto(e.calendarioSistema)!=="2027-01-01"'],
  ["janela de teste termina em janeiro", 'data<="2027-02-28")achados.push(achado("V04"', 'data<="2027-01-31")achados.push(achado("V04"'],
  ["fronteira final da regra vira exclusiva", "(!v.ate||data<=v.ate)", "(!v.ate||data<v.ate)"],
  ["desconto de severidade alta some", 'a.severidade==="alta"?25', 'a.severidade==="alta"?5'],
  ["regra adiada deixa de alertar", "/teste|adiada/.test(regra.regra)", "/teste/.test(regra.regra)"],
  ["faixa de caminho seguro sobe para 99", "nota>=85?", "nota>=99?"],
];
let mortos = 0;
try {
  for (const [nome, de, para] of mutantes) {
    if (!original.includes(de)) { console.error(`mutant nao aplicavel, trecho sumiu: ${nome}`); process.exitCode = 1; continue; }
    writeFileSync(caminho, original.replace(de, para));
    try {
      execFileSync(process.execPath, ["--test", "tests/nucleo.test.js"], { stdio: "pipe" });
      console.error(`MUTANT SOBREVIVEU: ${nome}`); process.exitCode = 1;
    } catch { mortos += 1; console.log(`mutant morto: ${nome}`); }
    finally { writeFileSync(caminho, original); }
  }
} finally { writeFileSync(caminho, original); }
const score = Math.round((mortos / mutantes.length) * 100);
console.log(`mutacao: ${mortos}/${mutantes.length} mortos, score ${score}, break ${thresholds.break}`);
if (score < thresholds.break) process.exit(1);
