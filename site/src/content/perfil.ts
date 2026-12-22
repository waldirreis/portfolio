export const perfil = {
  nome: "Waldir Figueiredo F. Reis",
  nomeCurto: "Waldir Reis",
  titulo: "Business Intelligence & Analytics",
  local: "São Luís – MA",
  subtitulo:
    "15+ anos transformando problemas de negócio em resultados medidos — agora em dados e software.",
  resumo: [
    "Administrador, especialista em Ciência de Dados, com mais de 15 anos de experiência na primeira multi-utilities do Brasil, atuando na liderança de projetos, gestão de equipes e transformação de processos por meio de dados e tecnologia.",
    "Ao longo da minha trajetória, desenvolvi uma visão estratégica que conecta negócio, tecnologia e dados, transformando desafios operacionais em soluções, indicadores e resultados mensuráveis. Tenho experiência com Power BI, SQL, Python, Snowflake e BigQuery, aplicados à construção de soluções analíticas, consultas e processamento de dados, automação de processos e geração de valor para o negócio.",
    "Nos últimos anos, ampliei minha atuação no universo da tecnologia, descobrindo uma nova paixão pelo desenvolvimento de soluções. Atualmente, curso Análise e Desenvolvimento de Sistemas e desenvolvo aplicações web próprias, aprofundando meus conhecimentos em programação, arquitetura de soluções e engenharia de dados.",
    "Acredito na tecnologia como um instrumento de transformação dos negócios e busco integrar minha experiência em gestão e Analytics à construção de soluções tecnológicas cada vez mais eficientes e escaláveis.",
  ],
  headline: "Conecto negócio, dados e tecnologia para transformar desafios em resultados.",
  heroTexto:
    "Administrador, especialista em Ciência de Dados, com mais de 15 anos de experiência no setor de energia, atuando na liderança de projetos, gestão de equipes e transformação de processos por meio de dados e tecnologia.",
  contato: {
    email: "waldir.reis2@gmail.com",
    telefone: "(98) 98406-7989",
    whatsapp: "https://wa.me/5598984067989",
    linkedin: "https://www.linkedin.com/in/waldirfigueiredo",
    github: "https://github.com/waldirreis",
    curriculo: "/curriculo-waldir-reis.pdf",
  },
  powerup: {
    titulo: "No palco do Google Cloud Power UP",
    intro: "Apresentação de um case de transformação da cobrança com inteligência de dados e modelos preditivos.",
    texto: [
      "Fui convidado a representar o Grupo Equatorial no Google Cloud Power UP, em São Paulo, evento voltado ao setor de energia e utilities. Na ocasião, apresentei os resultados do Smart Collection, solução de cobrança que gerenciei, desenvolvida na Google Cloud e apoiada por modelos preditivos.",
      "O projeto superou significativamente as expectativas: o resultado financeiro projetado para cinco anos foi alcançado em apenas um ano de operação, desempenho quatro vezes superior ao horizonte inicialmente previsto.",
      "Uma conquista construída em conjunto pelas equipes Equatorial e Accenture.",
    ],
    numeros: [
      { valor: "+8,6 p.p.", label: "de evolução do ROI em 2024, comparado a 2023" },
      { valor: "7 meses", label: "de payback" },
      { valor: "4×", label: "o resultado financeiro projetado para cinco anos alcançado no primeiro ano" },
    ],
    porAcao: [
      { acao: "Reaviso", pp: "+12,02" },
      { acao: "Corte simbólico", pp: "+5,04" },
      { acao: "Visita", pp: "+3,57" },
      { acao: "Recorte", pp: "+1,77" },
      { acao: "Corte", pp: "+0,61" },
    ],
    legendaFotos: "Registros da participação no Google Cloud Power UP 2025.",
    fotos: [
      { src: "/img/powerup-roi.jpg", alt: "Waldir apresentando os resultados de ROI do Smart Collection no palco do Power UP 2025" },
      { src: "/img/powerup-motivadores.jpg", alt: "Apresentação dos motivadores do projeto no Power UP 2025" },
      { src: "/img/powerup-lideres.jpg", alt: "Telão do Power UP 2025 com os líderes de mercado participantes" },
    ],
  },
  caseBI: {
    titulo: "Painel diário de corte e recorte",
    intro: "Inteligência operacional para acompanhar a execução da cobrança e apoiar decisões diárias.",
    contexto: [
      "Desenvolvi um painel gerencial em Power BI, integrado ao Snowflake, para acompanhar o desempenho das operações de corte e recorte em sete distribuidoras do Grupo Equatorial.",
      "A versão original é utilizada diariamente na gestão de cobrança. Nesta demonstração, reproduzi sua estrutura com dados fictícios e filtros interativos, preservando a lógica de análise sem expor informações operacionais.",
    ],
    problema: [
      "As sete distribuidoras executavam milhares de ações de corte e recorte diariamente, mas não havia uma visão consolidada que permitisse acompanhar, em um único ambiente, o volume gerado, a distribuição das demandas às equipes, a execução das ações e a efetiva arrecadação.",
      "Essa fragmentação dificultava a identificação de desvios de produtividade e de equipes ou regionais abaixo das metas.",
    ],
    solucao: "Um painel gerencial com visão diária, mensal e comparativa, integrando indicadores operacionais e financeiros.",
    recursos: [
      ["Meta × Executado × Potencial", "acompanhamento do desempenho por dia, mês, distribuidora e regional."],
      ["Funil operacional", "rastreamento das etapas gerado → atribuído → executado → pago."],
      ["Produtividade", "análise por faixa de débito e desempenho das equipes."],
      ["Análise geográfica", "identificação de regionais com resultados fora do padrão por meio de mapas e análises de dispersão."],
      ["Filtros interativos", "exploração dos indicadores por diferentes dimensões operacionais."],
    ],
    impacto:
      "O painel passou a integrar o rito diário de acompanhamento da cobrança, permitindo identificar desvios com maior agilidade e apoiar a realocação de equipes de campo antes que os resultados comprometessem as metas mensais.",
    stack: ["Power BI", "Snowflake", "SQL"],
  },
  caseTCD: {
    titulo: "Classificador de TCDs",
    intro: "Automação com OCR e visão computacional para validar milhares de termos assinados, com processamento 100% local.",
    contexto:
      "Para migrar clientes para a fatura e as notificações de cobrança por e-mail, era preciso confirmar, termo a termo, se cada Termo de Confissão de Dívida (TCD) estava assinado pelo devedor, tinha testemunha e vinha acompanhado do documento do cliente.",
    problema: [
      "A conferência era manual: abrir cada nota no SAP, ver anexo por anexo e pontuar. Na distribuidora piloto eram cerca de 5,7 mil termos e 40 mil imagens, quase todas fotos tiradas em campo, com rotação, sombra e qualidade variável.",
      "Os anexos têm dados pessoais e não havia IA generativa aprovada para esse uso, então nenhum dado podia sair do ambiente interno.",
    ],
    solucao: "Desenvolvi em Python um pipeline em etapas independentes e retomáveis, com o progresso gravado em SQLite:",
    etapas: [
      ["Fila de trabalho", "leitura da base, remoção de duplicidades e definição do público elegível."],
      ["Download automatizado", "robô em SAP GUI Scripting que abre cada nota e salva os anexos, apenas com operações de leitura."],
      ["Identificação do anexo", "o OCR testa as rotações da imagem e reconhece a página de assinaturas, a primeira página e o documento do cliente."],
      ["Medição dos campos", "a partir dos títulos impressos, o sistema recorta os campos de assinatura, apaga as linhas do formulário e mede o traço restante com OpenCV."],
      ["Regras e relatório", "cada critério sai como Sim, Não ou Indeterminado, e cada termo recebe uma faixa (apto, apto com ressalva ou indeterminado) em uma planilha Excel."],
    ],
    numeros: [
      { valor: "5,7 mil", label: "termos classificados automaticamente" },
      { valor: "40 mil", label: "imagens processadas em CPU, sem nenhum dado sair do ambiente interno" },
      { valor: "66%", label: "dos termos classificados como aptos: 27% aptos e 39% aptos com ressalva" },
    ],
    validacao: [
      "Gabarito de 150 termos conferidos manualmente: 100 para calibrar os limiares e 50 reservados para uma única avaliação final.",
      "Nenhum falso positivo na assinatura do devedor entre as 101 assinaturas confirmadas do gabarito.",
      "Regra central: sem certeza sobre a assinatura do devedor, o termo fica sem classificação e não é migrado.",
      "Após revisão por amostragem, a faixa \"não apto\" foi desligada por baixa precisão; já a ausência de testemunha teve 0 erro em 20 casos revisados.",
      "Ajuste de desempenho no servidor: o tempo de leitura por imagem caiu cerca de 50% com a reconfiguração do motor de OCR.",
    ],
    economia:
      "Economia estimada de cerca de R$ 190 mil por ano na distribuidora piloto, com reavisos de cobrança e faturas enviados por e-mail, e de cerca de R$ 450 mil por ano com a expansão para as demais distribuidoras.",
    economiaNota: "Valores estimados e arredondados.",
    legendaImagens: "Exemplo com uma página sintética, sem dados de clientes, processada pelo mesmo código do classificador.",
    imagens: [
      { src: "/img/tcd-ocr.jpg", w: 900, h: 1230, legenda: "1. O OCR reconhece o texto e localiza os títulos (em laranja).", alt: "Página sintética de um termo com as caixas de texto reconhecidas pelo OCR e os títulos Negociador, Devedor e Testemunha destacados" },
      { src: "/img/tcd-campos.jpg", w: 1200, h: 490, legenda: "2. A partir dos títulos, o sistema recorta o campo do devedor e os de testemunha.", alt: "Recorte da área de assinaturas com o campo do devedor em azul e os campos de testemunha em laranja" },
      { src: "/img/tcd-tinta.jpg", w: 900, h: 307, legenda: "3. As linhas impressas são apagadas e o traço restante é medido.", alt: "Campo do devedor original, a máscara do traço sem as linhas impressas e a faixa de colunas com tinta" },
    ],
    stack: ["Python", "RapidOCR (ONNX Runtime)", "OpenCV", "SAP GUI Scripting", "SQLite", "openpyxl", "pytest"],
  },
  caseERP: {
    titulo: "SmartFarma WR",
    subtitulo:
      "Sistema web de gestão farmacêutica desenvolvido para digitalizar e otimizar a comercialização de medicamentos controlados. O projeto nasceu de uma necessidade real de balcão e evoluiu para uma solução integrada, conectando atendimento, estoque, rastreabilidade e responsabilidade técnica.",
    numeros: [
      { valor: "90%", label: "de redução no tempo de atendimento até a concretização da venda" },
    ],
    problema:
      "O processo de venda de medicamentos controlados era predominantemente manual. Os dados da venda precisavam ser preenchidos à mão, tornando o atendimento lento, aumentando a possibilidade de erros e gerando retrabalho para o responsável técnico, especialmente em um ambiente sujeito a exigências regulatórias.",
    solucao:
      "Desenvolvi uma aplicação web que centraliza o processo de venda em uma única interface, com operação otimizada para teclado e foco na agilidade do atendimento.",
    solucaoItens: [
      ["Atendimento em tela única", "fluxo simplificado para registrar vendas com rapidez."],
      ["Consulta por composição", "identificação de medicamentos correlacionados pela composição."],
      ["Gestão de estoque", "baixa transacional e controle por lotes e vencimentos."],
      ["Impressão inteligente de etiquetas", "layouts adaptáveis à quantidade de medicamentos e lotes."],
      ["Relatórios e pós-venda", "consultas e acompanhamento das operações realizadas."],
      ["Módulo do responsável técnico", "centralização das atividades de conferência e controle."],
    ],
    seguranca: [
      "Autenticação com gerenciamento de sessões no servidor.",
      "Proteção contra CSRF e Content Security Policy (CSP) com nonce.",
      "Permissões de acesso configuráveis por módulo.",
      "Autorização de operações por PIN do vendedor, com bloqueio progressivo após tentativas inválidas.",
      "Trilha completa de auditoria, com exportação dos registros em CSV.",
    ],
    diferencial:
      "Mais do que digitalizar uma rotina, o SmartFarma WR transformou um processo manual e fragmentado em um fluxo integrado, com foco em produtividade, segurança operacional e conformidade regulatória. Cada tela foi pensada a partir da experiência de quem está no balcão e de quem está sendo atendido: menos digitação e menos chance de erro para o atendente, menos tempo de espera para o cliente.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL / SQLite", "ReportLab", "pdfplumber", "HTML/CSS/JS"],
    imagens: [
      { src: "/img/erp-3.png", alt: "Tela de atendimento: cliente, medicamento e lote, e conferência das etiquetas, com atalhos de teclado" },
      { src: "/img/erp-2.png", alt: "Relatórios gerenciais: vendas por mês e desempenho por vendedor (dados fictícios)" },
      { src: "/img/erp-funcionarios.png", alt: "Funcionários e acessos: equipe cadastrada e permissões por módulo (dados fictícios)" },
    ],
  },
  trajetoria: [
    {
      periodo: "2009 – 2013",
      cargo: "Estagiário → Analista Comercial Júnior",
      empresa: "Equatorial Energia Maranhão",
      descricao: [
        "Entrei como estagiário por um programa seletivo com mais de 10.000 candidatos para 10 vagas; efetivado em 2011.",
        "Gestão da negociação dos maiores débitos, definição de estratégias e KPIs.",
        "Implantação do programa de desenvolvimento do Consultor de Relacionamento do grupo.",
      ],
    },
    {
      periodo: "2014 – 2017",
      cargo: "Analista Comercial Pleno",
      empresa: "Equatorial Energia Maranhão e Pará",
      descricao: [
        "Estratégias e KPIs de arrecadação para Alta Tensão e Poder Público (faturamento médio de R$ 9 mi/ano).",
        "Implantação e monitoramento de réguas de cobrança para clientes corporativos.",
      ],
    },
    {
      periodo: "2018 – 2022",
      cargo: "Analista Comercial Sênior",
      empresa: "Equatorial Energia",
      descricao: [
        "Estratégias, KPIs e rotinas de monitoramento da arrecadação do Varejo (faturamento médio de R$ 35 mi/ano).",
        "Gestão da cadeia de cobrança: regras de negócio, priorização e retroalimentação dos modelos.",
      ],
    },
    {
      periodo: "2022 – atual",
      cargo: "Gerente de Projetos",
      empresa: "Equatorial Energia",
      descricao: [
        "Gerente do Smart Collection: automação e modelos preditivos na recuperação de crédito, com ROI de +8,6 p.p. e payback em 7 meses.",
        "Co-responsável pela célula de Analytics da Cobrança do grupo.",
      ],
    },
  ],
  formacao: [
    { curso: "Análise e Desenvolvimento de Sistemas", instituicao: "UNDB", periodo: "2026 – 2028 (em andamento)" },
    { curso: "Pós-graduação em Gestão Lean", instituicao: "", periodo: "Em conclusão (TCC)" },
    { curso: "Especialização em Ciência de Dados", instituicao: "UNIASSELVI", periodo: "2022 – 2024" },
    { curso: "Bacharelado em Administração", instituicao: "UNDB / FACEM", periodo: "2011 – 2016" },
  ],
  competencias: [
    { grupo: "Inteligência de negócio", itens: ["Power BI", "DAX", "SQL / PL-SQL", "Excel"] },
    { grupo: "Exploração e integração de dados", itens: ["Snowflake", "BigQuery", "ETL"] },
    { grupo: "Automação e desenvolvimento de aplicações", itens: ["Python", "OCR e visão computacional (OpenCV)", "Automação do SAP GUI", "Streamlit", "FastAPI", "SQLAlchemy", "Next.js / TypeScript", "Git"] },
    { grupo: "Negócio e gestão", itens: ["Gestão de projetos e equipes", "KPIs e metas", "Estratégia comercial", "Cobrança e recuperação de crédito", "SAP Comercial / CRM"] },
  ],
  idiomas: "Português nativo · Inglês intermediário · Espanhol básico",
};
