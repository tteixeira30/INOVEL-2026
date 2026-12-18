// GrowNear — Resultados do tratamento de dados do inquérito (ficheiro entregue com o relatório).
// Lê as respostas em bruto (GrowNear_Inquerito_Respostas.csv) com GrowNear_Analise_Estatistica.js,
// de onde vêm os dados, as funções estatísticas e as definições dos grupos, e escreve
// GrowNear_Resultados_Inquerito.pdf (A4): ficha técnica, variáveis, frequências, IC, testes,
// segmentos e cruzamentos. Uso: node GrowNear_Resultados_Inquerito.js
// Sem dependências npm. O PDF é impresso pelo Microsoft Edge sem interface; o HTML intermédio fica
// na pasta temporária do sistema. Se houver pdftotext (vem com o Git Bash), o índice leva os números
// de página. No fim, compara os valores calculados com os publicados em GrowNear_Analise_Resultados.md.

'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { execFileSync } = require('child_process');
const A = require('./GrowNear_Analise_Estatistica.js');
const {
  all, D, N, C, num, mean, sd, median, Z95, icMedia, icProp, icDifMedias, icDifProp,
  pUni, pBi, wilcoxon, mannWhitney, kruskal, friedman, crosstab, fisher2x2, spearman, lilliefors, skew, levene, welch, normCdf,
  f, pc, fp, escalas, props, P9mais10, mensal, P12_PM, P3_PM, P9_PM, grupos, P9_ORD, by, idade3, pagar3, papel3, zona3, motivo3,
  GRUPOS_NORMALIDADE, GRUPOS_LEVENE, H234, H56, LACUNAS, QI6_ZONAS, QI6_RECOLHA, FATORES, KW_PERFIL, MW_PERFIL, P8_ITENS,
} = A;

const PDF = path.join(__dirname, 'GrowNear_Resultados_Inquerito.pdf');
const HTML = path.join(os.tmpdir(), 'GrowNear_Resultados_Inquerito.html');

// =====================================================================
// Catálogo das 46 variáveis (uma por pergunta; uma por linha nas grelhas P6, P7, P8, P15 e P17)
// As categorias seguem a ordem do questionário e o texto exato do Google Forms.
// =====================================================================
const SIMNAO = ['Sim', 'Não'];
const ESC5 = ['1', '2', '3', '4', '5'];
const LIK = { tipo: 'Qualitativa (Likert 1–5)', escala: 'Ordinal', likert: true, cats: ESC5 };
const DIC = { tipo: 'Qualitativa dicotómica', escala: 'Nominal', cats: SIMNAO };
const VARS = [
  { cod: 'P1', oe: 'OE2', j: C.P1, nome: 'Local principal de compra', perg: 'Onde compra a maior parte das frutas e legumes frescos do seu agregado?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Hipermercado ou supermercado', 'Mercearia ou frutaria de bairro', 'Mercado municipal ou feira', 'Diretamente a um produtor', 'Online, com entrega em casa', 'Não compro: vêm de horta própria ou de familiares', 'Outro'] },
  { cod: 'P2', oe: 'OE2', j: C.P2, nome: 'Frequência de compra', perg: 'Com que frequência compra frutas e legumes frescos?', tipo: 'Qualitativa', escala: 'Ordinal', ord: true,
    cats: ['3 ou mais vezes por semana', '1 a 2 vezes por semana', '2 a 3 vezes por mês', '1 vez por mês ou menos', 'Nunca'] },
  { cod: 'P3', oe: 'OE2', j: C.P3, nome: 'Gasto semanal do agregado (classes de €)', perg: 'Quanto gasta o seu agregado, em média, por semana em frutas e legumes frescos?', tipo: 'Quantitativa agrupada em classes', escala: 'Ordinal', ord: true,
    cats: ['Menos de 10 €', '10 a 19 €', '20 a 29 €', '30 a 49 €', '50 € ou mais', 'Não sei'], foraOrdem: ['Não sei'] },
  { cod: 'P4', oe: 'OE2', j: C.P4, nome: 'Comprou diretamente a um produtor nos últimos 12 meses', perg: 'Nos últimos 12 meses, comprou frutas, legumes, ovos ou mel diretamente a um produtor?', ...DIC },
  { cod: 'P5', oe: 'OE2', j: C.P5, nome: 'Acesso regular a horta (própria, de familiares ou de vizinhos)', perg: 'Tem acesso regular a produtos de horta própria, de familiares ou de vizinhos?', ...DIC },
  ...['Mercado municipal ou feira', 'Cabaz de produtores (subscrição ou encomenda)', 'Anúncios ou grupos online (OLX, Facebook, WhatsApp)', 'App contra o desperdício (ex.: Too Good To Go)', 'Loja de produtos biológicos']
    .map((t, i) => ({ cod: `P6.${i + 1}`, grelha: 'P6', oe: 'OE2', j: C.P6[i], item: t, nome: `Comprou através de: ${t}`, ...DIC })),
  ...['Frescura', 'Sabor', 'Preço', 'Informação sobre a origem']
    .map((t, i) => ({ cod: `P7.${i + 1}`, grelha: 'P7', oe: 'OE2', j: C.P7[i], item: t, nome: `Satisfação atual: ${t.toLowerCase()}`, ...LIK })),
  ...P8_ITENS.map((t, i) => ({ cod: `P8.${i + 1}`, grelha: 'P8', oe: 'OE5', j: C.P8[i], item: t, nome: `Importância: ${t.toLowerCase()}`, ...LIK })),
  { cod: 'P9', oe: 'OE4', j: C.P9, nome: 'Tempo máximo de deslocação, só ida (classes de minutos)', perg: 'Qual o tempo máximo que aceitaria deslocar-se (só ida) para recolher uma encomenda?', tipo: 'Quantitativa agrupada em classes', escala: 'Ordinal', ord: true,
    cats: ['Não me deslocaria', 'Até 5 minutos', '6 a 10 minutos', '11 a 20 minutos', '21 a 30 minutos', 'Mais de 30 minutos'] },
  { cod: 'P10', oe: 'OE4', j: C.P10, nome: 'Forma de recolha preferida', perg: 'Como preferia recolher a encomenda?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Em casa do produtor', 'Num ponto de recolha (café, mercearia)', 'É-me indiferente', 'Só compraria com entrega em casa'] },
  { cod: 'P11', oe: 'OE4', j: C.P11, nome: 'Meio de transporte para a recolha', perg: 'Que meio de transporte usaria, na maioria das vezes, para a recolha?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['A pé', 'Carro ou mota', 'Transportes públicos', 'Bicicleta ou trotinete'] },
  { cod: 'P12', oe: 'OE6', j: C.P12, nome: 'Gasto previsto por encomenda (classes de €)', perg: 'Quanto pensa que gastaria, em média, por encomenda?', tipo: 'Quantitativa agrupada em classes', escala: 'Ordinal', ord: true,
    cats: ['Menos de 5 €', '5 a 9 €', '10 a 19 €', '20 a 29 €', '30 € ou mais'] },
  { cod: 'P13', oe: 'OE6', j: C.P13, nome: 'Forma de pagamento preferida', perg: 'Como preferia pagar?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Na app, no momento da reserva', 'Ao produtor, na recolha (dinheiro ou MB Way)', 'É-me indiferente'] },
  { cod: 'P14', oe: 'OE6', j: C.P14, nome: 'Aceita a taxa de serviço de 1,00 € numa encomenda de 10 €', perg: 'Numa encomenda de 10 €, aceitaria pagar uma taxa de serviço de 1,00 € que garante o reembolso se o produto não corresponder ao anunciado?', ...DIC },
  ...['Sentir-me-ia seguro a pagar antecipadamente na app a um produtor que não conheço', 'As avaliações de outros compradores aumentariam a minha confiança', 'Depois de conhecer o produtor, preferia combinar as compras seguintes diretamente com ele, fora da app']
    .map((t, i) => ({ cod: `P15.${i + 1}`, grelha: 'P15', oe: 'OE6', j: C.P15[i], item: t, nome: ['Confiança: seguro a pagar antecipadamente na app', 'Confiança: as avaliações aumentariam a confiança', 'Confiança: preferia combinar fora da app'][i], ...LIK })),
  { cod: 'P16', oe: 'OE6', j: C.P16, nome: 'Valor mínimo por encomenda aceitável', perg: 'Qual o valor mínimo por encomenda que consideraria aceitável?', tipo: 'Quantitativa discreta', escala: 'Ordinal (a 1.ª opção não é um valor)', ord: true,
    cats: ['Não aceitaria um valor mínimo', '5 €', '10 €', '15 €'] },
  ...['Aceito que só estejam disponíveis os produtos da época', 'Mesmo com pouca variedade, usaria a app para comprar o que houver']
    .map((t, i) => ({ cod: `P17.${i + 1}`, grelha: 'P17', oe: 'OE8', j: C.P17[i], item: t, nome: ['Aceita só produtos da época', 'Usaria a app mesmo com pouca variedade'][i], ...LIK })),
  { cod: 'P18', oe: 'OE8', j: C.P18, nome: 'Reação a um produto em falta', perg: 'Se o produto que procura não estivesse disponível, o que faria mais provavelmente?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Escolhia outro produto disponível na app', 'Pedia para ser avisado quando houvesse', 'Comprava noutro local e voltava à app mais tarde', 'Deixava de usar a app'] },
  { cod: 'P19', grelha: 'P19-20', oe: 'OE3', j: C.P19, item: 'Interesse em usar uma app como a GrowNear (1 = nada interessado, 5 = muito interessado)', nome: 'Interesse na app', ...LIK },
  { cod: 'P20', grelha: 'P19-20', oe: 'OE3', j: C.P20, item: 'Probabilidade de fazer uma compra nos primeiros 3 meses, se a app existisse na sua zona (1 = nada provável, 5 = muito provável)', nome: 'Probabilidade de compra em 3 meses', ...LIK },
  { cod: 'P21', oe: 'OE3', j: C.P21, nome: 'Frequência de uso prevista', perg: 'Com que frequência pensa que usaria a app para comprar?', tipo: 'Qualitativa', escala: 'Ordinal', ord: true,
    cats: ['Todas as semanas', '2 a 3 vezes por mês', '1 vez por mês', 'Menos de 1 vez por mês', 'Não usaria'] },
  { cod: 'P22', oe: 'OE3', j: C.P22, nome: 'Principal motivo para não usar a app', perg: 'Qual seria o principal motivo para não usar a app?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['A deslocação para recolher', 'Falta de confiança em produtores que não conheço', 'Pouca variedade ou só produtos da época', 'O preço dos produtos', 'A taxa de serviço', 'Prefiro os locais onde já compro', 'Não quero instalar mais uma app', 'Não vejo nenhum obstáculo'] },
  { cod: 'P23', oe: 'OE1', j: C.P23, nome: 'Idade (classes)', perg: 'Qual a sua idade?', tipo: 'Quantitativa agrupada em classes', escala: 'Ordinal', ord: true,
    cats: ['Menos de 18', '18 a 24', '25 a 34', '35 a 44', '45 a 54', '55 a 64', '65 ou mais'] },
  { cod: 'P24', oe: 'OE1', j: C.P24, nome: 'Género', perg: 'Qual o seu género?', tipo: 'Qualitativa', escala: 'Nominal', cats: ['Feminino', 'Masculino', 'Outro', 'Prefiro não responder'] },
  { cod: 'P25', oe: 'OE1', j: C.P25, nome: 'Região de residência', perg: 'Em que região reside?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Área Metropolitana do Porto', 'Norte (exceto Área Metropolitana do Porto)', 'Centro', 'Área Metropolitana de Lisboa', 'Alentejo', 'Algarve', 'Açores', 'Madeira', 'Resido fora de Portugal'],
    nota: 'A única resposta "Resido fora de Portugal" foi excluída da amostra válida (fora da população-alvo; ver 1.2).' },
  { cod: 'P26', oe: 'OE1', j: C.P26, nome: 'Zona de residência', perg: 'Como descreve a zona onde vive?', tipo: 'Qualitativa', escala: 'Nominal', cats: ['Urbana (cidade)', 'Suburbana (arredores de cidade)', 'Rural (vila ou aldeia)'] },
  { cod: 'P27', oe: 'OE1', j: C.P27, nome: 'Dimensão do agregado', perg: 'Quantas pessoas vivem no seu agregado, contando consigo?', tipo: 'Quantitativa discreta', escala: 'Ordinal (razão com a última classe aberta)', ord: true, cats: ['1', '2', '3', '4', '5 ou mais'] },
  { cod: 'P28', oe: 'OE1', j: C.P28, nome: 'Situação profissional', perg: 'Qual a sua situação profissional?', tipo: 'Qualitativa', escala: 'Nominal',
    cats: ['Estudante', 'Trabalhador-estudante', 'Trabalhador por conta de outrem', 'Trabalhador por conta própria', 'Desempregado', 'Reformado', 'Outra'] },
  { cod: 'P29', oe: 'OE1', j: C.P29, nome: 'Papel nas compras de alimentos', perg: 'Qual o seu papel nas compras de alimentos do agregado?', tipo: 'Qualitativa', escala: 'Nominal', cats: ['Sou o principal responsável', 'Partilho a responsabilidade', 'Não costumo fazer as compras'] },
];
if (VARS.length !== 46) throw new Error(`O catálogo tem ${VARS.length} variáveis em vez de 46`);
const V = Object.fromEntries(VARS.map(v => [v.cod, v]));
for (const v of VARS) { // nenhuma resposta fora das categorias previstas
  const fora = [...new Set(all.map(r => r[v.j]))].filter(x => !v.cats.includes(x));
  if (fora.length) throw new Error(`${v.cod}: respostas fora das categorias previstas: ${fora.join(' | ')}`);
}

// =====================================================================
// Construção do HTML
// =====================================================================
// "p = < 0,001" → "p < 0,001"; espaços não separáveis antes de %, €, p.p., min e à volta de =, <, ≥, ≤ seguidos de número
const esc = s => String(s).replace(/ = (?=< )/g, ' ').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/ (?=%|€|p\.p\.)/g, '\u00a0').replace(/(\d) (?=min\b)/g, '$1\u00a0')
  .replace(/(\S) (=|&lt;|&gt;|≥|≤) (?=[\d−±\[(])/g, '$1\u00a0$2\u00a0');
const R = html => ({ html });                       // célula com HTML já preparado
const cel = c => (c && typeof c === 'object' && 'html' in c) ? c.html : esc(c);
const B = [], TOC = [];
const add = s => B.push(s);
const par = html => add(`<p>${html}</p>`);
const h2 = (n, t) => { TOC.push([2, `${n}. ${t}`]); add(`<h2>${esc(`${n}. ${t}`)}</h2>`); };
const h3 = (n, t) => { TOC.push([3, `${n} ${t}`]); add(`<h3>${esc(`${n} ${t}`)}</h3>`); };
const h4 = t => add(`<h4>${esc(t)}</h4>`);
let nTab = 0;
// esq: colunas alinhadas à esquerda; larg: larguras; longa: a tabela pode partir-se entre páginas
function tabela({ titulo, pergunta, cab, linhas, total, esq = [0], larg, leitura, longa = false }) {
  nTab++;
  const cls = i => (esq.includes(i) ? ' class="e"' : '');
  const th = cab.map((c, i) => `<th${cls(i)}${larg && larg[i] ? ` style="width:${larg[i]}"` : ''}>${cel(c)}</th>`).join('');
  const tr = (l, k = '') => `<tr${k}>${l.map((c, i) => `<td${cls(i)}>${cel(c)}</td>`).join('')}</tr>`;
  return `<div class="bloco${longa ? ' longa' : ''}"><div class="legenda"><span class="num">Tabela ${nTab}.</span> ${esc(titulo)}</div>` +
    (pergunta ? `<div class="pergunta">${esc(pergunta)}</div>` : '') +
    `<table><thead><tr>${th}</tr></thead><tbody>${linhas.map(l => tr(l)).join('')}${total ? tr(total, ' class="total"') : ''}</tbody></table>` +
    (leitura ? `<div class="leitura">${cel(leitura)}</div>` : '') + '</div>';
}
const grelha = blocos => add(`<div class="grelha">${blocos.join('')}</div>`);

// ---------- Ajudas ----------
const cnt = (G, c) => G.filter(c).length;
const p1 = (k, n = N) => pc(k / n, 1);                       // "53,1 %"
const np = (k, n = N) => `${k} (${p1(k, n)})`;              // "60 (53,1 %)"
const fmed = x => (Number.isInteger(x) ? String(x) : f(x, 1));
const ic = (lo, hi, k = 2, u = '') => `[${f(lo, k)}${u} ; ${f(hi, k)}${u}]`;
const icp = (lo, hi, k = 0) => `[${pc(lo, k)} ; ${pc(hi, k)}]`;
const P19v = D.map(r => num(r, C.P19));
const interessado = r => num(r, C.P19) >= 4;
const nucleoF = r => num(r, C.P19) >= 4 && num(r, C.P20) >= 4 && mensal.includes(r[C.P21]);
const entusiastaF = r => num(r, C.P19) === 5 && num(r, C.P20) === 5;
const canalAlt = r => r[C.P4] === 'Sim' || C.P6.some(j => r[j] === 'Sim');
const usa23 = r => ['Todas as semanas', '2 a 3 vezes por mês'].includes(r[C.P21]);
const efeito = r => { const x = Math.round(r * 100) / 100; return x < 0.1 ? 'nulo' : x < 0.3 ? 'pequeno' : x < 0.5 ? 'médio' : 'grande'; };
const decide = p => (p < 0.05 ? 'Rejeita-se H0' : 'Não se rejeita H0');

// =====================================================================
// 1. Ficha técnica e tratamento dos dados
// =====================================================================
const porDia = {}; all.forEach(r => { const d = r[0].split(' ')[0]; porDia[d] = (porDia[d] || 0) + 1; });
const dia = d => d.split('/').reverse().slice(0, 2).join('/');                     // 2026/10/09 → 09/10
const hora = ts => { const m = ts.match(/ (\d+):(\d+):\d+ ([ap])\.m\./); return `${String(+m[1] % 12 + (m[3] === 'p' ? 12 : 0)).padStart(2, '0')}:${m[2]}`; };
const diasTxt = Object.entries(porDia).map(([d, k]) => `${dia(d)}: ${k}`).join(' · ');
const nPico = Math.max(...Object.values(porDia)), diaPico = dia(Object.keys(porDia).find(d => porDia[d] === nPico));
const chaves = all.map(r => r.slice(1).join('|')), nDup = chaves.filter((k, i) => chaves.indexOf(k) !== i).length;
const nVazias = all.reduce((s, r) => s + r.slice(1).filter(x => x === '').length, 0);
const excluidas = all.filter(r => !D.includes(r));
const nMenor18 = cnt(all, r => r[C.P23] === 'Menos de 18');
const tresIguais = all.filter(r => [...C.P7, ...C.P8].every(j => r[j] === '3'));
const nNunca = cnt(D, r => r[C.P2] === 'Nunca'), nNaoFaz = cnt(D, r => papel3(r) === 'Não faz'), nAmbos = cnt(D, r => r[C.P2] === 'Nunca' && papel3(r) === 'Não faz');
const S103 = D.filter(r => r[C.P2] !== 'Nunca' && papel3(r) !== 'Não faz');
const margemP = Z95 * Math.sqrt(0.25 / N);

h2(1, 'Ficha técnica e tratamento dos dados');
h3('1.1', 'Ficha técnica');
add(tabela({ titulo: 'Ficha técnica do estudo', cab: ['Elemento', 'Definição'], esq: [0, 1], larg: ['24%', '76%'], linhas: [
  ['Objetivo geral', 'Identificar os segmentos de compradores com maior interesse em comprar produtos locais a pequenos produtores através de uma app como a GrowNear, e as condições em que o fariam (objetivos específicos OE1 a OE8; hipóteses H1 a H6 definidas antes da recolha)'],
  ['Método', 'Inquérito por questionário online, autoadministrado (Google Forms)'],
  ['População-alvo', 'Residentes em Portugal com 18 anos ou mais'],
  ['Amostragem', 'Não probabilística, por conveniência (partilha por contactos do grupo e redes sociais). Assume-se que se aproxima de uma amostra aleatória; a limitação fica declarada e os resultados leem-se como indicativos'],
  ['Questionário', '29 perguntas fechadas, de resposta única e obrigatórias, sem pergunta-filtro, em 7 secções (OE2 → OE5 → OE4 → OE6 → OE8 → OE3 → OE1); escalas de 1 a 5 com legenda só nos extremos; 46 variáveis (2.1)'],
  ['Período de recolha', `08/10 a 11/10/2026. Respostas por dia: ${diasTxt} (${p1(nPico, all.length)} a ${diaPico})`],
  ['Respostas recebidas', `${all.length}, todas completas (${nVazias} campos vazios) e sem duplicados (${nDup} respostas repetidas)`],
  ['Amostra válida', `n = ${N}. Excluída ${excluidas.length} resposta "Resido fora de Portugal" (P25), fora da população-alvo. Nenhuma resposta "Menos de 18" (P23: ${nMenor18})`],
  ['Margem de erro', `±${f(100 * margemP, 1)} p.p. para uma proporção (95 %, n = ${N}, p = 0,5), assumindo amostragem aleatória. Mede só o erro do acaso, não o enviesamento de quem escolheu responder`],
  ['Cálculo', 'Script Node a partir do CSV exportado do Google Forms (GrowNear_Analise_Estatistica.js e este ficheiro), sem tratamento manual; método validado pelos professores na aula de 05/11'],
] }));

h3('1.2', 'Verificação e limpeza das respostas');
add(tabela({ titulo: 'Verificações feitas às 114 respostas e decisão', cab: ['Verificação', 'Resultado', 'Decisão'], esq: [0, 1, 2], larg: ['30%', '38%', '32%'], linhas: [
  ['Respostas incompletas ou duplicadas', `${nVazias} campos vazios; ${nDup} respostas repetidas`, 'Nada a corrigir'],
  ['Fora da população-alvo (P25, P23)', `${excluidas.length} "Resido fora de Portugal"; ${nMenor18} com menos de 18 anos`, `Excluída a resposta de fora de Portugal: n = ${N}`],
  ['Não compram frutas e legumes (P2 = "Nunca") ou não fazem as compras (P29)', `${nNunca} e ${nNaoFaz} respostas (${nAmbos} nas duas situações)`, `Mantidas; análise de sensibilidade sem elas (n = ${S103.length}, Tabela ${nTab + 2})`],
  ['1.ª resposta antes da divulgação', `${dia(all[0][0].split(' ')[0])}, ${hora(all[0][0])}`, 'Mantida: não foi um pré-teste do grupo'],
  ['Mesma resposta em todas as linhas de P7 e P8', `${tresIguais.length} resposta com "3" nas 12 linhas (${tresIguais.map(r => `${dia(r[0].split(' ')[0])}, ${hora(r[0])}`).join('; ')})`, 'Mantida: o resto da resposta é coerente'],
] }));
add(tabela({ titulo: 'Análise de sensibilidade: amostra sem quem nunca compra frutas e legumes nem faz compras', cab: ['Indicador', `Amostra válida (n = ${N})`, `Sem esses casos (n = ${S103.length})`], larg: ['46%', '27%', '27%'], linhas: [
  ['Interesse médio na app (P19)', f(mean(P19v)), f(mean(S103.map(r => num(r, C.P19))))],
  ['Interessados (P19 ≥ 4)', p1(cnt(D, interessado)), p1(cnt(S103, interessado), S103.length)],
  ['Aceita a taxa de 1,00 € (P14)', p1(cnt(D, r => r[C.P14] === 'Sim')), p1(cnt(S103, r => r[C.P14] === 'Sim'), S103.length)],
  ['Aceita deslocar-se mais de 10 minutos (P9)', p1(cnt(D, r => P9mais10.includes(r[C.P9]))), p1(cnt(S103, r => P9mais10.includes(r[C.P9])), S103.length)],
], leitura: 'As conclusões não mudam: mantêm-se as 113 respostas válidas.' }));

h3('1.3', 'Critérios do tratamento estatístico');
add(tabela({ titulo: 'Critérios aplicados a todas as análises', cab: ['Critério', 'Aplicação'], esq: [0, 1], larg: ['26%', '74%'], longa: true, linhas: [
  ['Nível de significância', 'α = 5 %. Testes bilaterais, exceto quando a hipótese indica um sentido (H1, H3 a H6 e QI3, unilaterais)'],
  ['Intervalos de confiança', 'A 95 % (z = 1,96). Médias: X̄ ± z·s/√n (σ desconhecido, n ≥ 30, teorema do limite central). Proporções: p̂ ± z·√(p̂(1 − p̂)/n), com n·p̂ ≥ 5 e n·(1 − p̂) ≥ 5 (a menor contagem usada é 18). Diferenças entre dois grupos independentes: (X̄₁ − X̄₂) ± z·√(s₁²/n₁ + s₂²/n₂), e o mesmo para proporções'],
  ['Escalas de 1 a 5', 'São ordinais: as estatísticas principais são a mediana, a moda e as percentagens % 4–5 e % 1–2. A média e o desvio-padrão (DP, com n − 1) apresentam-se por convenção, para comparar itens'],
  ['Testes não paramétricos', 'São os testes principais (Wilcoxon, Mann-Whitney, Kruskal-Wallis, Friedman, Spearman, qui-quadrado), porque as escalas são ordinais e a normalidade é rejeitada em todas as escalas (5.2). Aproximação à normal (todos os grupos com n ≥ 15), com correção de empates e de continuidade. Os testes paramétricos (z, t de Welch) ficam como confirmação'],
  ['Comparações múltiplas', 'Correção de Bonferroni (valor-p × número de comparações): 28 pares no Friedman (QI2), 3 pares de Dunn depois de um Kruskal-Wallis significativo (QI9) e 17 correlações (QI10 e QI12, α = 0,05/17)'],
  ['Qui-quadrado', 'Exige frequências esperadas de pelo menos 5 em 80 % das células e nenhuma abaixo de 1. Se não se cumprir, agrupam-se categorias (QI6, QI13) ou usa-se o teste exato de Fisher (2 × 2)'],
  ['Grupos pequenos', 'Grupos com menos de 30 respostas são agrupados (2.3) ou lidos com reserva: o teste pode não detetar diferenças reais (erro do tipo II)'],
  ['Dimensão do efeito', 'r = |z|/√n (Wilcoxon, Mann-Whitney; 0,1 pequeno, 0,3 médio, 0,5 grande), V de Cramér (qui-quadrado), ε² (Kruskal-Wallis), W de Kendall (Friedman)'],
] }));

h3('1.4', 'Médias das variáveis em classes');
par('O tempo, o gasto e a idade foram recolhidos em classes. Para estimar a média e o desvio-padrão de P3, P9 e P12, cada resposta toma o ponto médio da sua classe: X̄ = Σ fᵢ·xᵢ / n. Nas classes abertas usam-se os valores mais prudentes (decisão do grupo de 05/11); a alternativa fica como teste de sensibilidade (4.3).');
const pmTxt = o => Object.entries(o).map(([k, v]) => `${k} → ${f(v, Number.isInteger(v) ? 0 : 1)}`).join(' · ');
add(tabela({ titulo: 'Pontos médios atribuídos às classes', cab: ['Variável', 'Classe → ponto médio', 'n'], esq: [0, 1], larg: ['26%', '64%', '10%'], linhas: [
  ['P3 Gasto semanal (€)', pmTxt(P3_PM) + ' · "Não sei" excluído', D.filter(r => P3_PM[r[C.P3]] !== undefined).length],
  ['P9 Tempo máximo de deslocação (min)', pmTxt(P9_PM), N],
  ['P12 Gasto por encomenda (€)', pmTxt(P12_PM), N],
] }));

// =====================================================================
// 2. Variáveis em estudo
// =====================================================================
h2(2, 'Variáveis em estudo');
h3('2.1', 'Variáveis do questionário');
par('Cada pergunta é uma variável; as perguntas em grelha (P6, P7, P8, P15 e P17) dão uma variável por linha (P6.1 a P6.5, etc.), num total de 46. Não há variáveis intervalares medidas diretamente: as quantidades (tempo, dinheiro, idade) foram recolhidas em classes, o que as torna ordinais.');
const valoresTxt = v => (v.likert ? '1 a 5' : v.cats === SIMNAO ? 'Sim · Não' : `${v.cats.length} ${v.tipo.includes('classes') ? 'classes' : 'categorias'}${v.foraOrdem ? ' (com "Não sei")' : ''}`);
add(tabela({ titulo: 'As 46 variáveis, pela ordem do questionário', cab: ['Código', 'Variável', 'OE', 'Tipo', 'Escala de medida', 'Valores'], esq: [1, 3, 4], larg: ['8%', '40%', '6%', '20%', '15%', '11%'], longa: true,
  linhas: VARS.map(v => [v.cod, v.nome, v.oe, v.tipo, v.escala, valoresTxt(v)]),
  leitura: 'OE1 perfil · OE2 hábitos · OE3 interesse · OE4 deslocação · OE5 critérios · OE6 pagamento e taxa · OE8 sazonalidade. O OE7 (segmentos) não tem perguntas próprias: resulta dos cruzamentos (6).' }));

h3('2.2', 'Variáveis derivadas');
const lac = LACUNAS.map(([t, i8, i7]) => [t, mean(D.map(r => num(r, C.P8[i8]) - num(r, C.P7[i7])))]);
add(tabela({ titulo: 'Variáveis criadas na análise a partir das respostas', cab: ['Variável derivada', 'Definição', 'Tipo e escala', 'Usada em', `Resultado (n = ${N})`], esq: [0, 1, 2], larg: ['19%', '33%', '17%', '12%', '19%'], linhas: [
  ['Aceita mais de 10 minutos', 'P9 = "11 a 20", "21 a 30" ou "Mais de 30 minutos"', 'Dicotómica, nominal', 'H5 (QI4)', np(cnt(D, r => P9mais10.includes(r[C.P9])))],
  ['Interessado', 'P19 ≥ 4 (não interessado: P19 ≤ 3)', 'Dicotómica, nominal', 'OE3, OE7, QI13', np(cnt(D, interessado))],
  ['Núcleo de potenciais utilizadores', 'P19 ≥ 4, P20 ≥ 4 e P21 pelo menos mensal (todas as semanas, 2 a 3 vezes ou 1 vez por mês)', 'Dicotómica, nominal', 'OE3, metas', np(cnt(D, nucleoF))],
  ['Entusiasta', 'P19 = 5 e P20 = 5', 'Dicotómica, nominal', 'OE3, metas', np(cnt(D, entusiastaF))],
  ['Lacuna importância–satisfação', 'P8 − P7 no mesmo atributo, por inquirido', 'Quantitativa (diferença)', 'OE5, QI3', `Média: ${lac.map(([t, m]) => `${t.toLowerCase()} ${f(m)}`).join('; ')}`],
  ['Faixa etária agrupada', '18–34 · 35–54 · 55 ou mais (a partir de P23)', 'Qualitativa, ordinal', 'OE7, QI17', ['18–34', '35–54', '55+'].map(g => cnt(D, r => idade3(r) === g)).join(' · ')],
  ['Usou um canal alternativo', 'P4 = Sim ou pelo menos um "Sim" em P6', 'Dicotómica, nominal', 'OE2', np(cnt(D, canalAlt))],
] }));

h3('2.3', 'Agrupamentos de categorias usados nos testes');
const ng = (fn, labs) => labs.map(l => `${l} (${cnt(D, r => fn(r) === l)})`).join(' · ');
const transp = r => (r[C.P11] === 'A pé' ? 'A pé' : r[C.P11] === 'Carro ou mota' ? 'Carro ou mota' : 'Outro');
const regiao2 = r => (r[C.P25].includes('Porto') || r[C.P25].startsWith('Norte') ? 'Norte, incl. AM Porto' : 'Resto do país');
const local2 = r => (r[C.P1].startsWith('Hiper') ? 'Super ou hipermercado' : 'Outros locais');
add(tabela({ titulo: 'Grupos usados nos testes (n de cada grupo)', cab: ['Variável', 'Grupos (n)', 'Porquê', 'Usada em'], esq: [0, 1, 2], larg: ['17%', '43%', '27%', '13%'], linhas: [
  ['Zona (P26)', ng(zona3, ['Urbana', 'Suburbana', 'Rural']), 'Categorias do questionário; rural com n < 30, lida com reserva', 'H2, QI6, QI14'],
  ['Idade (P23)', ng(idade3, ['18–34', '35–54', '55+']), '7 classes não dão 30 respostas por grupo; os 35–44 têm só 7', 'QI17'],
  ['Região (P25)', ng(regiao2, ['Norte, incl. AM Porto', 'Resto do país']), 'Fora do Norte, do Centro e de Lisboa há só 3 respostas', 'QI17'],
  ['Local de compra (P1)', ng(local2, ['Super ou hipermercado', 'Outros locais']), 'As 5 categorias restantes somam 43', 'QI17'],
  ['Papel nas compras (P29)', ng(papel3, ['Principal', 'Partilha', 'Não faz']), 'Categorias do questionário', 'QI17'],
  ['Forma de pagamento (P13)', `${ng(pagar3, ['Na app', 'Indiferente', 'Na recolha'])}; em 2 grupos: app ou indiferente (${cnt(D, r => pagar3(r) !== 'Na recolha')}) · na recolha (${cnt(D, r => pagar3(r) === 'Na recolha')})`, '"Na app" tem só 18 respostas', 'QI8, QI9, QI18'],
  ['Recolha (P10)', 'Ponto de recolha · Indiferente · Outra (casa do produtor + só com entrega em casa)', 'Com 4 × 3 categorias, 33 % das frequências esperadas eram < 5', 'QI6'],
  ['Motivo para não usar (P22)', 'Sem obstáculo · Hábito (prefiro os locais onde já compro; não quero mais uma app) · Barreira da app (deslocação, preço, variedade, taxa, confiança)', 'Com 4 categorias, 25 % das frequências esperadas eram < 5', 'QI13'],
  ['Transporte (P11)', ng(transp, ['A pé', 'Carro ou mota', 'Outro']), '"Outro" (transportes públicos, bicicleta) fica de fora: n = 4', 'QI5'],
] }));

// =====================================================================
// 3. Frequências
// =====================================================================
function classeMediana(v, vals) {
  const ordem = v.cats.filter(c => !(v.foraOrdem || []).includes(c));
  const x = vals.filter(c => ordem.includes(c)).map(c => ordem.indexOf(c)).sort((a, b) => a - b), n = x.length;
  const lo = x[Math.floor((n - 1) / 2)], hi = x[Math.ceil((n - 1) / 2)];
  const t = lo === hi ? ordem[lo] : `entre "${ordem[lo]}" e "${ordem[hi]}"`;
  return n < vals.length ? `${t} (n = ${n}, sem "${v.foraOrdem.join('", "')}")` : t;
}
function freqCategorica(v) {
  const vals = D.map(r => r[v.j]), k = v.cats.map(c => vals.filter(x => x === c).length);
  let ac = 0;
  const linhas = v.cats.map((c, i) => { ac += k[i]; return [c, k[i], p1(k[i]), ...(v.ord ? [p1(ac)] : [])]; });
  const mx = Math.max(...k), moda = v.cats.filter((c, i) => k[i] === mx).join('" e "');
  const resumo = `Moda: "${moda}"${v.ord ? `; mediana: ${classeMediana(v, vals).replace(/^(?!entre)(.*?)( \(n =|$)/, '"$1"$2')}` : ''}.${v.nota ? ` ${v.nota}` : ''}`;
  return tabela({ titulo: `${v.cod} — ${v.nome}`, pergunta: v.perg, cab: ['Resposta', 'n', '%', ...(v.ord ? ['% acum.'] : [])], esq: [0],
    larg: v.ord ? ['58%', '11%', '15%', '16%'] : ['66%', '14%', '20%'], linhas, total: ['Total', N, '100,0 %', ...(v.ord ? [''] : [])], leitura: resumo });
}
function freqLikert(titulo, perg, vs) {
  const linhas = vs.map(v => {
    const a = D.map(r => num(r, v.j)), k = [1, 2, 3, 4, 5].map(x => a.filter(y => y === x).length), mx = Math.max(...k);
    return [v.cod, v.item, ...k.map(c => R(`${c}<br><span class="pct">${esc(p1(c))}</span>`)), fmed(median(a)), [1, 2, 3, 4, 5].filter((x, i) => k[i] === mx).join(' e '),
      f(mean(a)), f(sd(a)), p1(k[3] + k[4]), p1(k[0] + k[1])];
  });
  return tabela({ titulo, pergunta: perg, cab: ['Cód.', 'Item', '1', '2', '3', '4', '5', 'Mediana', 'Moda', 'Média', 'DP', '%\u00a04–5', '%\u00a01–2'], esq: [1],
    larg: ['6%', '25.5%', '5.8%', '5.8%', '5.8%', '5.8%', '5.8%', '7.5%', '6%', '6%', '5%', '7.5%', '7.5%'], linhas,
    leitura: 'Em cada célula de 1 a 5: número de respostas e % (n = 113). Média e DP por convenção (escala ordinal).' });
}
function freqSimNao(titulo, perg, vs) {
  return tabela({ titulo, pergunta: perg, cab: ['Código', 'Linha', 'Sim (n)', 'Sim (%)', 'Não (n)', 'Não (%)'], esq: [1], larg: ['8%', '48%', '11%', '11%', '11%', '11%'],
    linhas: vs.map(v => { const s = cnt(D, r => r[v.j] === 'Sim'); return [v.cod, v.item, s, p1(s), N - s, p1(N - s)]; }) });
}
const fc = (...cods) => grelha(cods.map(c => freqCategorica(V[c])));
const grupo = g => VARS.filter(v => v.grelha === g);

h2(3, `Frequências (n = ${N})`);
par(`Frequências absolutas (n) e relativas (%) das 46 variáveis, pela ordem do questionário e agrupadas por secção. Nas variáveis ordinais junta-se a % acumulada e a classe mediana; nas escalas de 1 a 5, a mediana, a moda, a média, o desvio-padrão e as percentagens % 4–5 e % 1–2. As categorias sem respostas também se mostram.`);
h3('3.1', 'Hábitos de compra (OE2: P1 a P7)');
fc('P1', 'P2'); fc('P3', 'P4', 'P5');
add(freqSimNao('P6 — Canais usados nos últimos 12 meses (grelha Sim/Não)', 'Nos últimos 12 meses, comprou frutas ou legumes através de cada um destes meios?', grupo('P6')));
add(freqLikert('P7 — Satisfação com as frutas e legumes que compra atualmente', 'Qual o seu grau de satisfação com as frutas e legumes que compra atualmente? (1 = Nada satisfeito, 5 = Muito satisfeito)', grupo('P7')));
h3('3.2', 'Critérios de compra (OE5: P8)');
add(freqLikert('P8 — Importância de cada fator na compra de frutas e legumes', 'Que importância tem cada fator quando compra frutas e legumes? (1 = Nada importante, 5 = Muito importante)', grupo('P8')));
h3('3.3', 'Recolha e deslocação (OE4: P9 a P11)');
fc('P9', 'P10', 'P11');
h3('3.4', 'Pagamento e taxa (OE6: P12 a P16)');
fc('P12', 'P13', 'P14');
add(freqLikert('P15 — Confiança no pagamento e na plataforma', 'Indique o seu grau de concordância. (1 = Discordo totalmente, 5 = Concordo totalmente)', grupo('P15')));
fc('P16');
h3('3.5', 'Produtos da época (OE8: P17 e P18)');
add(freqLikert('P17 — Aceitação da oferta limitada à época', 'Indique o seu grau de concordância. (1 = Discordo totalmente, 5 = Concordo totalmente)', grupo('P17')));
fc('P18');
h3('3.6', 'Interesse na app (OE3: P19 a P22)');
add(freqLikert('P19 e P20 — Interesse na app e probabilidade de compra', 'Escalas lineares de 1 a 5, medidas no fim do questionário, já com a deslocação, a taxa e a sazonalidade conhecidas.', grupo('P19-20')));
fc('P21', 'P22');
h3('3.7', 'Perfil dos inquiridos (OE1: P23 a P29)');
fc('P23', 'P24', 'P25', 'P26', 'P27', 'P28', 'P29');

// =====================================================================
// 4. Intervalos de confiança
// =====================================================================
h2(4, 'Intervalos de confiança (95 %)');
par('Os valores das secções 2 e 3 descrevem a amostra; os intervalos de confiança estimam o valor na população, assumindo que a amostra por conveniência se aproxima de uma aleatória (1.1). Métodos e condições em 1.3.');
h3('4.1', 'Escalas de 1 a 5: média e proporção com 4–5');
const icEsc = escalas.map(([nome, j]) => { const a = D.map(r => num(r, j)), m = icMedia(a), p = icProp(a.filter(x => x >= 4).length, N); return { nome, m, p }; });
add(tabela({ titulo: 'IC 95 % para a média e para a proporção que responde 4 ou 5', cab: ['Variável', 'n', 'Média', 'DP', 'IC 95 % da média', 'Margem', '% 4–5', 'IC 95 % de % 4–5'], esq: [0],
  larg: ['37%', '5%', '7%', '6%', '13%', '8%', '8%', '16%'],
  linhas: icEsc.map(({ nome, m, p }) => [nome, N, f(m.m), f(m.s), ic(m.lo, m.hi), `±${f(m.e)}`, pc(p.p), icp(p.lo, p.hi)]),
  leitura: 'O IC da média serve para comparar itens; o IC de % 4–5 é a leitura mais segura, porque não pressupõe distâncias iguais entre os pontos da escala.' }));

h3('4.2', 'Proporções');
const icProps = props.map(([nome, cond]) => ({ nome, r: icProp(cnt(D, cond), N) }));
add(tabela({ titulo: 'IC 95 % para proporções', cab: ['Indicador', 'Casos', 'Proporção', 'IC 95 %', 'Margem'], esq: [0], larg: ['50%', '10%', '11%', '18%', '11%'],
  linhas: icProps.map(({ nome, r }) => [nome, `${r.x}/${r.n}`, pc(r.p, 1), icp(r.lo, r.hi, 1), `±${f(100 * r.e, 1)} p.p.`]),
  leitura: `Condição da aproximação à normal cumprida em todos: a menor contagem (casos ou não casos) é ${Math.min(...icProps.map(({ r }) => Math.min(r.x, r.n - r.x)))}.` }));

h3('4.3', 'Variáveis em classes: médias pelos pontos médios');
const CLASSES = [['P12 Gasto por encomenda (€)', C.P12, P12_PM], ['P3 Gasto semanal do agregado (€; sem "Não sei")', C.P3, P3_PM], ['P9 Tempo máximo de deslocação (min)', C.P9, P9_PM]];
const icCl = CLASSES.map(([nome, j, pm]) => ({ nome, r: icMedia(D.map(r => pm[r[j]]).filter(x => x !== undefined)) }));
add(tabela({ titulo: 'IC 95 % para a média das variáveis em classes', cab: ['Variável', 'n', 'Média estimada', 'DP', 'IC 95 %', 'Margem'], esq: [0], larg: ['42%', '8%', '13%', '9%', '17%', '11%'],
  linhas: icCl.map(({ nome, r }) => [nome, r.n, f(r.m), f(r.s), ic(r.lo, r.hi), `±${f(r.e)}`]),
  leitura: `Taxa decidida (0,50 € + 5 % do valor reservado) sobre o gasto médio por encomenda: ${f(0.5 + 0.05 * icCl[0].r.m)} € (IC: ${f(0.5 + 0.05 * icCl[0].r.lo)} € a ${f(0.5 + 0.05 * icCl[0].r.hi)} €).` }));
const alt = (nome, j, pm, mud, txtUsado, txtAlt, k = 2, u = '') => {
  const usado = icMedia(D.map(r => pm[r[j]]).filter(x => x !== undefined)), pm2 = { ...pm, ...mud };
  const a2 = D.map(r => pm2[r[j]]).filter(x => x !== undefined && x !== null);
  return [nome, `${txtUsado} → ${f(usado.m, k)}${u}`, txtAlt, a2.length, `${f(mean(a2), k)}${u}`];
};
const sensClasses = [
  alt('P12 Gasto por encomenda', C.P12, P12_PM, { '30 € ou mais': 40 }, '"30 € ou mais" = 35 €', '"30 € ou mais" = 40 €', 2, ' €'),
  alt('P3 Gasto semanal', C.P3, P3_PM, { '50 € ou mais': 75 }, '"50 € ou mais" = 60 €', '"50 € ou mais" = 75 €', 2, ' €'),
  alt('P9 Tempo de deslocação', C.P9, P9_PM, { 'Não me deslocaria': null }, '"Não me deslocaria" = 0 min', 'Excluir "Não me deslocaria"', 1, ' min'),
];
add(tabela({ titulo: 'Sensibilidade das médias ao valor das classes abertas', cab: ['Variável', 'Valor usado → média', 'Alternativa', 'n', 'Média com a alternativa'], esq: [0, 1, 2], larg: ['22%', '30%', '26%', '7%', '15%'],
  linhas: sensClasses, leitura: `Nenhuma conclusão muda (com 40 €, a taxa média por encomenda passaria de ${f(0.5 + 0.05 * icCl[0].r.m)} € para ${f(0.5 + 0.05 * mean(D.map(r => ({ ...P12_PM, '30 € ou mais': 40 })[r[C.P12]])))} €).` }));

h3('4.4', 'Diferenças entre grupos no interesse (P19)');
const icGr = grupos.map(([nome, g1, g2]) => {
  const a = D.filter(g1).map(r => num(r, C.P19)), b = D.filter(g2).map(r => num(r, C.P19));
  return { nome, a, b, dm: icDifMedias(a, b), dp: icDifProp(a.filter(x => x >= 4).length, a.length, b.filter(x => x >= 4).length, b.length) };
});
add(tabela({ titulo: 'IC 95 % para a diferença de médias e de % de interessados entre dois grupos', cab: ['Comparação (grupo 1 − grupo 2)', 'n1 / n2', 'Diferença de médias', 'IC 95 %', 'Diferença em % interessados', 'IC 95 %'], esq: [0],
  larg: ['34%', '9%', '12%', '14%', '13%', '18%'],
  linhas: icGr.map(({ nome, a, b, dm, dp }) => [nome, `${a.length} / ${b.length}`, f(dm.d), ic(dm.lo, dm.hi), `${f(100 * dp.d, 1)} p.p.`, `${ic(100 * dp.lo, 100 * dp.hi, 1)} p.p.`]),
  leitura: 'Só a preferência de pagamento tem um IC que exclui o zero nas duas medidas; a horta exclui-o por pouco na % de interessados. Os testes da secção 5 decidem.' }));

h3('4.5', 'Precisão e dimensão da amostra');
const s19 = sd(P19v);
add(tabela({ titulo: 'Dimensão da amostra necessária para cada precisão (95 %)', cab: ['Objetivo de precisão', 'n necessário'], esq: [0], larg: ['75%', '25%'], linhas: [
  ...[0.10, 0.05, 0.03].map(E => [`Proporção com margem de ±${f(100 * E, 0)} p.p. (pior caso, p = 0,5): n = z²·p(1 − p)/E²`, Math.ceil(Z95 ** 2 * 0.25 / E ** 2)]),
  ...[0.2, 0.15, 0.1].map(E => [`Média de P19 com margem de ±${f(E)} (s = ${f(s19)}): n = (z·s/E)²`, Math.ceil((Z95 * s19 / E) ** 2)]),
  [`Margem atual para uma proporção (n = ${N}, p = 0,5)`, `±${f(100 * margemP, 1)} p.p.`],
  [`Margem atual para a média de P19 (n = ${N})`, `±${f(Z95 * s19 / Math.sqrt(N))}`],
  ['Margem para uma proporção num segmento de 50 pessoas', `±${f(100 * Z95 * Math.sqrt(0.25 / 50), 1)} p.p.`],
] }));

// =====================================================================
// 5. Testes de hipóteses
// =====================================================================
h2(5, 'Testes de hipóteses');
h3('5.1', 'Procedimento, questões de investigação e escolha do teste');
par('Passos de cada teste: (1) definir H0 e H1; (2) fixar α = 5 %; (3) escolher a estatística de teste; (4) identificar a região de rejeição; (5) calcular a estatística e o valor-p; (6) decidir. Rejeita-se H0 quando o valor-p é menor do que α. As hipóteses H1 a H6 foram definidas antes da recolha e são casos particulares das questões de investigação (QI).');
add(tabela({ titulo: 'Escolha do teste segundo a situação e a escala da variável', cab: ['Situação', 'Variável ordinal (escala 1–5 ou classes)', 'Variável nominal (categorias, Sim/Não)'], esq: [0, 1, 2], larg: ['34%', '33%', '33%'], linhas: [
  ['Um grupo comparado com um valor', 'Wilcoxon a uma amostra', 'Teste z a uma proporção'],
  ['Dois grupos independentes', 'Mann-Whitney', 'Qui-quadrado (ou teste exato de Fisher)'],
  ['Três ou mais grupos independentes', 'Kruskal-Wallis (+ Dunn com Bonferroni)', 'Qui-quadrado'],
  ['Duas medições na mesma pessoa', 'Wilcoxon emparelhado', 'McNemar (não usado)'],
  ['Três ou mais medições na mesma pessoa', 'Friedman (+ Wilcoxon emparelhado com Bonferroni)', 'Cochran (não usado)'],
  ['Associação entre duas variáveis ordinais', 'Correlação de Spearman', '—'],
] }));
const QI = [
  ['QI1', 'Quem tem acesso a horta também é quem já compra diretamente a produtores?', 'OE2', 'P5 × P4 (nominais)', 'Qui-quadrado 2 × 2; Fisher', '—'],
  ['QI2', 'Os oito fatores de compra têm a mesma importância?', 'OE5', 'P8, 8 itens (ordinais, medidas repetidas)', 'Friedman; Wilcoxon emparelhado com Bonferroni', '—'],
  ['QI3', 'A importância de frescura, preço e origem é superior à satisfação atual?', 'OE5', 'P8 × P7 no mesmo atributo (emparelhadas)', 'Wilcoxon emparelhado (unilateral)', '—'],
  ['QI4', 'Pelo menos metade aceita deslocar-se mais de 10 minutos?', 'OE4', 'Aceita mais de 10 minutos (dicotómica)', 'Teste z a uma proporção', 'H5'],
  ['QI5', 'O tempo máximo de deslocação depende do meio de transporte?', 'OE4', 'P9 (ordinal) × P11 (a pé / carro ou mota)', 'Mann-Whitney', '—'],
  ['QI6', 'A forma de recolha preferida depende da zona de residência?', 'OE4', 'P10 × P26 (nominais)', 'Qui-quadrado', '—'],
  ['QI7', 'Pelo menos metade aceita a taxa de 1,00 € numa encomenda de 10 €?', 'OE6', 'P14 (dicotómica)', 'Teste z a uma proporção', 'H6'],
  ['QI8', 'A aceitação da taxa depende da forma de pagamento preferida?', 'OE6', 'P14 × P13 (nominais)', 'Qui-quadrado', '—'],
  ['QI9', 'A confiança em pagar antecipadamente difere com a forma de pagamento preferida?', 'OE6', 'P15.1 (ordinal) × P13 (3 grupos)', 'Kruskal-Wallis; Dunn com Bonferroni', '—'],
  ['QI10', 'Quem aceita uma oferta limitada à época tem mais interesse?', 'OE8', 'P17 (2 itens) × P19 (ordinais)', 'Spearman', '—'],
  ['QI11', 'O interesse na app é superior ao ponto neutro (3)?', 'OE3', 'P19 (ordinal)', 'Wilcoxon a uma amostra; z a uma média', 'H1'],
  ['QI12', 'Que fatores estão associados ao interesse na app?', 'OE3', 'P19 × P7, P8, P15, P17 (ordinais)', 'Spearman com Bonferroni', '—'],
  ['QI13', 'O motivo para não usar difere entre interessados e não interessados?', 'OE3', 'P22 × interessado (nominais)', 'Qui-quadrado (categorias agrupadas)', '—'],
  ['QI14', 'O interesse difere entre zonas de residência?', 'OE7', 'P19 × P26 (3 grupos)', 'Kruskal-Wallis; Mann-Whitney urbana/rural', 'H2'],
  ['QI15', 'Quem já comprou a um produtor tem mais interesse?', 'OE7', 'P19 × P4', 'Mann-Whitney (unilateral)', 'H3'],
  ['QI16', 'Quem tem acesso a horta tem menos interesse?', 'OE7', 'P19 × P5', 'Mann-Whitney (unilateral)', 'H4'],
  ['QI17', 'O interesse difere segundo o perfil (idade, género, região, papel, local de compra)?', 'OE7', 'P19 × P23, P24, P25, P29, P1 (agrupadas)', 'Kruskal-Wallis; Mann-Whitney', '—'],
  ['QI18', 'O interesse difere segundo a forma de pagamento preferida?', 'OE7', 'P19 × P13 (3 grupos)', 'Kruskal-Wallis; Mann-Whitney', '—'],
];
add(tabela({ titulo: 'Questões de investigação (QI1 a QI18), variáveis e método', cab: ['QI', 'Questão', 'OE', 'Variáveis', 'Método', 'Hipótese'], esq: [1, 3, 4], larg: ['5.5%', '34.5%', '6%', '24%', '21%', '9%'], linhas: QI, longa: true }));

h3('5.2', 'Verificação dos pressupostos');
par('Os testes paramétricos (t, ANOVA) exigem dados intervalares, distribuição normal e variâncias homogéneas. As escalas de 1 a 5 são ordinais (falha o 1.º pressuposto); a normalidade testa-se com o teste de Lilliefors (Kolmogorov-Smirnov com média e desvio-padrão estimados; valor crítico a 5 % ≈ 0,886/√n) e a homogeneidade das variâncias com o teste de Levene (versão de Brown-Forsythe, desvios à mediana).');
const lil = escalas.map(([nome, j]) => { const a = D.map(r => num(r, j)); return { nome, sk: skew(a), L: lilliefors(a) }; });
add(tabela({ titulo: 'Normalidade das 19 escalas de 1 a 5 (Lilliefors)', cab: ['Variável', 'Assimetria', 'D', 'Valor crítico (5 %)', 'Normal?'], esq: [0], larg: ['52%', '12%', '12%', '14%', '10%'],
  linhas: lil.map(({ nome, sk, L }) => [nome, f(Math.abs(sk) < 0.005 ? 0 : sk), f(L.D, 3), f(L.crit, 3), L.D > L.crit ? 'não' : 'sim']),
  leitura: `Normalidade rejeitada em todas (D entre ${f(Math.min(...lil.map(x => x.L.D)), 3)} e ${f(Math.max(...lil.map(x => x.L.D)), 3)}): é o esperado numa escala discreta de 5 pontos.` }));
const lilG = GRUPOS_NORMALIDADE.map(([nome, cond]) => { const a = by(cond); return [nome, a.length, lilliefors(a)]; });
const lev = GRUPOS_LEVENE.map(([nome, gs]) => [nome, gs, levene(gs)]);
add(tabela({ titulo: 'Normalidade de P19 dentro dos grupos de H2 a H4 (Lilliefors)', cab: ['Grupo', 'n', 'D', 'Valor crítico (5 %)', 'Normal?'], esq: [0], larg: ['40%', '12%', '16%', '18%', '14%'],
  linhas: lilG.map(([nome, n, L]) => [nome, n, f(L.D, 3), f(L.crit, 3), L.D > L.crit ? 'não' : 'sim']) }));
add(tabela({ titulo: 'Homogeneidade das variâncias de P19 (Levene)', cab: ['Grupos comparados', 'DP de cada grupo', 'Estatística', 'p', 'Variâncias iguais?'], esq: [0], larg: ['32%', '22%', '18%', '12%', '16%'],
  linhas: lev.map(([nome, gs, L]) => [nome, gs.map(g => f(sd(g))).join(' / '), `F(${L.d1}, ${L.d2}) = ${f(L.F)}`, fp(L.p), L.p >= 0.05 ? 'sim' : 'não']),
  leitura: 'Nas 3 formas de pagamento as variâncias diferem: o Kruskal-Wallis da QI18 lê-se como "um grupo tende a valores mais altos".' }));
// Frequências esperadas dos testes do qui-quadrado
const t1 = crosstab(D.map(r => r[C.P5]), D.map(r => r[C.P4]), ['Sim', 'Não'], ['Sim', 'Não']);
const t6 = []; for (const [nomeZ, zf, zl] of QI6_ZONAS) for (const [nomeR, rf, rl] of QI6_RECOLHA) t6.push({ nome: `${nomeR} × ${nomeZ}`, dim: `${rl.length} × ${zl.length}`, t: crosstab(D.map(rf), D.map(zf), rl, zl), rl, zl });
const t8 = crosstab(D.map(r => r[C.P14]), D.map(pagar3), ['Sim', 'Não'], ['Na app', 'Indiferente', 'Na recolha']);
const interessadoTxt = r => (interessado(r) ? 'Interessado' : 'Não interessado');
const t13 = crosstab(D.map(motivo3), D.map(interessadoTxt), ['Sem obstáculo', 'Hábito', 'Barreira da app'], ['Interessado', 'Não interessado']);
const motivo4 = r => (motivo3(r) !== 'Barreira da app' ? motivo3(r) : r[C.P22].startsWith('Falta de confiança') ? 'Confiança' : 'Operacional');
const t13b = crosstab(D.map(motivo4), D.map(interessadoTxt), ['Sem obstáculo', 'Hábito', 'Operacional', 'Confiança'], ['Interessado', 'Não interessado']);
const condQ = t => t.pctE5 <= 0.2 && t.minE >= 1;
add(tabela({ titulo: 'Condições dos testes do qui-quadrado (frequências esperadas E)', cab: ['Teste', 'Tabela', 'E mínima', '% células com E < 5', 'Condições cumpridas?', 'Uso'], esq: [0, 5], larg: ['34%', '8%', '10%', '13%', '12%', '23%'], linhas: [
  ['QI1 Horta (P5) × compra direta (P4)', '2 × 2', f(t1.minE, 1), pc(t1.pctE5), condQ(t1) ? 'sim' : 'não', 'Usado (e confirmado com Fisher)'],
  ...t6.map(({ nome, dim, t }) => [`QI6 Recolha: ${nome}`, dim, f(t.minE, 1), pc(t.pctE5), condQ(t) ? 'sim' : 'não', condQ(t) ? 'Usado na decisão' : 'Só indicativo']),
  ['QI8 Taxa (P14) × forma de pagamento (P13)', '2 × 3', f(t8.minE, 1), pc(t8.pctE5), condQ(t8) ? 'sim' : 'não', 'Usado'],
  ['QI13 Motivo (4 categorias) × interessado', '4 × 2', f(t13b.minE, 1), pc(t13b.pctE5), condQ(t13b) ? 'sim' : 'não', 'Agrupado: operacional + confiança'],
  ['QI13 Motivo (3 categorias) × interessado', '3 × 2', f(t13.minE, 1), pc(t13.pctE5), condQ(t13) ? 'sim' : 'não', 'Usado'],
], leitura: 'Nos testes z a uma proporção (H5, H6), n·p₀ = n·(1 − p₀) = 56,5 ≥ 5: a aproximação à normal é válida.' }));

h3('5.3', 'Hipóteses H1 a H6');
const w1 = wilcoxon(P19v.map(x => x - 3)), m1 = icMedia(P19v), z1 = (m1.m - 3) / (m1.s / Math.sqrt(N)), pw1 = pUni(w1.z);
const HG = H234.map(([nome, g1, g2, alt2]) => {
  const a = by(g1), b = by(g2), mw = mannWhitney(a, b), we = welch(a, b);
  const p = alt2 === 'bi' ? pBi(mw.z) : alt2 === 'gt' ? pUni(mw.z) : 1 - pUni(mw.z);
  const pw = alt2 === 'bi' ? we.p2 : (alt2 === 'gt' ? we.t > 0 : we.t < 0) ? we.p2 / 2 : 1 - we.p2 / 2;
  const zm = (mean(a) - mean(b)) / Math.sqrt(sd(a) ** 2 / a.length + sd(b) ** 2 / b.length);
  const x1 = a.filter(x => x >= 4).length, x2 = b.filter(x => x >= 4).length, pp = (x1 + x2) / (a.length + b.length);
  const zp = (x1 / a.length - x2 / b.length) / Math.sqrt(pp * (1 - pp) * (1 / a.length + 1 / b.length));
  const pz = z => (alt2 === 'bi' ? pBi(z) : alt2 === 'gt' ? pUni(z) : normCdf(z));
  const se = Math.sqrt(sd(a) ** 2 / a.length + sd(b) ** 2 / b.length), dObs = Math.abs(mean(a) - mean(b));
  return { nome, a, b, mw, we, p, pw, zm, pzm: pz(zm), x1, x2, zp, pzp: pz(zp), mdd: (1.959964 + 0.841621) * se, dObs, pot: normCdf(dObs / se - 1.959964) };
});
const [H2, H3, H4] = HG;
const H5H6 = H56.map(([nome, cond, alt2]) => { const x = cnt(D, cond), p = x / N, z = (p - 0.5) / Math.sqrt(0.25 / N); return { x, p, z, pv: alt2 === 'lt' ? normCdf(z) : pUni(z) }; });
const [H5, H6] = H5H6;
add(tabela({ titulo: 'Testes às hipóteses H1 a H6 (α = 5 %)', cab: ['#', 'H0', 'H1', 'Teste', 'Estatística', 'Região de rejeição', 'Valor-p', 'Decisão'], esq: [1, 2, 3, 4, 7],
  larg: ['4%', '17%', '12%', '13%', '17%', '9%', '7%', '21%'], linhas: [
    ['H1', 'Mediana do interesse (P19) = 3', 'Mediana > 3', 'Wilcoxon a uma amostra (unilateral)', `W+ = ${f(w1.W, 1)}; n = ${w1.n} (sem as ${N - w1.n} respostas iguais a 3); z = ${f(w1.z)}`, 'z > 1,645', fp(pw1), `${decide(pw1)}: hipótese ${pw1 < 0.05 ? 'confirmada' : 'não confirmada'}`],
    ['H2', 'Interesse igual em zona urbana e rural', 'Diferente', 'Mann-Whitney (bilateral)', `U = ${f(H2.mw.U, 1)}; z = ${f(H2.mw.z)}`, '|z| > 1,96', fp(H2.p), decide(H2.p)],
    ['H3', 'Interesse igual entre quem comprou e quem não comprou a um produtor', 'Quem comprou tem mais', 'Mann-Whitney (unilateral)', `U = ${f(H3.mw.U, 1)}; z = ${f(H3.mw.z)}`, 'z > 1,645', fp(H3.p), `${decide(H3.p)}${H3.mw.z < 0 ? ' (diferença no sentido contrário ao previsto)' : ''}`],
    ['H4', 'Interesse igual com e sem acesso a horta', 'Quem tem horta tem menos', 'Mann-Whitney (unilateral)', `U = ${f(H4.mw.U, 1)}; z = ${f(H4.mw.z)}`, 'z < −1,645', fp(H4.p), H4.p < 0.05 ? 'Rejeita-se H0 por pouco: lê-se como indício, não como confirmação (decisão do grupo)' : decide(H4.p)],
    ['H5', 'Proporção que aceita deslocar-se mais de 10 minutos = 0,5 (ou mais)', 'Menos de 0,5', 'Teste z a uma proporção (unilateral)', `p̂ = ${pc(H5.p, 1)} (${H5.x}/${N}); z = ${f(H5.z)}`, 'z < −1,645', fp(H5.pv), `${decide(H5.pv)}: a hipótese do grupo ("pelo menos metade") é rejeitada`],
    ['H6', 'Proporção que aceita a taxa = 0,5', 'Mais de 0,5', 'Teste z a uma proporção (unilateral)', `p̂ = ${pc(H6.p, 1)} (${H6.x}/${N}); z = ${f(H6.z)}`, 'z > 1,645', fp(H6.pv), `${decide(H6.pv)}: hipótese ${H6.pv < 0.05 ? 'confirmada' : 'não confirmada'}`],
  ] }));
const grpTxt = (rot, g) => `${rot}: n = ${g.length}; mediana ${fmed(median(g))}; média ${f(mean(g))}`;
add(tabela({ titulo: 'Grupos comparados e dimensão do efeito', cab: ['#', 'Grupo 1', 'Grupo 2', 'Efeito r = |z|/√n'], esq: [1, 2], larg: ['6%', '38%', '38%', '18%'], linhas: [
  ['H1', grpTxt('Todos', P19v), 'Valor de referência: 3', `${f(w1.r)} (${efeito(w1.r)})`],
  ['H2', grpTxt('Urbana', H2.a), grpTxt('Rural', H2.b), `${f(H2.mw.r)} (${efeito(H2.mw.r)})`],
  ['H3', grpTxt('Comprou a um produtor', H3.a), grpTxt('Não comprou', H3.b), `${f(H3.mw.r)} (${efeito(H3.mw.r)})`],
  ['H4', grpTxt('Com horta', H4.a), grpTxt('Sem horta', H4.b), `${f(H4.mw.r)} (${efeito(H4.mw.r)})`],
] }));
const igual = (pNP, pP) => ((pNP < 0.05) === (pP < 0.05) ? 'sim' : 'não');
add(tabela({ titulo: 'Confirmação com os testes paramétricos (σ² ≈ s²; em H2 o grupo rural tem só 15)', cab: ['#', 'Teste paramétrico', 'z à diferença de médias', 'z à diferença de % de interessados (p agrupado)', 'Mesma conclusão?'], esq: [1, 2, 3, 4],
  larg: ['5%', '30%', '19%', '28%', '18%'], linhas: [
    ['H1', `z a uma média = (X̄ − 3)/(s/√n) = ${f(z1)}; p ${fp(pUni(z1)).startsWith('<') ? '' : '= '}${fp(pUni(z1))}`, '—', '—', igual(pw1, pUni(z1))],
    ...[['H2', H2], ['H3', H3], ['H4', H4]].map(([h, g]) => [h, `t de Welch: t(${f(g.we.df, 1)}) = ${f(g.we.t)}; p = ${fp(g.pw)}`, `z = ${f(g.zm)}; p = ${fp(g.pzm)}`,
      `${pc(g.x1 / g.a.length)} vs ${pc(g.x2 / g.b.length)}: z = ${f(g.zp)}; p = ${fp(g.pzp)}`,
      igual(g.p, g.pzm) === 'sim' && igual(g.p, g.pzp) === 'sim' ? 'sim' : igual(g.p, g.pzp) === 'sim' ? 'sim pela proporção; a média fica no limite' : 'sim pela média'])],
  leitura: 'No H1 a confirmação é aceitável: com n = 113, a média amostral é aproximadamente normal (teorema do limite central).' }));
add(tabela({ titulo: 'Erro do tipo II: potência dos testes de H2 a H4 (aproximação normal, α = 5 % bilateral)', cab: ['#', 'Diferença observada nas médias', 'Diferença mínima detetável com 80 % de potência', 'Potência para a diferença observada'], larg: ['10%', '28%', '34%', '28%'],
  linhas: [['H2', H2], ['H3', H3], ['H4', H4]].map(([h, g]) => [h, f(g.dObs), f(g.mdd), pc(g.pot)]) }));
par('<b>Erros do tipo I e do tipo II.</b> Não rejeitar H0 (H2, H3) não prova que os grupos são iguais: com cerca de 55 pessoas por grupo, só diferenças de 0,6 pontos ou mais seriam detetadas com segurança, por isso o risco de erro do tipo II é elevado. Em sentido inverso, a análise faz cerca de 25 testes: a α = 5 %, é de esperar um ou dois falsos positivos (erro do tipo I) só por acaso. Por isso, os resultados com p perto de 0,05 (H4, QI5, QI18) leem-se como indícios.');

h3('5.4', 'Outras questões de investigação');
// Cálculos
const rows8 = D.map(r => C.P8.map(j => num(r, j))), fr = friedman(rows8);
const ord8 = P8_ITENS.map((t, i) => [t, i, fr.meanRank[i]]).sort((a, b) => b[2] - a[2]);
const pares = []; for (let a = 0; a < 8; a++) for (let b = a + 1; b < 8; b++) { const w = wilcoxon(rows8.map(r => r[ord8[a][1]] - r[ord8[b][1]])); pares.push({ a: ord8[a][0], b: ord8[b][0], z: w.z, p: Math.min(1, pBi(w.z) * 28) }); }
const qi3 = LACUNAS.map(([t, i8, i7]) => { const d = D.map(r => num(r, C.P8[i8]) - num(r, C.P7[i7])), w = wilcoxon(d); return { t, imp: mean(D.map(r => num(r, C.P8[i8]))), sat: mean(D.map(r => num(r, C.P7[i7]))), lac: mean(d), mais: cnt(d, x => x > 0), w, p: pUni(w.z) }; });
const ape = D.filter(r => r[C.P11] === 'A pé').map(r => P9_ORD[r[C.P9]]), carro = D.filter(r => r[C.P11] === 'Carro ou mota').map(r => P9_ORD[r[C.P9]]), mw5 = mannWhitney(ape, carro);
const t6u = t6.find(x => x.dim === '3 × 2');
const pag3L = ['Na app', 'Indiferente', 'Na recolha'], g9 = pag3L.map(g => by(r => pagar3(r) === g, C.P15[0])), k9 = kruskal(g9);
const spe = FATORES.map(([t, j]) => [t, spearman(P19v, D.map(r => num(r, j)))]).sort((a, b) => b[1].rho - a[1].rho), s20 = spearman(P19v, D.map(r => num(r, C.P20)));
const nSig = spe.filter(([, s]) => s.p < 0.05).length, nBonf = spe.filter(([, s]) => s.p * FATORES.length < 0.05).length;
const kwP = KW_PERFIL.map(([nome, labels, g]) => { const gs = labels.map(l => by(r => g(r) === l)); return { nome, labels, gs, k: kruskal(gs) }; });
const mwP = MW_PERFIL.map(([nome, g1, g2]) => { const a = by(g1), b = by(g2), mw = mannWhitney(a, b); return { nome, a, b, mw, p: pBi(mw.z) }; });
const KWr = n => kwP.find(x => x.nome === n), MWr = n => mwP.find(x => x.nome.startsWith(n));
const pctLinha = (O, i, j) => pc(O[i][j] / O[i].reduce((s, v) => s + v, 0));
const fisher1 = fisher2x2(t1.O);
const qiDec = p => (p < 0.05 ? 'significativo' : 'não significativo');
add(tabela({ titulo: 'Resumo das outras questões de investigação (α = 5 %)', cab: ['QI', 'Teste', 'Resultado', 'Decisão'], esq: [0, 1, 2, 3], larg: ['24%', '25%', '31%', '20%'], longa: true, linhas: [
  ['QI1 Horta × compra direta', 'Qui-quadrado 2 × 2; Fisher', `χ²(${t1.df}) = ${f(t1.X2)}; p = ${fp(t1.p)}; V = ${f(t1.V)}. Fisher: p = ${fp(fisher1)}`, t1.p < 0.05 ? 'Associação significativa' : 'Sem associação'],
  ['QI2 Hierarquia dos 8 fatores (P8)', 'Friedman; Wilcoxon emparelhado, Bonferroni × 28', `Q(${fr.df}) = ${f(fr.Q)}; p = ${fp(fr.p)}; W de Kendall = ${f(fr.W)}`, fr.p < 0.05 ? 'A importância não é igual' : 'Sem diferenças'],
  ['QI3 Importância > satisfação', 'Wilcoxon emparelhado (unilateral)', qi3.map(x => `${x.t}: z = ${f(x.w.z)}; p = ${fp(x.p)}`).join('. '), `Lacuna significativa: ${qi3.filter(x => x.p < 0.05).map(x => x.t.toLowerCase()).join(' e ')}`],
  ['QI4 = H5 · QI7 = H6 · QI11 = H1', 'Ver 5.3', '', ''],
  ['QI5 Deslocação × transporte', 'Mann-Whitney (bilateral)', `z = ${f(mw5.z)}; p = ${fp(pBi(mw5.z))}; r = ${f(mw5.r)}`, `${qiDec(pBi(mw5.z))}${pBi(mw5.z) < 0.06 && pBi(mw5.z) >= 0.05 ? ' (no limite)' : ''}`],
  ['QI6 Recolha × zona', 'Qui-quadrado, categorias agrupadas (3 × 2)', `χ²(${t6u.t.df}) = ${f(t6u.t.X2)}; p = ${fp(t6u.t.p)}; V = ${f(t6u.t.V)}`, t6u.t.p < 0.05 ? 'Associação significativa' : 'Sem associação detetada'],
  ['QI8 Taxa × forma de pagamento', 'Qui-quadrado 2 × 3', `χ²(${t8.df}) = ${f(t8.X2)}; p = ${fp(t8.p)}; V = ${f(t8.V)}`, t8.p < 0.05 ? 'Associação significativa' : 'Sem associação'],
  ['QI9 Confiança (P15.1) × forma de pagamento', 'Kruskal-Wallis; Dunn com Bonferroni', `H(${k9.df}) = ${f(k9.H)}; p = ${fp(k9.p)}; ε² = ${f(k9.eps2)}`, k9.p < 0.05 ? 'Diferença significativa' : 'Sem diferença'],
  ['QI10 e QI12 Fatores associados ao interesse', `Spearman (${FATORES.length} fatores; Bonferroni)`, `${nSig} significativos a 5 %; ${nBonf} resistem à correção (ρ = ${spe.filter(([, s]) => s.p * FATORES.length < 0.05).map(([, s]) => f(s.rho)).join('; ')})`, `${nBonf} associações robustas`],
  ['QI13 Motivo para não usar × interesse', 'Qui-quadrado 3 × 2', `χ²(${t13.df}) = ${f(t13.X2)}; p = ${fp(t13.p)}; V = ${f(t13.V)}`, t13.p < 0.05 ? 'Associação forte' : 'Sem associação'],
  ['QI14 Interesse × zona (3 grupos)', 'Kruskal-Wallis', `H(${KWr('QI14 Zona').k.df}) = ${f(KWr('QI14 Zona').k.H)}; p = ${fp(KWr('QI14 Zona').k.p)}`, KWr('QI14 Zona').k.p < 0.05 ? 'Diferença significativa' : 'Sem diferença'],
  ['QI17 Interesse × perfil', 'Kruskal-Wallis; Mann-Whitney', `Idade p = ${fp(KWr('QI17 Idade').k.p)}; papel p = ${fp(KWr('QI17 Papel nas compras').k.p)}; género p = ${fp(MWr('QI17 Género').p)}; região p = ${fp(MWr('QI17 Região').p)}; local de compra p = ${fp(MWr('QI17 Local').p)}`, 'Nenhuma diferença significativa'],
  ['QI18 Interesse × forma de pagamento', 'Kruskal-Wallis (3 grupos); Mann-Whitney (2 grupos)', `3 grupos: H(2) = ${f(KWr('QI18 Forma de pagamento').k.H)}; p = ${fp(KWr('QI18 Forma de pagamento').k.p)}. 2 grupos: z = ${f(MWr('QI18').mw.z)}; p = ${fp(MWr('QI18').p)}`, 'Significativo com 2 grupos; no limite com 3'],
] }));

h4('QI1 — Acesso a horta (P5) × compra direta a um produtor (P4)');
add(tabela({ titulo: 'Tabela de contingência P5 × P4 (frequências observadas)', cab: ['Acesso a horta (P5)', 'Comprou a um produtor', 'Não comprou', 'Total', '% que comprou'], larg: ['30%', '18%', '16%', '14%', '22%'],
  linhas: [['Com horta', ...t1.O[0], t1.O[0][0] + t1.O[0][1], pctLinha(t1.O, 0, 0)], ['Sem horta', ...t1.O[1], t1.O[1][0] + t1.O[1][1], pctLinha(t1.O, 1, 0)]],
  total: ['Total', t1.O[0][0] + t1.O[1][0], t1.O[0][1] + t1.O[1][1], N, pc((t1.O[0][0] + t1.O[1][0]) / N)],
  leitura: `χ²(1) = ${f(t1.X2)}; p = ${fp(t1.p)}; V de Cramér = ${f(t1.V)}; E mínima = ${f(t1.minE, 1)}; Fisher: p = ${fp(fisher1)}. Quem tem horta compra mais diretamente a produtores.` }));

h4('QI2 — Hierarquia dos 8 fatores de compra (P8)');
add(tabela({ titulo: `Teste de Friedman: postos médios dos 8 fatores (Q(${fr.df}) = ${f(fr.Q)}; p = ${fp(fr.p)}; W de Kendall = ${f(fr.W, 3)})`, cab: ['Posição', 'Fator', 'Posto médio', 'Média'], esq: [1], larg: ['12%', '52%', '18%', '18%'],
  linhas: ord8.map(([t, i, mr], k) => [k + 1, t, f(mr), f(mean(rows8.map(r => r[i])))]) }));
add(tabela({ titulo: 'Comparações dos 28 pares de fatores (Wilcoxon emparelhado, valor-p ajustado por Bonferroni × 28)', cab: ['Par (pela ordem do posto médio)', 'z', 'p ajustado', 'Diferença significativa?'], esq: [0], larg: ['58%', '10%', '14%', '18%'], longa: true,
  linhas: pares.map(x => [`${x.a} > ${x.b}`, f(x.z), fp(x.p), x.p < 0.05 ? 'sim' : 'não']),
  leitura: `${pares.filter(x => x.p < 0.05).length} pares significativos em 28. Três níveis: frescura acima de todos; variedade, desperdício, pesticidas, proximidade e apoio ao produtor local sem diferenças entre si; preço e "saber quem produziu" no fim.` }));

h4('QI3 — Importância (P8) maior do que a satisfação atual (P7) no mesmo atributo');
add(tabela({ titulo: 'Lacuna importância–satisfação (Wilcoxon emparelhado, unilateral)', cab: ['Atributo', 'Importância (P8)', 'Satisfação (P7)', 'Lacuna média', '% com importância > satisfação', 'z', 'p', 'r', 'Decisão'], esq: [0],
  larg: ['12%', '11%', '11%', '10%', '16%', '8%', '9%', '7%', '16%'],
  linhas: qi3.map(x => [x.t, f(x.imp), f(x.sat), f(x.lac), pc(x.mais / N), f(x.w.z), fp(x.p), f(x.w.r), x.p < 0.05 ? 'Lacuna significativa' : 'Não significativa']),
  leitura: 'A lacuna média é a média das diferenças por inquirido (calculada antes de arredondar as médias).' }));

h4('QI5 — Tempo máximo de deslocação (P9) × meio de transporte (P11)');
const p9L = Object.keys(P9_ORD);
add(tabela({ titulo: 'Tempo máximo de deslocação por meio de transporte (% de cada coluna)', cab: ['Tempo máximo (P9)', `A pé (n = ${ape.length})`, `Carro ou mota (n = ${carro.length})`, `Todos (n = ${N})`], esq: [0], larg: ['40%', '20%', '20%', '20%'],
  linhas: p9L.map((l, i) => [l, pc(cnt(ape, x => x === i) / ape.length), pc(cnt(carro, x => x === i) / carro.length), p1(cnt(D, r => r[C.P9] === l))]).concat([
    ['Até 5 minutos ou não se desloca', pc(cnt(ape, x => x <= 1) / ape.length), pc(cnt(carro, x => x <= 1) / carro.length), p1(cnt(D, r => P9_ORD[r[C.P9]] <= 1))],
    ['Mais de 10 minutos', pc(cnt(ape, x => x >= 3) / ape.length), pc(cnt(carro, x => x >= 3) / carro.length), p1(cnt(D, r => P9_ORD[r[C.P9]] >= 3))],
    ['Classe mediana', p9L[median(ape)], p9L[median(carro)], classeMediana(V.P9, D.map(r => r[C.P9]))]]),
  leitura: `Mann-Whitney: U = ${f(mw5.U, 1)}; z = ${f(mw5.z)}; p = ${fp(pBi(mw5.z))}; r = ${f(mw5.r)}. Não significativo (no limite): tendência para um raio menor a pé.` }));

h4('QI6 — Forma de recolha preferida (P10) × zona de residência (P26)');
const t6c = t6.find(x => x.dim === '4 × 3'), rec4L = ['Ponto de recolha', 'É-me indiferente', 'Em casa do produtor', 'Só com entrega em casa'], zL = ['Urbana', 'Suburbana', 'Rural'];
const colTot = (O, j) => O.reduce((s, r) => s + r[j], 0);
add(tabela({ titulo: 'Forma de recolha por zona: frequências observadas e % de cada zona', cab: ['Forma de recolha (P10)', ...zL.map((z, j) => `${z} (n = ${colTot(t6c.t.O, j)})`), `Todos (n = ${N})`], esq: [0], larg: ['28%', '18%', '18%', '18%', '18%'],
  linhas: rec4L.map((l, i) => [l, ...zL.map((z, j) => `${t6c.t.O[i][j]} (${pc(t6c.t.O[i][j] / colTot(t6c.t.O, j))})`), `${t6c.t.O[i].reduce((s, v) => s + v, 0)} (${p1(t6c.t.O[i].reduce((s, v) => s + v, 0))})`]) }));
add(tabela({ titulo: 'Testes do qui-quadrado da QI6 com diferentes agrupamentos', cab: ['Variante', 'χ² (g.l.)', 'p', 'V', 'E mínima', '% células E < 5'], esq: [0], larg: ['46%', '13%', '9%', '8%', '10%', '14%'],
  linhas: t6.map(({ nome, t }) => [nome, `${f(t.X2)} (${t.df})`, fp(t.p), f(t.V), f(t.minE, 1), pc(t.pctE5)]),
  leitura: `Só a variante 3 × 2 cumpre as condições: χ²(${t6u.t.df}) = ${f(t6u.t.X2)}; p = ${fp(t6u.t.p)}. Sem associação detetada, com subamostras pequenas (suburbana ${colTot(t6c.t.O, 1)}, rural ${colTot(t6c.t.O, 2)}).` }));

h4('QI8 — Aceitação da taxa (P14) × forma de pagamento preferida (P13)');
add(tabela({ titulo: 'Aceitação da taxa por forma de pagamento preferida', cab: ['Aceita a taxa (P14)', ...pag3L.map((g, j) => `${g} (n = ${colTot(t8.O, j)})`), 'Total'], esq: [0], larg: ['28%', '18%', '18%', '18%', '18%'],
  linhas: [['Sim', ...t8.O[0].map((v, j) => `${v} (${pc(v / colTot(t8.O, j))})`), np(t8.O[0].reduce((s, v) => s + v, 0))], ['Não', ...t8.O[1].map((v, j) => `${v} (${pc(v / colTot(t8.O, j))})`), np(t8.O[1].reduce((s, v) => s + v, 0))]],
  leitura: `χ²(${t8.df}) = ${f(t8.X2)}; p = ${fp(t8.p)}; V = ${f(t8.V)}; E mínima = ${f(t8.minE, 1)}. A aceitação não depende da forma de pagamento preferida.` }));

h4('QI9 — Confiança em pagar antecipadamente na app (P15.1) × forma de pagamento preferida (P13)');
grelha([
  tabela({ titulo: `P15.1 por forma de pagamento (Kruskal-Wallis: H(${k9.df}) = ${f(k9.H)}; p = ${fp(k9.p)}; ε² = ${f(k9.eps2, 3)})`, cab: ['Forma de pagamento', 'n', 'Mediana', 'Média', 'Posto médio'], larg: ['36%', '12%', '16%', '16%', '20%'],
    linhas: pag3L.map((g, i) => [g, g9[i].length, fmed(median(g9[i])), f(mean(g9[i])), f(k9.meanRank[i], 1)]) }),
  tabela({ titulo: 'Comparações de Dunn (valor-p ajustado por Bonferroni × 3)', cab: ['Par', 'z', 'p ajustado', 'Signif.?'], larg: ['44%', '16%', '22%', '18%'],
    linhas: k9.dunn.map(d => [`${pag3L[d.i]} vs ${pag3L[d.j]}`, f(d.z), fp(d.p), d.p < 0.05 ? 'sim' : 'não']),
    leitura: 'Quem prefere pagar na recolha confia menos no pagamento antecipado.' }),
]);

h4('QI10 e QI12 — Fatores associados ao interesse na app (P19)');
add(tabela({ titulo: `Correlação de Spearman com P19 (${FATORES.length} fatores; Bonferroni: α = 0,05/${FATORES.length} = ${f(0.05 / FATORES.length, 4)})`, cab: ['Fator', 'ρ', 'p', 'Significativo a 5 %', 'Significativo com Bonferroni'], esq: [0], larg: ['50%', '10%', '12%', '14%', '14%'], longa: true,
  linhas: spe.map(([t, s]) => [t, f(s.rho), fp(s.p), s.p < 0.05 ? 'sim' : 'não', s.p * FATORES.length < 0.05 ? 'sim' : 'não']),
  leitura: `P19 × P20 (as duas medidas de intenção): ρ = ${f(s20.rho)}; p = ${fp(s20.p)}. A satisfação atual (P7) não se relaciona com o interesse.` }));

h4('QI13 — Principal motivo para não usar a app (P22) × interesse');
const nI = colTot(t13.O, 0), nNI = colTot(t13.O, 1), mot3L = ['Sem obstáculo', 'Hábito (prefiro onde já compro; não quero mais uma app)', 'Barreira da app (deslocação, preço, variedade, taxa, confiança)'];
add(tabela({ titulo: 'Motivo agrupado por interesse (frequências observadas e % de cada coluna)', cab: ['Motivo (P22, agrupado)', `Interessados, P19 ≥ 4 (n = ${nI})`, `Não interessados, P19 ≤ 3 (n = ${nNI})`, 'Total'], esq: [0], larg: ['46%', '19%', '19%', '16%'],
  linhas: mot3L.map((l, i) => [l, `${t13.O[i][0]} (${pc(t13.O[i][0] / nI)})`, `${t13.O[i][1]} (${pc(t13.O[i][1] / nNI)})`, np(t13.O[i][0] + t13.O[i][1])]),
  leitura: `χ²(${t13.df}) = ${f(t13.X2)}; p = ${fp(t13.p)}; V = ${f(t13.V)}; E mínima = ${f(t13.minE, 1)}. Os não interessados apontam o hábito; os interessados, barreiras que a app pode resolver. Os 8 motivos, por grau de interesse, estão em 7.1.` }));

h4('QI14, QI17 e QI18 — Interesse (P19) por segmento');
add(tabela({ titulo: 'Kruskal-Wallis: interesse por grupo (3 grupos)', cab: ['Questão', 'Grupos: n; mediana; média', 'H (g.l.)', 'p', 'ε²', 'Decisão'], esq: [0, 1], larg: ['18%', '44%', '11%', '8%', '8%', '11%'],
  linhas: [...kwP.map(({ nome, labels, gs, k }) => [nome, labels.map((l, i) => `${l}: ${gs[i].length}; ${fmed(median(gs[i]))}; ${f(mean(gs[i]))}`).join(' · '), `${f(k.H)} (${k.df})`, fp(k.p), f(k.eps2, 3), qiDec(k.p)])],
  leitura: 'Nenhum Kruskal-Wallis é significativo a 5 % (QI18 no limite), por isso não se fazem comparações de Dunn.' }));
add(tabela({ titulo: 'Mann-Whitney (bilateral): interesse em dois grupos', cab: ['Comparação', 'n1 / n2', 'Médias', 'U', 'z', 'p', 'r'], esq: [0], larg: ['40%', '10%', '13%', '10%', '9%', '9%', '9%'],
  linhas: mwP.map(({ nome, a, b, mw, p }) => [nome, `${a.length} / ${b.length}`, `${f(mean(a))} / ${f(mean(b))}`, f(mw.U, 1), f(mw.z), fp(p), f(mw.r)]),
  leitura: 'O par 35–54 vs 55+ (p = 0,042) não é válido como conclusão, porque o teste global da idade não é significativo: é só um indício.' }));

// =====================================================================
// 6. Segmentos (OE7)
// =====================================================================
h2(6, 'Segmentos (OE7)');
h3('6.1', 'Interesse por segmento');
par('Categorias agrupadas para ter grupos de dimensão útil (2.3). A coluna do teste compara P19 entre os grupos: Mann-Whitney com 2 grupos, Kruskal-Wallis (KW) com 3 (5.3 e 5.4).');
const SEG = [
  ['Idade', [['18–34 anos', r => idade3(r) === '18–34'], ['35–54 anos', r => idade3(r) === '35–54'], ['55 ou mais anos', r => idade3(r) === '55+']], `KW (3 idades): p = ${fp(KWr('QI17 Idade').k.p)}`],
  ['Género', [['Feminino', r => r[C.P24] === 'Feminino'], ['Masculino', r => r[C.P24] === 'Masculino']], `Mann-Whitney: p = ${fp(MWr('QI17 Género').p)}`],
  ['Região', [['Norte, incl. AM Porto', r => regiao2(r) === 'Norte, incl. AM Porto'], ['Resto do país', r => regiao2(r) === 'Resto do país']], `Mann-Whitney: p = ${fp(MWr('QI17 Região').p)}`],
  ['Zona', [['Urbana', r => zona3(r) === 'Urbana'], ['Suburbana', r => zona3(r) === 'Suburbana'], ['Rural', r => zona3(r) === 'Rural']], `KW (3 zonas): p = ${fp(KWr('QI14 Zona').k.p)}`],
  ['Papel nas compras', [['Principal responsável', r => papel3(r) === 'Principal'], ['Partilha as compras', r => papel3(r) === 'Partilha'], ['Não costuma fazer as compras', r => papel3(r) === 'Não faz']], `KW (3 papéis): p = ${fp(KWr('QI17 Papel nas compras').k.p)}`],
  ['Acesso a horta (P5)', [['Sem acesso a horta', r => r[C.P5] === 'Não'], ['Com acesso a horta', r => r[C.P5] === 'Sim']], `Mann-Whitney unilateral (H4): p = ${fp(H4.p)}`],
  ['Compra direta (P4)', [['Nunca comprou a um produtor', r => r[C.P4] === 'Não'], ['Já comprou a um produtor', r => r[C.P4] === 'Sim']], `Mann-Whitney unilateral (H3): p = ${fp(H3.p)}`],
  ['Local de compra (P1)', [['Sobretudo super ou hipermercado', r => local2(r) === 'Super ou hipermercado'], ['Sobretudo outros locais', r => local2(r) === 'Outros locais']], `Mann-Whitney: p = ${fp(MWr('QI17 Local').p)}`],
  ['Forma de pagamento (P13)', [['Paga na app ou é indiferente', r => pagar3(r) !== 'Na recolha'], ['Prefere pagar ao produtor na recolha', r => pagar3(r) === 'Na recolha']], `Mann-Whitney: p = ${fp(MWr('QI18').p)}; KW (3 grupos): p = ${fp(KWr('QI18 Forma de pagamento').k.p)}`],
];
const segLinha = (rot, G) => { const a = G.map(r => num(r, C.P19)); return [rot, G.length, f(mean(a)), fmed(median(a)), pc(cnt(G, interessado) / G.length), pc(cnt(G, r => num(r, C.P20) === 5) / G.length), pc(cnt(G, usa23) / G.length)]; };
const segRows = []; for (const [nome, gs, teste] of SEG) gs.forEach(([rot, c], i) => segRows.push([...segLinha(rot, D.filter(c)), i === 0 ? R(`<b>${esc(nome)}</b><br>${esc(teste)}`) : '']));
add(tabela({ titulo: 'Interesse na app (P19) e intenção de uso por segmento', cab: ['Segmento', 'n', 'Interesse médio (P19)', 'Mediana', 'Interessados (4–5)', '% P20 = 5', '% usaria 2–3 vezes/mês ou mais', 'Teste e valor-p'], esq: [0, 7],
  larg: ['24%', '5%', '10%', '8%', '11%', '8%', '11%', '23%'], linhas: segRows, longa: true, total: segLinha(`Amostra válida`, D).concat(['']),
  leitura: `Nenhuma variável sociodemográfica separa o interesse de forma significativa; separam a atitude face ao pagamento (p = ${fp(MWr('QI18').p)}) e, como indício, o acesso a horta (p = ${fp(H4.p)}). O grupo 35–54 é quase todo de 45–54 anos (${cnt(D, r => r[C.P23] === '45 a 54')} de ${cnt(D, r => idade3(r) === '35–54')}).` }));

h3('6.2', 'Outras variáveis de segmentação');
const gasto3 = r => (['Menos de 10 €', '10 a 19 €'].includes(r[C.P3]) ? 'Menos de 20 €' : r[C.P3] === '20 a 29 €' ? '20 a 29 €' : r[C.P3] === 'Não sei' ? null : '30 € ou mais');
const agreg3 = r => (['1', '2'].includes(r[C.P27]) ? '1 ou 2 pessoas' : r[C.P27] === '3' ? '3 pessoas' : '4 ou mais pessoas');
const outrasSeg = [
  ['P3 Gasto semanal (sem "Não sei")', gasto3, ['Menos de 20 €', '20 a 29 €', '30 € ou mais']],
  ['P27 Dimensão do agregado', agreg3, ['1 ou 2 pessoas', '3 pessoas', '4 ou mais pessoas']],
  ['P6.1 Comprou em mercado ou feira', r => r[C.P6[0]], ['Sim', 'Não']],
  ['P6.5 Comprou em loja de produtos biológicos', r => r[C.P6[4]], ['Sim', 'Não']],
].map(([nome, g, labs]) => {
  const gs = labs.map(l => by(r => g(r) === l));
  if (labs.length === 2) { const mw = mannWhitney(gs[0], gs[1]); return [nome, labs.map((l, i) => `${l}: ${gs[i].length}; ${f(mean(gs[i]))}`).join(' · '), 'Mann-Whitney', `z = ${f(mw.z)}`, fp(pBi(mw.z)), pBi(mw.z)]; }
  const k = kruskal(gs); return [nome, labs.map((l, i) => `${l}: ${gs[i].length}; ${f(mean(gs[i]))}`).join(' · '), 'Kruskal-Wallis', `H(${k.df}) = ${f(k.H)}`, fp(k.p), k.p];
});
add(tabela({ titulo: 'Interesse (P19) segundo outras variáveis de hábito e de perfil', cab: ['Variável', 'Grupos: n; interesse médio', 'Teste', 'Estatística', 'p', 'Decisão'], esq: [0, 1], larg: ['24%', '37%', '12%', '10%', '7%', '10%'],
  linhas: outrasSeg.map(x => [...x.slice(0, 5), x[5] < 0.05 ? 'difere' : 'não difere']),
  leitura: 'Também sem diferenças significativas: o gasto, a dimensão do agregado e o uso de mercados ou de lojas biológicas não separam o interesse.' }));

h3('6.3', 'Perfil do núcleo de potenciais utilizadores');
const NUC = D.filter(nucleoF);
const perfilL = [
  ['Mulheres (P24)', r => r[C.P24] === 'Feminino'], ['35 a 54 anos (P23)', r => idade3(r) === '35–54'], ['45 a 54 anos (P23)', r => r[C.P23] === '45 a 54'],
  ['Zona urbana (P26)', r => zona3(r) === 'Urbana'], ['Zona urbana ou suburbana (P26)', r => zona3(r) !== 'Rural'], ['Principal responsável pelas compras (P29)', r => papel3(r) === 'Principal'],
  ['Sem acesso a horta (P5)', r => r[C.P5] === 'Não'], ['Paga na app ou é indiferente (P13)', r => pagar3(r) !== 'Na recolha'], ['Aceita a taxa (P14)', r => r[C.P14] === 'Sim'],
];
add(tabela({ titulo: `Perfil do núcleo (P19 ≥ 4, P20 ≥ 4 e uso pelo menos mensal; n = ${NUC.length}) comparado com a amostra`, cab: ['Característica', `Núcleo (n = ${NUC.length})`, `Amostra (n = ${N})`], esq: [0], larg: ['56%', '22%', '22%'],
  linhas: perfilL.map(([t, c]) => [t, pc(cnt(NUC, c) / NUC.length), pc(cnt(D, c) / N)]),
  leitura: 'É uma descrição do núcleo para a comunicação, não um critério validado estatisticamente (ver 6.1).' }));

// =====================================================================
// 7. Cruzamentos usados nas conclusões
// =====================================================================
h2(7, 'Cruzamentos usados nas conclusões');
par('Cruzamentos citados no capítulo IV que não estão nas secções anteriores. Os restantes estão junto do teste respetivo: horta × compra direta (QI1), deslocação × transporte (QI5), recolha × zona (QI6), taxa × pagamento (QI8), confiança × pagamento (QI9) e motivo agrupado × interesse (QI13).');
h3('7.1', 'Motivo para não usar a app (P22) × interesse');
const gI = D.filter(interessado), gN3 = D.filter(r => num(r, C.P19) === 3), gN2 = D.filter(r => num(r, C.P19) <= 2);
const ordP22 = [...V.P22.cats].sort((a, b) => cnt(D, r => r[C.P22] === b) - cnt(D, r => r[C.P22] === a));
const cP = (G, m) => { const k = cnt(G, r => r[C.P22] === m); return `${k} (${pc(k / G.length)})`; };
add(tabela({ titulo: 'Principal motivo para não usar a app, por grau de interesse (n e % de cada coluna)', cab: ['Motivo (P22)', `Todos (n = ${N})`, `Interessados, P19 ≥ 4 (n = ${gI.length})`, `Neutros, P19 = 3 (n = ${gN3.length})`, `Não interessados, P19 ≤ 2 (n = ${gN2.length})`], esq: [0],
  larg: ['36%', '16%', '16%', '16%', '16%'], linhas: ordP22.map(m => [m, cP(D, m), cP(gI, m), cP(gN3, m), cP(gN2, m)]),
  leitura: 'Os não interessados rejeitam por hábito (já têm onde comprar, não querem outra app); os interessados apontam barreiras operacionais.' }));

h3('7.2', 'Compra direta a produtores × acesso a horta × interesse');
const comb = [['Já comprou', 'Sim'], ['Nunca comprou', 'Não']].flatMap(([t4, v4]) => [['com horta', 'Sim'], ['sem horta', 'Não']].map(([t5, v5]) => {
  const G = D.filter(r => r[C.P4] === v4 && r[C.P5] === v5), a = G.map(r => num(r, C.P19)); return [`${t4} a um produtor (P4), ${t5} (P5)`, G.length, f(mean(a)), np(cnt(G, interessado), G.length)]; }));
add(tabela({ titulo: 'Interesse segundo a compra direta a produtores e o acesso a horta (leitura conjunta de H3, H4 e QI1)', cab: ['Grupo', 'n', 'Interesse médio (P19)', 'Interessados (P19 ≥ 4)'], esq: [0], larg: ['52%', '10%', '18%', '20%'],
  linhas: comb, leitura: 'Quem já tem acesso a produtos locais (horta ou compra direta) precisa menos da app.' }));

h3('7.3', 'Agregações de categorias citadas no relatório');
const agr = [
  ['Aceita um valor mínimo de 5 € (P16 ≠ "Não aceitaria um valor mínimo")', r => r[C.P16] !== 'Não aceitaria um valor mínimo'],
  ['Aceita um valor mínimo de 10 € (P16 = 10 € ou 15 €)', r => ['10 €', '15 €'].includes(r[C.P16])],
  ['Aceita um valor mínimo de 15 € (P16 = 15 €)', r => r[C.P16] === '15 €'],
  ['Aceita deslocar-se 6 minutos ou mais (P9)', r => P9_ORD[r[C.P9]] >= 2],
  ['Aceita deslocar-se mais de 10 minutos (P9)', r => P9mais10.includes(r[C.P9])],
  ['Usou pelo menos um canal alternativo ao supermercado (P4 ou P6)', canalAlt],
  ['Faz ou partilha as compras de alimentos (P29)', r => papel3(r) !== 'Não faz'],
  ['Reside no Norte ou na AM Porto (P25)', r => regiao2(r) === 'Norte, incl. AM Porto'],
  ['Tem 45 a 64 anos (P23)', r => ['45 a 54', '55 a 64'].includes(r[C.P23])],
  ['Compra sobretudo no super ou hipermercado (P1)', r => local2(r) === 'Super ou hipermercado'],
];
add(tabela({ titulo: 'Indicadores obtidos agregando categorias', cab: ['Indicador', 'n', '%'], esq: [0], larg: ['70%', '12%', '18%'],
  linhas: agr.map(([t, c]) => [t, cnt(D, c), p1(cnt(D, c))]),
  leitura: 'P16 lê-se como o valor mínimo mais alto que cada inquirido aceita: quem aceita 15 € também aceita 5 € e 10 €.' }));

// =====================================================================
// Capa, índice e documento
// =====================================================================
function documento(paginas) {
  const ind = TOC.map(([nv, t], i) => `<div class="i${nv}"><span class="t">${esc(t)}</span>${paginas ? `<span class="pts"></span><span class="pg">${paginas[i] || ''}</span>` : ''}</div>`).join('');
  return `<!DOCTYPE html>
<html lang="pt-PT"><head><meta charset="utf-8"><title>GrowNear — Resultados do tratamento de dados do inquérito</title>
<style>
@page { size: A4; margin: 14mm 13mm 16mm 13mm;
  @bottom-left { content: "GrowNear · Resultados do tratamento de dados do inquérito · INOVEL 2026/2027 · Turma A, Grupo 4"; font-family: "Segoe UI", Arial, sans-serif; font-size: 7pt; color: #6b6b6b; }
  @bottom-right { content: "Página " counter(page) " de " counter(pages); font-family: "Segoe UI", Arial, sans-serif; font-size: 7pt; color: #6b6b6b; } }
@page :first { @bottom-left { content: none; } @bottom-right { content: none; } }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: "Segoe UI", Calibri, Arial, sans-serif; font-size: 8.8pt; line-height: 1.35; color: #1d1d1b; }
h2 { break-before: page; font-size: 14pt; color: #2e6b3a; margin: 0 0 6pt; padding-bottom: 3pt; border-bottom: 1.2pt solid #2e6b3a; break-after: avoid; }
h3 { font-size: 10.5pt; color: #2e6b3a; margin: 11pt 0 4pt; break-after: avoid; }
h4 { font-size: 9pt; margin: 10pt 0 2pt; break-after: avoid; }
p { margin: 3pt 0 6pt; text-align: justify; }
.bloco { break-inside: avoid; margin: 0 0 7pt; }
.bloco.longa { break-inside: auto; }
.legenda { font-weight: 600; font-size: 8.2pt; margin: 5pt 0 2pt; break-after: avoid; }
.legenda .num { color: #2e6b3a; }
.pergunta { font-size: 7.6pt; color: #555; font-style: italic; margin: 0 0 2pt; break-after: avoid; }
table { width: 100%; border-collapse: collapse; font-size: 7.6pt; line-height: 1.25; table-layout: fixed; }
th { background: #e3ede5; font-weight: 600; border: 0.5pt solid #a9bfae; padding: 2pt 3pt; text-align: center; vertical-align: bottom; overflow-wrap: break-word; }
td { border: 0.5pt solid #c8d4ca; padding: 1.6pt 3pt; text-align: center; vertical-align: top; overflow-wrap: break-word; }
th.e, td.e { text-align: left; }
thead { display: table-header-group; }
tr { break-inside: avoid; }
tr.total td { font-weight: 600; background: #f2f5f2; }
.pct { color: #5a5a5a; font-size: 6.8pt; }
.leitura { font-size: 7.6pt; color: #333; margin: 2pt 0 0; }
.grelha { display: grid; grid-template-columns: 1fr 1fr; column-gap: 6mm; align-items: start; }
.grelha > .bloco { min-width: 0; }
.capa { text-align: left; }
.capa .marca { font-weight: 700; color: #2e6b3a; }
.capa h1 { font-size: 20pt; font-weight: 600; line-height: 1.2; margin: 6mm 0 8pt; color: #1d1d1b; }
.capa .sub { font-size: 9.5pt; color: #444; margin-bottom: 7mm; }
.capa .id { font-size: 9.5pt; line-height: 1.55; border-left: 2.5pt solid #2e6b3a; padding-left: 8pt; margin-bottom: 6mm; }
.capa .caixa { background: #f2f5f2; border: 0.6pt solid #c8d4ca; padding: 6pt 8pt; font-size: 8.4pt; margin-bottom: 6mm; text-align: left; }
.capa code { font-family: Consolas, "Courier New", monospace; font-size: 8.2pt; background: #e3ede5; padding: 0 2pt; }
.capa .itit { font-size: 11pt; font-weight: 600; color: #2e6b3a; border-bottom: 1pt solid #2e6b3a; padding-bottom: 2pt; margin-bottom: 3pt; }
.indice { font-size: 8.4pt; }
.indice div { display: flex; align-items: baseline; }
.indice .i2 { font-weight: 600; margin-top: 3.5pt; }
.indice .i3 { padding-left: 12pt; }
.indice .pts { flex: 1; border-bottom: 0.6pt dotted #999; margin: 0 4pt; transform: translateY(-2pt); }
.indice .pg { min-width: 12pt; text-align: right; }
</style></head><body>
<section class="capa">
<h1><span class="marca">GrowNear</span> — Resultados do tratamento de dados do inquérito</h1>
<div class="sub">Inquérito a potenciais compradores: ${all.length} respostas (${N} válidas), recolhidas de 08 a 11/10/2026</div>
<div class="id">Turma A · Grupo 4<br>Empreendedorismo e Inovação (INOVEL), 2026/2027<br>ISEP — Instituto Superior de Engenharia do Porto<br>dezembro de 2026</div>
<div class="caixa">Acompanha o relatório em PowerPoint: o capítulo IV (Estudo de Mercado) e os anexos A1 a A9 resumem este documento (A1–A4: questionário; A5: 4.1; A6: 4.2 a 4.4; A7: 5.3; A8: 5.4; A9: 6). Todos os valores são calculados a partir das respostas em bruto exportadas do Google Forms (GrowNear_Inquerito_Respostas.csv), sem tratamento manual. Para reproduzir, na pasta Files/Entrega_2_Plano_Negocio/Analise_Inquerito: <code>node GrowNear_Resultados_Inquerito.js</code></div>
<div class="itit">Índice</div>
<div class="indice">${ind}</div>
</section>
${B.join('\n')}
</body></html>`;
}

// =====================================================================
// Impressão em PDF (Microsoft Edge sem interface) e números de página do índice
// =====================================================================
const EDGE = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe']
  .concat(process.env.EDGE_PATH ? [process.env.EDGE_PATH] : []).find(p => fs.existsSync(p));
if (!EDGE) throw new Error('Microsoft Edge não encontrado (defina EDGE_PATH com o caminho do msedge.exe)');
const PERFIS = [];
const espera = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function imprimir(html, pdf) {
  fs.writeFileSync(HTML, html, 'utf8');
  if (fs.existsSync(pdf)) fs.unlinkSync(pdf);
  const perfil = path.join(os.tmpdir(), `GrowNear_Edge_Perfil_${Date.now()}`); PERFIS.push(perfil); // um perfil por impressão
  execFileSync(EDGE, ['--headless', '--disable-gpu', '--no-pdf-header-footer', '--no-first-run', '--disable-extensions', `--user-data-dir=${perfil}`,
    '--generate-pdf-document-outline', `--print-to-pdf=${pdf}`, pathToFileURL(HTML).href], { stdio: 'ignore', timeout: 180000 });
  // o msedge.exe devolve logo o controlo e imprime num processo filho: espera que o PDF exista e deixe de crescer
  const t0 = Date.now(); let tam = -1, estavel = 0;
  while (Date.now() - t0 < 180000 && estavel < 2) {
    espera(500);
    const t = fs.existsSync(pdf) ? fs.statSync(pdf).size : -1;
    estavel = t > 1000 && t === tam ? estavel + 1 : 0; tam = t;
  }
  if (estavel < 2) throw new Error(`O Edge não gerou ${pdf}`);
}
function textoPaginas(pdf) { // devolve o texto de cada página, ou null se não houver pdftotext
  const cands = ['pdftotext', 'C:\\Program Files\\Git\\mingw64\\bin\\pdftotext.exe', 'C:\\Program Files (x86)\\Git\\mingw64\\bin\\pdftotext.exe'];
  const txt = path.join(os.tmpdir(), 'GrowNear_Resultados_Inquerito.txt');
  for (const c of cands) {
    try { execFileSync(c, ['-enc', 'UTF-8', pdf, txt], { stdio: 'ignore' }); return fs.readFileSync(txt, 'utf8').split('\f'); } catch (e) { /* tenta o seguinte */ }
  }
  return null;
}
const norm = s => s.normalize('NFC').replace(/\s+/g, ' ').trim();
const PRIMEIRA = path.join(os.tmpdir(), 'GrowNear_Resultados_Inquerito_1.pdf');
imprimir(documento(null), PRIMEIRA);
const pags = textoPaginas(PRIMEIRA);
let paginas = null;
if (pags) {
  const texto = pags.map(norm); let k = 1; paginas = [];
  for (const [, t] of TOC) { const alvo = norm(t); while (k < texto.length && !texto[k].includes(alvo)) k++; paginas.push(k < texto.length ? k + 1 : ''); if (k >= texto.length) k = 1; }
}
imprimir(documento(paginas), PDF);
const pagsF = textoPaginas(PDF), nPag = pagsF ? pagsF.length - 1 : '?';
console.log(`PDF: ${PDF} (${nPag} páginas, ${nTab} tabelas)${paginas ? '' : ' — sem pdftotext: índice sem números de página'}`);
espera(2000); for (const x of [...PERFIS, PRIMEIRA, path.join(os.tmpdir(), 'GrowNear_Resultados_Inquerito.txt')]) { try { fs.rmSync(x, { recursive: true, force: true }); } catch (e) { /* temporário ainda em uso */ } }

// =====================================================================
// Verificação: valores calculados contra os publicados em GrowNear_Analise_Resultados.md
// =====================================================================
const dif = [];
let nConf = 0;
const confere = (onde, calc, pub) => { nConf++; if (String(calc) !== String(pub)) dif.push(`${onde}: calculado ${calc}, publicado ${pub}`); };
const pcD = c => pc(cnt(D, c) / N);
const freq0 = (cod, cat) => pc(cnt(D, r => r[V[cod].j] === cat) / N);
// §0 e §11.1 (escalas, proporções, classes, diferenças, precisão)
const EXP_ESC = { // média | IC | % 4–5 | IC
  'P19 Interesse na app': '3,45|[3,24 ; 3,66]|53 %|[44 % ; 62 %]', 'P20 Probabilidade de compra em 3 meses': '3,56|[3,32 ; 3,79]|52 %|[43 % ; 61 %]',
  'P8 Importância: Frescura': '4,25|[4,10 ; 4,40]|84 %|[77 % ; 91 %]', 'P8 Importância: Variedade de produtos disponíveis': '3,76|[3,58 ; 3,94]|65 %|[56 % ; 73 %]',
  'P8 Importância: Reduzir o desperdício alimentar': '3,58|[3,36 ; 3,81]|58 %|[48 % ; 67 %]', 'P8 Importância: Proximidade do local de compra': '3,58|[3,37 ; 3,78]|55 %|[46 % ; 64 %]',
  'P8 Importância: Produção sem pesticidas': '3,56|[3,36 ; 3,76]|57 %|[47 % ; 66 %]', 'P8 Importância: Apoiar pequenos produtores locais': '3,44|[3,24 ; 3,65]|51 %|[42 % ; 61 %]',
  'P8 Importância: Preço': '3,25|[3,05 ; 3,45]|36 %|[27 % ; 45 %]', 'P8 Importância: Saber quem produziu e onde': '3,11|[2,90 ; 3,32]|38 %|[29 % ; 47 %]',
  'P7 Satisfação: Frescura': '3,39|[3,20 ; 3,58]|50 %|[41 % ; 60 %]', 'P7 Satisfação: Sabor': '3,19|[3,00 ; 3,39]|41 %|[32 % ; 50 %]',
  'P7 Satisfação: Informação sobre a origem': '2,88|[2,70 ; 3,07]|29 %|[21 % ; 38 %]', 'P7 Satisfação: Preço': '2,71|[2,50 ; 2,92]|28 %|[20 % ; 37 %]',
  'P15 Seguro a pagar antecipadamente na app': '2,47|[2,23 ; 2,71]|22 %|[14 % ; 30 %]', 'P15 Avaliações aumentariam a confiança': '3,45|[3,25 ; 3,65]|48 %|[39 % ; 57 %]',
  'P15 Preferia combinar fora da app': '3,04|[2,83 ; 3,26]|30 %|[22 % ; 39 %]', 'P17 Aceito só produtos da época': '3,90|[3,70 ; 4,10]|69 %|[61 % ; 78 %]',
  'P17 Mesmo com pouca variedade, usaria a app': '3,42|[3,18 ; 3,65]|49 %|[39 % ; 58 %]',
};
icEsc.forEach(({ nome, m, p }) => confere(`§11.1 ${nome}`, [f(m.m), ic(m.lo, m.hi), pc(p.p), icp(p.lo, p.hi)].join('|'), EXP_ESC[nome]));
const EXP_PROP = ['53,1 %|[43,9 % ; 62,3 %]', '45,1 %|[36,0 % ; 54,3 %]', '15,9 %|[9,2 % ; 22,7 %]', '63,7 %|[54,9 % ; 72,6 %]', '32,7 %|[24,1 % ; 41,4 %]', '85,8 %|[79,4 % ; 92,3 %]',
  '62,8 %|[53,9 % ; 71,7 %]', '52,2 %|[43,0 % ; 61,4 %]', '15,9 %|[9,2 % ; 22,7 %]', '44,2 %|[35,1 % ; 53,4 %]', '54,0 %|[44,8 % ; 63,2 %]', '30,1 %|[21,6 % ; 38,5 %]', '60,2 %|[51,2 % ; 69,2 %]'];
icProps.forEach(({ nome, r }, i) => confere(`§11.1 ${nome}`, `${pc(r.p, 1)}|${icp(r.lo, r.hi, 1)}`, EXP_PROP[i]));
confere('§11.1 P12', `${f(icCl[0].r.m)}|${ic(icCl[0].r.lo, icCl[0].r.hi)}`, '19,40|[17,63 ; 21,17]');
confere('§11.1 P3', `${f(icCl[1].r.m)}|${ic(icCl[1].r.lo, icCl[1].r.hi)}|${icCl[1].r.n}`, '28,43|[25,25 ; 31,61]|105');
confere('§11.1 P9', `${f(icCl[2].r.m, 1)}|${ic(icCl[2].r.lo, icCl[2].r.hi, 1)}`, '9,4|[8,3 ; 10,4]');
confere('§11.1 sensibilidade', sensClasses.map(x => x[4]).join('|'), '20,20 €|30,29 €|9,9 min');
confere('§11.1 receita por encomenda', [0.5 + 0.05 * icCl[0].r.m, 0.5 + 0.05 * icCl[0].r.lo, 0.5 + 0.05 * icCl[0].r.hi].map(x => f(x)).join('|'), '1,47|1,38|1,56');
const EXP_GR = { 'Sem horta − com horta (P5)': '60 / 53|0,35|[−0,07 ; 0,77]|18,3|[0,1 ; 36,4]', 'Nunca comprou − já comprou a produtor (P4)': '59 / 54|0,23|[−0,20 ; 0,65]|16,6|[−1,6 ; 34,8]',
  'Paga na app ou indiferente − paga na recolha (P13)': '54 / 59|0,52|[0,11 ; 0,92]|22,4|[4,5 ; 40,4]', 'Feminino − masculino (P24)': '74 / 38|0,25|[−0,20 ; 0,70]|13,4|[−6,0 ; 32,8]' };
icGr.forEach(({ nome, a, b, dm, dp }) => confere(`§11.1 ${nome}`, `${a.length} / ${b.length}|${f(dm.d)}|${ic(dm.lo, dm.hi)}|${f(100 * dp.d, 1)}|${ic(100 * dp.lo, 100 * dp.hi, 1)}`, EXP_GR[nome]));
confere('§11.1 dimensão da amostra', [Math.ceil(Z95 ** 2 * 0.25 / 0.01), Math.ceil(Z95 ** 2 * 0.25 / 0.0025), Math.ceil((Z95 * s19 / 0.2) ** 2), Math.ceil((Z95 * s19 / 0.1) ** 2), f(100 * margemP, 1), f(Z95 * s19 / Math.sqrt(N))].join('|'), '97|385|126|501|9,2|0,21');
// §11.2.1 pressupostos
confere('§11.2.1 Lilliefors', [f(Math.min(...lil.map(x => x.L.D)), 3), f(Math.max(...lil.map(x => x.L.D)), 3), f(lil[0].L.crit, 3), lil.every(x => x.L.D > x.L.crit), f(lil[0].sk)].join('|'), '0,164|0,263|0,083|true|−0,48');
confere('§11.2.1 Lilliefors rural', `${f(lilG[1][2].D, 3)}|${f(lilG[1][2].crit, 3)}`, '0,273|0,229');
confere('§11.2.1 Levene', lev.map(([, , L]) => f(L.p, L.p < 0.05 ? 3 : 2)).join('|'), '0,80|0,10|0,13|0,031');
// §11.2.2 H1–H6
confere('H1', [f(w1.z), f(w1.W, 0), w1.n, N - w1.n, fp(pw1), f(z1), f(w1.r)].join('|'), '3,75|2481|82|31|< 0,001|4,20|0,41');
confere('H2', [f(H2.mw.z), f(H2.mw.U, 0), fp(H2.p), f(H2.pw, 2), f(H2.mw.r)].join('|'), '0,45|595|0,655|0,81|0,05');
confere('H3', [f(H3.mw.z), f(H3.mw.U, 1), fp(H3.p), f(H3.mw.r)].join('|'), '−1,03|1419,5|0,849|0,10');
confere('H4', [f(H4.mw.z), f(H4.mw.U, 1), fp(H4.p), fp(H4.pw), f(H4.mw.r)].join('|'), '−1,69|1306,5|0,046|0,052|0,16');
confere('H5', [pc(H5.p, 1), f(H5.z), fp(H5.pv)].join('|'), '32,7 %|−3,67|< 0,001');
confere('H6', [pc(H6.p, 1), f(H6.z), fp(H6.pv)].join('|'), '63,7 %|2,92|0,002');
confere('H2–H4 grupos', HG.map(g => `${g.a.length}:${median(g.a)}:${f(mean(g.a))}/${g.b.length}:${median(g.b)}:${f(mean(g.b))}`).join('|'), '74:4:3,42/15:3:3,33|54:3:3,33/59:4:3,56|53:3:3,26/60:4:3,62');
confere('H2–H4 paramétricos', HG.map(g => `${f(g.zm)};${fp(g.pzm)};${pc(g.x1 / g.a.length)};${pc(g.x2 / g.b.length)};${f(g.zp)};${fp(g.pzp)}`).join('|'),
  '0,25;0,806;55 %;33 %;1,56;0,119|−1,04;0,852;44 %;61 %;−1,76;0,961|−1,64;0,051;43 %;62 %;−1,94;0,026');
confere('H2–H4 potência', HG.map(g => `${f(g.dObs)};${f(g.mdd)};${pc(g.pot)}`).join('|'), '0,09;0,97;4 %|0,23;0,61;18 %|0,35;0,60;37 %');
// §11.2.3 QI
confere('QI1', [f(t1.X2), fp(t1.p), f(t1.V), fp(fisher1), pctLinha(t1.O, 0, 0), pctLinha(t1.O, 1, 0)].join('|'), '6,34|0,012|0,24|0,015|60 %|37 %');
confere('QI2', [f(fr.Q), fr.df, fp(fr.p), f(fr.W), pares.filter(x => x.a === 'Frescura' && x.p < 0.001).length].join('|'), '124,04|7|< 0,001|0,16|7');
confere('QI3', qi3.map(x => `${f(x.w.z)};${fp(x.p)}`).join('|') + `|${pc(qi3[0].mais / N)}|${qi3.map(x => f(x.lac)).join(';')}`, '6,59;< 0,001|3,60;< 0,001|1,52;0,065|59 %|0,86;0,54;0,22');
confere('QI5', [ape.length, carro.length, f(mw5.z), fp(pBi(mw5.z)), pc(cnt(ape, x => x <= 1) / ape.length), pc(cnt(carro, x => x <= 1) / carro.length)].join('|'), '25|85|−1,94|0,052|40 %|20 %');
confere('QI6', [f(t6u.t.X2), fp(t6u.t.p), f(t6u.t.V), pc(t6c.t.pctE5)].join('|'), '3,44|0,179|0,17|33 %');
confere('QI6 % por zona', [pc(t6c.t.O[0][0] / colTot(t6c.t.O, 0)), pc(t6c.t.O[1][1] / colTot(t6c.t.O, 1)), pc(t6c.t.O[0][1] / colTot(t6c.t.O, 1)), pc(t6c.t.O[0][2] / colTot(t6c.t.O, 2)), pc(t6c.t.O[1][2] / colTot(t6c.t.O, 2))].join('|'), '50 %|46 %|33 %|33 %|33 %');
confere('QI8', [f(t8.X2), fp(t8.p), f(t8.minE, 1), ...[0, 1, 2].map(j => pc(t8.O[0][j] / colTot(t8.O, j)))].join('|'), '1,07|0,585|6,5|67 %|69 %|59 %');
confere('QI9', [f(k9.H), fp(k9.p), f(k9.eps2), fp(k9.dunn[1].p), fp(k9.dunn[2].p), ...g9.map(g => fmed(median(g))), f(mean(g9[0])), f(mean(g9[2]))].join('|'), '17,98|< 0,001|0,16|< 0,001|0,050|3,5|3|2|3,56|2,03');
confere('QI10/QI12', [nSig, nBonf, ...spe.slice(0, 6).map(([, s]) => f(s.rho)), fp(spe[2][1].p), fp(spe[3][1].p), fp(spe[4][1].p), fp(spe[5][1].p), f(s20.rho)].join('|'), '6|3|0,43|0,39|0,30|0,27|0,25|0,25|0,001|0,004|0,007|0,008|0,77');
confere('QI13', [f(t13.X2), fp(t13.p), f(t13.V), nNI, pc(t13.O[1][1] / nNI), pc(t13.O[2][0] / nI), pc(t13.O[0][0] / nI), pc(t13b.pctE5)].join('|'), '28,28|< 0,001|0,50|53|53 %|57 %|35 %|25 %');
confere('QI14/QI17/QI18 KW', kwP.map(x => `${f(x.k.H)};${fp(x.k.p)}`).join('|'), '0,63;0,730|4,11;0,128|2,33;0,312|5,80;0,055');
confere('QI17/QI18 MW', mwP.map(x => fp(x.p)).join('|') + `|${f(mwP[5].mw.z)}|${f(mwP[5].mw.r)}`, '0,209|0,713|0,440|0,131|0,042|0,030|2,17|0,20');
confere('QI18 médias', kwP[3].gs.map(g => f(mean(g))).join('|'), '3,94|3,61|3,20');
// §12 segmentos (n | média | % 4–5 | % P20 = 5 | % ≥ 2–3 vezes por mês)
const EXP_SEG = ['24|3,46|54 %|29 %|63 %', '45|3,67|62 %|38 %|71 %', '44|3,23|43 %|27 %|64 %', '74|3,54|58 %|38 %|68 %', '38|3,29|45 %|18 %|63 %', '62|3,47|55 %|34 %|63 %', '51|3,43|51 %|29 %|71 %',
  '74|3,42|55 %|31 %|66 %', '24|3,63|58 %|38 %|75 %', '15|3,33|33 %|27 %|53 %', '54|3,61|59 %|37 %|72 %', '50|3,26|46 %|26 %|62 %', null, '60|3,62|62 %|33 %|75 %', '53|3,26|43 %|30 %|57 %', null, null,
  '70|3,50|56 %|37 %|67 %', '43|3,37|49 %|23 %|65 %', '54|3,72|65 %||', '59|3,20|42 %||'];
segRows.forEach((l, i) => { if (!EXP_SEG[i]) return; const e = EXP_SEG[i].split('|'); confere(`§12 ${l[0]}`, [l[1], l[2], l[4], e[3] ? l[5] : '', e[4] ? l[6] : ''].join('|'), EXP_SEG[i]); });
confere('§12 perfil do núcleo', [NUC.length, ...[0, 2, 3, 5, 6, 8].map(i => pc(cnt(NUC, perfilL[i][1]) / NUC.length))].join('|'), '51|71 %|43 %|67 %|59 %|63 %|73 %');
confere('§12 35–54 de 45–54', `${cnt(D, r => r[C.P23] === '45 a 54')}/${cnt(D, r => idade3(r) === '35–54')}`, '38/45');
confere('§12 outras segmentações (todas p > 0,05)', outrasSeg.every(x => x[5] > 0.05), true);
// §1 e §4 a §10 (frequências e indicadores descritivos)
confere('§1 recolha', `${all.length}|${N}|${porDia['2026/10/09']}|${pc(porDia['2026/10/09'] / all.length)}`, '114|113|104|91 %');
confere('§1 sensibilidade n = 103', `${S103.length}|${f(mean(S103.map(r => num(r, C.P19))))}|${pc(cnt(S103, r => r[C.P14] === 'Sim') / S103.length)}|${pc(cnt(S103, r => P9mais10.includes(r[C.P9])) / S103.length)}`, '103|3,45|63 %|35 %');
confere('§4 idade', V.P23.cats.slice(1).map(c => freq0('P23', c)).join('|'), '7 %|14 %|6 %|34 %|35 %|4 %');
confere('§4 género', ['Feminino', 'Masculino', 'Prefiro não responder'].map(c => freq0('P24', c)).join('|'), '65 %|34 %|1 %');
confere('§4 região', [...V.P25.cats.slice(0, 4).map(c => freq0('P25', c)), pcD(r => ['Alentejo', 'Algarve', 'Açores', 'Madeira'].includes(r[C.P25]))].join('|'), '39 %|16 %|19 %|24 %|3 %');
confere('§4 zona', V.P26.cats.map(c => freq0('P26', c)).join('|'), '65 %|21 %|13 %');
confere('§4 agregado', V.P27.cats.map(c => freq0('P27', c)).join('|'), '8 %|27 %|32 %|26 %|7 %');
confere('§4 situação profissional', ['Trabalhador por conta de outrem', 'Outra', 'Trabalhador-estudante', 'Trabalhador por conta própria', 'Estudante', 'Reformado', 'Desempregado'].map(c => freq0('P28', c)).join('|'), '75 %|7 %|5 %|4 %|4 %|4 %|1 %');
confere('§4 papel', V.P29.cats.map(c => freq0('P29', c)).join('|'), '48 %|44 %|8 %');
confere('§4 agregações', [pcD(r => ['45 a 54', '55 a 64'].includes(r[C.P23])), freq0('P23', '35 a 44'), pcD(r => papel3(r) !== 'Não faz'), pcD(r => regiao2(r) === 'Norte, incl. AM Porto')].join('|'), '68 %|6 %|92 %|55 %');
confere('§5 P1', ['Hipermercado ou supermercado', 'Mercearia ou frutaria de bairro', 'Mercado municipal ou feira', 'Diretamente a um produtor', 'Online, com entrega em casa', 'Não compro: vêm de horta própria ou de familiares'].map(c => freq0('P1', c)).join('|'), '62 %|24 %|6 %|4 %|3 %|2 %');
confere('§5 P2', [freq0('P2', '1 a 2 vezes por semana'), freq0('P2', '3 ou mais vezes por semana'), freq0('P2', '2 a 3 vezes por mês'), pcD(r => ['1 vez por mês ou menos', 'Nunca'].includes(r[C.P2]))].join('|'), '72 %|12 %|13 %|4 %');
confere('§5 P3', V.P3.cats.map(c => freq0('P3', c)).join('|'), '13 %|18 %|27 %|24 %|12 %|7 %');
confere('§5 P4 P5', `${freq0('P4', 'Sim')}|${freq0('P5', 'Sim')}`, '48 %|47 %');
confere('§5 P6', [0, 4, 1, 3, 2].map(i => pcD(r => r[C.P6[i]] === 'Sim')).join('|') + `|${pcD(canalAlt)}`, '49 %|32 %|11 %|5 %|2 %|69 %');
confere('§5 P7', [0, 1, 3, 2].map(i => { const a = D.map(r => num(r, C.P7[i])); return `${f(mean(a))};${pc(cnt(a, x => x >= 4) / N)};${pc(cnt(a, x => x <= 2) / N)}`; }).join('|'), '3,39;50 %;20 %|3,19;41 %;25 %|2,88;29 %;35 %|2,71;28 %;43 %');
confere('§6 P8', [1, 4, 7, 3, 5, 6, 0, 2].map(i => { const a = D.map(r => num(r, C.P8[i])); return `${f(mean(a))};${f(sd(a))};${pc(cnt(a, x => x >= 4) / N)}`; }).join('|'),
  '4,25;0,82;84 %|3,76;0,97;65 %|3,58;1,22;58 %|3,58;1,10;55 %|3,56;1,09;57 %|3,44;1,12;51 %|3,25;1,07;36 %|3,11;1,14;38 %');
confere('§7 P9', V.P9.cats.map(c => freq0('P9', c)).join('|') + `|${pcD(r => P9_ORD[r[C.P9]] >= 2)}`, '5 %|19 %|43 %|29 %|4 %|0 %|76 %');
confere('§7 P10', ['Num ponto de recolha (café, mercearia)', 'É-me indiferente', 'Só compraria com entrega em casa', 'Em casa do produtor'].map(c => freq0('P10', c)).join('|'), '44 %|37 %|12 %|7 %');
confere('§7 P11', ['Carro ou mota', 'A pé', 'Transportes públicos', 'Bicicleta ou trotinete'].map(c => freq0('P11', c)).join('|'), '75 %|22 %|2 %|1 %');
confere('§8 P12', V.P12.cats.map(c => freq0('P12', c)).join('|'), '5 %|15 %|34 %|30 %|16 %');
confere('§8 P16', V.P16.cats.map(c => freq0('P16', c)).join('|') + '|' + agr.slice(0, 3).map(([, c]) => pcD(c)).join('|'), '14 %|23 %|37 %|26 %|86 %|63 %|26 %');
confere('§8 P13 P14', ['Ao produtor, na recolha (dinheiro ou MB Way)', 'É-me indiferente', 'Na app, no momento da reserva'].map(c => freq0('P13', c)).join('|') + `|${freq0('P14', 'Sim')}`, '52 %|32 %|16 %|64 %');
confere('§8 P15', [1, 2, 0].map(i => { const a = D.map(r => num(r, C.P15[i])); return `${f(mean(a))};${pc(cnt(a, x => x >= 4) / N)};${pc(cnt(a, x => x <= 2) / N)}`; }).join('|'), '3,45;48 %;21 %|3,04;30 %;30 %|2,47;22 %;54 %');
confere('§9 P17', [0, 1].map(i => { const a = D.map(r => num(r, C.P17[i])); return `${f(mean(a))};${pc(cnt(a, x => x >= 4) / N)};${pc(cnt(a, x => x <= 2) / N)}`; }).join('|'), '3,90;69 %;11 %|3,42;49 %;27 %');
confere('§9 P18', ['Comprava noutro local e voltava à app mais tarde', 'Escolhia outro produto disponível na app', 'Pedia para ser avisado quando houvesse', 'Deixava de usar a app'].map(c => freq0('P18', c)).join('|'), '60 %|27 %|12 %|2 %');
confere('§10 P19 P20', [C.P19, C.P20].map(j => `${f(mean(D.map(r => num(r, j))))};${[1, 2, 3, 4, 5].map(x => pcD(r => num(r, j) === x)).join(';')};${pcD(r => num(r, j) >= 4)}`).join('|'), '3,45;7 %;12 %;27 %;35 %;19 %;53 %|3,56;7 %;14 %;27 %;20 %;32 %;52 %');
confere('§10 P21', V.P21.cats.map(c => freq0('P21', c)).join('|'), '23 %|43 %|19 %|6 %|9 %');
confere('§10 P22 × interesse', ordP22.map(m => [D, gI, gN2].map(G => pc(cnt(G, r => r[C.P22] === m) / G.length)).join(';')).join('|') + `|${gI.length}|${gN2.length}`,
  '24 %;35 %;9 %|19 %;7 %;32 %|18 %;23 %;9 %|11 %;2 %;27 %|9 %;12 %;0 %|8 %;5 %;18 %|7 %;12 %;0 %|5 %;5 %;5 %|60|22');
confere('§10 grupos de procura', [pcD(interessado), pcD(nucleoF), pcD(entusiastaF)].join('|'), '53 %|45 %|16 %');
confere('§11.2.2 H3×H4', [comb[0][1], pc(cnt(D, r => r[C.P4] === 'Sim' && r[C.P5] === 'Sim' && interessado(r)) / comb[0][1]), comb[3][1], pc(cnt(D, r => r[C.P4] === 'Não' && r[C.P5] === 'Não' && interessado(r)) / comb[3][1])].join('|'), '32|38 %|38|66 %');
console.log(`Verificação: ${nConf} grupos de valores comparados com GrowNear_Analise_Resultados.md; ${dif.length ? `${dif.length} diferenças:\n  ${dif.join('\n  ')}` : 'sem diferenças.'}`);
