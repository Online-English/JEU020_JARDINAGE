// =========================================================================
// --- BASE DE DONNÉES BOTANIQUE (140 Mots du Jardinage sur 7 Niveaux) ---
// =========================================================================
const gardeningData = [
    // NIVEAU 1 : La Boîte à Outils & L'Équipement (20 mots)
    { en: "Shovel", fr: "Pelle", emoji: "🌱", level: 1 },
    { en: "Rake", fr: "Râteau", emoji: "🧹", level: 1 },
    { en: "Hoe", fr: "Binette / Houe", emoji: "⛏️", level: 1 },
    { en: "Trowel", fr: "Transplantoir", emoji: "🦠", level: 1 },
    { en: "Watering can", fr: "Arrosoir", emoji: "🫗", level: 1 },
    { en: "Hose", fr: "Tuyau d'arrosage", emoji: "🐍", level: 1 },
    { en: "Wheelbarrow", fr: "Brouette", emoji: "🛒", level: 1 },
    { en: "Pruner", fr: "Sécateur", emoji: "✂️", level: 1 },
    { en: "Gloves", fr: "Gants de jardinage", emoji: "🧤", level: 1 },
    { en: "Boots", fr: "Bottes de pluie", emoji: "🥾", level: 1 },
    { en: "Shears", fr: "Cisailles", emoji: "✂️", level: 1 },
    { en: "Fork", fr: "Fourche", emoji: "🔱", level: 1 },
    { en: "Bucket", fr: "Seau", emoji: "🪣", level: 1 },
    { en: "Sprinkler", fr: "Arroseur", emoji: "💦", level: 1 },
    { en: "Lawnmower", fr: "Tondeuse à gazon", emoji: "🚜", level: 1 },
    { en: "Sieve", fr: "Tamis", emoji: "🕸️", level: 1 },
    { en: "Twine", fr: "Ficelle", emoji: "🪢", level: 1 },
    { en: "Stake", fr: "Tuteur", emoji: "🪵", level: 1 },
    { en: "Apron", fr: "Tablier de jardin", emoji: "🎽", level: 1 },
    { en: "Billhook", fr: "Serpette", emoji: "🔪", level: 1 },

    // NIVEAU 2 : Botanique, Graines & Germination (20 mots)
    { en: "Seed", fr: "Graine", emoji: "🌰", level: 2 },
    { en: "Sprout", fr: "Germe", emoji: "🌱", level: 2 },
    { en: "Root", fr: "Racine", emoji: "🪵", level: 2 },
    { en: "Stem", fr: "Tige", emoji: "🌿", level: 2 },
    { en: "Leaf", fr: "Feuille", emoji: "🍃", level: 2 },
    { en: "Flower", fr: "Fleur", emoji: "🌸", level: 2 },
    { en: "Bud", fr: "Bourgeon", emoji: "🌹", level: 2 },
    { en: "Sapling", fr: "Jeune arbre", emoji: "🌳", level: 2 },
    { en: "Pod", fr: "Cosse", emoji: "🫛", level: 2 },
    { en: "Bulb", fr: "Bulbe", emoji: "🧅", level: 2 },
    { en: "Seedling", fr: "Semis", emoji: "🌱", level: 2 },
    { en: "Bloom", fr: "Fleuraison / Fleur d'arbre", emoji: "🌺", level: 2 },
    { en: "Bark", fr: "Écorce", emoji: "🪵", level: 2 },
    { en: "Branch", fr: "Branche", emoji: "🌿", level: 2 },
    { en: "Thorn", fr: "Épine", emoji: "🌵", level: 2 },
    { en: "Petal", fr: "Pétale", emoji: "💮", level: 2 },
    { en: "Seed pack", fr: "Sachet de graines", emoji: "✉️", level: 2 },
    { en: "Shoot", fr: "Jeune pousse", emoji: "🌱", level: 2 },
    { en: "Seedbed", fr: "Lit de semence", emoji: "🛏️", level: 2 },
    { en: "Cotyledon", fr: "Cotylédon", emoji: "🌱", level: 2 },

    // NIVEAU 3 : Sols, Terreaux & Fertilisants (20 mots)
    { en: "Soil", fr: "Sol / Terre", emoji: "🟫", level: 3 },
    { en: "Dirt", fr: "Terreau", emoji: "🪴", level: 3 },
    { en: "Compost", fr: "Compost", emoji: "♻️", level: 3 },
    { en: "Fertilizer", fr: "Engrais", emoji: "🧪", level: 3 },
    { en: "Mud", fr: "Boue", emoji: "💩", level: 3 },
    { en: "Clay", fr: "Argile", emoji: "🧱", level: 3 },
    { en: "Sand", fr: "Sable", emoji: "🏜️", level: 3 },
    { en: "Peat", fr: "Tourbe", emoji: "🪵", level: 3 },
    { en: "Mulch", fr: "Paillage", emoji: "🍂", level: 3 },
    { en: "Manure", fr: "Fumier", emoji: "💩", level: 3 },
    { en: "Nutrients", fr: "Nutriments", emoji: "🧪", level: 3 },
    { en: "Loam", fr: "Limon", emoji: "🟫", level: 3 },
    { en: "Gravel", fr: "Gravier", emoji: "🪨", level: 3 },
    { en: "Topsoil", fr: "Couche arable", emoji: "🌱", level: 3 },
    { en: "Acidity", fr: "Acidité", emoji: "🍋", level: 3 },
    { en: "Alkalinity", fr: "Alcalinité", emoji: "🧼", level: 3 },
    { en: "Drainage", fr: "Drainage du sol", emoji: "🚰", level: 3 },
    { en: "Substrate", fr: "Substrat", emoji: "🧫", level: 3 },
    { en: "Humus", fr: "Humus", emoji: "🍁", level: 3 },
    { en: "Moisture", fr: "Humidité", emoji: "💧", level: 3 },

    // NIVEAU 4 : Actions Courantes & Entretien (20 mots)
    { en: "Water", fr: "Arroser", emoji: "💧", level: 4 },
    { en: "Plant", fr: "Planter", emoji: "🌱", level: 4 },
    { en: "Dig", fr: "Creuser", emoji: "🕳️", level: 4 },
    { en: "Weed", fr: "Désherber", emoji: "🌿", level: 4 },
    { en: "Sow", fr: "Semer", emoji: "🌾", level: 4 },
    { en: "Prune", fr: "Tailler", emoji: "✂️", level: 4 },
    { en: "Harvest", fr: "Récolter", emoji: "🧺", level: 4 },
    { en: "Grow", fr: "Cultiver", emoji: "📈", level: 4 },
    { en: "Mow", fr: "Tondre", emoji: "🚜", level: 4 },
    { en: "Rake", fr: "Râteler", emoji: "🧹", level: 4 },
    { en: "Transplant", fr: "Repiquer", emoji: "🔄", level: 4 },
    { en: "Fertilize", fr: "Fertiliser", emoji: "🧪", level: 4 },
    { en: "Mulch action", fr: "Pailler", emoji: "🍂", level: 4 },
    { en: "Feed", fr: "Nourrir les plantes", emoji: "🌿", level: 4 },
    { en: "Trim", fr: "Égaliser les bordures", emoji: "✂️", level: 4 },
    { en: "Stake action", fr: "Tuteurer", emoji: "🪵", level: 4 },
    { en: "Spray", fr: "Pulvériser", emoji: "💨", level: 4 },
    { en: "Pluck", fr: "Cueillir", emoji: "🤌", level: 4 },
    { en: "Till", fr: "Labourer", emoji: "🚜", level: 4 },
    { en: "Thin", fr: "Éclaircir des semis", emoji: "✂️", level: 4 },

    // NIVEAU 5 : Aménagement, Espaces & Structures (20 mots)
    { en: "Garden", fr: "Jardin", emoji: "🏡", level: 5 },
    { en: "Greenhouse", fr: "Serre", emoji: "🏚️", level: 5 },
    { en: "Lawn", fr: "Pelouse", emoji: "🌱", level: 5 },
    { en: "Flowerbed", fr: "Parterre de fleurs", emoji: "💐", level: 5 },
    { en: "Vegetable patch", fr: "Potager", emoji: "🥕", level: 5 },
    { en: "Orchard", fr: "Verger", emoji: "🍎", level: 5 },
    { en: "Hedge", fr: "Haie", emoji: "🌳", level: 5 },
    { en: "Path", fr: "Allée / Sentier", emoji: "🛣️", level: 5 },
    { en: "Patio", fr: "Terrasse", emoji: "🪵", level: 5 },
    { en: "Pond", fr: "Étang", emoji: "🐸", level: 5 },
    { en: "Shed", fr: "Abri de jardin", emoji: "🏚️", level: 5 },
    { en: "Trellis", fr: "Treillage", emoji: "🪜", level: 5 },
    { en: "Fence", fr: "Clôture", emoji: "🚧", level: 5 },
    { en: "Raised bed", fr: "Carré surélevé", emoji: "📦", level: 5 },
    { en: "Border", fr: "Bordure de massif", emoji: "📏", level: 5 },
    { en: "Planter", fr: "Jardinière", emoji: "📦", level: 5 },
    { en: "Flowerpot", fr: "Pot de fleurs", emoji: "🪴", level: 5 },
    { en: "Nursery", fr: "Pépinière", emoji: "🌱", level: 5 },
    { en: "Rockery", fr: "Rocaille", emoji: "🪨", level: 5 },
    { en: "Compost bin", fr: "Composteur", emoji: "♻️", level: 5 },

    // NIVEAU 6 : Écosystème, Insectes & Parasites (20 mots)
    { en: "Earthworm", fr: "Ver de terre", emoji: "🪱", level: 6 },
    { en: "Bee", fr: "Abeille", emoji: "🐝", level: 6 },
    { en: "Butterfly", fr: "Papillon", emoji: "🦋", level: 6 },
    { en: "Ladybug", fr: "Coccinelle", emoji: "🐞", level: 6 },
    { en: "Snail", fr: "Escargot", emoji: "🐌", level: 6 },
    { en: "Slug", fr: "Limace", emoji: "🐛", level: 6 },
    { en: "Aphid", fr: "Puceron", emoji: "🪰", level: 6 },
    { en: "Caterpillar", fr: "Chenille", emoji: "🐛", level: 6 },
    { en: "Weed plant", fr: "Mauvaise herbe", emoji: "🌿", level: 6 },
    { en: "Pest", fr: "Parasite", emoji: "🪲", level: 6 },
    { en: "Fungus", fr: "Moisissure", emoji: "🍄", level: 6 },
    { en: "Pollen", fr: "Pollen", emoji: "✨", level: 6 },
    { en: "Pollination", fr: "Pollinisation", emoji: "🐝", level: 6 },
    { en: "Predator", fr: "Prédateur utile", emoji: "🦅", level: 6 },
    { en: "Insecticide", fr: "Insecticide", emoji: "💨", level: 6 },
    { en: "Mildew", fr: "Mildiou", emoji: "🍄", level: 6 },
    { en: "Ant", fr: "Fourmi", emoji: "🐜", level: 6 },
    { en: "Spider mite", fr: "Acarien rouge", emoji: "🕷️", level: 6 },
    { en: "Parasitism", fr: "Parasite", emoji: "🪱", level: 6 },
    { en: "Biodiversity", fr: "Biodiversité", emoji: "🌳", level: 6 },

    // NIVEAU 7 : Concepts Avancés & Permaculture (20 mots)
    { en: "Permaculture", fr: "Permaculture", emoji: "🔄", level: 7 },
    { en: "Crop rotation", fr: "Rotation des cultures", emoji: "🔄", level: 7 },
    { en: "Companion planting", fr: "Compagnonnage", emoji: "🌿", level: 7 },
    { en: "Grafting", fr: "Greffage", emoji: "🪵", level: 7 },
    { en: "Layering", fr: "Marcottage", emoji: "🌿", level: 7 },
    { en: "Cuttings", fr: "Boutures", emoji: "🌱", level: 7 },
    { en: "Photosynthesis", fr: "Photosynthèse", emoji: "☀️", level: 7 },
    { en: "Organic", fr: "Biologique / Bio", emoji: "🍏", level: 7 },
    { en: "Germination", fr: "Germination", emoji: "🌱", level: 7 },
    { en: "Perennial", fr: "Plante vivace", emoji: "⏳", level: 7 },
    { en: "Annual", fr: "Plante annuelle", emoji: "📅", level: 7 },
    { en: "Biennial", fr: "Plante bisannuelle", emoji: "2️⃣", level: 7 },
    { en: "Evergreen", fr: "Feuillage persistant", emoji: "🌲", level: 7 },
    { en: "Deciduous", fr: "Feuillage caduc", emoji: "🍂", level: 7 },
    { en: "Hybrid", fr: "Hybride", emoji: "🧬", level: 7 },
    { en: "Pruning technique", fr: "Taille de formation", emoji: "✂️", level: 7 },
    { en: "Heirloom seeds", fr: "Graines anciennes", emoji: "🌾", level: 7 },
    { en: "Soil biome", fr: "Microbiome du sol", emoji: "🦠", level: 7 },
    { en: "Hydroponics", fr: "Hydroponie", emoji: "🧪", level: 7 },
    { en: "Xeriscaping", fr: "Xériscaping (Sans eau)", emoji: "🌵", level: 7 }
];

// --- ÉTATS GÉNÉRAUX & STATISTIQUES ---
let currentStreak = 0, maxStreak = 0, totalPoints = 0;
let highScores = { quiz: 0, speak: 0, timeattack: 0 };
let favoriteComponents = [];
let errorHistory = []; 
let unlockedBadges = []; 
let audioSpeed = 1.0;
let filterOnlyFavs = false;
let searchDirection = 'EN_FR';
let globalAudioCtx = null; 
let selectedVocabularyLevel = 1; 

// --- CONFIGURATION DES BADGES ULTRA-GAMING ---
const badgesDatabase = [
    { id: "first_perfect", title: "Biomasse Pure ! 🎯", desc: "Un perfect de 10/10 en Éco-Système. Zéro flétrissement.", icon: "🍃", color: "bg-amber-500 shadow-[0_4px_10px_rgba(245,158,11,0.4)]" },
    { id: "streak_15", title: "Super-Racine ! 🔥", desc: "Série légendaire de 15 bonnes réponses sans interruption de sève.", icon: "🔥", color: "bg-red-500 shadow-[0_4px_10px_rgba(239,68,68,0.4)]" },
    { id: "time_20", title: "Hydro-Flash 🕒", desc: "20 greffons stabilisés en mode Urgence Sécheresse !", icon: "🚀", color: "bg-cyan-500 shadow-[0_4px_10px_rgba(6,182,212,0.4)]" },
    { id: "polyglotte", title: "Maître Permaculteur 🦾", desc: "Tu as débloqué l'accès complet aux couches de logique moléculaire végétale.", icon: "🔑", color: "bg-purple-500 shadow-[0_4px_10px_rgba(168,85,247,0.4)]" }
];

function getNextExerciseWord() {
    const currentLevelWords = gardeningData.filter(f => f.level === parseInt(selectedVocabularyLevel));
    const currentLevelErrors = errorHistory.filter(err => err.level === parseInt(selectedVocabularyLevel));
    if (currentLevelErrors.length > 0 && Math.random() < 0.35) {
        return currentLevelErrors[Math.floor(Math.random() * currentLevelErrors.length)];
    }
    return currentLevelWords[Math.floor(Math.random() * currentLevelWords.length)];
}

function checkAndUnlockBadge(badgeId) {
    if (!unlockedBadges.includes(badgeId)) {
        unlockedBadges.push(badgeId);
        localStorage.setItem('oe_unlocked_badges_garden', JSON.stringify(unlockedBadges));
        triggerConfetti();
        if(typeof renderBadgesUI === 'function') renderBadgesUI();
    }
}

// --- MODULE INJECTÉ : GESTION INTERACTIVE DU DARK MODE ---
function toggleDarkMode() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        if (icon) icon.className = "fa-solid fa-leaf text-brandOrange";
    } else {
        html.classList.add('dark');
        if (icon) icon.className = "fa-solid fa-leaf text-brandGreen";
    }
}

// --- MODULE AUDIO ---
let preferredVoice = null;
function initVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices.length === 0) return;
    let bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && (voice.name.includes('Google') || voice.name.includes('Natural') || voice.name.includes('Neural') || voice.name.includes('Premium')));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en') && !voice.name.includes('Desktop'));
    if (!bestVoice) bestVoice = voices.find(voice => voice.lang.toLowerCase().startsWith('en'));
    if (bestVoice) preferredVoice = bestVoice;
}
if ('speechSynthesis' in window) {
    if (window.speechSynthesis.onvoiceschanged !== undefined) window.speechSynthesis.onvoiceschanged = initVoices;
    initVoices();
}

function setAudioSpeed(speed) {
    audioSpeed = speed;
    const btnNormal = document.getElementById('speed-normal');
    const btnSlow = document.getElementById('speed-slow');
    if (btnNormal && btnSlow) {
        if (speed === 1.0) {
            btnNormal.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg font-black shadow-sm border border-brandGreen";
            btnSlow.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg flex items-center gap-1 hover:bg-gray-800 font-bold border border-white/10";
        } else {
            btnNormal.className = "px-3 py-1.5 bg-gray-900 text-gray-300 rounded-lg font-bold hover:bg-gray-800 border border-white/10";
            btnSlow.className = "px-3 py-1.5 bg-brandBlue text-white rounded-lg flex items-center gap-1 font-black shadow-sm border border-brandGreen";
        }
    }
}

function playAudio(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = audioSpeed;
        if (!preferredVoice) initVoices();
        if (preferredVoice) utterance.voice = preferredVoice;
        window.speechSynthesis.speak(utterance);
    } else {
        const encodedText = encodeURIComponent(text.toLowerCase());
        const audioUrl = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodedText}`;
        const audio = new Audio(audioUrl);
        audio.playbackRate = audioSpeed;
        audio.play().catch(e => console.log("Audio failure:", e));
    }
}

function playSoundEffect(type) {
    if (!window.AudioContext && !window.webkitAudioContext) return;
    if (!globalAudioCtx) globalAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (globalAudioCtx.state === 'suspended') globalAudioCtx.resume();
    const osc = globalAudioCtx.createOscillator();
    const gain = globalAudioCtx.createGain();
    osc.connect(gain); gain.connect(globalAudioCtx.destination);
    if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, globalAudioCtx.currentTime); 
        osc.frequency.setValueAtTime(880.00, globalAudioCtx.currentTime + 0.08);
        gain.gain.setValueAtTime(0.08, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.3);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.3);
    } else if (type === 'fail') {
        osc.frequency.setValueAtTime(220.00, globalAudioCtx.currentTime);
        osc.frequency.setValueAtTime(130.81, globalAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.12, globalAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, globalAudioCtx.currentTime + 0.4);
        osc.start(); osc.stop(globalAudioCtx.currentTime + 0.4);
    }
}

function triggerConfetti() {
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = ['#FF007F', '#00FF66', '#6C5CE7', '#FFD166'][Math.floor(Math.random() * 4)];
        confetti.style.transform = `scale(${Math.random() * 0.8 + 0.5})`;
        confetti.style.animationDelay = Math.random() * 1.2 + 's';
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 4000);
    }
}

// --- HISTORIQUE DES ERREURS ---
function registerError(compObj) {
    if (!errorHistory.some(f => f.en === compObj.en)) {
        errorHistory.push(compObj);
        localStorage.setItem('oe_error_history_garden', JSON.stringify(errorHistory));
    }
}
function removeError(englishName) {
    errorHistory = errorHistory.filter(f => f.en !== englishName);
    localStorage.setItem('oe_error_history_garden', JSON.stringify(errorHistory));
}

function getUserPlayerLevel() {
    return Math.floor(totalPoints / 150) + 1;
}

// --- SYSTEME DE GRADES CYBER ---
function updateLevelAndTitle() {
    const pLevel = getUserPlayerLevel();
    const levelEl = document.getElementById('user-level');
    const titleEl = document.getElementById('user-title');
    if (levelEl) levelEl.innerText = pLevel;

    let title = "Noob du Sécateur 🪓";
    if (pLevel >= 3) title = "Ouvrier des Serres Urbaines 🫗";
    if (pLevel >= 6) title = "Hacker de Chlorophylle 🌿";
    if (pLevel >= 5) checkAndUnlockBadge("polyglotte"); 
    if (pLevel >= 9) title = "Ingénieur de l'Écosystème 🧬";
    if (pLevel >= 12) title = "Architecte de Sol Vivant 🟫";
    if (pLevel >= 15) title = "Dieu de la Permaculture G.O.A.T 🌍";

    if (titleEl) titleEl.innerText = title;
    if (typeof updateLevelLockUI === 'function') updateLevelLockUI();
}

function resetStats() {
    if (confirm("Confirmer la purge complète de l'EEPROM et l'annulation de tes stats Botaniques ?")) {
        const keysToRemove = ['oe_total_points_garden', 'oe_high_quiz_garden', 'oe_high_speak_garden', 'oe_high_timeattack_garden', 'oe_max_streak_garden', 'oe_fav_garden', 'oe_error_history_garden', 'oe_unlocked_badges_garden'];
        keysToRemove.forEach(key => localStorage.removeItem(key));
        totalPoints = 0; highScores = { quiz: 0, speak: 0, timeattack: 0 }; maxStreak = 0; currentStreak = 0; errorHistory = []; unlockedBadges = []; favoriteComponents = [];
        document.getElementById('total-points').innerText = totalPoints;
        document.getElementById('streak-count').innerText = currentStreak;
        document.getElementById('stat-high-quiz').innerText = 0;
        document.getElementById('stat-high-speak').innerText = 0;
        document.getElementById('stat-high-timeattack').innerText = 0;
        document.getElementById('stat-max-streak').innerText = 0;
        updateLevelAndTitle();
        if (typeof renderDict === 'function') renderDict();
        if (typeof updateFlashcard === 'function') updateFlashcard();
        if (typeof renderBadgesUI === 'function') renderBadgesUI();
        if (typeof renderErrorHistory === 'function') renderErrorHistory();
        alert("Mémoire flash vidée. Prêt pour un nouveau cycle de repiquage !");
    }
}

function saveStats() {
    localStorage.setItem('oe_total_points_garden', totalPoints);
    localStorage.setItem('oe_high_quiz_garden', highScores.quiz);
    localStorage.setItem('oe_high_speak_garden', highScores.speak); 
    localStorage.setItem('oe_high_timeattack_garden', highScores.timeattack);
    localStorage.setItem('oe_max_streak_garden', maxStreak);
}

function loadStats() {
    totalPoints = parseInt(localStorage.getItem('oe_total_points_garden')) || 0;
    highScores.quiz = parseInt(localStorage.getItem('oe_high_quiz_garden')) || 0;
    highScores.speak = parseInt(localStorage.getItem('oe_high_speak_garden')) || 0; 
    highScores.timeattack = parseInt(localStorage.getItem('oe_high_timeattack_garden')) || 0;
    maxStreak = parseInt(localStorage.getItem('oe_max_streak_garden')) || 0;
    favoriteComponents = JSON.parse(localStorage.getItem('oe_fav_garden')) || [];
    errorHistory = JSON.parse(localStorage.getItem('oe_error_history_garden')) || [];
    unlockedBadges = JSON.parse(localStorage.getItem('oe_unlocked_badges_garden')) || [];
    
    document.documentElement.classList.add('dark');
    
    const totalPointsEl = document.getElementById('total-points');
    if (totalPointsEl) totalPointsEl.innerText = totalPoints;
    updateLevelAndTitle();
}