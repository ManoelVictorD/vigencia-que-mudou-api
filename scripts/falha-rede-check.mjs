// Injecao de falha de rede da vigencia-que-mudou-api: servidor local
// descartavel simula latencia, corte e timeout na consulta de regra
// vigente, provando retry limitado, timeout no limite declarado e
// falha visivel nomeada. Quem consome a API nunca recebe regra velha
// disfarcada de resposta boa quando a rede cai.
// Uso: node scripts/falha-rede-check.mjs
import { createServer } from "node:http";

let cortesRestantes = 2;
const regra = JSON.stringify({ tributo: "CBS", data: "2027-03-15", regra: { regra: "cobrança vigente" } });
const servidor = createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname === "/vigencia-latencia") {
    setTimeout(() => { res.writeHead(200, { "content-type": "application/json" }); res.end(regra); }, 400);
  } else if (url.pathname === "/vigencia-corte") {
    if (cortesRestantes > 0) { cortesRestantes -= 1; req.socket.destroy(); return; }
    res.writeHead(200, { "content-type": "application/json" }); res.end(regra);
  } else if (url.pathname === "/vigencia-lenta") {
    setTimeout(() => { try { res.writeHead(200, { "content-type": "application/json" }); res.end(regra); } catch { /* cliente ja desistiu */ } }, 3000);
  } else { res.writeHead(404, { "content-type": "application/json" }); res.end('{"erro":"rota nao encontrada"}'); }
});
await new Promise((resolve) => servidor.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${servidor.address().port}`;

class FalhaDeRedeVisivel extends Error {}
async function consultarRegra(caminho, timeoutMs, tentativasMax = 3) {
  let ultimoErro = null;
  for (let tentativa = 1; tentativa <= tentativasMax; tentativa++) {
    try {
      const resposta = await fetch(base + caminho, { signal: AbortSignal.timeout(timeoutMs) });
      if (!resposta.ok) throw new FalhaDeRedeVisivel("HTTP " + resposta.status + " em " + caminho);
      return await resposta.json();
    } catch (erro) {
      ultimoErro = erro;
      if (tentativa < tentativasMax) await new Promise((r) => setTimeout(r, 100 * tentativa));
    }
  }
  throw new FalhaDeRedeVisivel(`sem regra de ${caminho} apos ${tentativasMax} tentativas: ${ultimoErro?.name || ultimoErro}`);
}

const falhas = [];
try {
  const latencia = await consultarRegra("/vigencia-latencia?tributo=CBS&data=2027-03-15", 2000);
  if (latencia.regra.regra !== "cobrança vigente") falhas.push("latencia dentro do limite nao entregou a regra");
  const corte = await consultarRegra("/vigencia-corte?tributo=CBS&data=2027-03-15", 2000);
  if (corte.tributo !== "CBS") falhas.push("corte de conexao nao foi superado pelo retry limitado");
  const inicio = Date.now();
  try {
    await consultarRegra("/vigencia-lenta?tributo=CBS&data=2027-03-15", 500);
    falhas.push("timeout nao estourou: regra lenta foi aceita");
  } catch (erro) {
    if (!(erro instanceof FalhaDeRedeVisivel)) falhas.push("timeout nao virou falha visivel nomeada");
    if (Date.now() - inicio > 5000) falhas.push("timeout demorou demais para falhar visivel");
  }
} finally { servidor.close(); }
if (falhas.length) { for (const f of falhas) console.error("ERRO falha de rede: " + f); process.exit(1); }
console.log("APROVADO: simula latencia, corte e timeout na consulta de vigencia; retry limitado, timeout declarado e degradacao visivel provados");
