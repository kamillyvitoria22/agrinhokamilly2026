const form = document.getElementById('foodprint-form');
const resultSection = document.getElementById('resultado');
const resultSummary = document.getElementById('result-summary');
const barCarbono = document.getElementById('bar-carbono');
const barDesperdicio = document.getElementById('bar-desperdicio');
const barLocal = document.getElementById('bar-local');
const recommendationList = document.getElementById('recommendation-list');
const resetBtn = document.getElementById('reset-btn');

const recommendations = {
  carne: [
    'Reduza porções de carne vermelha e prefira proteínas vegetais em algumas refeições.',
    'Experimente pratos baseados em leguminosas e receitas com grãos integrais.',
  ],
  desperdicio: [
    'Faça uma lista de compras e aproveite sobras em receitas criativas.',
    'Conserve alimentos corretamente e congele porções que não serão consumidas rapidamente.',
  ],
  local: [
    'Valorize produtores locais comprando frutas e verduras da estação.',
    'Procure feiras e cooperativas que apoiam a produção regional sustentável.',
  ],
};

function calcularScore(values) {
  const total = values.carne + values.desperdicio + values.local;
  return total;
}

function avaliarImpacto(score) {
  if (score >= 7) {
    return { nivel: 'alto', mensagem: 'Sua pegada é alta. Há oportunidades claras para reduzir impacto.', color: '#d9534f' };
  }
  if (score >= 4) {
    return { nivel: 'média', mensagem: 'Sua pegada é média. Com algumas escolhas você pode melhorar bastante.', color: '#f0ad4e' };
  }
  return { nivel: 'baixa', mensagem: 'Sua pegada é baixa. Continue mantendo escolhas sustentáveis.', color: '#5cb85c' };
}

function atualizarBarras(values) {
  const carbonoPct = Math.min(100, (values.carne / 3) * 100);
  const desperdicioPct = Math.min(100, (values.desperdicio / 3) * 100);
  const localPct = Math.min(100, 100 - (values.local / 3) * 100);

  barCarbono.style.width = `${carbonoPct}%`;
  barDesperdicio.style.width = `${desperdicioPct}%`;
  barLocal.style.width = `${localPct}%`;
}

function gerarRecomendacoes(values) {
  const selected = [];
  if (values.carne >= 2) selected.push(...recommendations.carne);
  if (values.desperdicio >= 2) selected.push(...recommendations.desperdicio);
  if (values.local >= 2) selected.push(...recommendations.local);
  if (selected.length === 0) {
    selected.push('Você já adota bons hábitos! Continue promovendo equilíbrio entre consumo e produção.');
  }
  return selected;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const values = {
    carne: Number(formData.get('carne')),
    desperdicio: Number(formData.get('desperdicio')),
    local: Number(formData.get('local')),
  };

  const score = calcularScore(values);
  const impacto = avaliarImpacto(score);

  resultSummary.textContent = impacto.mensagem;
  resultSummary.style.color = impacto.color;
  atualizarBarras(values);

  recommendationList.innerHTML = '';
  gerarRecomendacoes(values).forEach((texto) => {
    const item = document.createElement('li');
    item.textContent = texto;
    recommendationList.appendChild(item);
  });

  resultSection.classList.remove('hidden');
  resultSection.scrollIntoView({ behavior: 'smooth' });
});

resetBtn.addEventListener('click', () => {
  form.reset();
  resultSection.classList.add('hidden');
  resultSummary.style.color = '';
});
