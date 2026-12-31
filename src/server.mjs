import { createServer } from "node:http";
import { analisar, regraNaData, payloadWebhook, VIGENCIAS } from "./lib/nucleo.js";
const porta = Number(process.env.PORT || 8080);
function json(res, status, corpo) { res.writeHead(status, { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300" }); res.end(JSON.stringify(corpo)); }
export const servidor = createServer((req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname === "/saude") return json(res, 200, { ok: true, servico: "vigencia-que-mudou-api" });
  if (url.pathname === "/vigencias") return json(res, 200, { vigencias: VIGENCIAS });
  if (url.pathname === "/webhook/exemplo") return json(res, 200, payloadWebhook());
  if (url.pathname === "/vigencia") {
    const tributo = url.searchParams.get("tributo") || "CBS";
    const data = url.searchParams.get("data") || "";
    const regra = regraNaData(tributo, data);
    if (!regra) return json(res, 404, { erro: "regra nao publicada para tributo e data", tributo, data });
    return json(res, 200, { tributo, data, regra, etag: "vigencia-2026-12-22" });
  }
  if (url.pathname === "/analisar" && req.method === "POST") {
    let corpo = ""; req.on("data", (p) => { corpo += p; if (corpo.length > 65536) req.destroy(); });
    req.on("end", () => { try { json(res, 200, analisar(JSON.parse(corpo || "{}"))); } catch { json(res, 400, { erro: "json invalido" }); } });
    return;
  }
  return json(res, 404, { erro: "rota nao encontrada", rotas: ["/saude", "/vigencia", "/vigencias", "/analisar", "/webhook/exemplo"] });
});
if (import.meta.url === `file://${process.argv[1]}`) servidor.listen(porta, "127.0.0.1");
