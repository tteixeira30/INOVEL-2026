# GrowNear — Plano de Produção (Plano Operacional)

> Base: slides "The Production Plan" (Capítulo V; `Inovel.Context/Production_Plan (1).pptx`) e "The Organisational Operating Model" (P7; `Inovel.Context/INOVEL_P7_Organizational_Operating_Model_EN.pptx`). As notas do orador das duas apresentações estão vazias.
> Liga-se ao BMC (atividades, recursos, custos), ao Plano Organizacional (`GrowNear_Plano_Organizacional.md`: funções, decisões D1–D16), à análise do inquérito (`Analise_Inquerito/GrowNear_Analise_Resultados.md`) e alimenta o Plano Financeiro (`GrowNear_Plano_Financeiro.md`).
> Os números da §3, §4.1, §7, §8 e §9 vêm do modelo `GrowNear_Plano_Financeiro.xlsx` de 17/12 (cenário de referência, 10 anos, em euros correntes), com as decisões de 18/11, 20/11 (respostas do professor, PP1–PP9), 16/12 e 17/12. **A 26/11 a professora validou este plano** (PP29: a reserva como unidade, CMVMC = 0 e os fluxogramas) e pediu Operações mais realista (PP19), crescimento nos anos 6–10 (PP20), uma estratégia de expansão (PP27) e inflação (PP17). Tudo isto já está no modelo e neste plano: o reforço de Operações na §4.1 e a abertura de zonas na §6.1. Os valores marcados **[Pressuposto — validar com o grupo]** não vêm do repositório; as questões **Q1, Q2, …** estão no compêndio (`GrowNear_Plano_Financeiro.md`, §10).
> Numeração do capítulo: decidida a 18/11 (Q21). No plano de negócio é o capítulo VI, "Plano Operacional (Plano de Produção)", pela numeração do Milestone 02.

## 0. O que o material pede e como se adapta à GrowNear

A GrowNear não fabrica nem vende produtos: é uma plataforma que liga produtores a compradores. O que a GrowNear "produz" é o **serviço da plataforma**: cada **reserva** concluída (descoberta no mapa, reserva, cobrança da taxa, recolha, avaliação). A unidade de produção é, por isso, a **reserva**.

| Conceito dos slides | O que pedem | Equivalente na GrowNear |
|---|---|---|
| Programa de vendas (Production Plan, slide 3) | Partir da previsão de vendas do plano de marketing | Reservas por ano e por zona (§3). Vêm da previsão do Plano de Marketing (§6.3), calculada no modelo Excel |
| Quantidades a produzir | O que é preciso fazer para cumprir as vendas | Reservas a processar e a capacidade que exigem: produtores ativos, pontos de recolha, contactos de apoio (§4). A plataforma é automática: o limite está na **oferta** e no **apoio**, não em máquinas |
| Stocks de matérias-primas e de produto acabado | Níveis de stock | A GrowNear **não tem stock** (SWOT, forças: "Modelo leve: sem stock nem armazém"). O "stock" é a **oferta ativa** dos produtores (anúncios com quantidade disponível); o que se gere é a rutura (falta de produto) e o desperdício (produto não reservado) (§4) |
| Processos de produção | Como se transformam entradas em produto | Processos ponta a ponta do comprador e do produtor (§5) e sub-processos por atividade (§6) |
| Custo de produção por unidade | Custo de cada unidade | **Custo por reserva**: custo de pagamento por reserva (variável) + custos fixos repartidos pelas reservas (§7) |
| CMVMC (Plano Financeiro, DR) | Custo das mercadorias vendidas | **Zero.** A GrowNear não compra nem revende produtos; o valor do produto é do produtor e não é receita da GrowNear. A receita é só a taxa de serviço. Os custos variáveis (comissões de pagamento, nuvem, mapas) vão para FSE |
| Logística e distribuição (P7, slide 10) | Receber, armazenar, preparar, expedir, entregar | **Não há entrega ao domicílio.** O produtor prepara a encomenda; o comprador recolhe em casa do produtor ou num ponto de recolha. A GrowNear gere a rede de pontos de recolha e a coordenação da recolha (§6) |
| OTIF (entregas a tempo e completas) | Indicador de serviço | **Taxa de recolha concluída** e **reservas canceladas por falta de produto** (§8) |
| Defeitos / refugo | Indicador de qualidade | Reclamações e reembolsos por 100 reservas; nota média das avaliações (§8) |
| Lead time de produção | Indicador de fluxo | Tempo da reserva à recolha; tempo de resposta do produtor (§8) |

## 1. Modelo operacional

O P7 define o modelo operacional como a ligação entre a estratégia e a execução, em quatro componentes.

| Componente | Pergunta | GrowNear |
|---|---|---|
| Processos | Que trabalho se faz? | Anunciar, descobrir, reservar, cobrar a taxa, recolher, avaliar; captar produtores e pontos de recolha; apoio e reembolsos (§5, §6) |
| Pessoas | Quem responde? | 5 funções do Plano Organizacional (§5.1): CEO / Gerente; CTO / Tecnologia; Marketing e Crescimento; Operações e Comunidade; Finanças e Administração. Os 5 fundadores são pagos desde o mês 1 (PP4, decidido a 20/11; validado a 26/11, PP28) |
| Tecnologia | Que ferramentas e dados? | App iOS e Android desenvolvida dentro de casa (D6), nuvem (AWS / Azure), mapas (Google Maps / OpenStreetMap), pagamentos (Stripe / MB Way), FAQ e *chatbot* (D8) — BMC, parceiros e recursos-chave |
| Governação | Como se decide? | Responsável de cada área no dia a dia; CEO entre áreas; sócios por maioria no orçamento e na abertura de zonas; reunião semanal de indicadores e mensal de sócios (Plano Organizacional §6) |

Estratégia que o modelo serve (Plano Organizacional §1–§2): "oferta primeiro, zona a zona"; operação leve e automatizada; confiança como prioridade.

## 2. Cadeia de valor

Atividades primárias (P7, slides 4 e 6) adaptadas a um marketplace, com o responsável no Plano Organizacional.

| Atividade primária (P7) | Na GrowNear | Responsável |
|---|---|---|
| Desenvolver produtos | Desenvolver e manter a app: mapa, reservas, pagamentos, avaliações, alertas | CTO / Tecnologia |
| Desenvolver marketing | Previsão da procura, preço (taxa D16), posicionamento ("frescura, perto de si"), campanhas, programa "convida um vizinho" | Marketing e Crescimento |
| Vender | Captar e ativar os **dois lados**: compradores (Marketing e Crescimento) e produtores, zona a zona (Operações e Comunidade) | Marketing e Crescimento; Operações e Comunidade |
| Produzir | **Operar a plataforma:** publicação e moderação de anúncios, reserva, cobrança da taxa, notificações. Maioritariamente automático | CTO / Tecnologia (sistema); Operações e Comunidade (moderação) |
| Logística e distribuição | Rede de **pontos de recolha** (cafés, mercearias, mercados) e coordenação da recolha. Sem transporte nem armazém | Operações e Comunidade |
| Servir clientes | Apoio (FAQ, *chatbot*, fundadores), conflitos, reembolsos, avaliações | Operações e Comunidade |

| Atividade de suporte (P7, slide 11) | Na GrowNear | Responsável |
|---|---|---|
| Infraestrutura | Trabalho remoto + *coworking* (D14); administração geral | CEO / Gerente |
| Finanças | Orçamento, tesouraria, empréstimo, faturação da taxa, contabilista externo | Finanças e Administração |
| Pessoas | Recrutamento, contratos, Segurança Social, seguros, HSST, formação (Plano Organizacional §7–§9) | Finanças e Administração (processos); CEO + líder da equipa (escolha) |
| Jurídico | Termos de uso, RGPD, regras fiscais da plataforma e dos vendedores, regras de segurança alimentar dos anúncios | Finanças e Administração; CTO (RGPD técnico) |
| Planeamento e controlo | Orçamento anual, indicadores, abertura de zonas | CEO / Gerente + Finanças e Administração; aprovação pelos sócios |
| Aprovisionamento | Contratar serviços: nuvem, mapas, pagamentos, *coworking*, contabilista | CTO (serviços técnicos); Finanças e Administração (contratos) |
| TI e sistemas | Infraestrutura, segurança, dados e relatórios de indicadores | CTO / Tecnologia |

**Margem.** A margem da GrowNear é a taxa de serviço menos o custo de pagamento por reserva e os custos fixos (§7). Vender é grátis: o produtor não gera receita direta, mas sem ele não há reservas.

## 3. Programa de vendas

**Origem.** O Plano de Produção parte da previsão de vendas do plano de marketing (slides 3 e 5). A previsão está no rascunho do Plano de Marketing (`GrowNear_Plano_Marketing.md`, §6.3) e é calculada mês a mês no modelo `GrowNear_Plano_Financeiro.xlsx` (folha Mensal). Substitui a previsão mínima da 1.ª versão deste plano (decisão de 18/11).

**Derivação, por zona e por mês:**
- compradores ativos = agregados da zona × quota × conversão da intenção × adoção da zona;
- procura no pico = compradores × reservas declaradas por mês × desconto da frequência;
- oferta no pico = produtores captados × reservas por produtor;
- **reservas = mínimo entre procura e oferta × sazonalidade do mês.**

| Parâmetro | Valor | Origem |
|---|---|---|
| Lançamento aos compradores | Mês 7 (julho do ano 1); captação de produtores nos meses 5–6 | Decisão de 18/11 (§9) |
| Horizonte | 10 anos (120 meses), com crescimento em todos: +2 zonas por ano nos anos 6–10, até 26 (decidido a 16/12; §6.1) | PP2 (20/11); PP20 (26/11) |
| Agregados por zona | 10 517 (Águas Santas, Maia; 2,53 pessoas por agregado) | INE, Censos 2021 (indicador 0012457), confirmado a 13/12; proposta de 18/11 (Q2) |
| Zonas abertas | **1 / 4 / 8 / 12 / 16** nos anos 1–5 e **18 / 20 / 22 / 24 / 26** nos anos 6–10; as novas abrem em abril (meses 16, 28, 40, 52, 64, 76, 88, 100 e 112), com captação de produtores 2 meses antes | PP1, decidido a 20/11; PP20, decidido a 16/12. A proposta de 18/11 era 1 / 3 / 5 / 7 / 9; a 20/11 passou a 1 / 4 / 8 / 12 / 16 para aproximar a receita dos gastos |
| Quota na maturidade | 9,2 % / **15,9 %** / 45,1 % (pessimista / referência / otimista) | Análise §11.1 |
| Conversão da intenção e desconto da frequência | **1 e 1** na referência e no otimista; 0,75 e 0,75 no pessimista | PP5; decidido a 20/11. Até 20/11 eram 0,75 e 0,75 em todos os cenários (a intenção declarada sobrestima o uso; Análise §14) |
| Reservas declaradas por comprador e por mês | 3,44 (entusiastas) / 3,10 (núcleo) | P21; `GrowNear_Plano_Financeiro.js` |
| Adoção da zona | Linear até à maturidade aos 30 meses (≈ 22 % / 62 % / 96 % da quota nos anos 1–3 da zona) | **[Pressuposto]** (Q3) |
| Sazonalidade | Pico de junho a setembro; inverno a 0,4 do pico; média anual de 0,725 (soma dos 12 meses: 8,7) | **[Pressuposto]** (SWOT: "Oferta irregular e sazonal") |
| Produtores na maturidade | 1,5 % / **2 %** / 3 % dos agregados; captação 2 meses antes da abertura; maturidade aos 18 meses | **[Pressuposto sem dados]** (Q17): o inquérito só ouviu compradores. Ver §3.1 |
| Reservas por produtor ativo no pico | 15 por mês | **[Pressuposto sem dados]** (Q17). Ver §3.1 |
| Cancelamentos pelo produtor | 5 % (taxa devolvida) | Q15, decidida a 18/11 |
| Gasto por encomenda / taxa por reserva | 19,40 € / 1,47 € com IVA (1,20 € sem IVA), a preços do ano 1. Com inflação de 2 % ao ano: 21,00 € / 1,59 € no ano 5 e 23,18 € / 1,76 € no ano 10 | Análise §11.1; D16; Q4; PP17 |
| GrowNear Pro | 5 € por mês (com IVA); 10 % dos produtores ativos; desde o mês 13 | PP1; decidido a 20/11. Era 5 % desde o mês 25. Preço sem base **[Pressuposto]** |

**Resultado (cenário de referência):**

| Ano | Zonas (fim do ano) | Compradores ativos (fim do ano) | Produtores captados (fim do ano) | Reservas no ano | Reservas por mês (com a app lançada) | Meses limitados pela oferta | Taxas sem IVA | GrowNear Pro sem IVA |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | 334 | 93 | 2 799 | 467 | 0 | 3 178 € | 0 € |
| 2 | 4 | 2 508 | 596 | 41 091 | 3 424 | 0 | 47 587 € | 1 351 € |
| 3 | 8 | 7 190 | 1 356 | 137 476 | 11 456 | 6 | 162 392 € | 3 924 € |
| 4 | 12 | 13 378 | 2 197 | 246 939 | 20 578 | 12 | 297 527 € | 7 102 € |
| 5 | 16 | 20 066 | 3 038 | 356 737 | 29 728 | 12 | 438 414 € | 10 465 € |
| 6 | 18 | 25 752 | 3 623 | 448 831 | 37 403 | 12 | 562 625 € | 13 429 € |
| 7 | 20 | 30 100 | 4 043 | 507 761 | 42 313 | 12 | 649 226 € | 15 497 € |
| 8 | 22 | 33 444 | 4 464 | 562 660 | 46 888 | 12 | 733 808 € | 17 515 € |
| 9 | 24 | 36 788 | 4 885 | 617 558 | 51 463 | 12 | 821 514 € | 19 609 € |
| 10 | 26 | 40 133 | 5 305 | 672 457 | 56 038 | 12 | 912 435 € | 21 779 € |

Pessimista: 911 / 13 374 / 47 773 / 103 865 / 167 628 reservas nos anos 1–5 e 377 006 no ano 10; **nunca é limitado pela oferta** (a procura, com os descontos de 0,75, fica abaixo de 1,5 % de produtores × 15). Otimista: 5 993 / 73 295 / 208 736 / 370 409 / 535 105 reservas nos anos 1–5 e 1 008 685 no ano 10; **limitado pela oferta desde o ano 1** (4 meses no ano 1, 11 no ano 2, todos a partir do ano 3).

**Diferença face às versões anteriores.** A 1.ª versão deste plano dava 16 416 / 72 230 / 170 726 reservas nos anos 1–3 (sem lançamento no mês 7, sem sazonalidade no volume e sem teto pela oferta). A versão de 18/11, com os descontos de 0,75 e menos zonas, dava 1 595 / 19 665 / 61 114 / 118 208 / 175 237 nos anos 1–5. A de 20/11, sem descontos e com as 16 zonas, dava 2 836 / 41 622 / 139 252 / 250 128 / 361 343 e parava em 444 861 por ano a partir do ano 7. Nesta versão os anos 1–5 descem ≈ 1 % (10 517 agregados por zona, em vez de 10 653) e os anos 6–10 crescem com as zonas novas.

**Compradores ativos.** A linha "Compradores ativos" do modelo é a procura potencial e não está limitada pela oferta: no fim do ano 10 há 40 133 compradores, mas a oferta só serve ≈ 23 100 (79 579 reservas no pico ÷ 3,44). Desde a correção de 20/11, o modelo só paga a aquisição dos compradores que a oferta consegue servir no pico.

**Sazonalidade.** Já está no volume e no perfil mensal (folha Mensal), que alimenta o orçamento de tesouraria (Plano Financeiro, §7). O lançamento em julho aproveita o pico da época.

### 3.1 O peso do pressuposto dos produtores (Q17)

O inquérito mediu a procura (quota, frequência, gasto), mas **não há dados sobre a oferta**: a percentagem de agregados que serão produtores ativos (2 %) e as reservas que cada um consegue servir no pico (15 por mês) são pressupostos sem base (Análise §14; Q17). No cenário de referência, são estes dois números, e não o inquérito, que determinam as reservas a partir do ano 3.

- **A oferta é o limite a partir do mês 31** (julho do ano 3) e em todos os meses a partir do ano 4. No fim do ano 10, a procura no pico é de 138 057 reservas por mês e a oferta de 79 579 (5 305 produtores × 15): a procura fica 73 % acima do que os produtores conseguem servir.
- **As reservas são produtores × 15 × 8,7** (soma da sazonalidade). Com as 26 zonas maduras seriam ≈ 5 469 × 15 × 8,7 ≈ 714 mil por ano; no ano 10 são 672 457, porque as últimas zonas ainda estão a crescer. A quota de 15,9 % e a retirada dos descontos (PP5) contam só nos anos 1–3.
- **A diferença entre a referência e o otimista no ano 10 é só a dos produtores**: 1 008 685 ÷ 672 457 = 1,5 = 3 % ÷ 2 %. A quota de 45,1 % do otimista não chega a ser usada.
- **O ano do *breakeven* depende deste pressuposto** (corrido no modelo, o resto igual):

  | Produtores (% dos agregados) | *Breakeven* | Resultado do ano 10 |
  |---|---|---|
  | 3 % | Ano 6 | +129 k€ |
  | **2 % (referência)** | **Ano 7** | **+76 k€** |
  | 1,8 % | Ano 8 | +40 k€ |
  | 1,7 % | Ano 9 | +33 k€ |
  | 1,6 % | Ano 10 | +13 k€ |
  | 1,5 % | Não chega em 10 anos | −2 k€ |

- **As 15 reservas por produtor são ainda mais sensíveis**, porque menos reservas por produtor não reduzem a equipa de Operações, que se mede pelos produtores: com 14 o *breakeven* passa para o ano 8, com 13 para o ano 10 e com 12 não chega.

**Consequência para o plano.** O risco principal do programa de vendas não é a procura, é a oferta: confirma a estratégia "oferta primeiro, zona a zona" e a SWOT ("Oferta irregular e sazonal"). Antes do plano final, o grupo deve validar os dois números com entrevistas a produtores (Q17). Na operação, mede-se com dois KPI (§8): produtores ativos por zona e reservas por produtor ativo no pico. O marco 2 (§9) só mede a captação de produtores, não as reservas que cada um serve.

## 4. Quantidades a "produzir" e "stocks"

### 4.1 Capacidade necessária

A app processa reservas sem limite prático. O que tem de crescer com as reservas é a **oferta** (produtores e pontos de recolha) e o **apoio**.

| Recurso | Fórmula | Ano 1 | Ano 2 | Ano 3 | Ano 5 | Ano 10 | Origem do rácio |
|---|---|---|---|---|---|---|---|
| Reservas a processar por mês (com a app lançada) | Programa de vendas (§3) | 467 | 3 424 | 11 456 | 29 728 | 56 038 | §3 |
| Produtores captados (fim do ano) | Agregados × 2 % × captação da zona | 93 | 596 | 1 356 | 3 038 | 5 305 | **[Pressuposto sem dados]** (Q17; §3.1) |
| Procura no pico ÷ oferta no pico (dezembro) | Compradores × 3,44 ÷ (produtores × 15) | 0,82 | 0,97 | 1,22 | 1,51 | 1,73 | Acima de 1, a oferta limita as reservas (§3.1) |
| Contactos de apoio humano por dia útil (máximo do ano) | 5 % das reservas ÷ 21 dias úteis | 1,5 | 15 | 43 | 104 | 187 | **[Pressuposto]** (Q18) |
| Pontos de recolha (fim do ano) | 3 por zona aberta | 3 | 12 | 24 | 48 | 78 | **[Pressuposto]**; 44 % preferem o ponto de recolha (Análise §7) |
| Pessoas em Operações e Comunidade (fim do ano) | 1 por 750 produtores ou 30 contactos por dia útil, o que der mais; inclui o responsável | 1 | 1 | 2 | 4 | 8 | Decidido a 16/12 (PP19) |
| Pessoas pagas pela empresa (fim do ano) | 5 fundadores + assistentes (Plano Organizacional §5.3) | 5 | 5 | 6 | 8 | 12 | As contratações da D10 (fase 3) não entram em 10 anos |

**Regra de Operações (PP19).** A professora pediu um plano **mais realista**, em vez de menos pessoas e mais lucro. No modelo de 20/11 havia só um assistente, por mais que o volume crescesse: nos anos 6–10 cada uma das 2 pessoas teria ≈ 1 700 produtores e ≈ 61 contactos por dia útil. Decisão de 16/12: a equipa passa a ter **1 pessoa por cada 750 produtores captados ou 30 contactos humanos por dia útil**, o que der mais pessoas. O responsável de Operações conta, a equipa não desce e a regra verifica-se todos os meses no modelo. Substitui os limites da Q18 (500 e 20).

| | Ano 3 | Ano 5 | Ano 7 | Ano 10 |
|---|---|---|---|---|
| Produtores captados (fim do ano) | 1 356 | 3 038 | 4 043 | 5 305 |
| Contactos por dia útil no pico | 43 | 104 | 142 | 187 |
| Pessoas pedidas pelos produtores (÷ 750) | 2 | 5 | 6 | 8 |
| Pessoas pedidas pelos contactos (÷ 30) | 2 | 4 | 5 | 7 |
| **Pessoas em Operações no modelo (fim do ano)** | **2** | **4** (a 5.ª entra em janeiro do ano 6) | **6** | **8** |

- **Entradas:** meses 28, 40, 51, 61, 77, 99 e 119. Pessimista: 1.º assistente no mês 31 e 6 pessoas em Operações no ano 10; otimista: mês 23 e 11 pessoas.
- **Quem manda são os produtores**, iguais todo o ano. Por isso os contratos sazonais de verão quase não poupam.
- **Custo:** cada assistente custa ≈ 19 400 € por ano a preços do ano 1 (1 000 € × 14 × (1 + 23,75 % TSU + 1 % seguro) + 1 440 € de benefícios + 500 € de formação), sem *coworking*, software nem computador.
- **Efeito no plano:** o *breakeven* chega no ano 7. Com 500 produtores por pessoa não chegava em 10 anos; com 1 000 chegava no ano 6 (Plano Financeiro, §9).
- **O que torna o rácio possível:** FAQ, *chatbot*, regras claras na app e embaixadores que acompanham os produtores da sua zona. É um pressuposto a medir no arranque (§8, contactos por 100 reservas).

**Ligação ao Plano Organizacional.** Até ao mês 27 o apoio e a captação são do responsável de Operações, ajudado a tempo parcial pelos outros fundadores e, a partir do ano 2, pelos embaixadores. Os assistentes entram depois pela regra acima (Plano Organizacional §5.3).

**Estrangulamento.** A capacidade de apoio é o primeiro limite operacional. Revê-se em cada abertura de zonas (§6.1), a começar no marco 3 (mês 27; Plano Financeiro, §6): o primeiro assistente entra no mês seguinte, com as zonas do ano 3.

### 4.2 Stocks

A GrowNear não compra, não armazena e não é dona do produto. O equivalente aos stocks é a **oferta ativa**:

| Stock industrial | Equivalente | Como se gere | Indicador (§8) |
|---|---|---|---|
| Produto acabado em armazém | Unidades anunciadas e ainda não reservadas, em casa de cada produtor | Anúncio com quantidade e prazo de validade; o anúncio expira sozinho | Taxa de escoamento da oferta |
| Rutura de stock | Produto procurado sem oferta na zona | Sugerir alternativas disponíveis (27 % aceitam; Análise §9); alerta "avisem-me" como secundário (12 %) | Pesquisas sem resultado; reservas canceladas por falta de produto |
| Stock em trânsito | Encomenda preparada à espera de recolha (em casa do produtor ou no ponto) | Janela de recolha na reserva; lembrete ao comprador | Taxa de recolha concluída |

## 5. Processos ponta a ponta

O P7 (slide 5) descreve seis passos, da necessidade do cliente ao valor entregue, com três fluxos.

| Passo (P7) | GrowNear |
|---|---|
| 1. Compreender as necessidades | Inquérito (feito); dados de pesquisa e reservas na app; avaliações |
| 2. Desenhar a oferta | Funcionalidades da app; regras de anúncio; taxa e valor mínimo |
| 3. Planear e aprovisionar | Escolher a zona; captar produtores e pontos de recolha antes de abrir aos compradores ("oferta primeiro") |
| 4. Produzir / entregar | O produtor anuncia e prepara; a plataforma faz a correspondência e a reserva |
| 5. Vender e cumprir encomendas | Reserva, cobrança da taxa, recolha, pagamento do produto |
| 6. Apoiar e aprender | Apoio, reembolsos, avaliações, indicadores semanais |

| Fluxo (P7) | GrowNear |
|---|---|
| Informação | Anúncios, pesquisas no mapa, reservas, estado da reserva, avaliações, indicadores |
| Material / serviço | O produto vai **do produtor para o comprador**, diretamente ou através de um ponto de recolha. A GrowNear nunca toca no produto |
| Financeiro | **Taxa** (0,50 € + 5 %): do comprador para a GrowNear, na app, no momento da reserva. **Produto**: do comprador para o produtor, na app (a GrowNear recebe por conta do produtor e transfere) ou diretamente ao produtor na recolha, à escolha do comprador |

### 5.1 Processo do produtor (lado da oferta)

| # | Passo | Entrada | Saída | Responsável | Interfaces |
|---|---|---|---|---|---|
| PR1 | Conhecer a GrowNear | Sessões com juntas, cooperativas, feiras; embaixadores (ano 2+) | Produtor interessado | Operações e Comunidade | Marketing (materiais); CEO (parcerias) |
| PR2 | Registar-se e criar o perfil | Dados, localização, forma de receber | Perfil validado | Operações e Comunidade (ajuda presencial aos primeiros; BMC); app | Finanças e Administração (dados para o pagamento) |
| PR3 | Publicar um anúncio | Produto, quantidade, preço, fotografia, janela e local de recolha (casa ou ponto) | Anúncio ativo no mapa | Produtor; moderação: Operações e Comunidade | Regras de anúncio (jurídico) |
| PR4 | Receber e confirmar a reserva | Notificação da reserva | Reserva confirmada ou recusada | Produtor; app | Comprador (CO3) |
| PR5 | Preparar e disponibilizar | Reserva confirmada | Encomenda em casa ou deixada no ponto de recolha | Produtor | Ponto de recolha |
| PR6 | Receber o pagamento | Recolha confirmada | Valor do produto: transferido pela app ou recebido na recolha | Finanças e Administração (pagamentos na app); produtor | Stripe / MB Way |
| PR7 | Ser avaliado e voltar a anunciar | Avaliação do comprador | Reputação; novo anúncio | App | Marketing (alertas sazonais) |

### 5.2 Processo do comprador (lado da procura)

| # | Passo | Entrada | Saída | Responsável | Interfaces |
|---|---|---|---|---|---|
| CO1 | Conhecer e instalar | Redes sociais, juntas, "convida um vizinho" | Comprador registado | Marketing e Crescimento | Operações (pontos de recolha como montra) |
| CO2 | Descobrir no mapa | Localização; raio de 10 minutos por omissão (Análise §7) | Lista de produtos perto de casa | App (CTO) | Oferta ativa (PR3) |
| CO3 | Reservar e pagar a taxa | Produto, quantidade, forma de recolha, forma de pagamento do produto | Reserva com taxa cobrada na app; código de recolha | App (CTO); faturação da taxa: Finanças e Administração | Produtor (PR4) |
| CO4 | Recolher | Código, janela de recolha | Recolha confirmada na app | Comprador; produtor ou ponto de recolha | Operações (pontos de recolha) |
| CO5 | Pagar o produto, se não pagou na app | Valor da reserva | Produtor pago | Comprador → produtor | Num ponto de recolha: na app ou por MB WAY direto ao produtor; o parceiro não recebe dinheiro (Q16, decidida a 18/11) |
| CO6 | Avaliar | Experiência | Avaliação visível | App | Moderação |

### 5.3 Exceções (onde a confiança se ganha ou se perde)

| Situação | Tratamento | Responsável | Estado |
|---|---|---|---|
| Produtor cancela ou não tem o produto | Reserva cancelada; sugerir alternativas na zona; **taxa devolvida** | App; Operações e Comunidade | Decidido a 18/11 (Q15) |
| Comprador não recolhe | Lembrete antes do fim da janela; reserva expira; o produtor volta a anunciar; **taxa retida** | App | Decidido a 18/11 (Q15) |
| Produto com problema (qualidade, quantidade) | Reclamação na app; reembolso garantido para compras pagas na app (BMC, relação com clientes). A GrowNear reembolsa e desconta ao produtor quando a falha é dele; a transferência ao produtor só se faz depois da recolha confirmada | Operações e Comunidade; Finanças e Administração (reembolso) | Decidido a 18/11 (Q19, Q11); custo no modelo |
| Anúncio impróprio ou risco alimentar | Moderação e remoção; regras de anúncio (SWOT, ameaças: "Um caso de intoxicação afeta a marca") | Operações e Comunidade | Decidido a 17/12 (regras na §5.4) |
| Combinar fora da app (30 %; Análise §8) | Razões para ficar: reembolso, avaliações, histórico, alertas | Marketing e Crescimento; Operações e Comunidade | Decidido (Análise §15) |
| Produtor cancela (ou falta à recolha) e o comprador já pagou o produto na app | Devolver a taxa e o valor do produto, na totalidade. O produtor ainda não recebeu nada, porque a transferência só se faz depois da recolha | App; Finanças e Administração | Decidido a 17/12 |
| Comprador cancela até 24 h antes do início da janela de recolha | Taxa retida; valor do produto devolvido, se foi pago na app. O produtor volta a anunciar | App; Finanças e Administração | Decidido a 17/12 |
| Comprador cancela a menos de 24 h da janela, ou não recolhe, tendo pago o produto na app | Taxa retida; valor do produto pago ao produtor, que preparou a encomenda. O produtor fica com o produto, mas não volta a anunciar essa encomenda | App; Finanças e Administração | Decidido a 17/12 |

Notas às decisões de 17/12:

- **Princípio:** quem falha suporta o custo. Se falha o produtor, o comprador recupera tudo; se falha o comprador, o produtor não perde a encomenda que preparou.
- **Quem paga na recolha** e não aparece perde só a taxa (Q15); o produtor volta a anunciar. A app não tem como cobrar o produto.
- **Exceção à Q11:** quando o comprador não recolhe, a transferência ao produtor faz-se sem recolha confirmada. Para evitar abusos, o comprador tem 48 h depois do fim da janela para reclamar (por exemplo, se o produtor não estava em casa).
- **O modelo não inclui** o custo destas devoluções do produto: a comissão da Stripe sobre o valor devolvido, se não for recuperável (a confirmar na tarifa).
- As regras estão nos dois fluxogramas e no Plano de Marketing §5.2. Falta passá-las aos termos de uso (mês 5, §9).

Os fluxogramas `Fluxogramas/GrowNear_Fluxograma_Comprador` e `GrowNear_Fluxograma_Vendedor` (lado do produtor) representam a §5.2 e a §5.1 a partir da reserva e do anúncio; não incluem os passos CO1–CO2 nem PR1–PR2.

### 5.4 Regras de anúncio e segurança alimentar (decidido a 17/12)

Respondem à ameaça da SWOT "Um caso de intoxicação afeta a marca". A base é a [Portaria n.º 74/2014](https://www.dgav.pt/wp-content/uploads/2021/02/portaria-74_2014.pdf), que regula a venda direta de pequenas quantidades pelo produtor, e as [páginas da DGAV](https://www.dgav.pt/alimentos/conteudo/generos-alimenticios/iniciar-uma-empresa-alimentar/comercializacao-de-pequenas-quantidades/). As regras vão além da lei nalguns pontos, por prudência; o enquadramento legal tem de ser validado por um jurista antes do lançamento (mês 5, §9).

**O que se pode anunciar**

| Produto | Regra na GrowNear | Base |
|---|---|---|
| Fruta, legumes e ervas frescas | Aceites no lançamento, sem transformação | Produção primária; confirmar com a DGAV se é preciso algum registo |
| Ovos | Aceites com comprovativo do registo na DGAV; até 350 por semana e até 50 galinhas | [DGAV, ovos](https://www.dgav.pt/alimentos/conteudo/generos-alimenticios/iniciar-uma-empresa-alimentar/comercializacao-de-pequenas-quantidades/ovos/); Portaria, art. 4.º |
| Mel | Aceite com comprovativo do registo na DGAV; até 650 kg por ano | [DGAV, mel](https://www.dgav.pt/alimentos/conteudo/generos-alimenticios/iniciar-uma-empresa-alimentar/comercializacao-de-pequenas-quantidades/mel/); Portaria, art. 4.º |
| Compotas, conservas, queijo e outros transformados | Não aceites no lançamento; rever quando as regras de licenciamento estiverem confirmadas | Opção de prudência |
| Carne, animais vivos, leite cru, peixe, marisco e caça | Não aceites | Opção de prudência. A carne de aves e de coelho abatidos na exploração exige autorização prévia da DGAV (Portaria, art. 6.º) |
| Cogumelos e plantas silvestres, bebidas alcoólicas | Não aceites | Opção de prudência: risco de identificação errada e venda sujeita a regras próprias |

**O que cada anúncio tem de ter**

1. Produção própria: não se aceita revenda.
2. Fotografia do produto real, data de colheita (ou de postura), quantidade, preço e local de recolha.
3. Identificação do produtor e, nos ovos e no mel, o número de registo. A Portaria exige um documento comercial que identifique a origem (art. 2.º, n.º 4); a app pode gerá-lo com a reserva.
4. Comprador no concelho de produção ou num concelho limítrofe: é o limite da venda direta (art. 2.º, n.º 1). O raio de 10 minutos cumpre-o quase sempre, mas a app deve verificá-lo.

**O que acontece quando há um problema**

| Situação | Ação | Prazo |
|---|---|---|
| Anúncio incompleto ou produto não aceite | Não é publicado; o produtor recebe o motivo e pode corrigir | Antes da publicação |
| Queixa de saúde ou suspeita de intoxicação | Suspender os anúncios do produtor, avisar quem tem reservas do mesmo produto, devolver o dinheiro pago na app e comunicar à autoridade competente | No próprio dia |
| Informação falsa ou revenda | Retirar o anúncio e avisar; à segunda vez, suspender a conta | 1 dia útil |

**A confirmar com a DGAV ou com um jurista, antes do lançamento** (decisão de 17/12: o grupo não contacta a DGAV nesta fase e o plano mantém os pontos de recolha como estão; a dúvida fica assinalada como risco):

- se a entrega num ponto de recolha (café, mercearia) ainda conta como fornecimento direto, e que obrigações tem o parceiro;
- as regras de marcação dos ovos e o registo dos produtores de fruta e legumes;
- o licenciamento dos transformados caseiros;
- se a Portaria 74/2014 foi alterada: a página da DGAV sobre o mel já cita legislação de 2026.

**Efeito no plano:** pedir o registo a quem vende ovos e mel pode atrasar a captação de produtores. Operações ajuda no pedido durante o registo assistido (PR2).

## 6. Sub-processos por atividade

O P7 (slide 16) define um processo pelas entradas, saídas, clientes, responsáveis e interfaces.

| Processo | Sub-processos | Entradas | Saídas (cliente) | Responsável | Interfaces |
|---|---|---|---|---|---|
| Desenvolvimento da app | Descobrir (dados, avaliações) → desenhar → desenvolver → testar com utilizadores → lançar → melhorar | Pedidos das áreas, dados de uso, erros | Versões da app (compradores, produtores, equipa) | CTO / Tecnologia | Todas as áreas |
| Marketing | Previsão da procura; plano e orçamento; posicionamento; preço (taxa); campanhas; canais | Inquérito, dados da app, orçamento | Previsão, campanhas, comunicação (compradores) | Marketing e Crescimento | Finanças (orçamento); Operações (oferta disponível) |
| Captação de oferta | Escolher a zona; sessões com produtores; registo assistido; pontos de recolha; embaixadores (ano 2+) | Parcerias com juntas e cooperativas | Produtores ativos e pontos de recolha (compradores) | Operações e Comunidade | CEO (parcerias); Marketing (materiais) |
| Operação da plataforma | Moderar anúncios; correspondência no mapa; reserva; cobrança da taxa; notificações; recolha | Anúncios e reservas | Reservas concluídas (compradores e produtores) | CTO (sistema); Operações (moderação) | Finanças (cobranças) |
| Apoio e confiança | FAQ e *chatbot* (1.ª linha); apoio humano; conflitos; reembolsos; avaliações | Contactos e reclamações | Casos resolvidos; reembolsos (utilizadores) | Operações e Comunidade | Finanças (reembolsos); CTO (erros) |
| Finanças e conformidade | Faturação da taxa; pagamentos aos produtores; tesouraria e empréstimo; obrigações fiscais e de Segurança Social; RGPD e termos | Cobranças, gastos, legislação | Contas, relatórios, obrigações cumpridas (sócios, Estado) | Finanças e Administração | Contabilista; CTO (dados) |
| Planeamento e controlo | Orçamento anual; indicadores semanais e mensais; decisão de abrir zonas e de contratar | Indicadores (§8), orçamento | Decisões (sócios) | CEO / Gerente | Todas as áreas |

### 6.1 Abertura de uma zona (expansão, PP27)

A 26/11 a professora pediu uma estratégia de expansão (PP27) e crescimento em todos os anos (PP20). Os critérios de escolha e a ordem das zonas estão no Plano de Marketing (issue #6). Do lado operacional, cada zona nova abre-se sempre pelo mesmo processo, que repete o que se faz em Águas Santas (§9, meses 5–7):

| # | Passo | Quando (antes da abertura) | Saída | Responsável |
|---|---|---|---|---|
| Z1 | Verificar as condições: marco da vaga anterior cumprido (≥ 70 % do previsto), capacidade de apoio para a zona nova (§4.1) e caixa no orçamento | 3 meses | Decisão de abrir, por maioria dos sócios | Sócios; Finanças e Administração; Operações e Comunidade |
| Z2 | Escolher a zona pelos critérios do Plano de Marketing; acordo com a junta de freguesia e as cooperativas | 3 meses | Zona escolhida e parceiros locais | CEO; Operações e Comunidade |
| Z3 | Recrutar o embaixador local (comissão por produtor novo) | 2–3 meses | Embaixador ativo | Operações e Comunidade |
| Z4 | **Oferta primeiro:** sessões com produtores e registo assistido; acordo com 3 pontos de recolha | 2 meses | Produtores e pontos de recolha ativos | Operações e Comunidade; embaixador |
| Z5 | Contratar os assistentes de apoio que o rácio pedir (§4.1) | 1–2 meses | Equipa de apoio dimensionada | CEO; Operações e Comunidade |
| Z6 | Lançamento aos compradores na zona; campanha local; "convida um vizinho" | Mês de abertura (abril) | Zona aberta | Marketing e Crescimento |
| Z7 | Acompanhar os KPI da zona (§8) durante 12 meses; o resultado serve de marco à vaga seguinte | Depois da abertura | Marco da vaga | CEO; Operações e Comunidade |

As zonas abrem em abril, para a oferta estar madura no pico de junho a setembro. O processo é o mesmo nos anos 6–10; abrem 2 zonas por ano (decidido a 16/12), de 16 para 26.

## 7. Custo por reserva

Valores do modelo (`GrowNear_Plano_Financeiro.xlsx`), com a taxa a incluir IVA (Q4, decidida a 18/11). A partir do ano 2 os valores incluem inflação de 2 % ao ano (PP17).

| Componente | Valor por reserva | Origem |
|---|---|---|
| Taxa cobrada ao comprador | 1,47 € (ano 1) → 1,59 € (ano 5) → 1,76 € (ano 10), com IVA | D16; Análise §11.1; PP17 |
| Receita sem IVA, depois de 5 % de cancelamentos com devolução | 1,14 € → 1,23 € → 1,36 € | Q4; Q15 |
| Comissões de pagamento (Stripe) | 0,32 € → 0,34 € → 0,38 € | 1,5 % + 0,25 € por cobrança (Stripe, preços para Portugal); 15,9 % pagam também o produto na app (Q10) |
| Stripe Connect (transferências aos produtores) | 0,19 € (ano 1) → 0,15 € (ano 3) → 0,17 € (ano 10) | 2 € por produtor com transferências no mês + 0,25 % + 0,10 € por transferência (Q23) |
| Reembolsos suportados e nuvem | 0,03 € (0,015 + 0,010) | Q19; pressupostos |
| **Margem de contribuição** (com o GrowNear Pro) | **0,61 € (ano 1) → 0,68 € (ano 2) → 0,73 € (ano 5) → 0,81 € (ano 10)** | Modelo |
| Gastos com pessoal por reserva | 43,98 € (ano 1) · 3,30 € (ano 2) · 1,12 € (ano 3) · 0,57 € (ano 5) · 0,45 € (ano 10) | Equipa (Plano Organizacional §5.4) ÷ reservas (§3) |
| FSE fixos e de crescimento por reserva | 7,48 € (ano 1) · 1,21 € (ano 2) · 0,59 € (ano 3) · 0,35 € (ano 5) · 0,25 € (ano 10) | Marketing, captação de produtores, deslocações, *coworking*, contabilista, nuvem, seguros (Plano Financeiro, §3) |
| **Custo total por reserva** (variáveis + pessoal + FSE fixos) | 1,44 € (ano 5) · 1,30 € (ano 7) · 1,28 € (ano 10) | Contra 1,26 € · 1,31 € · 1,39 € de receita por reserva (taxa + GrowNear Pro, sem IVA) |

No ano 1 o pessoal por reserva é muito alto porque os 5 fundadores são pagos desde o mês 1 (PP4) e só há 6 meses de vendas. O reforço de Operações (§4.1) já está nestes valores.

**Leitura.**
- **A parte fixa da comissão de pagamento come ≈ 22 % da receita da taxa** (0,25 € em 1,14 € no ano 1), e o Connect mais 13 % a 16 %.
- **As reservas com o produto pago na app custam mais do que rendem**: ≈ 1,6 € (ano 5) a 1,8 € (ano 1) de custo (uma cobrança de taxa + produto ≈ 0,56–0,60 €, o Connect repartido por estas reservas ≈ 0,97–1,17 €, reembolsos e nuvem) contra 1,23 € e 1,14 € de receita. Mantêm-se por decisão de 18/11, porque são a base do reembolso garantido.
- **O ponto crítico é de ≈ 37 300 reservas por mês no ano 5**, contra 29 728 previstas (80 %); é passado no ano 7 (42 313 contra 41 717, 101 %) e no ano 10 as reservas ficam 16 % acima (56 038 contra 48 329; Plano Financeiro, §4). Sobe todos os anos com a equipa de Operações, as deslocações e a inflação. Como as reservas a partir do ano 3 dependem dos produtores, o plano só cumpre o *breakeven* antes do ano 10 com pelo menos ≈ 1,7 % de produtores (§3.1).

## 8. Indicadores (KPI)

Os KPI seguem os princípios do P7 (slide 12): relevantes, definidos (fórmula, unidade, responsável), atempados, comparáveis e equilibrados entre custo, tempo, qualidade e cliente. Incluem os indicadores já fixados no Plano Organizacional (§1 e §5.1). As metas do ano 1 com origem no programa de vendas dependem dos pressupostos da §3; as outras são **[Pressuposto — validar com o grupo]** e fixam-se com o orçamento (Plano Organizacional §1, "Metas") (Q20).

| KPI | Dimensão | Fórmula | Unidade | Frequência | Responsável | Meta do ano 1 | Origem da meta |
|---|---|---|---|---|---|---|---|
| Reservas concluídas | Cliente / volume | Reservas com recolha confirmada no mês | n.º/mês | Semanal | CEO / Gerente | 467 em média de julho a dezembro; 575 em setembro (marco 1; mínimo 403) | §3; Plano Financeiro §6 |
| Compradores ativos | Cliente | Compradores com ≥ 1 reserva nos últimos 30 dias | n.º | Mensal | Marketing e Crescimento | ≈ 334 em dezembro (marco 2; mínimo 234) | §3; Plano Financeiro §6 |
| Compradores recorrentes | Cliente | Compradores com ≥ 2 reservas no mês ÷ compradores ativos | % | Mensal | Marketing e Crescimento | ≥ 50 % | Pressuposto; os entusiastas preveem 3,4 reservas/mês |
| Custo por aquisição | Custo | Gasto de marketing ÷ novos compradores | €/comprador | Mensal | Marketing e Crescimento | ≤ 6 € | Plano de Marketing §6.4 (M3) |
| Produtores ativos por zona | Oferta | Produtores com ≥ 1 anúncio ativo no mês | n.º | Semanal | Operações e Comunidade | ≈ 93 captados em dezembro (marco 2; mínimo 65) | §4.1 (pressuposto Q17) |
| Reservas por produtor ativo no pico | Oferta | Reservas do mês ÷ produtores com ≥ 1 anúncio ativo, de junho a setembro | n.º/mês | Mensal | Operações e Comunidade | ≥ 15 | §3.1 (pressuposto Q17): com os produtores, determina as reservas a partir do ano 3 |
| Pontos de recolha ativos | Oferta | Pontos com ≥ 1 recolha no mês | n.º | Mensal | Operações e Comunidade | ≥ 3 por zona | §4.1 |
| Taxa de recolha concluída (equivalente ao OTIF) | Cliente / serviço | Reservas recolhidas ÷ reservas confirmadas | % | Semanal | Operações e Comunidade | ≥ 95 % | Pressuposto |
| Cancelamentos por falta de produto (rutura) | Serviço | Reservas canceladas pelo produtor ÷ reservas | % | Semanal | Operações e Comunidade | ≤ 5 % | Pressuposto |
| Escoamento da oferta (desperdício evitado) | Missão | Unidades reservadas ÷ unidades anunciadas | % | Mensal | Operações e Comunidade | A medir no arranque | Missão "sem desperdício" |
| Tempo da reserva à recolha | Fluxo | Mediana do tempo entre reserva e recolha | horas | Semanal | Operações e Comunidade | ≤ 48 h | Pressuposto; a frescura é o 1.º critério (Análise §6) |
| Tempo de resposta do produtor | Fluxo | Mediana do tempo entre reserva e confirmação | horas | Semanal | Operações e Comunidade | ≤ 4 h | Pressuposto |
| Nota média das avaliações | Qualidade | Média das avaliações do mês | 1–5 | Mensal | Operações e Comunidade | ≥ 4,5 | Pressuposto |
| Reembolsos por 100 reservas | Qualidade / custo | Reembolsos ÷ reservas × 100 | n.º | Mensal | Operações e Comunidade | ≤ 2 | Pressuposto |
| Contactos de apoio humano por 100 reservas | Serviço / custo | Contactos tratados por pessoas ÷ reservas × 100 | n.º | Mensal | Operações e Comunidade | ≤ 5 | §4.1 (pressuposto Q18): acima disto, a equipa de apoio não chega |
| Tempo de resposta ao apoio | Serviço | Mediana do tempo até à 1.ª resposta humana | horas | Semanal | Operações e Comunidade | ≤ 24 h | Pressuposto |
| % de reservas com o produto pago na app | Confiança | Reservas com produto pago na app ÷ reservas | % | Mensal | Marketing e Crescimento | > 16 % (subir) | Base: 16 % preferem pagar na app (Análise §8) |
| Disponibilidade da app | Qualidade técnica | Tempo disponível ÷ tempo total | % | Mensal | CTO / Tecnologia | ≥ 99,5 % | Pressuposto |
| Erros críticos | Qualidade técnica | Erros que impedem reservar ou pagar | n.º/mês | Semanal | CTO / Tecnologia | 0 por mais de 24 h | Pressuposto |
| Custo de pagamento por reserva | Custo | (Comissões Stripe + Stripe Connect) ÷ reservas | €/reserva | Mensal | Finanças e Administração | ≤ 0,50 € | §7 |
| Margem por reserva | Custo | (Taxas sem IVA − custos variáveis) ÷ reservas | €/reserva | Mensal | Finanças e Administração | ≥ 0,61 € no ano 1; ≥ 0,73 € no ano 5 | §7 (Q4 decidida) |
| Cobertura dos custos fixos | Financeiro | Margem de contribuição dos últimos 12 meses ÷ custos fixos anualizados | % | Mensal | Finanças e Administração | Ano 5: ≈ 80 % do ponto crítico. A margem cobre os custos fixos no mês 89 (fase 2). Só quando cobrir também o custo completo dos 3 perfis abre a fase 3 (contratações da D10), o que não acontece em 10 anos no cenário de referência | Plano Financeiro §4; Plano Organizacional §13 |
| Erro da previsão | Planeamento | \|reservas reais − previstas\| ÷ previstas | % | Mensal | Marketing e Crescimento | ≤ 25 % | Pressuposto; P7, slide 7 |
| Desvio ao orçamento | Planeamento | (Real − orçamentado) ÷ orçamentado | % | Mensal | Finanças e Administração | ± 10 % | Pressuposto |

**Painel semanal** (P7, slide 13: um indicador por dimensão, cada um com pergunta, responsável e ação):

| Dimensão | KPI | Se falhar a meta: pergunta | Responsável | Ação |
|---|---|---|---|---|
| Cliente | Taxa de recolha concluída | Porque é que as reservas não são recolhidas? | Operações e Comunidade + CTO | Rever janelas, lembretes e pontos de recolha |
| Qualidade | Reembolsos por 100 reservas | Que produtores ou produtos geram reclamações? | Operações e Comunidade | Falar com o produtor; moderar ou suspender |
| Fluxo | Tempo da reserva à recolha | Onde está a espera: confirmação do produtor ou recolha? | Operações e Comunidade | Alertas ao produtor; janelas mais curtas |
| Custo | Margem por reserva | O custo de pagamento subiu? A encomenda média desceu? | Finanças e Administração | Rever meios de pagamento e valor mínimo (Q10, Q5) |

Como no caso do P7 (slides 14–15), os indicadores leem-se juntos: subir as reservas com mais cancelamentos por falta de produto é crescer sem oferta, o contrário de "oferta primeiro".

## 9. Calendário de implementação e marcos

O modelo assume a Lda. constituída em janeiro do ano 1 (2027) **[Pressuposto]** e o lançamento aos compradores em julho (decisão de 18/11). Os marcos exigem 70 % do previsto para avançar (proposta de 18/11); os valores são os do Resumo do modelo, cenário de referência.

| Mês | Quando | O que acontece | Responsável |
|---|---|---|---|
| 1 | Janeiro do ano 1 | Constituição da Lda.; capital social (5 000 €); empréstimo da Linha Impulsar Portugal (150 000 €; PP8); salários dos 5 fundadores (PP4); candidatura ao Empreende XXI (fechado desde 23/06/2023; presume-se a reabertura em 2027); contas nas lojas de apps; equipamento de teste | CEO; Finanças e Administração |
| 1–4 | Janeiro a abril | MVP da app: mapa, anúncio, reserva, pagamento da taxa (e do produto, opcional), avaliações; testes com utilizadores. O custo do CTO nestes meses (≈ 9 315 €) é ativo intangível (PP6). Registo da marca (mês 2) | CTO |
| 3 | Março | Empreende XXI: adiantamento de 65 % (≈ 26 185 €) | Finanças e Administração |
| 4–5 | Abril e maio | Termos de uso, RGPD e regras de anúncio (jurídico, mês 5); escolha da tarifa e do modelo de contas da Stripe (Q23) | Finanças e Administração; CTO |
| 5–6 | Maio e junho | **Oferta primeiro:** sessões com a junta de freguesia de Águas Santas e cooperativas; registo assistido dos primeiros produtores; acordo com 3 pontos de recolha | Operações e Comunidade |
| 7 | Julho | **Lançamento aos compradores** em Águas Santas; campanha de lançamento. (Na proposta de 18/11 era também o início dos salários do CTO e do responsável de Operações; a 20/11 os salários passaram ao mês 1, PP4) | Marketing e Crescimento |
| 9 | Setembro | **Marco 1:** reservas no mês (previsto 575; mínimo 403). Se falhar: rever produto e captação antes do inverno | CEO |
| 12 | Dezembro | **Marco 2:** compradores ativos na zona 1 (previsto 334; mínimo 234) e produtores captados na zona 1 (previsto 93; mínimo 65) → 2.ª tranche de **650 000 €** (investidor, com menos de 49 % do capital; PP14) e luz verde às zonas do ano 2. A negociação com o investidor começa depois do marco 1 | Sócios |
| 13 | Janeiro do ano 2 | GrowNear Pro (10 % dos produtores ativos; PP1; era no mês 25); Empreende XXI: saldo de 35 % (≈ 14 100 €) | CTO; Marketing e Crescimento; Finanças e Administração |
| 14 | Fevereiro do ano 2 | Captação de produtores nas 3 zonas do ano 2 (2 meses antes da abertura) | Operações e Comunidade |
| 16 | Abril do ano 2 | Abertura das zonas 2 a 4 (embaixadores a partir daqui) | Operações e Comunidade |
| 27 | Março do ano 3 | **Marco 3:** reservas no mês antes de abrir as zonas do ano 3 (previsto 6 558; mínimo 4 590) → abertura das zonas 5 a 8 no mês 28 | Sócios |
| 28 | Abril do ano 3 | 1.º assistente de apoio e comunidade, pelo rácio da §4.1 (mais de 750 produtores). Seguem-se os dos meses 40, 51, 61, 77, 99 e 119 | CEO; Operações e Comunidade |
| 31 | Julho do ano 3 | Primeiro mês em que a oferta limita as reservas (§3.1) | Operações e Comunidade |
| 40 e 52 | Abril dos anos 4 e 5 | Abertura das zonas 9 a 12 e 13 a 16. O modelo não tem marco definido; proposta: aplicar o processo da §6.1 (passo Z1, ≥ 70 % do previsto na vaga anterior) | Sócios; Operações e Comunidade |
| 64, 76, 88, 100, 112 | Abril dos anos 6–10 | **Zonas novas** (PP20), 2 por ano, de 16 para 26, pelo processo da §6.1 | Sócios; Operações e Comunidade |
| 73–84 | Ano 7 | ***Breakeven*:** primeiro ano com resultado líquido positivo (+9 k€) | Finanças e Administração |
| 89 | Maio do ano 8 | Fase 2: a margem de contribuição dos últimos 12 meses cobre os custos fixos anualizados | Finanças e Administração |
| Sem data | Só se a margem permitir | Fase 3: contratações da D10 (programador júnior, marketing júnior, técnico administrativo e financeiro). No cenário de referência não entram em 10 anos; no otimista, no mês 81 (Plano Organizacional §5.3) | CEO; sócios |

Os meses e valores desta tabela são os do modelo de 17/12, com a inflação (PP17), o reforço de Operações (PP19) e as zonas dos anos 6–10 (PP20).

O marco 2 estava no mês 15 (508 compradores e 201 produtores) e passou para o mês 12 com a 2.ª tranche (16/12). Mede a zona mais cedo, com menos gente, e coincide com o inverno: por isso mede pessoas (compradores e produtores), não reservas.

**Pessimista e otimista.** Marco 1: 187 e 1 315 reservas; marco 2: 145 e 949 compradores, 70 e 140 produtores; marco 3: 2 134 e 10 727 reservas. No pessimista os marcos 1, 2 (compradores) e 3 falham, por isso o plano parava antes da 2.ª tranche. A fase 2 e a fase 3 não chegam em 120 meses; no otimista, a fase 2 chega no mês 67 e a fase 3 no mês 81.

