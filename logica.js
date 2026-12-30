// Regras das metas. dados = { "2027-01-05": { a: 1, v: 1, i: 1 } }
// a (açúcar): 1 = não comeu, 0 = comeu · v (verdura): 1 = comeu · i (inglês): 1 = assistiu · sem valor = não marcou
export const INICIO = "2027-01-01", FIM = "2027-12-31", TREINO = "2026-12-28";
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const mais = (dia, n) => new Date(Date.parse(dia) + n * 864e5).toISOString().slice(0, 10);
export const segunda = (dia) => mais(dia, -((new Date(dia).getUTCDay() + 6) % 7));
export const dias = (de, ate) => { const r = []; for (let d = de; d <= ate; d = mais(d, 1)) r.push(d); return r; };
const maior = (a, b) => (a > b ? a : b);

// Antes de 2027 vale o treino; quando o ano começa, a contagem parte do zero.
export function periodos(hoje) {
  const comeco = hoje < INICIO ? TREINO : INICIO;
  return {
    semana: [maior(segunda(hoje), comeco), hoje],
    mes: [maior(hoje.slice(0, 8) + "01", comeco), hoje],
    ano: [comeco, hoje],
  };
}
export function conta(dados, meta, [de, ate]) {
  const r = { sim: 0, nao: 0, vazio: 0, total: 0 };
  for (const d of dias(de, ate)) {
    const x = dados[d]?.[meta];
    r[x === 1 ? "sim" : x === 0 ? "nao" : "vazio"]++; r.total++;
  }
  return r;
}
// Semanas inteiras de 2027 (segunda a domingo, a partir de 4/1) com 5 dias ou mais de verdura
export function semanasVerdura(dados, hoje) {
  let ok = 0;
  for (let s = "2027-01-04"; s <= hoje; s = mais(s, 7)) if (conta(dados, "v", [s, mais(s, 6)]).sim >= 5) ok++;
  return ok;
}
// Dias seguidos cumprindo; hoje ainda sem marcar não quebra a sequência
export function sequencia(dados, meta, hoje) {
  const comeco = periodos(hoje).ano[0];
  let d = dados[hoje]?.[meta] === undefined ? mais(hoje, -1) : hoje, n = 0;
  while (d >= comeco && dados[d]?.[meta] === 1) { n++; d = mais(d, -1); }
  return n;
}
// Confere uma cópia antes de restaurar: só aceita datas e marcas válidas
export function limpa(x) {
  const r = {};
  for (const [d, m] of Object.entries(x && typeof x === "object" ? x : {})) {
    if (!/^202[67]-\d\d-\d\d$/.test(d) || isNaN(Date.parse(d)) || !m) continue;
    const y = {};
    if (m.a === 0 || m.a === 1) y.a = m.a;
    if (m.v === 1) y.v = 1;
    if (m.i === 1) y.i = 1;
    if (Object.keys(y).length) r[d] = y;
  }
  return r;
}
