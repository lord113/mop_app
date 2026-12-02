const STORAGE_KEY = 'monthly_family_budget_pwa_v2';
const THEME_KEY = 'monthly_budget_theme';

const DEFAULT_CATEGORIES = [
  { key: 'meats', label: '🥩 اللحوم والدواجن', shortLabel: '🥩 اللحوم', budget: 0 },
  { key: 'veggies_fruits', label: '🥬 الخضار والفاكهة', shortLabel: '🥬 الخضار والفاكهة', budget: 0 },
  { key: 'dairy_eggs', label: '🧀 الجبن والألبان والبيض', shortLabel: '🧀 الجبن والألبان', budget: 0 },
  { key: 'pantry', label: '🌾 البقوليات والخزين', shortLabel: '🌾 البقوليات والخزين', budget: 0 },
  { key: 'detergents', label: '🧼 المنظفات والعيش', shortLabel: '🧼 المنظفات', budget: 0 }
];

const DEFAULT_ITEMS = [
  // 1. اللحوم والأسماك والدواجن (كل صنف مستقل تماماً)
  { id: 101, cat: 'meats', name: 'سمك أول الشهر (لـ 5 أفراد)', unitPrice: 135, unit: 'كجم', qty: 3, step: 0.5, max: 6, isFish: true },
  { id: 102, cat: 'meats', name: 'بدل نقدي للفرد السادس (مرتبط بالسمك)', unitPrice: 91, unit: 'وجبة', qty: 1, step: 1, max: 1, isFishSub: true },
  { id: 103, cat: 'meats', name: 'بانيه صدور مخلية', unitPrice: 220, unit: 'كجم', qty: 3, step: 0.25, max: 8 },
  { id: 104, cat: 'meats', name: 'وراك فراخ', unitPrice: 120, unit: 'كجم', qty: 2, step: 0.5, max: 8 },
  { id: 105, cat: 'meats', name: 'دبابيس فراخ', unitPrice: 130, unit: 'كجم', qty: 0, step: 0.5, max: 8 },
  { id: 106, cat: 'meats', name: 'أجنحة فراخ', unitPrice: 90, unit: 'كجم', qty: 0, step: 0.5, max: 6 },
  { id: 107, cat: 'meats', name: 'فراخ كاملة', unitPrice: 110, unit: 'كجم', qty: 0, step: 0.5, max: 10 },
  { id: 108, cat: 'meats', name: 'لحمة بلدي مفرومة', unitPrice: 450, unit: 'كجم', qty: 1, step: 0.25, max: 5 },
  { id: 109, cat: 'meats', name: 'لحمة بلدي مكعبات', unitPrice: 480, unit: 'كجم', qty: 0.5, step: 0.25, max: 5 },
  { id: 110, cat: 'meats', name: 'كبدة', unitPrice: 205, unit: 'كجم', qty: 1, step: 0.25, max: 4 },

  // 2. الخضار والفاكهة (كل صنف مستقل تماماً)
  { id: 201, cat: 'veggies_fruits', name: 'بطاطس', unitPrice: 20, unit: 'كجم', qty: 12, step: 1, max: 30 },
  { id: 202, cat: 'veggies_fruits', name: 'طماطم', unitPrice: 15, unit: 'كجم', qty: 12, step: 1, max: 30 },
  { id: 203, cat: 'veggies_fruits', name: 'بصل', unitPrice: 22, unit: 'كجم', qty: 6, step: 0.5, max: 15 },
  { id: 204, cat: 'veggies_fruits', name: 'ثوم', unitPrice: 50, unit: 'كجم', qty: 1, step: 0.25, max: 5 },
  { id: 205, cat: 'veggies_fruits', name: 'كوسة', unitPrice: 25, unit: 'كجم', qty: 3, step: 0.5, max: 10 },
  { id: 206, cat: 'veggies_fruits', name: 'بسلة', unitPrice: 30, unit: 'كجم', qty: 2, step: 0.5, max: 10 },
  { id: 207, cat: 'veggies_fruits', name: 'باذنجان', unitPrice: 18, unit: 'كجم', qty: 3, step: 0.5, max: 10 },
  { id: 208, cat: 'veggies_fruits', name: 'خيار', unitPrice: 20, unit: 'كجم', qty: 4, step: 0.5, max: 12 },
  { id: 209, cat: 'veggies_fruits', name: 'فلفل', unitPrice: 25, unit: 'كجم', qty: 2, step: 0.5, max: 8 },
  { id: 210, cat: 'veggies_fruits', name: 'جزر', unitPrice: 18, unit: 'كجم', qty: 2, step: 0.5, max: 8 },
  { id: 211, cat: 'veggies_fruits', name: 'برتقال', unitPrice: 20, unit: 'كجم', qty: 5, step: 1, max: 15 },
  { id: 212, cat: 'veggies_fruits', name: 'موز', unitPrice: 30, unit: 'كجم', qty: 4, step: 0.5, max: 12 },
  { id: 213, cat: 'veggies_fruits', name: 'جوافة', unitPrice: 25, unit: 'كجم', qty: 2, step: 0.5, max: 10 },

  // 3. الجبن والألبان والبيض (كل صنف مستقل تماماً)
  { id: 301, cat: 'dairy_eggs', name: 'بيض (كرتونة 30 بيضة)', unitPrice: 160, unit: 'كرتونة', qty: 3, step: 0.5, max: 6 },
  { id: 302, cat: 'dairy_eggs', name: 'جبنة قريش', unitPrice: 80, unit: 'كجم', qty: 2, step: 0.5, max: 8 },
  { id: 303, cat: 'dairy_eggs', name: 'جبنة بيضاء', unitPrice: 110, unit: 'كجم', qty: 1.5, step: 0.25, max: 6 },
  { id: 304, cat: 'dairy_eggs', name: 'جبنة فيتا', unitPrice: 120, unit: 'كجم', qty: 1, step: 0.25, max: 5 },
  { id: 305, cat: 'dairy_eggs', name: 'جبنة رومي', unitPrice: 260, unit: 'كجم', qty: 0.5, step: 0.25, max: 3 },
  { id: 306, cat: 'dairy_eggs', name: 'جبنة شيدر', unitPrice: 280, unit: 'كجم', qty: 0, step: 0.25, max: 3 },
  { id: 307, cat: 'dairy_eggs', name: 'حليب', unitPrice: 40, unit: 'لتر', qty: 4, step: 0.5, max: 15 },
  { id: 308, cat: 'dairy_eggs', name: 'زبادي', unitPrice: 10, unit: 'علبة', qty: 10, step: 1, max: 30 },

  // 4. البقوليات والخزين والزيوت (كل صنف مستقل تماماً)
  { id: 401, cat: 'pantry', name: 'أرز', unitPrice: 33, unit: 'كجم', qty: 18, step: 1, max: 35 },
  { id: 402, cat: 'pantry', name: 'مكرونة', unitPrice: 30, unit: 'كجم', qty: 6, step: 0.5, max: 15 },
  { id: 403, cat: 'pantry', name: 'زيت طعام', unitPrice: 70, unit: 'لتر', qty: 4, step: 0.5, max: 10 },
  { id: 404, cat: 'pantry', name: 'سمنة', unitPrice: 250, unit: 'كجم', qty: 1, step: 0.25, max: 4 },
  { id: 405, cat: 'pantry', name: 'زبدة', unitPrice: 280, unit: 'كجم', qty: 0.5, step: 0.25, max: 4 },
  { id: 406, cat: 'pantry', name: 'فول تدميس', unitPrice: 55, unit: 'كجم', qty: 2, step: 0.5, max: 8 },
  { id: 407, cat: 'pantry', name: 'عدس أصفر', unitPrice: 65, unit: 'كجم', qty: 1.5, step: 0.5, max: 6 },
  { id: 408, cat: 'pantry', name: 'عدس بجبة', unitPrice: 60, unit: 'كجم', qty: 1, step: 0.5, max: 6 },
  { id: 409, cat: 'pantry', name: 'لوبيا', unitPrice: 75, unit: 'كجم', qty: 1, step: 0.5, max: 5 },
  { id: 410, cat: 'pantry', name: 'فاصوليا بيضاء', unitPrice: 80, unit: 'كجم', qty: 0.5, step: 0.5, max: 5 },
  { id: 411, cat: 'pantry', name: 'صلصة طماطم', unitPrice: 25, unit: 'برطمان', qty: 3, step: 1, max: 10 },
  { id: 412, cat: 'pantry', name: 'شاي', unitPrice: 70, unit: 'علبة', qty: 1, step: 1, max: 5 },
  { id: 413, cat: 'pantry', name: 'سكر', unitPrice: 35, unit: 'كجم', qty: 4, step: 0.5, max: 12 },
  { id: 414, cat: 'pantry', name: 'توابل وملح', unitPrice: 80, unit: 'شهر', qty: 1, step: 0.5, max: 3 },

  // 5. المنظفات والعيش (كل صنف مستقل تماماً)
  { id: 501, cat: 'detergents', name: 'مسحوق غسيل ملابس', unitPrice: 42, unit: 'كجم', qty: 8, step: 1, max: 15 },
  { id: 502, cat: 'detergents', name: 'صابون أطباق', unitPrice: 35, unit: 'لتر', qty: 2, step: 0.5, max: 8 },
  { id: 503, cat: 'detergents', name: 'كلور ومنظفات أرضيات', unitPrice: 45, unit: 'لتر', qty: 2, step: 0.5, max: 8 },
  { id: 504, cat: 'detergents', name: 'عيش مدعم', unitPrice: 90, unit: 'شهر', qty: 1, step: 0.5, max: 3 },
  { id: 505, cat: 'detergents', name: 'دقيق', unitPrice: 28, unit: 'كجم', qty: 2, step: 0.5, max: 10 }
];

let state = loadState();
let activeTab = 'meats'; // Default to first category; 'all' shows all sections
let deferredInstallPrompt = null;

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.items)) {
        if (!Array.isArray(parsed.categories)) {
          parsed.categories = structuredClone(DEFAULT_CATEGORIES);
        }
        return parsed;
      }
    }
  } catch (e) {}
  return {
    budget: 8000,
    categories: structuredClone(DEFAULT_CATEGORIES),
    items: structuredClone(DEFAULT_ITEMS)
  };
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

function getItemCost(item) {
  return Math.round(item.qty * item.unitPrice);
}

function getTotalSpent() {
  return state.items.reduce((sum, item) => sum + getItemCost(item), 0);
}

function getCategoryTotal(catKey) {
  return state.items
    .filter(i => i.cat === catKey)
    .reduce((sum, i) => sum + getItemCost(i), 0);
}

function syncFishSub() {
  const fish = state.items.find(i => i.isFish);
  const sub = state.items.find(i => i.isFishSub);
  if (fish && sub) {
    const fishCost = getItemCost(fish);
    sub.unitPrice = fishCost > 0 ? Math.round(fishCost / 5) + 10 : 0;
  }
}

function getMaxAllowedCost(itemId) {
  const item = state.items.find(i => i.id === itemId);
  const otherItemsCost = state.items.reduce(
    (sum, i) => (i.id === itemId ? sum : sum + getItemCost(i)),
    0
  );
  const globalRemaining = Math.max(0, state.budget - otherItemsCost);

  if (item) {
    const cat = state.categories.find(c => c.key === item.cat);
    if (cat && cat.budget > 0) {
      const catOtherCost = state.items.reduce(
        (sum, i) => (i.cat === item.cat && i.id !== itemId ? sum + getItemCost(i) : sum),
        0
      );
      const catRemaining = Math.max(0, cat.budget - catOtherCost);
      return Math.min(globalRemaining, catRemaining);
    }
  }
  return globalRemaining;
}

function getEffectiveMax(item) {
  const maxAllowedCost = getMaxAllowedCost(item.id);
  let affordableQty = item.max;
  if (item.unitPrice > 0) {
    affordableQty = Math.floor((maxAllowedCost / item.unitPrice) / item.step) * item.step;
    affordableQty = Number(affordableQty.toFixed(2));
  }
  return Math.max(item.qty, Math.min(item.max, affordableQty));
}

function getSliderFillStyle(item, effectiveMax, atBudgetLimit) {
  const pct = effectiveMax > 0
    ? Math.min(100, Math.max(0, (item.qty / effectiveMax) * 100))
    : 0;
  const fillColor = atBudgetLimit ? 'var(--gold)' : 'var(--accent)';
  // RTL: 0 is on the right, max is on the left
  return `linear-gradient(to left, ${fillColor} 0%, ${fillColor} ${pct}%, var(--surface-3) ${pct}%, var(--surface-3) 100%)`;
}

function updateQuantity(id, rawQty, snapToStep = true, source = 'slider') {
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  let newQty = Math.max(0, Number(rawQty) || 0);
  if (snapToStep) {
    newQty = Math.min(item.max, newQty);
    newQty = Math.round(newQty / item.step) * item.step;
  } else if (newQty > item.max) {
    item.max = Math.ceil(newQty * 1.25);
  }

  const maxAllowedCost = getMaxAllowedCost(id);
  if (Math.round(newQty * item.unitPrice) > maxAllowedCost) {
    if (item.unitPrice > 0) {
      newQty = snapToStep
        ? Math.floor((maxAllowedCost / item.unitPrice) / item.step) * item.step
        : Math.floor((maxAllowedCost / item.unitPrice) * 100) / 100;
    } else {
      newQty = 0;
    }
    newQty = Math.max(0, newQty);
  }

  item.qty = Number(newQty.toFixed(2));
  if (item.isFish) syncFishSub();
  saveState();
  syncLiveDOM(id, source);
}

function updateByCost(id, rawCost) {
  const item = state.items.find(i => i.id === id);
  if (!item || item.unitPrice <= 0) return;

  let desiredCost = Math.max(0, Number(rawCost) || 0);
  const maxAllowedCost = getMaxAllowedCost(id);
  if (desiredCost > maxAllowedCost) desiredCost = maxAllowedCost;

  const calcQty = desiredCost / item.unitPrice;
  if (calcQty > item.max) {
    item.max = Math.ceil(calcQty * 1.25);
  }

  item.qty = Number(calcQty.toFixed(2));
  if (item.isFish) syncFishSub();
  saveState();
  syncLiveDOM(id, 'cost');
}

function updateUnitPrice(id, rawPrice) {
  const item = state.items.find(i => i.id === id);
  if (!item) return;

  const newPrice = Math.max(0, Number(rawPrice) || 0);
  item.unitPrice = newPrice;

  const maxAllowedCost = getMaxAllowedCost(id);
  if (newPrice > 0 && Math.round(item.qty * newPrice) > maxAllowedCost) {
    item.qty = Number((Math.floor((maxAllowedCost / newPrice) * 100) / 100).toFixed(2));
  }

  if (item.isFish) syncFishSub();
  saveState();
  syncLiveDOM(id, 'unitPrice');
}

function stepQuantity(id, delta) {
  const item = state.items.find(i => i.id === id);
  if (item) updateQuantity(id, item.qty + delta * item.step, true, 'step');
}

function deleteItem(id) {
  state.items = state.items.filter(i => i.id !== id);
  saveState();
  renderAll();
}

function renderSummary() {
  const totalSpent = getTotalSpent();
  const remaining = state.budget - totalSpent;
  const pct = state.budget > 0 ? Math.min(100, Math.round((totalSpent / state.budget) * 100)) : 0;

  document.getElementById('totalBudgetInput').value = state.budget;
  document.getElementById('totalSpentDisplay').textContent = `${totalSpent.toLocaleString('en-US')} ج.م`;

  const remEl = document.getElementById('remainingDisplay');
  remEl.textContent = `${remaining.toLocaleString('en-US')} ج.م`;
  remEl.className = 'stat-val ' + (remaining <= 0 ? 'zero' : 'remaining');

  const fill = document.getElementById('budgetProgressFill');
  fill.style.width = `${pct}%`;
  fill.className = 'progress-fill' + (remaining <= 0 ? ' full' : '');

  document.getElementById('progressPercentText').textContent = `المستخدم ${pct}% من الميزانية`;

  const activeCat = state.categories.find(c => c.key === activeTab);
  document.getElementById('activeCategorySummary').textContent = activeCat
    ? `${activeCat.shortLabel}: ${getCategoryTotal(activeCat.key).toLocaleString('en-US')} ج.م`
    : `إجمالي الأقسام: ${totalSpent.toLocaleString('en-US')} ج.م`;

  document.getElementById('limitAlert').classList.toggle('visible', remaining <= 0);
}

function populateCategorySelect() {
  const sel = document.getElementById('newCat');
  if (!sel) return;
  const prevVal = sel.value;
  sel.innerHTML = state.categories.map(cat =>
    `<option value="${cat.key}">${cat.label}</option>`
  ).join('');
  if (state.categories.some(c => c.key === prevVal)) {
    sel.value = prevVal;
  }
}

function updateCategoryBudget(catKey, rawBudget) {
  const cat = state.categories.find(c => c.key === catKey);
  if (!cat) return;
  cat.budget = Math.max(0, Number(rawBudget) || 0);
  saveState();
  syncLiveDOM(-1, 'catBudget');
}

function deleteCategory(catKey) {
  const cat = state.categories.find(c => c.key === catKey);
  if (!cat) return;
  const hasItems = state.items.some(i => i.cat === catKey);
  if (hasItems && !confirm(`حذف قسم "${cat.label}" بكل الأصناف اللي جواه؟`)) {
    return;
  }
  state.categories = state.categories.filter(c => c.key !== catKey);
  state.items = state.items.filter(i => i.cat !== catKey);
  if (activeTab === catKey) {
    activeTab = state.categories[0]?.key || 'all';
  }
  saveState();
  renderAll();
}

function renderTabs() {
  const tabsEl = document.getElementById('categoryTabs');
  const allBtn = `
    <button class="cat-tab ${activeTab === 'all' ? 'active' : ''}" data-tab="all">
      <span>📊 الكل</span>
      <span class="cat-tab-badge">${getTotalSpent().toLocaleString('en-US')}</span>
    </button>
  `;

  const catBtns = state.categories.map(cat => `
    <button class="cat-tab ${activeTab === cat.key ? 'active' : ''}" data-tab="${cat.key}">
      <span>${cat.shortLabel}</span>
      <span class="cat-tab-badge">${getCategoryTotal(cat.key).toLocaleString('en-US')}</span>
    </button>
  `).join('');

  const addCatBtn = `
    <button class="cat-tab add-cat-tab" id="openAddCatBtn" type="button">
      <span>+ قسم جديد</span>
    </button>
  `;

  tabsEl.innerHTML = catBtns + allBtn + addCatBtn;
  tabsEl.querySelectorAll('.cat-tab[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      renderTabs();
      renderCategories();
      renderSummary();
    });
  });

  document.getElementById('openAddCatBtn')?.addEventListener('click', () => {
    document.getElementById('addCatModal').classList.remove('hidden');
  });
}

function renderCategories() {
  const container = document.getElementById('categoriesContainer');
  const visibleCats = activeTab === 'all'
    ? state.categories
    : state.categories.filter(c => c.key === activeTab);

  container.innerHTML = visibleCats.map(cat => {
    const items = state.items.filter(i => i.cat === cat.key);
    const catTotal = items.reduce((sum, i) => sum + getItemCost(i), 0);

    const itemsHtml = items.map(item => {
      const cost = getItemCost(item);
      const effectiveMax = getEffectiveMax(item);
      const itemRemaining = Math.max(0, getMaxAllowedCost(item.id) - cost);
      const nextStepCost = Math.round((item.qty + item.step) * item.unitPrice) - cost;
      const canIncrease = item.qty < effectiveMax && itemRemaining >= nextStepCost && (nextStepCost > 0 || itemRemaining > 0);
      const atBudgetLimit = item.qty > 0 && effectiveMax <= item.qty && itemRemaining < nextStepCost;
      const sliderBg = getSliderFillStyle(item, effectiveMax, atBudgetLimit);

      return `
        <article class="item-card" data-item-id="${item.id}">
          <div class="item-top">
            <div class="item-title-block">
              <span class="item-name">${item.name}</span>
              <div class="unit-price-pill ${item.isFishSub ? 'locked' : ''}">
                <span>سعر الـ ${item.unit}:</span>
                <input
                  type="number"
                  class="unit-price-input"
                  data-role="unit-price"
                  value="${item.unitPrice}"
                  min="0"
                  step="any"
                  inputmode="decimal"
                  ${item.isFishSub ? 'readonly' : ''}
                >
                <span>ج</span>
              </div>
            </div>
            <div class="item-cost-badge">
              <span class="cost-big" data-role="cost-badge">${cost.toLocaleString('en-US')} ج.م</span>
              <button class="btn-del" data-role="delete" title="حذف الصنف">✕</button>
            </div>
          </div>

          <div class="inputs-row">
            <div class="field-box">
              <label>المبلغ</label>
              <div class="field-input-wrap">
                <input
                  type="number"
                  class="direct-input"
                  data-role="cost-input"
                  value="${cost}"
                  min="0"
                  step="1"
                  inputmode="numeric"
                >
                <span class="unit-tag">ج.م</span>
              </div>
            </div>
            <div class="field-box">
              <label>الكمية</label>
              <div class="field-input-wrap">
                <input
                  type="number"
                  class="direct-input"
                  data-role="qty-input"
                  value="${item.qty}"
                  min="0"
                  step="any"
                  inputmode="decimal"
                >
                <span class="unit-tag">${item.unit}</span>
              </div>
            </div>
          </div>

          <div class="slider-row">
            <button class="btn-step" data-role="dec" ${item.qty <= 0 ? 'disabled' : ''}>−</button>
            <input
              type="range"
              data-role="slider"
              class="${atBudgetLimit ? 'at-limit' : ''}"
              min="0"
              max="${effectiveMax}"
              step="${item.step}"
              value="${Math.min(item.qty, effectiveMax)}"
              style="background: ${sliderBg}"
              ${effectiveMax <= 0 ? 'disabled' : ''}
            >
            <button class="btn-step" data-role="inc" ${!canIncrease ? 'disabled' : ''}>+</button>
          </div>
          <div class="slider-meta" data-role="slider-meta">
            <span>أقصى متاح الآن: ${effectiveMax} ${item.unit}</span>
            <span class="limit-tag">${atBudgetLimit ? 'وصلت للحد المتاح' : (effectiveMax <= 0 ? 'المتبقي لا يكفي' : '')}</span>
          </div>
        </article>
      `;
    }).join('');

    const catRem = cat.budget > 0 ? cat.budget - catTotal : null;
    const catRemText = cat.budget > 0
      ? `متبقي للقسم: ${catRem.toLocaleString('en-US')} ج.م`
      : 'بدون حد مخصص';

    return `
      <section class="category-card" data-cat-key="${cat.key}">
        <div class="cat-header">
          <span class="cat-title">${cat.label}</span>
          <div class="cat-header-actions">
            <span class="cat-total-pill" data-role="cat-total">${catTotal.toLocaleString('en-US')} ج.م</span>
            ${state.categories.length > 1 ? `<button class="btn-del" data-role="delete-cat" title="حذف القسم">✕</button>` : ''}
          </div>
        </div>
        <div class="cat-budget-bar">
          <div class="cat-budget-input-wrap">
            <span>حد القسم:</span>
            <input
              type="number"
              class="cat-budget-input"
              data-role="cat-budget"
              value="${cat.budget > 0 ? cat.budget : ''}"
              placeholder="مفتوح"
              min="0"
              step="50"
              inputmode="numeric"
            >
            <span>ج.م</span>
          </div>
          <span class="cat-budget-rem ${catRem !== null && catRem <= 0 ? 'over' : ''}" data-role="cat-rem">${catRemText}</span>
        </div>
        ${itemsHtml || '<p style="color:var(--text-muted);font-size:13px;text-align:center;">لا توجد أصناف في هذا القسم بعد.</p>'}
      </section>
    `;
  }).join('');

  bindCategoryEvents();
  applyKeyboardMode();
}

function bindCategoryEvents() {
  document.querySelectorAll('.category-card').forEach(sec => {
    const catKey = sec.dataset.catKey;
    sec.querySelector('[data-role="cat-budget"]')?.addEventListener('input', e => {
      updateCategoryBudget(catKey, e.target.value);
    });
    sec.querySelector('[data-role="delete-cat"]')?.addEventListener('click', () => {
      deleteCategory(catKey);
    });
  });

  document.querySelectorAll('.item-card').forEach(card => {
    const id = Number(card.dataset.itemId);

    card.querySelector('[data-role="unit-price"]')?.addEventListener('input', e => {
      updateUnitPrice(id, e.target.value);
    });
    card.querySelector('[data-role="cost-input"]')?.addEventListener('change', e => {
      updateByCost(id, e.target.value);
    });
    card.querySelector('[data-role="qty-input"]')?.addEventListener('change', e => {
      updateQuantity(id, e.target.value, false, 'qty');
    });
    card.querySelector('[data-role="slider"]')?.addEventListener('input', e => {
      updateQuantity(id, e.target.value, true, 'slider');
    });
    card.querySelector('[data-role="dec"]')?.addEventListener('click', () => stepQuantity(id, -1));
    card.querySelector('[data-role="inc"]')?.addEventListener('click', () => stepQuantity(id, 1));
    card.querySelector('[data-role="delete"]')?.addEventListener('click', () => deleteItem(id));
  });
}

function syncLiveDOM(changedId, source) {
  renderSummary();

  // Update tab badges
  document.querySelectorAll('.cat-tab').forEach(tab => {
    const key = tab.dataset.tab;
    const badge = tab.querySelector('.cat-tab-badge');
    if (badge) {
      const val = key === 'all' ? getTotalSpent() : getCategoryTotal(key);
      badge.textContent = val.toLocaleString('en-US');
    }
  });

  // Update category headers & budget bars
  document.querySelectorAll('.category-card').forEach(sec => {
    const key = sec.dataset.catKey;
    const catTotal = getCategoryTotal(key);
    const pill = sec.querySelector('[data-role="cat-total"]');
    if (pill) pill.textContent = `${catTotal.toLocaleString('en-US')} ج.م`;

    const cat = state.categories.find(c => c.key === key);
    const remEl = sec.querySelector('[data-role="cat-rem"]');
    if (cat && remEl) {
      if (cat.budget > 0) {
        const catRem = cat.budget - catTotal;
        remEl.textContent = `متبقي للقسم: ${catRem.toLocaleString('en-US')} ج.م`;
        remEl.classList.toggle('over', catRem <= 0);
      } else {
        remEl.textContent = 'بدون حد مخصص';
        remEl.classList.remove('over');
      }
    }
  });

  // Update all visible item cards in place so sliders never lose touch drag
  document.querySelectorAll('.item-card').forEach(card => {
    const id = Number(card.dataset.itemId);
    const item = state.items.find(i => i.id === id);
    if (!item) return;

    const cost = getItemCost(item);
    const effectiveMax = getEffectiveMax(item);
    const itemRemaining = Math.max(0, getMaxAllowedCost(item.id) - cost);
    const nextStepCost = Math.round((item.qty + item.step) * item.unitPrice) - cost;
    const canIncrease = item.qty < effectiveMax && itemRemaining >= nextStepCost && (nextStepCost > 0 || itemRemaining > 0);
    const atBudgetLimit = item.qty > 0 && effectiveMax <= item.qty && itemRemaining < nextStepCost;

    const badge = card.querySelector('[data-role="cost-badge"]');
    if (badge) badge.textContent = `${cost.toLocaleString('en-US')} ج.م`;

    const unitPriceEl = card.querySelector('[data-role="unit-price"]');
    if (unitPriceEl && !(id === changedId && source === 'unitPrice')) {
      unitPriceEl.value = item.unitPrice;
    }

    const costEl = card.querySelector('[data-role="cost-input"]');
    if (costEl && !(id === changedId && source === 'cost')) {
      costEl.value = cost;
    }

    const qtyEl = card.querySelector('[data-role="qty-input"]');
    if (qtyEl && !(id === changedId && source === 'qty')) {
      qtyEl.value = item.qty;
    }

    const sliderEl = card.querySelector('[data-role="slider"]');
    if (sliderEl) {
      sliderEl.max = effectiveMax;
      sliderEl.disabled = effectiveMax <= 0;
      sliderEl.classList.toggle('at-limit', atBudgetLimit);
      sliderEl.style.background = getSliderFillStyle(item, effectiveMax, atBudgetLimit);
      if (!(id === changedId && source === 'slider')) {
        sliderEl.value = Math.min(item.qty, effectiveMax);
      }
    }

    const metaEl = card.querySelector('[data-role="slider-meta"]');
    if (metaEl) {
      metaEl.innerHTML = `
        <span>أقصى متاح الآن: ${effectiveMax} ${item.unit}</span>
        <span class="limit-tag">${atBudgetLimit ? 'وصلت للحد المتاح' : (effectiveMax <= 0 ? 'المتبقي لا يكفي' : '')}</span>
      `;
    }

    const decBtn = card.querySelector('[data-role="dec"]');
    if (decBtn) decBtn.disabled = item.qty <= 0;

    const incBtn = card.querySelector('[data-role="inc"]');
    if (incBtn) incBtn.disabled = !canIncrease;
  });
}

function renderAll() {
  renderSummary();
  renderTabs();
  renderCategories();
  populateCategorySelect();
  applyKeyboardMode();
}

// Budget Input
document.getElementById('totalBudgetInput').addEventListener('change', e => {
  state.budget = Math.max(0, Number(e.target.value) || 0);
  saveState();
  renderAll();
});

// Reset Button
document.getElementById('resetBtn').addEventListener('click', () => {
  if (confirm('هل تريد إرجاع كل الأقسام والأسعار للوضع الأصلي؟')) {
    state = {
      budget: 8000,
      categories: structuredClone(DEFAULT_CATEGORIES),
      items: structuredClone(DEFAULT_ITEMS)
    };
    activeTab = state.categories[0]?.key || 'all';
    saveState();
    renderAll();
  }
});

// Add Category Modal
const addCatModal = document.getElementById('addCatModal');
document.getElementById('closeAddCatModalBtn')?.addEventListener('click', () => {
  addCatModal.classList.add('hidden');
});
addCatModal?.addEventListener('click', e => {
  if (e.target === addCatModal) addCatModal.classList.add('hidden');
});
document.getElementById('addCatForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('newCatName').value.trim();
  const emoji = document.getElementById('newCatEmoji').value.trim() || '📦';
  const catBudget = Math.max(0, Number(document.getElementById('newCatBudget').value) || 0);
  if (!name) return;

  const key = 'cat_' + Date.now();
  const label = `${emoji} ${name}`;
  state.categories.push({
    key,
    label,
    shortLabel: label,
    budget: catBudget
  });

  activeTab = key;
  saveState();
  renderAll();
  e.target.reset();
  document.getElementById('newCatEmoji').value = '📦';
  addCatModal.classList.add('hidden');
});

// Add Item Modal
const addModal = document.getElementById('addModal');
document.getElementById('openAddModalBtn').addEventListener('click', () => {
  if (activeTab !== 'all') {
    document.getElementById('newCat').value = activeTab;
  }
  addModal.classList.remove('hidden');
});

document.getElementById('closeAddModalBtn').addEventListener('click', () => {
  addModal.classList.add('hidden');
});

addModal.addEventListener('click', e => {
  if (e.target === addModal) addModal.classList.add('hidden');
});

document.getElementById('addItemForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('newName').value.trim();
  const cat = document.getElementById('newCat').value;
  const unitPrice = Number(document.getElementById('newUnitPrice').value);
  const unit = document.getElementById('newUnitName').value.trim() || 'كجم';
  const max = Math.max(1, Number(document.getElementById('newMaxQty').value) || 10);

  if (!name || unitPrice <= 0) return;

  state.items.push({
    id: Date.now(),
    cat,
    name,
    unitPrice,
    unit,
    qty: 0,
    step: unit === 'كجم' || unit === 'لتر' ? 0.5 : 1,
    max
  });

  activeTab = cat;
  saveState();
  renderAll();
  e.target.reset();
  document.getElementById('newUnitName').value = 'كجم';
  document.getElementById('newMaxQty').value = '10';
  addModal.classList.add('hidden');
});

// PWA Install Prompt
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredInstallPrompt = e;
  document.getElementById('installBtn').classList.remove('hidden');
});

document.getElementById('installBtn').addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  document.getElementById('installBtn').classList.add('hidden');
});

// Theme Toggle (Dark Mode default + Light Mode option)
function applyTheme(theme) {
  const isLight = theme === 'light';
  document.body.classList.toggle('light-theme', isLight);
  const iconEl = document.getElementById('themeToggleIcon');
  if (iconEl) iconEl.textContent = isLight ? '🌙' : '☀️';
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f1f5f9' : '#0b0d10');
}

const savedTheme = (() => {
  try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) { return 'dark'; }
})();
applyTheme(savedTheme);

document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
  const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
  applyTheme(nextTheme);
  try { localStorage.setItem(THEME_KEY, nextTheme); } catch (e) {}
});

// Edit Lock Toggle (Prevents accidental keyboard/slider touches while scrolling on phone)
let isScrollLocked = false;

function applyEditLock(locked) {
  isScrollLocked = locked;
  document.body.classList.toggle('scroll-locked', locked);
  const btn = document.getElementById('editLockBtn');
  const icon = document.getElementById('editLockIcon');
  const text = document.getElementById('editLockText');
  if (btn && icon && text) {
    btn.classList.toggle('locked', locked);
    icon.textContent = locked ? '🔒' : '🔓';
    text.textContent = locked ? 'مقفول للتصفح' : 'التعديل مفتوح';
  }
}

document.getElementById('editLockBtn')?.addEventListener('click', () => {
  applyEditLock(!isScrollLocked);
});

function unlockInputForTyping(input) {
  if (isScrollLocked) return;
  if (input.dataset.role === 'unit-price') {
    const card = input.closest('.item-card');
    const id = card ? Number(card.dataset.itemId) : null;
    const item = id ? state.items.find(i => i.id === id) : null;
    if (item && item.isFishSub) return;
  }
  input.removeAttribute('readonly');
  input.focus();
  input.select();
}

function applyKeyboardMode() {
  const inputs = document.querySelectorAll(
    '.unit-price-input, .direct-input, .cat-budget-input, #totalBudgetInput'
  );
  inputs.forEach(input => {
    input.setAttribute('readonly', 'readonly');

    if (input.dataset.kbBound) return;
    input.dataset.kbBound = '1';

    let startX = 0;
    let startY = 0;
    let moved = false;

    input.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      moved = false;
    }, { passive: true });

    input.addEventListener('touchmove', e => {
      if (moved || e.touches.length !== 1) return;
      const dx = Math.abs(e.touches[0].clientX - startX);
      const dy = Math.abs(e.touches[0].clientY - startY);
      if (dx > 8 || dy > 8) moved = true;
    }, { passive: true });

    input.addEventListener('touchend', e => {
      if (isScrollLocked || moved) return;
      e.preventDefault();
      unlockInputForTyping(input);
    });

    // Desktop mouse click support
    input.addEventListener('click', () => {
      if (!isScrollLocked && input.hasAttribute('readonly')) {
        unlockInputForTyping(input);
      }
    });

    input.addEventListener('blur', () => {
      input.setAttribute('readonly', 'readonly');
    });
  });
}

applyKeyboardMode();

// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderAll();
