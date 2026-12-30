import * as L from "./logica.js";
import { princesa, castelo } from "./princesa.js";

const $ = (s, r = document) => r.querySelector(s);
const ler = (k, padrao) => { try { return JSON.parse(localStorage.getItem(k)) ?? padrao; } catch { return padrao; } };
let dados = L.limpa(ler("metas-dados", {}));
let eu = ler("metas-eu", null);
const guardar = () => {
  try { localStorage.setItem("metas-dados", JSON.stringify(dados)); localStorage.setItem("metas-eu", JSON.stringify(eu)); return true; }
  catch { alert("Não consegui guardar no celular. Veja se há espaço livre."); return false; }
};

const hojeReal = () => { const h = L.iso(new Date()); return h > L.FIM ? L.FIM : h; };
let hoje = hojeReal(), dia = hoje, aba = "hoje", metaVer = "a", mesVer = hoje.slice(0, 7), convite = null;

const METAS = {
  a: { nome: "Sem açúcar", curto: "Açúcar", icone: "🍭", alvo: "Nenhum dia do ano com açúcar", botao: "Não comi hoje!", botaoOutro: "Não comi!", feito: "Dia sem açúcar!", pose: "magica", chuva: ["⭐", "✨", "🍓", "💖"] },
  v: { nome: "Comer verduras", curto: "Verduras", icone: "🥦", alvo: "Pelo menos 5 dias por semana", botao: "Hoje comi verdura", botaoOutro: "Comi verdura", feito: "Verdura no prato!", pose: "come", chuva: ["🥕", "🥦", "🍅", "🥬"] },
  i: { nome: "Desenho em inglês", curto: "Inglês", icone: "🎧", alvo: "Um desenho em inglês todo dia", botao: "Hoje assisti em inglês", botaoOutro: "Assisti em inglês", feito: "Inglês treinado!", pose: "ingles", chuva: ["🅰️", "🅱️", "💬", "🎬"] },
};
const FALAS = {
  a: ["Minha varinha transformou o doce em estrelas!", "Você foi mais forte que o brigadeiro!", "Seu corpo e sua pele agradecem!", "Que força de vontade de rainha!", "Mais um dia brilhando sem açúcar!"],
  v: ["Croc, croc! Verdura dá energia de princesa!", "Prato colorido, dia feliz!", "Sua pele vai brilhar como a minha coroa!", "Nham! Vou comer uma cenoura com você!", "Jardim real aprovado!"],
  i: [["Good job!", "Bom trabalho!"], ["Hello, princess!", "Olá, princesa!"], ["Let's go to the castle!", "Vamos para o castelo!"], ["You are amazing!", "Você é incrível!"], ["Can I take a picture with you?", "Posso tirar uma foto com você?"], ["Where is the castle?", "Onde fica o castelo?"], ["I would like some water, please.", "Eu queria uma água, por favor."], ["This is my favorite ride!", "Este é meu brinquedo favorito!"], ["Nice to meet you!", "Prazer em conhecer você!"], ["Dreams come true!", "Sonhos se realizam!"], ["How long is the line?", "De que tamanho está a fila?"], ["See you tomorrow!", "Até amanhã!"]],
  comi: ["Obrigada por contar a verdade. Amanhã a gente recomeça juntas!", "Tudo bem! Toda princesa tropeça no vestido às vezes.", "Um dia não apaga os outros. Estou com você!"],
  tudo: ["O castelo inteiro acendeu por sua causa!", "As três metas no mesmo dia! Hoje tem baile!", "Você completou o dia! Fogos no reino!"],
};
const sorteia = (l) => l[Math.floor(Math.random() * l.length)];
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const SEM = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];
const MES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const porExtenso = (d) => new Date(d).toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
const completo = (d) => ["a", "v", "i"].every((m) => dados[d]?.[m] === 1);

const VISUAL = {
  cabelo: [["#3b2430", "preto"], ["#6b3f2a", "castanho"], ["#b5703a", "mel"], ["#eec265", "loiro"], ["#b8452f", "ruivo"]],
  pele: [["#ffdfca", "bem clara"], ["#f4c4a0", "clara"], ["#d59a6e", "morena"], ["#8d5637", "negra"]],
  vestido: [["#f0609e", "rosa"], ["#8a63e0", "lilás"], ["#3a9fe0", "azul"], ["#2fb394", "verde"], ["#e8703a", "coral"]],
};
const vestir = () => { for (const k in VISUAL) document.documentElement.style.setProperty("--" + k, VISUAL[k][eu?.[k] ?? 1]?.[0] ?? VISUAL[k][1][0]); };

/* ---------- telas ---------- */
function telaInicio() {
  return `<section class="entrada">${princesa("ingles")}
  <h1>Oi, princesa Lelê!</h1><p>Vamos cumprir as suas metas de 2027 juntas? Cada meta acende uma torre do castelo.</p>
  <button class="ouro" data-comecar>Começar</button></section>`;
}
function falaDoDia() {
  const falta = Math.round((Date.parse(L.INICIO) - Date.parse(hoje)) / 864e5);
  if (dia !== hoje) return `${+dia.slice(8)} de ${MES[+dia.slice(5, 7) - 1]}: marque o que esqueceu!`;
  if (completo(hoje)) return "O castelo está todo aceso! Você completou o dia!";
  const n = ["a", "v", "i"].filter((m) => dados[hoje]?.[m] === 1).length;
  if (n) return `Já ${n === 1 ? "acendeu 1 torre" : "acendeu 2 torres"}! Vamos acender o castelo todo?`;
  if (falta > 0) return `${falta === 1 ? "Falta 1 dia" : `Faltam ${falta} dias`} para 2027! Vamos treinar?`;
  return "Cada meta acende uma torre do castelo. Vamos?";
}
function telaHoje() {
  const m = dados[dia] ?? {}, seg = L.segunda(dia), verd = L.conta(dados, "v", L.periodos(dia).semana).sim;
  const semana = SEM.map((n, k) => {
    const d = L.mais(seg, k), q = ["a", "v", "i"].filter((x) => dados[d]?.[x] === 1).length;
    return `<button class="dia ${d === dia ? "sel" : ""} ${q === 3 ? "cheio" : ""}" data-dia="${d}" ${d > hoje || d < L.TREINO ? "disabled" : ""} aria-label="${porExtenso(d)}, ${q} de 3 metas" ${d === dia ? 'aria-current="date"' : ""}><small>${n}</small><b>${q === 3 ? "👑" : +d.slice(8)}</b><i>${"●".repeat(q)}</i></button>`;
  }).join("");
  const cartao = (k) => {
    const M = METAS[k], ok = m[k] === 1, seq = L.sequencia(dados, k, hoje);
    // Um desenho para cada dia, de segunda a domingo; os dias de treino não entram na 1ª semana de 2027
    const sete = SEM.map((_, x) => { const d = L.mais(seg, x); return d < L.periodos(dia).ano[0] ? undefined : dados[d]?.[k]; });
    const n7 = sete.filter((x) => x === 1).length, comeu = sete.filter((x) => x === 0).length;
    const rotulo = `${n7} de 7 dias nesta semana${comeu ? `, ${plural(comeu, "dia", "dias")} com açúcar` : ""}`;
    const info = k === "v" ? `<div class="folhas" role="img" aria-label="${verd} de 5 dias nesta semana">${[0, 1, 2, 3, 4].map((x) => `<span class="${x < verd ? "on" : ""}">🥬</span>`).join("")}<em>${verd >= 5 ? "Meta da semana cumprida!" : `${verd} de 5 na semana`}</em></div>`
      : `<div class="folhas sete" role="img" aria-label="${rotulo}">${sete.map((x) => `<span class="${x === undefined ? "" : "on"}">${k === "i" ? "📺" : x === 0 ? "😢" : "😊"}</span>`).join("")}<em>${n7} de 7 na semana${seq > 1 ? ` · 🔥 ${seq} seguidos` : ""}</em></div>`;
    const marcar = `<button class="marcar" data-marca="${k}" aria-pressed="${ok}">${ok ? "✓ " + M.feito : dia === hoje ? M.botao : M.botaoOutro}</button>`;
    return `<article class="meta ${k} ${ok ? "ok" : ""} ${k === "a" && m.a === 0 ? "comi" : ""}"><span class="ico" aria-hidden="true">${M.icone}</span><div class="txt"><h2>${M.nome}</h2>${info}</div>
    ${k === "a" && !ok ? `<div class="par">${marcar}<button class="comi" data-comi aria-pressed="${m.a === 0}">${m.a === 0 ? "✓ Comi" : "Comi"}</button></div>` : marcar}</article>`;
  };
  return `<section class="cena" style="--n:${["a", "v", "i"].filter((x) => m[x] === 1).length}">
    <div class="ceu" aria-hidden="true">${Array.from({ length: 16 }, (_, k) => `<i style="left:${(k * 37) % 100}%;top:${(k * 23) % 58}%;animation-delay:${(k % 5) * .5}s"></i>`).join("")}</div>
    <div class="castelo-lugar ${["a", "v", "i"].filter((x) => m[x] === 1).map((x) => "luz-" + x).join(" ")}">${castelo}</div>
    <div class="princesa-lugar">${princesa(completo(dia) ? "festa" : "parada")}</div>
    <div class="fala"><b>Oi, Lelê!</b><span>${falaDoDia()}</span></div></section>
  <div class="folha"><nav class="semana" aria-label="Dias da semana">${semana}</nav>
  ${dia !== hoje ? `<button class="voltar" data-dia="${hoje}">Voltar para hoje</button>` : ""}
  ${cartao("a")}${cartao("v")}${cartao("i")}</div>`;
}
function telaEvolucao() {
  const p = L.periodos(hoje), M = METAS[metaVer], c = {};
  for (const k in p) c[k] = L.conta(dados, metaVer, p[k]);
  const bloco = (t, n, s) => `<div class="num"><small>${t}</small><strong>${n}</strong><span>${s}</span></div>`;
  const per = [["semana", "Na semana"], ["mes", "No mês"], ["ano", "No ano"]];
  let topo, frase;
  if (metaVer === "a") {
    topo = `<h2>Dias em que comi açúcar</h2><div class="nums">${per.map(([k, t]) => bloco(t, c[k].nao, c[k].nao === 1 ? "dia" : "dias")).join("")}</div>
      <h2>Dias sem açúcar</h2><div class="nums bom">${per.map(([k, t]) => bloco(t, c[k].sim, `de ${plural(c[k].total, "dia", "dias")}`)).join("")}</div>`;
    frase = c.ano.vazio ? `${plural(c.ano.vazio, "dia ainda sem marcar", "dias ainda sem marcar")}. Toque no calendário para marcar.` : "Todos os dias estão marcados.";
  } else if (metaVer === "v") {
    topo = `<h2>Dias em que comi verdura</h2><div class="nums bom">${bloco("Na semana", c.semana.sim, "meta: 5")}${bloco("No mês", c.mes.sim, `de ${plural(c.mes.total, "dia", "dias")}`)}${bloco("No ano", c.ano.sim, `de ${plural(c.ano.total, "dia", "dias")}`)}</div>`;
    const s = L.semanasVerdura(dados, hoje);
    frase = `${plural(s, "semana", "semanas")} de 2027 com 5 dias ou mais de verdura.`;
  } else {
    topo = `<h2>Dias com desenho em inglês</h2><div class="nums bom">${per.map(([k, t]) => bloco(t, c[k].sim, `de ${plural(c[k].total, "dia", "dias")}`)).join("")}</div>`;
    frase = `Sequência atual: ${plural(L.sequencia(dados, "i", hoje), "dia seguido", "dias seguidos")}.`;
  }
  const [a, mm] = mesVer.split("-").map(Number), pri = mesVer + "-01", ult = L.iso(new Date(a, mm, 0));
  const vazios = (new Date(pri).getUTCDay() + 6) % 7;
  const cal = "<span></span>".repeat(vazios) + L.dias(pri, ult).map((d) => {
    const x = dados[d]?.[metaVer], cls = x === 1 ? "sim" : x === 0 ? "nao" : "", nome = x === 1 ? M.feito : x === 0 ? "comi açúcar" : "sem marcar";
    return `<button data-ir="${d}" class="${cls} ${d === hoje ? "hj" : ""}" ${d > hoje || d < L.TREINO ? "disabled" : ""} aria-label="${porExtenso(d)}: ${nome}">${x === 1 ? M.icone === "🍭" ? "⭐" : M.icone : x === 0 ? "🍭" : +d.slice(8)}</button>`;
  }).join("");
  return `<section class="pagina ${metaVer}"><h1>Minha evolução</h1>${hoje < L.INICIO ? '<p class="aviso">Agora é treino. No dia 1º de janeiro a contagem começa do zero.</p>' : ""}
  <div class="abas" role="group" aria-label="Escolher meta">${Object.entries(METAS).map(([k, x]) => `<button data-ver="${k}" aria-pressed="${k === metaVer}">${x.curto}</button>`).join("")}</div>
  ${topo}<p class="frase">${frase}</p>
  <div class="mes"><button data-mes="-1" aria-label="Mês anterior" ${mesVer <= "2026-12" ? "disabled" : ""}>‹</button><h2>${MES[mm - 1]} de ${a}</h2><button data-mes="1" aria-label="Próximo mês" ${mesVer >= "2027-12" ? "disabled" : ""}>›</button></div>
  <div class="cal">${SEM.map((s) => `<small>${s}</small>`).join("")}${cal}</div>
  <p class="legenda">${metaVer === "a" ? "⭐ sem açúcar &nbsp; 🍭 comi açúcar" : `${M.icone} meta feita`} &nbsp; número: sem marcar</p></section>`;
}
function telaSonhos() {
  const ing = L.conta(dados, "i", L.periodos(hoje).ano).sim, pct = Math.min(100, ing / 365 * 100);
  const cores = (k, t) => `<fieldset><legend>${t}</legend>${VISUAL[k].map(([c, n], x) => `<button data-cor="${k}" data-n="${x}" style="background:${c}" aria-label="${t}: ${n}" aria-pressed="${(eu[k] ?? 1) === x}"></button>`).join("")}</fieldset>`;
  const instalado = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  return `<section class="pagina"><h1>Meus sonhos</h1>
  <div class="sonho disney"><h2>Falar inglês na Disney</h2><p>Cada desenho em inglês leva a carruagem para mais perto do castelo.</p>
    <div class="estrada" role="img" aria-label="${ing} de 365 dias de inglês"><i style="width:${pct}%"></i><span class="carro" style="left:${pct}%">🐎</span><span class="fim">🏰</span></div><b>${ing} de 365 dias</b></div>
  <div class="sonho saude"><h2>Mais saúde e pele bonita</h2><p>Menos açúcar e mais verdura deixam o corpo forte, leve e cheio de energia, e ajudam a cuidar da pele.</p></div>
  <div class="sonho"><h2>Minha princesa</h2><div class="vestir">${princesa()}<div>${cores("cabelo", "Cabelo")}${cores("pele", "Pele")}${cores("vestido", "Vestido")}</div></div></div>
  ${instalado ? "" : `<div class="sonho"><h2>Colocar no celular</h2>${convite ? '<button class="ouro" data-instalar>Instalar o app</button>' : "<p><b>iPhone:</b> no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”.<br><b>Android:</b> no Chrome, toque nos três pontinhos e em “Instalar app”.</p>"}</div>`}
  <div class="sonho"><h2>Cópia de segurança</h2><p>As marcações ficam guardadas só neste celular. Guarde uma cópia de vez em quando.</p>
    <div class="dupla"><button data-copia>Guardar cópia</button><button data-restaurar>Restaurar cópia</button></div><input type="file" id="arq" accept=".json,application/json" hidden></div></section>`;
}
function desenha(topo) {
  vestir();
  const app = $("#app");
  if (!eu) { app.innerHTML = telaInicio(); return; }
  app.innerHTML = { hoje: telaHoje, evolucao: telaEvolucao, sonhos: telaSonhos }[aba]() +
    `<nav class="menu">${[["hoje", "👑", "Hoje"], ["evolucao", "📅", "Evolução"], ["sonhos", "🏰", "Sonhos"]].map(([k, i, n]) => `<button data-aba="${k}" ${k === aba ? 'aria-current="page"' : ""}><span aria-hidden="true">${i}</span>${n}</button>`).join("")}</nav>`;
  if (topo) scrollTo(0, 0);
}

/* ---------- festa da princesa ---------- */
let fim;
function festa(pose, titulo, fala, chuva) {
  const f = $("#festa");
  f.className = pose; f.hidden = false;
  f.innerHTML = `<div class="chuva" aria-hidden="true">${Array.from({ length: 26 }, (_, k) => `<span style="left:${(k * 41) % 100}%;animation-delay:${(k % 9) * .16}s;font-size:${18 + (k % 4) * 7}px">${chuva[k % chuva.length]}</span>`).join("")}</div>
    <div class="raios" aria-hidden="true"></div>${princesa(pose)}<div class="recado" role="status"><h2>${titulo}</h2><p>${fala}</p></div><button class="ouro">Continuar</button>`;
  $("button", f).focus({ preventScroll: true });
  navigator.vibrate?.(pose === "carinho" ? 30 : [40, 60, 40]);
  clearTimeout(fim); fim = setTimeout(fechaFesta, 7000);
}
function fechaFesta() { clearTimeout(fim); $("#festa").hidden = true; $("#festa").innerHTML = ""; }
$("#festa").addEventListener("click", fechaFesta);
addEventListener("keydown", (e) => e.key === "Escape" && fechaFesta());

function marca(k, valor) {
  const antes = dados[dia], novo = { ...antes }, tirar = novo[k] === valor;
  if (tirar) delete novo[k]; else novo[k] = valor;
  dados = { ...dados, [dia]: novo };
  if (!Object.keys(novo).length) delete dados[dia];
  if (!guardar()) { if (antes) dados[dia] = antes; else delete dados[dia]; desenha(); return; }
  desenha();
  if (tirar) return;
  if (valor === 0) return festa("carinho", "Tudo bem!", sorteia(FALAS.comi), ["💗", "🌸"]);
  if (completo(dia)) return festa("festa", "Dia completo!", sorteia(FALAS.tudo), ["🎆", "👑", "⭐", "🎉", "💖"]);
  const f = sorteia(FALAS[k]);
  festa(METAS[k].pose, METAS[k].feito, Array.isArray(f) ? `<b lang="en">${f[0]}</b><br>${f[1]}` : f, METAS[k].chuva);
}

/* ---------- toques ---------- */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("#app button"); if (!b) return;
  const d = b.dataset;
  if ("comecar" in d) { eu = {}; guardar(); navigator.storage?.persist?.(); desenha(true); }
  else if (d.aba) { aba = d.aba; dia = hoje; desenha(true); }
  else if (d.dia) { dia = d.dia; desenha(); }
  else if (d.ir) { dia = d.ir; aba = "hoje"; desenha(true); }
  else if (d.marca) marca(d.marca, 1);
  else if ("comi" in d) marca("a", 0);
  else if (d.ver) { metaVer = d.ver; desenha(); }
  else if (d.mes) { const [a, m] = mesVer.split("-").map(Number); mesVer = L.iso(new Date(a, m - 1 + +d.mes, 1)).slice(0, 7); desenha(); }
  else if (d.cor) { eu[d.cor] = +d.n; guardar(); desenha(); }
  else if ("instalar" in d) { await convite.prompt(); convite = null; desenha(); }
  else if ("copia" in d) {
    const arq = new File([JSON.stringify({ eu, dados })], `metas-2027-${hoje}.json`, { type: "application/json" });
    if (navigator.canShare?.({ files: [arq] })) { try { await navigator.share({ files: [arq] }); return; } catch (x) { if (x.name === "AbortError") return; } }
    const a = document.createElement("a"); a.href = URL.createObjectURL(arq); a.download = arq.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  } else if ("restaurar" in d) $("#arq").click();
});
document.addEventListener("change", async (e) => {
  if (e.target.id !== "arq" || !e.target.files[0]) return;
  let novo = {};
  try { novo = L.limpa(JSON.parse(await e.target.files[0].text()).dados); } catch { /* cai no aviso abaixo */ }
  const n = Object.keys(novo).length;
  if (!n) alert("Este arquivo não é uma cópia das metas.");
  // Junta as duas: o que veio da cópia vale nos dias repetidos, nada mais se perde
  else if (confirm(`Trazer ${plural(n, "dia marcado", "dias marcados")} da cópia?`)) { dados = { ...dados, ...novo }; guardar(); desenha(); }
  e.target.value = "";
});
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); convite = e; if (aba === "sonhos") desenha(); });
// Virou o dia com o app aberto: vai para o novo dia
document.addEventListener("visibilitychange", () => {
  if (document.hidden || hojeReal() === hoje) return;
  hoje = dia = hojeReal(); mesVer = hoje.slice(0, 7); fechaFesta(); if (eu) desenha();
});
navigator.serviceWorker?.register("sw.js");
desenha();
