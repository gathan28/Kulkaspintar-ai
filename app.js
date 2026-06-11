// State Management
let fridgeIngredients = [];
let shoppingList = [];
let aiSettings = {
  mode: 'mock',
  apiKey: '',
  preferences: {
    spicy: false,
    vegetarian: false,
    lowcarb: false
  }
};

// Initial ingredients to populate on first load
const INITIAL_INGREDIENTS = [
  { id: 'telur', name: 'Telur', category: 'protein', icon: '🥚', shelfLife: 5, freshness: 'fresh' },
  { id: 'wortel', name: 'Wortel', category: 'vegetable', icon: '🥕', shelfLife: 2, freshness: 'expiring' },
  { id: 'bawang_putih', name: 'Bawang Putih', category: 'vegetable', icon: '🧄', shelfLife: 15, freshness: 'fresh' },
  { id: 'nasi', name: 'Nasi', category: 'carbs', icon: '🍚', shelfLife: 1, freshness: 'expiring' }
];

// Document Elements
const itemsFreezer = document.getElementById('items-freezer');
const itemsMain1 = document.getElementById('items-main-1');
const itemsMain2 = document.getElementById('items-main-2');
const itemsCrisper = document.getElementById('items-crisper');

const activeIngredientsList = document.getElementById('active-ingredients-list');
const activeCountSpan = document.getElementById('active-count');
const inputCustomIngredient = document.getElementById('input-custom-ingredient');
const btnAddCustom = document.getElementById('btn-add-custom');
const btnClearAll = document.getElementById('btn-clear-all');

const gridProtein = document.getElementById('grid-protein');
const gridVegetable = document.getElementById('grid-vegetable');
const gridDairy = document.getElementById('grid-dairy');
const gridCarbs = document.getElementById('grid-carbs');
const gridSauce = document.getElementById('grid-sauce');

const recipesContainer = document.getElementById('recipes-container');
const recipesFoundCount = document.getElementById('recipes-found-count');
const btnGenerateAiRecipe = document.getElementById('btn-generate-ai-recipe');

const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const btnSendChat = document.getElementById('btn-send-chat');

// Shopping List elements
const btnShoppingList = document.getElementById('btn-shopping-list');
const shoppingBadge = document.getElementById('shopping-badge');
const shoppingDrawer = document.getElementById('shopping-drawer');
const shoppingDrawerOverlay = document.getElementById('shopping-drawer-overlay');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const btnCopyShopping = document.getElementById('btn-copy-shopping');
const btnClearShopping = document.getElementById('btn-clear-shopping');
const shoppingListUl = document.getElementById('shopping-list-ul');
const shoppingEmpty = document.getElementById('shopping-empty');

// Settings modal elements
const btnSettings = document.getElementById('btn-settings');
const settingsModal = document.getElementById('settings-modal');
const settingsModalOverlay = document.getElementById('settings-modal-overlay');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnSaveSettings = document.getElementById('btn-save-settings');
const apiKeyContainer = document.getElementById('api-key-container');
const geminiApiKeyInput = document.getElementById('gemini-api-key');
const btnToggleKeyVisibility = document.getElementById('btn-toggle-key-visibility');

// Recipe detail modal elements
const recipeModal = document.getElementById('recipe-modal');
const recipeModalOverlay = document.getElementById('recipe-modal-overlay');
const btnCloseRecipeModal = document.getElementById('btn-close-recipe-modal');
const recipeDetailName = document.getElementById('recipe-detail-name');
const recipeDetailTime = document.getElementById('recipe-detail-time');
const recipeDetailDifficulty = document.getElementById('recipe-detail-difficulty');
const recipeDetailMatch = document.getElementById('recipe-detail-match');
const recipeDetailDesc = document.getElementById('recipe-detail-desc');
const nutCal = document.getElementById('nut-cal');
const nutProt = document.getElementById('nut-prot');
const nutCarb = document.getElementById('nut-carb');
const nutFat = document.getElementById('nut-fat');
const recipeDetailIngredientsHave = document.getElementById('recipe-detail-ingredients-have');
const recipeDetailIngredientsMissing = document.getElementById('recipe-detail-ingredients-missing');
const btnAddAllMissing = document.getElementById('btn-add-all-missing');
const recipeDetailSteps = document.getElementById('recipe-detail-steps');

// AI generated recipes storage (holds dynamically generated ones to keep them rendered)
let customGeneratedRecipes = [];

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadLocalStorage();
  
  if (fridgeIngredients.length === 0) {
    fridgeIngredients = [...INITIAL_INGREDIENTS];
  }
  
  renderPresets();
  updateUI();
  setupEventListeners();
  
  // Initialize Lucide Icons
  lucide.createIcons();
});

// Load configuration from Local Storage
function loadLocalStorage() {
  const savedIngredients = localStorage.getItem('kp_fridge_ingredients');
  if (savedIngredients) {
    fridgeIngredients = JSON.parse(savedIngredients);
  }
  
  const savedShopping = localStorage.getItem('kp_shopping_list');
  if (savedShopping) {
    shoppingList = JSON.parse(savedShopping);
  }
  
  const savedSettings = localStorage.getItem('kp_settings');
  if (savedSettings) {
    aiSettings = JSON.parse(savedSettings);
    
    // Set settings UI values
    document.querySelector(`input[name="ai-mode"][value="${aiSettings.mode}"]`).checked = true;
    geminiApiKeyInput.value = aiSettings.apiKey || '';
    
    document.getElementById('pref-spicy').checked = aiSettings.preferences.spicy;
    document.getElementById('pref-vegetarian').checked = aiSettings.preferences.vegetarian;
    document.getElementById('pref-lowcarb').checked = aiSettings.preferences.lowcarb;
    
    toggleApiKeyInputVisibility(aiSettings.mode);
  }
}

// Save data to Local Storage
function saveToLocalStorage() {
  localStorage.setItem('kp_fridge_ingredients', JSON.stringify(fridgeIngredients));
  localStorage.setItem('kp_shopping_list', JSON.stringify(shoppingList));
  localStorage.setItem('kp_settings', JSON.stringify(aiSettings));
}

// Toggle API Key field visibility based on chosen AI Mode
function toggleApiKeyInputVisibility(mode) {
  if (mode === 'gemini') {
    apiKeyContainer.style.display = 'block';
  } else {
    apiKeyContainer.style.display = 'none';
  }
}

// Setup Event Listeners
function setupEventListeners() {
  // Tabs Switch Logic
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tabId = btn.getAttribute('data-tab');
      switchTab(tabId, btn);
    });
  });

  // Add Custom Ingredient
  btnAddCustom.addEventListener('click', addCustomIngredient);
  inputCustomIngredient.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addCustomIngredient();
  });

  // Clear all ingredients
  btnClearAll.addEventListener('click', () => {
    fridgeIngredients = [];
    updateUI();
    saveToLocalStorage();
  });

  // Drawers and Modals Toggle
  btnShoppingList.addEventListener('click', () => toggleDrawer(shoppingDrawer, shoppingDrawerOverlay, true));
  btnCloseDrawer.addEventListener('click', () => toggleDrawer(shoppingDrawer, shoppingDrawerOverlay, false));
  shoppingDrawerOverlay.addEventListener('click', () => toggleDrawer(shoppingDrawer, shoppingDrawerOverlay, false));

  btnSettings.addEventListener('click', () => toggleModal(settingsModal, settingsModalOverlay, true));
  btnCloseModal.addEventListener('click', () => toggleModal(settingsModal, settingsModalOverlay, false));
  settingsModalOverlay.addEventListener('click', () => toggleModal(settingsModal, settingsModalOverlay, false));

  btnCloseRecipeModal.addEventListener('click', () => toggleModal(recipeModal, recipeModalOverlay, false));
  recipeModalOverlay.addEventListener('click', () => toggleModal(recipeModal, recipeModalOverlay, false));

  // AI Mode Radio Buttons in Settings
  document.getElementsByName('ai-mode').forEach(radio => {
    radio.addEventListener('change', (e) => {
      toggleApiKeyInputVisibility(e.target.value);
    });
  });

  // Toggle API Key visibility text/password
  btnToggleKeyVisibility.addEventListener('click', () => {
    const isPassword = geminiApiKeyInput.getAttribute('type') === 'password';
    geminiApiKeyInput.setAttribute('type', isPassword ? 'text' : 'password');
    const eyeIcon = btnToggleKeyVisibility.querySelector('i');
    if (isPassword) {
      eyeIcon.setAttribute('data-lucide', 'eye-off');
    } else {
      eyeIcon.setAttribute('data-lucide', 'eye');
    }
    lucide.createIcons();
  });

  // Save Settings Button
  btnSaveSettings.addEventListener('click', () => {
    const selectedMode = document.querySelector('input[name="ai-mode"]:checked').value;
    
    aiSettings.mode = selectedMode;
    aiSettings.apiKey = geminiApiKeyInput.value.trim();
    aiSettings.preferences = {
      spicy: document.getElementById('pref-spicy').checked,
      vegetarian: document.getElementById('pref-vegetarian').checked,
      lowcarb: document.getElementById('pref-lowcarb').checked
    };
    
    saveToLocalStorage();
    toggleModal(settingsModal, settingsModalOverlay, false);
    
    // Add success message in chat from Chef Kuki
    addChatMessage('system', 'Pengaturan AI berhasil diperbarui!');
    addChatMessage('chef', `Pengaturan Anda telah disimpan! Saya sekarang berjalan dalam mode <strong>${selectedMode === 'gemini' ? 'Google Gemini AI (Real AI)' : 'Cepat (Lokal)'}</strong>.`);
    
    updateUI();
  });

  // AI Recipe Generator Button Click
  btnGenerateAiRecipe.addEventListener('click', handleAiRecipeGeneration);

  // Chat message send
  btnSendChat.addEventListener('click', handleSendChatMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendChatMessage();
  });

  // Suggestion chips in chatbot
  document.querySelectorAll('.suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chatInput.value = chip.textContent.replace(/[^\w\s\?/]/gi, '').trim();
      handleSendChatMessage();
    });
  });

  // Copy shopping list text
  btnCopyShopping.addEventListener('click', () => {
    if (shoppingList.length === 0) return;
    const textToCopy = shoppingList.map(item => `- ${item.name}`).join('\n');
    navigator.clipboard.writeText(textToCopy)
      .then(() => alert('Daftar belanja disalin ke papan klip!'))
      .catch(err => console.error('Gagal menyalin:', err));
  });

  // Clear shopping list
  btnClearShopping.addEventListener('click', () => {
    shoppingList = [];
    renderShoppingList();
    saveToLocalStorage();
  });
}

// Switch between tabs
function switchTab(tabId, activeBtn = null) {
  let btnToActivate = activeBtn;
  if (!activeBtn) {
    btnToActivate = document.querySelector(`[data-tab="${tabId}"]`);
  }
  
  if (!btnToActivate) return;

  // Find parent card to limit scope
  const card = btnToActivate.closest('.card');
  card.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  card.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
  
  btnToActivate.classList.add('active');
  const targetContent = document.getElementById(tabId);
  if (targetContent) {
    targetContent.classList.add('active');
  }
}

// Drawer Drawer show/hide
function toggleDrawer(drawer, overlay, show) {
  if (show) {
    drawer.classList.add('active');
    overlay.classList.add('active');
  } else {
    drawer.classList.remove('active');
    overlay.classList.remove('active');
  }
}

// Modal show/hide
function toggleModal(modal, overlay, show) {
  if (show) {
    modal.classList.add('active');
    overlay.classList.add('active');
  } else {
    modal.classList.remove('active');
    overlay.classList.remove('active');
  }
}

// Render categorized preset chips
function renderPresets() {
  const categories = {
    protein: gridProtein,
    vegetable: gridVegetable,
    dairy: gridDairy,
    carbs: gridCarbs,
    sauce: gridSauce
  };

  // Clear existing items in grids
  Object.values(categories).forEach(grid => {
    if (grid) grid.innerHTML = '';
  });

  PRESETS_INGREDIENTS.forEach(ing => {
    const grid = categories[ing.category];
    if (!grid) return;

    const chip = document.createElement('div');
    chip.className = 'ingredient-chip';
    chip.setAttribute('data-id', ing.id);
    
    // Check if ingredient is active
    const isActive = fridgeIngredients.some(item => item.id === ing.id);
    if (isActive) {
      chip.classList.add('active');
    }

    chip.innerHTML = `
      <span class="chip-emoji">${ing.icon}</span>
      <span>${ing.name}</span>
    `;

    chip.addEventListener('click', () => toggleIngredient(ing));
    grid.appendChild(chip);
  });
}

// Toggle an ingredient inside the fridge
function toggleIngredient(ing) {
  const index = fridgeIngredients.findIndex(item => item.id === ing.id);
  
  if (index > -1) {
    // Remove it
    fridgeIngredients.splice(index, 1);
  } else {
    // Add it
    fridgeIngredients.push({
      id: ing.id,
      name: ing.name,
      category: ing.category,
      icon: ing.icon,
      shelfLife: ing.shelfLife,
      freshness: 'fresh' // default freshness
    });
  }

  updateUI();
  saveToLocalStorage();
}

// Add custom ingredients typed by user
function addCustomIngredient() {
  const name = inputCustomIngredient.value.trim();
  if (!name) return;

  const id = 'custom_' + name.toLowerCase().replace(/[^a-z0-9]/g, '_');
  
  // Check if already exists in fridge
  if (fridgeIngredients.some(item => item.id === id)) {
    inputCustomIngredient.value = '';
    return;
  }

  // Create new custom ingredient object
  const newIng = {
    id: id,
    name: name,
    category: 'other', // default category
    icon: '📦',
    shelfLife: 5,
    freshness: 'fresh'
  };

  fridgeIngredients.push(newIng);
  inputCustomIngredient.value = '';
  
  // Switch to inventory tab to see it
  switchTab('tab-inventory');
  
  updateUI();
  saveToLocalStorage();
}

// Adjust shelf life (expiration countdown)
function adjustShelfLife(id, change) {
  const ing = fridgeIngredients.find(item => item.id === id);
  if (!ing) return;

  ing.shelfLife = Math.max(-10, ing.shelfLife + change); // Limit minimum days
  
  // Calculate freshness category
  if (ing.shelfLife > 3) {
    ing.freshness = 'fresh';
  } else if (ing.shelfLife >= 0) {
    ing.freshness = 'expiring';
  } else {
    ing.freshness = 'expired';
  }

  updateUI();
  saveToLocalStorage();
}

// Update entire UI on state change
function updateUI() {
  renderInventoryList();
  renderFridgeVisual();
  renderRecipes();
  renderPresetsActiveStates();
  renderShoppingList();
  
  // Update badge count
  activeCountSpan.textContent = fridgeIngredients.length;
}

// Render active presets checked styling
function renderPresetsActiveStates() {
  document.querySelectorAll('.ingredient-chip').forEach(chip => {
    const id = chip.getAttribute('data-id');
    const isActive = fridgeIngredients.some(item => item.id === id);
    if (isActive) {
      chip.classList.add('active');
    } else {
      chip.classList.remove('active');
    }
  });
}

// Render active list in "Bahan Aktif" panel
function renderInventoryList() {
  if (fridgeIngredients.length === 0) {
    activeIngredientsList.innerHTML = `
      <div class="empty-state">
        <i data-lucide="shopping-bag" class="empty-icon"></i>
        <p>Kulkas Anda kosong!</p>
        <button class="btn-primary btn-sm" onclick="switchTab('tab-add-ingredients')">Pilih Bahan Makanan</button>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  activeIngredientsList.innerHTML = '';
  
  fridgeIngredients.forEach(ing => {
    const row = document.createElement('div');
    row.className = 'active-ingredient-row';
    
    let freshnessClass = 'fresh';
    let freshnessLabel = 'Segar';
    
    if (ing.freshness === 'expiring') {
      freshnessClass = 'expiring';
      freshnessLabel = 'Segera Habiskan';
    } else if (ing.freshness === 'expired') {
      freshnessClass = 'expired';
      freshnessLabel = 'Kadaluarsa';
    }

    row.innerHTML = `
      <div class="ing-info">
        <span class="ing-emoji">${ing.icon}</span>
        <div>
          <span class="ing-name">${ing.name}</span>
          <div>
            <span class="ing-expiry-badge ${freshnessClass}">${freshnessLabel}</span>
          </div>
        </div>
      </div>
      <div class="ing-controls">
        <div class="expiry-days-adjuster">
          <button class="btn-adjust btn-minus">-</button>
          <span>${ing.shelfLife >= 0 ? ing.shelfLife + ' Hari' : 'Basi'}</span>
          <button class="btn-adjust btn-plus">+</button>
        </div>
        <button class="btn-remove-ing">&times;</button>
      </div>
    `;

    // Event listeners inside row controls
    row.querySelector('.btn-minus').addEventListener('click', () => adjustShelfLife(ing.id, -1));
    row.querySelector('.btn-plus').addEventListener('click', () => adjustShelfLife(ing.id, 1));
    row.querySelector('.btn-remove-ing').addEventListener('click', () => {
      const index = fridgeIngredients.findIndex(item => item.id === ing.id);
      if (index > -1) {
        fridgeIngredients.splice(index, 1);
        updateUI();
        saveToLocalStorage();
      }
    });

    activeIngredientsList.appendChild(row);
  });
}

// Render graphical items inside the virtual fridge shelves
function renderFridgeVisual() {
  // Clear all shelves
  itemsFreezer.innerHTML = '';
  itemsMain1.innerHTML = '';
  itemsMain2.innerHTML = '';
  itemsCrisper.innerHTML = '';

  fridgeIngredients.forEach(ing => {
    const itemBubble = document.createElement('div');
    itemBubble.className = `fridge-item-bubble ${ing.freshness}`;
    itemBubble.innerHTML = `${ing.icon} ${ing.name}`;
    
    // Sort items into shelf compartments
    if (ing.category === 'protein') {
      // Meats go to freezer, tofu/tempeh/eggs go to main-2
      const freezerItems = ['ayam', 'daging_sapi', 'ikan', 'sosis', 'bakso'];
      if (freezerItems.includes(ing.id)) {
        itemsFreezer.appendChild(itemBubble);
      } else {
        itemsMain2.appendChild(itemBubble);
      }
    } else if (ing.category === 'dairy') {
      itemsMain1.appendChild(itemBubble);
    } else if (ing.category === 'vegetable') {
      itemsCrisper.appendChild(itemBubble);
    } else if (ing.category === 'carbs') {
      // Rice/noodles on Main 2
      itemsMain2.appendChild(itemBubble);
    } else if (ing.category === 'sauce') {
      itemsMain1.appendChild(itemBubble);
    } else {
      // Custom/Other goes to Main 2
      itemsMain2.appendChild(itemBubble);
    }
  });

  // If a shelf is empty, show a very faint label
  checkShelfEmpty(itemsFreezer, 'Freezer Kosong');
  checkShelfEmpty(itemsMain1, 'Rak 1 Kosong');
  checkShelfEmpty(itemsMain2, 'Rak 2 Kosong');
  checkShelfEmpty(itemsCrisper, 'Crisper Kosong');
}

function checkShelfEmpty(container, message) {
  if (container.children.length === 0) {
    const emptyMsg = document.createElement('span');
    emptyMsg.className = 'helper-text';
    emptyMsg.style.fontSize = '0.65rem';
    emptyMsg.style.opacity = '0.4';
    emptyMsg.style.paddingLeft = '6px';
    emptyMsg.textContent = message;
    container.appendChild(emptyMsg);
  }
}

// Calculate recipe matches & render recipe recommendations
function renderRecipes() {
  if (fridgeIngredients.length === 0) {
    recipesFoundCount.textContent = '0';
    recipesContainer.innerHTML = `
      <div class="empty-state">
        <i data-lucide="cooking-pot" class="empty-icon"></i>
        <p>Isi kulkas terlebih dahulu untuk melihat rekomendasi resep masakan Anda!</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Calculate scores for preset recipes
  let matchedRecipes = calculateRecipeMatches(fridgeIngredients);

  // Combine with custom AI generated recipes (kept in state)
  if (customGeneratedRecipes.length > 0) {
    // Calculate matching scores for custom generated ones dynamically too
    const userIngredientIds = fridgeIngredients.map(item => item.id);
    const updatedCustoms = customGeneratedRecipes.map(recipe => {
      const allIngredients = [...(recipe.ingredientsUsed || []), ...(recipe.requiredMatched || [])];
      const matched = allIngredients.filter(name => {
        // Convert both to lower case and check match
        return fridgeIngredients.some(f => name.toLowerCase().includes(f.name.toLowerCase()));
      });
      const score = Math.round((matched.length / Math.max(1, allIngredients.length)) * 100);
      
      return {
        ...recipe,
        matchScore: score,
        canCookNow: (recipe.additionalIngredients || []).length === 0
      };
    });

    matchedRecipes = [...updatedCustoms, ...matchedRecipes];
    // Re-sort: highest matches first
    matchedRecipes.sort((a, b) => b.matchScore - a.matchScore);
  }

  // Filter based on user preferences
  if (aiSettings.preferences.vegetarian) {
    // Filter recipes that do not require meat (ayam, daging_sapi, sosis, bakso, ikan)
    const meatIds = ['ayam', 'daging_sapi', 'sosis', 'bakso', 'ikan'];
    matchedRecipes = matchedRecipes.filter(r => {
      const hasMeat = r.required && r.required.some(id => meatIds.includes(id));
      return !hasMeat;
    });
  }

  recipesFoundCount.textContent = matchedRecipes.length;

  if (matchedRecipes.length === 0) {
    recipesContainer.innerHTML = `
      <div class="empty-state">
        <i data-lucide="alert-circle" class="empty-icon"></i>
        <p>Tidak ditemukan resep yang sesuai dengan filter Anda.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  recipesContainer.innerHTML = '';
  
  matchedRecipes.forEach(recipe => {
    const card = document.createElement('div');
    const isAi = recipe.id ? false : true;
    
    let cookableClass = recipe.canCookNow ? 'cookable' : '';
    let matchClass = recipe.matchScore >= 80 ? 'high-match' : '';
    
    card.className = `recipe-card ${cookableClass} ${matchClass} ${isAi ? 'ai-generated' : ''}`;
    
    // Ingredients preview text
    const usedNames = isAi 
      ? (recipe.ingredientsUsed || []).join(', ')
      : recipe.requiredMatched.map(id => {
          const matchedItem = PRESETS_INGREDIENTS.find(p => p.id === id);
          return matchedItem ? matchedItem.name : id;
        }).join(', ');

    card.innerHTML = `
      <div class="recipe-card-header">
        <h4 class="recipe-card-title">${recipe.name}</h4>
        <span class="recipe-score">${recipe.matchScore}% Match</span>
      </div>
      <p class="recipe-card-desc">${recipe.description}</p>
      <div class="recipe-card-footer">
        <div class="recipe-meta">
          <span><i data-lucide="clock" style="width:12px; height:12px;"></i> ${recipe.time} Min</span>
          <span><i data-lucide="bar-chart-2" style="width:12px; height:12px;"></i> ${recipe.difficulty}</span>
        </div>
        <div class="recipe-ingredients-preview">
          Bahan: ${usedNames || 'Bahan dasar'}
        </div>
      </div>
    `;

    card.addEventListener('click', () => openRecipeDetailModal(recipe));
    recipesContainer.appendChild(card);
  });

  lucide.createIcons();
}

// Open recipe details modal with rich content
function openRecipeDetailModal(recipe) {
  const isAi = recipe.id ? false : true;
  
  recipeDetailName.textContent = recipe.name;
  recipeDetailTime.textContent = recipe.time;
  recipeDetailDifficulty.textContent = recipe.difficulty;
  recipeDetailMatch.textContent = `${recipe.matchScore}% Cocok`;
  recipeDetailDesc.textContent = recipe.description;
  
  // Set Nutrition
  nutCal.textContent = recipe.nutrition?.calories || '-';
  nutProt.textContent = recipe.nutrition?.protein ? recipe.nutrition.protein + 'g' : '-';
  nutCarb.textContent = recipe.nutrition?.carbs ? recipe.nutrition.carbs + 'g' : '-';
  nutFat.textContent = recipe.nutrition?.fat ? recipe.nutrition.fat + 'g' : '-';

  // Clear lists
  recipeDetailIngredientsHave.innerHTML = '';
  recipeDetailIngredientsMissing.innerHTML = '';

  let missingItems = [];

  if (isAi) {
    // AI recipe formats
    (recipe.ingredientsUsed || []).forEach(ing => {
      const li = document.createElement('li');
      li.textContent = ing;
      recipeDetailIngredientsHave.appendChild(li);
    });

    (recipe.additionalIngredients || []).forEach(ing => {
      const li = document.createElement('li');
      li.textContent = ing;
      recipeDetailIngredientsMissing.appendChild(li);
      missingItems.push(ing);
    });
  } else {
    // Preset recipe formats
    recipe.requiredMatched.forEach(reqId => {
      const match = PRESETS_INGREDIENTS.find(p => p.id === reqId);
      const name = match ? match.name : reqId;
      const li = document.createElement('li');
      li.textContent = name;
      recipeDetailIngredientsHave.appendChild(li);
    });

    recipe.optionalMatched.forEach(optId => {
      const match = PRESETS_INGREDIENTS.find(p => p.id === optId);
      const name = match ? match.name : optId;
      const li = document.createElement('li');
      li.textContent = `${name} (Opsional)`;
      recipeDetailIngredientsHave.appendChild(li);
    });

    recipe.requiredMissing.forEach(reqId => {
      const match = PRESETS_INGREDIENTS.find(p => p.id === reqId);
      const name = match ? match.name : reqId;
      const li = document.createElement('li');
      li.textContent = name;
      recipeDetailIngredientsMissing.appendChild(li);
      missingItems.push(name);
    });

    recipe.optionalMissing.forEach(optId => {
      const match = PRESETS_INGREDIENTS.find(p => p.id === optId);
      const name = match ? match.name : optId;
      const li = document.createElement('li');
      li.textContent = `${name} (Opsional)`;
      recipeDetailIngredientsMissing.appendChild(li);
      // Don't enforce shopping list for optional missing unless they want
    });
  }

  // Handle Add All Missing to Shopping List button
  if (missingItems.length === 0) {
    btnAddAllMissing.style.display = 'none';
  } else {
    btnAddAllMissing.style.display = 'inline-flex';
    // Clear previous event listeners by cloning button
    const newBtn = btnAddAllMissing.cloneNode(true);
    btnAddAllMissing.parentNode.replaceChild(newBtn, btnAddAllMissing);
    
    // Get the newly replaced button node reference
    const activeAddAllBtn = document.getElementById('btn-add-all-missing');
    
    activeAddAllBtn.addEventListener('click', () => {
      missingItems.forEach(item => {
        addToShoppingList(item);
      });
      alert('Semua bahan tambahan telah ditambahkan ke Daftar Belanja!');
      toggleModal(recipeModal, recipeModalOverlay, false);
    });
  }

  // Render Steps
  recipeDetailSteps.innerHTML = '';
  recipe.instructions.forEach(step => {
    const li = document.createElement('li');
    li.textContent = step;
    recipeDetailSteps.appendChild(li);
  });

  toggleModal(recipeModal, recipeModalOverlay, true);
  lucide.createIcons();
}

// Shopping list operations
function addToShoppingList(name) {
  // Check if already in shopping list
  if (shoppingList.some(item => item.name.toLowerCase() === name.toLowerCase())) {
    return;
  }
  shoppingList.push({ name: name, checked: false });
  renderShoppingList();
  saveToLocalStorage();
}

function renderShoppingList() {
  shoppingBadge.textContent = shoppingList.length;
  
  if (shoppingList.length === 0) {
    shoppingEmpty.style.display = 'block';
    shoppingListUl.innerHTML = '';
    shoppingBadge.style.display = 'none';
    return;
  }

  shoppingBadge.style.display = 'flex';
  shoppingEmpty.style.display = 'none';
  shoppingListUl.innerHTML = '';

  shoppingList.forEach((item, index) => {
    const li = document.createElement('li');
    li.className = 'shopping-item';
    li.innerHTML = `
      <label class="shop-ing-label">
        <input type="checkbox" ${item.checked ? 'checked' : ''}>
        <span>${item.name}</span>
      </label>
      <button class="btn-delete-shop-item">&times;</button>
    `;

    // Toggle checked state
    li.querySelector('input').addEventListener('change', (e) => {
      item.checked = e.target.checked;
      saveToLocalStorage();
    });

    // Remove single item
    li.querySelector('.btn-delete-shop-item').addEventListener('click', () => {
      shoppingList.splice(index, 1);
      renderShoppingList();
      saveToLocalStorage();
    });

    shoppingListUl.appendChild(li);
  });
}

// AI Recipe Generation handling (Gemini & Mock)
async function handleAiRecipeGeneration() {
  if (fridgeIngredients.length === 0) {
    alert('Masukkan bahan kulkas terlebih dahulu agar AI bisa berkreasi!');
    return;
  }

  // Show loading spinner
  recipesContainer.innerHTML = `
    <div class="ai-loading">
      <div class="spinner"></div>
      <p>Chef Kuki sedang meracik resep di dapur AI...</p>
      <span class="helper-text">Ini mungkin memakan waktu beberapa detik</span>
    </div>
  `;

  if (aiSettings.mode === 'gemini') {
    // Real Gemini call
    if (!aiSettings.apiKey) {
      alert('Silakan masukkan Gemini API Key Anda terlebih dahulu di Pengaturan AI!');
      toggleModal(settingsModal, settingsModalOverlay, true);
      renderRecipes();
      return;
    }

    try {
      // Build prompt with preferences
      let prefsText = '';
      if (aiSettings.preferences.spicy) prefsText += 'Pengguna sangat menyukai masakan pedas. ';
      if (aiSettings.preferences.vegetarian) prefsText += 'Masakan harus murni vegetarian. ';
      if (aiSettings.preferences.lowcarb) prefsText += 'Buat hidangan yang rendah karbohidrat. ';
      
      const prompt = buildGeminiPrompt(fridgeIngredients, prefsText);
      
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${aiSettings.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: prompt }]
          }],
          generationConfig: {
            responseMimeType: 'application/json'
          }
        })
      });

      if (!response.ok) {
        throw new Error(`API returned error code: ${response.status}`);
      }

      const data = await response.json();
      let responseText = data.candidates[0].content.parts[0].text;
      
      // Clean markdown JSON wrapper if present
      responseText = responseText.replace(/```json/i, '').replace(/```/g, '').trim();
      
      const generated = JSON.parse(responseText);
      
      if (Array.isArray(generated)) {
        // Prepend new recipes to custom generated array
        customGeneratedRecipes = [...generated, ...customGeneratedRecipes];
        addChatMessage('chef', `Saya berhasil meracik resep baru! Silakan lihat resep <strong>"${generated[0]?.name}"</strong> di daftar rekomendasi resep.`);
      } else {
        throw new Error('Invalid JSON array returned from API');
      }

    } catch (err) {
      console.error(err);
      alert('Gagal menghasilkan resep via Gemini API. Pastikan API key Anda valid dan Anda terhubung ke internet.');
      // Add chef message explaining error
      addChatMessage('chef', 'Maaf, saya kesulitan terhubung ke server AI Gemini. Saya akan menggunakan asisten lokal sementara waktu. Coba periksa kembali API Key Anda.');
    }
  } else {
    // Local Mock Chef Generation
    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate a creative mock recipe combination based on what they have
    const mockCreated = generateMockCreativeRecipe(fridgeIngredients);
    customGeneratedRecipes = [mockCreated, ...customGeneratedRecipes];
    
    addChatMessage('chef', `Tada! Saya sudah membuat resep spesial: <strong>"${mockCreated.name}"</strong> menggunakan bahan yang tersisa di kulkas Anda. Silakan klik resepnya untuk melihat detail.`);
  }

  // Render back all recipes
  renderRecipes();
}

// Generate creative recipes locally based on active fridge items
function generateMockCreativeRecipe(ingredients) {
  const names = ingredients.map(i => i.name);
  const matchedList = ingredients.map(i => i.name);
  
  // Decide a random theme or match
  const randNum = Math.floor(Math.random() * 3);
  
  let newName = '';
  let description = '';
  let instructions = [];
  let additionalIngredients = [];
  let nutrition = {};
  
  if (names.includes('Telur') && names.includes('Nasi')) {
    newName = 'Nasi Goreng Penyelamat Tanggal Tua';
    description = 'Kreasi nasi goreng lezat yang memanfaatkan nasi sisa dan telur. Sederhana, mengenyangkan, dan super lezat!';
    instructions = [
      'Geprek bawang putih, tumis dengan mentega atau minyak.',
      'Orak-arik telur hingga harum.',
      'Masukkan nasi, aduk cepat dengan api besar.',
      'Bumbui dengan garam, lada, dan sedikit kecap manis.',
      'Sajikan hangat selagi renyah.'
    ];
    additionalIngredients = ['Kecap Manis', 'Minyak Goreng'];
    nutrition = { calories: 420, protein: 12, carbs: 60, fat: 12 };
  } else if (names.includes('Tahu') || names.includes('Tempe')) {
    const mainItem = names.includes('Tahu') ? 'Tahu' : 'Tempe';
    newName = `Oseng ${mainItem} Pedas Manis`;
    description = `Olahan tumisan ${mainItem} dadu berlumur saus kecap manis gurih dengan sentuhan cabai pedas yang menggugah selera.`;
    instructions = [
      'Potong dadu dan goreng setengah matang tahu/tempe.',
      'Tumis irisan bawang putih, bawang bombay, dan cabai merah.',
      'Masukkan tahu/tempe, tuang sedikit kecap manis dan air.',
      'Masak hingga saus menyerap dan mengental.'
    ];
    additionalIngredients = ['Kecap Manis', 'Cabai Rawit'];
    nutrition = { calories: 240, protein: 14, carbs: 20, fat: 8 };
  } else if (names.includes('Roti')) {
    newName = 'Roti Panggang Kreatif Koki Kulkas';
    description = 'Sandwich panggang bermentega keemasan dengan isian apa saja yang tersedia di kulkas Anda.';
    instructions = [
      'Olesi kedua permukaan roti dengan mentega.',
      'Isi dengan telur, tomat, atau bahan protein lain yang Anda punya.',
      'Panggang di atas teflon api kecil hingga keju meleleh dan roti krispi.'
    ];
    additionalIngredients = ['Mentega', 'Keju'];
    nutrition = { calories: 310, protein: 10, carbs: 24, fat: 14 };
  } else {
    // Completely random generic recipe
    const mainIng = names[0] || 'Bahan Kulkas';
    newName = `Kreasi Sup Sehat "${mainIng}" Hangat`;
    description = `Sup berkuah kaldu bening gurih yang memadukan ${mainIng} dengan sayuran segar di kulkas Anda. Menyehatkan dan menghangatkan tubuh.`;
    instructions = [
      'Didihkan air, masukkan irisan bawang putih dan bawang bombay.',
      'Masukkan sayur-sayuran keras terlebih dahulu seperti wortel.',
      'Tambahkan protein atau bahan lainnya.',
      'Bumbui dengan garam, lada bubuk, dan kaldu bubuk sesuai selera.'
    ];
    additionalIngredients = ['Garam & Lada', 'Air Bersih'];
    nutrition = { calories: 180, protein: 8, carbs: 18, fat: 6 };
  }

  return {
    name: newName,
    description: description,
    time: 15,
    difficulty: 'Mudah',
    matchScore: 95,
    ingredientsUsed: matchedList,
    additionalIngredients: additionalIngredients,
    instructions: instructions,
    nutrition: nutrition
  };
}

// Chatbot dialogues
function handleSendChatMessage() {
  const query = chatInput.value.trim();
  if (!query) return;

  // Add User message
  addChatMessage('user', query);
  chatInput.value = '';

  // Show typing indicator
  const typingBubble = document.createElement('div');
  typingBubble.className = 'message chef-message typing-indicator-msg';
  typingBubble.innerHTML = `
    <div class="msg-bubble">
      <div class="spinner" style="width: 15px; height: 15px; border-width: 2px;"></div>
    </div>
  `;
  chatMessages.appendChild(typingBubble);
  scrollToBottom();

  setTimeout(async () => {
    // Remove typing indicator
    const indicator = chatMessages.querySelector('.typing-indicator-msg');
    if (indicator) indicator.remove();

    if (aiSettings.mode === 'gemini' && aiSettings.apiKey) {
      // Real Gemini chat answer
      try {
        const ingredientsList = fridgeIngredients.map(i => i.name).join(', ');
        
        const systemInstruction = `Kamu adalah "Chef Kuki", asisten AI memasak yang ramah, asyik, dan ahli kuliner Indonesia. 
Pengguna memiliki bahan kulkas ini: ${ingredientsList}. 
Jika pengguna meminta untuk mengecek, memeriksa, atau menanyakan isi kulkas mereka, sebutkan semua bahan tersebut dengan ramah, rapi, beserta emoji/ikonnya.
Jawablah pertanyaan mereka tentang memasak dengan ramah, informatif, dan praktis. Berikan tips dapur yang berguna dan hemat bahan. Jawab singkat maksimal 2-3 paragraf agar nyaman dibaca di chat.`;

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${aiSettings.apiKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemInstruction}\n\nPertanyaan pengguna: ${query}` }]
              }
            ]
          })
        });

        if (!response.ok) throw new Error('API Error');

        const data = await response.json();
        const reply = data.candidates[0].content.parts[0].text;
        
        // Convert basic markdown format in reply
        addChatMessage('chef', reply.replace(/\n/g, '<br>'));
      } catch (err) {
        console.error(err);
        addChatMessage('chef', 'Maaf, saya gagal terhubung dengan AI Gemini. Saya akan memberi respons lokal sementara: Cobalah menumis bahan-bahan segar Anda dengan bawang putih dan cabai untuk tumisan kilat!');
      }
    } else {
      // Local script response
      const reply = getLocalMockChefResponse(query);
      addChatMessage('chef', reply);
    }
  }, 1000);
}

// Add Message bubble to chatbot panel
function addChatMessage(sender, text) {
  const msg = document.createElement('div');
  msg.className = `message ${sender}-message`;
  
  if (sender === 'system') {
    msg.className = 'message system-message';
    msg.style.alignSelf = 'center';
    msg.innerHTML = `<span style="font-size: 0.725rem; color: var(--text-muted); background: rgba(255,255,255,0.05); padding: 4px 10px; border-radius: 20px;">${text}</span>`;
  } else {
    msg.innerHTML = `<div class="msg-bubble">${text}</div>`;
  }

  chatMessages.appendChild(msg);
  scrollToBottom();
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Generate smart local answers for Chatbot when not using Gemini
function getLocalMockChefResponse(query) {
  const text = query.toLowerCase();
  
  // Check if user is asking to check/see the fridge contents
  if (text.includes('cek') || text.includes('isi') || text.includes('ada apa') || text.includes('stok') || text.includes('daftar bahan') || text.includes('kulkas saya')) {
    if (fridgeIngredients.length === 0) {
      return `Kulkas Anda saat ini kosong, nih! 🫙<br>Silakan masukkan beberapa bahan makanan di panel sebelah kiri (tab <strong>+ Tambah Bahan</strong>) terlebih dahulu agar saya bisa merekomendasikan resep masakan yang lezat!`;
    }
    
    const listItems = fridgeIngredients.map(i => {
      let freshnessEmoji = '🟢';
      let statusText = `${i.shelfLife} Hari`;
      if (i.freshness === 'expiring') {
        freshnessEmoji = '🟡';
        statusText = `${i.shelfLife} Hari (Segera Habiskan)`;
      } else if (i.freshness === 'expired') {
        freshnessEmoji = '🔴';
        statusText = `Basi/Kadaluarsa`;
      }
      return `<li style="margin-bottom: 6px;">${i.icon} <strong>${i.name}</strong> - ${freshnessEmoji} ${statusText}</li>`;
    }).join('');

    return `Tentu! Di dalam kulkas Anda saat ini tersimpan <strong>${fridgeIngredients.length} bahan makanan</strong>:<br>
    <ul style="margin-top: 8px; margin-bottom: 8px; padding-left: 20px; list-style-type: none;">
      ${listItems}
    </ul>
    Bahan dengan penanda kuning (🟡) sebaiknya segera dimasak ya agar tidak terbuang. Mau saya buatkan rekomendasi resep dari bahan-bahan di atas?`;
  }
  
  
  if (text.includes('waste') || text.includes('kadaluarsa') || text.includes('basi') || text.includes('busuk')) {
    return `<strong>Tips Mengurangi Food Waste Kulkas dari Chef Kuki:</strong><br>
    1. <strong>Gunakan First In, First Out (FIFO)</strong>: Letakkan bahan yang baru dibeli di bagian belakang, dan bahan lama di depan agar terlihat.<br>
    2. <strong>Buat Sup atau Tumis</strong>: Hampir semua sayuran yang layu (tapi belum busuk) bisa diselamatkan menjadi Sup Kaldu atau Capcay Tumis.<br>
    3. <strong>Bekukan Protein</strong>: Simpan ayam/daging di freezer segera jika tidak dimasak dalam 2 hari untuk memperpanjang usia simpan hingga beberapa bulan!`;
  }

  if (text.includes('cepat') || text.includes('kilat') || text.includes('kilat') || text.includes('singkat') || text.includes('menit')) {
    return `Mencari masakan kilat? Jika Anda punya <strong>Telur</strong> dan <strong>Bawang Putih</strong>, silakan buat <strong>Telur Dadar Gulung Spesial</strong> (hanya 10 menit!) atau <strong>Nasi Goreng Kulkas</strong> yang praktis.<br><br>Cukup tumis bumbu dasar, campurkan nasi dingin, dan hidangan siap disantap!`;
  }

  if (text.includes('pedas') || text.includes('sambal') || text.includes('cabai')) {
    return `Untuk pencinta pedas, Anda bisa memotong-motong <strong>Cabai Rawit</strong> segar dari kulkas lalu menumisnya bersama bawang putih. Hidangan seperti <strong>Tahu Cabe Garam</strong> sangat cocok dipadukan dengan irisan cabai melimpah untuk sensasi gurih pedas renyah!`;
  }

  if (text.includes('ganti') || text.includes('substitusi') || text.includes('pengganti')) {
    return `<strong>Panduan Substitusi Bahan Dapur:</strong><br>
    - <strong>Mentega habis?</strong> Gunakan minyak goreng biasa atau margarin dengan perbandingan 1:1.<br>
    - <strong>Kecap manis habis?</strong> Campur kecap asin dengan sedikit gula merah cair.<br>
    - <strong>Susu cair habis?</strong> Gunakan krimer bubuk yang dilarutkan air hangat, atau santan encer untuk tumisan gurih.`;
  }

  return `Pertanyaan menarik! Sebagai koki kulkas Anda, saya sarankan untuk memadukan bahan protein (seperti telur atau ayam) dengan sayuran segar yang ada di kulkas Anda hari ini.<br><br>Apakah ada teknik masak tertentu yang ingin Anda tanyakan? Atau Anda ingin saya bantu membuat resep spesifik?`;
}
