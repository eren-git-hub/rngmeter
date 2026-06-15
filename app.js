// Hypixel Skyblock RNG Meter Optimizer - Core Application Logic

// Local Storage Keys
const STORAGE_KEY = "skyblock_rng_meter_state";

// Global State
let state = {
  activeCategory: "slayers",
  activeMeterId: "zombie",
  prices: {}, // Caches fetched prices by itemId
  apiStatus: "idle", // 'idle', 'loading', 'success', 'error'
  lastRefreshed: null,
  userProgress: {} // Stores user progress & configs per meter ID
};

// Initialize User Progress State if not in local storage
function initProgressForMeter(meterId) {
  if (!state.userProgress[meterId]) {
    state.userProgress[meterId] = {
      rawProgress: 0,
      activeSort: "efficiency",
      relativeItemId: null, // Links percentage input to this item
      recombToggles: {}
    };
  }
}

// Load State from LocalStorage
function loadState() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Merge parsed state to preserve database adjustments if keys change
      state.activeCategory = parsed.activeCategory || "slayers";
      state.activeMeterId = parsed.activeMeterId || "zombie";
      state.userProgress = parsed.userProgress || {};
      state.prices = parsed.prices || {};
      state.lastRefreshed = parsed.lastRefreshed;
    } catch (e) {
      console.error("Error parsing stored state", e);
    }
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    activeCategory: state.activeCategory,
    activeMeterId: state.activeMeterId,
    userProgress: state.userProgress,
    prices: state.prices
,
    lastRefreshed: state.lastRefreshed
  }));
}

// Format numbers nicely (e.g. 100,000,000 -> 100M, 1,500,000 -> 1.5M, 25,000 -> 25k)
function formatCoins(num) {
  if (num === null || num === undefined || isNaN(num)) return "0";
  if (num >= 1e9) {
    return (num / 1e9).toFixed(2).replace(/\.00$/, "") + "B";
  }
  if (num >= 1e6) {
    return (num / 1e6).toFixed(2).replace(/\.00$/, "") + "M";
  }
  if (num >= 1e3) {
    return (num / 1e3).toFixed(1).replace(/\.0$/, "") + "k";
  }
  return num.toFixed(0);
}

// Format raw number with commas
function formatNumber(num) {
  if (num === null || num === undefined || isNaN(num)) return "0";
  return Math.round(num).toLocaleString();
}

// Fetch live prices from Hypixel Bazaar API
async function fetchBazaarPrices() {
  try {
    const res = await fetch("https://api.hypixel.net/v2/skyblock/bazaar");
    const data = await res.json();
    if (data.success && data.products) {
      // Cache all bazaar items in global prices
      for (const prodId in data.products) {
        const prod = data.products[prodId];
        state.prices[prodId] = {
          price: prod.quick_status.buyPrice || prod.quick_status.sellPrice || 0,
          isAh: false,
          updatedAt: new Date().toISOString()
        };
      }
      return true;
    }
  } catch (e) {
    console.error("Error fetching Bazaar prices", e);
  }
  return false;
}

// Fetch live price for a specific auction item from Coflnet
async function fetchCoflnetPrice(itemId) {
  // If price is fresh (< 5 minutes), do not fetch again
  const cached = state.prices[itemId];
  if (cached && cached.isAh && (new Date() - new Date(cached.updatedAt) < 300000)) {
    return cached.price;
  }

  try {
    const res = await fetch(`https://sky.coflnet.com/api/item/price/${itemId}/current`);
    const data = await res.json();
    let price = 0;
    if (data && (data.buy || data.sell)) {
      price = data.buy || data.sell;
    }
    
    // Fallback to 3 day average if 0
    if (price === 0) {
      try {
        const histRes = await fetch(`https://sky.coflnet.com/api/item/price/${itemId}/history/week`);
        if (histRes.ok) {
          const histData = await histRes.json();
          if (Array.isArray(histData) && histData.length > 0) {
            // week gives ~168 points (hourly for 7 days). 3 days = 72 hours.
            const recent = histData.slice(-72);
            if (recent.length > 0) {
              const sum = recent.reduce((a, b) => a + (b.avg || 0), 0);
              price = sum / recent.length;
            }
          }
        }
      } catch (e) {
        // history fetch failed, ignore
      }
    }
    
    if (price > 0) {
      state.prices[itemId] = {
        price: price,
        isAh: true,
        updatedAt: new Date().toISOString()
      };
      return price;
    }
  } catch (e) {
    console.error(`Error fetching Coflnet price for ${itemId}`, e);
  }
  return null;
}

// Refresh prices for all items in the active meter
async function refreshActivePrices(retryCount = 0) {
  setApiStatus("loading");
  
  // 1. Fetch Bazaar first (handles recombobulator and bazaar items)
  const bzSuccess = await fetchBazaarPrices();
  
  // 2. Fetch Coflnet for auction-only items in active meter
  const meter = getActiveMeter();
  let coflSuccess = true;
  
  if (meter) {
    const ahItems = meter.drops.filter(d => d.isAh);
    for (const item of ahItems) {
      const price = await fetchCoflnetPrice(item.id);
      if (price === null) coflSuccess = false;
      // Slight delay between requests to avoid rate limits
      await new Promise(r => setTimeout(r, 150));
    }
  }
  
  state.lastRefreshed = new Date().toISOString();
  saveState();
  
  if (bzSuccess && coflSuccess) {
    setApiStatus("success");
  } else {
    if (retryCount < 3) {
      console.warn(`API Error occurred. Retrying automatically... (${retryCount + 1}/3)`);
      // Wait a moment before retrying
      await new Promise(r => setTimeout(r, 1000));
      return refreshActivePrices(retryCount + 1);
    }
    setApiStatus("error");
  }
  
  renderApp();
}

// Helpers to get current structures
function getActiveMeter() {
  const category = METERS_DATABASE[state.activeCategory];
  if (!category) return null;
  return category.meters.find(m => m.id === state.activeMeterId) || category.meters[0];
}

// Set visual API loading indicators
function setApiStatus(status) {
  state.apiStatus = status;
  const indicator = document.getElementById("status-indicator");
  const text = document.getElementById("status-text");
  if (!indicator || !text) return;
  
  indicator.className = "status-indicator " + (status === "loading" ? "loading" : "");
  if (status === "loading") {
    text.textContent = "Syncing live prices...";
    indicator.style.backgroundColor = "var(--color-warning)";
  } else if (status === "success") {
    text.textContent = "Prices Synced Live";
    indicator.style.backgroundColor = "var(--color-success)";
  } else if (status === "error") {
    text.textContent = "API error, using fallback prices";
    indicator.style.backgroundColor = "var(--color-danger)";
  } else {
    text.textContent = "Standby (Using cached prices)";
    indicator.style.backgroundColor = "var(--text-dim)";
  }
}

// Main Calculate Function for Table and Recommendations
function calculateMeterData() {
  const meter = getActiveMeter();
  if (!meter) return [];
  
  const prog = state.userProgress[meter.id];
  const rawProgress = prog.rawProgress || 0;

  return meter.drops.map(item => {
    const chance = item.chance;
    const requiredScore = item.requiredScore;

    // Price from live/cache
    const price = state.prices[item.id] ? state.prices[item.id].price : 0;
    
    // Chest Cost
    const chestCost = item.chestCost || 0;

    // Calculations
    const netValue = price - chestCost;
    const efficiency = requiredScore > 0 ? (netValue / requiredScore) : 0;
    const progressPercent = requiredScore > 0 ? Math.min(100, (rawProgress / requiredScore) * 100) : 0;
    const pointsRemaining = Math.max(0, requiredScore - rawProgress);
    const isGuaranteed = rawProgress >= requiredScore;

    return {
      ...item,
      chance,
      price,
      chestCost,
      requiredScore,
      netValue,
      efficiency,
      progressPercent,
      pointsRemaining,
      isGuaranteed
    };
  });
}

// Bind HTML Event Listeners
function setupEventListeners() {
  // Category tabs navigation
  document.querySelectorAll(".nav-item").forEach(item => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      const category = item.dataset.category;
      state.activeCategory = category;
      // Switch active meter to first one in the new category
      const firstMeter = METERS_DATABASE[category].meters[0];
      state.activeMeterId = firstMeter.id;
      
      initProgressForMeter(firstMeter.id);
      saveState();
      
      // Update body theme class for CSS changes
      document.body.className = "theme-" + category;
      
      renderApp();
      // Proactively refresh prices for the new category/meter
      refreshActivePrices();
    });
  });
}

// Render the application interface
function renderApp() {
  const meter = getActiveMeter();
  if (!meter) return;

  // Initialize progress if needed
  initProgressForMeter(meter.id);
  const prog = state.userProgress[meter.id];

  // Render Sub-tabs (floors/meters in current category)
  renderSubTabs();

  // Update Global Header Stats
  document.getElementById("last-refreshed-time").textContent = state.lastRefreshed 
    ? new Date(state.lastRefreshed).toLocaleTimeString() 
    : "Never";

  // Render Meter Configuration panel
  renderConfigPanel(meter, prog);

  // Calculate items stats
  const calculatedItems = calculateMeterData();

  // Apply sorting
  const activeSort = prog.activeSort; // 'efficiency' or 'netValue'
  calculatedItems.sort((a, b) => {
    if (activeSort === "efficiency") {
      return b.efficiency - a.efficiency;
    } else {
      return b.netValue - a.netValue;
    }
  });

  // The best pick is always the one with the highest efficiency (regardless of current table sort)
  const bestPick = [...calculatedItems].sort((a, b) => b.efficiency - a.efficiency)[0];

  // Render Best Pick Recommendation Card
  renderRecommendation(bestPick, prog.rawProgress);

  // Render Items Table
  renderTable(calculatedItems, meter, prog, bestPick);
}

// Render sub-tabs for active category
function renderSubTabs() {
  const container = document.getElementById("sub-tabs-container");
  if (!container) return;
  
  const category = METERS_DATABASE[state.activeCategory];
  container.innerHTML = "";
  
  category.meters.forEach(m => {
    const tab = document.createElement("div");
    tab.className = `sub-tab ${m.id === state.activeMeterId ? "active" : ""}`;
    tab.textContent = m.name;
    tab.addEventListener("click", () => {
      state.activeMeterId = m.id;
      initProgressForMeter(m.id);
      saveState();
      renderApp();
      refreshActivePrices();
    });
    container.appendChild(tab);
  });
}

// Render configuration panel (inputs for progress, etc.)
function renderConfigPanel(meter, prog) {
  const container = document.getElementById("config-panel-container");
  if (!container) return;

  // Set default relative item to best pick if not set
  const calculatedItems = calculateMeterData();
  const bestPick = [...calculatedItems].sort((a, b) => b.efficiency - a.efficiency)[0];
  if (!prog.relativeItemId && bestPick) {
    prog.relativeItemId = bestPick.id;
  }

  const relativeItem = calculatedItems.find(i => i.id === prog.relativeItemId) || bestPick;
  const requiredScoreForRelative = relativeItem ? relativeItem.requiredScore : 500000;
  const currentPercentage = relativeItem ? ((prog.rawProgress / requiredScoreForRelative) * 100).toFixed(1) : "0.0";

  container.innerHTML = `
    <div class="panel-card">
      <div class="panel-title">
        <span>RNG Meter Settings</span>
        <span class="badge">${meter.name}</span>
      </div>
      <div class="control-row">
        <!-- Progress Score Input -->
        <div class="control-group">
          <label for="input-raw-progress">Current Stored XP/Points</label>
          <div class="input-container">
            <input type="number" id="input-raw-progress" value="${prog.rawProgress}" min="0">
            <span class="input-suffix">XP</span>
          </div>
        </div>

        <!-- Progress Percentage Input -->
        <div class="control-group">
          <label for="input-pct-progress">Progress Percentage</label>
          <div class="input-container">
            <input type="number" id="input-pct-progress" value="${currentPercentage}" min="0" max="100" step="0.1">
            <span class="input-suffix">%</span>
          </div>
        </div>

        <!-- Relative Dropdown Linker -->
        <div class="control-group">
          <label for="select-relative-item">Convert % Relative To</label>
          <div class="input-container">
            <select id="select-relative-item" style="width:100%; background:rgba(0,0,0,0.3); border:1px solid var(--border-glass); border-radius:var(--radius-sm); padding:11px 14px; color:#fff; font-weight:600; font-size:0.95rem; outline:none;">
              ${calculatedItems.map(item => `
                <option value="${item.id}" ${item.id === prog.relativeItemId ? "selected" : ""}>
                  ${item.name} (${formatNumber(item.requiredScore)} pts)
                </option>
              `).join("")}
            </select>
          </div>
        </div>
      </div>
    </div>
  `;

  // Attach event handlers inside config panel
  const rawInput = document.getElementById("input-raw-progress");
  const pctInput = document.getElementById("input-pct-progress");
  const relativeSelect = document.getElementById("select-relative-item");

  // Raw XP Input edits Percentage
  rawInput?.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value) || 0;
    prog.rawProgress = val;
    saveState();
    
    // Update Percentage input display
    const calculatedItemsNew = calculateMeterData();
    const activeRelItem = calculatedItemsNew.find(i => i.id === prog.relativeItemId) || bestPick;
    if (activeRelItem && activeRelItem.requiredScore > 0) {
      pctInput.value = ((val / activeRelItem.requiredScore) * 100).toFixed(1);
    }
    
    // Update table & recommendations reactively
    updateRecsAndTable();
  });

  // Percentage Input edits Raw XP
  pctInput?.addEventListener("input", (e) => {
    const val = parseFloat(e.target.value) || 0;
    const calculatedItemsNew = calculateMeterData();
    const activeRelItem = calculatedItemsNew.find(i => i.id === prog.relativeItemId) || bestPick;
    if (activeRelItem) {
      const rawVal = Math.round((val / 100) * activeRelItem.requiredScore);
      prog.rawProgress = rawVal;
      rawInput.value = rawVal;
      saveState();
      updateRecsAndTable();
    }
  });

  // Changing relative item updates percentage value
  relativeSelect?.addEventListener("change", (e) => {
    prog.relativeItemId = e.target.value;
    saveState();
    // Re-render config panel to show updated percentage
    renderApp();
  });
}

// Update table and recommendations without re-rendering config panel inputs
function updateRecsAndTable() {
  const calculatedItems = calculateMeterData();
  const prog = state.userProgress[getActiveMeter().id];
  
  // Sort
  const activeSort = prog.activeSort;
  calculatedItems.sort((a, b) => {
    if (activeSort === "efficiency") {
      return b.efficiency - a.efficiency;
    } else {
      return b.netValue - a.netValue;
    }
  });

  const bestPick = [...calculatedItems].sort((a, b) => b.efficiency - a.efficiency)[0];
  renderRecommendation(bestPick, prog.rawProgress);
  renderTable(calculatedItems, getActiveMeter(), prog, bestPick);
}

// Render recommendation panel (best pick info card)
function renderRecommendation(item, currentProgress) {
  const container = document.getElementById("recommendation-card-container");
  if (!container) return;

  if (!item) {
    container.innerHTML = `<div class="panel-card recommendation-card"><div class="rec-item-name">No Drops Configured</div></div>`;
    return;
  }

  const runsNeeded = item.requiredScore;
  const runsRemaining = item.pointsRemaining;

  container.innerHTML = `
    <div class="panel-card recommendation-card">
      <div>
        <div class="rec-badge">Best Pick (Efficiency)</div>
        <div class="rec-item-name">${item.name}</div>
        <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:12px;">
          Calculated highest return per RNG meter point.
        </p>
      </div>
      <div>
        <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.8rem;">
          <span style="color:var(--text-dim)">Net Value:</span>
          <span style="font-weight:700; color:#fff">${formatCoins(item.netValue)} coins</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.8rem;">
          <span style="color:var(--text-dim)">Total Required:</span>
          <span style="font-weight:700">${formatNumber(runsNeeded)} points</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom:12px; font-size:0.8rem;">
          <span style="color:var(--text-dim)">Remaining:</span>
          <span style="font-weight:700; color:${item.isGuaranteed ? "var(--color-success)" : "var(--accent)"}">
            ${item.isGuaranteed ? "GUARANTEED!" : formatNumber(runsRemaining) + " points"}
          </span>
        </div>
        
        <div class="rec-efficiency-badge">
          <span style="font-size:0.75rem; color:var(--text-dim); text-transform:uppercase; letter-spacing:0.02em;">Efficiency Value</span>
          <span class="rec-efficiency-value">${item.efficiency.toFixed(2)} <span style="font-size:0.8rem; color:var(--text-dim);">coins/pt</span></span>
        </div>
      </div>
    </div>
  `;
}

// Render item list table
function renderTable(items, meter, prog, bestPick) {
  const container = document.getElementById("table-container");
  if (!container) return;

  // Sorting header highlights
  const sortEffClass = prog.activeSort === "efficiency" ? "active" : "";
  const sortNetClass = prog.activeSort === "netValue" ? "active" : "";

  container.innerHTML = `
    <div class="panel-card table-panel">
      <div class="table-controls">
        <div class="panel-title" style="margin-bottom:0;">Item Selection Optimization Table</div>
        <div class="sort-options">
          <span class="sort-label">Sort by:</span>
          <button class="sort-btn ${sortEffClass}" id="sort-efficiency-btn">Efficiency</button>
          <button class="sort-btn ${sortNetClass}" id="sort-net-btn">Net Value</button>
        </div>
      </div>
      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Item Drop</th>
              <th>Drop Chance</th>
              <th>Required Points</th>
              <th>Market Value (Live)</th>
              ${state.activeCategory === "catacombs" ? `<th>Chest Cost</th>` : ``}
              <th>Net Value</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Efficiency</th>
            </tr>
          </thead>
          <tbody id="table-body">
            ${items.map(item => {
              const isBest = bestPick && item.id === bestPick.id;
              const rowClass = isBest ? "best-pick" : "";
              const statusText = item.isGuaranteed 
                ? `<span class="status-badge guaranteed">Guaranteed</span>` 
                : `<span class="status-badge remaining">${formatNumber(item.pointsRemaining)} left</span>`;

              return `
                <tr class="${rowClass}" data-item-id="${item.id}">
                  <td>
                    <div class="col-item">
                      ${isBest ? `<span class="status-badge recommend" style="padding:2px 6px; font-size:0.65rem;">Best</span>` : ""}
                      <span>${item.name}</span>
                    </div>
                  </td>
                  <td>
                    <span style="color:var(--text-dim)">${(item.chance * 100).toFixed(4)}%</span>
                  </td>
                  <td>
                    <span style="font-family:var(--font-heading); font-weight:600;">${formatNumber(item.requiredScore)}</span>
                  </td>
                  <td>
                    <div class="col-price" style="display:flex; align-items:center; gap:6px;">
                      <span style="font-weight:600; color:#fff">${formatCoins(item.price)}</span>
                      ${state.prices[item.id] ? 
                        (state.prices[item.id].isAh 
                          ? `<span style="font-size:0.65rem; color:var(--color-primary); border:1px solid rgba(139,92,246,0.3); background:rgba(139,92,246,0.08); padding:2px 4px; border-radius:4px;">AH</span>`
                          : `<span style="font-size:0.65rem; color:var(--color-warning); border:1px solid rgba(245,158,11,0.3); background:rgba(245,158,11,0.08); padding:2px 4px; border-radius:4px;">BZ</span>`)
                        : `<span style="font-size:0.65rem; color:var(--color-danger); border:1px solid rgba(239,68,68,0.3); background:rgba(239,68,68,0.08); padding:2px 4px; border-radius:4px;">No Data</span>`
                      }
                    </div>
                  </td>
                  ${state.activeCategory === "catacombs" ? `
                  <td>
                    <span style="color:var(--color-danger); font-weight:600;">${item.chestCost > 0 ? "-" + formatCoins(item.chestCost) : "0"}</span>
                  </td>` : ``}
                  <td>
                    <span style="font-weight:600; color:#fff">${formatCoins(item.netValue)}</span>
                  </td>
                  <td>
                    <!-- Progress Bar column -->
                    <div class="table-progress-container">
                      <div class="table-progress-label">
                        <span>${item.progressPercent.toFixed(0)}%</span>
                      </div>
                      <div class="table-progress-bg">
                        <div class="table-progress-fill ${item.isGuaranteed ? "full" : ""}" style="width: ${item.progressPercent}%"></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    ${statusText}
                  </td>
                  <td>
                    <span class="efficiency-value">${item.efficiency.toFixed(2)} <span style="font-size:0.75rem; color:var(--text-dim);">c/pt</span></span>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Attach Table UI listeners
  setupTableListeners(prog);
}

// Update dropdown options in config panel dynamically
function updateRelativeSelectOptions() {
  const select = document.getElementById("select-relative-item");
  if (!select) return;
  const calculatedItems = calculateMeterData();
  
  Array.from(select.options).forEach(opt => {
    const item = calculatedItems.find(i => i.id === opt.value);
    if (item) {
      opt.textContent = `${item.name} (${formatNumber(item.requiredScore)} pts)`;
    }
  });
}

// Update DOM elements of a specific table row without recreating the inputs
function updateRowDOM(itemId) {
  const meter = getActiveMeter();
  const prog = state.userProgress[meter.id];
  const items = calculateMeterData();
  const item = items.find(i => i.id === itemId);
  if (!item) return;

  const row = document.querySelector(`tr[data-item-id="${itemId}"]`);
  if (!row) return;

  // 1. Update Net Value cell
  const netValueCell = row.querySelector("td:nth-child(7) span");
  if (netValueCell) netValueCell.textContent = formatCoins(item.netValue);

  // 2. Update Progress Bar & label
  const progressLabel = row.querySelector(".table-progress-label span");
  if (progressLabel) progressLabel.textContent = item.progressPercent.toFixed(0) + "%";
  const progressBar = row.querySelector(".table-progress-fill");
  if (progressBar) {
    progressBar.style.width = item.progressPercent + "%";
    if (item.isGuaranteed) {
      progressBar.classList.add("full");
    } else {
      progressBar.classList.remove("full");
    }
  }

  // 3. Update Status badge
  const statusCell = row.querySelector("td:nth-child(9)");
  if (statusCell) {
    statusCell.innerHTML = item.isGuaranteed 
      ? `<span class="status-badge guaranteed">Guaranteed</span>` 
      : `<span class="status-badge remaining">${formatNumber(item.pointsRemaining)} left</span>`;
  }

  // 4. Update Efficiency cell
  const efficiencyCell = row.querySelector(".efficiency-value");
  if (efficiencyCell) {
    efficiencyCell.innerHTML = `${item.efficiency.toFixed(2)} <span style="font-size:0.75rem; color:var(--text-dim);">c/pt</span>`;
  }
}

// Table events (sorting, recombobulators)
function setupTableListeners(prog) {
  // Sort Buttons
  document.getElementById("sort-efficiency-btn")?.addEventListener("click", () => {
    prog.activeSort = "efficiency";
    saveState();
    renderApp();
  });

  document.getElementById("sort-net-btn")?.addEventListener("click", () => {
    prog.activeSort = "netValue";
    saveState();
    renderApp();
  });
}

// Initial Booting
window.addEventListener("DOMContentLoaded", () => {
  loadState();
  
  // Set body category style initially
  document.body.className = "theme-" + state.activeCategory;
  
  document.querySelectorAll(".nav-item").forEach(n => {
    if (n.dataset.category === state.activeCategory) {
      n.classList.add("active");
    } else {
      n.classList.remove("active");
    }
  });
  
  setupEventListeners();
  renderApp();
  
  // Trigger API Refresh asynchronously
  refreshActivePrices();
});
