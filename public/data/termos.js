// Sinalário com vídeos locais servidos pela pasta public/videos.
const TERMOS = [
  {
    id: 'monitor',
    termo: 'Monitor',
    categoria: 'Hardware',
    video: '/videos/monitor.mp4',
    imagem: '/images/monitor.avif',
    descricao: 'É um dispositivo de saída de dados que exibe informações textuais e visuais geradas por um computador.',
    exemploPt: 'O monitor não está funcionando',
    exemploGlosa: 'MONITOR-FUNCIONAR-NÃO'
  },
  {
    id: 'mouse',
    termo: 'Mouse',
    categoria: 'Hardware',
    video: '/videos/mouse.mp4',
    imagem: '/images/mouse.jpg',
    descricao: 'É um dispositivo periférico de entrada usado para controlar o cursor ou a seta na tela do computador.',
    exemploPt: 'O mouse está em cima da mesa',
    exemploGlosa: 'MESA-MOUSE-BONITO'
  },
  {
    id: 'teclado',
    termo: 'Teclado',
    categoria: 'Hardware',
    video: '/videos/teclado.mp4',
    imagem: '/images/teclado.jpg',
    descricao: 'O teclado é um periférico de entrada usado para enviar comandos e dados para o computador.',
    exemploPt: 'O teclado é velho',
    exemploGlosa: 'TECLADO-VELHO'
  },
  {
    id: 'fone-de-ouvido',
    termo: 'Fone de ouvido',
    categoria: 'Hardware',
    video: '/videos/fone.mp4',
    imagem: '/images/fone-de-ouvido.avif',
    descricao: 'É um dispositivo eletroacústico projetado para ser usado próximo ou dentro dos ouvidos, permitindo a audição privada de áudio (música, chamadas, vídeos) a partir de um aparelho conectado.',
    exemploPt: 'Esse fone de ouvido tem um áudio bom.',
    exemploGlosa: 'FONE-BOM'
  },
  {
    id: 'microfone',
    termo: 'Microfone',
    categoria: 'Hardware',
    video: '/videos/microfone.mp4',
    imagem: '/images/microfone.jpg',
    descricao: 'Dispositivo de entrada que capta ondas sonoras e as converte em sinais elétricos ou digitais para o computador.',
    exemploPt: 'Esse microfone é via bluetooth',
    exemploGlosa: 'MICROFONE-ESSE-BLUETOOTH FIO TER-NÃO'
  },
  {
    id: 'webcam',
    termo: 'Webcam',
    categoria: 'Hardware',
    video: '/videos/webcam.mp4',
    imagem: '/images/webcam.jpg',
    descricao: 'Câmera de vídeo conectada ao computador utilizada para capturar imagens e realizar videochamadas ou gravações.',
    exemploPt: 'A webcam está suja',
    exemploGlosa: 'WEBCAM-SUJA'
  },
  {
    id: 'impressora',
    termo: 'Impressora',
    categoria: 'Hardware',
    video: '/videos/impressora.mp4',
    imagem: '/images/impressora.jpg',
    descricao: 'Dispositivo periférico de saída que transfere dados digitais (textos, imagens ou modelos 3D) de um computador ou celular para um suporte físico.',
    exemploPt: 'Falta tinta na impressora',
    exemploGlosa: 'TINTA-IMPRESSORA - TINTA FALTAR'
  },
  {
    id: 'placa-mae',
    termo: 'Placa Mãe',
    categoria: 'Hardware',
    video: '/videos/placa-mae.mp4',
    imagem: '/images/placa-mae.jpg',
    descricao: 'É a principal placa de circuito impresso de um computador, responsável por conectar e unir todas as peças do sistema.',
    exemploPt: 'A placa mãe está com defeito',
    exemploGlosa: 'PLACA-MÃE-DEFEITO'
  },
  {
    id: 'memoria-ram',
    termo: 'Memória RAM',
    categoria: 'Hardware',
    video: '/videos/memoria-ram.mp4',
    imagem: '/images/memoria-ram.jpg',
    descricao: 'A Memória RAM (Random Access Memory ou Memória de Acesso Aleatório) é a memória de trabalho do computador e do notebook, onde o sistema guarda temporariamente os dados e programas que estão sendo usados naquele momento, para o processador ter um acesso ultrarrápido.',
    exemploPt: 'Tem que trocar a memória RAM',
    exemploGlosa: 'RAM-TROCAR PRECISAR'
  },
  {
    id: 'fonte-de-alimentacao',
    termo: 'Fonte de alimentação',
    categoria: 'Hardware',
    video: '/videos/fonte.mp4',
    imagem: '/images/fonte-de-alimentacao.jpg',
    descricao: 'Componente que fornece energia elétrica aos componentes do computador.',
    exemploPt: 'Parafusar a fonte de alimentação',
    exemploGlosa: 'FONTE-DE-ALIMENTAÇÃO-PARAFUSO USAR APERTAR'
  },
  {
    id: 'hd',
    termo: 'HD',
    categoria: 'Hardware',
    video: '/videos/hd.mp4',
    imagem: '/images/hd.webp',
    descricao: 'Dispositivo de armazenamento que utiliza discos magnéticos para guardar dados.',
    exemploPt: 'O HD tem um terabyte.',
    exemploGlosa: 'HD-TERABYTE-UM TER'
  },
  {
    id: 'ssd',
    termo: 'SSD',
    categoria: 'Hardware',
    video: '/videos/ssd.mp4',
    imagem: '/images/ssd.jpg',
    descricao: 'Dispositivo de armazenamento que utiliza memória flash para guardar dados.',
    exemploPt: 'O SSD é mais rápido que o HD.',
    exemploGlosa: 'SSD-MAIS-RÁPIDO-DO QUE HD'
  },
  {
    id: 'processador',
    termo: 'Processador',
    categoria: 'Hardware',
    video: '/videos/processador.mp4',
    imagem: '/images/processador.jpg',
    descricao: 'Componente responsável por executar instruções e realizar cálculos no computador.',
    exemploPt: 'O processador está trabalhando muito.',
    exemploGlosa: 'PROCESSADOR-TRABALHAR-MUITO'
  },
  {
    id: 'gabinete',
    termo: 'Gabinete',
    categoria: 'Hardware',
    video: '/videos/gabinete.mp4',
    imagem: '/images/gabinete.jpg',
    descricao: 'Estrutura que abriga e protege os principais componentes internos do computador.',
    exemploPt: 'O gabinete protege as peças do computador',
    exemploGlosa: 'GABINETE-PROTEGER-PEÇAS-COMPUTADOR'
  },
  {
    id: 'laptop',
    termo: 'Laptop',
    categoria: 'Hardware',
    video: '/videos/laptop.mp4',
    imagem: '/images/laptop.jpg',
    descricao: 'Computador portátil que reúne tela, teclado, processamento e outros componentes em um único equipamento.',
    exemploPt: 'Meu laptop é pequeno',
    exemploGlosa: 'MEU-LAPTOP MEU-PEQUENO'
  },
  {
    id: 'cooler',
    termo: 'Cooler',
    categoria: 'Hardware',
    video: '/videos/cooler.mp4',
    imagem: '/images/cooler.jpg',
    descricao: 'Componente responsável por ajudar a retirar o calor dos componentes do computador.',
    exemploPt: 'O cooler ajuda a resfriar o processador.',
    exemploGlosa: 'COOLER-PROCESSADOR-RESFRIAR-AJUDAR'
  },
  {
    id: 'pendrive',
    termo: 'Pendrive',
    categoria: 'Hardware',
    video: '/videos/pendrive.mp4',
    imagem: '/images/pendrive.jpg',
    descricao: 'Dispositivo portátil de armazenamento que utiliza memória flash para guardar e transportar arquivos.',
    exemploPt: 'Salvei o arquivo no pendrive',
    exemploGlosa: 'ARQUIVO-PENDRIVE-SALVAR'
  },
  {
    id: 'linux',
    termo: 'Linux',
    categoria: 'Software',
    video: '/videos/linux.mp4',
    imagem: '/images/linux.png',
    descricao: 'O Linux é um sistema operacional (SO) gratuito e de código aberto que oferece segurança e flexibilidade. Linux é amplamente usado por profissionais de TI para gerenciar diversos tipos de sistemas em computadores, servidores, celulares e outros dispositivos.',
    exemploPt: 'O Linux é um sistema operacional gratuito.',
    exemploGlosa: 'LINUX-SISTEMA-OPERACIONAL GRATUITO'
  },
  {
    id: 'windows',
    termo: 'Windows',
    categoria: 'Software',
    video: '/videos/windows.mp4',
    imagem: '/images/windows.png',
    descricao: 'O Microsoft Windows é a principal família de sistemas operacionais para computadores e dispositivos desenvolvida pela Microsoft. Ele gerencia todo o hardware e os programas do seu PC, oferecendo uma interface visual prática para o uso diário.',
    exemploPt: 'O Windows é um sistema operacional muito utilizado.',
    exemploGlosa: 'WINDOWS-SISTEMA-OPERACIONAL-MUITO-USADO SEMPRE'
  },
  {
    id: 'office',
    termo: 'Office',
    categoria: 'Software',
    video: '/videos/office.mp4',
    imagem: '/images/office.avif',
    descricao: 'O Microsoft 365 (antigo Office 365) é um serviço de assinatura da Microsoft que reúne aplicativos de produtividade e ferramentas de computação em nuvem.',
    exemploPt: 'O Office é usado para fazer trabalhos e documentos.',
    exemploGlosa: 'OFFICE-USAR-FAZER-TRABALHO-DOCUMENTO'
  },
  {
    id: 'aplicativo',
    termo: 'Aplicativo',
    categoria: 'Software',
    video: '/videos/aplicativo.mp4',
    imagem: '/images/aplicativo.png',
    descricao: 'Aplicativo é um programa de computador ou celular feito para ajudar você a realizar tarefas específicas do dia a dia.',
    exemploPt: 'Eu uso um aplicativo para estudar.',
    exemploGlosa: 'EU-APLICATIVO-EU USAR ESTUDAR'
  },
  {
    id: 'kernel',
    termo: 'Kernel',
    categoria: 'Software',
    video: '/videos/kernel.mp4',
    imagem: '/images/kernel.webp',
    descricao: 'O kernel (núcleo) é o componente central do sistema operacional que atua como uma ponte segura entre o hardware do computador e os programas em execução.',
    exemploPt: 'O kernel controla as funções principais do sistema operacional.',
    exemploGlosa: 'KERNEL-CONTROLAR-FUNÇÃO PRINCIPAL-SISTEMA-OPERACIONAL'
  },
  {
    id: 'email',
    termo: 'E-Mail',
    categoria: 'Software',
    video: '/videos/email.mp4',
    imagem: '/images/email.webp',
    descricao: 'E-mail (abreviação de electronic mail) ou correio eletrônico é um método digital para enviar e receber mensagens através de redes de computadores e da internet.',
    exemploPt: 'Eu enviei um e-mail para o professor.',
    exemploGlosa: 'EU-E-MAIL-ENVIAR-PROFESSOR EU ENVIAR'
  },
  {
    id: 'mac',
    termo: 'MacOS',
    categoria: 'Software',
    video: '/videos/mac.mp4',
    imagem: '/images/mac.jpg',
    descricao: 'O macOS é o sistema operacional proprietário da Apple desenvolvido exclusivamente para a linha de computadores Macintosh.',
    exemploPt: 'O macOS é o sistema operacional dos computadores Mac.',
    exemploGlosa: 'MACOS-SISTEMA-OPERACIONAL-COMPUTADOR-MAC SISTEMA-OPERACIONAL-PRÓPRIO MAC',
    sinonimos: ['Mac', 'Macintosh']
  },
  {
    id: 'word',
    termo: 'Word',
    categoria: 'Software',
    video: '/videos/word.mp4',
    imagem: '/images/word.png',
    descricao: 'O Microsoft Word é um programa de processamento de texto criado pela Microsoft.',
    exemploPt: 'Eu uso o Word para fazer trabalhos.',
    exemploGlosa: 'EU-WORD-USAR-FAZER-ATIVIDADE ESCOLA TRABALHO'
  },
  {
    id: 'excel',
    termo: 'Excel',
    categoria: 'Software',
    video: '/videos/excel.mp4',
    imagem: '/images/excel.jpg',
    descricao: 'O Microsoft Excel é um programa de computador criado pela Microsoft que serve para organizar, calcular e analisar dados por meio de planilhas eletrônicas.',
    exemploPt: 'Eu uso o Excel para fazer planilhas.',
    exemploGlosa: 'EU-EXCEL-USAR-FAZER-PLANILHA'
  },
  {
    id: 'powerpoint',
    termo: 'PowerPoint',
    categoria: 'Software',
    video: '/videos/powerpoint.mp4',
    imagem: '/images/powerpoint.png',
    descricao: 'O Microsoft PowerPoint é um programa de computador criado pela Microsoft para fazer apresentações de slides.',
    exemploPt: 'Eu uso o PowerPoint para fazer apresentações.',
    exemploGlosa: 'EU-POWERPOINT-USAR-FAZER-APRESENTAÇÃO'
  },
  {
    id: 'app',
    termo: 'Aplicativo',
    categoria: 'Software',
    video: '/videos/app.mp4',
    imagem: '/images/app.png',
    descricao: 'Programa com função específica instalado no computador ou no celular.',
    exemploPt: '',
    exemploGlosa: ''
  },
  {
    id: 'sistema-operacional',
    termo: 'Sistema Operacional',
    categoria: 'Software',
    video: '/videos/sistema-operacional.mp4',
    imagem: '/images/sistema-operacional.png',
    descricao: 'Programa que gerencia os recursos do computador e permite a execução de outros programas.',
    exemploPt: '',
    exemploGlosa: ''
  },
  {
    id: 'algoritmo',
    termo: 'Algoritmo',
    categoria: 'Programação',
    video: '/videos/algoritmo.mp4',
    imagem: '/images/algoritmo.gif',
    descricao: 'Sequência organizada de instruções ou passos utilizada para resolver um problema ou realizar uma tarefa.',
    exemploPt: 'O algoritmo mostra os passos para resolver um problema.',
    exemploGlosa: 'ALGORITMO-ENSINAR COMO PASSO-PROBLEMA-RESOLVER'
  },
  {
    id: 'variavel',
    termo: 'Variável',
    categoria: 'Programação',
    video: '/videos/variavel.mp4',
    imagem: '/images/variavel.jpg',
    descricao: 'Espaço na memória utilizado para armazenar um valor que pode ser utilizado ou alterado durante a execução de um programa.',
    exemploPt: 'A variável armazena o nome do usuário.',
    exemploGlosa: 'VARIÁVEL-NOME-USUÁRIO/PESSOA-VARIÁVEL GUARDAR'
  },
  {
    id: 'laco-de-repeticao',
    termo: 'Laço de Repetição',
    categoria: 'Programação',
    video: '/videos/laco-de-repeticao.mp4',
    imagem: '/images/laco-de-repeticao.png',
    descricao: 'Estrutura utilizada para executar um conjunto de instruções repetidamente enquanto uma condição for atendida ou durante uma quantidade determinada de vezes.',
    exemploPt: 'O laço de repetição executa o código várias vezes.',
    exemploGlosa: 'REPETIÇÃO-CÓDIGO-REPETIR EXECUTAR-VÁRIAS-VEZES'
  },
  {
    id: 'java',
    termo: 'Java',
    categoria: 'Programação',
    video: '/videos/java.mp4',
    imagem: '/images/java.png',
    descricao: 'Linguagem de programação orientada a objetos utilizada para desenvolver diferentes tipos de aplicações.',
    exemploPt: 'Eu uso Java para desenvolver programas.',
    exemploGlosa: 'EU-JAVA-USAR-PROGRAMA-DESENVOLVER'
  },
  {
    id: 'html',
    termo: 'HTML',
    categoria: 'Programação',
    video: '/videos/html.mp4',
    imagem: '/images/html.png',
    descricao: 'Linguagem de marcação utilizada para estruturar o conteúdo de páginas da Web.',
    exemploPt: 'Eu uso HTML para criar a estrutura de uma página.',
    exemploGlosa: 'EU-HTML-USAR-CRIAR-ESTRUTURA-PÁGINA'
  },
  {
    id: 'css',
    termo: 'CSS',
    categoria: 'Programação',
    video: '/videos/css.mp4',
    imagem: '/images/css.png',
    descricao: 'Linguagem de estilos utilizada para definir a aparência e a apresentação de páginas da Web.',
    exemploPt: 'Eu uso o CSS para alterar o visual da página.',
    exemploGlosa: 'EU-CSS-IMAGEM SITE CRIAR USAR-MUDAR-APARÊNCIA-PÁGINA'
  },
  {
    id: 'javascript',
    termo: 'JavaScript',
    categoria: 'Programação',
    video: '/videos/javascript.mp4',
    imagem: '/images/javascript.jpg',
    descricao: 'Linguagem de programação utilizada principalmente para adicionar comportamentos e interatividade a páginas e aplicações Web.',
    exemploPt: 'Eu uso JavaScript para adicionar interatividade ao site.',
    exemploGlosa: 'EU-JAVASCRIPT-USAR-SITE-INTERAÇÃO PESSOA'
  },
  {
    id: 'python',
    termo: 'Python',
    categoria: 'Programação',
    video: '/videos/python.mp4',
    imagem: '/images/python.webp',
    descricao: 'Linguagem de programação de alto nível, conhecida por sua sintaxe relativamente simples e utilizada em áreas como Web, automação, análise de dados e inteligência artificial.',
    exemploPt: 'Eu uso Python para programar.',
    exemploGlosa: 'EU-PYTHON-USAR-PROGRAMAR FAZER'
  },
  {
    id: 'vscode',
    termo: 'VSCode',
    categoria: 'Programação',
    video: '/videos/vscode.mp4',
    imagem: '/images/vscode.png',
    descricao: 'Editor de código utilizado para escrever e editar programas.',
    exemploPt: 'Estou utilizando o VSCode para programar.',
    exemploGlosa: 'VSCODE EDITOR CÓDIGO PROGRAMAR'
  },
  {
    id: 'github',
    termo: 'GitHub',
    categoria: 'Programação',
    video: '/videos/github.mp4',
    imagem: '/images/github.jpg',
    descricao: 'Plataforma utilizada para hospedar projetos de software, armazenar código e facilitar a colaboração entre desenvolvedores.',
    exemploPt: 'Eu uso o GitHub para armazenar e compartilhar meus projetos.',
    exemploGlosa: 'EU-PLATAFORMA GITHUB-USAR-PROJETO-GUARDAR TAMBÉM-COMPARTILHAR'
  },
  {
    id: 'potencia',
    termo: 'Potência',
    categoria: 'Eletricidade',
    video: '/videos/potencia.mp4',
    imagem: '/images/potencia.jpg',
    descricao: 'Quantidade de energia elétrica transferida ou consumida por unidade de tempo, medida em watts (W).',
    exemploPt: 'A potência do aparelho é alta.',
    exemploGlosa: 'APARELHO-POTÊNCIA-ALTA'
  },
  {
    id: 'resistor',
    termo: 'Resistor',
    categoria: 'Eletricidade',
    video: '/videos/resistor.mp4',
    imagem: '/images/resistor.jpg',
    descricao: 'Componente que limita a passagem da corrente elétrica e transforma parte da energia elétrica em calor.',
    exemploPt: 'O resistor limita a corrente elétrica.',
    exemploGlosa: 'RESISTOR-CORRENTE-ELÉTRICA-LIMITAR / CONTROLAR'
  },
  {
    id: 'tensao',
    termo: 'Tensão',
    categoria: 'Eletricidade',
    video: '/videos/tensao.mp4',
    imagem: '/images/tensao.png',
    descricao: 'Diferença de potencial elétrico que impulsiona a corrente elétrica em um circuito, medida em volts (V).',
    exemploPt: 'A tensão da tomada é alta.',
    exemploGlosa: 'TOMADA-TENSÃO-ALTA'
  },
  {
    id: 'corrente-eletrica',
    termo: 'Corrente Elétrica',
    categoria: 'Eletricidade',
    video: '/videos/corrente-eletrica.mp4',
    imagem: '/images/corrente-eletrica.jpg',
    descricao: 'Movimento ordenado de cargas elétricas através de um condutor, medido em ampères (A).',
    exemploPt: 'A corrente elétrica está passando pelo fio.',
    exemploGlosa: 'FIO-CORRENTE-ELÉTRICA-TER PASSAR'
  },
  {
    id: 'cabo',
    termo: 'Cabo',
    categoria: 'Eletricidade',
    video: '/videos/cabo.mp4',
    imagem: '/images/cabo.jpg',
    descricao: 'Conjunto de fios ou condutores, geralmente revestidos por isolamento, usado para transportar energia elétrica ou sinais.',
    exemploPt: 'O cabo está conectado ao computador.',
    exemploGlosa: 'CABO-COMPUTADOR-CONECTAR'
  },
  {
    id: 'multimetro',
    termo: 'Multímetro',
    categoria: 'Eletricidade',
    video: '/videos/multimetro.mp4',
    imagem: '/images/multimetro.webp',
    descricao: 'Instrumento usado para medir grandezas elétricas, como tensão, corrente e resistência.',
    exemploPt: 'O multímetro mede a tensão elétrica.',
    exemploGlosa: 'MULTÍMETRO-TENSÃO-ELÉTRICA-MEDIR'
  },
  {
    id: 'circuito-serie',
    termo: 'Circuito em Série',
    categoria: 'Eletricidade',
    video: '/videos/circuito-serie.mp4',
    imagem: '/images/circuito-serie.jpg',
    descricao: 'Circuito onde os componentes estão conectados em sequência, formando um único caminho para a corrente.',
    exemploPt: 'Os componentes do circuito em série estão conectados em sequência.',
    exemploGlosa: 'CIRCUITO-SÉRIE-COMPONENTES-SEQUÊNCIA-CONECTAR'
  },
  {
    id: 'circuito-paralelo',
    termo: 'Circuito em Paralelo',
    categoria: 'Eletricidade',
    video: '/videos/circuito-paralelo.mp4',
    imagem: '/images/circuito-paralelo.jpg',
    descricao: 'Circuito onde os componentes estão conectados em paralelo, formando múltiplos caminhos para a corrente.',
    exemploPt: 'Os componentes do circuito em paralelo têm caminhos separados.',
    exemploGlosa: 'CIRCUITO-PARALELO-CAMINHOS-SEPARADOS'
  },
  {
    id: 'alicate-universal',
    termo: 'Alicate Universal',
    categoria: 'Eletricidade',
    video: '/videos/alicate-universal.mp4',
    imagem: '/images/alicate.jpg',
    descricao: 'Ferramenta de mão usada para segurar, cortar e dobrar fios elétricos.',
    exemploPt: 'O alicate universal segura e corta fios.',
    exemploGlosa: 'ALICATE-UNIVERSAL-FIO-SEGURAR-CORTAR'
  },
  {
    id: 'alicate-de-corte',
    termo: 'Alicate de Corte',
    categoria: 'Eletricidade',
    video: '/videos/alicate-corte.mp4',
    imagem: '/images/alicate-de-corte.jpg',
    descricao: 'Ferramenta de mão usada para cortar fios elétricos.',
    exemploPt: 'O alicate de corte corta os fios elétricos.',
    exemploGlosa: 'ALICATE-DE-CORTE-FIO-CORTAR'
  },
  {
    id: 'alicate-decapador',
    termo: 'Alicate Decapador',
    categoria: 'Eletricidade',
    video: '/videos/alicate-decapador.mp4',
    imagem: '/images/alicate-decapador.jpg',
    descricao: 'Ferramenta de mão usada para remover o isolante dos fios elétricos.',
    exemploPt: 'O alicate decapador remove o isolante do fio.',
    exemploGlosa: 'ALICATE-DECAPADOR-FIO-ISOLANTE-REMOVER'
  },
  {
    id: 'navegador-de-internet',
    termo: 'Navegador de Internet',
    categoria: 'Redes',
    video: '/videos/navegador-de-internet.mp4',
    imagem: '/images/navegador-de-internet.png',
    descricao: 'Programa usado para acessar e visualizar páginas e conteúdos da Internet.',
    exemploPt: 'O navegador de Internet está aberto.',
    exemploGlosa: 'NAVEGADOR-INTERNET-ABRIR'
  },
  {
    id: 'Google Chrome',
    termo: 'Google Chrome',
    categoria: 'Redes',
    video: '/videos/google-chrome.mp4',
    imagem: '/images/google-chrome.jpg',
    descricao: 'Navegador desenvolvido pelo Google usado para acessar sites e conteúdos da Internet.',
    exemploPt: 'Eu uso o Google Chrome para acessar sites.',
    exemploGlosa: 'EU-GOOGLE-CHROME-USAR-ACESSAR-SITE'
  },
  {
    id: 'edge',
    termo: 'Edge',
    categoria: 'Redes',
    video: '/videos/edge.mp4',
    imagem: '/images/edge.jpg',
    descricao: 'Navegador desenvolvido pela Microsoft para acessar sites e serviços da Internet.',
    exemploPt: 'Eu uso o Edge para navegar na Internet.',
    exemploGlosa: 'EU-EDGE-USAR-NAVEGAR-INTERNET'
  },
  {
    id: 'firefox',
    termo: 'Firefox',
    categoria: 'Redes',
    video: '/videos/firefox.mp4',
    imagem: '/images/firefox.jpg',
    descricao: 'Navegador desenvolvido pela Mozilla usado para acessar páginas e conteúdos da Internet.',
    exemploPt: 'Eu uso o Firefox para acessar páginas da Web.',
    exemploGlosa: 'EU-FIREFOX-USAR-ACESSAR-PÁGINA'
  },
  {
    id: 'internet-explorer',
    termo: 'Internet Explorer',
    categoria: 'Redes',
    video: '/videos/internet-explorer.mp4',
    imagem: '/images/internet-explorer.jpg',
    descricao: 'Navegador de internet desenvolvido pela Microsoft.',
    exemploPt: 'O Internet Explorer era usado para acessar sites.',
    exemploGlosa: 'INTERNET EXPLORER NAVEGADOR ACESSAR SITE'
  },
  {
    id: 'safari',
    termo: 'Safari',
    categoria: 'Redes',
    video: '/videos/safari.mp4',
    imagem: '/images/safari.jpg',
    descricao: 'Navegador de internet desenvolvido pela Apple.',
    exemploPt: 'O Safari permite acessar páginas da internet.',
    exemploGlosa: 'SAFARI NAVEGADOR INTERNET ACESSAR'
  },
  {
    id: 'abas',
    termo: 'Abas',
    categoria: 'Redes',
    video: '/videos/abas.mp4',
    imagem: '/images/abas.webp',
    descricao: 'Espaços separados dentro do navegador que permitem abrir várias páginas ao mesmo tempo.',
    exemploPt: 'Eu abri várias abas no navegador.',
    exemploGlosa: 'EU-ABRIR-VÁRIAS-ABAS VÁRIAS-ABRIR'
  },
  {
    id: 'maximizar-e-minimizar',
    termo: 'Maximizar e Minimizar',
    categoria: 'Redes',
    video: '/videos/maximizar.mp4',
    imagem: '/images/maximizar-e-minimizar.jpg',
    descricao: 'Funções que aumentam ou reduzem a janela do programa na tela.',
    exemploPt: 'Eu posso maximizar e minimizar a janela.',
    exemploGlosa: 'JANELA-MAXIMIZAR-MINIMIZAR'
  },
  {
    id: 'maximizar',
    termo: 'Maximizar',
    categoria: 'Redes',
    video: '/videos/maximizar.mp4',
    imagem: '/images/maximizar-e-minimizar.jpg',
    descricao: 'Ação da janela que amplia o tamanho na tela.',
    exemploPt: 'Eu posso maximizar a janela do programa.',
    exemploGlosa: 'JANELA-MAXIMIZAR'
  },
  {
    id: 'minimizar',
    termo: 'Minimizar',
    categoria: 'Redes',
    video: '/videos/minimizar.mp4',
    imagem: '/images/maximizar-e-minimizar.jpg',
    descricao: 'Ação da janela que reduz o tamanho na tela.',
    exemploPt: 'Eu posso minimizar a janela do programa.',
    exemploGlosa: 'JANELA-MINIMIZAR'
  },
  {
    id: 'virus',
    termo: 'Vírus',
    categoria: 'Redes',
    video: '/videos/virus.mp4',
    imagem: '/images/virus.jpg',
    descricao: 'Programa ou código malicioso que pode prejudicar, alterar ou roubar dados de um computador ou sistema.',
    exemploPt: 'O vírus infectou o computador.',
    exemploGlosa: 'VÍRUS-COMPUTADOR-VÍRUS-INFECTAR'
  },
  {
    id: 'antivirus',
    termo: 'Antivírus',
    categoria: 'Redes',
    video: '/videos/antivirus.mp4',
    imagem: '/images/antivirus.webp',
    descricao: 'Programa criado para detectar, bloquear e remover vírus e outros tipos de malware.',
    exemploPt: 'O antivírus protege o computador.',
    exemploGlosa: 'ANTIVÍRUS-COMPUTADOR-PROTEGER'
  },
  {
    id: 'backup',
    termo: 'Backup',
    categoria: 'Redes',
    video: '/videos/backup.mp4',
    imagem: '/images/backup.jpg',
    descricao: 'Cópia de segurança de arquivos e dados feita para evitar sua perda.',
    exemploPt: 'Eu fiz um backup dos meus arquivos.',
    exemploGlosa: 'EU-BACKUP-ARQUIVO-FAZER'
  },
  {
    id: 'link',
    termo: 'Link',
    categoria: 'Redes',
    video: '/videos/link.mp4',
    imagem: '/images/link.jpg',
    descricao: 'Endereço que permite acessar outra página, arquivo ou recurso na Internet.',
    exemploPt: 'Eu cliquei no link para abrir a página.',
    exemploGlosa: 'EU-LINK-CLICAR-ABRIR-PÁGINA'
  }
];

// O quiz usa os mesmos vídeos locais, com apenas os campos necessários.
// As alternativas são o termo atual e os três seguintes da mesma categoria.
// Os scripts do quiz embaralham essas opções ao exibir a pergunta.
const TERMOS_LOCAIS = TERMOS.map(({ id, termo, categoria, video }) => {
  const termosDaCategoria = TERMOS.filter((item) => item.categoria === categoria);
  const indiceAtual = termosDaCategoria.findIndex((item) => item.id === id);

  const opcoes = Array.from({ length: 4 }, (_, deslocamento) => {
    const indiceOpcao = (indiceAtual + deslocamento) % termosDaCategoria.length;
    return termosDaCategoria[indiceOpcao].termo;
  });

  return { id, termo, categoria, video, opcoes };
});
