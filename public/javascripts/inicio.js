document.addEventListener('DOMContentLoaded', () => {
  const viewInicio = document.getElementById('viewInicio');
  const viewLogin = document.getElementById('viewLogin');
  const viewRegister = document.getElementById('viewRegister');

  function esconderTodas() {
    [viewInicio, viewLogin, viewRegister].forEach((v) => {
      if (v) v.hidden = true;
    });
  }

  function mostrarVisao(visao) {
    esconderTodas();
    const mapa = { inicio: viewInicio, login: viewLogin, register: viewRegister };
    const alvo = mapa[visao] || viewInicio;
    if (alvo) alvo.hidden = false;
    window.scrollTo(0, 0);
  }

  function mostrarAutenticacao(modo) {
    mostrarVisao(modo === 'register' ? 'register' : 'login');
  }

  function voltarParaInicio() {
    mostrarVisao('inicio');
    const url = new URL(window.location.href);
    if (url.searchParams.has('auth') || url.searchParams.has('next')) {
      url.searchParams.delete('auth');
      url.searchParams.delete('next');
      history.replaceState(null, '', url.toString());
    }
  }

  document.querySelectorAll('[data-abrir-auth]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      mostrarAutenticacao(el.getAttribute('data-abrir-auth'));
    });
  });

  document.getElementById('openLogin')?.addEventListener('click', () => mostrarAutenticacao('login'));
  document.getElementById('openRegister')?.addEventListener('click', () => mostrarAutenticacao('register'));

  document.getElementById('switchToRegister')?.addEventListener('click', () => mostrarAutenticacao('register'));
  document.getElementById('switchToLogin')?.addEventListener('click', () => mostrarAutenticacao('login'));

  document.querySelectorAll('[data-voltar]').forEach((btn) => {
    btn.addEventListener('click', voltarParaInicio);
  });

  document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const campo = document.getElementById(btn.getAttribute('data-toggle-pass'));
      if (!campo) return;

      const mostrarSenha = campo.type === 'password';
      campo.type = mostrarSenha ? 'text' : 'password';

      btn.setAttribute('aria-pressed', String(mostrarSenha));
      btn.setAttribute('aria-label', mostrarSenha ? 'Ocultar senha' : 'Mostrar senha');
      btn.innerHTML = mostrarSenha
        ? '<i class="fa-solid fa-eye-slash"></i>'
        : '<i class="fa-solid fa-eye"></i>';

      campo.focus();
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const alvo = document.querySelector(a.getAttribute('href'));
      if (!alvo) return;
      if (alvo.offsetParent === null) {
        e.preventDefault();
        voltarParaInicio();
        setTimeout(() => alvo.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    });
  });

  // Chamada final da landing page
  document.getElementById('ctaComecar')?.addEventListener('click', () => mostrarAutenticacao('register'));

  // Frase dinâmica do hero: "Aprenda termos de [ÁREA] em Libras"
  // A caixa ajusta a largura conforme a palavra atual e o texto fica alinhado à esquerda.
  const rotator = document.getElementById('heroRotator');
  if (rotator) {
    const palavras = Array.from(rotator.querySelectorAll('.hero-word'));
    const reduzirMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Elemento invisível usado apenas para medir a largura de cada palavra
    const medidor = document.createElement('span');
    medidor.className = 'hero-word-measure';
    medidor.setAttribute('aria-hidden', 'true');
    rotator.appendChild(medidor);

    let indiceAtual = 0;

    function ajustarLarguraRotator(palavra) {
      if (!palavra) return;

      const estilos = window.getComputedStyle(rotator);
      const bordas = parseFloat(estilos.borderLeftWidth) + parseFloat(estilos.borderRightWidth);

      // Mede o texto visível (com o mesmo padding lateral) sem depender da caixa atual
      medidor.textContent = palavra.textContent.trim();
      const larguraTexto = medidor.getBoundingClientRect().width;

      // Largura exata = texto + bordas; sem min-width, a caixa abraça a palavra
      const largura = Math.ceil(larguraTexto + bordas);
      rotator.style.width = `${largura}px`;
    }

    // Define a largura inicial sem animar, evitando "salto" no primeiro paint
    rotator.style.transition = 'none';
    ajustarLarguraRotator(palavras[indiceAtual]);
    void rotator.offsetWidth;
    rotator.style.transition = '';

    // Recalcula depois que as fontes carregam (a fonte substituta mede diferente)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const ativa = rotator.querySelector('.hero-word.is-active') || palavras[indiceAtual];
        ajustarLarguraRotator(ativa);
      });
    }

    if (palavras.length > 1 && !reduzirMovimento) {
      setInterval(() => {
        if (document.hidden) return;

        const palavraAtual = palavras[indiceAtual];
        palavraAtual.classList.remove('is-active');
        palavraAtual.classList.add('is-leaving');
        setTimeout(() => palavraAtual.classList.remove('is-leaving'), 600);

        indiceAtual = (indiceAtual + 1) % palavras.length;
        const proximaPalavra = palavras[indiceAtual];
        ajustarLarguraRotator(proximaPalavra);
        proximaPalavra.classList.add('is-active');
      }, 2500);
    }

    // Recalcula a largura quando o tamanho da fonte muda com a janela
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const ativa = rotator.querySelector('.hero-word.is-active') || palavras[indiceAtual];
        ajustarLarguraRotator(ativa);
      }, 120);
    });
  }

  // Player customizado da seção "Conheça a plataforma".
  // Mesmo componente usado no Sinalário e no Quiz: play/pause, progresso em gradiente,
  // contador de tempo, seletor de velocidade e tela cheia (sem os controles nativos).
  const videoApresentacao = document.getElementById('videoApresentacao');
  if (videoApresentacao) {
    const botao = document.getElementById('inicioPlayBtn');
    const icone = document.getElementById('inicioIconeReproducao');
    const posicao = document.getElementById('inicioPosicao');
    const tempo = document.getElementById('inicioTempo');
    const player = document.getElementById('inicioVideoPlayer');
    const telaCheia = document.getElementById('inicioTelaCheia');

    const tentarReproduzir = () => {
      const promessa = videoApresentacao.play();
      if (promessa && typeof promessa.catch === 'function') promessa.catch(() => {});
    };

    function atualizarBotao() {
      if (!botao || !icone) return;
      const parado = videoApresentacao.paused;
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

      const duracao = Number.isFinite(videoApresentacao.duration) ? videoApresentacao.duration : 0;
      const atual = Math.min(videoApresentacao.currentTime || 0, duracao);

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
      if (videoApresentacao.paused) tentarReproduzir();
      else videoApresentacao.pause();
    }

    if (botao) botao.addEventListener('click', alternarReproducao);
    videoApresentacao.addEventListener('click', alternarReproducao);

    for (const evento of ['play', 'pause', 'emptied']) {
      videoApresentacao.addEventListener(evento, atualizarBotao);
    }

    for (const evento of ['timeupdate', 'durationchange', 'emptied', 'loadedmetadata']) {
      videoApresentacao.addEventListener(evento, atualizarPosicao);
    }

    if (posicao) {
      posicao.addEventListener('input', () => {
        if (!posicao.disabled) videoApresentacao.currentTime = Number(posicao.value);
      });
    }

    // Tela cheia no próprio card do player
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

    // Seletor de velocidade
    const menuVelocidade = document.querySelector('#inicioVideoPlayer .velocidade-menu');
    const botaoVelocidade = document.getElementById('inicioVelocidade');
    const listaVelocidade = document.getElementById('inicioVelocidadeLista');
    const rotuloVelocidade = document.getElementById('inicioVelocidadeAtual');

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
        videoApresentacao.defaultPlaybackRate = taxa;
        videoApresentacao.playbackRate = taxa;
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
          || !evento.target.closest('#inicioVideoPlayer .velocidade-menu')) {
          abrirLista(false);
        }
      });

      document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape') abrirLista(false);
      });

      videoApresentacao.addEventListener('ratechange', () => {
        const taxa = videoApresentacao.playbackRate;
        marcarTaxa(taxa);
        if (videoApresentacao.defaultPlaybackRate !== taxa) {
          videoApresentacao.defaultPlaybackRate = taxa;
        }
      });

      marcarTaxa(Number(videoApresentacao.playbackRate) || 1);
    }

    atualizarBotao();
    atualizarPosicao();
  }

  // Números reais da plataforma, puxados de /data/termos.js
  if (typeof TERMOS !== 'undefined' && Array.isArray(TERMOS)) {
    document.querySelectorAll('[data-stat-termos]').forEach((el) => {
      el.textContent = `+${TERMOS.length}`;
    });
  }

  const parametros = new URLSearchParams(window.location.search);
  if (parametros.get('auth') === 'register') mostrarAutenticacao('register');
  else if (parametros.get('auth') === 'login' || parametros.get('next')) mostrarAutenticacao('login');
  else mostrarVisao('inicio');
});
