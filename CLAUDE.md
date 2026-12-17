# CLAUDE.md

Projeto de grupo da UC **Empreendedorismo e Inovação (INOVEL)**, ISEP, 2026/2027. Não é código: é o plano de negócio da **GrowNear**, uma app marketplace que liga pequenos produtores não profissionais (excedentes de horta, pomar, galinheiro) a compradores vizinhos, com descoberta por mapa, reserva na app e recolha em casa do produtor ou num ponto de recolha (sem entrega ao domicílio).

Língua de trabalho: **português de Portugal**, grafia do Acordo Ortográfico ("objetivo", "ação"). A declaração de proposta de valor também está em português (Para/Que/A/Que/Ao contrário de).

## Estrutura

- `Files/` — trabalho do grupo, organizado pelas duas entregas da UC. `Files/README.md` é o índice para o grupo (ao mover ou criar ficheiros, atualizá-lo).
  - `Entrega_1_Ideia_Estudo_Mercado/` — Milestone 01 "Business Idea & Market Study" (entregue a 19/10).
  - `Entrega_2_Plano_Negocio/` — Milestone 02 "Final Business Plan" (trabalho depois de 19/10).
- `Inovel.Context/` — material da UC (slides, templates, enunciado do inquérito; `FAP5_anos_V8.xlsm` é a ferramenta de avaliação de projetos do IAPMEI, a 5 anos, dada na aula de 26/11, em branco). Só leitura; não renomear nem editar.
- `Apoio_Aulas/` — material de estudo do grupo, não entregável (ex.: resolução das fichas de IC e testes de hipóteses).

### `Files/Entrega_1_Ideia_Estudo_Mercado/`

Relatório e apresentação na raiz da pasta; `Modelo_Negocio/` (missão, proposta de valor, BMC, SWOT); `Estudo_Mercado/` (objetivos, inquérito, respostas). O BMC, a proposta de valor, o relatório e os objetivos foram revistos depois de 19/10 (05/11 e 18/11) e continuam a ser editados aqui; a versão entregue está no commit `879e5c3`.

| Ficheiro | Conteúdo |
|---|---|
| `GrowNear_Relatorio.docx` / `.pdf` | Relatório consolidado: Capa → Ideia de negócio → Missão/Visão → Proposta de valor → BMC → SWOT → Objetivos do estudo de mercado → Inquérito. Os resultados do inquérito ainda não estão no relatório (estão em `Entrega_2_Plano_Negocio/Analise_Inquerito/`). O BMC entra como imagem (`word/media/image1.png`), exportada do PDF do BMC: ao mudar o BMC, atualizar também a imagem. O PDF exporta-se do Word |
| `GrowNear_Apresentacao.pptx` | Apresentação do Momento 1 (5 min): ideia, proposta de valor, BMC (front stage, depois back stage), SWOT, objetivos do estudo, inquérito. Resultados, hipóteses e implicações não entram no Momento 1. O guião está nas notas do orador |
| `Modelo_Negocio/GrowNear_Missao_Visao.md` | Missão, visão e mantra ("Do quintal para a mesa do vizinho") |
| `Modelo_Negocio/GrowNear_Proposta_Valor.docx` | Declaração de proposta de valor |
| `Modelo_Negocio/GrowNear_Business_Model_Canvas.docx` / `.pdf` | Business Model Canvas (9 blocos) |
| `Modelo_Negocio/GrowNear_SWOT.pdf` / `.png` | Análise SWOT. Cita-se sempre pelo texto do item (ex.: "Risco de fuga à plataforma"), nunca por códigos (decisão de 18/11) |
| `Estudo_Mercado/GrowNear_Objetivos_Estudo_Mercado.md` | Objetivo geral, objetivos específicos OE1–OE8, ficha técnica e hipóteses H1–H6 |
| `Estudo_Mercado/GrowNear_Inquerito_Estrutura_e_Perguntas.md` | Estrutura e perguntas do inquérito (P1–P29), ligadas aos OE |
| `Estudo_Mercado/GrowNear_Inquerito_Forms.gs` | Google Apps Script que cria/atualiza o formulário no Google Forms a partir do `.md` do inquérito |
| `Estudo_Mercado/GrowNear_Inquerito_Respostas.xlsx` / `.csv` | Respostas em bruto exportadas do Google Forms (114 respostas, 08–11/10), sem alterações ao conteúdo |

### `Files/Entrega_2_Plano_Negocio/`

Uma pasta por capítulo do plano de negócio. Os scripts Node leem o CSV em `Entrega_1_Ideia_Estudo_Mercado/Estudo_Mercado/`. Na raiz da pasta ficam só as decisões das semanas 11 e 14 (`GrowNear_Decisoes_Semana_11.html` e `GrowNear_Decisoes_Semana_14.md`, não entregáveis), que atravessam todos os capítulos.

| Ficheiro | Conteúdo |
|---|---|
| `GrowNear_Decisoes_Semana_11.html` | Página de apoio à reunião de 26/11 (não entregável): decisões em aberto de todos os capítulos (PP, Q6, Q25, Q23, Q7, Q30, Q27, Q28, Q29, preço, mensagem, M1–M7, FAP, formato do relatório) com contexto, opções, prós e contras e recomendação, e tarefas T1–T11 com responsável; gera um resumo para colar no Claude |
| `GrowNear_Decisoes_Semana_14.md` | Apoio à reunião da semana 14 (issue #2; não entregável): inflação, reforço de Operações, zonas dos anos 6–10 e 2.ª tranche, com opções, números simulados, recomendação e as decisões de 16/12 |
| `Sumario_Executivo/GrowNear_Sumario_Executivo.md` | Cap. I (rascunho de 14/12; primeiro capítulo do PowerPoint-relatório): texto fechado, números marcados "[#4]" (mudam com o modelo) |
| `Apresentacao_Negocio/GrowNear_Apresentacao_Negocio.md` | Cap. II (revisto a 14/12): ideia, BMC, SWOT (com a explicação dos 2 a 5 € face aos 19,40 €, PP22), empreendedores, motivações, empresa, estado atual, atividades, objetivos, parcerias e ligação Entrega 1 → Entrega 2 (§11, PP9); campos "[a preencher pelo grupo]" |
| `Analise_Inquerito/GrowNear_Analise_Resultados.md` | Análise das respostas: variáveis e escalas, questões de investigação (QI1–QI18), resultados por OE, inferência (IC e testes, incluindo H1–H6), segmentos (OE7) e implicações para o negócio |
| `Analise_Inquerito/GrowNear_Analise_Estatistica.js` | Script Node que calcula a partir do CSV os IC e os testes da §11 da análise (`node GrowNear_Analise_Estatistica.js`) |
| `Estudo_Mercado/GrowNear_Estudo_Mercado.md` | Cap. IV (rascunho de 14/12, issue #7): a análise passada a capítulo, segundo as orientações da UC para a análise estatística. Tem objetivos e método, resultados por OE com a decisão que apoiam, H1–H6, segmentos, ligação Entrega 1 → 2 e passagem para o modelo (§7), limitações, síntese, e figuras e anexos para o PowerPoint-relatório (§10). A análise fica como anexo; números do modelo marcados "[#4]" |
| `Plano_Organizacional/GrowNear_Plano_Organizacional.md` | Plano Organizacional redigido a partir das decisões de 12/11: estrutura, organograma, funções, decisão, gestão de pessoas, recrutamento, pressupostos para o plano financeiro (salários de entrada de mercado por perfil). A §13 tem a história das propostas de 18/11, o que mudou a 20/11 (PP4: os 5 fundadores pagos desde o mês 1; contratações por fases e financiamento por tranches mantêm-se) e a validação da professora a 26/11 (PP28), com o que falta da PP19 e da PP20 |
| `Plano_Organizacional/GrowNear_Plano_Organizacional.html` | Mesmo conteúdo em página: organograma com os perfis de cada equipa, cartões das funções e restantes secções. Abre-se no browser; ao mudar o `.md`, atualizar também o `.html` |
| `Plano_Organizacional/GrowNear_Decisoes_Plano_Organizacional.html` | Página de apoio à reunião de 12/11 (não entregável): decisões D1–D16 para o Plano Organizacional (semana 9), com contexto, opções e recomendação; gera um resumo para colar no Claude |
| `Plano_Producao/GrowNear_Plano_Producao.md` | Plano de Produção / Operacional (Cap. VI no Milestone 02): adaptação dos conceitos a um marketplace (unidade = reserva; CMVMC = 0; sem stock), modelo operacional, cadeia de valor, programa de vendas (do modelo Excel), capacidade, processos do comprador e do produtor, regras de cancelamento e de anúncio (§5.3 e §5.4, decididas a 17/12), abertura de uma zona (§6.1, PP27), custo por reserva, KPI e calendário de implementação com marcos (§9); validado a 26/11 (PP29) |
| `Fluxogramas/GrowNear_Fluxograma_Comprador.drawio` / `.svg`, `Fluxogramas/GrowNear_Fluxograma_Vendedor.drawio` / `.svg` | Fluxogramas dos processos do comprador e do produtor (19/11). Editam-se no draw.io; o `.svg` exporta-se do `.drawio`. "Vendedor" = produtor |
| `Plano_Marketing/GrowNear_Plano_Marketing.md` | Rascunho do Plano de Marketing (18/11, atualizado a 20/11; 20 % da nota): mercado (PESTEL, dimensão da zona), concorrência, SWOT revisitada e objetivos, segmentação e posicionamento, 4P, margem, ponto crítico, previsão de vendas (3 cenários, 10 anos) e orçamento por custo de aquisição; questões M1–M7 |
| `Plano_Financeiro/GrowNear_Plano_Financeiro.md` | Plano Financeiro (Cap. VII no Milestone 02), 3.ª versão (20/11, horizonte de 10 anos): resposta às três perguntas do P8, decisões de 20/11 (PP1–PP9) e de 18/11, VI.1–VI.6 com os números do modelo, fluxos de caixa por atividade (§7), WACC, rácios e comparação com a FAP do IAPMEI (§8.1–§8.3, 26/11), cenários e sensibilidade (§9), compêndio Q1–Q30 (decididas e em aberto; a Q6 tem as variantes de capital próprio de 26/11), perguntas ao professor (§11; §11.1 = respostas de 26/11, PP10–PP32) |
| `Plano_Financeiro/GrowNear_Plano_Financeiro.xlsx` | Modelo financeiro com fórmulas vivas (10 anos, mensal; PP2): folhas Leia_me, Perguntas_Professor (perguntas ao professor PP1–PP9 com as respostas de 19/11 e as decisões de 20/11; PP10–PP32 com as respostas da professora de 26/11 e o próximo passo; notas a laranja nas outras folhas), Resumo, Pressupostos (só se editam as células a azul; cenário ativo 1/2/3), Mensal e Anual (DR, balanço, financiamento, tesouraria, VAL/TIR/payback, ponto crítico; desde 26/11 também fluxos de caixa por atividade, rácios financeiros com alertas do art. 35.º do CSC e dos 15 % da Linha Impulsar, e verificação da taxa pelo WACC, com os dados na secção 10 dos Pressupostos). Os números do `.md` do Financeiro, do Marketing e da Produção vêm daqui: ao mudar um pressuposto, atualizar os `.md` |
| `Plano_Financeiro/GrowNear_Plano_Financeiro.js` | Script Node que calcula a partir do CSV do inquérito os valores que entram nos Pressupostos do Excel (quotas e IC dos cenários, frequência, gasto médio, % que paga na app, taxa e comissão Stripe) e verifica-os (`node GrowNear_Plano_Financeiro.js`) |

Página com os gráficos da análise (privada; partilhar no menu Share): https://claude.ai/artifact/RGzz4j5PXWpg6aCHwVu8jy

## Convenções

- **Pastas:** cada ficheiro fica na pasta da entrega a que pertence (ver Estrutura); o desenho do inquérito e as respostas ficam em `Entrega_1_Ideia_Estudo_Mercado/Estudo_Mercado/`, a análise em `Entrega_2_Plano_Negocio/Analise_Inquerito/`. Um novo capítulo do plano de negócio ganha a sua pasta em `Entrega_2_Plano_Negocio/`. Nomes de pastas sem prefixo, palavras separadas por `_`, sem acentos.
- **Nomes de ficheiros em `Files/`:** `GrowNear_<Tema>.<ext>` — prefixo `GrowNear_`, palavras com inicial maiúscula separadas por `_`, sem acentos, sem espaços, sem números de ordem. Versões do mesmo documento noutro formato partilham o nome base (`GrowNear_SWOT.pdf` + `GrowNear_SWOT.png`).
- Ao renomear, atualizar as referências cruzadas: os `.md` referem-se entre si e o `.gs` refere o `.md` do inquérito.
- O inquérito tem **29 perguntas (P1–P29)**: a antiga P9 ("fator mais importante") foi retirada a 08/10 e as seguintes renumeradas. O `.gs` reflete o formulário real; o `.md` do inquérito e o dos objetivos usam a mesma numeração. Qualquer alteração ao inquérito tem de ser feita nos dois (numeração, textos, valor da taxa em `TAXA_P14`).
- **Taxa de serviço (decisão do grupo):** paga pelo comprador na app, no momento da reserva. O produto paga-se na app ou ao produtor na recolha, à escolha do comprador (decisão de 05/11). Vender é grátis. **Valor decidido a 12/11 (D16): 0,50 € + 5 % do valor reservado** (1,00 € numa encomenda de 10 €), a proposta testada no inquérito, **com IVA incluído** (Q4, decidida a 18/11). O BMC, a proposta de valor e o relatório indicam o valor desde 14/12.
- **Decisões de 18/11** (reunião de trabalho; registadas no `GrowNear_Plano_Financeiro.md` §1.1): lançamento no mês 7 (julho do ano 1); previsão com 3 cenários e descontos à intenção declarada; zona de lançamento proposta: Águas Santas (Maia); pagamento do produto na app mantém-se. As alterações à D3/D10 e ao financiamento são **propostas** (Plano Organizacional §13) até os sócios as aprovarem.
- **Respostas do professor (19/11) e decisões de 20/11** (folha Perguntas_Professor do Excel; na `main` desde 26/11): horizonte de 10 anos; taxa de atualização de 9 %; os 5 fundadores com salário desde o mês 1 (substitui as propostas P1/P2 de 18/11); conversão 1 na referência e no otimista, 0,75 no pessimista; MVP como ativo intangível; zonas 1/4/8/12/16 e GrowNear Pro a 10 % desde o mês 13; apoios Empreende XXI e +Emprego; empréstimo da Linha Impulsar Portugal (150 k€) e 2.ª tranche de 455 k€ no mês 15.
- **Respostas da professora (26/11; PP10–PP32 no Excel e no Plano Financeiro §11.1):** entrega-se **um só PowerPoint grande** que faz de relatório (I–VIII, P1 + P2), com o Excel em anexo; sem Word e sem a FAP. A apresentação de 10 min usa um PowerPoint mais sucinto, que não se entrega. O Plano Organizacional e o Operacional estão validados (PP28, PP29). O plano tem de atingir o breakeven antes do ano 10 (não precisa de cobrir a dívida toda) e incluir inflação e TSU. Crescer também nos anos 6–10, Operações mais realista e estratégia de expansão: decidido a 16/12 (ponto seguinte).
- **Decisões de 16/12** (registadas em `GrowNear_Decisoes_Semana_14.md`; ainda não estão no Excel, issue #4): inflação de 2 % ao ano em preços, salários, FSE e parte fixa da taxa; Operações com 1 pessoa por cada 750 produtores ou 30 contactos por dia útil; +2 zonas por ano nos anos 6–10 (16 → 26); 2.ª tranche de 650 k€ no mês 12 (prestações suplementares ou prémio de emissão), com o marco 2 antecipado para o mês 12; CEO sem parte variável; mensagem final "viável sob condições"; o Empreende XXI mantém-se no modelo.
- **Decisões de 17/12:** cancelamentos com o produto pago na app (Produção §5.3), gama e regras de anúncio (Produção §5.4) e regra da fase 3 com custo completo e zonas novas (Organizacional §13.4; falta no Excel, issue #4).
- Regras do inquérito (ver `GrowNear_Inquerito_Estrutura_e_Perguntas.md` §1): só perguntas fechadas, resposta única, escalas 1–5, sem pergunta-filtro, todas obrigatórias.
- `.docx`/`.pdf`/`.png` são editados fora daqui (Word/Canva). Para ler `.docx`: `unzip -p f.docx word/document.xml`; para `.pdf`: `pdftotext` (disponível no Git Bash).
- Há Python 3.13 com `openpyxl` (ler o `.xlsx`); o `pywin32` não está instalado: controlar o Excel por COM a partir do PowerShell (`New-Object -ComObject Excel.Application`); os scripts dos `.js` continuam em Node. Para alterar a estrutura do modelo do Plano Financeiro, usar o Excel por COM (as referências ajustam-se ao inserir linhas/colunas e os valores ficam calculados); o `openpyxl` grava sem valores calculados. O Excel por COM abre em modo R1C1: definir nomes com `Range.Name` ou `RefersToR1C1`, pôr o cálculo em manual durante edições longas e garantir `Quit()` no fim. Se os valores não aparecerem ao abrir, F9 recalcula.

## Apps Script

Não corre localmente. Colar em script.google.com e executar `criarInquerito` (só uma vez — cria um formulário novo) ou `atualizarFormulario` (aplica alterações ao formulário existente, `FORM_ID`). Instruções completas no cabeçalho do `.gs`.
