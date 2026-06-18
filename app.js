// app.js - PixelCoder Game Engine & Controller
import { CURRICULUM } from "./curriculum.js";

// --- LEVEL SYSTEM SPECIFICATIONS ---
const LEVEL_THRESHOLDS = [
  { level: 1, name: "🥚 Absolute Zero", xp: 0 },
  { level: 2, name: "🐣 Baby Coder", xp: 100 },
  { level: 3, name: "🌱 Code Sprout", xp: 250 },
  { level: 4, name: "🐛 Bug Hunter", xp: 450 },
  { level: 5, name: "🔍 Syntax Seeker", xp: 700 }, // ← Badge Unlock
  { level: 6, name: "⚡ Logic Spark", xp: 1000 },
  { level: 7, name: "🎯 Loop Master", xp: 1400 },
  { level: 8, name: "🧩 Function Finder", xp: 1900 },
  { level: 9, name: "🐍 Python Scout", xp: 2500 },
  { level: 10, name: "🌐 JS Explorer", xp: 3200 }, // ← New Theme Unlock
  { level: 11, name: "🎨 Style Wizard", xp: 4000 },
  { level: 12, name: "🔥 Code Warrior", xp: 5000 },
  { level: 13, name: "🛡️ Debug Knight", xp: 6200 },
  { level: 14, name: "🚀 Dev Rocket", xp: 7600 },
  { level: 15, name: "🧠 Algorithm Ace", xp: 9200 }, // ← Trophy Unlock
  { level: 16, name: "💎 Code Architect", xp: 11000 },
  { level: 17, name: "🥷 Shadow Ninja", xp: 13200 },
  { level: 18, name: "👾 Pixel Overlord", xp: 15700 },
  { level: 19, name: "👑 Code Emperor", xp: 18500 },
  { level: 20, name: "🌟 PixelCoder Legend", xp: 22000 } // ← LEGEND Status
];

const WORLDS_CONFIG = [
  { id: "python", name: "Python Land", desc: "Master backend logic, variables, loops, data structures, and algorithms in Python.", icon: "fa-brands fa-python", theme: "pink-theme" },
  { id: "javascript", name: "JavaScript Jungle", desc: "Bring pages to life. Learn dynamic DOM manipulation, events, asynchronous logic, and functions.", icon: "fa-brands fa-js", theme: "cyan-theme" },
  { id: "htmlcss", name: "HTML/CSS Kingdom", desc: "Design visually stunning layouts. Master responsive structures, flexbox, grid, and CSS animations.", icon: "fa-solid fa-palette", theme: "pink-theme" },
  { id: "java", name: "Java Dungeon", desc: "Unlock robust backend systems, standard classes, type safety, and Object-Oriented principles.", icon: "fa-brands fa-java", theme: "gold-theme" },
  { id: "cpp", name: "C++ Arena", desc: "Harness execution speed. Master low-level pointers, structures, recursion, and dynamic heap memory.", icon: "fa-solid fa-bolt", theme: "cyan-theme" },
  { id: "sql", name: "SQL Vault", desc: "Conquer storage vaults. Create tables, fetch datasets, group summaries, and chain table joins.", icon: "fa-solid fa-database", theme: "gold-theme" },
  { id: "typescript", name: "TypeScript Tower", desc: "Build bulletproof applications using static type checkers, custom interfaces, and generics.", icon: "fa-solid fa-shield-halved", theme: "cyan-theme" },
  { id: "php", name: "PHP Palace", desc: "Power the global web. Capture server forms, trace browser cookies/sessions, and connect MySQL PDO.", icon: "fa-solid fa-server", theme: "pink-theme" }
];

// --- BADGES SPECIFICATIONS ---
const BADGES_DB = [
  { id: "first_blood", name: "First Blood", icon: "🥇", desc: "Completed your first lesson!" },
  { id: "on_fire", name: "On Fire", icon: "🔥", desc: "Unlocked a daily streak of 3+ days!" },
  { id: "speed_coder", name: "Speed Coder", icon: "⚡", desc: "Passed a timed quiz in under 15 seconds!" },
  { id: "perfectionist", name: "Perfectionist", icon: "💯", desc: "Scored full marks on a test!" },
  { id: "python_master", name: "Python Master", icon: "🐍", desc: "Completed all Python Land topics!" },
  { id: "js_hero", name: "JS Hero", icon: "🌐", desc: "Completed all JavaScript Jungle topics!" },
  { id: "design_god", name: "Design God", icon: "🎨", desc: "Completed HTML/CSS Kingdom!" },
  { id: "java_warrior", name: "Java Warrior", icon: "☕", desc: "Completed Java Dungeon!" },
  { id: "cpp_beast", name: "C++ Beast", icon: "⚡", desc: "Completed C++ Arena!" },
  { id: "sql_wizard", name: "Data Wizard", icon: "🗄️", desc: "Completed SQL Vault!" },
  { id: "ts_master", name: "Type Master", icon: "🔷", desc: "Completed TypeScript Tower!" },
  { id: "php_king", name: "PHP King", icon: "🐘", desc: "Completed PHP Palace!" },
  { id: "legend", name: "PixelCoder Legend", icon: "👑", desc: "Mastered all worlds in PixelCoder!" }
];

// --- MOCK LEADERBOARD DATA ---
let mockLeaderboard = [
  { name: "👑 CodeSensei", xp: 25000 },
  { name: "⚡ CyberSakura", xp: 16200 },
  { name: "👾 ByteSize", xp: 8400 },
  { name: "🌸 SakuraDev", xp: 4500 },
  { name: "🥷 DevDiva", xp: 1800 },
  { name: "🐍 Pythonic", xp: 650 }
];

// --- INITIAL STATE ---
let gameState = {
  xp: 0,
  lives: 3,
  streak: 1,
  level: 1,
  title: "Absolute Zero",
  completedTopics: [], // list of completed topic ids, e.g., ["py_basics"]
  badges: [], // list of unlocked badge ids
  perfectTestsCount: 0,
  lastStreakDate: null,
  gems: 150, // Default gems balance
  streakFreezes: 0,
  xpBoostActive: false,
  proTitleUnlocked: false,
  progress: {
    python: 0,
    javascript: 0,
    htmlcss: 0,
    java: 0,
    cpp: 0,
    sql: 0,
    typescript: 0,
    php: 0
  }
};

// --- RUNTIME STATE VARIABLES ---
let activeWorldId = "python";
let xpBoostInterval = null;
let xpBoostSecondsRemaining = 0;
let activeTopicIndex = 0;
let activeTopic = null;
let currentQuestionIndex = 0;

// Onboarding & Profile Customization
let selectedAvatar = "🐱";
let username = "Coder";
let soundEnabled = true;
let soundVolume = 0.5;
let lastActiveTopicId = null;

// Test variables
let testTimerVal = 20;
let testTimerInterval = null;
let testStartTime = 0;
let perfectScoreTracking = true;
let speedBonusEligible = false;

// Challenge assembly state
let challengeAssembly = [];
let challengePool = [];

// --- CORE UTILITIES ---
function loadGameState() {
  const savedState = localStorage.getItem("pixelcoder_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      gameState = { ...gameState, ...parsed };
    } catch (e) {
      console.error("Error loading saved state, resetting...", e);
    }
  }

  // Load profile details
  const savedName = localStorage.getItem("pixelcoder_username");
  const savedAvatar = localStorage.getItem("pixelcoder_avatar");
  if (savedName) username = savedName;
  if (savedAvatar) selectedAvatar = savedAvatar;

  // Load audio preferences
  const savedSound = localStorage.getItem("pixelcoder_sound");
  const savedVolume = localStorage.getItem("pixelcoder_volume");
  if (savedSound !== null) soundEnabled = (savedSound === "true");
  if (savedVolume !== null) soundVolume = parseFloat(savedVolume);

  // Set audio elements in settings modal on load
  const soundToggle = document.getElementById("settings-sound-toggle");
  const volumeSlider = document.getElementById("settings-volume-slider");
  if (soundToggle) soundToggle.checked = soundEnabled;
  if (volumeSlider) volumeSlider.value = soundVolume * 100;

  // Load last active topic
  lastActiveTopicId = localStorage.getItem("pixelcoder_last_topic");
  const resumeBtn = document.getElementById("resume-journey-btn");
  if (resumeBtn) {
    resumeBtn.style.display = lastActiveTopicId ? "flex" : "none";
  }

  // Update header profile display
  const headerName = document.getElementById("header-username");
  const headerAvatar = document.getElementById("header-avatar");
  if (headerName) headerName.textContent = username;
  if (headerAvatar) headerAvatar.textContent = selectedAvatar;
  
  // Calculate daily streak
  checkDailyStreak();

  // Populate UI
  recalculateLevelsAndStreaks();
  updateDashboardUI();

  // Restore XP Boost Timer if active
  if (gameState.xpBoostActive && gameState.xpBoostEndTime) {
    const remainingMs = gameState.xpBoostEndTime - Date.now();
    if (remainingMs > 0) {
      startXpBoostTimer(remainingMs);
    } else {
      gameState.xpBoostActive = false;
      gameState.xpBoostEndTime = null;
      saveGameState();
      removeXpBoostBadge();
    }
  } else {
    gameState.xpBoostActive = false;
    gameState.xpBoostEndTime = null;
    saveGameState();
    removeXpBoostBadge();
  }

  // Check if we need to open onboarding modal
  if (!savedName) {
    const onboardingModal = document.getElementById("onboarding-modal");
    if (onboardingModal) onboardingModal.style.display = "flex";
  }
}

function saveGameState() {
  localStorage.setItem("pixelcoder_state", JSON.stringify(gameState));
}

function checkDailyStreak() {
  const today = new Date().toDateString();
  if (!gameState.lastStreakDate) {
    gameState.lastStreakDate = today;
    gameState.streak = 1;
  } else {
    const lastDate = new Date(gameState.lastStreakDate);
    const todayDate = new Date(today);
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      // Consecutive day
      gameState.streak += 1;
      gameState.lastStreakDate = today;
      if (gameState.streak >= 3) {
        unlockBadge("on_fire");
      }
    } else if (diffDays > 1) {
      // Streak broken
      gameState.streak = 1;
      gameState.lastStreakDate = today;
    }
  }
  saveGameState();
}

function recalculateLevelsAndStreaks() {
  const currentLvlInfo = calculateLevel(gameState.xp);
  gameState.level = currentLvlInfo.level;
  gameState.title = currentLvlInfo.name;
}

function calculateLevel(xp) {
  let activeLevel = LEVEL_THRESHOLDS[0];
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i].xp) {
      activeLevel = LEVEL_THRESHOLDS[i];
    } else {
      break;
    }
  }
  return activeLevel;
}

let currentDisplayedXP = 0;

function showFloatingXPBubble(amount) {
  const xpBadge = document.querySelector(".xp-badge");
  if (!xpBadge) return;
  const rect = xpBadge.getBoundingClientRect();
  
  const bubble = document.createElement("div");
  bubble.className = "xp-float-bubble";
  bubble.textContent = `+${amount} XP`;
  
  // Position above XP badge
  bubble.style.left = `${rect.left + rect.width / 2}px`;
  bubble.style.top = `${rect.top}px`;
  
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 1000);
}

function addXP(amount) {
  if (gameState.xpBoostActive) {
    amount = amount * 2;
  }
  gameState.xp += amount;
  
  // Spawn floating XP indicator bubble
  showFloatingXPBubble(amount);
  
  const oldLevel = gameState.level;
  recalculateLevelsAndStreaks();
  
  if (gameState.level > oldLevel) {
    // Level Up effect!
    triggerLevelUpEffect();
  }
  
  saveGameState();
  updateDashboardUI(true);
}

function triggerLevelUpEffect() {
  console.log(`%c✨ LEVEL UP! Level ${gameState.level} reached! ✨`, "color: #f72585; font-size: 16px; font-weight: bold;");
  
  // Confetti celebration
  triggerConfettiExplosion();
  playLevelUpSound();

  // Show Level Up Modal Overlay
  const lvlModal = document.getElementById("level-up-modal");
  const lvlTitle = document.getElementById("level-up-title");
  if (lvlModal && lvlTitle) {
    lvlTitle.textContent = `LVL ${String(gameState.level).padStart(2, '0')} | ${gameState.title.replace(/^[^\s]+\s+/, '')}`;
    lvlModal.style.display = "flex";
  }
  
  // Dashboard highlight
  const levelBadge = document.getElementById("level-lbl");
  if (levelBadge) {
    levelBadge.classList.add("pulse-animation");
    setTimeout(() => levelBadge.classList.remove("pulse-animation"), 1000);
  }
}

function updateDashboardUI(animateXP = false) {
  // Elements
  const xpValEl = document.getElementById("xp-val");
  const livesValEl = document.getElementById("lives-val");
  const streakValEl = document.getElementById("streak-val");
  const levelLblEl = document.getElementById("level-lbl");
  const gemsValEl = document.getElementById("gems-val");
  const shopGemsValEl = document.getElementById("shop-gems-val");
  const headerName = document.getElementById("header-username");

  // Recalculate completions per world
  recalculateWorldProgress();

  if (livesValEl) livesValEl.textContent = gameState.lives;
  if (streakValEl) streakValEl.textContent = gameState.streak;
  if (gemsValEl) gemsValEl.textContent = gameState.gems;
  if (shopGemsValEl) shopGemsValEl.textContent = gameState.gems;

  if (headerName) {
    if (gameState.proTitleUnlocked) {
      headerName.innerHTML = `${username} <span class="pro-tag-hud">PRO</span>`;
    } else {
      headerName.textContent = username;
    }
  }
  
  // Animate XP value roll-up
  if (xpValEl) {
    if (animateXP && currentDisplayedXP !== gameState.xp) {
      const startXP = currentDisplayedXP;
      const diff = gameState.xp - startXP;
      const duration = 600; // ms
      const startTime = performance.now();
      
      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        currentDisplayedXP = Math.floor(startXP + diff * progress);
        xpValEl.textContent = currentDisplayedXP;
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          currentDisplayedXP = gameState.xp;
          xpValEl.textContent = currentDisplayedXP;
        }
      }
      requestAnimationFrame(step);
    } else {
      currentDisplayedXP = gameState.xp;
      xpValEl.textContent = currentDisplayedXP;
    }
  }

  if (levelLblEl) {
    levelLblEl.textContent = `LVL ${String(gameState.level).padStart(2, '0')} | ${gameState.title.replace(/^[^\s]+\s+/, '')}`;
  }

  // Populate progress labels dynamically
  const worlds = ["python", "javascript", "htmlcss", "java", "cpp", "sql", "typescript", "php"];
  worlds.forEach(w => {
    const progressEl = document.getElementById(`${w}-progress`);
    if (progressEl) {
      progressEl.textContent = `${gameState.progress[w] || 0}% Completed`;
    }
  });

  // Update Drawer User XP
  const drawerUserXp = document.getElementById("drawer-user-xp");
  if (drawerUserXp) drawerUserXp.textContent = `${gameState.xp} XP`;

  // Update Shop buttons status
  updateShopUI();
}

// --- GEMS & SHOP SYSTEM ACTIONS ---

function addGems(amount) {
  gameState.gems += amount;
  saveGameState();
  updateDashboardUI();
}

function updateShopUI() {
  const buyHeartsBtn = document.getElementById("buy-hearts-btn");
  const buyFreezeBtn = document.getElementById("buy-freeze-btn");
  const buyBoostBtn = document.getElementById("buy-boost-btn");
  const buyProBtn = document.getElementById("buy-pro-btn");

  if (buyHeartsBtn) {
    if (gameState.lives >= 3) {
      buyHeartsBtn.disabled = true;
      buyHeartsBtn.textContent = "Full Hearts";
    } else if (gameState.gems < 150) {
      buyHeartsBtn.disabled = true;
      buyHeartsBtn.innerHTML = `Needs 150 <i class="fa-solid fa-gem"></i>`;
    } else {
      buyHeartsBtn.disabled = false;
      buyHeartsBtn.innerHTML = `Buy: 150 <i class="fa-solid fa-gem"></i>`;
    }
  }

  if (buyFreezeBtn) {
    if (gameState.gems < 100) {
      buyFreezeBtn.disabled = true;
      buyFreezeBtn.innerHTML = `Needs 100 <i class="fa-solid fa-gem"></i> (${gameState.streakFreezes || 0} owned)`;
    } else {
      buyFreezeBtn.disabled = false;
      buyFreezeBtn.innerHTML = `Buy: 100 <i class="fa-solid fa-gem"></i> (${gameState.streakFreezes || 0} owned)`;
    }
  }

  if (buyBoostBtn) {
    if (gameState.xpBoostActive) {
      buyBoostBtn.disabled = true;
      buyBoostBtn.textContent = "Active";
    } else if (gameState.gems < 200) {
      buyBoostBtn.disabled = true;
      buyBoostBtn.innerHTML = `Needs 200 <i class="fa-solid fa-gem"></i>`;
    } else {
      buyBoostBtn.disabled = false;
      buyBoostBtn.innerHTML = `Buy: 200 <i class="fa-solid fa-gem"></i>`;
    }
  }

  if (buyProBtn) {
    if (gameState.proTitleUnlocked) {
      buyProBtn.disabled = true;
      buyProBtn.textContent = "Unlocked";
    } else if (gameState.gems < 300) {
      buyProBtn.disabled = true;
      buyProBtn.innerHTML = `Needs 300 <i class="fa-solid fa-gem"></i>`;
    } else {
      buyProBtn.disabled = false;
      buyProBtn.innerHTML = `Buy: 300 <i class="fa-solid fa-gem"></i>`;
    }
  }
}

function startXpBoostTimer(durationMs) {
  clearInterval(xpBoostInterval);
  gameState.xpBoostActive = true;
  
  let endTime = gameState.xpBoostEndTime;
  if (durationMs) {
    endTime = Date.now() + durationMs;
    gameState.xpBoostEndTime = endTime;
    saveGameState();
  }
  
  if (!endTime || endTime <= Date.now()) {
    gameState.xpBoostActive = false;
    gameState.xpBoostEndTime = null;
    saveGameState();
    updateDashboardUI();
    removeXpBoostBadge();
    return;
  }

  updateXpBoostBadge(Math.ceil((endTime - Date.now()) / 1000));

  xpBoostInterval = setInterval(() => {
    const remaining = endTime - Date.now();
    if (remaining <= 0) {
      clearInterval(xpBoostInterval);
      gameState.xpBoostActive = false;
      gameState.xpBoostEndTime = null;
      saveGameState();
      updateDashboardUI();
      removeXpBoostBadge();
      alert("Double XP Boost has expired!");
    } else {
      updateXpBoostBadge(Math.ceil(remaining / 1000));
    }
  }, 1000);
}

function updateXpBoostBadge(seconds) {
  let badge = document.getElementById("xp-boost-badge");
  if (!badge) {
    badge = document.createElement("div");
    badge.className = "xp-boost-active-badge";
    badge.id = "xp-boost-badge";
    badge.title = "2x XP Boost Active";
    
    const xpBadge = document.querySelector(".xp-badge");
    if (xpBadge && xpBadge.parentNode) {
      xpBadge.parentNode.insertBefore(badge, xpBadge.nextSibling);
    }
  }
  
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  badge.innerHTML = `<i class="fa-solid fa-bolt"></i> 2x (${min}:${String(sec).padStart(2, '0')})`;
}

function removeXpBoostBadge() {
  const badge = document.getElementById("xp-boost-badge");
  if (badge) {
    badge.remove();
  }
}

function buyHeartRefill() {
  if (gameState.lives >= 3) {
    alert("❤️ Your hearts are already full!");
    playWrongSound();
    return;
  }
  if (gameState.gems < 150) {
    alert("❌ Not enough Gems!");
    playWrongSound();
    return;
  }
  gameState.gems -= 150;
  gameState.lives = 3;
  saveGameState();
  updateDashboardUI();
  playPurchaseSound();
  alert("❤️ Hearts refilled back to 3/3!");
}

function buyStreakFreeze() {
  if (gameState.gems < 100) {
    alert("❌ Not enough Gems!");
    playWrongSound();
    return;
  }
  gameState.gems -= 100;
  gameState.streakFreezes = (gameState.streakFreezes || 0) + 1;
  saveGameState();
  updateDashboardUI();
  playPurchaseSound();
  alert(`🧊 Streak Freeze purchased! You now have ${gameState.streakFreezes} freezes.`);
}

function buyXPBoost() {
  if (gameState.xpBoostActive) {
    alert("⚡ Double XP Boost is already active!");
    playWrongSound();
    return;
  }
  if (gameState.gems < 200) {
    alert("❌ Not enough Gems!");
    playWrongSound();
    return;
  }
  gameState.gems -= 200;
  playPurchaseSound();
  startXpBoostTimer(3 * 60 * 1000); // 3 minutes
  alert("⚡ 2x XP Boost activated for 3 minutes! Go earn some XP!");
}

function buyProTitle() {
  if (gameState.proTitleUnlocked) {
    alert("👑 Coder Pro Title is already unlocked!");
    playWrongSound();
    return;
  }
  if (gameState.gems < 300) {
    alert("❌ Not enough Gems!");
    playWrongSound();
    return;
  }
  gameState.gems -= 300;
  gameState.proTitleUnlocked = true;
  saveGameState();
  updateDashboardUI();
  playPurchaseSound();
  triggerConfettiExplosion();
  alert("👑 Congratulations! You are now a Coder Pro!");
}

function playPurchaseSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [329.63, 415.30, 493.88, 659.25]; // E4, G#4, B4, E5 (ascending E major arpeggio)
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);
      
      gain.gain.setValueAtTime(soundVolume * 0.1, now + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.06 + 0.3);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 0.3);
    });
  } catch (e) {
    console.error(e);
  }
}

function recalculateWorldProgress() {
  const worlds = ["python", "javascript", "htmlcss", "java", "cpp", "sql", "typescript", "php"];
  worlds.forEach(w => {
    const topics = CURRICULUM[w];
    if (topics) {
      const completedCount = topics.filter(t => gameState.completedTopics.includes(t.id)).length;
      gameState.progress[w] = Math.round((completedCount / topics.length) * 100);
    }
  });
}

// Check and unlock badges
function unlockBadge(badgeId) {
  if (!gameState.badges.includes(badgeId)) {
    gameState.badges.push(badgeId);
    saveGameState();
    
    // Set for results reveal
    const badgeRevealEl = document.getElementById("badge-reveal");
    const badgeNameEl = document.getElementById("badge-reveal-name");
    const badgeDescEl = document.getElementById("badge-reveal-desc");
    const badgeIconEl = document.getElementById("badge-reveal-icon");
    
    const badgeInfo = BADGES_DB.find(b => b.id === badgeId);
    if (badgeInfo && badgeNameEl && badgeDescEl && badgeIconEl && badgeRevealEl) {
      badgeNameEl.textContent = badgeInfo.name;
      badgeDescEl.textContent = badgeInfo.desc;
      badgeIconEl.textContent = badgeInfo.icon;
      badgeRevealEl.style.display = "flex";
      
      // Confetti burst for badge unlock!
      triggerConfettiExplosion();
      playBadgeSound();
    }
  }
}

// --- WEB AUDIO SYNTHESIZER ---
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playClickSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(150, now + 0.05);
    
    gain.gain.setValueAtTime(soundVolume * 0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  } catch (e) {
    console.error("Audio error", e);
  }
}

function playCorrectSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Play double arpeggio (C5 then E5)
    const notes = [523.25, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(soundVolume * 0.12, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.08 + 0.25);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch (e) {
    console.error(e);
  }
}

function playWrongSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(70, now + 0.35);
    
    gain.gain.setValueAtTime(soundVolume * 0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.35);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.35);
  } catch (e) {
    console.error(e);
  }
}

function playLevelUpSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      
      gain.gain.setValueAtTime(soundVolume * 0.15, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.1 + 0.45);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.45);
    });
  } catch (e) {
    console.error(e);
  }
}

function playBadgeSound() {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [587.33, 880.00, 1174.66]; // D5, A5, D6
    
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(soundVolume * 0.12, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.005, now + idx * 0.08 + 0.35);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.35);
    });
  } catch (e) {
    console.error(e);
  }
}

// --- CUSTOM REGEXP SYNTAX HIGHLIGHTER ---
function highlightCode(code, lang) {
  let escaped = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  if (lang === 'python') {
    escaped = escaped
      .replace(/(#.*)/g, '<span class="token-comment">$1</span>')
      .replace(/("(?:\\"|[^"])*"|'(?:\\'|[^'])*')/g, '<span class="token-string">$1</span>')
      .replace(/\b(print|len|range|def|if|elif|else|for|while|in|return|True|False|None)\b/g, '<span class="token-keyword">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="token-number">$1</span>');
  } else if (lang === 'javascript') {
    escaped = escaped
      .replace(/(\/\/.*)/g, '<span class="token-comment">$1</span>')
      .replace(/("(?:\\"|[^"])*"|'(?:\\'|[^'])*'|`(?:\\`|[^`])*`)/g, '<span class="token-string">$1</span>')
      .replace(/\b(let|const|var|function|async|await|return|if|else|true|false)\b/g, '<span class="token-keyword">$1</span>')
      .replace(/\b(console|document|window)\b/g, '<span class="token-builtin">$1</span>')
      .replace(/\b(log|querySelector|addEventListener|forEach|map|filter|fetch)\b/g, '<span class="token-function">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="token-number">$1</span>');
  } else if (lang === 'htmlcss') {
    escaped = escaped
      .replace(/(&lt;!--.*?--&gt;)/g, '<span class="token-comment">$1</span>')
      .replace(/(&lt;\/?[a-zA-Z0-9]+)(\s|&gt;)/g, '<span class="token-keyword">$1</span>$2')
      .replace(/(class|id|href|src|type|display|justify-content|align-items|grid-template-columns|gap|transition|animation|padding|margin|border|box-sizing)=?/g, '<span class="token-function">$1</span>')
      .replace(/(".*?")/g, '<span class="token-string">$1</span>');
  }
  return escaped;
}

// Wrap code views with relative container and Copy Button
function attachCopyButtons() {
  document.querySelectorAll("pre").forEach(pre => {
    // Check if copy button is already attached
    if (pre.parentNode.classList.contains("pre-wrapper")) return;
    
    const wrapper = document.createElement("div");
    wrapper.className = "pre-wrapper";
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-code-btn";
    copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
    
    copyBtn.addEventListener("click", () => {
      // Find code text
      const codeText = pre.querySelector("code").innerText || pre.querySelector("code").textContent;
      navigator.clipboard.writeText(codeText).then(() => {
        copyBtn.innerHTML = `<i class="fa-solid fa-check" style="color: var(--ice-cyan);"></i> Copied!`;
        playClickSound();
        setTimeout(() => {
          copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
        }, 2000);
      });
    });
    
    wrapper.appendChild(copyBtn);
  });
}

// Flash Screen Borders on Correct/Wrong
function flashScreenBorder(type) {
  const flashClass = type === 'correct' ? 'screen-flash-correct' : 'screen-flash-wrong';
  document.body.classList.add(flashClass);
  setTimeout(() => {
    document.body.classList.remove(flashClass);
  }, 500);
}

// --- SCREEN SYSTEM CONTROLLER ---
let learnTypingInterval = null;

function showScreen(screenId) {
  const screens = ["home-screen", "roadmap-screen", "learn-screen", "practice-screen", "test-screen", "challenge-screen", "result-screen"];
  
  if (screenId !== "learn-screen") {
    clearInterval(learnTypingInterval);
  }

  screens.forEach(s => {
    const el = document.getElementById(s);
    if (el) {
      el.style.display = (s === screenId) ? "flex" : "none";
    }
  });

  // Header lives control
  const livesHud = document.getElementById("lives-hud");
  if (livesHud) {
    // Show lives indicator only during active gameplay (practice, test, challenge)
    const liveScreens = ["practice-screen", "test-screen", "challenge-screen"];
    livesHud.style.display = liveScreens.includes(screenId) ? "flex" : "flex";
  }

  // Draw lines if showing roadmap
  if (screenId === "roadmap-screen") {
    setTimeout(drawRoadmapLines, 100);
  }
}

// --- ROADMAP GENERATION & DRAWING ---
function enterWorld(worldId) {
  activeWorldId = worldId;
  
  const titleEl = document.getElementById("roadmap-title");
  if (titleEl) {
    const config = WORLDS_CONFIG.find(w => w.id === worldId);
    titleEl.textContent = config ? `${config.name} Roadmap` : `${worldId} Roadmap`;
  }
  
  renderRoadmap();
  showScreen("roadmap-screen");
}

function renderRoadmap() {
  const container = document.getElementById("roadmap-nodes-container");
  if (!container) return;
  
  container.innerHTML = "";
  const topics = CURRICULUM[activeWorldId];
  
  let firstLockedEncountered = false;
  
  topics.forEach((topic, idx) => {
    const nodeWrapper = document.createElement("div");
    nodeWrapper.className = "roadmap-node-container";
    
    // Stagger layout positions: left, center, right, center, etc.
    const layouts = ["left", "center", "right", "center"];
    nodeWrapper.classList.add(layouts[idx % layouts.length]);

    // Check completion status
    const isCompleted = gameState.completedTopics.includes(topic.id);
    let isActive = false;
    let isLocked = false;
    
    if (isCompleted) {
      nodeWrapper.classList.add("completed");
    } else if (!firstLockedEncountered) {
      // First incomplete topic is the active target
      isActive = true;
      nodeWrapper.classList.add("active");
      firstLockedEncountered = true;
    } else {
      isLocked = true;
      nodeWrapper.classList.add("locked");
    }

    const node = document.createElement("div");
    node.className = "roadmap-node";
    if (isLocked) node.classList.add("locked-node");

    // Add node difficulty tier class
    let tierClass = "node-tier-beginner";
    if (idx >= 7 && idx < 14) tierClass = "node-tier-intermediate";
    else if (idx >= 14 && idx < 19) tierClass = "node-tier-advanced";
    else if (idx === 19) tierClass = "node-tier-boss";
    node.classList.add(tierClass);
    
    // Assign icon inside node
    let iconHTML = `<span class="roadmap-node-icon">${idx + 1}</span>`;
    if (isCompleted) {
      iconHTML = `<i class="fa-solid fa-check roadmap-node-icon"></i>`;
    } else if (isLocked) {
      iconHTML = `<i class="fa-solid fa-lock roadmap-node-icon"></i>`;
    } else if (idx === 19) {
      iconHTML = `<span class="roadmap-node-icon">💀</span>`;
    }
    node.innerHTML = iconHTML;

    // Label
    const label = document.createElement("div");
    label.className = "roadmap-node-label";
    label.textContent = topic.title;

    // Node click handlers
    node.addEventListener("click", () => {
      if (isLocked) {
        // Play lock wiggle effect
        node.classList.add("locked-wiggle");
        setTimeout(() => node.classList.remove("locked-wiggle"), 400);
        return;
      }
      
      // Start flow for this topic!
      activeTopicIndex = idx;
      activeTopic = topic;
      startLearn();
    });

    nodeWrapper.appendChild(node);
    nodeWrapper.appendChild(label);
    container.appendChild(nodeWrapper);
  });
}

// Drawing Bezier paths connecting roadmap nodes
function drawRoadmapLines() {
  const canvasLines = document.getElementById("roadmap-canvas-lines");
  if (!canvasLines) return;
  
  const ctxLines = canvasLines.getContext("2d");
  const container = document.getElementById("roadmap-nodes-container");
  
  // Set dimensions to match container
  canvasLines.width = container.clientWidth;
  canvasLines.height = container.clientHeight;
  
  ctxLines.clearRect(0, 0, canvasLines.width, canvasLines.height);

  const nodes = container.querySelectorAll(".roadmap-node");
  if (nodes.length < 2) return;

  ctxLines.lineWidth = 4;
  
  for (let i = 0; i < nodes.length - 1; i++) {
    const n1 = nodes[i];
    const n2 = nodes[i+1];
    
    const r1 = n1.getBoundingClientRect();
    const r2 = n2.getBoundingClientRect();
    const cRect = container.getBoundingClientRect();
    
    // Coordinates relative to roadmap container
    const x1 = r1.left + r1.width/2 - cRect.left;
    const y1 = r1.top + r1.height/2 - cRect.top;
    
    const x2 = r2.left + r2.width/2 - cRect.left;
    const y2 = r2.top + r2.height/2 - cRect.top;
    
    // Draw Bezier curves connecting nodes
    ctxLines.beginPath();
    ctxLines.moveTo(x1, y1);
    
    // Control points to make a smooth S-curve
    const cpY1 = y1 + (y2 - y1) / 2;
    const cpX1 = x1;
    const cpY2 = y1 + (y2 - y1) / 2;
    const cpX2 = x2;
    
    ctxLines.bezierCurveTo(cpX1, cpY1, cpX2, cpY2, x2, y2);
    
    // Coloring path based on completion
    const isNextCompleted = gameState.completedTopics.includes(CURRICULUM[activeWorldId][i+1]?.id);
    if (isNextCompleted) {
      ctxLines.strokeStyle = "#00f5d4"; // Cyan glowing path
      ctxLines.shadowBlur = 8;
      ctxLines.shadowColor = "#00f5d4";
    } else {
      ctxLines.strokeStyle = "rgba(247, 37, 133, 0.25)"; // Pink muted path
      ctxLines.shadowBlur = 0;
    }
    
    ctxLines.stroke();
  }
}

// Resize line canvas on window resize
window.addEventListener("resize", () => {
  const roadmapScreen = document.getElementById("roadmap-screen");
  if (roadmapScreen && roadmapScreen.style.display !== "none") {
    drawRoadmapLines();
  }
});

// --- GAMEPLAY FLOWS ---

function typeCodeEffect(element, text) {
  clearInterval(learnTypingInterval);
  element.textContent = "";
  let i = 0;
  
  // Skip/Click to finish instantly
  element.style.cursor = "pointer";
  element.title = "Click to skip typing effect";
  element.onclick = () => {
    clearInterval(learnTypingInterval);
    element.innerHTML = highlightCode(text, activeWorldId);
    attachCopyButtons();
    element.onclick = null;
  };

  learnTypingInterval = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(learnTypingInterval);
      element.innerHTML = highlightCode(text, activeWorldId);
      attachCopyButtons();
      element.onclick = null;
    }
  }, 8);
}

// --- 1. LEARN STEP ---
function startLearn() {
  const lesson = activeTopic.lesson;
  
  // Save progress tracking to resume later
  localStorage.setItem("pixelcoder_last_topic", activeTopic.id);
  
  const resumeBtn = document.getElementById("resume-journey-btn");
  if (resumeBtn) resumeBtn.style.display = "flex";

  const titleEl = document.getElementById("learn-topic-title");
  const textEl = document.getElementById("learn-text");
  const codeEl = document.getElementById("learn-code");
  const hintTextEl = document.getElementById("learn-hint-text");
  
  if (titleEl) titleEl.textContent = `${activeTopic.title}: Concept`;
  if (textEl) textEl.innerHTML = lesson.text;
  if (codeEl) {
    typeCodeEffect(codeEl, lesson.code);
  }
  if (hintTextEl) hintTextEl.textContent = lesson.hint;

  // Reset hint dropdowns
  const hintToggleBtn = document.getElementById("learn-hint-toggle");
  const hintContent = document.getElementById("learn-hint-content");
  if (hintToggleBtn && hintContent) {
    hintToggleBtn.classList.remove("open");
    hintContent.style.display = "none";
  }

  showScreen("learn-screen");
}

// --- 2. PRACTICE STEP ---
function startPractice() {
  const practice = activeTopic.practice;
  
  const descEl = document.getElementById("practice-desc");
  const codeAreaEl = document.getElementById("practice-code-area");
  const hintTextEl = document.getElementById("practice-hint-text");
  const feedbackEl = document.getElementById("practice-feedback");
  const submitBtn = document.getElementById("practice-submit-btn");

  if (descEl) descEl.innerHTML = practice.desc;
  if (hintTextEl) hintTextEl.textContent = practice.hint;
  if (feedbackEl) feedbackEl.style.display = "none";
  if (submitBtn) {
    submitBtn.textContent = "Check Answer";
    submitBtn.className = "primary-btn";
  }

  // Inject input field in place of placeholders (e.g. _____)
  if (codeAreaEl) {
    const rawTemplate = practice.code;
    const parts = rawTemplate.split(practice.placeholder);
    
    codeAreaEl.innerHTML = "";
    
    // Append part 1
    const span1 = document.createElement("span");
    span1.innerHTML = highlightCode(parts[0], activeWorldId);
    codeAreaEl.appendChild(span1);
    
    // Create input element
    const inputEl = document.createElement("input");
    inputEl.type = "text";
    inputEl.id = "practice-answer-input";
    inputEl.autocomplete = "off";
    inputEl.placeholder = "type code...";
    inputEl.style.width = `${practice.correct[0].length * 12 + 40}px`;
    codeAreaEl.appendChild(inputEl);
    
    // Append part 2
    if (parts[1]) {
      const span2 = document.createElement("span");
      span2.innerHTML = highlightCode(parts[1], activeWorldId);
      codeAreaEl.appendChild(span2);
    }
    
    // Focus input
    setTimeout(() => inputEl.focus(), 100);
  }

  // Reset tip accordion
  const hintToggleBtn = document.getElementById("practice-hint-toggle");
  const hintContent = document.getElementById("practice-hint-content");
  if (hintToggleBtn && hintContent) {
    hintToggleBtn.classList.remove("open");
    hintContent.style.display = "none";
  }

  showScreen("practice-screen");
}

function checkPracticeAnswer() {
  const inputEl = document.getElementById("practice-answer-input");
  const feedbackEl = document.getElementById("practice-feedback");
  const feedbackMsg = feedbackEl?.querySelector(".feedback-msg");
  const feedbackIcon = feedbackEl?.querySelector(".feedback-icon");
  const submitBtn = document.getElementById("practice-submit-btn");
  
  if (!inputEl) return;
  
  const userAns = inputEl.value.trim();
  const correctAnswers = activeTopic.practice.correct;
  
  // If user completed, proceed to test
  if (submitBtn && submitBtn.textContent.includes("Next")) {
    startTest();
    return;
  }

  const isCorrect = correctAnswers.some(ans => userAns.toLowerCase() === ans.toLowerCase());
  
  if (feedbackEl && feedbackMsg && feedbackIcon) {
    feedbackEl.style.display = "block";
    feedbackEl.className = "feedback-panel " + (isCorrect ? "success" : "error");
    
    if (isCorrect) {
      feedbackMsg.textContent = "Correct! Reusable code practice complete. +20 XP awarded!";
      feedbackIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
      inputEl.classList.add("correct-input");
      inputEl.disabled = true;
      
      // Award XP
      addXP(20);
      playCorrectSound();
      flashScreenBorder('correct');
      
      if (submitBtn) {
        submitBtn.innerHTML = `Next: Take Test <i class="fa-solid fa-arrow-right"></i>`;
        submitBtn.className = "primary-btn pulse-glow-btn";
      }
    } else {
      feedbackMsg.textContent = "Incorrect! Review the hints and try again.";
      feedbackIcon.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
      playWrongSound();
      flashScreenBorder('wrong');
      
      // Wiggle shake animation on editor box
      const workspace = document.querySelector(".editor-workspace");
      if (workspace) {
        workspace.classList.add("shake-animation");
        setTimeout(() => workspace.classList.remove("shake-animation"), 500);
      }
    }
  }
}

// --- 3. TIMED MCQ TEST ---
function startTest() {
  gameState.lives = 3;
  updateDashboardUI();
  
  currentQuestionIndex = 0;
  perfectScoreTracking = true;
  testStartTime = Date.now();
  
  loadTestQuestion();
  showScreen("test-screen");
}

function loadTestQuestion() {
  const testData = activeTopic.test[currentQuestionIndex];
  
  const questNumEl = document.getElementById("test-quest-num");
  const questionEl = document.getElementById("test-question");
  const optionsContainer = document.getElementById("test-options-container");
  const feedbackEl = document.getElementById("test-feedback");
  
  if (questNumEl) questNumEl.textContent = `Quiz Question ${currentQuestionIndex + 1} of ${activeTopic.test.length}`;
  if (questionEl) questionEl.textContent = testData.q;
  if (feedbackEl) feedbackEl.style.display = "none";
  
  if (optionsContainer) {
    optionsContainer.innerHTML = "";
    testData.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleMCQSelection(idx, btn));
      optionsContainer.appendChild(btn);
    });
  }

  // Start countdown timer for this question
  resetTestTimer();
}

function resetTestTimer() {
  clearInterval(testTimerInterval);
  testTimerVal = 20;
  
  const timerFill = document.getElementById("test-timer-fill");
  if (timerFill) {
    timerFill.style.width = "100%";
    timerFill.classList.remove("warning");
    timerFill.classList.remove("warning-low-pulse");
  }

  testTimerInterval = setInterval(() => {
    testTimerVal -= 0.1;
    const percentage = Math.max(0, (testTimerVal / 20) * 100);
    
    if (timerFill) {
      timerFill.style.width = `${percentage}%`;
      if (testTimerVal <= 6) {
        timerFill.classList.add("warning");
        timerFill.classList.add("warning-low-pulse");
      }
    }
    
    if (testTimerVal <= 0) {
      clearInterval(testTimerInterval);
      handleTimeOut();
    }
  }, 100);
}

function handleTimeOut() {
  // Time's up! Deduct 1 life
  gameState.lives -= 1;
  perfectScoreTracking = false;
  updateDashboardUI();
  
  playWrongSound();
  flashScreenBorder('wrong');

  // Highlight life bar shake
  const livesHud = document.getElementById("lives-hud");
  if (livesHud) {
    livesHud.classList.add("shake");
    setTimeout(() => livesHud.classList.remove("shake"), 500);
  }

  if (gameState.lives <= 0) {
    handleTestFailure("Time ran out and you have no lives left!");
  } else {
    // Alert and load next question
    alert("Time's Up! You lost 1 life.");
    advanceMCQ();
  }
}

function handleMCQSelection(selectedIdx, btnElement) {
  // Disable options so they can't double-click
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(btn => btn.disabled = true);
  
  clearInterval(testTimerInterval);
  
  const testData = activeTopic.test[currentQuestionIndex];
  const isCorrect = (selectedIdx === testData.answer);
  
  if (isCorrect) {
    btnElement.classList.add("selected-correct");
    playCorrectSound();
    flashScreenBorder('correct');
    // Speed bonus validation: answered in under 6 seconds!
    if (20 - testTimerVal <= 6.0) {
      speedBonusEligible = true;
    }
  } else {
    btnElement.classList.add("selected-incorrect");
    playWrongSound();
    flashScreenBorder('wrong');
    gameState.lives -= 1;
    perfectScoreTracking = false;
    updateDashboardUI();
    
    // Highlight correct answer for education
    const correctBtn = document.querySelectorAll(".option-btn")[testData.answer];
    if (correctBtn) correctBtn.classList.add("selected-correct");
    
    // Shaking Lives UI
    const livesHud = document.getElementById("lives-hud");
    if (livesHud) {
      livesHud.classList.add("shake");
      setTimeout(() => livesHud.classList.remove("shake"), 500);
    }
  }

  setTimeout(() => {
    if (gameState.lives <= 0) {
      handleTestFailure("You ran out of lives!");
    } else {
      advanceMCQ();
    }
  }, 1200);
}

function advanceMCQ() {
  currentQuestionIndex += 1;
  if (currentQuestionIndex < activeTopic.test.length) {
    loadTestQuestion();
  } else {
    // Passed the test! Award 50 XP
    addXP(50);
    startChallenge();
  }
}

function handleTestFailure(reason) {
  clearInterval(testTimerInterval);
  
  // Show Hearts Rescue Modal
  const rescueModal = document.getElementById("rescue-modal");
  if (rescueModal) {
    rescueModal.style.display = "flex";
    rescueModal.dataset.failureReason = reason;
  } else {
    alert(`❌ Test Failed: ${reason}\nRestarting the test!`);
    startTest();
  }
}

// --- 4. DRAG & DROP CHALLENGE ---
function startChallenge() {
  const challenge = activeTopic.challenge;
  
  const descEl = document.getElementById("challenge-desc");
  const assemblyZone = document.getElementById("challenge-assembly");
  const poolZone = document.getElementById("challenge-pool");
  const feedbackEl = document.getElementById("challenge-feedback");
  const submitBtn = document.getElementById("challenge-submit-btn");

  if (descEl) descEl.textContent = challenge.desc;
  if (feedbackEl) feedbackEl.style.display = "none";
  if (submitBtn) {
    submitBtn.textContent = "Check Script";
    submitBtn.className = "primary-btn";
  }

  // Clear slots
  challengeAssembly = [];
  
  // Clone and shuffle pool blocks
  challengePool = [...challenge.correctOrder];
  shuffleArray(challengePool);
  
  renderChallengeBlocks();
  showScreen("challenge-screen");
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function renderChallengeBlocks() {
  const assemblyZone = document.getElementById("challenge-assembly");
  const poolZone = document.getElementById("challenge-pool");
  const placeholder = document.getElementById("assembly-placeholder");
  
  if (!assemblyZone || !poolZone) return;

  // Clear
  assemblyZone.innerHTML = "";
  poolZone.innerHTML = "";
  
  // Render Assembly zone
  if (challengeAssembly.length === 0) {
    if (placeholder) {
      placeholder.style.display = "block";
      assemblyZone.appendChild(placeholder);
    }
  } else {
    if (placeholder) placeholder.style.display = "none";
    
    challengeAssembly.forEach((blockText, idx) => {
      const block = document.createElement("div");
      block.className = "code-block";
      block.textContent = blockText;
      block.addEventListener("click", () => {
        // Move back to pool
        challengeAssembly.splice(idx, 1);
        challengePool.push(blockText);
        renderChallengeBlocks();
      });
      assemblyZone.appendChild(block);
    });
  }

  // Render Pool zone
  challengePool.forEach((blockText, idx) => {
    const block = document.createElement("div");
    block.className = "code-block cyan-border";
    block.textContent = blockText;
    block.addEventListener("click", () => {
      // Move to assembly
      challengePool.splice(idx, 1);
      challengeAssembly.push(blockText);
      renderChallengeBlocks();
    });
    poolZone.appendChild(block);
  });
}

function checkChallengeScript() {
  const challenge = activeTopic.challenge;
  const feedbackEl = document.getElementById("challenge-feedback");
  const feedbackMsg = feedbackEl?.querySelector(".feedback-msg");
  const feedbackIcon = feedbackEl?.querySelector(".feedback-icon");
  const submitBtn = document.getElementById("challenge-submit-btn");

  if (submitBtn && submitBtn.textContent.includes("Finish")) {
    finishTopicJourney();
    return;
  }

  // Must place all blocks
  if (challengeAssembly.length < challenge.correctOrder.length) {
    if (feedbackEl && feedbackMsg && feedbackIcon) {
      feedbackEl.style.display = "block";
      feedbackEl.className = "feedback-panel error";
      feedbackMsg.textContent = "Please place all code blocks before checking!";
      feedbackIcon.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
    }
    return;
  }

  // Check matching order
  let isCorrect = true;
  for (let i = 0; i < challenge.correctOrder.length; i++) {
    if (challengeAssembly[i] !== challenge.correctOrder[i]) {
      isCorrect = false;
      break;
    }
  }

  if (feedbackEl && feedbackMsg && feedbackIcon) {
    feedbackEl.style.display = "block";
    feedbackEl.className = "feedback-panel " + (isCorrect ? "success" : "error");
    
    if (isCorrect) {
      feedbackMsg.textContent = "Code runs perfectly! Challenged completed. +100 XP awarded!";
      feedbackIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`;
      document.getElementById("challenge-assembly").classList.add("correct-zone");
      
      // Award XP
      addXP(100);
      playCorrectSound();
      flashScreenBorder('correct');
      
      if (submitBtn) {
        submitBtn.innerHTML = `Finish Topic <i class="fa-solid fa-flag-checkered"></i>`;
        submitBtn.className = "primary-btn pulse-glow-btn";
      }
    } else {
      feedbackMsg.textContent = "Syntax error/Output mismatch! The order is incorrect. Try again.";
      feedbackIcon.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i>`;
      playWrongSound();
      flashScreenBorder('wrong');
      
      // Shake assembly
      const assembly = document.getElementById("challenge-assembly");
      if (assembly) {
        assembly.classList.add("shake-animation");
        setTimeout(() => assembly.classList.remove("shake-animation"), 500);
      }
    }
  }
}

// --- 5. RESULTS SUMMARY ---
function finishTopicJourney() {
  const resultTitleEl = document.getElementById("result-title");
  const speedRow = document.getElementById("reward-speed-row");
  const perfectRow = document.getElementById("reward-perfect-row");
  const badgeRevealEl = document.getElementById("badge-reveal");

  if (resultTitleEl) resultTitleEl.textContent = `${activeTopic.title} Mastered!`;
  
  // Hide details initially
  if (speedRow) speedRow.style.display = "none";
  if (perfectRow) perfectRow.style.display = "none";
  if (badgeRevealEl) badgeRevealEl.style.display = "none";

  // Mark topic as completed
  let isNewlyCompleted = false;
  if (!gameState.completedTopics.includes(activeTopic.id)) {
    gameState.completedTopics.push(activeTopic.id);
    isNewlyCompleted = true;
  }

  // Calculate bonuses and gems rewards
  let totalBonusXP = 0;
  let gemsReward = 0;

  if (isNewlyCompleted) {
    gemsReward += 15; // normal completion
  }

  // 1. Speed Bonus (+15 XP, +5 Gems)
  const testElapsed = (Date.now() - testStartTime) / 1000;
  if (speedBonusEligible || testElapsed <= 15.0) {
    totalBonusXP += 15;
    gemsReward += 5;
    if (speedRow) speedRow.style.display = "flex";
    unlockBadge("speed_coder");
  }

  // 2. Perfectionist Bonus (+50 XP, +10 Gems)
  if (perfectScoreTracking && gameState.lives === 3) {
    totalBonusXP += 50;
    gemsReward += 10;
    if (perfectRow) perfectRow.style.display = "flex";
    gameState.perfectTestsCount += 1;
    unlockBadge("perfectionist");
  }

  // Double XP check for rewards display in results screen
  const topicCompletionVal = document.querySelector(".rewards-breakdown .reward-row:first-child .reward-val");
  const speedCompletionVal = document.querySelector("#reward-speed-row .reward-val");
  const perfectCompletionVal = document.querySelector("#reward-perfect-row .reward-val");
  
  const multiplier = gameState.xpBoostActive ? 2 : 1;
  
  if (topicCompletionVal) {
    topicCompletionVal.textContent = `+${100 * multiplier} XP`;
  }
  if (speedCompletionVal) {
    speedCompletionVal.textContent = `+${15 * multiplier} XP`;
  }
  if (perfectCompletionVal) {
    perfectCompletionVal.textContent = `+${50 * multiplier} XP`;
  }

  if (totalBonusXP > 0) {
    addXP(totalBonusXP);
  }

  if (gemsReward > 0) {
    addGems(gemsReward);
  }

  // Badges evaluation
  unlockBadge("first_blood"); // first blood unlocks on first completed topic

  // World completion check
  const worldTopics = CURRICULUM[activeWorldId];
  const allWorldDone = worldTopics.every(t => gameState.completedTopics.includes(t.id));
  
  if (allWorldDone) {
    let badgeId = "";
    let completionXP = 0;
    let worldGems = 100;
    
    if (activeWorldId === "python") { badgeId = "python_master"; completionXP = 500; }
    else if (activeWorldId === "javascript") { badgeId = "js_hero"; completionXP = 500; }
    else if (activeWorldId === "htmlcss") { badgeId = "design_god"; completionXP = 500; }
    else if (activeWorldId === "java") { badgeId = "java_warrior"; completionXP = 700; }
    else if (activeWorldId === "cpp") { badgeId = "cpp_beast"; completionXP = 800; }
    else if (activeWorldId === "sql") { badgeId = "sql_wizard"; completionXP = 600; }
    else if (activeWorldId === "typescript") { badgeId = "ts_master"; completionXP = 650; }
    else if (activeWorldId === "php") { badgeId = "php_king"; completionXP = 600; }
    
    if (badgeId && !gameState.badges.includes(badgeId)) {
      unlockBadge(badgeId);
      addXP(completionXP);
      addGems(worldGems);
    }
  }

  // Global game completion check
  const allWorlds = ["python", "javascript", "htmlcss", "java", "cpp", "sql", "typescript", "php"];
  const gameMaster = allWorlds.every(w => CURRICULUM[w] && CURRICULUM[w].every(t => gameState.completedTopics.includes(t.id)));
  if (gameMaster && !gameState.badges.includes("legend")) {
    unlockBadge("legend");
    addXP(2000);
    addGems(500);
  }

  // Save progress
  saveGameState();
  
  // Trigger trophy celebration confetti
  triggerConfettiExplosion();

  showScreen("result-screen");
}

// --- DRAWER (LEADERBOARD & BADGES) ---
function toggleDrawer(open) {
  const body = document.body;
  if (open) {
    body.classList.add("drawer-open");
    renderLeaderboard();
    renderBadges();
  } else {
    body.classList.remove("drawer-open");
  }
}

function renderLeaderboard() {
  const tbody = document.getElementById("leaderboard-tbody");
  if (!tbody) return;

  tbody.innerHTML = "";

  // Insert player data dynamically inside copy
  let leaderboardCopy = [...mockLeaderboard];
  
  // Find or insert player
  const playerIndex = leaderboardCopy.findIndex(user => user.name.includes("You"));
  if (playerIndex !== -1) {
    leaderboardCopy[playerIndex].xp = gameState.xp;
  } else {
    leaderboardCopy.push({ name: `⭐ You (${username})`, xp: gameState.xp });
  }

  // Sort by XP
  leaderboardCopy.sort((a, b) => b.xp - a.xp);

  // Update user rank highlight display
  const myRank = leaderboardCopy.findIndex(user => user.name.includes("You")) + 1;
  const rankPosEl = document.querySelector(".user-rank-highlight .rank-pos");
  const rankUserEl = document.querySelector(".user-rank-highlight .rank-user");
  if (rankPosEl) rankPosEl.textContent = `#${myRank}`;
  if (rankUserEl) {
    if (gameState.proTitleUnlocked) {
      rankUserEl.innerHTML = `${username} (You) <span class="pro-tag-hud">PRO</span>`;
    } else {
      rankUserEl.textContent = `${username} (You)`;
    }
  }

  leaderboardCopy.forEach((user, idx) => {
    const tr = document.createElement("tr");
    if (idx === 0) tr.className = "top-rank-1";
    
    // Position column
    const tdRank = document.createElement("td");
    tdRank.textContent = (idx === 0) ? "🥇" : (idx === 1) ? "🥈" : (idx === 2) ? "🥉" : `#${idx + 1}`;
    tr.appendChild(tdRank);

    // Name column
    const tdName = document.createElement("td");
    if (user.name.includes("You")) {
      if (gameState.proTitleUnlocked) {
        tdName.innerHTML = `${username} (You) <span class="pro-tag-hud">PRO</span>`;
      } else {
        tdName.textContent = `${username} (You)`;
      }
    } else {
      tdName.textContent = user.name;
    }
    tr.appendChild(tdName);

    // XP column
    const tdXp = document.createElement("td");
    tdXp.textContent = `${user.xp} XP`;
    tr.appendChild(tdXp);

    tbody.appendChild(tr);
  });
}

function renderBadges() {
  const container = document.getElementById("badges-grid-container");
  if (!container) return;

  container.innerHTML = "";
  
  BADGES_DB.forEach(badge => {
    const unlocked = gameState.badges.includes(badge.id);
    
    const card = document.createElement("div");
    card.className = "badge-item-card";
    if (!unlocked) card.classList.add("locked");

    const icon = document.createElement("div");
    icon.className = "badge-item-icon";
    icon.textContent = unlocked ? badge.icon : "🔒";
    card.appendChild(icon);

    const name = document.createElement("div");
    name.className = "badge-item-name";
    name.textContent = badge.name;
    card.appendChild(name);

    const desc = document.createElement("div");
    desc.className = "badge-item-desc";
    desc.textContent = badge.desc;
    card.appendChild(desc);

    container.appendChild(card);
  });
}

// --- CONFETTI explosion animation ---
let confettiParticles = [];
const confettiColors = ["#f72585", "#00f5d4", "#4cc9f0", "#ffd60a", "#ff1744"];

class ConfettiParticle {
  constructor(canvasWidth, canvasHeight) {
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.x = canvasWidth / 2;
    this.y = canvasHeight / 2 - 50;
    this.size = Math.random() * 8 + 4;
    this.speedX = Math.random() * 16 - 8;
    this.speedY = Math.random() * -12 - 4;
    this.gravity = 0.35;
    this.opacity = 1.0;
    this.color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 10 - 5;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.beginPath();
    ctx.rect(-this.size/2, -this.size/2, this.size, this.size);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.speedY += this.gravity;
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotation += this.rotationSpeed;
    this.opacity -= 0.015;
  }
}

function triggerConfettiExplosion() {
  const canvas = document.getElementById("sakura-canvas");
  if (!canvas) return;
  
  // Inject particles into the canvas particle loop
  for (let i = 0; i < 75; i++) {
    confettiParticles.push(new ConfettiParticle(canvas.width, canvas.height));
  }
}

// Modify existing animatePetals from app.js to also animate confetti
// We hook into the global scope
const originalCanvas = document.getElementById("sakura-canvas");
const originalCtx = originalCanvas?.getContext("2d");

// Overwrite the canvas animate function to support both sakura and confetti
let sakuraPetalsList = [];
const maxSakura = 45;

class SakuraPetal {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * originalCanvas.width;
    this.y = Math.random() * originalCanvas.height - originalCanvas.height;
    this.size = Math.random() * 10 + 6;
    this.speedX = Math.random() * 1.5 - 0.5;
    this.speedY = Math.random() * 1.2 + 0.8;
    this.opacity = Math.random() * 0.6 + 0.3;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = Math.random() * 1.5 - 0.75;
    const pinkShades = ["#f72585", "#ff758c", "#ff8fa3", "#ffb3c1"];
    this.color = pinkShades[Math.floor(Math.random() * pinkShades.length)];
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-this.size / 2, -this.size / 2, -this.size, this.size / 3, 0, this.size);
    ctx.bezierCurveTo(this.size, this.size / 3, this.size / 2, -this.size / 2, 0, 0);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.restore();
  }

  update() {
    this.y += this.speedY;
    this.x += this.speedX;
    this.rotation += this.rotationSpeed;
    if (this.y > originalCanvas.height || this.x > originalCanvas.width || this.x < -this.size) {
      this.reset();
    }
  }
}

function initCanvasAnimation() {
  sakuraPetalsList = [];
  for (let i = 0; i < maxSakura; i++) {
    sakuraPetalsList.push(new SakuraPetal());
  }
  
  function resizeCanvas() {
    if (originalCanvas) {
      originalCanvas.width = window.innerWidth;
      originalCanvas.height = window.innerHeight;
    }
  }
  
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  
  function renderFrame() {
    if (!originalCanvas || !originalCtx) return;
    originalCtx.clearRect(0, 0, originalCanvas.width, originalCanvas.height);
    
    // Draw Sakura
    sakuraPetalsList.forEach(p => {
      p.update();
      p.draw(originalCtx);
    });

    // Draw Confetti
    confettiParticles.forEach((cp, idx) => {
      cp.update();
      cp.draw(originalCtx);
      if (cp.opacity <= 0) {
        confettiParticles.splice(idx, 1);
      }
    });
    
    requestAnimationFrame(renderFrame);
  }
  renderFrame();
}

// --- DYNAMIC WORLD SELECTION CARD GENERATOR ---
function renderWorldCards() {
  const container = document.getElementById("world-grid-container");
  if (!container) return;
  
  container.innerHTML = "";
  
  WORLDS_CONFIG.forEach(w => {
    const card = document.createElement("div");
    card.className = `world-card ${w.theme}`;
    card.id = `world-${w.id}`;
    card.setAttribute("data-world", w.id);
    
    card.innerHTML = `
      <div class="world-card-top">
        <div class="world-icon-wrapper">
          <i class="${w.icon}"></i>
        </div>
        <h3 class="world-name">${w.name}</h3>
        <p class="world-desc">${w.desc}</p>
      </div>
      <div class="world-meta">
        <div class="world-progress-info">
          <span class="progress-label">Progress</span>
          <span class="progress-val" id="${w.id}-progress">0% Completed</span>
        </div>
        <button class="enter-world-btn" aria-label="Enter ${w.name}">
          <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>
    `;
    
    card.addEventListener("click", () => {
      playClickSound();
      enterWorld(w.id);
    });
    
    container.appendChild(card);
  });
}

// --- INITIALIZE LISTENERS ---
document.addEventListener("DOMContentLoaded", () => {
  // Render dynamic world selection cards
  renderWorldCards();

  // Load local storage states
  loadGameState();
  
  // Start canvas animations
  initCanvasAnimation();

  // Logo back home trigger
  const logo = document.getElementById("header-logo");
  if (logo) {
    logo.addEventListener("click", () => showScreen("home-screen"));
  }

  // Back to worlds from roadmap
  const roadmapBack = document.getElementById("roadmap-back-btn");
  if (roadmapBack) {
    roadmapBack.addEventListener("click", () => showScreen("home-screen"));
  }

  // Back to roadmap from learn
  const learnBack = document.getElementById("learn-back-btn");
  if (learnBack) {
    learnBack.addEventListener("click", () => showScreen("roadmap-screen"));
  }

  // Exit from practice, test, challenge
  ["practice-back-btn", "test-back-btn", "challenge-back-btn"].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        if (confirm("Are you sure you want to exit? Your current topic progress will be lost!")) {
          clearInterval(testTimerInterval);
          showScreen("roadmap-screen");
        }
      });
    }
  });

  // Next steps triggers
  const learnNext = document.getElementById("learn-next-btn");
  if (learnNext) {
    learnNext.addEventListener("click", startPractice);
  }

  // Practice check
  const practiceSubmit = document.getElementById("practice-submit-btn");
  if (practiceSubmit) {
    practiceSubmit.addEventListener("click", checkPracticeAnswer);
  }

  // Challenge check
  const challengeSubmit = document.getElementById("challenge-submit-btn");
  if (challengeSubmit) {
    challengeSubmit.addEventListener("click", checkChallengeScript);
  }

  const challengeReset = document.getElementById("challenge-reset-btn");
  if (challengeReset) {
    challengeReset.addEventListener("click", startChallenge);
  }

  // Results screen continue
  const resultsContinue = document.getElementById("result-continue-btn");
  if (resultsContinue) {
    resultsContinue.addEventListener("click", () => {
      showScreen("roadmap-screen");
      renderRoadmap();
    });
  }

  // Drawer events (Open/Close)
  const drawerToggle = document.getElementById("drawer-toggle");
  if (drawerToggle) {
    drawerToggle.addEventListener("click", () => toggleDrawer(true));
  }

  const drawerClose = document.getElementById("drawer-close");
  if (drawerClose) {
    drawerClose.addEventListener("click", () => toggleDrawer(false));
  }

  // Drawer tabs toggling
  const tabLdrBtn = document.getElementById("tab-leaderboard-btn");
  const tabBdgBtn = document.getElementById("tab-badges-btn");
  const tabLdr = document.getElementById("tab-leaderboard");
  const tabBdg = document.getElementById("tab-badges");

  if (tabLdrBtn && tabBdgBtn && tabLdr && tabBdg) {
    tabLdrBtn.addEventListener("click", () => {
      tabLdrBtn.classList.add("active");
      tabBdgBtn.classList.remove("active");
      tabLdr.style.display = "block";
      tabBdg.style.display = "none";
    });

    tabBdgBtn.addEventListener("click", () => {
      tabBdgBtn.classList.add("active");
      tabLdrBtn.classList.remove("active");
      tabBdg.style.display = "grid";
      tabLdr.style.display = "none";
    });
  }

  // Hint accordions toggles
  const hintPairs = [
    { toggle: "learn-hint-toggle", content: "learn-hint-content" },
    { toggle: "practice-hint-toggle", content: "practice-hint-content" }
  ];

  hintPairs.forEach(p => {
    const toggleBtn = document.getElementById(p.toggle);
    const content = document.getElementById(p.content);
    if (toggleBtn && content) {
      toggleBtn.addEventListener("click", () => {
        const isOpen = toggleBtn.classList.toggle("open");
        content.style.display = isOpen ? "block" : "none";
      });
    }
  });

  // Settings / Reset Modals opening and closing
  const settingsModal = document.getElementById("settings-modal");
  const settingsToggle = document.getElementById("settings-toggle");
  const settingsClose = document.getElementById("settings-close");

  if (settingsToggle && settingsModal && settingsClose) {
    settingsToggle.addEventListener("click", () => {
      settingsModal.style.display = "flex";
    });

    settingsClose.addEventListener("click", () => {
      settingsModal.style.display = "none";
    });

    // Close when clicking outside content
    settingsModal.addEventListener("click", (e) => {
      if (e.target === settingsModal) {
        settingsModal.style.display = "none";
      }
    });
  }

  // Shop Modal opening and closing
  const shopModal = document.getElementById("shop-modal");
  const shopToggle = document.getElementById("shop-toggle");
  const shopClose = document.getElementById("shop-close");

  if (shopToggle && shopModal && shopClose) {
    shopToggle.addEventListener("click", () => {
      shopModal.style.display = "flex";
      updateShopUI();
    });

    shopClose.addEventListener("click", () => {
      shopModal.style.display = "none";
    });

    // Close when clicking outside content
    shopModal.addEventListener("click", (e) => {
      if (e.target === shopModal) {
        shopModal.style.display = "none";
      }
    });
  }

  // Shop item purchase listeners
  const buyHeartsBtn = document.getElementById("buy-hearts-btn");
  const buyFreezeBtn = document.getElementById("buy-freeze-btn");
  const buyBoostBtn = document.getElementById("buy-boost-btn");
  const buyProBtn = document.getElementById("buy-pro-btn");

  if (buyHeartsBtn) buyHeartsBtn.addEventListener("click", buyHeartRefill);
  if (buyFreezeBtn) buyFreezeBtn.addEventListener("click", buyStreakFreeze);
  if (buyBoostBtn) buyBoostBtn.addEventListener("click", buyXPBoost);
  if (buyProBtn) buyProBtn.addEventListener("click", buyProTitle);

  // Hearts Rescue Modal actions
  const rescueGemsBtn = document.getElementById("rescue-gems-btn");
  const rescueRestartBtn = document.getElementById("rescue-restart-btn");
  const rescueModal = document.getElementById("rescue-modal");

  if (rescueGemsBtn && rescueModal) {
    rescueGemsBtn.addEventListener("click", () => {
      if (gameState.gems < 150) {
        alert("❌ Not enough Gems! You need 150 Gems to rescue this attempt.");
        playWrongSound();
        return;
      }
      
      // Deduct gems
      gameState.gems -= 150;
      gameState.lives = 3;
      saveGameState();
      updateDashboardUI();
      playCorrectSound();
      triggerConfettiExplosion();
      
      rescueModal.style.display = "none";
      
      // Resume quiz based on context
      const reason = rescueModal.dataset.failureReason || "";
      if (reason.includes("Time ran out")) {
        loadTestQuestion();
      } else {
        advanceMCQ();
      }
    });
  }

  if (rescueRestartBtn && rescueModal) {
    rescueRestartBtn.addEventListener("click", () => {
      rescueModal.style.display = "none";
      playClickSound();
      startTest();
    });
  }

  // Reset Progress
  const btnReset = document.getElementById("btn-reset-progress");
  if (btnReset) {
    btnReset.addEventListener("click", () => {
      if (confirm("⚠️ WARNING: This will erase all your levels, XP, and badges. Are you sure you want to restart?")) {
        localStorage.removeItem("pixelcoder_state");
        window.location.reload();
      }
    });
  }

  // Cheat XP
  const btnCheatXp = document.getElementById("btn-cheat-xp");
  if (btnCheatXp) {
    btnCheatXp.addEventListener("click", () => {
      addXP(500);
      alert("⚡ Cheat Active: Added 500 XP!");
    });
  }

  // Cheat Lives
  const btnCheatLives = document.getElementById("btn-cheat-lives");
  if (btnCheatLives) {
    btnCheatLives.addEventListener("click", () => {
      gameState.lives = 3;
      updateDashboardUI();
      alert("❤️ Cheat Active: Lives restored to 3/3!");
    });
  }

  // Cheat Unlock All
  const btnCheatUnlock = document.getElementById("btn-cheat-unlock");
  if (btnCheatUnlock) {
    btnCheatUnlock.addEventListener("click", () => {
      const allTopicIds = [];
      Object.keys(CURRICULUM).forEach(w => {
        CURRICULUM[w].forEach(t => allTopicIds.push(t.id));
      });
      gameState.completedTopics = allTopicIds;
      saveGameState();
      updateDashboardUI();
      
      const roadmapScreen = document.getElementById("roadmap-screen");
      if (roadmapScreen && roadmapScreen.style.display !== "none") {
        renderRoadmap();
      }
      alert("🔒 Cheat Active: All topics unlocked across all worlds!");
    });
  }

  // Cheat Streak
  const btnCheatStreak = document.getElementById("btn-cheat-streak");
  if (btnCheatStreak) {
    btnCheatStreak.addEventListener("click", () => {
      gameState.streak += 3;
      saveGameState();
      updateDashboardUI();
      if (gameState.streak >= 3) {
        unlockBadge("on_fire");
      }
      alert("🔥 Cheat Active: Added 3 days to your Streak!");
    });
  }

  // Onboarding Avatar Grid Selection
  const onboardingAvatars = document.querySelectorAll(".avatar-option");
  onboardingAvatars.forEach(opt => {
    opt.addEventListener("click", () => {
      onboardingAvatars.forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      selectedAvatar = opt.getAttribute("data-avatar");
      playClickSound();
    });
  });

  // Onboarding Save Progress
  const onboardingSave = document.getElementById("onboarding-save-btn");
  if (onboardingSave) {
    onboardingSave.addEventListener("click", () => {
      const nameInput = document.getElementById("onboarding-name-input");
      const nameVal = nameInput ? nameInput.value.trim() : "";
      
      if (!nameVal) {
        alert("Please enter your name to start!");
        playWrongSound();
        return;
      }
      
      username = nameVal;
      localStorage.setItem("pixelcoder_username", username);
      localStorage.setItem("pixelcoder_avatar", selectedAvatar);
      
      // Update header
      const headerName = document.getElementById("header-username");
      const headerAvatar = document.getElementById("header-avatar");
      if (headerName) headerName.textContent = username;
      if (headerAvatar) headerAvatar.textContent = selectedAvatar;
      
      // Hide Modal
      const onboardingModal = document.getElementById("onboarding-modal");
      if (onboardingModal) onboardingModal.style.display = "none";
      
      // Play chime & confetti!
      triggerConfettiExplosion();
      playLevelUpSound();
    });
  }

  // Level Up close button
  const lvlUpClose = document.getElementById("level-up-close-btn");
  const lvlUpModal = document.getElementById("level-up-modal");
  if (lvlUpClose && lvlUpModal) {
    lvlUpClose.addEventListener("click", () => {
      lvlUpModal.style.display = "none";
      playClickSound();
    });
  }

  // Sound switch inside settings modal
  const soundToggle = document.getElementById("settings-sound-toggle");
  if (soundToggle) {
    soundToggle.addEventListener("change", (e) => {
      soundEnabled = e.target.checked;
      localStorage.setItem("pixelcoder_sound", soundEnabled);
      playClickSound();
    });
  }

  // Volume slider inside settings
  const volumeSlider = document.getElementById("settings-volume-slider");
  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      soundVolume = parseFloat(e.target.value) / 100;
      localStorage.setItem("pixelcoder_volume", soundVolume);
    });
    volumeSlider.addEventListener("change", () => {
      playClickSound();
    });
  }

  // Resume Journey Button
  const resumeBtn = document.getElementById("resume-journey-btn");
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      if (lastActiveTopicId) {
        // Find which world contains this topic
        let targetWorld = "python";
        let targetIdx = 0;
        
        Object.keys(CURRICULUM).forEach(w => {
          const idx = CURRICULUM[w].findIndex(t => t.id === lastActiveTopicId);
          if (idx !== -1) {
            targetWorld = w;
            targetIdx = idx;
          }
        });
        
        activeWorldId = targetWorld;
        activeTopicIndex = targetIdx;
        activeTopic = CURRICULUM[targetWorld][targetIdx];
        
        playClickSound();
        startLearn();
      }
    });
  }

  // Click Sounds for standard elements
  const clickSelectors = [
    ".drawer-toggle-btn", ".back-btn", ".tab-btn", ".world-card", ".reset-blocks-btn"
  ];
  clickSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => {
      el.addEventListener("click", () => {
        playClickSound();
      });
    });
  });

  // Attach copy buttons initially to any pre blocks
  attachCopyButtons();
});
