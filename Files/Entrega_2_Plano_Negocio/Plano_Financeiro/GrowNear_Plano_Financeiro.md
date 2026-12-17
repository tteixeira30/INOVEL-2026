# GrowNear — Plano Financeiro

> Base: slides "The Financial Plan" (`Inovel.Context/INOVEL_P8_Financial_Plan.pptx`; capítulo VI nos slides, VII na numeração do Milestone 02). Calendário da UC: plano financeiro nas semanas 10 e 11; submissão até às 23h59 de 19/12 (PowerPoint-relatório, este Excel e os resultados do inquérito) e apresentação de 7 minutos na 1.ª semana de janeiro (mensagem da professora de 17/12).
> **Modelo:** `GrowNear_Plano_Financeiro.xlsx`, com fórmulas vivas. Folhas: Leia_me, Perguntas_Professor, Resumo, Pressupostos, Mensal (120 meses) e Anual (anos 1–10; VI.1 a VI.6, fluxos de caixa por atividade, rácios financeiros e verificação da taxa pelo WACC). Mudar um pressuposto recalcula tudo. `GrowNear_Plano_Financeiro.js` calcula só os valores que vêm do inquérito. O Excel entrega-se em anexo ao PowerPoint que faz de relatório (PP7, PP10, PP11).
> Parte do Plano de Marketing (`GrowNear_Plano_Marketing.md`, previsão e orçamento), do Plano de Produção (`GrowNear_Plano_Producao.md`) e do Plano Organizacional (`GrowNear_Plano_Organizacional.md`, incluindo as propostas de 18/11 na §13).
> **Estado (17/12):** 4.ª versão, com os números do Excel de 17/12. A 1.ª versão (Bruno, 18/11) fixou a estrutura VI.1–VI.6 e o compêndio Q1–Q23; a 2.ª (18/11) completou os mapas com as decisões de 18/11; a 3.ª (20/11) aplicou as respostas do professor de 19/11 (PP1–PP9, §11). Esta versão aplica as respostas da professora de 26/11 (PP10–PP32, §11.1) e as decisões do grupo de 16/12 e 17/12 (§1.1): inflação de 2 % ao ano, Operações pelo rácio 750 / 30, +2 zonas por ano nos anos 6–10, 2.ª tranche de 650 k€ no mês 12 e a nova regra da fase 3. Os fluxos de caixa por atividade (§7), a verificação da taxa pelo WACC (§8.1), os rácios (§8.2) e a comparação com a FAP (§8.3) são de 26/11, com os valores atualizados. Horizonte de 10 anos. Os números são do **cenário de referência**, em euros correntes (com inflação), salvo indicação. Valores sem origem no repositório estão marcados como **pressuposto** no Excel, cada um com a fonte; os que ainda não foram calculados estão marcados como **por calcular**.

## 0. Resposta às três perguntas do capítulo (slide 2)

| Pergunta | Resposta (cenário de referência, 10 anos) |
|---|---|
| **O projeto é viável?** | **Sim, sob condições.** O resultado líquido é negativo nos anos 1–6 (−117 k€ no ano 1, −156 k€ no ano 2, −18 k€ no ano 6), passa a positivo no **ano 7 (+9 k€)** e cresce todos os anos até **+76 k€ no ano 10**. Cumpre o critério da professora (*breakeven* antes do ano 10; PP32). Acumulado a 10 anos: **−444 k€**. As reservas previstas cobrem 80 % do ponto crítico no ano 5, 101 % no ano 7 e 116 % no ano 10. A partir do ano 3 são limitadas pela oferta de produtores, por isso o volume cresce sobretudo com zonas novas |
| **De quanto financiamento precisa?** | **≈ 580 k€** até ao mês 120 (défice acumulado máximo no mês 74, incluindo a caixa mínima de segurança de 15 k€); ≈ 398 k€ até ao mês 36. O plano prevê **805 k€ em duas tranches**: 155 k€ no arranque (5 k€ de capital social + **150 k€ de empréstimo da Linha Impulsar Portugal**) e **650 k€ no mês 12**, de um investidor, só se o marco 2 for cumprido (§6). A diferença paga o serviço do empréstimo e mantém o capital próprio positivo e a autonomia financeira acima de 15 % no fim de todos os anos. A isto somam-se ≈ 94 k€ de apoios a fundo perdido (Empreende XXI e +Emprego), que entram na DR como subsídios à exploração. No fim do ano 10 falta pagar 1 563 € do empréstimo (a última prestação) |
| **Que retorno gera?** | **Negativo no horizonte.** À taxa de 9 %: VAL a 3 anos de −322 k€, a 5 anos de −418 k€ e a 10 anos de **−332 k€** (sem valor residual); TIR a 10 anos de −14,7 %; sem *payback* em 10 anos. Nem o otimista tem VAL positivo em 10 anos (−107 k€; TIR de 2,3 %; *payback* em ≈ 9,5 anos; §9). Se a empresa continuar depois do ano 10 com o fluxo desse ano, o VAL passa a **+56 k€** (valor residual; Q7) |

**Leitura crítica.**
- **Os 5 fundadores têm salário desde o mês 1** (PP4). São ≈ 123 k€ de pessoal no ano 1, quando a app só vende nos últimos 6 meses. É a causa principal das perdas dos primeiros anos.
- **O problema é estrutural:** cada reserva deixa 0,61 € (ano 1) a 0,81 € (ano 10) de margem de contribuição (§4). O ponto crítico sobe de ≈ 20 mil para ≈ 48 mil reservas por mês, porque a equipa cresce com as zonas. O resultado só fica positivo com 20 zonas abertas.
- **O *breakeven* passou do ano 6 para o ano 7** face ao modelo de 20/11. O reforço de Operações (PP19) custa mais pessoas: 4 no ano 5 e 8 no ano 10, em vez de 2. Mas o resultado já não cai depois do *breakeven*: as zonas novas (PP20) mantêm o crescimento.
- **As contratações da fase 3 não entram em 10 anos** no cenário de referência: a margem cobre os custos fixos desde o mês 89, mas não o custo completo dos 3 perfis (Q28). Se entrassem, o resultado dos anos 7–10 baixava.
- **O pressuposto que decide é a oferta de produtores** (Q17). Com 1,7 % dos agregados em vez de 2 %, o *breakeven* passa para o ano 9; com 1,5 %, não chega em 10 anos.
- **No pessimista o plano não é viável:** acumulado a 10 anos de ≈ −1 477 k€ e faltam ≈ 805 k€ de financiamento.
- **Os apoios presumem-se conseguidos** (PP8). O Empreende XXI (40 k€) está fechado desde 23/06/2023: o plano presume a reabertura em 2027 (Q27; a professora mandou manter, PP15).

## 1. Decisões e pressupostos

### 1.1 Decisões de 20/11, 16/12 e 17/12

**Decisões do grupo de 16/12 e 17/12**, no Excel desde 17/12 (contexto e opções em `GrowNear_Decisoes_Semana_14.md`):

| Tema | Decisão | Resposta | Onde |
|---|---|---|---|
| Inflação | 2 % ao ano em preços, salários, FSE e na parte fixa da taxa (0,50 € → ≈ 0,60 € no ano 10) | PP17 | §3, §4; Q30 |
| Operações | 1 pessoa por cada 750 produtores captados ou 30 contactos humanos por dia útil, o que der mais pessoas; o responsável conta e a equipa não desce | PP19 | §3; Q28 |
| Expansão | +2 zonas por ano nos anos 6–10 (16 → 26) | PP20 | §1.3; Q29 |
| 2.ª tranche | 650 k€ no mês 12 (eram 455 k€ no mês 15), com o marco 2 no mês 12; investidor com menos de 49 %; entra como prestações suplementares ou prémio de emissão | PP13, PP14 | §5, §6; Q6, Q25 |
| Fase 3 (17/12) | Só entra se a margem cobrir os custos fixos mais o custo completo dos 3 perfis e se houver zonas novas nos 12 meses seguintes | PP19 | §3; Q28 |
| Agregados por zona | 10 517 (INE, Censos 2021), em vez de 10 653 | — | §1.3 |

**Decisões de 20/11 (respostas do professor de 19/11).** O que mudou depois está indicado na própria linha.

As perguntas, as respostas e as decisões estão na folha **Perguntas_Professor** do Excel e na §11.

| PP | Resposta do professor (19/11) | Decisão aplicada ao modelo (20/11) | Onde |
|---|---|---|---|
| PP1 | Aproximar receitas e gastos | Zonas **1 / 4 / 8 / 12 / 16** nos anos 1–5 (eram 1/3/5/7/9). GrowNear Pro com **10 %** de adesão **desde o mês 13** (era 5 % desde o mês 25). A taxa (D16) e o custo de aquisição (6 €) mantêm-se | §1.3, §3 |
| PP2 | Horizonte entre 5 e 10 anos | Modelo a **10 anos** (120 meses). Os anos 6–10 não tinham zonas novas; desde 16/12 têm +2 por ano (PP20). VAL a 3, 5 e 10 anos; valor residual opcional (`Incluir_VR` = 0 por defeito). Substitui a D15 (horizonte de 3 anos), que continua a ser mostrada | §8 |
| PP3 | Taxa de atualização ≈ 9 % | **9 %** (era 12 %) | §8 |
| PP4 | Pôr salário aos fundadores (sem outra fonte de rendimento) | Os **5 fundadores com salário desde o mês 1**, com os salários do Plano Organizacional §5.4 (CEO 1 700, CTO 1 600, marketing 1 300, operações 1 200, finanças 1 250 € brutos). Substitui as propostas P1 e P2 de 18/11 (Plano Organizacional §13). As propostas P3 (contratações da D10 pela margem, regra 3), P4 (assistente pelo volume, regra 4) e P5 (financiamento por tranches com marcos) mantêm-se | §3 |
| PP5 | Testar sem o desconto de 0,75 | Conversão da intenção e desconto da frequência: **1** na referência e no otimista; **0,75** no pessimista | §1.3, §9 |
| PP6 | A app é ativo intangível | Custo do CTO nos meses 1–4 (MVP) **capitalizado como ativo intangível** (trabalhos para a própria entidade, ≈ 9 315 €), amortizado em 36 meses desde o lançamento (mês 7) | §2 |
| PP7 | Pode entregar-se o Excel | Entrega-se o Excel, em anexo ao PowerPoint-relatório (PP11, 26/11) | — |
| PP8 | Procurar apoios e presumir que se conseguem | **Empreende XXI** (40 285 € a fundo perdido), **+Emprego** (8 702 € por contratado ≤ 35 anos, não sócio) e **empréstimo da Linha Impulsar Portugal** (150 000 € no mês 1; 24 meses de carência + 96 de reembolso; TAN 6,1 %). 2.ª tranche: 455 000 € no mês 15 (610 000 € no total); desde 16/12, **650 000 € no mês 12** (805 000 € no total) | §6 |
| PP9 | Entregar tudo (P1 + P2) e mostrar a ligação | Relatório final com a P1 e a P2 e a ligação entre as duas (inquérito → previsão e preço), em forma de PowerPoint (PP10, 26/11); apresentação de 10 min: relembrar a P1, centrar na P2 | — |

Correção ao modelo (20/11): os compradores novos a adquirir (custo de aquisição) passam a ser só os que a oferta consegue servir no pico. Antes, o modelo pagava a aquisição de compradores que não havia produtores para servir.

**Respostas da professora de 26/11 que mudam este plano** (quadro completo na §11.1):

| PP | Resposta | Neste plano | Estado |
|---|---|---|---|
| PP10, PP11, PP30 | Entrega-se um PowerPoint que faz de relatório, com o Excel em anexo; a FAP não se entrega | Cabeçalho; §8.3; Q14 | Aplicado |
| PP13 | Capital próprio negativo: basta assinalar e explicar a solução | §5 (medida do art. 35.º); Q6 | Aplicado: com 650 k€ no mês 12 o capital próprio é positivo no fim de todos os anos |
| PP15 | Manter o Empreende XXI | §6; Q27 | Mantém-se |
| PP17 | Incluir inflação (a TSU já está) | Pressupostos, DR, tesouraria; Q30 | Aplicado a 17/12 |
| PP19 | Operações mais realista | Gastos com pessoal; Q28 | Aplicado a 17/12 |
| PP20, PP27 | Crescer também nos anos 6–10; definir a estratégia de expansão | Zonas e previsão; Q29 | Aplicado a 17/12 |
| PP22 | Manter os 19,40 € por encomenda; não mexer na SWOT, justificar | Apresentação do Negócio §3; §9; Q26 | Aplicado no texto |
| PP23 | Custo de aquisição de 6 € aceite como pressuposto, com sensibilidade | §1.3, §9 | Já está |
| PP32 | *Breakeven* antes do ano 10; não é preciso pagar a dívida toda | §0 | Cumpre: ano 7 |

### 1.2 Decisões de 18/11 (reunião de trabalho; as marcadas "proposta" vão aos sócios)

| Tema | Decisão | Onde |
|---|---|---|
| Lançamento | App aos compradores no **mês 7** (julho do ano 1). Meses 1–4: MVP da app; meses 5–6: captação de produtores e pontos de recolha | Plano de Produção §9 |
| Salários | A proposta de 18/11 era só o CTO e o responsável de Operações com salário, desde o lançamento, e os outros 3 fundadores pela margem (fase 2). **A 20/11 passou a: os 5 fundadores desde o mês 1 (PP4).** As contratações da D10 continuam a entrar pela margem (regra 3) e os assistentes de apoio pelo volume (Q18; desde 16/12, pelo rácio da Q28) | Plano Organizacional §13 |
| Financiamento | Por fases, com marcos de validação. A proposta de 18/11 era 80 k€ no arranque (empréstimo de 75 k€) + 310 k€ no mês 15; a 20/11 passou a 155 k€ + 455 k€ (PP8); **a 16/12 passou a 155 k€ + 650 k€, com a 2.ª tranche no mês 12** | §6 |
| Previsão de vendas | Três cenários, com sazonalidade e teto pela oferta de produtores. O desconto da intenção declarada (0,75 na quota e 0,75 na frequência) era aplicado aos três cenários; **a 20/11 ficou só no pessimista** (PP5) | Plano de Marketing §6.3 |
| Zona de lançamento | **Proposta:** Águas Santas (Maia), 10 517 agregados (INE, Censos 2021) | Plano de Marketing, M1 |
| IVA (Q4) | Os 0,50 € + 5 % **incluem IVA**: o comprador paga o valor testado; a GrowNear recebe 1,20 € por reserva | — |
| Pagamento do produto na app | Mantém-se, apesar do custo (Stripe Connect), por ser a alavanca da confiança | §4 |
| Q8, Q10, Q11, Q15, Q16, Q19 | Aceites as recomendações do Bruno (ver §10). A Q8 foi alterada a 20/11 (PP6) | §10 |
| Horizonte (Q7) | Era "em aberto: perguntar ao professor"; **a 20/11 passou a 10 anos (PP2)** | §8 |

### 1.3 Pressupostos-chave

Todos os pressupostos, com fonte, estão na folha **Pressupostos** do Excel. Os que mais pesam:

| Pressuposto | Valor | Origem | Estado |
|---|---|---|---|
| Receita | Taxa de serviço + GrowNear Pro **desde o mês 13, com 10 % dos produtores ativos a 5 €/mês** (era 5 % desde o mês 25) | D16; BMC; PP1 | Taxa decidida; Pro decidido a 20/11 (valor sem base: validar com produtores) |
| Taxa por reserva | 1,47 € com IVA → **1,20 € sem IVA** (encomenda média de 19,40 €), a preços do ano 1. Com a inflação: 1,59 € no ano 5 e 1,76 € no ano 10, com IVA | D16; Análise §11.1; Q4 | Decidido |
| Inflação | **2 % ao ano** em preços dos produtos, parte fixa da taxa, GrowNear Pro, salários e FSE. Não sobem os apoios do IEFP nem o preço do equipamento | PP17; Q30 | Decidido a 16/12 |
| CMVMC | 0 € | Plano de Produção §0 | Decorre do modelo |
| Quota de compradores na maturidade | 9,2 % / **15,9 %** / 45,1 % (pessimista / referência / otimista) × conversão da intenção de **0,75 / 1 / 1** | Análise §11.1; PP5; Jamieson e Bass (1989) | Quota: pressuposto; conversão: decidido a 20/11 |
| Reservas por comprador e por mês | 3,44 / **3,44** / 3,10 declaradas × desconto de **0,75 / 1 / 1** | P21; PP5 | Pressuposto; desconto decidido a 20/11 |
| Sazonalidade | Pico de junho a setembro; 0,4 do pico no inverno; média de 0,725 | — | Pressuposto |
| Oferta | 1,5 % / **2 %** / 3 % dos agregados como produtores; 15 reservas por produtor no pico | Q17 | Pressuposto (validar com entrevistas). Limita as reservas a partir do ano 3 |
| Zonas | **1 / 4 / 8 / 12 / 16** nos anos 1–5 e **18 / 20 / 22 / 24 / 26** nos anos 6–10 (zonas novas abrem em abril); 10 517 agregados por zona | PP1, PP20 | Decidido a 20/11 e a 16/12 |
| Comissões de pagamento | Stripe: 1,5 % + 0,25 € por cobrança. Stripe Connect: 2 € por produtor com transferências no mês + 0,25 % + 0,10 € por transferência | Stripe, preços para Portugal (confirmar) | Fonte pública |
| Custo de aquisição | 6 € por comprador novo (só os que a oferta consegue servir); 1 500 € por zona lançada | Plano de Marketing §6.4; correção de 20/11 | Pressuposto |
| Salários | **5 fundadores desde o mês 1** (7 050 €/mês brutos no total). Bruto do Plano Organizacional §5.4 × 14 + TSU 23,75 %; benefícios de 120 €/pessoa/mês e formação de 500 €/pessoa/ano a partir do ano 2. Assistentes pelo rácio de Operações (regra 4: 750 produtores ou 30 contactos por dia útil); contratações da D10 pela margem (regra 3: custo completo de ≈ 73 k€ por ano a preços do ano 1) | Plano Organizacional §5.3, §5.4, §9; PP4, PP19 | Decidido a 20/11, 16/12 e 17/12 (valores dos benefícios: pressuposto) |
| Ativo intangível (app) | Custo do CTO nos meses 1–4 (≈ 9 315 €), amortizado em 36 meses desde o mês 7 | PP6; SNC, NCRF 6 | Decidido a 20/11 |
| Apoios | Empreende XXI: 15 × IAS × 5 promotores = 40 285 € (65 % no mês 3, 35 % no mês 13). +Emprego: 8 702 € por colaborador contratado ≤ 35 anos, não sócio (40 / 40 / 20 % em 24 meses); contrato sem termo com desempregado inscrito no IEFP; base de 12 × IAS = 6 445,56 € (IAS de 2026: 537,13 €) com a **majoração máxima de 35 %** | IEFP ([+Emprego, aviso de 14/07/2026](https://www.iefp.pt/documents/10181/12835341/Medida+Mais+Emprego_Aviso+de+abertura_14.07.2026.pdf/7b5eb098-66c1-41bd-9a2e-79be84797a32); [apoios à contratação](https://www.iefp.pt/pt/apoios-a-contratacao); [Empreende XXI](https://www.iefp.pt/en_GB/estruturas-de-servicos-apoio)); PP8 | Decidido a 20/11; **Empreende XXI fechado desde 23/06/2023, presume-se a reabertura em 2027** |
| Empréstimo | **150 000 €** no mês 1, Linha Impulsar Portugal, sublinha Novos Negócios (BPF + garantia mútua até 80 %; até 1 M€ e 120 meses, carência até 24 meses), TAN 6,1 %, 24 meses de carência + 96 de reembolso | Exemplo representativo do [ABANCA](https://www.abanca.pt/pt/empresas/protocolos/linha-fomento-impulsar-portugal/) (Euribor 12m + 3,13 %); também no [Santander](https://www.santander.pt/empresas/financiamento/linhas-especiais-credito/linha-impulsar-portugal) e na [CGD](https://www.cgd.pt/Empresas/Investimento-Capitalizacao/Pages/Linha-Caixa-BPF-Impulsar-Portugal.aspx); PP8 | Decidido a 20/11 (confirmar com o banco) |
| 2.ª tranche | **650 000 €** no mês 12, de um investidor (menos de 49 % do capital), se o marco 2 for cumprido; entra como prestações suplementares ou prémio de emissão | PP8, PP14; Q6, Q25 | Decidido a 16/12 (eram 455 000 € no mês 15) |
| IRC | 15 % nos primeiros 50 000 € (PME), 17 % no resto; derrama de 1,5 %; reporte de prejuízos até 65 % do lucro | [CIRC, art. 87.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/CIRC_2R/Pages/irc87.aspx) (Lei 64/2025: 18 % em 2027, 17 % desde 2028) e [art. 52.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/CIRC_2R/Pages/irc52.aspx); derrama da Maia: [Ofício-circulado 20293/2026](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio-circulado-20293-2026.pdf) | Confirmado a 16/12 |
| Taxa de atualização | **9 %** (era 12 %) | Professor (19/11), PP3 | Decidido a 20/11 |

## 2. VI.1 Plano de investimento

O slide 4 pede um inventário exaustivo. A decisão de 18/11 sobre a Q8 era tratar o desenvolvimento da app como gasto; **a 20/11 passou a ativo intangível** (PP6): o custo do CTO nos meses 1–4 (salário, subsídios, TSU e seguro de acidentes de trabalho) capitaliza-se como trabalhos para a própria entidade. Os fundadores usam os seus computadores.

| Ativo | Valor | Quando | Vida útil |
|---|---|---|---|
| Ativo intangível: desenvolvimento da app (MVP) | 9 315 € | Meses 1–4 | 3 anos, a partir do lançamento (mês 7) |
| Equipamento de teste (1 telemóvel iOS + 1 Android) | 800 € | Mês 1 | 3 anos |
| Computador por colaborador contratado | 900 € cada | Na entrada de cada assistente: meses 28, 40, 51, 61, 77, 99 e 119 (6 300 € no total) | 3 anos |
| **Total nos 10 anos** | **16 415 €** (10 115 € no ano 1) | | |

Os gastos de arranque também se inventariam, mas vão à DR como FSE: constituição (360 €), registo da marca (200 €), jurídico (1 500 €), contas nas lojas de apps (115 €) e material dos pontos de recolha (450 €). Somam ≈ 2 600 €.

## 3. VI.2 Demonstração de resultados previsional

Modelo do slide 6 do P8 (cenário de referência; valores em €):

| | Ano 1 (2027) | Ano 2 | Ano 3 | Ano 4 | Ano 5 | Ano 6 | Ano 7 | Ano 8 | Ano 9 | Ano 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| (+) Vendas e serviços prestados | 3 178 | 48 938 | 166 315 | 304 629 | 448 878 | 576 054 | 664 723 | 751 324 | 841 123 | 934 214 |
| (+) Trabalhos para a própria entidade (app) | 9 315 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| (−) CMVMC | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| (−) FSE | 22 432 | 70 894 | 150 701 | 230 544 | 311 074 | 364 625 | 406 826 | 454 882 | 505 588 | 557 231 |
| (−) Gastos com pessoal | 123 128 | 135 485 | 153 336 | 176 996 | 203 291 | 232 352 | 251 568 | 264 029 | 288 256 | 301 752 |
| (+) Subsídios à exploração | 26 185 | 14 100 | 3 481 | 6 961 | 8 702 | 8 702 | 8 702 | 5 221 | 5 221 | 6 961 |
| **(=) EBITDA** | **−106 882** | **−143 341** | **−134 242** | **−95 950** | **−56 785** | **−12 221** | **15 030** | **37 634** | **52 500** | **82 192** |
| (−) Amortizações | 1 819 | 3 372 | 3 597 | 2 077 | 850 | 975 | 875 | 650 | 550 | 450 |
| (−) Juros | 8 388 | 9 150 | 8 713 | 7 577 | 6 434 | 5 290 | 4 146 | 3 002 | 1 859 | 715 |
| (−) IRC | 0 | 0 | 0 | 0 | 0 | 0 | 676 | 2 294 | 3 381 | 5 469 |
| **(=) Resultado líquido** | **−117 088** | **−155 863** | **−146 551** | **−105 605** | **−64 068** | **−18 486** | **9 333** | **31 688** | **46 710** | **75 558** |
| Acumulado | −117 088 | −272 951 | −419 502 | −525 107 | −589 176 | −607 662 | −598 328 | −566 641 | −519 930 | **−444 372** |

Vendas: taxas de serviço (3 178 € → 438 414 € no ano 5 → 912 435 € no ano 10) + GrowNear Pro (1 351 € no ano 2 → 10 465 € no ano 5 → 21 779 € no ano 10). Há IRC desde o ano 7 apesar do acumulado negativo, porque o reporte de prejuízos só deduz até 65 % do lucro.

**FSE por natureza** (ano 1 → ano 5 → ano 10):
- **Variáveis por reserva:**
  - comissões Stripe: 891 € → 122 917 € → 255 817 €;
  - Stripe Connect: 522 € → 55 246 € → 114 979 €;
  - reembolsos: 41 € → 5 658 € → 11 775 €;
  - nuvem: 28 € → 3 861 € → 8 036 €.
- **Crescimento:**
  - aquisição de compradores: 2 157 € → 50 632 € → 70 568 €;
  - captação de produtores: 467 € → 13 661 € → 7 541 €;
  - lançamento de zonas: 1 500 € → 6 495 € → 3 585 €.
- **Fixos:**
  - deslocações: 1 200 € → 30 525 € → 55 572 €;
  - *coworking* (100 €/pessoa/mês, a preços do ano 1): 6 000 € → 10 175 € → 16 014 €;
  - contabilista: 2 400 € → 2 598 € → 2 868 €;
  - nuvem: 1 800 € → 2 598 € → 2 868 €;
  - software: 1 200 € → 2 035 € → 3 203 €;
  - seguros, HSST, lojas e arranque.

**Gastos com pessoal:**
- **Desde o mês 1:** os 5 fundadores (7 050 €/mês brutos no ano 1; sobem 2 % ao ano). No ano 1, o custo do CTO nos meses 1–4 (≈ 9 315 €) está nos gastos com pessoal e volta como trabalhos para a própria entidade (§2).
- **A partir do mês 28:** entram os assistentes de apoio e comunidade, pelo rácio da regra 4. Entradas nos meses 28, 40, 51, 61, 77, 99 e 119: a equipa de Operações passa de 1 pessoa (anos 1–2) para 4 no ano 5 e 8 no ano 10, contando o responsável. O que obriga a contratar é o número de produtores, mais do que o de contactos.
- **As contratações da D10 (fase 3) não entram em 10 anos.** A margem dos últimos 12 meses cobre os custos fixos desde o mês 89 (fase 2), mas a regra 3 pede também o custo completo dos 3 perfis. No mês 120 faltam ≈ 32 k€ por ano de margem. No otimista entram no mês 81.
- A equipa passa de 5 pessoas (anos 1–2) para 8 no ano 5 e 12 no ano 10, e os gastos com pessoal de ≈ 123 k€ para ≈ 302 k€.
- O CEO não tem parte variável (retirada a 16/12; Plano Organizacional §5.4).

**Subsídios à exploração:** Empreende XXI de 26 185 € (mês 3) e 14 100 € (mês 13); +Emprego de 8 702 € por cada assistente, em três pagamentos (1, 12 e 24 meses depois da entrada). ≈ 94 k€ em 10 anos (≈ 40 k€ + ≈ 54 k€).

## 4. Margem por reserva e ponto crítico

| € por reserva (encomenda de 19,40 € no ano 1; 21,00 € no ano 5; 23,18 € no ano 10) | Ano 1 | Ano 5 | Ano 10 |
|---|---|---|---|
| Taxa paga pelo comprador | 1,47 | 1,59 | 1,76 |
| Receita sem IVA, com 5 % de cancelamentos com devolução | 1,14 | 1,23 | 1,36 |
| Comissões Stripe (taxa + produto, quando pago na app) | −0,32 | −0,34 | −0,38 |
| Stripe Connect | −0,19 | −0,15 | −0,17 |
| Reembolsos e nuvem | −0,02 | −0,03 | −0,03 |
| GrowNear Pro (por reserva) | 0,00 | +0,03 | +0,03 |
| **Margem de contribuição** | **0,61** | **0,73** | **0,81** |

O Stripe Connect pesa mais no arranque, porque cada produtor faz poucas reservas por mês. Na 2.ª versão estimou-se que **pagar o produto na app custa à GrowNear ≈ 1,3 € a 1,5 € por reserva paga na app** (Connect + 1,5 % sobre o produto), mais do que a taxa rende; no modelo atual, deixar de oferecer o pagamento na app melhora o acumulado a 10 anos em ≈ 515 k€ (§9). Mantém-se por decisão de 18/11: é a base do reembolso garantido, que responde à barreira principal (a confiança).

| | Ano 1 | Ano 2 | Ano 3 | Ano 4 | Ano 5 | Ano 6 | Ano 7 | Ano 8 | Ano 9 | Ano 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Ponto crítico (reservas por mês) | 20 065 | 23 238 | 28 214 | 32 767 | 37 278 | 39 846 | 41 717 | 43 482 | 46 550 | 48 329 |
| Reservas por mês previstas (com a app lançada) | 467 | 3 424 | 11 456 | 20 578 | 29 728 | 37 403 | 42 313 | 46 888 | 51 463 | 56 038 |
| Previsto ÷ ponto crítico | 1 % | 15 % | 41 % | 63 % | 80 % | 94 % | 101 % | 108 % | 111 % | 116 % |

O ponto crítico sobe todos os anos, porque a equipa de Operações e as deslocações crescem com as zonas, mas as reservas crescem mais depressa. O cruzamento dá-se no ano 7, com 20 zonas. No ano 1 a comparação junta 12 meses de custos e 6 de vendas.

## 5. VI.3 Balanço previsional (fim do ano)

| | Ano 1 | Ano 2 | Ano 3 | Ano 4 | Ano 5 | Ano 10 |
|---|---|---|---|---|---|---|
| Ativo fixo tangível | 533 € | 267 € | 675 € | 1 050 € | 1 100 € | 1 200 € |
| Ativo intangível (app) | 7 762 € | 4 657 € | 1 552 € | 0 € | 0 € | 0 € |
| Estado: IVA a recuperar | 2 684 € | 0 € | 0 € | 0 € | 0 € | 0 € |
| Caixa e depósitos | 680 280 € | 533 666 € | 379 052 € | 262 990 € | 187 518 € | 268 096 € |
| **Total do ativo** | **691 260 €** | **538 590 €** | **381 279 €** | **264 040 €** | **188 618 €** | **269 296 €** |
| Capital social | 5 000 € | 5 000 € | 5 000 € | 5 000 € | 5 000 € | 5 000 € |
| 2.ª tranche (prestações suplementares ou prémio de emissão) | 650 000 € | 650 000 € | 650 000 € | 650 000 € | 650 000 € | 650 000 € |
| Resultados transitados + resultado do ano | −117 088 € | −272 951 € | −419 502 € | −525 107 € | −589 176 € | −444 372 € |
| **Total do capital próprio** | **537 912 €** | **382 049 €** | **235 498 €** | **129 893 €** | **65 824 €** | **210 628 €** |
| Financiamentos obtidos | 150 000 € | 150 000 € | 132 813 € | 114 063 € | 95 313 € | 1 563 € |
| Estado (IVA, TSU e IRC a pagar) | 3 349 € | 6 541 € | 12 969 € | 20 085 € | 27 481 € | 57 106 € |
| **Total do passivo** | **153 349 €** | **156 541 €** | **145 781 €** | **134 148 €** | **122 793 €** | **58 669 €** |

O balanço fecha nos 10 anos (verificação no Excel).

**Atenção (art. 35.º do CSC).** Com a 2.ª tranche no mês 12, o capital próprio é positivo no fim dos 10 anos (mínimo: 47 k€ no ano 6). Mas, **nos meses 1–11, fica abaixo de metade do capital social**: com 5 000 € de capital, a Lda. perde essa metade logo no primeiro mês (art. 35.º do Código das Sociedades Comerciais; Q6) e chega a −99 k€ no mês 11.

**Solução (PP13, 26/11: basta assinalar e explicar).** Pelo art. 35.º do CSC, quando metade do capital social estiver perdida, a gerência convoca a assembleia geral, que delibera uma de três medidas: dissolver a sociedade, reduzir o capital ou reforçar os capitais próprios. A GrowNear escolhe o **reforço**:
- **2.ª tranche maior e mais cedo** (decisão de 16/12): 650 k€ no mês 12, em vez de 455 k€ no mês 15. A autonomia financeira nunca fica abaixo de 30 % no fim do ano, o dobro dos 15 % da Linha Impulsar. Só resulta se a tranche entrar como **prestações suplementares ou prémio de emissão**: como capital social, metade do capital passaria a ≈ 328 k€ e a sociedade voltava à situação do art. 35.º a partir do ano 3;
- **prestações suplementares dos sócios** (art. 210.º do CSC), como recurso, previstas no contrato de sociedade. Contam como capital próprio, ao contrário dos suprimentos (empréstimos dos sócios), que são passivo.

Nos meses 1–11, antes da 2.ª tranche, o banco da Linha Impulsar deve pedir avales dos sócios ou mais capital social (§6).

**Valores dos produtos pagos na app:** são dos produtores. Passam pela Stripe e não são ativo nem receita da GrowNear (tratamento de agente; decisão sobre a Q11: transferência depois da recolha confirmada).

## 6. VI.4 Plano de financiamento (por fases)

| Fonte | Valor | Quando | Condição |
|---|---|---|---|
| Capital social | 5 000 € (1 000 € por sócio) | Mês 1 | — |
| Empréstimo da Linha Impulsar Portugal (1.ª tranche) | 150 000 € | Mês 1 (pedido antes da constituição) | TAN 6,1 % (exemplo do ABANCA; confirmar com o banco); 24 meses de carência + 96 de reembolso; garantia mútua até 80 %; exige ≥ 15 % de capitais próprios; provavelmente com aval dos sócios |
| 2.ª tranche (capital próprio: investidor com menos de 49 %) | 650 000 € | Mês 12 (dezembro do ano 1) | Só se o marco 2 for cumprido; prestações suplementares ou prémio de emissão (§5) |
| **Total** | **805 000 €** | | |
| Apoios a fundo perdido (na DR, não no financiamento) | Empreende XXI 40 285 € (meses 3 e 13); +Emprego 8 702 € por contratado | Ver §3 | Empreende XXI: presume-se a reabertura em 2027; manter os postos ≥ 2 anos. +Emprego: contratado ≤ 35 anos, desempregado inscrito no IEFP, sem termo, não sócio |

A proposta de 18/11 era 390 k€ (75 k€ de empréstimo + 310 k€ no mês 15 + 5 k€ de capital); a 20/11 passou a 610 k€, com os 5 fundadores pagos desde o mês 1; a 16/12 passou a 805 k€. O empréstimo foi dimensionado para manter a caixa mínima até ao marco 2. A 2.ª tranche foi dimensionada pelo capital próprio: com menos de ≈ 605 k€, ficava abaixo de metade do capital social no ano 6.

**Serviço do empréstimo:** juros de 762,50 €/mês desde o mês 2; capital de 1 562,50 €/mês a partir do mês 26. Juros em 10 anos: ≈ 55 k€. A última prestação cai no mês 121, fora do horizonte (1 563 € em dívida no fim do ano 10).

**Marcos de validação** (folha Resumo; mínimo = 70 % do previsto):

| Marco | Mês | Indicador | Previsto | Mínimo | Se falhar |
|---|---|---|---|---|---|
| 1 | 9 (setembro do ano 1) | Reservas no mês, zona 1 | 575 | 403 | Rever produto e captação antes do inverno |
| 2 | 12 (dezembro do ano 1) | Compradores ativos na zona 1 | 334 | 234 | Não há 2.ª tranche nem zonas novas: rever o modelo ou parar |
| 2 | 12 | Produtores captados na zona 1 | 93 | 65 | Idem |
| 3 | 27 (março do ano 3) | Reservas no mês | 6 558 | 4 590 | Adiar as zonas do ano 3 |

Se o marco 2 falhar, a perda máxima fica limitada à 1.ª tranche (155 k€, dos quais 150 k€ de empréstimo a reembolsar) e ao trabalho dos fundadores. A isto soma-se a devolução do Empreende XXI, no todo ou em parte (até 26 185 €: no mês 12 só foi pago o adiantamento de 65 %), porque a empresa deixaria de manter a atividade e os postos durante 2 anos (Q27).

## 7. VI.5 Orçamento de tesouraria

Mensal, na folha **Mensal** (secção "Orçamento de tesouraria"). Pontos principais:

| Fluxo | Momento no modelo |
|---|---|
| Taxas | Recebidas no mês da reserva, com IVA |
| Salários | Pagos no mês, desde o mês 1; os subsídios em junho e dezembro (meses com o dobro do pagamento) |
| TSU | Paga no mês seguinte |
| IVA | Regime trimestral: pago em fevereiro, maio, agosto e novembro. Crédito no ano 1; pagamentos a partir do ano 2 (1 446 €; 27 361 € no ano 3; 90 442 € no ano 5; ≈ 204 k€ no ano 10) |
| IRC | Maio do ano seguinte (primeiro pagamento no ano 8, sobre o lucro do ano 7) |
| Apoios | Empreende XXI nos meses 3 e 13; +Emprego no mês seguinte à contratação, 12 e 24 meses depois |
| Empréstimo | Juros mensais desde o mês 2; capital a partir do mês 26 (1 562,50 €/mês) |

**Caixa:**

| Mês | 1 | 6 | 11 | 12 | 24 | 36 | 48 | 60 | 74 | 86 | 120 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Caixa (fim do mês) | 145 284 € | 108 486 € | **48 432 €** | 680 280 € | 533 666 € | 379 052 € | 262 990 € | 187 518 € | 117 212 € | 107 490 € | 268 096 € |

O ponto mais apertado é o **mês 11**, antes da 2.ª tranche (48 432 €, o mínimo dos 120 meses). Depois dela, o mínimo é de 107 490 € no mês 86. A caixa nunca fica abaixo do mínimo de segurança (15 000 €) no cenário de referência.

**Fluxos de caixa por atividade** (folha Anual, acrescentada a 26/11 com base na ferramenta FAP do IAPMEI; negativo = saída):

| | Ano 1 | Ano 2 | Ano 3 | Ano 4 | Ano 5 | Ano 6 | Ano 10 |
|---|---|---|---|---|---|---|---|
| Recebimentos de clientes (com IVA) | 3 909 € | 60 194 € | 204 568 € | 374 693 € | 552 120 € | 708 547 € | 1 149 083 € |
| Subsídios à exploração recebidos | 26 185 € | 14 100 € | 3 481 € | 6 961 € | 8 702 € | 8 702 € | 6 961 € |
| Pagamentos de FSE (com IVA) | −25 663 € | −74 894 € | −155 521 € | −235 831 € | −316 876 € | −370 004 € | −563 958 € |
| Pagamentos ao pessoal | −119 780 € | −135 418 € | −152 774 € | −176 412 € | −202 685 € | −231 724 € | −301 228 € |
| Pagamentos ao Estado (IVA e IRC) | 0 € | −1 446 € | −27 361 € | −58 038 € | −90 442 € | −121 673 € | −207 170 € |
| **Atividades operacionais** | **−115 348 €** | **−137 464 €** | **−127 607 €** | **−88 627 €** | **−49 182 €** | **−6 152 €** | **+83 689 €** |
| **Atividades de investimento** | **−984 €** | **0 €** | **−1 107 €** | **−1 107 €** | **−1 107 €** | **−1 107 €** | **−1 107 €** |
| Capital social e 2.ª tranche | 655 000 € | 0 € | 0 € | 0 € | 0 € | 0 € | 0 € |
| Empréstimo (desembolso − reembolso − juros) | 141 613 € | −9 150 € | −25 901 € | −26 327 € | −25 184 € | −24 040 € | −19 465 € |
| **Atividades de financiamento** | **796 613 €** | **−9 150 €** | **−25 901 €** | **−26 327 €** | **−25 184 €** | **−24 040 €** | **−19 465 €** |
| **Variação de caixa** | **+680 280 €** | **−146 614 €** | **−154 615 €** | **−116 061 €** | **−75 473 €** | **−31 299 €** | **+63 117 €** |

A soma das atividades operacionais e de investimento é o *cash flow* antes de financiamento da §8; a verificação no Excel dá 0 nos 10 anos. A atividade operacional passa a gerar caixa no ano 7 (+19 761 €).

## 8. VI.6 Análise de rentabilidade

| Indicador | Valor | Nota |
|---|---|---|
| *Cash flow* antes de financiamento | −116 332 / −137 464 / −128 714 / −89 734 / −50 289 € (anos 1–5); −7 259 / +18 654 / +41 204 / +54 161 / +82 582 € (anos 6–10) | Acumulado a 10 anos: −333 193 € |
| VAL a 3 anos (D15) | −321 818 € | Taxa de atualização de 9 % (PP3) |
| VAL a 5 anos | −418 073 € | |
| VAL a 10 anos | −331 698 € | Sem valor residual (`Incluir_VR` = 0; Q7). Com valor residual: +55 895 € |
| TIR a 10 anos | −14,7 % | Os fluxos passam a positivos no ano 7, mas não recuperam o investimento em 10 anos |
| *Payback* | Não recupera em 10 anos | |
| Fundo de maneio de exploração | −27 481 € no ano 5; −57 106 € no ano 10 | Negativo: recebe na reserva e paga IVA e TSU mais tarde, por isso o fundo de maneio financia a empresa |

### 8.1 Verificação da taxa de atualização (CAPM e WACC)

A ferramenta FAP do IAPMEI calcula a taxa de atualização pelo WACC. Para justificar os 9 % do professor (PP3), o modelo faz o mesmo cálculo (Pressupostos, secção 10; não muda o VAL do modelo, que continua a 9 %):

| Componente | Valor | Fonte |
|---|---|---|
| Taxa sem risco (OT de Portugal a 10 anos) | 3,80 % | Trading Economics, 20/11/2026 (3,79 %); já inclui o *spread* de incumprimento de Portugal (1,02 %) |
| Beta desalavancado (Software (Internet), global) | 1,30 | Damodaran, *Betas by Sector*, janeiro de 2026 |
| Prémio de risco de mercado maduro | 4,23 % | Damodaran, janeiro de 2026: prémio total de Portugal 5,78 % − prémio de país 1,55 % |
| Prémio de país adicional | 0,53 % | 1,55 % − 1,02 % já incluído na OT |
| Peso da dívida (150 k€ ÷ 805 k€) | 18,6 % | Plano de financiamento (§6) |
| Beta alavancado (Hamada; t = 18,5 %) | 1,54 | Calculado |
| Custo do capital próprio (CAPM) | 10,9 % | Rf + βl × prémio + prémio de país |
| Custo da dívida depois de impostos | 5,0 % | 6,1 % × (1 − 18,5 %) |
| **WACC** | **9,8 %** | Perto dos 9 % do professor |

Ao WACC de 9,8 %, o VAL a 10 anos é **−330 k€** (−332 k€ a 9 %). A conclusão não muda: a taxa não decide a viabilidade, decidem os fluxos. Para uma *startup* sem histórico, a taxa podia ser mais alta (prémio de dimensão), o que só reforça o sinal negativo.

### 8.2 Rácios financeiros (fim do ano)

| Rácio | Ano 1 | Ano 2 | Ano 3 | Ano 4 | Ano 5 | Ano 6 | Ano 10 |
|---|---|---|---|---|---|---|---|
| Autonomia financeira (CP ÷ ativo) | 78 % | 71 % | 62 % | 49 % | 35 % | 30 % | 78 % |
| Solvabilidade (CP ÷ passivo) | 351 % | 244 % | 162 % | 97 % | 54 % | 43 % | 359 % |
| Endividamento (passivo ÷ ativo) | 22 % | 29 % | 38 % | 51 % | 65 % | 70 % | 22 % |
| Liquidez geral (AC ÷ PC) | 203,95 | 22,49 | 11,95 | 6,77 | 4,06 | 3,00 | 4,57 |
| Margem EBITDA | −3 363 % | −293 % | −81 % | −31 % | −13 % | −2 % | 9 % |
| Margem líquida | −3 684 % | −318 % | −88 % | −35 % | −14 % | −3 % | 8 % |
| ROE (resultado líquido ÷ CP) | −22 % | −41 % | −62 % | −81 % | −97 % | −39 % | 36 % |
| ROA (EBIT ÷ ativo) | −16 % | −27 % | −36 % | −37 % | −31 % | −8 % | 30 % |
| Cobertura dos juros (EBIT ÷ juros) | −13,0 | −16,0 | −15,8 | −12,9 | −9,0 | −2,5 | 114,3 |
| CP < metade do capital social (art. 35.º CSC)? | Não | Não | Não | Não | Não | Não | Não |
| Autonomia ≥ 15 % (Linha Impulsar)? | Sim | Sim | Sim | Sim | Sim | Sim | Sim |

**Leitura:** com a 2.ª tranche de 650 k€ no mês 12, a estrutura de capital cumpre no fim de todos os anos: a autonomia financeira tem o mínimo no ano 6 (30 %, o dobro dos 15 % da Linha Impulsar) e não há situação do art. 35.º do CSC. A liquidez é alta porque a tranche fica em caixa até ser gasta: desce de 204 no ano 1 para ≈ 2,7 no ano 7 e volta a subir. A cobertura dos juros só passa de 1 no ano 7 (3,4); até lá os juros são pagos com a tranche, não com a atividade. Os valores são do fim do ano: nos meses 1–11 o capital próprio está abaixo do limite do art. 35.º (§5).

### 8.3 Comparação com a ferramenta FAP do IAPMEI

Na aula de 26/11 foi dada a ferramenta FAP do IAPMEI (`Inovel.Context/FAP5_anos_V8.xlsm`, 5 anos, anual). O professor aceitou a entrega do nosso Excel (PP7) e a professora confirmou que a FAP não se entrega preenchida (PP30). Comparação:

| Mapa da FAP | No nosso modelo |
|---|---|
| Demonstração de resultados, balanço, investimento, serviço da dívida, capital próprio, prejuízos fiscais | Sim (Anual e Mensal), a 10 anos e mês a mês |
| Mapa de tesouraria por atividade | Sim, desde 26/11 (§7) |
| Avaliação financeira (VAL, TIR, *payback*) | Sim (§8); valor residual opcional (Q7) |
| Rácios financeiros | Sim, desde 26/11 (§8.2) |
| WACC | Sim, como verificação dos 9 % (§8.1) |
| Necessidade de injeção de capital (art. 35.º CSC) | Sim, como alerta nos rácios (§8.2); a solução está na §5 (Q6) |
| Inflação de preços e salários (1 % por defeito na FAP) | Sim, desde 17/12: 2 % ao ano em preços, salários e FSE (PP17; Q30) |
| Perpetuidade com crescimento *g* | Não: só perpetuidade sem crescimento, se `Incluir_VR` = 1 (Q7) |

### 8.4 Evolução desde as versões anteriores

| | 2.ª versão (18/11) | 3.ª versão (20/11) | 4.ª versão (17/12) |
|---|---|---|---|
| Horizonte e taxa | 5 anos, 12 % | 10 anos, 9 % | 10 anos, 9 %, com inflação de 2 % |
| *Breakeven* | Não chega em 5 anos | Ano 6, com resultado ≈ 0 nos anos 8–10 | Ano 7, a crescer até ao ano 10 |
| Resultado do ano 10 | — | −1 k€ | +76 k€ |
| Acumulado a 10 anos | — | −456 k€ | −444 k€ |
| VAL a 5 / 10 anos | −210 k€ / — | −379 k€ / −326 k€ | −418 k€ / −332 k€ |
| Financiamento previsto | 390 k€ | 610 k€ | 805 k€ |

O reforço de Operações piora os anos 3–7; as zonas novas e a nova regra da fase 3 melhoram os anos 8–10. O VAL quase não muda, mas o plano acaba a crescer. Por isso o **valor residual passa a contar**: na 3.ª versão não mudava nada (o fluxo do ano 10 não era positivo); agora leva o VAL a 10 anos de −332 k€ para +56 k€ (Q7).

## 9. Cenários e sensibilidade (financiamento de 805 k€)

**Cenários** (folha Pressupostos, célula "Cenário ativo"):

| Cenário | Resultado do ano 5 | Resultado do ano 6 | Acumulado a 10 anos | Necessidade até ao mês 120 | Financiamento em falta | VAL a 5 anos | VAL a 10 anos | TIR | *Payback* |
|---|---|---|---|---|---|---|---|---|---|
| Pessimista (quota de 9,2 %; descontos de 0,75) | −174 936 € | −156 525 € | −1 477 411 € | 1 406 399 € | **805 109 €** (caixa abaixo do mínimo desde o mês 54) | −597 216 € | −911 019 € | Não existe | Não recupera |
| **Referência** (quota de 15,9 %; sem descontos) | **−64 068 €** | **−18 486 €** | **−444 372 €** | **579 904 €** | **0 €** | **−418 073 €** | **−331 698 €** | **−14,7 %** | **Não recupera** |
| Otimista (quota de 45,1 %; limitado pela oferta desde o ano 1) | −12 490 € | +54 743 € | −81 099 € | 474 548 € | 0 € | −339 609 € | −107 066 € | 2,3 % | ≈ 9,5 anos |

- **Referência:** a oferta limita as reservas a partir do ano 3 (6 meses no ano 3, todos os meses depois). *Breakeven* no ano 7. Equipa de 12 pessoas no ano 10, 8 delas em Operações. As contratações da D10 não entram.
- **Pessimista:** a oferta nunca limita. O resultado é negativo nos 10 anos (o melhor é −115 k€, no ano 9), porque a equipa de Operações cresce com os produtores e os compradores não chegam. O financiamento de 805 k€ esgota-se no ano 5 e o capital próprio fica negativo a partir do ano 4. É por isto que a 2.ª tranche e cada vaga de zonas dependem dos marcos (§6).
- **Otimista:** a oferta limita quase sempre (4 meses no ano 1, 11 no ano 2, todos depois). *Breakeven* no ano 6; contratações da D10 no mês 81; 18 pessoas no ano 10, 11 em Operações. O ganho é menor do que no modelo de 20/11, porque 3 % de produtores obrigam a mais pessoas em Operações.
- **Com valor residual**, o VAL a 10 anos passa a +56 k€ na referência e a +498 k€ no otimista; no pessimista não muda.

**Sensibilidade** (modelo de 17/12, cenário de referência, uma alteração de cada vez salvo nas combinadas; financiamento previsto de 805 k€). Todas as variantes foram corridas no Excel a 17/12, mudando só as células dos Pressupostos. Nas TIR muito negativas (abaixo de ≈ −30 %) o Excel pode mostrar "sem TIR", porque a função não converge; o valor da tabela foi calculado à parte.

| Variante | Resultado do ano 5 | Resultado do ano 10 | *Breakeven* | Acumulado a 10 anos | Necessidade até ao mês 120 | Em falta | VAL a 10 anos | TIR | *Payback* |
|---|---|---|---|---|---|---|---|---|---|
| **Referência** | **−64 k€** | **+76 k€** | **ano 7** | **−444 k€** | **580 k€** | **0** | **−332 k€** | **−14,7 %** | **não recupera** |
| Com valor residual (`Incluir_VR` = 1) | −64 k€ | +76 k€ | ano 7 | −444 k€ | 580 k€ | 0 | +56 k€ | −14,7 % | não recupera |
| Encomenda média de 10 € (em vez de 19,40 €) | −189 k€ | −178 k€ | não chega | −1 749 k€ | 1 672 k€ | 1 071 k€ | −1 045 k€ | não existe | não recupera |
| Custo de aquisição de 12 € | −115 k€ | +10 k€ | ano 10 | −873 k€ | 855 k€ | 237 k€ | −579 k€ | −56,0 % | não recupera |
| Custo de aquisição de 3 € | −39 k€ | +108 k€ | ano 6 | −234 k€ | 501 k€ | 0 | −210 k€ | −4,8 % | não recupera |
| Taxa de 0,75 € + 5 % | +8 k€ | +136 k€ | ano 5 | +21 k€ | 430 k€ | 0 | −55 k€ | 5,6 % | 9,0 anos |
| Taxa de 0,50 € + 5 % mais IVA (comprador paga ≈ 1,81 €) | +32 k€ | +180 k€ | ano 5 | +225 k€ | 398 k€ | 0 | +62 k€ | 12,6 % | 7,9 anos |
| Sem pagamento do produto na app | +14 k€ | +147 k€ | ano 5 | +71 k€ | 423 k€ | 0 | −32 k€ | 7,1 % | 8,7 anos |
| Stripe Connect sem custo por conta e por transferência (contas Standard) | −9 k€ | +106 k€ | ano 6 | −79 k€ | 455 k€ | 0 | −116 k€ | 1,4 % | 9,7 anos |
| Sem Empreende XXI (não reabre) | −64 k€ | +76 k€ | ano 7 | −485 k€ | 620 k€ | 0 | −368 k€ | −15,4 % | não recupera |
| 10 reservas por produtor no pico (em vez de 15) | −142 k€ | −94 k€ | não chega | −1 287 k€ | 1 211 k€ | 610 k€ | −791 k€ | não existe | não recupera |
| 20 reservas por produtor no pico | +5 k€ | +133 k€ | ano 5 | −17 k€ | 484 k€ | 0 | −83 k€ | 4,1 % | 9,2 anos |
| 1,5 % dos agregados como produtores (em vez de 2 %) | −98 k€ | −2 k€ | não chega | −802 k€ | 766 k€ | 148 k€ | −529 k€ | −80,2 % | não recupera |
| 1,7 % dos agregados como produtores | −86 k€ | +33 k€ | ano 9 | −658 k€ | 669 k€ | 38 k€ | −449 k€ | −32,4 % | não recupera |
| 3 % dos agregados como produtores | −26 k€ | +129 k€ | ano 6 | −138 k€ | 564 k€ | 0 | −159 k€ | 0,1 % | 10,0 anos |
| Inflação de 1 % (em vez de 2 %) | −62 k€ | +70 k€ | ano 7 | −445 k€ | 569 k€ | 0 | −332 k€ | −15,5 % | não recupera |
| Parte fixa da taxa sem inflação (0,50 € durante 10 anos) | −75 k€ | +29 k€ | ano 8 | −618 k€ | 632 k€ | 0 | −423 k€ | −30,5 % | não recupera |
| Operações com 1 pessoa por 500 produtores ou 20 contactos | −103 k€ | −7 k€ | não chega | −848 k€ | 811 k€ | 194 k€ | −549 k€ | não existe | não recupera |
| Operações com 1 pessoa por 1 000 produtores ou 40 contactos | −48 k€ | +35 k€ | ano 6 | −345 k€ | 541 k€ | 0 | −272 k€ | −10,7 % | não recupera |
| Sem zonas novas nos anos 6–10 | −64 k€ | +6 k€ | ano 7 | −579 k€ | 574 k€ | 0 | −402 k€ | −38,7 % | não recupera |
| +3 zonas por ano nos anos 6–10 | −64 k€ | +103 k€ | ano 7 | −388 k€ | 585 k€ | 0 | −301 k€ | −10,4 % | não recupera |
| +4 zonas por ano nos anos 6–10 | −64 k€ | +135 k€ | ano 7 | −327 k€ | 593 k€ | 0 | −269 k€ | −6,8 % | não recupera |
| Decisão anterior: zonas 1/3/5/7/9 nos anos 1–5 | −102 k€ | +5 k€ | ano 10 | −838 k€ | 811 k€ | 194 k€ | −547 k€ | −71,1 % | não recupera |
| Decisão anterior: Pro a 5 % desde o mês 25 | −69 k€ | +65 k€ | ano 7 | −498 k€ | 600 k€ | 0 | −362 k€ | −17,9 % | não recupera |
| Decisão anterior: conversão de 0,75 na referência | −64 k€ | +76 k€ | ano 7 | −478 k€ | 614 k€ | 0 | −358 k€ | −15,5 % | não recupera |
| Decisão anterior: taxa de atualização de 12 % | −64 k€ | +76 k€ | ano 7 | −444 k€ | 580 k€ | 0 | −323 k€ | −14,7 % | não recupera |
| Combinada: taxa de 0,75 € + 5 %, aquisição de 3 € e valor residual | +32 k€ | +168 k€ | ano 5 | +183 k€ | 381 k€ | 0 | +880 k€ | 11,5 % | 8,0 anos |

**Leitura:**
- **A margem por reserva continua a ser o problema central:** 0,61–0,81 € por reserva para custos fixos e de crescimento de ≈ 146–469 k€ por ano. Só três alavancas, sozinhas, tornam o acumulado a 10 anos positivo: subir o preço, cobrar o IVA por fora da taxa e deixar de oferecer o pagamento do produto na app.
- **O preço é a decisão mais forte nas mãos do grupo:** subir a parte fixa para 0,75 € ou cobrar o IVA por cima dos 0,50 € + 5 % antecipa o *breakeven* para o ano 5 e dá um acumulado positivo, com *payback* em 8–9 anos. Mas afasta-se do valor testado no inquérito (P14) e da D16 (Q4, Q13).
- **O pagamento do produto na app custa ≈ 0,5 M€ em 10 anos** (comparação com "sem pagamento na app", que inclui os efeitos indiretos nas contratações). Mantém-se por decisão de 18/11 (confiança), mas é das alavancas mais fortes; usar contas Connect Standard recupera parte (Q11).
- **O volume está limitado pela oferta** desde o ano 3. Com menos de ≈ 1,7 % de produtores o plano deixa de cumprir o critério do *breakeven* antes do ano 10; com 10 reservas por produtor também. É o pressuposto com menos base (Q17) e o primeiro a validar.
- **O rácio de Operações decide o ano do *breakeven*** (Q28): com 1 pessoa por 500 produtores não há *breakeven* em 10 anos; com 1 por 1 000 chega no ano 6. O rácio de 750 / 30 mede-se no arranque.
- **As zonas novas dos anos 6–10 compensam:** sem elas, o resultado do ano 10 fica em +6 k€ em vez de +76 k€.
- **A inflação quase não muda o resultado** se a parte fixa da taxa subir com ela. Se ficar nos 0,50 €, o *breakeven* passa para o ano 8 e o acumulado piora ≈ 174 k€ (Q30).
- **O valor da encomenda média é o maior risco** (SWOT: "Valor por venda baixo (2 a 5 €)"; Plano de Marketing, M2): com 10 €, faltam ≈ 1 071 k€ e não há *breakeven*.
- **Porque se usa 19,40 € e não os 2 a 5 € da SWOT (PP22, 26/11: não mexer na SWOT; justificar).** A justificação está na Apresentação do Negócio §3. O risco mantém-se no modelo: está na sensibilidade (10 €) e mede-se no marco 1.
- **A taxa de atualização não muda a conclusão; o valor residual muda o sinal do VAL** (+56 k€). Como supõe que a empresa continua com o fluxo do ano 10, mostra-se como variante e não como resultado do plano (Q7).

## 10. Questões para o grupo (compêndio)

Estado a 17/12. As questões decididas ficam com a decisão; as abertas mantêm a recomendação. As decisões de 20/11 vêm das respostas do professor (§11); as respostas da professora de 26/11 (§11.1) estão indicadas em cada questão.

**Decididas a 18/11:**

| # | Questão | Decisão |
|---|---|---|
| Q1 | Previsão mínima ou plano de marketing primeiro? | Previsão com 3 cenários e ajustes, feita no rascunho do Plano de Marketing (`GrowNear_Plano_Marketing.md`) |
| Q2 | Zona de lançamento | Proposta: Águas Santas (Maia), 10 517 agregados (INE, Censos 2021, confirmado a 13/12; Plano de Marketing, M1 e §5.3) |
| Q4 | A taxa inclui IVA? | Sim: o comprador paga 1,47 €; a GrowNear recebe 1,20 € |
| Q10 | Custo dos pagamentos | Fica com a GrowNear. Tarifa Stripe confirmada: 1,5 % + 0,25 € nos cartões e [no MB WAY](https://stripe.com/pt-pt/pricing/local-payment-methods) (confirmado a 16/12). O Connect acrescenta ≈ 0,14–0,19 € por reserva |
| Q11 | Tesouraria | Perfil sazonal no modelo; transferência ao produtor depois da recolha confirmada, quinzenal. Exceção (17/12): se o comprador não recolher, 48 h depois do fim da janela |
| Q15 | Taxa em cancelamentos | Devolvida se o produtor cancelar (5 % das reservas no modelo); retida se o comprador cancelar ou não recolher. Produto pago na app (17/12): devolvido se falhar o produtor ou se o comprador cancelar até 24 h antes da janela; senão, vai para o produtor (Plano de Produção §5.3). O custo destas devoluções não está no modelo |
| Q16 | Pagamento num ponto de recolha | Na app ou por MB WAY direto ao produtor; o parceiro não recebe dinheiro |
| Q18 | Critério para o assistente de apoio | Mais de 20 contactos humanos por dia útil, ou mais de 500 produtores captados. **Substituído a 16/12 pelo rácio da Q28** (750 / 30): o primeiro assistente entra no mês 28 |
| Q19 | Custo do reembolso | A GrowNear reembolsa e desconta ao produtor quando a falha é dele; suporta 25 % dos casos (pressuposto) |
| Q21 | Numeração dos capítulos | Numeração do Milestone 02 no plano de negócio (Financeiro = VII) |
| Q22 | Referências à SWOT | Sempre pelo texto do item |

**Decididas ou alteradas a 20/11:**

| # | Questão | Decisão |
|---|---|---|
| Q3 | Expansão e rampa | Era 1/3/5/7/9 zonas; passou a **1 / 4 / 8 / 12 / 16** nos anos 1–5 (PP1) e, desde 16/12, a **+2 por ano** nos anos 6–10 (PP20; Q29). Adoção linear até à maturidade em 30 meses |
| Q5 | Como cobrir o défice? | Era equipa mínima até ao ponto crítico + 390 k€ por fases; passou a **5 fundadores pagos desde o mês 1 + financiamento por fases + apoios** (PP4, PP8). O valor passou de 610 k€ para **805 k€** a 16/12 (5 k€ de capital + 150 k€ de empréstimo + 650 k€ no marco 2; Q6) |
| Q7 | Horizonte de 3 ou 5 anos | **10 anos** (PP2); o modelo mostra também o VAL a 3 e a 5 anos. Falta decidir o valor residual (ver "Em aberto") |
| Q8 | Investimento | Era "o desenvolvimento da app é gasto"; passou a **ativo intangível** (≈ 9 315 €, amortizado em 36 meses; PP6) |
| Q12 | Taxa de atualização | **9 %** (PP3; era 12 %) |
| Q14 | Ferramenta | Modelo Excel próprio, **em anexo ao PowerPoint-relatório** (PP7, PP11), com a estrutura do P8 e DR a 10 anos. A 26/11 juntaram-se os mapas da FAP do IAPMEI que faltavam (§8.3); a FAP não se entrega (PP30) |
| Q24 | Três fundadores sem salário | **Resolvida:** os 5 fundadores têm salário desde o mês 1 (PP4); validado pela professora a 26/11 (PP28) |

**Respondidas pela professora a 26/11 (§11.1):**

| # | Questão | Resposta e decisão |
|---|---|---|
| Q26 / M2 | Valor da encomenda média | **Manter 19,40 €** (PP22); a SWOT não muda e a diferença justifica-se na Apresentação do Negócio §3 |
| Q27 | Empreende XXI fechado | **Manter** no modelo, com a reabertura presumida em 2027 (PP15). Regulamento de 2023 verificado a 16/12: ver as condições e o risco em "Novas (20/11)" |
| Q28 | Contratações e capacidade de Operações | **Mais realista** (PP19): reforçar Operações. Rácio de 1 pessoa em Operações por cada 750 produtores captados ou 30 contactos humanos por dia útil, o que der mais pessoas (Plano de Produção §4.1). Decidido a 16/12; no modelo desde 17/12: 4 pessoas em Operações no ano 5 e 8 no ano 10 |
| Q29 | Crescimento depois do ano 5 | **Crescer sempre** (PP20): zonas novas nos anos 6–10, com estratégia de expansão (PP27; Plano de Produção §6.1, Plano de Marketing §5.3). +2 zonas por ano (16 → 26). Decidido a 16/12; no modelo desde 17/12 |
| Q30 | Inflação | **Incluir** (PP17). 2 % ao ano em preços, salários, FSE e na parte fixa da taxa (0,50 € → ≈ 0,60 € no ano 10). Decidido a 16/12; no modelo desde 17/12 |
| Q23 | Stripe Connect Express ou Standard | Não é ponto de avaliação (PP18). Ficam contas **Express**, como no modelo: a GrowNear paga ≈ 2 € por produtor com transferências no mês e o produtor tem menos burocracia. Nas Standard não há custo por conta, mas o produtor paga a comissão sobre o produto e trata da conta com a Stripe. Antes do lançamento, confirmar a tarifa (CTO + Finanças) |

**Em aberto ou com próximos passos:**

**Q6. Condições do empréstimo e capital social.**
- *Contexto:* o modelo usa 150 000 € da Linha Impulsar Portugal a 6,1 % (exemplo do ABANCA), com 24 meses de carência e 96 de reembolso, e 5 000 € de capital social. No modelo de 20/11 o capital próprio ficava negativo no ano 1 e nos anos 4–7; a Linha Impulsar exige ≥ 15 % de capitais próprios.
- *Variantes (26/11, modelo de 20/11, cenário de referência; o VAL não muda, porque não depende do financiamento):*
  - capital social de 20 k€ e 2.ª tranche 15 k€ menor: só melhora o ano 1 (CP −97 k€) e piora o art. 35.º (metade do capital passa a 10 k€: situação em 8 dos 10 anos);
  - capital social de 50 k€ (mais 45 k€ dos sócios): CP negativo nos anos 1 e 5; art. 35.º nos anos 1 e 4–6;
  - 2.ª tranche de 545 k€ (+90 k€) no mês 15: CP positivo a partir do ano 2; autonomia ≥ 15 % em todos os anos menos o 1 e o 5 (14 %);
  - 2.ª tranche no mês 12 (455 k€): resolve o ano 1, mas os anos 4–7 continuam negativos;
  - **2.ª tranche de 555 k€ no mês 12:** CP positivo e autonomia ≥ 15 % nos 10 anos; nunca há situação do art. 35.º. Obriga a antecipar o marco 2 para o mês 12 e a pedir mais 100 k€.
- *26/11 (PP13):* basta assinalar e explicar a solução; está na §5 (prestações suplementares ou 2.ª tranche maior e antecipada).
- *Decisão (16/12):* **650 k€ no mês 12**, com o marco 2 antecipado para o mês 12. A tranche entra como prestações suplementares ou prémio de emissão, não como capital social (§5).
- *Confirmado no Excel (17/12):* capital próprio positivo (mínimo 47 k€) e autonomia financeira de pelo menos 30 % no fim dos 10 anos.
- *Próximo passo:* pedir uma simulação a um banco da linha.

**Q7 (parte em aberto). Valor residual.**
- *Contexto:* o horizonte está decidido (10 anos), mas o VAL a 10 anos não inclui valor residual (`Incluir_VR` = 0).
- *26/11 (PP16):* sem resposta.
- *Recomendação:* não incluir no resultado do plano e mostrar como variante. No modelo de 17/12 o ano 10 dá lucro, por isso o valor residual já conta: o VAL a 10 anos passa de −332 k€ para **+56 k€**. Sem ele, o VAL fica mais conservador e não depende do que acontece depois do ano 10.

**Q9. FSE.**
- *Contexto:* estão todos estimados no Excel, mas a maioria é pressuposto.
- *Recomendação:* cada área confirma os seus (orçamento pedido ou preço público): CTO (nuvem, lojas), Marketing (custo de aquisição, campanhas), Finanças (contabilista, seguros, HSST, jurídico), Operações (deslocações, pontos de recolha, embaixadores).

**Q13. IRC.**
- *Contexto:* há IRC desde o ano 7 (676 € no ano 7; 5 469 € no ano 10), porque o reporte de prejuízos só deduz até 65 % do lucro.
- *Confirmado a 16/12:* 15 % nos primeiros 50 000 € (PME) e 17 % no resto desde 2028 ([CIRC, art. 87.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/CIRC_2R/Pages/irc87.aspx)); reporte até 65 % do lucro tributável, sem prazo ([art. 52.º](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/CIRC_2R/Pages/irc52.aspx)); derrama da Maia de 1,5 %, ou 0,1 % se as vendas do ano anterior não passarem de 150 000 € ([Ofício-circulado 20293/2026](https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio-circulado-20293-2026.pdf), taxas cobradas em 2026). Nos anos com lucro as vendas passam dos 150 000 €, por isso a taxa do modelo (1,5 %) está certa.

**Q17. Reservas por produtor e produtores por zona.**
- *Contexto:* 15 reservas por produtor no pico e 2 % dos agregados como produtores. A oferta limita as reservas a partir do ano 3 no cenário de referência (e desde o ano 1 no otimista): é o pressuposto que fixa o volume máximo. Com menos de ≈ 1,7 % de produtores, o *breakeven* não chega antes do ano 10.
- *Próximo passo:* entrevistas a produtores (Plano de Marketing, M5) e sensibilidade (§9).

**Q20. Metas dos KPI.**
- *Contexto:* as metas de volume vêm do modelo (Plano de Produção §8), atualizado a 17/12.
- *Próximo passo:* aprovar na reunião de sócios.

**Q25. Fonte da 2.ª tranche (650 k€).**
- *Contexto:* a 18/11 eram 310 k€; a 20/11 passou a 455 k€ no mês 15 (PP8) e a 16/12 a 650 k€ no mês 12, como capital próprio. Os apoios encontrados (Empreende XXI, +Emprego) são a fundo perdido mas pequenos (≈ 94 k€) e já estão no modelo; não substituem a tranche. 650 k€ é demasiado para os sócios.
- *Opções:* investidor (*business angel* ou capital de risco), que exige 3/4 dos votos (Plano Organizacional §6) e dilui os 20 % de cada sócio. Com o Empreende XXI, não pode ficar com mais de 49 % até ao mês 27 (Q27); parte em empréstimo com garantia mútua (a Linha Impulsar já está usada na 1.ª tranche).
- *Decisão (16/12):* **ronda de investimento ligada ao marco 2**, de 650 k€ no mês 12 (Q6), com o investidor abaixo dos 49 % do capital.

**Novas (20/11):**

**Q27. Empreende XXI fechado.**
- *Contexto:* o programa está fechado desde 23/06/2023; o modelo presume a reabertura em 2027 (40 285 €, 65 % no mês 3). Obriga a manter os postos ≥ 2 anos, o que pode chocar com a regra de parar se o marco 2 falhar (mês 12).
- *26/11 (PP15):* manter.
- *16/12, o que diz o [regulamento de fevereiro de 2023](https://www.cm-valongo.pt/cmvalongo/uploads/writer_file/document/5076/regulamento_empreende_xxi_14_03_2023.pdf) (pode mudar na reabertura):*
  - **elegibilidade (§3):** cada promotor apoiado tem de estar **inscrito no IEFP** à data da candidatura. O modelo conta com os 5;
  - **maioria do capital (§4 e §13):** os promotores apoiados têm de manter pelo menos **51 % do capital** e a maioria dos votos. Com o termo de aceitação por volta do mês 3, a obrigação vai até ao mês 27: a 2.ª tranche (mês 12) entra durante esse prazo, por isso um investidor não pode ficar com mais de 49 %;
  - **se a empresa parar antes dos 2 anos (§13 e §16):** há devolução total ou parcial, em 60 dias ou em prestações, e 2 anos sem acesso a apoios do mesmo tipo. A devolução só é proporcional ao tempo em falta quando acaba um posto e a empresa continua em atividade;
  - **salários em atraso** e passar um posto a tempo parcial também obrigam a devolver.
- *Variante sem o apoio:* já está na §9 (o financiamento chega e o *breakeven* continua no ano 7; o acumulado piora ≈ 40 k€).
- *Próximo passo:* cada sócio confirma se pode estar inscrito no IEFP à data da candidatura. Por cada sócio que não possa, o apoio desce 8 057 €.

**Q28. Contratações da D10 e reforço de Operações.**
- *Contexto:* no modelo de 20/11, o programador júnior, o marketing júnior e o técnico administrativo entravam no mês 76 e levavam o resultado de +45 k€ (ano 6) para ≈ 0 nos anos 8–10. Operações tinha só 2 pessoas.
- *26/11 (PP19):* plano mais realista, com reforço de Operações (ver "Respondidas pela professora").
- *Decisões (16/12 e 17/12):* 1 pessoa em Operações por cada 750 produtores captados ou 30 contactos humanos por dia útil, o que der mais pessoas. A fase 3 só entra se a margem cobrir o custo completo dos 3 perfis e houver zonas novas (Plano Organizacional §13.4).
- *Resultado no Excel (17/12):* no cenário de referência **a fase 3 não entra em 10 anos**. No mês 120 a margem dos últimos 12 meses é de ≈ 544 k€ e eram precisos ≈ 576 k€ (488 k€ de custos fixos + 88 k€ dos 3 perfis). A 17/12 decidiu-se manter a regra: estes perfis só entram se a margem permitir. No otimista entram no mês 81.
- *Porque não forçar a entrada:* contratar os 3 no mês 76 levava o acumulado a ≈ −725 k€ e o *breakeven* não chegava em 10 anos.

**Q29. Crescimento depois do ano 5.**
- *Contexto:* no modelo de 20/11 não havia zonas novas nos anos 6–10 e, com a oferta a limitar, as reservas paravam em ≈ 445 mil por ano a partir do ano 7.
- *26/11 (PP20):* crescer sempre.
- *Decisão (16/12):* +2 zonas por ano, nos meses 64, 76, 88, 100 e 112.
- *Resultado no Excel (17/12):* as reservas crescem todos os anos, de ≈ 357 mil no ano 5 para ≈ 672 mil no ano 10.
- *Próximo passo:* fechar a estratégia de expansão no Plano de Marketing (issue #6).

**Nova (26/11):**

**Q30. Inflação de preços e salários.**
- *Contexto:* a FAP do IAPMEI usa 1 % de inflação por defeito e uma taxa de crescimento das remunerações. Até 17/12 o nosso modelo tinha a taxa de serviço, os FSE e os salários constantes durante 10 anos.
- *Opções:* (a) manter tudo constante e escrever que é uma simplificação (preços e custos reais); (b) pôr a mesma inflação em receitas e custos (o efeito no VAL é pequeno, mas mexe na taxa de 0,50 € + 5 %, testada no inquérito); (c) só nos salários (mais prudente, piora o resultado).
- *26/11 (PP17):* incluir inflação, o que exclui a opção (a).
- *Decisão (16/12):* opção (b), com 2 % ao ano em preços, salários e FSE, e também na parte fixa da taxa.
- *No Excel (17/12):* secção 11 dos Pressupostos, com uma taxa para cada grupo (parte fixa da taxa, preços, salários, FSE). Se a parte fixa não subir, o *breakeven* passa para o ano 8 (§9).

## 11. Perguntas ao professor (PP1–PP32)

Feitas a partir da 2.ª versão; respondidas a 19/11; aplicadas ao modelo a 20/11. Os números deste quadro são os do modelo de 20/11. Texto completo na folha **Perguntas_Professor** do Excel.

| PP | Pergunta | Resposta do professor (19/11) | Decisão (20/11) | Questão do compêndio |
|---|---|---|---|---|
| PP1 | Viabilidade: é aceitável não haver lucro em 5 anos (financiamento por fases e marcos)? | Analisar se é possível alterar um pouco os valores para aproximar lucro e gastos | Zonas 1 / 4 / 8 / 12 / 16; GrowNear Pro a 10 % desde o mês 13. Lucro no ano 6 (≈ +45 k€); acumulado a 10 anos ≈ −456 k€ | Q3, Q28 |
| PP2 | Horizonte de 3 ou 5 anos? Valor residual? | Entre 5 e 10 anos | 10 anos (120 meses); anos 6–10 sem zonas novas; valor residual opcional | Q7, Q29 |
| PP3 | Taxa de atualização (usámos 12 %) | ≈ 9 %; testar com 9 % | 9 % | Q12 |
| PP4 | Três fundadores sem salário até ao ponto crítico? | Pôr salário, presumindo que não têm outro rendimento | Os 5 fundadores com salário desde o mês 1 (Plano Organizacional §5.4); substitui P1 e P2 de 18/11 | Q24 |
| PP5 | Desconto de 0,75 à intenção declarada | Testar com 1 para ver o impacto (ligado à PP1) | 1 na referência e no otimista; 0,75 no pessimista | — |
| PP6 | Desenvolvimento da app: gasto ou ativo intangível? | Ativo intangível | Custo do CTO nos meses 1–4 capitalizado (≈ 9 315 €), amortizado em 36 meses | Q8 |
| PP7 | Entregar o Excel em vez do modelo do IAPMEI? | Pode entregar-se em Excel | Entrega-se o Excel | Q14 |
| PP8 | Apoios para a 2.ª tranche (310 k€)? | Verificar se há apoios e, havendo, presumir que se conseguem | Empreende XXI, +Emprego e Linha Impulsar Portugal (150 k€); 2.ª tranche de 455 k€ | Q6, Q25, Q27 |
| PP9 | Relatório final e apresentação do Milestone 02 | Entregar tudo (P1 + P2) e verificar a ligação entre as duas (ex.: inquérito, preços); na apresentação, relembrar a P1 e explicar a P2 | Relatório com P1 + P2 e a ligação; apresentação centrada na P2 | — |

### 11.1 Respostas da professora de 26/11 (PP10–PP32)

Feitas na aula de 26/11. "Sem resposta" = perguntar de novo ou decidir no grupo. As alterações ao modelo (PP17, PP19, PP20, PP27) foram decididas a 16/12 e estão no Excel desde 17/12. O mesmo quadro está na folha **Perguntas_Professor** do Excel.

| PP | Pergunta | Resposta da professora (26/11) | O que muda / próximo passo | Questão do compêndio |
|---|---|---|---|---|
| PP10 | Formato da entrega: relatório em Word ou PowerPoint? | Um PowerPoint grande faz de relatório. | PowerPoint-relatório com os capítulos I–VIII (P1 + P2 e a ligação, PP9). Fica resolvida a decisão DOC. | DOC |
| PP11 | O Excel do modelo vai como anexo? | Sim. | Entregar o Excel como anexo do PowerPoint-relatório. | Q14 |
| PP12 | Como é a apresentação final? | 10 minutos; tentar tocar em tudo. **Mudou a 17/12** (mensagem da professora): no máximo 7 minutos, sem tolerância, na 1.ª semana de janeiro. | Apresentação de 7 min que passa pelos capítulos I–VII (relembrar a P1, centrar na P2). | — |
| PP13 | Capital próprio negativo (art. 35.º do CSC; a Linha Impulsar exige ≥ 15 % de capitais próprios): basta assinalar e explicar a solução, ou é preciso mudar o financiamento? | "Sim" (lido como: basta assinalar e explicar a solução). | Assinalar nos rácios e explicar a medida (aumento de capital ou prestações suplementares). Variante da Q6 escolhida a 16/12: 650 k€ no mês 12. | Q6 |
| PP14 | 2.ª tranche de 455 k€: investidor (com diluição dos sócios) ou dívida? | É uma decisão do grupo. | Decidido a 16/12: investidor, 650 k€ no mês 12. | Q25 |
| PP15 | Empreende XXI (fechado desde 23/06/2023): manter a reabertura em 2027? E a obrigação de manter os postos de trabalho 2 anos? | Sim, manter. (A obrigação dos postos não foi respondida.) | Mantém-se no modelo. Explicar o risco da obrigação dos postos se o marco 2 falhar. | Q27 |
| PP16 | Valor residual no VAL a 10 anos? | Sem resposta. | Perguntar de novo ou decidir no grupo. | Q7 |
| PP17 | Inflação nos preços e salários? | Sim: incluir inflação (e a TSU, que o modelo já tem: 23,75 % sobre os salários). Ver PP32. | Feito a 17/12: 2 % ao ano em preços, salários e FSE. | Q30 |
| PP18 | Pagamentos aos produtores: Stripe Connect Express ou Standard? | Não é importante. | Decidir no grupo; não é ponto de avaliação. | Q23 |
| PP19 | Contratações da fase 3 e capacidade de Operações: plano com menos pessoas e mais lucro, ou mais realista? | Mais realista. | Feito a 17/12: 1 pessoa em Operações por 750 produtores ou 30 contactos por dia útil. | Q28 |
| PP20 | Anos 6–10 sem crescimento: é aceitável? | Devemos assumir que crescemos sempre. | Feito a 17/12: +2 zonas por ano. | Q29 |
| PP21 | Preço: manter 0,50 € + 5 % (IVA incluído) ou subir? | Sem resposta. | Decidir no grupo. | — |
| PP22 | Valor por encomenda: 19,40 € (inquérito) ou 2 a 5 € (texto da SWOT)? | Não mexer na SWOT; justificar depois. | Manter 19,40 €. Explicar no plano a diferença face à SWOT da Entrega 1. | M2 |
| PP23 | Custo de aquisição de 6 € por comprador (sem fonte): aceite como pressuposto, com sensibilidade? | Sim. | Manter como pressuposto e mostrar a sensibilidade. | M3 |
| PP24 | GrowNear Pro (5 €/mês, 10 % de adesão desde o mês 13): basta justificar com entrevistas a produtores? | Sim. | Fazer as entrevistas a produtores (T4). | M6 |
| PP25 | Concorrentes: é obrigatória a quota de mercado dos 2–3 principais? Sem dados públicos, chega a quota dos supermercados nos frescos? | Sim. | Usar a quota dos supermercados nos frescos (T6). | M4 |
| PP26 | Procura que a oferta não serve: contar só os compradores servidos? | Sem resposta. | Decidir no grupo. | M7 |
| PP27 | Zona de lançamento: chega justificar Águas Santas, ou é preciso nomear as 16 zonas? | Definir a estratégia de expansão. | Escrever a estratégia de expansão (critérios e ordem das zonas), ligada à PP20. | M1 |
| PP28 | Plano Organizacional: 5 fundadores com 20 % cada e salário desde o mês 1; estrutura e organograma por anos. | Sim (está bem). | Mantém-se. | — |
| PP29 | Plano Operacional: a reserva como unidade, CMVMC = 0 (marketplace sem stock) e os fluxogramas. | Sim (está bem). | Mantém-se. | — |
| PP30 | A ferramenta FAP do IAPMEI também se entrega preenchida? | Não é preciso. | Não se preenche a FAP; fica só a comparação da §8.3. | FAP |
| PP31 | Entregamos o PowerPoint grande e também o da apresentação de 10 minutos? | Só o grande. | Entrega-se um só PowerPoint: o relatório completo, mais o Excel em anexo (PP11). Para a apresentação faz-se um PowerPoint mais sucinto, que não se entrega (mensagem ao grupo depois da aula). **A 17/12** a professora juntou um 3.º ficheiro à entrega: os resultados totais do tratamento de dados do inquérito. | — |
| PP32 | Viabilidade: um VAL negativo no cenário de referência é aceitável, se mostrarmos o que o torna positivo? | Temos de atingir o breakeven antes dos 10 anos, mas não é preciso cobrir a dívida total. Incluir inflação e TSU. | Cumpre: com a inflação (PP17), o crescimento (PP20) e o reforço de Operações (PP19), o *breakeven* chega no ano 7 (referência). No fim do ano 10 falta pagar 1 563 € do empréstimo. | Q28, Q29, Q30 |
