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
    const visao = modo === 'register' ? 'register' : 'login';
    mostrarVisao(visao);

    // Mantém a rota de cadastro/login sincronizada com a URL (?auth=...)
    const url = new URL(window.location.href);
    if (url.searchParams.get('auth') !== visao) {
      url.searchParams.set('auth', visao);
      history.replaceState(null, '', url.toString());
    }
  }

  function usuarioAutenticado() {
    return !!(window.Auth && window.Auth.isLoggedIn && window.Auth.isLoggedIn());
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
    el.addEventListener('click', async (e) => {
      const modo = el.getAttribute('data-abrir-auth');
      const href = el.getAttribute('href');

      if (!href) {
        e.preventDefault();
        mostrarAutenticacao(modo);
        return;
      }

      // Cliques com modificadores (nova aba) seguem o link normalmente
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

      // Links da landing: sem sessão abrem cadastro/login inline;
      // com sessão, seguem para o destino real do link.
      e.preventDefault();
      if (window.Auth && window.Auth.pronta) {
        try {
          await window.Auth.pronta;
        } catch (erro) {
          // segue como visitante se a verificação falhar
        }
      }
      if (usuarioAutenticado()) {
        window.location.href = href;
        return;
      }
      mostrarAutenticacao(modo);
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
