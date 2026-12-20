// O painel de progresso e a conquista Sabe-Tudo usam as mesmas seis etapas.
// As chaves internas permanecem iguais para preservar o progresso já salvo.
const CATEGORIAS_DA_PROGRESSAO = Object.freeze([
  'Hardware', 'Software', 'Programação', 'Eletricidade', 'Redes', 'Todos'
]);

// Rótulo exibido ao usuário para cada categoria (a chave "Redes" vira "Redes e Internet").
const ROTULOS_DAS_CATEGORIAS = Object.freeze({
  Hardware: 'Hardware',
  Software: 'Software',
  'Programação': 'Programação',
  Eletricidade: 'Eletricidade',
  Redes: 'Redes e Internet',
  Todos: 'Simulado Geral'
});

function rotuloDaCategoria(categoria) {
  return ROTULOS_DAS_CATEGORIAS[categoria] || categoria;
}

if (typeof module !== 'undefined' && module.exports) module.exports = CATEGORIAS_DA_PROGRESSAO;
