// ===== CONFIGURAÇÃO DOS PRODUTOS NIKE CHEATS (SINCRONIZAÇÃO TOTAL) =====
const products = {
  // 1. NIKE CHEATS PAINEL
  ios: {
    name: 'NIKE CHEATS PAINEL IOS',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 29,99', link: 'https://go.plataformafortpay.com.br/hohu7r5tyf' },
      mensal:   { price: 'R$ 59,99', link: 'https://go.plataformafortpay.com.br/0h84vwej1l' },
      vitalicio:{ price: 'R$ 119,99', link: 'https://go.plataformafortpay.com.br/goqe5j2zqf' }
    }
  },
  android: {
    name: 'NIKE CHEATS PAINEL ANDROID',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 29,99', link: 'https://go.plataformafortpay.com.br/tu6nx0jq5f' },
      mensal:   { price: 'R$ 59,99', link: 'https://go.plataformafortpay.com.br/1oitaamix0' },
      vitalicio:{ price: 'R$ 119,99', link: 'https://go.plataformafortpay.com.br/7sbvt9xwjp' }
    }
  },
  pc: {
    name: 'NIKE CHEATS PAINEL PC',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 49,99', link: 'https://go.plataformafortpay.com.br/r0vfuhyubz' },
      mensal:   { price: 'R$ 89,99', link: 'https://go.plataformafortpay.com.br/omiobphqxb' },
      vitalicio:{ price: 'R$ 149,99', link: 'https://go.plataformafortpay.com.br/wtnalfboyh' }
    }
  },
  // 2. XIT VIA WI-FI
  'wi-fi-ios': {
    name: 'XIT VIA WI-FI IOS',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 39,99', link: 'https://go.plataformafortpay.com.br/h42zbfevmn' },
      mensal:   { price: 'R$ 79,99', link: 'https://go.plataformafortpay.com.br/fjsuidxst4' },
      vitalicio:{ price: 'R$ 109,99', link: 'https://go.plataformafortpay.com.br/lzwmnfo6ve' }
    }
  },
  'wi-fi-android': {
    name: 'XIT VIA WI-FI ANDROID',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 39,99', link: 'https://go.plataformafortpay.com.br/aqzukq5yc1' },
      mensal:   { price: 'R$ 79,99', link: 'https://go.plataformafortpay.com.br/zjd9x0kihq' },
      vitalicio:{ price: 'R$ 109,99', link: 'https://go.plataformafortpay.com.br/wlsxsj2aic' }
    }
  },
  // 3. GBOX (PREÇO ÚNICO)
  'bypass-ios': {
    name: 'BYPASS IOS',
    type: 'single',
    price: 'R$ 49,99',
    link: 'https://go.plataformafortpay.com.br/tkcpfwhr8e'
  },

  'bypass-android': {
    name: 'BYPASS ANDROID',
    type: 'single',
    price: 'R$ 49,99',
    link: 'https://go.plataformafortpay.com.br/coh4lndvcs'
  },

  'dma-virtual': {
    name: 'DMA VIRTUAL',
    type: 'single',
    price: 'R$ 199,99',
    link: 'https://go.plataformafortpay.com.br/iivbrrapzx'
  },
  // 4. GBOX (PREÇO ÚNICO)
  'gbox-vip': {
    name: 'GBOX DURAÇÃO 1 ANO',
    type: 'single',
    price: 'R$ 49,99',
    link: 'https://go.plataformafortpay.com.br/df6xlqc59y'
  },
  // 5. EDIÇÃO (PREÇO ÚNICO)
 'edicao-mobile': {
    name: 'FAÇA SUA EDIÇÃO',
    type: 'plans',
    plans: {
      semanal:  { price: 'R$ 14,99', link: 'https://go.plataformafortpay.com.br/p6pufu1grz' },
      mensal:   { price: 'R$ 19,99', link: 'https://go.plataformafortpay.com.br/chdjwq7yxg' },
      vitalicio:{ price: 'R$ 29,99', link: 'https://go.plataformafortpay.com.br/wwdfunchp0' }
    }
  },
  'edicao-pc': {
    name: 'PACK EDIÇÃO PC',
    type: 'single',
    price: 'R$ 49,99',
    link: '#'
  },
  // 6. CURSO (PREÇO ÚNICO)
  'curso-painel': {
    name: 'CRIE SEU PAINEL',
    type: 'single',
    price: 'R$ 199,99',
    link: 'https://go.plataformafortpay.com.br/zvnfwv06mj'
  }
};

let currentProduct = null;
let selectedPlan = null;

// Funções do Modal de Planos
function openModal(productKey) {
  currentProduct = productKey;
  selectedPlan = null;

  const product = products[productKey];
  if (!product) return;

  const modalTitle = document.getElementById('modalProductName');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalLabel = document.getElementById('modalLabel');
  const plansList = document.getElementById('plansList');
  const btnComprar = document.getElementById('btnComprar');

  modalTitle.textContent = product.name;

  if (product.type === 'plans') {
    modalSubtitle.textContent = 'SELECIONE SEU PLANO:';
    modalLabel.textContent = 'ESCOLHA SEU PLANO';
    btnComprar.disabled = true;
    btnComprar.textContent = 'SELECIONE UM PLANO';

    plansList.innerHTML = `
      <div class="plan-row" id="plan-semanal" onclick="selectPlan('semanal')">
        <div class="plan-left">
          <div class="plan-selector"></div>
          <div class="plan-icon-box"><i class="ph-bold ph-lightning"></i></div>
          <div class="plan-info">
            <span class="plan-name">Semanal</span>
            <span class="plan-time">7 DIAS DE ACESSO</span>
          </div>
        </div>
        <div class="plan-price">${product.plans.semanal.price}</div>
      </div>
      <div class="plan-row" id="plan-mensal" onclick="selectPlan('mensal')">
        <div class="plan-left">
          <div class="plan-selector"></div>
          <div class="plan-icon-box"><i class="ph-bold ph-diamond"></i></div>
          <div class="plan-info">
            <span class="plan-name">Mensal</span>
            <span class="plan-time">30 DIAS DE ACESSO</span>
          </div>
        </div>
        <div class="plan-price">${product.plans.mensal.price}</div>
      </div>
      <div class="plan-row" id="plan-vitalicio" onclick="selectPlan('vitalicio')">
        <span class="plan-badge">MAIS COMPRADO</span>
        <div class="plan-left">
          <div class="plan-selector"></div>
          <div class="plan-icon-box"><i class="ph-bold ph-rocket-launch"></i></div>
          <div class="plan-info">
            <span class="plan-name">Vitalício</span>
            <span class="plan-time">ACESSO PERMANENTE</span>
          </div>
        </div>
        <div class="plan-price">${product.plans.vitalicio.price}</div>
      </div>
    `;
  } else {
    modalSubtitle.textContent = 'PRODUTO SELECIONADO:';
    modalLabel.textContent = 'ITEM ÚNICO';
    btnComprar.disabled = false;
    btnComprar.textContent = `COMPRAR AGORA (${product.price})`;
    selectedPlan = 'single';

    plansList.innerHTML = `
      <div class="plan-row selected">
        <div class="plan-left">
          <div class="plan-selector"></div>
          <div class="plan-icon-box"><i class="ph-bold ph-shopping-cart"></i></div>
          <div class="plan-info">
            <span class="plan-name">Acesso Imediato</span>
            <span class="plan-time">ENTREGA AUTOMÁTICA</span>
          </div>
        </div>
        <div class="plan-price">${product.price}</div>
      </div>
    `;
  }

  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

function selectPlan(planKey) {
  selectedPlan = planKey;
  document.querySelectorAll('.plan-row').forEach(opt => opt.classList.remove('selected'));
  document.getElementById(`plan-${planKey}`).classList.add('selected');

  const product = products[currentProduct];
  const plan = product.plans[planKey];
  const btn = document.getElementById('btnComprar');
  btn.disabled = false;
  btn.textContent = `COMPRAR AGORA (${plan.price})`;
}

function goToCheckout() {
  if (!currentProduct || !selectedPlan) return;
  const product = products[currentProduct];
  const link = product.type === 'single' ? product.link : product.plans[selectedPlan].link;
  window.open(link, '_blank');
}

// Funções de Abas
function switchTab(tabId) {
  document.querySelectorAll('[data-tab-content]').forEach(content => {
    content.classList.add('hidden');
    content.classList.remove('block');
  });

  const activeContent = document.getElementById('content-' + tabId);
  if (activeContent) {
    activeContent.classList.remove('hidden');
    activeContent.classList.add('block');
  }

  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.dataset.tab === tabId) {
      btn.classList.add('text-white');
      btn.classList.remove('text-gray-500');
    } else {
      btn.classList.remove('text-white');
      btn.classList.add('text-gray-500');
    }
  });

  const activeBtn = document.querySelector(`[data-tab="${tabId}"]`);
  const indicator = document.getElementById('tab-indicator');
  
  if (activeBtn && indicator) {
    indicator.style.width = activeBtn.offsetWidth + 'px';
    indicator.style.left = activeBtn.offsetLeft + 'px';
  }
}

// Funções do FAQ
function toggleFaq(header) {
  const item = header.parentElement;
  const content = header.nextElementSibling;
  const isActive = item.classList.contains('active');

  document.querySelectorAll('.faq-item').forEach(otherItem => {
    if (otherItem !== item) {
      otherItem.classList.remove('active');
      otherItem.querySelector('.faq-content').style.maxHeight = null;
    }
  });

  if (!isActive) {
    item.classList.add('active');
    content.style.maxHeight = content.scrollHeight + "px";
  } else {
    item.classList.remove('active');
    content.style.maxHeight = null;
  }
}

// Animações de Entrada (Reveal on Scroll)
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1 });

function ativarSom() {
    const video = document.getElementById('vslVideo');
    const overlay = document.getElementById('overlay');
    if (video) {
        video.muted = false;
        video.play();
        if (overlay) overlay.style.display = 'none';
    }
}

// Função de Scroll Suave para Seções
function scrollToSection(sectionId, event) {
  if (event) event.preventDefault();
  const target = document.getElementById(sectionId);
  if (target) {
    const offset = 40;
    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    switchTab('painel');
  }, 100);

  document.querySelectorAll('[data-reveal]').forEach(el => {
    revealObserver.observe(el);
  });
});
