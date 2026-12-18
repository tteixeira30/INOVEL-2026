# GrowNear — Estudo de Mercado

> Capítulo IV do Milestone 02 (10 % da nota). **Versão final de 18/12** (issue #7), com os números do modelo de 17/12. Passa a capítulo a análise completa (`Analise_Inquerito/GrowNear_Analise_Resultados.md`), que fica como anexo de resultados estatísticos. "Análise §n" indica onde está o detalhe.
> Segue as orientações da UC para a análise estatística (`Inovel.Context/INOVEL-OBJETIVOS-26-27.pdf`): objetivos, variáveis e escalas, descritivas, questões de investigação, testes com os pressupostos verificados, conclusões por objetivo com a decisão que apoiam, limitações e síntese.
> Os números do inquérito vêm de `Analise_Inquerito/GrowNear_Analise_Estatistica.js` (IC e testes) e de `Plano_Financeiro/GrowNear_Plano_Financeiro.js` (valores que entram no modelo), calculados a partir das respostas em bruto. Os números que vêm do modelo financeiro são os do modelo de 17/12 (cenário de referência).
> Pensado para o PowerPoint-relatório (#11): cada secção dá 1 a 2 slides e o título de cada secção é a mensagem do slide. As figuras propostas (**Figura IV.n**) e os anexos estão na §10.

## 0. Em resumo

O estudo confirma que há procura para a GrowNear, como **complemento** ao supermercado e não como substituto. Mostra também em que condições: produto fresco, recolha perto de casa e confiança no pagamento.

| # | O que o estudo mostra | Evidência | O que o plano faz |
|---|---|---|---|
| 1 | Há interesse acima do neutro, mas moderado | 53 % interessados (IC 95 %: 44 % a 62 %); 16 % entusiastas (IC: 9 % a 23 %). H1 confirmada (p < 0,001) | Previsão de vendas com **16 %** no cenário de referência, 9 % no pessimista e 45 % no otimista (Cap. III §6.3; Cap. VII) |
| 2 | A frescura é o critério que mais pesa e o mais mal servido | 1.º de 8 fatores (Friedman, p < 0,001); maior lacuna face à satisfação atual (p < 0,001) | Posicionamento e mensagem: "Colhido hoje, a 10 minutos de casa" (Cap. III §4.3, §5.4) |
| 3 | A recolha tem de ser perto: 10 minutos | Só 33 % aceitam mais de 10 minutos (H5 rejeitada, p < 0,001); 44 % preferem um ponto de recolha | Raio de 10 minutos; 3 pontos de recolha por zona; sem entrega (Cap. III §5.3; Cap. VI) |
| 4 | A taxa é aceite; pagar antecipadamente a um desconhecido não | 64 % aceitam a taxa (H6 confirmada, p = 0,002); 54 % não se sentem seguros a pagar na app | Taxa de 0,50 € + 5 % cobrada na reserva; produto pago na app ou na recolha; reembolso garantido e avaliações (Cap. III §5.2) |
| 5 | Cada encomenda vale cerca de 19 € | Gasto médio previsto de 19,40 € (IC: 17,63 € a 21,17 €) | Receita de 1,20 € por reserva, sem IVA (o comprador paga 1,47 €); valor mínimo de 5 € (Cap. III §6.1; Cap. VII) |
| 6 | O cliente define-se pela necessidade e pela atitude, não pela idade | Nenhuma variável de perfil separa o interesse (todos p > 0,12); a atitude face ao pagamento separa (p = 0,030); sem horta, indício de mais interesse (p = 0,046) | Segmento-alvo: quem não tem acesso a produtos de horta e aceita pagar por app (Cap. III §4.2) |
| 7 | Quando falta um produto, a compra vai para outro lado | 60 % compram noutro local; só 2 % deixariam a app | Quota pequena do gasto da zona; lançamento em julho, na época; mostrar alternativas na app (Cap. III §1.2, §5.1) |

## 1. Objetivos do estudo

**Objetivo geral** (definido na Entrega 1): identificar os segmentos de compradores com maior interesse em comprar produtos locais a pequenos produtores através de uma app como a GrowNear, e as condições em que o fariam.

| OE | Objetivo específico | Perguntas | Decisão do negócio que alimenta |
|---|---|---|---|
| OE1 | Caracterizar o perfil dos inquiridos | P23 a P29 | Variáveis de segmentação |
| OE2 | Caracterizar os hábitos de compra de frutas e legumes frescos | P1 a P7 | Concorrentes e substitutos; dimensão do mercado |
| OE3 | Medir o interesse e a intenção de usar a app, e a principal barreira | P19 a P22 | Metas de compradores e de reservas |
| OE4 | Determinar a disposição para se deslocar | P9 a P11 | Raio de pesquisa; pontos de recolha |
| OE5 | Avaliar a importância relativa dos fatores de compra | P8 (e P7) | Proposta de valor e comunicação |
| OE6 | Avaliar a aceitação do pagamento na app e da taxa, e o valor por encomenda | P12 a P16 | Taxa, valor mínimo, forma de pagamento |
| OE7 | Comparar o interesse entre perfis e hábitos para identificar os segmentos prioritários | Cruzamento de P19 a P21 com P1 a P5, P13 e P23 a P29 | Segmento-alvo |
| OE8 | Avaliar a aceitação de uma oferta limitada aos produtos da época | P17 e P18 | O que mostrar quando falta um produto |

Os objetivos e as hipóteses H1 a H6 foram definidos na Entrega 1, **antes da recolha** (`Entrega_1_Ideia_Estudo_Mercado/Estudo_Mercado/GrowNear_Objetivos_Estudo_Mercado.md`). Este capítulo responde-lhes.

## 2. Método

### 2.1 Ficha técnica

| Elemento | Valor |
|---|---|
| Método | Questionário *online* autoadministrado (Google Forms): 29 perguntas fechadas, de resposta única e obrigatórias (Anexo A) |
| População-alvo | Residentes em Portugal com 18 anos ou mais |
| Amostragem | Não probabilística, por conveniência (partilha por contactos do grupo) |
| Recolha | 08/10 a 11/10/2026; 91 % das respostas a 09/10 |
| Respostas | 114 completas, sem duplicados. **Amostra válida: 113** (excluída 1 resposta de fora de Portugal) |
| Margem de erro | ±9,2 pontos percentuais numa proporção (95 %), assumindo amostragem aleatória |
| Tratamento | Script Node sobre as respostas em bruto (validado em aula a 05/11, sem necessidade de SPSS) |

### 2.2 Variáveis e escalas

Cada pergunta é uma variável; as perguntas em grelha dão uma variável por linha, 46 no total (Anexo B).
- **Nenhuma variável é intervalar ou de razão medida diretamente.** Tempo, dinheiro e idade foram recolhidos em classes, por isso são ordinais. As médias estimam-se pelos pontos médios das classes.
- **As escalas 1–5 são ordinais.** As estatísticas principais são a mediana, a moda e as percentagens com 4–5 e com 1–2. A média e o desvio-padrão apresentam-se só para ordenar itens.
- **Variáveis derivadas:**
  - *interessado:* interesse (P19) de 4 ou 5;
  - *núcleo de potenciais utilizadores:* interesse ≥ 4, probabilidade de compra (P20) ≥ 4 e uso pelo menos mensal (P21);
  - *entusiasta:* 5 no interesse e na probabilidade de compra.

### 2.3 Como se escolheram os testes

Os testes paramétricos (t, ANOVA) exigem dados intervalares, distribuição normal e variâncias homogéneas. Verificou-se:
- As escalas são **ordinais** (1.º pressuposto falha).
- A **normalidade** foi rejeitada em todas as 19 escalas 1–5 (teste de Lilliefors; D entre 0,164 e 0,263, valor crítico 0,083).
- A **homogeneidade das variâncias** (Levene) cumpre-se nas comparações de H2 a H4 e falha entre as 3 formas de pagamento.

Por isso, **os testes principais são não paramétricos**; os paramétricos (z, Welch) servem só de confirmação.

| Situação | Variável ordinal (1–5 ou classes) | Variável nominal (categorias, Sim/Não) |
|---|---|---|
| Um grupo comparado com um valor | Wilcoxon a uma amostra | Teste z a uma proporção |
| Dois grupos independentes | Mann-Whitney | Qui-quadrado (ou Fisher) |
| Três ou mais grupos independentes | Kruskal-Wallis | Qui-quadrado |
| Duas ou mais medições na mesma pessoa | Wilcoxon emparelhado; Friedman | — |
| Associação entre duas variáveis ordinais | Correlação de Spearman | — |

Critérios comuns:
- **Nível de significância:** α = 5 %.
- **Comparações múltiplas:** correção de Bonferroni.
- **Qui-quadrado:** frequências esperadas de pelo menos 5; se não se cumprem, agrupam-se categorias.
- **Grupos com menos de 30 respostas:** agrupam-se ou leem-se com reserva.
- **Intervalos de confiança a 95 %:** médias com X̄ ± 1,96 · s/√n (n ≥ 30, teorema do limite central); proporções com p̂ ± 1,96 · √(p̂(1 − p̂)/n), com n·p̂ ≥ 5 verificado em todos os casos.

As 18 questões de investigação (QI1 a QI18), com as variáveis e o método de cada uma, estão no Anexo C. As hipóteses H1 a H6 são casos particulares delas.

## 3. Quem respondeu (OE1)

**Adultos de meia-idade que fazem as compras da casa.**

| Variável | Distribuição |
|---|---|
| Idade | 18–34: 21 % · 35–44: 6 % · **45–54: 34 %** · **55–64: 35 %** · 65+: 4 % |
| Género | Feminino 65 % · Masculino 34 % · Prefiro não responder 1 % |
| Região | AM Porto 39 % · AM Lisboa 24 % · Centro 19 % · Norte sem AMP 16 % · Outras 3 % |
| Zona | Urbana 65 % · Suburbana 21 % · Rural 13 % |
| Agregado | 1 pessoa: 8 % · 2: 27 % · 3: 32 % · 4: 26 % · 5+: 7 % |
| Situação profissional | Conta de outrem 75 % · Outras situações 25 % |
| Papel nas compras | Principal responsável 48 % · Partilha 44 % · Não costuma fazer 8 % |

- A amostra é mais velha do que se previa (68 % entre 45 e 64 anos), feminina e empregada; os 35–44 anos quase não estão (n = 7).
- 92 % fazem ou partilham as compras de alimentos: é a população que decide a compra.
- **Alcance:** as conclusões valem para adultos que fazem as compras do agregado, não para a população em geral (§8).

## 4. Resultados por objetivo

### 4.1 Hábitos de compra (OE2): o concorrente é o supermercado, não outra app

| Indicador | Resultado |
|---|---|
| Onde compra a maior parte (P1) | Super/hipermercado **62 %** · Mercearia ou frutaria 24 % · Mercado ou feira 6 % · Diretamente ao produtor 4 % · *Online* 3 % · Horta própria 2 % |
| Frequência (P2) | 1–2 vezes por semana **72 %** |
| Gasto semanal do agregado (P3) | Classe modal 20–29 €; média **28,43 €** (IC: 25,25 € a 31,61 €) |
| Comprou diretamente a um produtor nos últimos 12 meses (P4) | 48 % |
| Tem acesso regular a produtos de horta (P5) | 47 % |
| Canais usados nos últimos 12 meses (P6) | Mercado ou feira 49 % · Loja bio 32 % · Cabaz de produtores 11 % · App contra o desperdício 5 % · Grupos *online* (OLX, Facebook) **2 %** |

- 69 % já usaram um canal alternativo ao supermercado, mas os canais digitais quase não se usam para frescos (2 % a 11 %). O espaço digital está livre, mas não há hábito de comprar frescos por app.
- **Ter horta e comprar a produtores andam juntos** (QI1): com horta, 60 % compraram a um produtor; sem horta, 37 % (χ²(1) = 6,34; p = 0,012; V de Cramér = 0,24).

**Decisões que apoia:**
- **Concorrência:** a análise compara a GrowNear com o supermercado e com os grupos *online* (Cap. III §2).
- **Dimensão do mercado:** com 28,43 € por semana, o mercado de frutas e legumes de Águas Santas vale ≈ **15,5 M€ por ano** (10 517 agregados × 28,43 € × 52; Cap. III §1.2).

### 4.2 Interesse e barreiras (OE3): metade interessada, 16 % entusiastas

| Indicador | 1 | 2 | 3 | 4 | 5 | Mediana | Média (IC 95 %) | % 4–5 (IC 95 %) |
|---|---|---|---|---|---|---|---|---|
| Interesse na app (P19) | 7 % | 12 % | 27 % | 35 % | 19 % | 4 | 3,45 (3,24 a 3,66) | **53 %** (44 % a 62 %) |
| Probabilidade de comprar em 3 meses (P20) | 7 % | 14 % | 27 % | 20 % | 32 % | 4 | 3,56 (3,32 a 3,79) | 52 % (43 % a 61 %) |

Frequência prevista (P21): todas as semanas 23 % · **2 a 3 vezes por mês 43 %** · 1 vez por mês 19 % · menos 6 % · não usaria 9 %.

**Do interesse declarado à estimativa prudente** (Figura IV.3):

| Grupo | Critério | % da amostra | IC 95 % | Uso no plano |
|---|---|---|---|---|
| Interessados | P19 ≥ 4 | 53,1 % | 43,9 % a 62,3 % | — (sobrestimado, §8) |
| Núcleo de potenciais utilizadores | P19 ≥ 4, P20 ≥ 4 e uso pelo menos mensal | 45,1 % | 36,0 % a 54,3 % | Cenário otimista |
| Entusiastas | P19 = 5 e P20 = 5 | **15,9 %** | **9,2 % a 22,7 %** | **Cenário de referência**; o limite inferior (9,2 %) é o pessimista |

- **O interesse está acima do ponto neutro** (H1; Wilcoxon a uma amostra, z = 3,75; p < 0,001). Mas é moderado: só 19 % dão 5.
- **Quem não está interessado rejeita por hábito; quem está aponta barreiras que a app pode resolver** (QI13; interessados, P19 ≥ 4, contra os restantes, P19 ≤ 3; χ²(2) = 28,28; p < 0,001; V = 0,50). Ver a tabela abaixo.
- **O interesse nasce da confiança e da abertura a comprar "o que houver"**, não da insatisfação com o supermercado (QI12; Spearman com correção de Bonferroni). As três associações robustas são:
  - "mesmo com pouca variedade, usaria a app": ρ = 0,43;
  - "sentir-me-ia seguro a pagar na app": ρ = 0,39;
  - "as avaliações aumentariam a minha confiança": ρ = 0,30.

  A satisfação com as compras atuais não se relaciona com o interesse (|ρ| ≤ 0,11).

| Principal motivo para não usar (P22) | Interessados (P19 ≥ 4, n = 60) | Não interessados (P19 ≤ 3, n = 53) |
|---|---|---|
| Não vejo nenhum obstáculo | **35 %** | 11 % |
| A deslocação para recolher | **23 %** | 11 % |
| Pouca variedade ou o preço dos produtos | **23 %** | 8 % |
| Prefiro os locais onde já compro | 7 % | **32 %** |
| Não quero instalar mais uma app | 2 % | **21 %** |
| Falta de confiança em produtores que não conheço | 5 % | 11 % |
| A taxa de serviço | 5 % | 6 % |

Os grupos são os do teste (QI13): os não interessados incluem os 31 neutros (P19 = 3). Entre os que rejeitam claramente (P19 ≤ 2, n = 22), o hábito pesa ainda mais: 59 %, contra 53 % no grupo do teste (tabela da Análise, §10).

**Decisões que apoia:**
- **Metas e previsão de vendas:** quota de compradores de 15,9 % na referência, 9,2 % no pessimista e 45,1 % no otimista, com 3,44 reservas por comprador e por mês (P21, entusiastas; Cap. III §6.3; Cap. VII).
- **Clientes:** não se gasta esforço a converter quem rejeita por hábito (Cap. III §4.2).
- **Produto:** investe-se na confiança (avaliações, reembolso garantido; §4.5).

### 4.3 Deslocação e recolha (OE4): 10 minutos e um ponto de recolha

| Tempo máximo, só ida (P9) | % | Forma de recolha (P10) | % | Transporte (P11) | % |
|---|---|---|---|---|---|
| Não me deslocaria | 5 % | **Ponto de recolha** (café, mercearia) | **44 %** | **Carro ou mota** | **75 %** |
| Até 5 minutos | 19 % | É-me indiferente | 37 % | A pé | 22 % |
| **6 a 10 minutos** | **43 %** | Só com entrega em casa | 12 % | Outros | 3 % |
| 11 a 20 minutos | 29 % | Em casa do produtor | 7 % | | |
| 21 minutos ou mais | 4 % | | | | |

- **A hipótese do grupo foi rejeitada** (H5): só 32,7 % aceitam mais de 10 minutos (IC: 24,1 % a 41,4 %; z = −3,67; p < 0,001). O tempo médio aceite é de **9,4 minutos** (IC: 8,3 a 10,4).
- **O ponto de recolha é a forma mais escolhida no total (44 %); não se detetou diferença entre zonas** (QI6; χ²(2) = 3,44; p = 0,179). Mas não detetar uma diferença não prova que a preferência seja igual, e na amostra não é:
  - zonas urbanas (n = 74): o ponto de recolha lidera (50 %);
  - zonas suburbanas (n = 24), o tipo de zona de Águas Santas: ganha "é-me indiferente" (46 %, contra 33 % do ponto de recolha);
  - zonas rurais (n = 15): empate entre as duas (33 % cada).

  As subamostras não urbanas são pequenas, por isso estas diferenças são só descritivas.
- **Indício: quem vai a pé aceita menos** (QI5; Mann-Whitney, p = 0,052): 40 % de quem vai a pé só aceita até 5 minutos, contra 20 % de quem vai de carro.

**Decisões que apoia:**
- **Produto:** raio de pesquisa de **10 minutos** por omissão (≈ 3 a 5 km de carro; ≈ 700 a 800 m a pé).
- **Distribuição:** **3 pontos de recolha por zona** (cafés, mercearias), escolhidos a menos de 10 minutos da maioria dos agregados da zona; a casa do produtor é a segunda opção (Cap. III §5.3; Cap. VI). Nos suburbanos, como Águas Santas, quase metade é indiferente à forma de recolha, o que reforça manter as duas.
- **Sem entrega ao domicílio:** exclui de propósito os 12 % que só comprariam com entrega.

### 4.4 Critérios de compra (OE5): a frescura vem primeiro, e é onde o supermercado falha

| # | Fator (P8) | Média | % 4–5 | Nível (QI2) |
|---|---|---|---|---|
| 1 | **Frescura** | **4,25** (IC: 4,10 a 4,40) | **84 %** | 1.º, acima de todos os outros |
| 2 | Variedade | 3,76 | 65 % | 2.º nível, sem diferenças entre si |
| 3 | Reduzir o desperdício alimentar | 3,58 | 58 % | |
| 4 | Proximidade do local de compra | 3,58 | 55 % | |
| 5 | Produção sem pesticidas | 3,56 | 57 % | |
| 6 | Apoiar pequenos produtores locais | 3,44 | 51 % | |
| 7 | Preço | 3,25 | 36 % | 3.º nível |
| 8 | Saber quem produziu e onde | 3,11 | 38 % | |

A importância não é igual (Friedman, Q(7) = 124,04; p < 0,001). Nas comparações por pares com Bonferroni, a frescura fica acima de todos os outros 7 fatores (p < 0,001).

| Atributo | Importância (P8) | Satisfação atual (P7) | Lacuna | Significativa? (QI3, Wilcoxon emparelhado) |
|---|---|---|---|---|
| Frescura | 4,25 | 3,39 | **0,86** | **Sim** (z = 6,59; p < 0,001) |
| Preço | 3,25 | 2,71 | 0,54 | **Sim** (z = 3,60; p < 0,001) |
| Origem | 3,11 | 2,88 | 0,22 | Não (p = 0,065) |

A lacuna calcula-se com as médias exatas: na origem é 0,22, embora as médias arredondadas (3,11 − 2,88) deem 0,23.

- A frescura é o fator mais importante e **a maior necessidade por satisfazer**: 59 % dão-lhe mais importância do que a satisfação que têm.
- A variedade é o segundo fator, mas **choca com a oferta da época** (SWOT: "Oferta irregular e sazonal"). É um risco a gerir (§4.6).
- **O preço gera insatisfação (43 % dão 1–2), mas pesa pouco na decisão** (7.º de 8). **Saber quem produziu é o critério menos valorizado.**

**Decisões que apoia:**
- **Posicionamento:** "Frescura, perto de casa" (Cap. III §4.3).
- **Mensagem principal:** "Colhido hoje, a 10 minutos de casa" (Cap. III §5.4).
- **O que não se faz:** não se compete em preço nem em variedade. A rastreabilidade (o perfil do produtor) é um meio para dar confiança, não o argumento principal.

### 4.5 Pagamento e taxa (OE6): a taxa é aceite, a desconfiança é a barreira

| Indicador | Resultado | IC 95 % |
|---|---|---|
| Aceita uma taxa de 1,00 € numa encomenda de 10 € (P14) | **63,7 %** | 54,9 % a 72,6 % |
| Gasto previsto por encomenda (P12) | Classe modal 10–19 € (34 %); média **19,40 €** | 17,63 € a 21,17 € |
| Prefere pagar (P13) | **Ao produtor, na recolha 52 %** · Indiferente 32 % · Na app 16 % | Na recolha: 43,0 % a 61,4 % |
| "Sentir-me-ia seguro a pagar antecipadamente na app a um produtor que não conheço" (P15) | Média **2,47**; **54 % discordam**, 22 % concordam | Média: 2,23 a 2,71 |
| "As avaliações de outros compradores aumentariam a minha confiança" (P15) | Média 3,45; 48 % concordam | |
| "Depois de conhecer o produtor, preferia combinar fora da app" (P15) | 30 % concordam | 21,6 % a 38,5 % |
| Valor mínimo por encomenda aceite (P16) | 5 €: **86 %** · 10 €: 63 % · 15 €: 26 % | 5 €: 79,4 % a 92,3 % |

- **A taxa é aceite por uma maioria** (H6; z = 2,92; p = 0,002): mesmo no limite inferior do IC, mais de metade aceita-a. A aceitação **não depende da forma de pagamento preferida** (QI8; 59 % a 69 %; p = 0,585). Só 5 % apontam a taxa como principal motivo para não usar a app. A pergunta ligava a taxa ao reembolso, que assenta no pagamento na app: em quem paga na recolha, a aceitação pode estar sobrestimada (§8).
- **A barreira é pagar antecipadamente a um desconhecido.** O IC da segurança fica todo abaixo de 3: a desconfiança é generalizada.
- **Quem prefere pagar na recolha fá-lo por desconfiança, não por hábito** (QI9; Kruskal-Wallis, H(2) = 17,98; p < 0,001). A confiança mediana é de 2 em quem prefere pagar na recolha e de 3,5 em quem prefere pagar na app.
- **Risco de fuga à plataforma:** 30 % admitem que combinariam fora da app. Como as pessoas tendem a não o admitir, é um mínimo.

**Decisões que apoia:**
- **Preço:** taxa de **0,50 € + 5 % do valor reservado, IVA incluído**, paga pelo comprador na app, no momento da reserva. Numa encomenda de 10 € dá 1,00 €, o valor testado em P14 (D16; Cap. III §5.2).
- **Receita por reserva:** com a encomenda média de 19,40 €, o comprador paga uma taxa de 1,47 € com IVA (IC: 1,38 € a 1,56 €). A receita da GrowNear é o valor sem IVA: **1,20 €** (IC: 1,12 € a 1,27 €; §7.2).
- **Pagamento do produto:** na app ou ao produtor na recolha, à escolha (decisão de 05/11). Assim a receita não depende de o comprador aceitar pagar o produto na app. No modelo, 15,9 % pagam o produto na app (custo da comissão de pagamento; Cap. VII).
- **Confiança:** reembolso garantido e avaliações visíveis, para converter os 32 % indiferentes e reter quem poderia combinar fora da app.
- **Valor mínimo por encomenda:** 5 €, aceite por 86 %; um mínimo de 10 € perderia mais de um terço.

**O valor por venda da SWOT e o inquérito.** A SWOT da Entrega 1 (escrita antes do inquérito) aponta como fraqueza "Valor por venda baixo (2 a 5 €)". Mas o inquérito indica 19,40 € por encomenda, e só 5 % preveem gastar menos de 5 €.
- **O que o plano usa:** 19,40 €, a evidência do estudo. A SWOT entregue não se altera (PP22).
- **Como se gere o risco:** se a encomenda real ficar mais baixa, a receita por reserva desce. Por isso há o valor mínimo de 5 €, e a sensibilidade a uma encomenda de 10 € está no Plano Financeiro (§9).

### 4.6 Produtos da época (OE8): a sazonalidade é aceite, mas não fideliza

| Indicador | Resultado | IC 95 % |
|---|---|---|
| "Aceito que só estejam disponíveis os produtos da época" (P17) | Média 3,90; **69 % concordam** | Média: 3,70 a 4,10 |
| "Mesmo com pouca variedade, usaria a app para comprar o que houver" (P17) | Média 3,42; 49 % concordam | |
| Se faltar o produto (P18) | **Compra noutro local e volta mais tarde 60 %** · Escolhe outro produto na app 27 % · Pede para ser avisado 12 % · Deixa de usar a app 2 % | Noutro local: 51,2 % a 69,2 % |

- A sazonalidade é aceite e quase ninguém abandonaria a app por falta de produto (2 %). Mas a compra vai para outro lado (60 %): **a GrowNear será um complemento ao supermercado, não um substituto.**
- **Aceitar comprar "o que houver" é o fator mais associado ao interesse** (QI10; ρ = 0,43; p < 0,001; resiste a Bonferroni). Quem o aceita é o cliente natural.

**Decisões que apoia:**
- **Quota de mercado:** prevê-se uma quota pequena do gasto da zona, **≈ 3,4 %** numa zona madura. No modelo de 17/12, uma zona madura faz ≈ 27 400 reservas por ano, limitadas pela oferta (210 produtores × 15 reservas no pico × sazonalidade média de 0,725 × 12 meses). Com 19,40 € por encomenda, são ≈ 0,53 M€ de um mercado de ≈ 15,5 M€ (Cap. III §1.2; Cap. VI).
- **Lançamento:** em **julho**, em plena época, com as zonas novas a abrir em abril (Cap. III §1.2).
- **Produto:** quando falta um produto, a app mostra as **alternativas disponíveis** (27 % aceitam-nas). O alerta "avisem-me", apresentado como diferenciador na Entrega 1, passa a secundário, porque só 12 % o pedem.

## 5. Hipóteses do grupo (H1 a H6)

As seis hipóteses foram formuladas na Entrega 1, antes da recolha, e testadas agora seguindo os passos das aulas:
1. H0 e H1;
2. α = 5 %;
3. estatística de teste;
4. região de rejeição;
5. valor-p;
6. decisão.

| # | Hipótese do grupo | Teste | Resultado | Decisão | O que significa |
|---|---|---|---|---|---|
| H1 | O interesse é superior ao ponto neutro (3) | Wilcoxon a uma amostra, unilateral | z = 3,75; p < 0,001 (confirmação: z a uma média = 4,20) | **Confirmada** | Há procura acima do neutro |
| H2 | O interesse difere entre zona urbana e rural | Mann-Whitney, bilateral | z = 0,45; p = 0,655 | Não confirmada | A zona não separa o interesse (mas o grupo rural tem só 15 respostas) |
| H3 | Quem já comprou a um produtor tem mais interesse | Mann-Whitney, unilateral | z = −1,03; p = 0,849 | Não confirmada (diferença no sentido contrário) | Quem já tem acesso a produtores precisa menos da app |
| H4 | Quem tem acesso a horta tem menos interesse | Mann-Whitney, unilateral | z = −1,69; p = 0,046 | **Indício** (no limite; decisão do grupo) | Quem não tem horta é o alvo |
| H5 | Pelo menos metade aceita deslocar-se mais de 10 minutos | Teste z a uma proporção | 32,7 %; z = −3,67; p < 0,001 | **Rejeitada** | Raio de 10 minutos |
| H6 | Pelo menos metade aceita uma taxa de 1,00 € em 10 € | Teste z a uma proporção | 63,7 %; z = 2,92; p = 0,002 | **Confirmada** | A taxa mantém-se |

**H3, H4 e QI1 em conjunto:**
- Entre quem nunca comprou a um produtor e não tem horta (n = 38), 66 % estão interessados. Entre quem tem as duas coisas (n = 32), 38 %.
- **Quem já tem acesso a produtos locais precisa menos da app.** Este resultado contraria a intuição do grupo na Entrega 1 (H3) e muda o segmento-alvo (§6).

**Erros dos tipos I e II:**
- **Tipo II:** não rejeitar H0 (H2, H3) não prova que os grupos são iguais. Com cerca de 55 respostas por grupo, só diferenças de 0,6 pontos ou mais seriam detetadas com 80 % de potência. A potência para a diferença observada é de 4 % em H2, 18 % em H3 e 37 % em H4.
- **Tipo I:** a análise faz cerca de 25 testes. A α = 5 %, é de esperar um ou dois falsos positivos só por acaso. Por isso, os resultados perto de 0,05 (H4, QI5, QI18) leem-se como indícios.

## 6. Segmentos prioritários (OE7): o que separa é a atitude e o acesso, não o perfil

| Segmento | n | Interesse médio (P19) | % interessados | p (comparação no grupo) |
|---|---|---|---|---|
| Idade 18–34 / 35–54 / 55+ | 24 / 45 / 44 | 3,46 / **3,67** / 3,23 | 54 % / **62 %** / 43 % | 0,128 |
| Feminino / masculino | 74 / 38 | 3,54 / 3,29 | 58 % / 45 % | 0,209 |
| Urbana / suburbana / rural | 74 / 24 / 15 | 3,42 / 3,63 / 3,33 | 55 % / 58 % / 33 % | 0,730 |
| Norte (com AMP) / resto do país | 62 / 51 | 3,47 / 3,43 | 55 % / 51 % | 0,713 |
| Principal responsável pelas compras / partilha | 54 / 50 | 3,61 / 3,26 | 59 % / 46 % | 0,312 (3 papéis) |
| **Sem acesso a horta** / com acesso | 60 / 53 | **3,62** / 3,26 | **62 %** / 43 % | **0,046** (H4, indício) |
| **Paga na app ou é indiferente** / prefere pagar na recolha | 54 / 59 | **3,72** / 3,20 | **65 %** / 42 % | **0,030** (QI18) |

Testes: Mann-Whitney com 2 grupos, Kruskal-Wallis com 3.

- **Nenhuma variável sociodemográfica separa o interesse de forma significativa** (todas com p > 0,12). As diferenças encontradas, de 0,3 a 0,4 pontos, ficam abaixo do que a amostra consegue detetar (0,6). Não se conclui que os grupos sejam iguais: conclui-se que a amostra não chega para os distinguir.
- **O que separa é a atitude e o acesso:**
  - a atitude face ao pagamento digital (p = 0,030);
  - com indício, o acesso a produtos de horta (p = 0,046; a diferença em % de interessados tem um IC de 0,1 a 36,4 p.p.).

**Segmento prioritário:** pessoas **sem acesso regular a produtos de horta** (própria, de familiares ou vizinhos) que **não rejeitam o pagamento digital** e valorizam a frescura, a produção local e a redução do desperdício.
- **Perfil para a comunicação:** o do núcleo de potenciais utilizadores (n = 51). É uma descrição, não um critério validado estatisticamente.
  - 71 % mulheres;
  - 43 % com 45 a 54 anos;
  - 67 % em zona urbana;
  - 59 % principais responsáveis pelas compras;
  - 63 % sem horta;
  - 73 % aceitam a taxa.
- **Segmento secundário:** 18 a 34 anos (interesse semelhante, mas pouco representados).
- **Fora do alvo:** quem rejeita por hábito ("prefiro onde já compro", "não quero outra app").

**Aplicação à zona de lançamento (Águas Santas, Maia).**
- A amostra é nacional, mas o interesse não difere por região (p = 0,713) nem por zona (p = 0,730). Os suburbanos, como Águas Santas, estão entre os mais interessados (3,63; 58 %).
- Por isso o plano aplica as percentagens da amostra aos 10 517 agregados da freguesia.
- **A validar no lançamento:** o marco 1 (reservas no 3.º mês de época) mede a procura real (Cap. III §3).

## 7. Conclusões e decisões que apoiam (ligação Entrega 1 → Entrega 2)

### 7.1 Conclusões por objetivo

| OE | Conclusão | Área | Decisão no plano | Onde |
|---|---|---|---|---|
| OE1 | Respondentes de meia-idade que fazem as compras da casa | Clientes | Define o alcance das conclusões | §8 |
| OE2 | O supermercado domina (62 %); os canais digitais de frescos quase não se usam | Estratégia | Concorrentes a comparar: supermercado e grupos *online*. Mercado de ≈ 15,5 M€/ano na zona de lançamento | Cap. III §1.2, §2 |
| OE3 | Interesse moderado: 53 % interessados, 16 % entusiastas | Estratégia | Previsão com 16 % (referência), 9 % (pessimista), 45 % (otimista) e 3,44 reservas por mês | Cap. III §6.3; Cap. VII |
| OE4 | Raio aceitável de 10 minutos; o ponto de recolha é a forma mais escolhida (44 %) | Produto e distribuição | Raio de 10 min; 3 pontos de recolha por zona; sem entrega | Cap. III §5.3; Cap. VI |
| OE5 | A frescura é o 1.º critério e a maior lacuna; o preço e a origem pesam pouco | Produto e comunicação | Posicionamento "frescura, perto de casa"; não competir em preço | Cap. III §4.3, §5.4 |
| OE6 | Taxa aceite (64 %); desconfiança no pagamento antecipado (54 %); 19,40 € por encomenda | Preço | Taxa de 0,50 € + 5 % na reserva; produto na app ou na recolha; reembolso e avaliações; mínimo de 5 € | Cap. III §5.2, §6.1 |
| OE7 | Segmenta-se por necessidade e atitude, não por idade ou região | Clientes | Alvo: sem acesso a horta, aberto ao pagamento digital | Cap. III §4.2 |
| OE8 | Sazonalidade aceite, mas 60 % compram noutro lado se faltar | Produto e estratégia | Complemento ao supermercado; lançar em julho; mostrar alternativas | Cap. III §1.2, §5.1 |

### 7.2 Do inquérito ao modelo financeiro

| Pressuposto do modelo | Valor | Pergunta | Folha Pressupostos do Excel |
|---|---|---|---|
| Quota de compradores na maturidade | 9,2 % / **15,9 %** / 45,1 % (pessimista / referência / otimista) | P19, P20, P21 | Quota |
| Reservas por comprador e por mês | **3,44** (3,10 no otimista) | P21 | Freq_declarada |
| Valor médio por encomenda | **19,40 €** | P12 | Ticket |
| Taxa por reserva | 1,47 € com IVA (1,20 € sem IVA) | P12 + decisão D16 | — |
| Compradores que pagam o produto na app | 15,9 % | P13 | Pct_paga_app |
| Gasto semanal do agregado em frutas e legumes | 28,43 € | P3 | — (dimensão do mercado, Cap. III §1.2) |

Os valores vêm de `Plano_Financeiro/GrowNear_Plano_Financeiro.js`. O plano é prudente em três pontos:
- **Quota de referência:** usa a dos entusiastas (5 nas duas perguntas), não a dos 53 % interessados.
- **Encomenda média:** usa a da amostra toda (19,40 €), embora os entusiastas prevejam 20,97 €.
- **Conversão da intenção:** no cenário pessimista desconta-se a intenção declarada (× 0,75 na quota e na frequência; PP5).

### 7.3 O que mudou da Entrega 1 para a Entrega 2 por causa do estudo

| Na Entrega 1 | Depois do estudo | Base |
|---|---|---|
| O comprador "reserva e paga na app" (proposta de valor); a taxa de 0,50 € + 5 % cobrava-se em cada compra paga na app (BMC) | A mesma taxa, com IVA incluído (D16, Q4), cobra-se sempre na reserva; o produto paga-se na app ou na recolha, à escolha (05/11) | H6 confirmada (64 % aceitam 1,00 € em 10 €); só 16 % preferem pagar na app; a taxa é aceite qualquer que seja a forma de pagamento (QI8) |
| Fraqueza da SWOT: "Valor por venda baixo (2 a 5 €)" | O plano usa 19,40 € por encomenda, com valor mínimo de 5 € | P12 e P16 (§4.5; PP22) |
| Alertas "avisem-me" como diferenciador | Secundários; prioridade a mostrar alternativas disponíveis | P18: 12 % contra 27 % |
| "Saber de onde vem o que come" na proposta de valor | A frescura passa a argumento principal; a origem é um meio de dar confiança | QI2 e QI3 |
| Hipótese H3: quem já compra a produtores tem mais interesse | O alvo é quem **não** tem acesso a produtos locais | H3 não confirmada; H4 e QI1 (§5) |
| Hipótese H5: metade aceita mais de 10 minutos | Raio de 10 minutos e pontos de recolha | H5 rejeitada |

A lista completa das ligações entre as duas entregas (BMC, proposta de valor, SWOT) é a tarefa da issue #10.

## 8. Limitações

| Limitação | Efeito | Como foi tratada |
|---|---|---|
| Amostra por conveniência | Não é representativa da população portuguesa: concentrada em 45–64 anos (68 %), mulheres (65 %) e trabalhadores por conta de outrem (75 %). Os IC e os testes pressupõem amostragem aleatória | Limitação declarada e resultados lidos como indicativos (decisão de 05/11). O interesse não difere por idade, género, região nem zona, por isso o desequilíbrio do perfil distorce menos |
| Autosseleção | Quem responde a um inquérito sobre produtos locais tende a interessar-se mais: os 53 % estão provavelmente sobrestimados | O cenário de referência usa os entusiastas (16 %), não os interessados |
| Dimensão da amostra | ±9,2 p.p. no total e ≈ ±14 p.p. num segmento de 50 pessoas; para ±5 p.p. seriam precisas 385 respostas | Categorias agrupadas nos segmentos |
| Potência dos testes | Só diferenças de 0,6 pontos ou mais são detetáveis entre segmentos | A ausência de diferenças não se lê como igualdade (§5) |
| Testes múltiplos | Cerca de 25 testes: um ou dois resultados significativos podem ser acaso | Bonferroni nas comparações múltiplas; resultados no limite lidos como indícios |
| Pergunta da taxa ligada ao reembolso (P14) | A P14 apresentava a taxa como a que "garante o reembolso se o produto não corresponder ao anunciado". Mas o reembolso garantido assenta no pagamento do produto na app (Cap. VII), e 52 % preferem pagar na recolha. Para esse grupo, a taxa não traz a garantia que a pergunta descrevia, por isso a aceitação (59 % nesse grupo) pode estar sobrestimada | A aceitação não difere pela forma de pagamento preferida (QI8; p = 0,585), mas isso não corrige o efeito, que está na própria pergunta. Validar no marco 1 a aceitação da taxa por quem paga na recolha |
| Intenção declarada | O interesse e a frequência declarados sobrestimam o uso real | Estimativa conservadora e desconto da intenção no cenário pessimista; validação no marco 1 |
| Recolha concentrada | 91 % das respostas num dia, provavelmente de uma ou duas redes de contactos | — |
| Escalas ordinais e classes | As médias são uma convenção e dependem dos pontos médios das classes abertas | Testes não paramétricos; sensibilidade às classes abertas: nenhuma conclusão muda |
| Amostra nacional, lançamento local | Ninguém foi inquirido especificamente em Águas Santas | O interesse não difere por região nem por zona (§6); validação no marco 1 |
| Só compradores | A oferta (produtores, variedade, adesão ao GrowNear Pro) não foi estudada | Entrevistas a 5–10 produtores em Águas Santas (tarefa T4) |

**Robustez:** sem os 2 que nunca compram fruta e os 9 que não fazem compras (n = 103), as conclusões mantêm-se:
- interesse médio de 3,45;
- taxa aceite por 63 %;
- 35 % aceitam mais de 10 minutos.

## 9. Síntese e recomendações

**Há mercado para a GrowNear, mas é um mercado de complemento ao supermercado:**
- **Interesse:** metade da amostra tem interesse e 16 % são entusiastas.
- **Argumento:** o que mais pesa é a **frescura**, onde o supermercado falha.
- **Barreira principal:** a **confiança** no pagamento antecipado, à frente da taxa.
- **Distância:** a recolha tem de ser a **10 minutos** de casa.
- **Cliente natural:** quem **não tem acesso** a produtos de horta e aceita comprar "o que houver".

Os dados não chegam para escolher um segmento pela idade ou pela região. Chegam para o definir pela necessidade e pela atitude.

| Área | Recomendação |
|---|---|
| Proposta de valor | Liderar com a frescura e o "do vizinho", não com a rastreabilidade nem com o preço |
| Clientes | Pessoas sem acesso a produtos de horta, abertas ao pagamento digital, em zona urbana ou suburbana |
| Produto | Raio de 10 minutos; avaliações e reembolso garantido no produto mínimo viável; alternativas quando falta um produto |
| Distribuição | Pontos de recolha (cafés, mercearias) como canal principal |
| Preço | Manter 0,50 € + 5 % na reserva (1,47 € com IVA na encomenda média; 1,20 € de receita); valor mínimo de 5 €; produto pago na app ou na recolha |
| Comunicação | Frescura e proximidade; depois confiança; depois valores (apoiar o vizinho, evitar o desperdício) |
| Metas | Planear com 16 % (referência), 9 % (pessimista) e 45 % (otimista) da zona |
| Próximos estudos | Entrevistas a produtores antes do lançamento (oferta, variedade, GrowNear Pro); alargar a amostra aos 25–44 anos; medir no marco 1 a conversão real e a encomenda média |

## 10. Figuras e anexos para o PowerPoint-relatório (#11)

**No PowerPoint (18/12):** o capítulo tem 13 diapositivos a seguir ao seu separador (diapositivos 28–40; no PowerPoint é o capítulo III, porque o Sumário Executivo deixou de ser numerado; as figuras mantêm aqui a numeração IV.x). São eles: objetivos e método; hábitos (IV.1); interesse e frequência (IV.2); funil e passagem para o modelo (IV.3, §7.2); barreiras (IV.4); deslocação e recolha (IV.5); critérios (IV.6); pagamento e taxa (IV.7); produtos da época (com a quota de ≈ 3,4 % numa zona madura); hipóteses H1–H6; segmentos (IV.8); conclusões por objetivo (§7.1); limitações e síntese. Os gráficos são nativos do PowerPoint e os números vêm das respostas em bruto. O detalhe estatístico remete para os Anexos A1–A9 e para o ficheiro de resultados (§10.2).

### 10.1 Figuras essenciais

Uma figura por mensagem; as tabelas deste capítulo completam-nas.

| Figura | Tipo | Dados | Secção |
|---|---|---|---|
| IV.1 | Barras horizontais: onde compra (P1) e canais usados (P6) | §4.1 | Hábitos |
| IV.2 | Barras empilhadas 1–5 do interesse (P19) e da probabilidade de compra (P20) | §4.2 | Interesse |
| IV.3 | Funil: amostra → interessados (53 %) → núcleo (45 %) → entusiastas (16 %), com os IC e os 3 cenários do plano | §4.2, §7.2 | Interesse; ligação ao Cap. VII |
| IV.4 | Barras agrupadas: motivo para não usar (P22), interessados (P19 ≥ 4) contra não interessados (P19 ≤ 3) | §4.2 | Barreiras |
| IV.5 | Barras do tempo máximo de deslocação (P9), com uma linha nos 10 minutos | §4.3 | Deslocação |
| IV.6 | Pontos: importância (P8) e satisfação (P7) por atributo, com os IC, a destacar a lacuna da frescura | §4.4 | Critérios |
| IV.7 | Barras divergentes: as 3 afirmações de confiança (P15) e a aceitação da taxa (P14) | §4.5 | Pagamento e taxa |
| IV.8 | % de interessados por segmento, com o IC de cada grupo | §6 | Segmentos |

Tabelas a manter nos slides: a ficha técnica (§2.1), as hipóteses H1–H6 (§5), as conclusões por objetivo (§7.1) e a passagem para o modelo (§7.2).

### 10.2 Anexos

No PowerPoint, o inquérito (A) está nos Anexos A1–A4 e o resumo dos resultados estatísticos (B a F) nos Anexos A5–A9. O tratamento completo (variáveis, frequências de todas as perguntas, IC, testes e segmentos) é o ficheiro de resultados que se entrega com o relatório: `Analise_Inquerito/GrowNear_Resultados_Inquerito.pdf`, gerado por `node GrowNear_Resultados_Inquerito.js`.

| Anexo | Conteúdo | Origem |
|---|---|---|
| A | Inquérito (P1–P29) | `Entrega_1_Ideia_Estudo_Mercado/Estudo_Mercado/GrowNear_Inquerito_Estrutura_e_Perguntas.md` |
| B | Variáveis, tipo e escala de medida | Análise §2 |
| C | Questões de investigação QI1–QI18 e escolha do método | Análise §3 |
| D | Intervalos de confiança completos e precisão do estudo | Análise §11.1 |
| E | Pressupostos verificados e todos os testes (H1–H6 e QI) | Análise §11.2 |
| F | Tabela completa dos segmentos | Análise §12 |
| G | Respostas em bruto (114) | `Entrega_1_Ideia_Estudo_Mercado/Estudo_Mercado/GrowNear_Inquerito_Respostas.xlsx` |
