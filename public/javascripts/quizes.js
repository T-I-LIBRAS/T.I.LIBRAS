const FORMAS_DAS_ALTERNATIVAS = [
  { classe: 'forma-a', letra: 'A' },
  { classe: 'forma-b', letra: 'B' },
  { classe: 'forma-c', letra: 'C' },
  { classe: 'forma-d', letra: 'D' }
];

const CATEGORIAS_DO_QUIZ = {
  hardware: 'Hardware',
  software: 'Software',
  programacao: 'Programação',
  eletricidade: 'Eletricidade',
  redes: 'Redes'
};

function termosDoProjeto() {
  return typeof TERMOS_LOCAIS !== 'undefined' && Array.isArray(TERMOS_LOCAIS)
    ? TERMOS_LOCAIS
    : [];
}

function termoPorNome(nome) {
  return termosDoProjeto().find((item) => item.termo === nome) || null;
}

function nomeDaCategoria(chave) {
  return CATEGORIAS_DO_QUIZ[String(chave || '').toLowerCase()] || 'Hardware';
}

function nomesDasOpcoes(pergunta) {
  const opcoes = Array.isArray(pergunta.opcoes) ? pergunta.opcoes : [];
  const validas = opcoes.filter((nome) => termoPorNome(nome));

  if (validas.includes(pergunta.termo)) return validas;
  return [pergunta.termo, ...validas];
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!await TentativasQuiz.carregar()) {
    document.getElementById('quizBreadcrumb').textContent = 'Recarregue a página para retomar seu quiz.';
    return;
  }

  const gradeOpcoes = document.getElementById('optionsGrid');
  const botaoProxima = document.getElementById('btnNext');
  const caminhoQuiz = document.getElementById('quizBreadcrumb');
  const porcentagemQuiz = document.getElementById('quizPercent');
  const numeroPergunta = document.getElementById('qNum');
  const cardQuiz = document.querySelector('.quiz-card');
  const videoQuiz = document.getElementById('quizVideo');
  const botaoVideo = document.getElementById('quizPlayBtn');
  const iconeReproducao = document.getElementById('quizIconeReproducao');
  const posicaoVideo = document.getElementById('quizPosicaoSinal');
  const tempoVideo = document.getElementById('quizTempoSinal');
  const controlesVideo = document.getElementById('quizVideoControles');
  const playerVideo = document.getElementById('quizVideoPlayer');
  const telaCheiaVideo = document.getElementById('quizTelaCheia');
  const barraProgresso = document.getElementById('quizProgress');
  const preenchimentoProgresso = document.getElementById('quizProgressFill');

  const parametros = new URLSearchParams(window.location.search);
  const categoriaDaUrl = parametros.get('categoria') || 'hardware';
  const nomeCategoria = nomeDaCategoria(categoriaDaUrl);

  const termos = termosDoProjeto().filter((item) => item.categoria === nomeCategoria);
  const { perguntas: perguntasAtivas, respostas } = TentativasQuiz.abrir(nomeCategoria, termos);
  let indicePerguntaAtual = respostas.length;

  function atualizarBarraDeProgresso(percentual) {
    const valor = Math.max(0, Math.min(100, Math.round(percentual)));
    if (preenchimentoProgresso) preenchimentoProgresso.style.width = `${valor}%`;
    if (barraProgresso) barraProgresso.setAttribute('aria-valuenow', String(valor));
  }

  function atualizarIconeDoVideo() {
    if (!botaoVideo || !videoQuiz) return;

    const parado = videoQuiz.paused;
    if (iconeReproducao) {
      iconeReproducao.setAttribute('d', parado
        ? 'M6 3v14l11-7z'
        : 'M4 3h4v14H4zM12 3h4v14h-4z');
    }
    botaoVideo.title = parado ? 'Reproduzir' : 'Pausar';
    botaoVideo.setAttribute('aria-label', parado ? 'Reproduzir sinal' : 'Pausar sinal');
  }

  function formatarTempo(segundos) {
    const valor = Math.floor(Number(segundos) || 0);
    return `${Math.floor(valor / 60)}:${String(valor % 60).padStart(2, '0')}`;
  }

  function atualizarPosicaoDoVideo() {
    if (!videoQuiz || !posicaoVideo || !tempoVideo) return;

    const duracao = Number.isFinite(videoQuiz.duration) ? videoQuiz.duration : 0;
    const atual = Math.min(videoQuiz.currentTime || 0, duracao);

    posicaoVideo.disabled = duracao <= 0;
    posicaoVideo.max = String(duracao || 1);
    posicaoVideo.value = String(atual);
    tempoVideo.textContent = `${formatarTempo(atual)} / ${formatarTempo(duracao)}`;
    posicaoVideo.setAttribute('aria-valuetext', tempoVideo.textContent);

    const percentual = duracao > 0 ? (atual / duracao) * 100 : 0;
    posicaoVideo.style.setProperty(
      '--progresso-sinal',
      `${Math.max(0, Math.min(100, percentual))}%`
    );
  }

  function tentarReproduzir() {
    if (!videoQuiz) return;
    const promessa = videoQuiz.play();
    if (promessa && typeof promessa.catch === 'function') promessa.catch(() => {});
  }

  function alternarReproducaoVideo() {
    if (!videoQuiz) return;
    if (videoQuiz.paused) tentarReproduzir();
    else videoQuiz.pause();
  }

  function carregarVideoDaPergunta(pergunta) {
    if (!videoQuiz) return;

    const fonte = pergunta && pergunta.video ? pergunta.video : '';

    if (!fonte) {
      if (window.VideoYoutube) window.VideoYoutube.esconder(videoQuiz);
      videoQuiz.style.display = '';
      videoQuiz.removeAttribute('src');
      videoQuiz.load();
      if (controlesVideo) controlesVideo.hidden = true;
      atualizarIconeDoVideo();
      atualizarPosicaoDoVideo();
      return;
    }

    // Link do YouTube: toca no iframe e esconde os controles do <video>.
    const ehYoutube = !!(window.VideoYoutube && window.VideoYoutube.exibir(videoQuiz, fonte, { controles: false }));
    if (controlesVideo) controlesVideo.hidden = ehYoutube;
    if (ehYoutube) return;

    videoQuiz.muted = true;
    videoQuiz.src = fonte;
    videoQuiz.load();
    tentarReproduzir();
    atualizarIconeDoVideo();
    atualizarPosicaoDoVideo();
  }

  // Player customizado (mesma experiência do Sinalário)
  function conectarPlayerDoQuiz() {
    if (!videoQuiz) return;

    if (botaoVideo) botaoVideo.addEventListener('click', alternarReproducaoVideo);
    videoQuiz.addEventListener('click', alternarReproducaoVideo);
    videoQuiz.addEventListener('play', atualizarIconeDoVideo);
    videoQuiz.addEventListener('pause', atualizarIconeDoVideo);
    videoQuiz.addEventListener('emptied', atualizarIconeDoVideo);

    for (const evento of ['timeupdate', 'durationchange', 'emptied', 'loadedmetadata']) {
      videoQuiz.addEventListener(evento, atualizarPosicaoDoVideo);
    }

    if (posicaoVideo) {
      posicaoVideo.addEventListener('input', () => {
        if (!posicaoVideo.disabled) videoQuiz.currentTime = Number(posicaoVideo.value);
      });
    }

    if (telaCheiaVideo && playerVideo && document.fullscreenEnabled && playerVideo.requestFullscreen) {
      telaCheiaVideo.hidden = false;
      telaCheiaVideo.addEventListener('click', async () => {
        try {
          if (document.fullscreenElement === playerVideo) await document.exitFullscreen();
          else await playerVideo.requestFullscreen();
        } catch {
          // O navegador pode cancelar a transição; o vídeo continua na página.
        }
      });
      document.addEventListener('fullscreenchange', () => {
        const texto = document.fullscreenElement === playerVideo ? 'Sair da tela cheia' : 'Tela cheia';
        telaCheiaVideo.title = texto;
        telaCheiaVideo.setAttribute('aria-label', texto);
      });
    }

    const botaoVelocidade = document.getElementById('quizVelocidade');
    const listaVelocidade = document.getElementById('quizVelocidadeLista');
    const rotuloVelocidade = document.getElementById('quizVelocidadeAtual');
    const menuVelocidade = document.querySelector('.quiz-video-card .velocidade-menu');

    if (botaoVelocidade && listaVelocidade && rotuloVelocidade && menuVelocidade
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
        videoQuiz.defaultPlaybackRate = taxa;
        videoQuiz.playbackRate = taxa;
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
          || !evento.target.closest('.quiz-video-card .velocidade-menu')) {
          abrirLista(false);
        }
      });

      document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') abrirLista(false);
      });

      videoQuiz.addEventListener('ratechange', () => {
        const taxa = videoQuiz.playbackRate;
        marcarTaxa(taxa);
        if (videoQuiz.defaultPlaybackRate !== taxa) videoQuiz.defaultPlaybackRate = taxa;
      });

      marcarTaxa(Number(videoQuiz.playbackRate) || 1);
    }
  }

  function montarOpcao(opcao, pergunta, indice) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'option-btn';
    botao.dataset.termo = opcao.termo;

    const forma = FORMAS_DAS_ALTERNATIVAS[indice % FORMAS_DAS_ALTERNATIVAS.length];
    // Borda sutil na cor da forma geométrica de cada alternativa (A-D)
    botao.classList.add(`opcao-${forma.classe}`);

    const marcador = document.createElement('span');
    marcador.className = `forma-opcao ${forma.classe}`;
    marcador.textContent = forma.letra;
    marcador.setAttribute('aria-hidden', 'true');
    botao.appendChild(marcador);

    const bloco = document.createElement('div');

    const nome = document.createElement('div');
    nome.textContent = opcao.termo;
    bloco.appendChild(nome);

    const estado = document.createElement('span');
    estado.className = 'status-badge';
    bloco.appendChild(estado);

    botao.appendChild(bloco);

    botao.addEventListener('click', () => selecionarResposta(botao, opcao.termo, pergunta.termo));

    return botao;
  }

  function carregarPergunta() {
    botaoProxima.style.display = 'none';
    gradeOpcoes.innerHTML = '';

    const pergunta = perguntasAtivas[indicePerguntaAtual];

    if (!pergunta) {
      exibirResultadoFinal();
      return;
    }

    const total = perguntasAtivas.length;
    const progresso = Math.round((indicePerguntaAtual / total) * 100);

    atualizarBarraDeProgresso(progresso);

    caminhoQuiz.innerText = `${nomeCategoria} · Questão ${indicePerguntaAtual + 1} de ${total}`;
    porcentagemQuiz.innerText = `${progresso}% concluído`;
    numeroPergunta.innerText = String(indicePerguntaAtual + 1);

    document.querySelector('.quiz-header h2').innerText =
      `Qual termo de ${nomeCategoria} está sendo sinalizado?`;

    carregarVideoDaPergunta(pergunta);

    TentativasQuiz.embaralhar(nomesDasOpcoes(pergunta)).forEach((nome, indice) => {
      const opcao = termoPorNome(nome);
      if (opcao) gradeOpcoes.appendChild(montarOpcao(opcao, pergunta, indice));
    });
  }

  function selecionarResposta(botaoEscolhido, opcaoEscolhida, opcaoCorreta) {
    if (respostas.length !== indicePerguntaAtual) return;
    const todosOsBotoes = gradeOpcoes.querySelectorAll('.option-btn');
    todosOsBotoes.forEach((botao) => { botao.disabled = true; });

    const acertou = opcaoEscolhida === opcaoCorreta;
    respostas.push(acertou);

    // A barra acompanha as questões já respondidas, com animação suave.
    atualizarBarraDeProgresso(((indicePerguntaAtual + 1) / perguntasAtivas.length) * 100);
    window.Progresso.incrementarPontuacao(nomeCategoria, { questoes_feitas: 1 });
    TentativasQuiz.registrar(nomeCategoria, perguntasAtivas, respostas);
    if (acertou) {
      botaoEscolhido.classList.add('correct');
      botaoEscolhido.querySelector('.status-badge').innerText = '✓ Correto!';
    } else {
      botaoEscolhido.classList.add('incorrect');
      botaoEscolhido.querySelector('.status-badge').innerText = 'X Incorreto';

      todosOsBotoes.forEach((botao) => {
        if (botao.dataset.termo === opcaoCorreta) {
          botao.classList.add('correct');
          botao.querySelector('.status-badge').innerText = '✓ Resposta certa';
        }
      });
    }

    botaoProxima.innerText = indicePerguntaAtual < perguntasAtivas.length - 1
      ? 'Próxima Questão →'
      : 'Ver resultado 🏆';
    botaoProxima.style.display = 'block';
  }

  function exibirResultadoFinal() {
    const { acertos: pontuacao, erros } = TentativasQuiz.placar(respostas);

    cardQuiz.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <span style="font-size: 3.5rem;">🏁</span>
        <h2 style="margin: 10px 0; color: var(--cor-primaria);">Quiz concluído!</h2>
        <div style="display: flex; justify-content: center; gap: 16px; flex-wrap: wrap; margin: 18px 0;">
          <div style="min-width: 130px; padding: 14px 18px; border-radius: 10px; background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46;">
            <div style="font-size: 2.2rem; font-weight: 800; line-height: 1.1;">${pontuacao}</div>
            <div style="font-weight: 700;">✓ Acertos</div>
          </div>
          <div style="min-width: 130px; padding: 14px 18px; border-radius: 10px; background: #fef2f2; border: 1px solid #fecaca; color: #991b1b;">
            <div style="font-size: 2.2rem; font-weight: 800; line-height: 1.1;">${erros}</div>
            <div style="font-weight: 700;">✗ Erros</div>
          </div>
        </div>
        <p style="color: #64748b; margin-bottom: 20px;">
          ${TentativasQuiz.resumoResultado(nomeCategoria, respostas)}
        </p>
        <a href="praticar.html" class="btn btn-primary">Voltar para Praticar</a>
      </div>
    `;

    gradeOpcoes.innerHTML = '';
    botaoProxima.style.display = 'none';
    porcentagemQuiz.innerText = '100% concluído';
    atualizarBarraDeProgresso(100);
  }

  conectarPlayerDoQuiz();

  botaoProxima.addEventListener('click', () => {
    if (respostas.length !== indicePerguntaAtual + 1) return;
    if (indicePerguntaAtual < perguntasAtivas.length - 1) {
      indicePerguntaAtual += 1;
      carregarPergunta();
    } else {
      exibirResultadoFinal();
    }
  });

  carregarPergunta();
});
