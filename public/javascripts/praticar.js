const PERIMETRO_DO_ANEL = 2 * Math.PI * 52;

const FORMAS_DAS_ALTERNATIVAS = [
  { classe: 'forma-a', letra: 'A' },
  { classe: 'forma-b', letra: 'B' },
  { classe: 'forma-c', letra: 'C' },
  { classe: 'forma-d', letra: 'D' }
];

let categoriaAtual = 'Hardware';
let perguntasAtivas = [];
let perguntaAtual = 0;
let respostasDaTentativa = [];
let perguntaRespondida = false;
let progressoPronto = false;
// Alternativa marcada na etapa 1 (ainda não confirmada).
let alternativaSelecionada = null;

function termosDoProjeto() {
  return typeof TERMOS_LOCAIS !== 'undefined' && Array.isArray(TERMOS_LOCAIS) ? TERMOS_LOCAIS : [];
}

function termoPorNome(nome) {
  return termosDoProjeto().find((item) => item.termo === nome) || null;
}

// Escapa texto antes de entrar em innerHTML (nomes de área vêm dos dados locais).
function escaparHtml(texto) {
  const mapa = {
    '\u0026': '\u0026amp;',
    '\u003C': '\u0026lt;',
    '\u003E': '\u0026gt;',
    '"': '\u0026quot;',
    "'": '\u0026#39;'
  };

  return String(texto).replace(/[&<>"']/g, (c) => mapa[c]);
}

function termosDaCategoria(categoria) {
  const todos = termosDoProjeto();
  if (categoria === 'Todos') return todos;
  return todos.filter((item) => item.categoria === categoria);
}

function totalDaCategoria(categoria) {
  return termosDaCategoria(categoria).length;
}

function progressoDisponivel() {
  return !!(window.Progresso && window.Progresso.quizzesConcluidos);
}

function obterQuizzesConcluidos() {
  return progressoDisponivel() ? window.Progresso.quizzesConcluidos() : [];
}

function lerPontuacao(categoria) {
  if (!progressoDisponivel() || typeof window.Progresso.pontuacaoDe !== 'function') return {};
  return window.Progresso.pontuacaoDe(categoria) || {};
}

function formatarResultado(resultado) {
  if (!resultado) return '--';
  const rotuloAcertos = resultado.acertos === 1 ? 'acerto' : 'acertos';
  const rotuloErros = resultado.erros === 1 ? 'erro' : 'erros';
  const placar = `${resultado.acertos} ${rotuloAcertos} · ${resultado.erros} ${rotuloErros}`;
  return resultado.semRegistro ? `${placar} · ${resultado.semRegistro} sem registro` : placar;
}

function resumoDaCategoria(categoria) {
  const total = totalDaCategoria(categoria);
  const registro = lerPontuacao(categoria);
  const concluido = obterQuizzesConcluidos().includes(categoria);

  let concluidas = Number(registro.melhor_progresso);
  if (!Number.isFinite(concluidas) || concluidas < 0) concluidas = 0;
  concluidas = Math.min(Math.round(concluidas), total);
  if (concluido && total > 0) concluidas = total;

  const porcentagem = total > 0 ? Math.round((concluidas / total) * 100) : 0;
  const acertosSalvos = Number(registro.ultima_pontuacao);
  const errosSalvos = Number(registro.ultimo_erros);
  const temResultado = registro.ultima_pontuacao !== undefined && Number.isFinite(acertosSalvos) && acertosSalvos >= 0;

  return {
    total,
    concluidas,
    porcentagem,
    concluido,
    emAndamento: !!registro.tentativa || (!concluido && concluidas > 0),
    ultimoResultado: temResultado
      ? {
          acertos: Math.round(acertosSalvos),
          erros: Number.isFinite(errosSalvos) && errosSalvos >= 0 ? Math.round(errosSalvos) : 0,
          semRegistro: Number(registro.questoes_sem_registro) || 0
        }
      : null
  };
}

function desenharAnel(categoria, resumo) {
  const anel = document.querySelector(`.donut[data-donut="${categoria}"]`);
  if (!anel) return;

  const valor = anel.querySelector('.donut-value');
  if (valor) {
    valor.style.strokeDasharray = String(PERIMETRO_DO_ANEL);
    valor.style.strokeDashoffset = String(PERIMETRO_DO_ANEL * (1 - resumo.porcentagem / 100));
  }

  anel.classList.toggle('is-completo', resumo.concluido);

  const centro = anel.querySelector('.donut-center');
  if (!centro) return;

  if (resumo.concluido) {
    centro.innerHTML = '<span class="donut-pct">100%</span>';
    return;
  }

  const pct = `<span class="donut-pct">${resumo.porcentagem}%</span>`;

  // No Simulado Geral o círculo mostra apenas o percentual.
  if (categoria === 'Todos') {
    centro.innerHTML = pct;
    return;
  }

  const status = resumo.emAndamento ? 'Em andamento' : 'Não iniciado';
  centro.innerHTML = `${pct}<span class="donut-status">${status}</span>`;
}

function atualizarDadosDoCard(categoria, resumo) {
  const card = document.getElementById(`card-${categoria}`);
  if (!card) return;

  desenharAnel(categoria, resumo);

  const botao = card.querySelector('.btn-card-start');
  botao.disabled = !progressoPronto || resumo.total === 0;
  botao.querySelector('[data-acao-quiz]').textContent = 'Começar';

  const concluidasEl = card.querySelector('[data-stat="concluidas"]');
  if (concluidasEl) concluidasEl.textContent = String(resumo.concluidas);

  const totalEl = card.querySelector('[data-stat="total"]');
  if (totalEl) totalEl.textContent = String(resumo.total);

  const resultadoEl = card.querySelector('[data-stat="resultado"]');
  if (resultadoEl) resultadoEl.textContent = formatarResultado(resumo.ultimoResultado);
}

function desenharEstrelas(quantidade) {
  const container = document.getElementById('starsRow');
  if (!container) return;

  const total = CATEGORIAS_DA_PROGRESSAO.length;
  if (container.children.length !== total) {
    container.innerHTML = '';
    for (let indice = 0; indice < total; indice += 1) {
      const estrela = document.createElement('span');
      estrela.className = 'star';
      estrela.innerHTML = '<i class="fa-solid fa-star"></i>';
      container.appendChild(estrela);
    }
  }

  Array.from(container.children).forEach((estrela, indice) => {
    estrela.classList.toggle('preenchida', indice < quantidade);
  });
}

function desenharBarraDeProgresso(concluidos, total) {
  const pontos = document.getElementById('progressDots');
  const preenchimento = document.getElementById('progressFill');
  if (!pontos || total <= 0) return;

  if (pontos.children.length !== total) {
    pontos.innerHTML = '';
    for (let indice = 0; indice < total; indice += 1) {
      const ponto = document.createElement('span');
      ponto.className = 'progress-dot';
      pontos.appendChild(ponto);
    }
  }

  Array.from(pontos.children).forEach((ponto, indice) => {
    ponto.classList.toggle('ativo', indice < concluidos);
  });

  if (!preenchimento) return;

  if (concluidos <= 0) {
    preenchimento.style.width = '0%';
    return;
  }

  // A barra vai de ponta a ponta; cada estrela conquistada preenche até o
  // centro dela e, ao concluir tudo, o preenchimento vai até o fim da trilha.
  const largura = concluidos >= total ? 100 : ((concluidos - 0.5) / total) * 100;
  preenchimento.style.width = `${Math.max(0, Math.min(100, largura))}%`;
}

function atualizarProgresso() {
  const concluidos = obterQuizzesConcluidos();
  const total = CATEGORIAS_DA_PROGRESSAO.length;

  CATEGORIAS_DA_PROGRESSAO.forEach((categoria) => {
    const resumo = resumoDaCategoria(categoria);
    const card = document.getElementById(`card-${categoria}`);
    if (card) card.classList.toggle('completed', resumo.concluido);
    atualizarDadosDoCard(categoria, resumo);
  });

  const porcentagem = total ? Math.round((concluidos.length / total) * 100) : 0;

  const textoEl = document.getElementById('progressText');
  if (textoEl) textoEl.textContent = `${concluidos.length} / ${total} Concluídos (${porcentagem}%)`;

  desenharEstrelas(concluidos.length);
  desenharBarraDeProgresso(concluidos.length, total);
}

function celebrarNaSelecao() {
  if (!progressoPronto || !document.getElementById('selectionScreen').getClientRects().length) return;
  if (obterQuizzesConcluidos().length !== CATEGORIAS_DA_PROGRESSAO.length) return;
  if (lerPontuacao(CHAVE_CELEBRACAO_PRATICAR).exibida) return;
  TentativasQuiz.gravar(CHAVE_CELEBRACAO_PRATICAR, { exibida: true });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const camada = document.createElement('div');
  camada.className = 'confetes-pratica';
  camada.setAttribute('aria-hidden', 'true');
  const cores = ['#fbbf24', '#c4b5fd', '#8b5cf6', '#38bdf8', '#34d399'];
  for (let i = 0; i < 48; i++) {
    const papel = document.createElement('span');
    papel.style.setProperty('--x', `${Math.random() * 100}%`);
    papel.style.setProperty('--desvio', `${Math.random() * 140 - 70}px`);
    papel.style.setProperty('--giro', `${Math.random() * 720 - 360}deg`);
    papel.style.setProperty('--duracao', `${1.3 + Math.random() * 1.1}s`);
    papel.style.setProperty('--atraso', `${Math.random() * 0.35}s`);
    papel.style.setProperty('--cor', cores[i % cores.length]);
    camada.appendChild(papel);
  }
  document.getElementById('selectionScreen').appendChild(camada);
  window.setTimeout(() => camada.remove(), 2800);
}

function iniciarQuiz(categoria) {
  if (!progressoPronto || !CATEGORIAS_DA_PROGRESSAO.includes(categoria)) return;
  const termos = termosDaCategoria(categoria);
  if (termos.length === 0) return;
  categoriaAtual = categoria;
  const tentativa = TentativasQuiz.abrir(categoria, termos);
  perguntasAtivas = tentativa.perguntas;
  respostasDaTentativa = tentativa.respostas;
  perguntaAtual = respostasDaTentativa.length;

  const selecao = document.getElementById('selectionScreen');
  const tela = document.getElementById('quizScreen');
  const corpo = document.querySelector('#quizScreen .quiz-body-grid');
  const painelResultado = document.getElementById('resultPanel');
  if (selecao) selecao.style.display = 'none';
  if (tela) tela.style.display = 'block';
  if (corpo) corpo.style.display = '';
  if (painelResultado) painelResultado.style.display = 'none';

  carregarPergunta(perguntaAtual);
  document.getElementById('qTitle').focus();
}

function voltarParaSelecao() {
  perguntaRespondida = false;
  alternativaSelecionada = null;

  const tela = document.getElementById('quizScreen');
  const selecao = document.getElementById('selectionScreen');
  if (tela) tela.style.display = 'none';
  if (selecao) selecao.style.display = 'block';

  pararVideoDaPergunta();
  atualizarBarraDeProgresso(0);
  atualizarContadorDaPergunta(0, perguntasAtivas.length);
  atualizarProgresso();
  celebrarNaSelecao();
}

function obterImagemPadrao() {
  return "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23e2e8f0'/><text x='50%' y='55%' font-size='28' text-anchor='middle' dominant-baseline='middle'>?</text></svg>";
}

function videoDaPergunta() {
  return document.getElementById('prVideo');
}

function avisoDaPergunta() {
  return document.getElementById('prVideoAviso');
}

function pararVideoDaPergunta() {
  const video = videoDaPergunta();
  if (!video) return;
  video.pause();
  if (window.VideoYoutube) window.VideoYoutube.esconder(video);
}

// Largura da barra de progresso (gradiente da marca) dentro do cabeçalho do quiz.
function atualizarBarraDeProgresso(percentual) {
  const valor = Math.max(0, Math.min(100, Math.round(Number(percentual) || 0)));
  const preenchimento = document.getElementById('quizProgressFill');
  const barra = document.getElementById('quizProgress');

  if (preenchimento) preenchimento.style.width = `${valor}%`;
  if (barra) {
    barra.setAttribute('aria-valuenow', String(valor));
    barra.style.setProperty('--quiz-progresso', `${valor}%`);
  }
}

// Contador "Pergunta X de Y" exibido na extremidade direita do cabeçalho.
function atualizarContadorDaPergunta(indice, total) {
  const contador = document.getElementById('qCounter');
  if (!contador) return;

  const totalSeguro = Number(total) || 0;
  if (!totalSeguro) {
    contador.textContent = 'Pergunta 1 de 1';
    return;
  }

  const atual = Math.min(Math.max(Number(indice) || 0, 0) + 1, totalSeguro);
  contador.textContent = `Pergunta ${atual} de ${totalSeguro}`;
}

function carregarVideoDaPergunta(pergunta) {
  const video = videoDaPergunta();
  const aviso = avisoDaPergunta();
  const controles = document.getElementById('prVideoControles');
  if (!video) return;

  if (aviso) aviso.classList.remove('esta-visivel');
  if (controles) controles.hidden = false;

  const fonte = pergunta && pergunta.video ? pergunta.video : '';

  if (!fonte) {
    if (window.VideoYoutube) window.VideoYoutube.esconder(video);
    video.style.display = '';
    video.removeAttribute('src');
    video.load();
    if (aviso) aviso.classList.add('esta-visivel');
    if (controles) controles.hidden = true;
    return;
  }

  // Link do YouTube: toca no iframe, sem controles para não entregar a resposta.
  if (window.VideoYoutube && window.VideoYoutube.exibir(video, fonte, { controles: false })) {
    if (controles) controles.hidden = true;
    return;
  }

  video.pause();
  video.src = fonte;
  video.currentTime = 0;
  video.load();

  const promessa = video.play();
  if (promessa && typeof promessa.catch === 'function') promessa.catch(() => {});
}

// Player customizado idêntico ao do Sinalário:
// play/pause, barra de progresso em gradiente, tempo, velocidade e tela cheia.
function conectarPlayerDoQuiz() {
  const video = videoDaPergunta();
  if (!video) return;

  const botao = document.getElementById('prPlayBtn');
  const icone = document.getElementById('prIconeReproducao');
  const posicao = document.getElementById('prPosicao');
  const tempo = document.getElementById('prTempo');
  const player = document.getElementById('prVideoPlayer');
  const telaCheia = document.getElementById('prTelaCheia');

  const tentarReproduzir = () => {
    const promessa = video.play();
    if (promessa && typeof promessa.catch === 'function') promessa.catch(() => {});
  };

  function atualizarBotao() {
    if (!botao || !icone) return;
    const parado = video.paused;
    icone.setAttribute('d', parado ? 'M6 3v14l11-7z' : 'M4 3h4v14H4zM12 3h4v14h-4z');
    botao.title = parado ? 'Reproduzir' : 'Pausar';
    botao.setAttribute('aria-label', parado ? 'Reproduzir' : 'Pausar');
  }

  function formatarTempo(segundos) {
    const valor = Math.floor(Number(segundos) || 0);
    return `${Math.floor(valor / 60)}:${String(valor % 60).padStart(2, '0')}`;
  }

  function atualizarPosicao() {
    if (!posicao || !tempo) return;

    const duracao = Number.isFinite(video.duration) ? video.duration : 0;
    const atual = Math.min(video.currentTime || 0, duracao);

    posicao.disabled = duracao <= 0;
    posicao.max = String(duracao || 1);
    posicao.value = String(atual);
    tempo.textContent = `${formatarTempo(atual)} / ${formatarTempo(duracao)}`;
    posicao.setAttribute('aria-valuetext', tempo.textContent);

    const percentual = duracao > 0 ? (atual / duracao) * 100 : 0;
    posicao.style.setProperty(
      '--progresso-sinal',
      `${Math.max(0, Math.min(100, percentual))}%`
    );
  }

  function alternarReproducao() {
    if (video.paused) tentarReproduzir();
    else video.pause();
  }

  if (botao) botao.addEventListener('click', alternarReproducao);
  video.addEventListener('click', alternarReproducao);
  video.addEventListener('play', atualizarBotao);
  video.addEventListener('pause', atualizarBotao);
  video.addEventListener('emptied', atualizarBotao);

  for (const evento of ['timeupdate', 'durationchange', 'emptied', 'loadedmetadata']) {
    video.addEventListener(evento, atualizarPosicao);
  }

  if (posicao) {
    posicao.addEventListener('input', () => {
      if (!posicao.disabled) video.currentTime = Number(posicao.value);
    });
  }

  video.addEventListener('volumechange', () => {
    if (!video.muted) video.muted = true;
  });

  if (telaCheia && player && document.fullscreenEnabled && player.requestFullscreen) {
    telaCheia.hidden = false;
    telaCheia.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement === player) await document.exitFullscreen();
        else await player.requestFullscreen();
      } catch {
        // O navegador pode cancelar a transição; o vídeo continua na página.
      }
    });

    document.addEventListener('fullscreenchange', () => {
      const texto = document.fullscreenElement === player ? 'Sair da tela cheia' : 'Tela cheia';
      telaCheia.title = texto;
      telaCheia.setAttribute('aria-label', texto);
    });
  }

  const menuVelocidade = document.querySelector('#prVideoPlayer .velocidade-menu');
  const botaoVelocidade = document.getElementById('prVelocidade');
  const listaVelocidade = document.getElementById('prVelocidadeLista');
  const rotuloVelocidade = document.getElementById('prVelocidadeAtual');

  if (menuVelocidade && botaoVelocidade && listaVelocidade && rotuloVelocidade
      && !menuVelocidade.dataset.pronto) {
    menuVelocidade.dataset.pronto = 'true';

    const rotuloDaTaxa = (taxa) => (Number(taxa) === 1
      ? 'Normal'
      : `${Number(taxa).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}×`);

    const marcarTaxa = (taxa) => {
      rotuloVelocidade.textContent = rotuloDaTaxa(taxa);
      Array.from(listaVelocidade.querySelectorAll('[data-taxa]')).forEach((item) => {
        item.setAttribute('aria-selected', String(Number(item.dataset.taxa) === Number(taxa)));
      });
    };

    const abrirLista = (abrir) => {
      listaVelocidade.hidden = !abrir;
      botaoVelocidade.setAttribute('aria-expanded', String(abrir));
    };

    const aplicarTaxa = (taxa) => {
      video.defaultPlaybackRate = taxa;
      video.playbackRate = taxa;
      marcarTaxa(taxa);
    };

    botaoVelocidade.addEventListener('click', (evento) => {
      evento.stopPropagation();
      abrirLista(listaVelocidade.hidden);
    });

    const escolherItem = (evento) => {
      const item = evento.target.closest('[data-taxa]');
      if (!item) return;
      evento.preventDefault();
      aplicarTaxa(Number(item.dataset.taxa));
      abrirLista(false);
      botaoVelocidade.focus();
    };

    listaVelocidade.addEventListener('click', escolherItem);
    listaVelocidade.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter' || evento.key === ' ') escolherItem(evento);
    });

    document.addEventListener('click', (evento) => {
      if (!(evento.target instanceof Element)
        || !evento.target.closest('#prVideoPlayer .velocidade-menu')) {
        abrirLista(false);
      }
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape') abrirLista(false);
    });

    video.addEventListener('ratechange', () => {
      const taxa = video.playbackRate;
      marcarTaxa(taxa);
      if (video.defaultPlaybackRate !== taxa) video.defaultPlaybackRate = taxa;
    });

    marcarTaxa(Number(video.playbackRate) || 1);
  }

  atualizarBotao();
  atualizarPosicao();
}

function nomesDasOpcoes(pergunta) {
  const opcoes = Array.isArray(pergunta.opcoes) ? pergunta.opcoes : [];
  const validas = opcoes.filter((nome) => termoPorNome(nome));

  if (validas.includes(pergunta.termo)) return validas;
  return [pergunta.termo, ...validas];
}

function carregarPergunta(indice) {
  perguntaRespondida = false;
  alternativaSelecionada = null;
  prepararEtapaDeSelecao();

  if (indice >= perguntasAtivas.length) {
    mostrarResultado();
    return;
  }

  const pergunta = perguntasAtivas[indice];
  const total = perguntasAtivas.length;

  const tituloEl = document.getElementById('qTitle');
  if (tituloEl) {
    // A área em roxo + negrito; o restante do enunciado em texto normal.
    tituloEl.innerHTML =
      `Qual termo de <span class="quiz-area">${escaparHtml(pergunta.categoria)}</span> está sendo sinalizado?`;
  }

  // Mantém o contador e a barra sincronizados com a pergunta exibida.
  atualizarContadorDaPergunta(indice, total);
  atualizarBarraDeProgresso((indice / total) * 100);

  carregarVideoDaPergunta(pergunta);

  const container = document.getElementById('optionsContainer');
  container.innerHTML = '';

  TentativasQuiz.embaralhar(nomesDasOpcoes(pergunta)).forEach((nome, indice) => {
    const opcao = termoPorNome(nome);
    if (!opcao) return;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'option-btn-card';
    card.dataset.termo = opcao.termo;
    card.setAttribute('aria-pressed', 'false');
    card.addEventListener('click', () => selecionarAlternativa(opcao.termo, card));

    const forma = FORMAS_DAS_ALTERNATIVAS[indice % FORMAS_DAS_ALTERNATIVAS.length];
    const marcador = document.createElement('span');
    marcador.className = `forma-opcao ${forma.classe}`;
    marcador.textContent = forma.letra;
    marcador.setAttribute('aria-hidden', 'true');

    const texto = document.createElement('span');
    texto.className = 'option-term-text';
    texto.textContent = opcao.termo;

    card.appendChild(marcador);
    card.appendChild(texto);
    container.appendChild(card);
  });
}

function marcarCorreto(card, rotulo) {
  card.classList.add('correct');

  const marcador = document.createElement('span');
  marcador.className = 'answer-status-tag';
  marcador.innerHTML = `<i class="fa-solid fa-check"></i> ${rotulo}`;
  card.appendChild(marcador);
}

// Volta o rodapé para a ETAPA 1 (selecionar): sem feedback e com "Confirmar" desabilitado.
function prepararEtapaDeSelecao() {
  const feedback = document.getElementById('qFeedback');
  if (feedback) {
    feedback.hidden = true;
    feedback.textContent = '';
    feedback.classList.remove('is-correct', 'is-wrong');
  }

  const botao = document.getElementById('qConfirmar');
  if (botao) {
    botao.disabled = true;
    botao.dataset.modo = 'confirmar';
  }

  const texto = document.getElementById('qAcaoTexto');
  if (texto) texto.textContent = 'Confirmar';
}

// ETAPA 1: apenas destaca a alternativa escolhida (o usuário pode trocar livremente).
function selecionarAlternativa(termo, card) {
  if (perguntaRespondida) return;

  alternativaSelecionada = { termo, card };

  document.querySelectorAll('#optionsContainer .option-btn-card').forEach((outro) => {
    const escolhido = outro === card;
    outro.classList.toggle('selected', escolhido);
    outro.setAttribute('aria-pressed', escolhido ? 'true' : 'false');
  });

  const botao = document.getElementById('qConfirmar');
  if (botao) botao.disabled = false;
}

// ETAPA 2: valida a resposta, pinta certa/errada, mostra o feedback e libera o "Avançar".
function confirmarResposta() {
  if (perguntaRespondida || !alternativaSelecionada) return;

  const pergunta = perguntasAtivas[perguntaAtual];
  if (!pergunta) return;

  perguntaRespondida = true;

  const respostaEscolhida = alternativaSelecionada.termo;
  const cardClicado = alternativaSelecionada.card;
  const respostaCorreta = pergunta.termo;

  const todosOsCards = document.querySelectorAll('#optionsContainer .option-btn-card');
  todosOsCards.forEach((card) => {
    card.disabled = true;
    card.classList.remove('selected');
  });

  const feedback = document.getElementById('qFeedback');
  const acertou = respostaEscolhida === respostaCorreta;
  respostasDaTentativa.push(acertou);

  if (acertou) {
    marcarCorreto(cardClicado, 'Correto');
    if (feedback) {
      feedback.textContent = 'Parabéns! Você acertou!';
      feedback.classList.add('is-correct');
    }
  } else {
    cardClicado.classList.add('wrong');
    const marcador = document.createElement('span');
    marcador.className = 'answer-status-tag';
    marcador.innerHTML = '<i class="fa-solid fa-xmark"></i> Incorreto';
    cardClicado.appendChild(marcador);
    todosOsCards.forEach((card) => {
      if (card.dataset.termo === respostaCorreta) marcarCorreto(card, 'Resposta Certa');
    });
    if (feedback) {
      feedback.textContent = `Resposta incorreta. O sinal é ${respostaCorreta}.`;
      feedback.classList.add('is-wrong');
    }
  }

  if (feedback) feedback.hidden = false;

  const respondidas = perguntaAtual + 1;
  const total = perguntasAtivas.length;
  const ultimaPergunta = respondidas === total;

  // A barra avança assim que a resposta é confirmada.
  atualizarBarraDeProgresso((respondidas / total) * 100);

  TentativasQuiz.registrar(categoriaAtual, perguntasAtivas, respostasDaTentativa);
  atualizarProgresso();

  const botao = document.getElementById('qConfirmar');
  const texto = document.getElementById('qAcaoTexto');
  if (texto) texto.textContent = ultimaPergunta ? 'Ver Resultado' : 'Avançar';
  if (botao) {
    botao.dataset.modo = ultimaPergunta ? 'resultado' : 'avancar';
    botao.disabled = false;
    botao.focus({ preventScroll: true });
  }
}

// ETAPA 3: um único botão alterna entre "Confirmar" e "Avançar"/"Ver Resultado".
function avancarPergunta() {
  const botao = document.getElementById('qConfirmar');
  const modo = botao ? botao.dataset.modo : 'confirmar';

  if (modo === 'confirmar') {
    confirmarResposta();
    return;
  }

  if (!perguntaRespondida) return;

  if (perguntaAtual + 1 >= perguntasAtivas.length) {
    mostrarResultado();
    return;
  }

  perguntaAtual += 1;
  carregarPergunta(perguntaAtual);
  document.getElementById('qTitle').focus();
}

// Título, subtítulo e ícone do cabeçalho de conquista de acordo com o desempenho.
function classificarDesempenho(percentual) {
  if (percentual >= 90) {
    return {
      titulo: 'Excelente desempenho!',
      subtitulo: 'Você dominou o quiz de {categoria}. Continue assim!',
      icone: 'fa-trophy'
    };
  }

  if (percentual >= 70) {
    return {
      titulo: 'Muito bem!',
      subtitulo: 'Ótimo resultado em {categoria}. Falta pouco para acertar tudo.',
      icone: 'fa-medal'
    };
  }

  if (percentual >= 50) {
    return {
      titulo: 'Bom trabalho!',
      subtitulo: 'Você está no caminho certo em {categoria}. Continue praticando.',
      icone: 'fa-star'
    };
  }

  return {
    titulo: 'Continue praticando!',
    subtitulo: 'Revise os sinais de {categoria} e tente novamente.',
    icone: 'fa-seedling'
  };
}

function mostrarResultado() {
  const { acertos, erros } = TentativasQuiz.placar(respostasDaTentativa);
  const total = perguntasAtivas.length || respostasDaTentativa.length;
  const percentual = total ? Math.round((acertos / total) * 100) : 0;

  pararVideoDaPergunta();

  const corpo = document.querySelector('#quizScreen .quiz-body-grid');
  const painel = document.getElementById('resultPanel');
  if (corpo) corpo.style.display = 'none';
  // O card de resultado é um grid de 2 colunas (definido no quiz.css).
  if (painel) painel.style.display = 'grid';

  const tituloEl = document.getElementById('qTitle');
  if (tituloEl) tituloEl.textContent = 'Resultado final';

  const contadorEl = document.getElementById('qCounter');
  if (contadorEl) contadorEl.textContent = 'Quiz concluído';
  atualizarBarraDeProgresso(100);

  const definirTexto = (id, texto) => {
    const el = document.getElementById(id);
    if (el) el.textContent = texto;
  };

  const desempenho = classificarDesempenho(percentual);

  definirTexto('resultTitle', desempenho.titulo);
  definirTexto('resultSubtitle', desempenho.subtitulo.replace('{categoria}', categoriaAtual));
  definirTexto('resultPercentual', `${percentual}%`);
  definirTexto('resultPontuacao', `${acertos}/${total}`);
  definirTexto('resultAcertos', String(acertos));
  definirTexto('resultErros', String(erros));

  const iconeEl = document.getElementById('resultIcon');
  if (iconeEl) iconeEl.innerHTML = `<i class="fa-solid ${desempenho.icone}"></i>`;

  // Anel de progresso desenhado com o gradiente da marca.
  const anel = document.getElementById('resultAnelValor');
  if (anel) {
    anel.style.strokeDasharray = String(PERIMETRO_DO_ANEL);
    anel.style.strokeDashoffset = String(PERIMETRO_DO_ANEL * (1 - percentual / 100));
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  window.addEventListener('progresso-carregado', atualizarProgresso);
  const recarregar = document.getElementById('recarregarPratica');
  recarregar.addEventListener('click', () => window.location.reload());
  progressoPronto = await TentativasQuiz.carregar();
  atualizarProgresso();
  if (!progressoPronto) {
    const textoEl = document.getElementById('progressText');
    if (textoEl) textoEl.textContent = 'Não foi possível carregar seu progresso.';
    recarregar.hidden = false;
    return;
  }

  const video = videoDaPergunta();
  const aviso = avisoDaPergunta();

  conectarPlayerDoQuiz();

  if (video) {
    video.addEventListener('error', () => {
      if (aviso) aviso.classList.add('esta-visivel');
    });
  }

  const parametros = new URLSearchParams(window.location.search);
  const categoria = parametros.get('cat');
  if (categoria && CATEGORIAS_DA_PROGRESSAO.includes(categoria)) iniciarQuiz(categoria);
  else celebrarNaSelecao();
});
