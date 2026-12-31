
export const FONTE_CASO = {"fonte": "Agência Brasil via Compucenter e SabeSistemas, atualizado em 22/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "Em 21/12/2026 o ministro Dias Toffoli homologou acordo que adia o início da cobrança de CBS, IBS e Imposto Seletivo para 01/03/2027; janeiro e fevereiro seguem com PIS, Cofins e IPI como meses de teste, e as datas de campos de IBS e CBS na nota fiscal não mudam (Agência Brasil via Compucenter e SabeSistemas, atualizado em 22/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Vigência que Mudou API","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export const VIGENCIAS=[
 {tributo:"CBS",regra:"teste sem cobrança",de:"2026-01-01",ate:"2027-02-28",fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"CBS",regra:"cobrança vigente",de:"2027-03-01",ate:null,fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"IBS",regra:"teste sem cobrança",de:"2026-01-01",ate:"2027-02-28",fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"IBS",regra:"cobrança vigente",de:"2027-03-01",ate:null,fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"Imposto Seletivo",regra:"cobrança adiada",de:"2026-01-01",ate:"2027-02-28",fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"Imposto Seletivo",regra:"cobrança vigente",de:"2027-03-01",ate:null,fonte:"Acordo homologado pelo STF em 21/12/2026"},
 {tributo:"PIS",regra:"vigente nos meses de teste",de:"2026-01-01",ate:"2027-02-28",fonte:"Agência Brasil, atualizado em 22/12/2026"},
 {tributo:"Cofins",regra:"vigente nos meses de teste",de:"2026-01-01",ate:"2027-02-28",fonte:"Agência Brasil, atualizado em 22/12/2026"},
 {tributo:"IPI",regra:"vigente nos meses de teste",de:"2026-01-01",ate:"2027-02-28",fonte:"Agência Brasil, atualizado em 22/12/2026"}];
export function regraNaData(tributo,data){return VIGENCIAS.find((v)=>v.tributo===tributo&&data>=v.de&&(!v.ate||data<=v.ate))||null;}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 const tributo=texto(e.tributo)||"CBS";const data=texto(e.data);const regra=/^\d{4}-\d{2}-\d{2}$/.test(data)?regraNaData(tributo,data):null;
 itens.push({nome:"Tributo",tipo:tributo},{nome:"Data da operação",tipo:data||"não informada"},{nome:"Regra vigente",tipo:regra?regra.regra:"não publicada para a data"},{nome:"Fonte da regra",tipo:regra?regra.fonte:"sem fonte"});
 if(!regra)achados.push(achado("V01","alta","Sem regra publicada para a data","A API devolve não publicado em vez de inventar vigência. Confira a data e o tributo.",data||tributo));
 if(regra&&/teste|adiada/.test(regra.regra)&&["CBS","IBS","Imposto Seletivo"].includes(tributo))achados.push(achado("V02","media","Cobrança ainda não começou","Na data informada o tributo está em teste ou adiado. Cobrar agora apura errado.",data));
 if(texto(e.calendarioSistema)&&texto(e.calendarioSistema)!=="2027-03-01"&&["CBS","IBS","Imposto Seletivo"].includes(tributo))achados.push(achado("V03","alta","Calendário do sistema desatualizado","Seu sistema guarda início de cobrança diferente de 01/03/2027, a data do acordo homologado em 21/12/2026.",texto(e.calendarioSistema)));
 if(data>="2027-01-01"&&data<="2027-02-28")achados.push(achado("V04","media","Janeiro e fevereiro são meses de teste","PIS, Cofins e IPI seguem nesses meses e as datas de campos de IBS e CBS na nota fiscal não mudam.",data));
 if(texto(e.documento)==="sem documento")achados.push(achado("V05","baixa","Sem documento informado","Sem documento a resposta cobre vigência, não obrigação de destaque.",tributo));
 if(texto(e.regime)!=="regime regular")achados.push(achado("V06","baixa","Regime fora do recorte principal","Simples Nacional e MEI têm regra própria de destaque. Esta resposta governa a vigência, não substitui orientação fiscal.",texto(e.regime)));
 return resultado(achados,itens,["Atualize o calendário do sistema para cobrança de CBS, IBS e Imposto Seletivo a partir de 01/03/2027.","Mantenha PIS, Cofins e IPI apurados em janeiro e fevereiro de 2027.","Assine o webhook de mudança para receber a próxima alteração de vigência com fonte e data.","Registre em cada apuração a versão da regra usada, para auditoria posterior."]);}
export function payloadWebhook(){return {evento:"vigencia.alterada",tributos:["CBS","IBS","Imposto Seletivo"],cobrancaAPartirDe:"2027-03-01",decisao:"Acordo homologado pelo STF em 21/12/2026",versao:"2026-12-22"};}


export const EXEMPLOS={"risco": {"tributo": "CBS", "regime": "regime regular", "data": "2027-01-15", "documento": "NF-e 55", "calendarioSistema": "2027-01-01"}, "seguro": {"tributo": "CBS", "regime": "regime regular", "data": "2027-03-15", "documento": "NF-e 55", "calendarioSistema": "2027-03-01"}};
