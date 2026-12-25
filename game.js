(function () {
  "use strict";

  var STORAGE_KEY = "duel-arena-save-v1";
  var COLORS = ["#ff5364", "#49c7ff", "#ffd15a", "#9c71ff", "#55e3a4", "#ff994d"];
  var SYMBOLS = ["◆", "●", "▲", "★", "✦", "■"];
  var CATEGORIES = [
    { id: "falcon", label: "Occhio di falco", icon: "◎", color: "#28b9ed" },
    { id: "memory", label: "Memoria lampo", icon: "◈", color: "#a16bff" },
    { id: "quiz", label: "Il cervellone", icon: "?", color: "#f6b849" },
    { id: "missing", label: "Cosa manca?", icon: "⌕", color: "#61dba7" },
    { id: "word", label: "Parola misteriosa", icon: "Aa", color: "#ff6b65" },
    { id: "number", label: "Il numero segreto", icon: "✳", color: "#45a5ff" },
    { id: "reflex", label: "Riflessi", icon: "ϟ", color: "#ff9c4c" },
    { id: "wheel", label: "Ruota della fortuna", icon: "✦", color: "#e080ff" }
  ];
  var QUESTIONS = [
    { q: "Quale pianeta è conosciuto come il Pianeta Rosso?", a: ["Venere", "Marte", "Giove", "Mercurio"], c: 1, e: "Marte deve il soprannome alla polvere ricca di ferro!" },
    { q: "Quanti lati ha un esagono?", a: ["5", "6", "7", "8"], c: 1, e: "Sei lati: proprio come il numero perfetto per una pizza esagonale." },
    { q: "Qual è l'animale terrestre più veloce?", a: ["Leone", "Ghepardo", "Gazzella", "Struzzo"], c: 1, e: "Il ghepardo può superare i 100 km/h in uno sprint." },
    { q: "Quanto fa 9 × 7?", a: ["56", "63", "72", "69"], c: 1, e: "63! Nessuna calcolatrice è stata maltrattata." },
    { q: "Quale gas assorbono le piante dall'aria?", a: ["Ossigeno", "Elio", "Anidride carbonica", "Azoto"], c: 2, e: "La CO₂ è un ingrediente della fotosintesi." },
    { q: "Qual è la capitale del Portogallo?", a: ["Porto", "Lisbona", "Madrid", "Faro"], c: 1, e: "Lisbona: tram gialli, salite e pastel de nata!" },
    { q: "Quanti minuti ci sono in due ore e mezza?", a: ["120", "130", "150", "180"], c: 2, e: "Due ore sono 120 minuti, più altri 30." },
    { q: "Quale di questi è un mammifero che depone uova?", a: ["Pinguino", "Ornitorinco", "Delfino", "Pipistrello"], c: 1, e: "L'ornitorinco è un mammifero monotremo davvero sorprendente." },
    { q: "Quale strumento misura la temperatura?", a: ["Barometro", "Termometro", "Anemometro", "Igrometro"], c: 1, e: "Il termometro: meglio lui che un dito nell'aria." },
    { q: "Completa la serie: 2, 4, 8, 16, ...", a: ["18", "24", "32", "30"], c: 2, e: "Ogni numero raddoppia: il prossimo è 32." },
    { q: "Quanti colori ha l'arcobaleno tradizionale?", a: ["5", "6", "7", "8"], c: 2, e: "Sette colori, anche se le sfumature non si fermano lì." },
    { q: "Quale oceano è il più grande?", a: ["Atlantico", "Indiano", "Artico", "Pacifico"], c: 3, e: "Il Pacifico copre più superficie di tutte le terre emerse." }
  ];
  var SEQUENCES = [
    [0, 1, 2, 3], [2, 4, 1, 5], [3, 0, 5, 2, 1], [1, 4, 3, 0, 2],
    [5, 2, 0, 4, 1, 3], [4, 1, 5, 0, 3, 2], [0, 3, 1, 5, 2, 4, 3],
    [2, 5, 4, 1, 0, 3, 5], [1, 3, 5, 2, 4, 0, 1, 5], [4, 0, 2, 5, 3, 1, 4, 2]
  ];
  var MISSING_SETS = [
    [["🌙", "Luna"], ["⭐", "Stella"], ["☁️", "Nuvola"], ["🚀", "Razzo"]],
    [["🍎", "Mela"], ["🍌", "Banana"], ["🍇", "Uva"], ["🍐", "Pera"]],
    [["🐟", "Pesce"], ["🐙", "Polpo"], ["🐚", "Conchiglia"], ["🦀", "Granchio"]],
    [["⚽", "Pallone"], ["🏆", "Coppa"], ["👟", "Scarpa"], ["🎽", "Maglia"]],
    [["🚗", "Auto"], ["🚲", "Bici"], ["🚌", "Autobus"], ["🚕", "Taxi"]],
    [["🎸", "Chitarra"], ["🎹", "Pianoforte"], ["🥁", "Batteria"], ["🎺", "Tromba"]],
    [["🌵", "Cactus"], ["🌷", "Tulipano"], ["🌳", "Albero"], ["🌻", "Girasole"]],
    [["🔑", "Chiave"], ["⌚", "Orologio"], ["📚", "Libri"], ["💡", "Lampada"]],
    [["🧁", "Cupcake"], ["🍩", "Ciambella"], ["🍪", "Biscotto"], ["🍰", "Torta"]],
    [["🦊", "Volpe"], ["🐼", "Panda"], ["🦉", "Gufo"], ["🐸", "Rana"]],
    [["☂️", "Ombrello"], ["🧤", "Guanto"], ["🧣", "Sciarpa"], ["👢", "Stivale"]],
    [["🪐", "Saturno"], ["🌍", "Terra"], ["☄️", "Cometa"], ["🛰️", "Satellite"]]
  ];
  var WORDS = [
    ["ARCOBALENO", "Ha sette colori in fila.", "Arriva spesso dopo la pioggia."],
    ["TELECOMANDO", "Sta spesso tra i cuscini.", "Comanda la TV da lontano."],
    ["GIRASOLE", "Segue il viaggio del sole.", "È un fiore alto e giallo."],
    ["ASTRONAUTA", "Lavora molto lontano da casa.", "Viaggia nello spazio."],
    ["BIBLIOTECA", "Qui regna il silenzio (quasi).", "È piena di libri da prendere in prestito."],
    ["CARAMELLA", "Può essere gommosa o dura.", "Una piccola dolcezza incartata."],
    ["DINOSAURO", "È vissuto milioni di anni fa.", "T-Rex era uno di loro."],
    ["FORMAGGIO", "Può avere i buchi.", "Si fa con il latte."],
    ["OMBRELLO", "Si apre quando il cielo piange.", "Ti ripara dalla pioggia."],
    ["PIRAMIDE", "Ha una base e una punta.", "Monumento famoso nel deserto."],
    ["VALIGIA", "Parte per le vacanze con te.", "Contiene vestiti in viaggio."],
    ["ZUCCHERO", "Rende il caffè meno amaro.", "Cristalli dolci in cucina."]
  ];
  var REFLEX_PATTERNS = [
    [0, 6, 12, 18, 24], [2, 5, 12, 19, 22], [1, 7, 11, 17, 23], [3, 8, 12, 16, 21],
    [0, 4, 10, 14, 20], [2, 8, 10, 16, 22], [4, 6, 12, 18, 20], [1, 5, 13, 19, 23],
    [3, 7, 11, 15, 19], [0, 8, 12, 16, 24], [2, 6, 14, 18, 22], [4, 8, 10, 14, 20]
  ];
  var REWARDS = [
    { label: "+100 PUNTI", type: "points", value: 100 },
    { label: "+200 PUNTI", type: "points", value: 200 },
    { label: "+300 PUNTI", type: "points", value: 300 },
    { label: "DOPPIO PROSSIMO TURNO", type: "double" },
    { label: "BONUS SORPRESA +150", type: "points", value: 150 },
    { label: "−100 PUNTI", type: "points", value: -100 },
    { label: "SOTTRAI 100 AGLI AVVERSARI", type: "steal", value: 100 },
    { label: "BONUS LAMPO +200", type: "points", value: 200 },
    { label: "−100 PUNTI", type: "points", value: -100 },
    { label: "DOPPIO PROSSIMO TURNO", type: "double" }
  ];
  var app = document.getElementById("app");
  var audioContext = null;
  var timerHandle = null;
  var toastHandle = null;
  var particleFrame = 0;
  var state = null;
  var particles = [];
  var particleContext = document.getElementById("particles").getContext("2d");

  function defaultState() {
    return {
      phase: "setup",
      config: { teams: ["SQUADRA BLU", "SQUADRA ROSSA"], turns: 6, difficulty: "normal", seconds: 30, sound: true },
      scores: [0, 0],
      roundsPlayed: 0,
      turn: 0,
      bag: [],
      lastContent: {},
      challenge: null,
      phaseDeadline: 0,
      feedback: "",
      playoff: false,
      playoffAnswered: [false, false],
      doubleNext: [false, false],
      mute: false
    };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      var saved = JSON.parse(raw);
      if (!saved || !saved.config || !saved.scores || !saved.phase) return defaultState();
      var fresh = defaultState();
      Object.keys(fresh).forEach(function (key) {
        if (typeof saved[key] !== "undefined") fresh[key] = saved[key];
      });
      if (fresh.phase === "setup" || fresh.phase === "final") return fresh;
      if (fresh.phase === "challenge" && (!fresh.challenge || typeof fresh.challenge !== "object")) return defaultState();
      if (fresh.phaseDeadline && fresh.phaseDeadline < Date.now() && fresh.phase === "challenge") {
        fresh.feedback = "Il tempo è scaduto!";
        fresh.phase = "result";
      }
      return fresh;
    } catch (error) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      showToast("Salvataggio non disponibile in questo browser.");
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function rand(max) { return Math.floor(Math.random() * max); }
  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = rand(i + 1), temporary = copy[i];
      copy[i] = copy[j]; copy[j] = temporary;
    }
    return copy;
  }
  function difficultyFactor() { return state.config.difficulty === "hard" ? 1.5 : (state.config.difficulty === "easy" ? 0.75 : 1); }
  function scoreBase() { return Math.round(100 * difficultyFactor() * (state.doubleNext[state.turn] ? 2 : 1)); }
  function teamName(index) { return state.config.teams[index] || (index === 0 ? "SQUADRA BLU" : "SQUADRA ROSSA"); }
  function category(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return CATEGORIES[0];
  }
  function getCategory() { return category(state.challenge ? state.challenge.category : "quiz"); }
  function escapeClass(value) { return value === 1 ? "red" : "blue"; }

  function initAudio() {
    if (audioContext) return;
    var Context = window.AudioContext || window.webkitAudioContext;
    if (Context) {
      try { audioContext = new Context(); } catch (error) { audioContext = null; }
    }
  }
  function tone(frequency, duration, type, volume, delay) {
    if (!state || !state.config.sound || state.mute) return;
    if (!audioContext) return;
    if (audioContext.state === "suspended" && audioContext.resume) audioContext.resume();
    var oscillator = audioContext.createOscillator(), gain = audioContext.createGain();
    var start = audioContext.currentTime + (delay || 0);
    oscillator.type = type || "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume || 0.12, start + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain); gain.connect(audioContext.destination);
    oscillator.start(start); oscillator.stop(start + duration + 0.04);
  }
  function soundEffect(name) {
    if (name === "spin") {
      for (var i = 0; i < 9; i++) tone(240 + i * 37, 0.11, "triangle", 0.045, i * 0.24);
    } else if (name === "correct" || name === "points") {
      tone(523, .18, "sine", .11); tone(659, .2, "sine", .1, .12); tone(784, .32, "sine", .1, .25);
    } else if (name === "wrong") {
      tone(250, .26, "triangle", .09); tone(185, .35, "triangle", .08, .18);
    } else if (name === "select") tone(520, .09, "sine", .055);
    else if (name === "open") { tone(330, .2, "triangle", .08); tone(495, .32, "triangle", .08, .17); }
    else if (name === "pass") { tone(392, .12, "sine", .08); tone(494, .2, "sine", .08, .13); }
    else if (name === "count") tone(880, .08, "square", .035);
    else if (name === "win") {
      [523, 659, 784, 1047, 784, 1047].forEach(function (frequency, i) { tone(frequency, .42, "triangle", .08, i * .17); });
    }
  }

  function showToast(message) {
    var element = document.getElementById("toast");
    element.textContent = message;
    element.classList.add("show");
    clearTimeout(toastHandle);
    toastHandle = setTimeout(function () { element.classList.remove("show"); }, 2400);
  }

  function render() {
    clearInterval(timerHandle);
    if (state.phase === "setup") renderSetup();
    else if (state.phase === "spin") renderSpin();
    else if (state.phase === "challenge") renderChallenge();
    else if (state.phase === "result") renderResult();
    else renderFinal();
    updateTopStatus();
    updateSoundButton();
    attachCommonHandlers();
    if (state.phase === "challenge") startTimer();
  }

  function updateTopStatus() {
    var label = state.phase === "setup" ? "IL GAME SHOW DELLE DUE SQUADRE" :
      state.phase === "final" ? "CLASSIFICA FINALE" :
      state.playoff ? "SPAREGGIO • TURNO EXTRA" :
      "TURNO " + Math.min(state.roundsPlayed + 1, state.config.turns) + "  /  " + state.config.turns;
    document.getElementById("top-status").textContent = label;
  }
  function updateSoundButton() {
    var button = document.getElementById("sound-toggle");
    button.textContent = state.mute || !state.config.sound ? "♫̸" : "♫";
    button.setAttribute("aria-label", state.mute ? "Attiva audio" : "Disattiva audio");
  }

  function renderSetup() {
    var c = state.config;
    app.innerHTML = '<section class="screen hero">' +
      '<div class="hero-copy"><div class="eyebrow">IL GAME SHOW DELLE DUE SQUADRE</div>' +
      '<h1 class="hero-title"><span class="title-duel">DUEL!</span><span class="title-arena">ARENA</span></h1>' +
      '<p class="hero-description">Due squadre. Otto prove. Un’arena sola. Preparati a mettere alla prova riflessi, memoria e nervi d’acciaio.</p>' +
      '<div class="hero-kicker"><span>GIOCA INSIEME</span><span>SFIDA LA FORTUNA</span></div>' +
      '<div class="showcase"><div class="ring"></div><div class="ring ring-two"></div><div class="arena-emblem"><div class="emblem-text">DUEL!<small>THE ARENA</small></div></div></div></div>' +
      '<form class="setup-card" id="setup-form"><h2 class="card-heading">Preparatevi alla sfida</h2>' +
      '<div class="team-inputs"><label><span class="field-label">Squadra blu</span><input class="team-field" id="team-blue" maxlength="18" value="' + escapeHtml(c.teams[0]) + '" autocomplete="off" aria-label="Nome squadra blu"></label>' +
      '<label><span class="field-label">Squadra rossa</span><input class="team-field red-field" id="team-red" maxlength="18" value="' + escapeHtml(c.teams[1]) + '" autocomplete="off" aria-label="Nome squadra rossa"></label></div>' +
      '<div class="options-grid">' +
      optionGroup("turns", "Numero di turni", [6, 10, 12, 16], c.turns) +
      optionGroup("difficulty", "Difficoltà", [{ value: "easy", label: "FACILE" }, { value: "normal", label: "NORMALE" }, { value: "hard", label: "DIFFICILE" }], c.difficulty) +
      optionGroup("seconds", "Tempo per prova", [20, 30, 45], c.seconds, "SEC") +
      '</div><button class="start-button" type="submit">INIZIA LA SFIDA <span aria-hidden="true">→</span></button>' +
      '<div class="muted-note">La partita si salva automaticamente su questo dispositivo</div></form></section>';
    document.getElementById("setup-form").addEventListener("submit", startGame);
    Array.prototype.forEach.call(document.querySelectorAll(".segmented button"), function (button) {
      button.addEventListener("click", function () {
        var group = button.parentNode;
        Array.prototype.forEach.call(group.children, function (item) { item.classList.remove("selected"); });
        button.classList.add("selected");
        group.setAttribute("data-choice", button.getAttribute("data-value"));
        soundEffect("select");
      });
    });
  }
  function optionGroup(name, label, options, current, suffix) {
    var html = '<div class="option-group"><span class="field-label">' + label + '</span><div class="segmented" data-name="' + name + '" data-choice="' + current + '">';
    options.forEach(function (item) {
      var value = typeof item === "object" ? item.value : item;
      var text = typeof item === "object" ? item.label : item + (suffix ? " " + suffix : "");
      html += '<button type="button" class="' + (String(current) === String(value) ? "selected" : "") + '" data-value="' + value + '">' + text + '</button>';
    });
    return html + '</div></div>';
  }

  function startGame(event) {
    event.preventDefault();
    initAudio();
    var setupMuted = state.mute;
    var blue = document.getElementById("team-blue").value.trim();
    var red = document.getElementById("team-red").value.trim();
    var options = {};
    Array.prototype.forEach.call(document.querySelectorAll(".segmented"), function (group) {
      options[group.getAttribute("data-name")] = group.getAttribute("data-choice");
    });
    state = defaultState();
    state.config.teams = [blue || "SQUADRA BLU", red || "SQUADRA ROSSA"];
    state.config.turns = parseInt(options.turns, 10) || 6;
    state.config.seconds = parseInt(options.seconds, 10) || 30;
    state.config.difficulty = options.difficulty || "normal";
    state.config.sound = true;
    state.mute = setupMuted;
    state.phase = "spin";
    state.turn = 0;
    saveState();
    soundEffect("open");
    announceTurn();
  }

  function scoreboardMarkup() {
    var active = state.turn;
    return '<div class="scoreboard">' +
      '<div class="score-team blue ' + (active === 0 ? "active" : "") + '" id="score-team-0"><div class="score-name">◆ ' + escapeHtml(teamName(0)) + '</div><div class="score-value">' + state.scores[0] + '</div></div>' +
      '<div class="score-center"><div class="round-label">TURNO</div><div class="round-value">' + (state.playoff ? "★" : Math.min(state.roundsPlayed + 1, state.config.turns) + " / " + state.config.turns) + '</div></div>' +
      '<div class="score-team red ' + (active === 1 ? "active" : "") + '" id="score-team-1"><div class="score-name">' + escapeHtml(teamName(1)) + ' ◈</div><div class="score-value">' + state.scores[1] + '</div></div></div>';
  }
  function sidePanel() {
    var cat = state.challenge ? getCategory() : null;
    return '<aside class="side-panel"><div class="side-box"><div class="side-title">ORA IN ARENA</div><div class="turn-team ' + escapeClass(state.turn) + '"><span class="team-icon">' + (state.turn ? "◈" : "◆") + '</span><span>' + escapeHtml(teamName(state.turn)) + '</span></div>' +
      (state.playoff ? '<div class="side-rule">SPAREGGIO • la prima squadra a prevalere conquista la vittoria.</div>' : '') +
      '</div><div class="side-box"><div class="side-title">CLASSIFICA LIVE</div><div class="side-stat"><span>' + escapeHtml(teamName(0)) + '</span><strong>' + state.scores[0] + '</strong></div><div class="side-stat"><span>' + escapeHtml(teamName(1)) + '</span><strong>' + state.scores[1] + '</strong></div>' +
      '<div class="side-stat"><span>Vantaggio</span><strong>' + Math.abs(state.scores[0] - state.scores[1]) + '</strong></div>' +
      (cat ? '<div class="side-stat"><span>Prova</span><strong>' + escapeHtml(cat.label) + '</strong></div>' : '') +
      (state.doubleNext[state.turn] ? '<div class="side-stat"><span>Bonus attivo</span><strong>×2 punti</strong></div>' : '') + '</div></aside>';
  }

  function renderSpin() {
    var labels = "";
    CATEGORIES.forEach(function (item, index) {
      labels += '<span style="transform:rotate(' + (index * 45 + 22) + 'deg) translateY(-' + (Math.min(window.innerWidth, window.innerHeight) * .17) + 'px) rotate(-' + (index * 45 + 22) + 'deg);color:' + item.color + '">' + item.icon + '</span>';
    });
    app.innerHTML = '<section class="screen">' + scoreboardMarkup() +
      '<div class="game-layout"><section class="game-card"><div class="challenge-header"><div><div class="challenge-tag">LA RUOTA HA SCELTO PER VOI</div><h2 class="challenge-title">Gira e scopri la prova</h2></div><div class="timer">' + Math.ceil(state.config.seconds) + '</div></div>' +
      '<p class="challenge-instructions">La fortuna decide la prossima sfida. Tutte le categorie possono uscire, senza ripetizioni ravvicinate.</p><div class="wheel-stage"><div class="wheel-pointer"></div><div class="wheel" id="category-wheel"><div class="wheel-labels">' + labels + '</div><div class="wheel-center">DUEL</div></div><div class="spin-note" id="spin-note">Telecomando pronto? La ruota sta per girare.</div></div>' +
      '<div class="action-row"><button class="primary-button" id="spin-button">GIRA LA RUOTA ✦</button></div></section>' + sidePanel() + '</div></section>';
    document.getElementById("spin-button").addEventListener("click", spinWheel);
  }
  function spinWheel() {
    if (state.phase !== "spin" || state.spinning) return;
    initAudio();
    state.spinning = true;
    var categoryIndex = chooseCategory();
    state.pendingCategory = CATEGORIES[categoryIndex].id;
    var wheel = document.getElementById("category-wheel");
    var rotation = 360 * 6 + (360 - categoryIndex * 45 - 22);
    wheel.style.transform = "rotate(" + rotation + "deg)";
    document.getElementById("spin-note").textContent = "La ruota gira... ✦";
    document.getElementById("spin-button").disabled = true;
    soundEffect("spin");
    saveState();
    window.setTimeout(function () {
      if (state.phase !== "spin") return;
      soundEffect("pass");
      createChallenge(state.pendingCategory);
    }, 3650);
  }
  function chooseCategory() {
    if (state.playoff) return CATEGORIES.map(function (item) { return item.id; }).indexOf("quiz");
    if (!state.bag || !state.bag.length) state.bag = shuffle(CATEGORIES.map(function (item) { return item.id; }));
    if (state.bag.length > 1 && state.bag[0] === state.lastCategory) {
      var swap = state.bag[0]; state.bag[0] = state.bag[1]; state.bag[1] = swap;
    }
    var selected = state.bag.shift();
    state.lastCategory = selected;
    return CATEGORIES.map(function (item) { return item.id; }).indexOf(selected);
  }

  function announceTurn() {
    render();
    soundEffect("pass");
    var banner = document.createElement("div");
    banner.className = "turn-banner";
    banner.innerHTML = '<div class="turn-banner-inner"><div class="eyebrow">' + (state.playoff ? "SPAREGGIO • SI GIOCA!" : "È IL VOSTRO TURNO") + '</div><div class="turn-banner-name" style="color:' + (state.turn ? "var(--red)" : "var(--blue)") + '">' + escapeHtml(teamName(state.turn)) + '</div><div>PREPARATEVI A CONQUISTARE L’ARENA</div></div>';
    document.body.appendChild(banner);
    window.setTimeout(function () {
      if (banner.parentNode) banner.parentNode.removeChild(banner);
      if (state.phase === "spin") render();
    }, 1800);
  }

  function nextUnused(list, key) {
    var index = rand(list.length);
    if (list.length > 1 && state.lastContent[key] === index) index = (index + 1 + rand(list.length - 1)) % list.length;
    state.lastContent[key] = index;
    return index;
  }
  function createChallenge(id) {
    state.phase = "challenge";
    state.feedback = "";
    state.spinning = false;
    state.pendingCategory = "";
    state.phaseDeadline = Date.now() + state.config.seconds * 1000;
    var challenge = { category: id, answered: false, points: 0 };
    var d = state.config.difficulty;
    if (id === "falcon") {
      challenge.sceneIndex = nextUnused(10, "falcon");
      challenge.differences = d === "easy" ? 3 : (d === "hard" ? 7 : 5);
      challenge.found = [];
    } else if (id === "memory") {
      challenge.sequence = SEQUENCES[nextUnused(SEQUENCES, "memory")].slice();
      if (d === "easy") challenge.sequence = challenge.sequence.slice(0, 4);
      if (d === "hard" && challenge.sequence.length < 8) challenge.sequence = challenge.sequence.concat([rand(6), rand(6)]);
      challenge.stage = "show";
      challenge.input = [];
    } else if (id === "quiz") {
      challenge.questionIndex = nextUnused(QUESTIONS, "quiz");
    } else if (id === "missing") {
      challenge.sceneIndex = nextUnused(MISSING_SETS, "missing");
      challenge.missing = rand(4);
      challenge.stage = "show";
    } else if (id === "word") {
      challenge.wordIndex = nextUnused(WORDS, "word");
      challenge.guessed = [];
      challenge.mistakes = 0;
      challenge.stage = 0;
    } else if (id === "number") {
      challenge.max = d === "easy" ? 30 : (d === "hard" ? 150 : 80);
      challenge.target = rand(challenge.max) + 1;
      challenge.guesses = 0;
      challenge.entry = "";
      challenge.hint = "Scrivi un numero e lancia il tuo tentativo!";
    } else if (id === "reflex") {
      challenge.pattern = REFLEX_PATTERNS[nextUnused(REFLEX_PATTERNS, "reflex")].slice();
      challenge.targetSymbol = SYMBOLS[rand(SYMBOLS.length)];
      challenge.hits = [];
      challenge.misses = 0;
      challenge.items = [];
      for (var i = 0; i < 25; i++) {
        var isTarget = challenge.pattern.indexOf(i) !== -1;
        challenge.items.push({ symbol: isTarget ? challenge.targetSymbol : SYMBOLS[(SYMBOLS.indexOf(challenge.targetSymbol) + 1 + rand(5)) % SYMBOLS.length], target: isTarget });
      }
      if (d === "hard") challenge.items = challenge.items.concat(challenge.items.map(function (item) { return { symbol: item.symbol, target: item.target }; }));
    } else if (id === "wheel") {
      challenge.rewardIndex = nextUnused(REWARDS, "wheel");
      challenge.rolling = false;
      challenge.revealed = false;
    }
    state.challenge = challenge;
    saveState();
    render();
    if (id === "memory") runMemoryReveal();
    if (id === "missing") runMissingReveal();
  }

  function renderChallenge() {
    var c = state.challenge, cat = getCategory();
    app.innerHTML = '<section class="screen">' + scoreboardMarkup() +
      '<div class="game-layout"><section class="game-card"><div class="challenge-header"><div><div class="challenge-tag">' + cat.icon + ' &nbsp; PROVA IN CORSO</div><h2 class="challenge-title">' + cat.label + '</h2></div><div class="timer" id="timer">' + timeLeft() + '</div></div>' +
      '<p class="challenge-instructions">' + challengeInstructions(c) + '</p><div class="challenge-content">' + challengeContent(c) + '</div></section>' + sidePanel() + '</div></section>';
    bindChallengeHandlers();
    if (c.category === "falcon") bindFalcon();
    if (c.category === "memory") bindMemory();
    if (c.category === "quiz") bindQuiz();
    if (c.category === "missing") bindMissing();
    if (c.category === "word") bindWord();
    if (c.category === "number") bindNumber();
    if (c.category === "reflex") bindReflex();
    if (c.category === "wheel") bindSpecialWheel();
  }
  function challengeInstructions(c) {
    if (c.category === "falcon") return "Trova le differenze: tocca i punti diversi in una delle due immagini. Ogni punto corretto vale punti!";
    if (c.category === "memory") return c.stage === "show" ? "Guarda bene la sequenza: tra poco sparirà. Poi ripetila nello stesso ordine." : "Seleziona i simboli nell’ordine in cui li hai visti.";
    if (c.category === "quiz") return "Una domanda, quattro risposte. Confrontatevi in fretta e bloccate la risposta!";
    if (c.category === "missing") return c.stage === "show" ? "Osserva gli oggetti nella scena! Tra poco ne sparirà uno." : "Quale oggetto è scomparso? Tocca la risposta giusta.";
    if (c.category === "word") return "Scopri la parola scegliendo le lettere. Gli indizi aiutano, ma gli errori fanno perdere punti.";
    if (c.category === "number") return "Indovina il numero segreto. Le indicazioni ti guideranno verso la risposta.";
    if (c.category === "reflex") return "Tocca tutti i simboli richiesti, ma non farti ingannare dai falsi bersagli!";
    return "La sorte è nelle vostre mani! Fermate la ruota e scoprite cosa vi porta.";
  }
  function challengeContent(c) {
    if (c.category === "falcon") return falconMarkup(c);
    if (c.category === "memory") return memoryMarkup(c);
    if (c.category === "quiz") return quizMarkup(c);
    if (c.category === "missing") return missingMarkup(c);
    if (c.category === "word") return wordMarkup(c);
    if (c.category === "number") return numberMarkup(c);
    if (c.category === "reflex") return reflexMarkup(c);
    return specialWheelMarkup(c);
  }

  function falconMarkup(c) {
    var positions = [[14,18],[36,14],[64,19],[85,28],[21,58],[51,48],[76,65],[41,78]];
    var html = '<div class="falcon-board">';
    for (var side = 0; side < 2; side++) {
      html += '<div class="falcon-scene" data-side="' + side + '" aria-label="Immagine ' + (side ? "destra" : "sinistra") + '">' +
        '<svg viewBox="0 0 100 90" preserveAspectRatio="none"><rect width="100" height="90" fill="#122741"/><circle cx="80" cy="17" r="10" fill="#ffd36b"/><path d="M0 50 L15 35 30 50 45 30 61 49 78 32 100 50V90H0Z" fill="#24486a"/><path d="M0 64 L20 50 40 67 61 48 82 65 100 54V90H0Z" fill="#1b3653"/>';
      for (var b = 0; b < 5; b++) {
        var bx = 5 + b * 20, bh = 18 + ((b * 13 + c.sceneIndex * 7) % 17);
        html += '<rect x="' + bx + '" y="' + (89 - bh) + '" width="12" height="' + bh + '" rx="1" fill="' + ["#34587c","#2e5275","#3a5c79","#2a4b6d","#365778"][b] + '"/>';
        html += '<rect x="' + (bx + 3) + '" y="' + (92 - bh) + '" width="2" height="3" fill="#ffd36b"/><rect x="' + (bx + 8) + '" y="' + (92 - bh) + '" width="2" height="3" fill="#ffd36b"/>';
      }
      for (var i = 0; i < positions.length; i++) {
        var p = positions[i], diff = i < c.differences, variant = (c.sceneIndex + i) % 3;
        var fill = diff && side === 1 ? ["#ff7165","#59e6af","#bb83ff"][variant] : ["#f4c76e","#91d7ff","#ffd36b"][variant];
        var radius = diff && side === 1 ? 3 + ((c.sceneIndex + i) % 3) : 2.5;
        if ((i + c.sceneIndex) % 2 === 0) html += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + radius + '" fill="' + fill + '"/>';
        else html += '<rect x="' + (p[0] - radius) + '" y="' + (p[1] - radius) + '" width="' + (radius * 2) + '" height="' + (radius * 2) + '" rx="1" fill="' + fill + '"/>';
      }
      html += '</svg><span class="scene-label">' + (side ? "B" : "A") + '</span>';
      c.found.forEach(function (index) {
        var p = positions[index];
        html += '<span class="difference-mark" style="left:' + p[0] + '%;top:' + p[1] + '%"></span>';
      });
      html += '</div>';
    }
    return html + '</div><div class="progress-bar"><span style="width:' + Math.round(c.found.length / c.differences * 100) + '%"></span></div><div class="muted-note">DIFFERENZE TROVATE: ' + c.found.length + ' / ' + c.differences + '</div>';
  }
  function memoryMarkup(c) {
    if (c.stage === "show") {
      return '<div class="memory-display" id="memory-display">' + c.sequence.map(function (index) { return symbolTile(index); }).join("") + '</div><div class="muted-note">MEMORIZZA LA SEQUENZA! <span id="memory-countdown">3</span></div>';
    }
    return '<div class="memory-display">' + c.input.map(function (index) { return symbolTile(index); }).join("") + (c.input.length < c.sequence.length ? '<span class="muted-note">?</span>' : "") + '</div><div class="symbol-row">' +
      SYMBOLS.map(function (symbol, index) { return '<button class="symbol-tile symbol-button" data-symbol="' + index + '">' + symbol + '</button>'; }).join("") +
      '</div><div class="muted-note">SEQUENZA: ' + c.input.length + ' / ' + c.sequence.length + '</div>';
  }
  function symbolTile(index) { return '<span class="symbol-tile" style="color:' + COLORS[index] + ';text-shadow:0 0 14px ' + COLORS[index] + '">' + SYMBOLS[index] + '</span>'; }
  function quizMarkup(c) {
    var question = QUESTIONS[c.questionIndex];
    return '<h3 style="font-size:clamp(19px,2vw,26px);line-height:1.4;text-align:center;margin:12px auto 20px;max-width:720px">' + question.q + '</h3><div class="choice-grid">' +
      question.a.map(function (answer, index) { return '<button class="choice-button quiz-answer" data-answer="' + index + '"><span class="choice-key">' + String.fromCharCode(65 + index) + '</span>' + escapeHtml(answer) + '</button>'; }).join("") +
      '</div>' + (state.feedback ? '<div class="feedback ' + (c.lastCorrect ? "good" : "bad") + '">' + escapeHtml(state.feedback) + '</div>' : "");
  }
  function missingMarkup(c) {
    var set = MISSING_SETS[c.sceneIndex];
    if (c.stage === "show") {
      return '<div class="missing-objects">' + set.map(function (item) { return '<div class="object-option" aria-hidden="true">' + item[0] + '<span>' + item[1] + '</span></div>'; }).join("") + '</div><div class="muted-note">OSSERVA LA SCENA…</div>';
    }
    return '<div class="missing-objects">' + set.map(function (item, index) {
      return '<button class="object-option missing-answer" data-answer="' + index + '">' + item[0] + '<span>' + item[1] + '</span></button>';
    }).join("") + '</div>';
  }
  function wordMarkup(c) {
    var item = WORDS[c.wordIndex], word = item[0];
    var html = '<div class="side-stat"><span>INDIZIO ' + Math.min(c.stage + 1, 2) + ' / 2</span><strong>' + escapeHtml(item[Math.min(c.stage + 1, 2)]) + '</strong></div><div class="word-display">';
    for (var i = 0; i < word.length; i++) html += '<span class="word-letter">' + (c.guessed.indexOf(word[i]) !== -1 ? word[i] : "&nbsp;") + '</span>';
    html += '</div><div class="letter-grid">';
    "ABCDEFGHILMNOPQRSTUVZ".split("").forEach(function (letter) {
      html += '<button class="letter-button ' + (c.guessed.indexOf(letter) !== -1 ? "used" : "") + '" data-letter="' + letter + '">' + letter + '</button>';
    });
    return html + '</div><div class="muted-note">ERRORI: ' + c.mistakes + ' • ' + Math.max(0, 5 - c.mistakes) + ' tentativi bonus</div>';
  }
  function numberMarkup(c) {
    return '<div class="number-display">' + (c.entry || "—") + '</div><div class="feedback">' + escapeHtml(c.hint) + '</div><div class="muted-note">INTERVALLO: 1 – ' + c.max + ' • TENTATIVI: ' + c.guesses + '</div><div class="number-pad">' +
      ["1","2","3","4","5","6","7","8","9","⌫","0","OK"].map(function (key) {
        return '<button class="number-key ' + (key === "OK" ? "enter-key" : "") + '" data-number="' + key + '">' + key + '</button>';
      }).join("") + '</div>';
  }
  function reflexMarkup(c) {
    return '<div class="muted-note">TOCCA SOLO: <span style="font-size:25px;color:' + COLORS[SYMBOLS.indexOf(c.targetSymbol)] + '">' + c.targetSymbol + '</span> &nbsp; • &nbsp; ' + c.hits.length + ' / ' + c.pattern.length + ' COLPITI &nbsp; • &nbsp; ERRORI ' + c.misses + '</div><div class="reflex-target">' +
      c.items.map(function (item, index) { return '<button class="tap-button ' + (c.hits.indexOf(index) !== -1 ? "hit-target" : "") + '" data-target="' + index + '" style="color:' + COLORS[SYMBOLS.indexOf(item.symbol)] + '">' + item.symbol + '</button>'; }).join("") +
      '</div>';
  }
  function specialWheelMarkup(c) {
    if (c.revealed) {
      return '<div class="result-screen"><div class="result-caption">LA RUOTA DEL DESTINO HA DECISO</div><div class="result-title">' + escapeHtml(REWARDS[c.rewardIndex].label) + '</div><div class="muted-note">EFFETTO APPLICATO AUTOMATICAMENTE</div></div>';
    }
    return '<div class="wheel-stage"><div class="wheel" id="prize-wheel"><div class="wheel-labels">' + REWARDS.map(function (reward, index) {
      return '<span style="transform:rotate(' + (index * 36 + 18) + 'deg) translateY(-' + (Math.min(window.innerWidth, window.innerHeight) * .17) + 'px) rotate(-' + (index * 36 + 18) + 'deg)">' + escapeHtml(reward.label.split(" ")[0]) + '</span>';
    }).join("") + '</div><div class="wheel-center">?</div></div><div class="spin-note">Premi e spera nel colpo grosso!</div></div><div class="action-row"><button class="primary-button" id="prize-spin">FERMA LA RUOTA ✦</button></div>';
  }

  function bindChallengeHandlers() {
    Array.prototype.forEach.call(document.querySelectorAll(".choice-button,.tap-button,.letter-button,.number-key,.object-option,.symbol-button,.primary-button"), function (button) {
      button.addEventListener("focus", function () { soundEffect("select"); });
    });
  }
  function bindFalcon() {
    Array.prototype.forEach.call(document.querySelectorAll(".falcon-scene"), function (scene) {
      scene.addEventListener("click", function (event) {
        if (state.phase !== "challenge" || state.challenge.answered) return;
        var rect = scene.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width * 100, y = (event.clientY - rect.top) / rect.height * 90;
        var positions = [[14,18],[36,14],[64,19],[85,28],[21,58],[51,48],[76,65],[41,78]];
        var closest = -1, distance = 100;
        positions.forEach(function (point, index) {
          var current = Math.sqrt(Math.pow(point[0] - x, 2) + Math.pow(point[1] - y, 2));
          if (current < distance) { distance = current; closest = index; }
        });
        if (distance > 11) { soundEffect("wrong"); showToast("Cerca! Tocca un simbolo luminoso."); return; }
        if (closest >= state.challenge.differences) {
          soundEffect("wrong"); showToast("Qui non c’è una differenza."); return;
        }
        if (state.challenge.found.indexOf(closest) !== -1) { showToast("Quella differenza è già stata trovata!"); return; }
        state.challenge.found.push(closest);
        soundEffect("correct");
        if (state.challenge.found.length >= state.challenge.differences) {
          finishChallenge(Math.round(scoreBase() * state.challenge.differences / 3), "Occhio infallibile! " + state.challenge.differences + " differenze trovate.");
        } else { saveState(); render(); }
      });
    });
  }
  function bindMemory() {
    Array.prototype.forEach.call(document.querySelectorAll(".symbol-button"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge, index = parseInt(button.getAttribute("data-symbol"), 10);
        if (c.stage !== "input" || c.answered) return;
        c.input.push(index);
        soundEffect("select");
        if (index !== c.sequence[c.input.length - 1]) {
          finishChallenge(Math.round(scoreBase() * Math.max(0, (c.input.length - 1) / c.sequence.length)), "Sequenza interrotta! Ci siete andati vicini.");
          return;
        }
        if (c.input.length === c.sequence.length) finishChallenge(Math.round(scoreBase() * 2), "Memoria da campioni! Sequenza perfetta.");
        else { saveState(); render(); }
      });
    });
  }
  function bindQuiz() {
    Array.prototype.forEach.call(document.querySelectorAll(".quiz-answer"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge;
        if (c.answered) return;
        var correct = parseInt(button.getAttribute("data-answer"), 10) === QUESTIONS[c.questionIndex].c;
        c.lastCorrect = correct;
        finishChallenge(correct ? scoreBase() : 0, (correct ? "Esatto! " : "Non proprio. ") + QUESTIONS[c.questionIndex].e, correct);
      });
    });
  }
  function bindMissing() {
    Array.prototype.forEach.call(document.querySelectorAll(".missing-answer"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge;
        if (c.answered || c.stage !== "answer") return;
        var correct = parseInt(button.getAttribute("data-answer"), 10) === c.missing;
        finishChallenge(correct ? scoreBase() : 0, correct ? "Occhio attento! Avete ritrovato l’oggetto mancante." : "Ops! Quell’oggetto era ancora nella scena.", correct);
      });
    });
  }
  function bindWord() {
    Array.prototype.forEach.call(document.querySelectorAll(".letter-button"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge, letter = button.getAttribute("data-letter"), word = WORDS[c.wordIndex][0];
        if (c.answered || c.guessed.indexOf(letter) !== -1) return;
        c.guessed.push(letter);
        if (word.indexOf(letter) === -1) {
          c.mistakes++;
          c.stage = Math.min(1, c.stage + 1);
          soundEffect("wrong");
          if (c.mistakes >= 5) finishChallenge(0, "Parola sfuggita! La risposta era " + word + ".");
          else { saveState(); render(); }
        } else {
          soundEffect("correct");
          var won = word.split("").every(function (character) { return c.guessed.indexOf(character) !== -1; });
          if (won) finishChallenge(Math.round(scoreBase() * Math.max(.35, 1 - c.mistakes * .12)), "Parola svelata: " + word + "! Bravissimi.", true);
          else { saveState(); render(); }
        }
      });
    });
  }
  function bindNumber() {
    Array.prototype.forEach.call(document.querySelectorAll(".number-key"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge, key = button.getAttribute("data-number");
        if (c.answered) return;
        if (key === "⌫") c.entry = c.entry.slice(0, -1);
        else if (key === "OK") submitNumber();
        else if (c.entry.length < 3) c.entry += key;
        if (key !== "OK") { saveState(); render(); }
      });
    });
  }
  function submitNumber() {
    var c = state.challenge, guess = parseInt(c.entry, 10);
    if (!guess || guess > c.max) { showToast("Inserisci un numero tra 1 e " + c.max + "."); return; }
    c.guesses++;
    if (guess === c.target) {
      finishChallenge(Math.round(scoreBase() * Math.max(.4, 1.5 - (c.guesses - 1) * .15)), "Numero indovinato in " + c.guesses + " " + (c.guesses === 1 ? "tentativo" : "tentativi") + "!", true);
      return;
    }
    var gap = Math.abs(guess - c.target);
    c.hint = gap <= Math.max(2, Math.round(c.max * .06)) ? "🔥 MOLTO VICINO! Il numero è " + (guess < c.target ? "più alto." : "più basso.") :
      (guess < c.target ? "Troppo basso! Il numero segreto è più alto." : "Troppo alto! Il numero segreto è più basso.");
    if (c.guesses >= 7) finishChallenge(0, "Tentativi esauriti! Il numero segreto era " + c.target + ".");
    else { soundEffect("wrong"); saveState(); render(); }
  }
  function bindReflex() {
    Array.prototype.forEach.call(document.querySelectorAll(".tap-button"), function (button) {
      button.addEventListener("click", function () {
        var c = state.challenge, index = parseInt(button.getAttribute("data-target"), 10), item = c.items[index];
        if (c.answered || c.hits.indexOf(index) !== -1) return;
        if (!item.target) {
          c.misses++;
          button.classList.add("hit-wrong");
          soundEffect("wrong");
          if (c.misses >= 5) finishChallenge(0, "Troppi falsi allarmi! Serve un po’ più di mira.");
          else { saveState(); }
          return;
        }
        c.hits.push(index);
        soundEffect("select");
        if (c.hits.length >= c.pattern.length) {
          var speedBonus = Math.max(0, Math.round((timeLeft() / state.config.seconds) * scoreBase()));
          finishChallenge(scoreBase() + speedBonus, "Riflessi fulminei! Bersagli centrati: " + c.hits.length + ".", true);
        } else { saveState(); render(); }
      });
    });
  }
  function bindSpecialWheel() {
    var button = document.getElementById("prize-spin");
    if (!button) return;
    button.addEventListener("click", function () {
      var c = state.challenge;
      if (c.rolling || c.answered) return;
      c.rolling = true;
      button.disabled = true;
      soundEffect("spin");
      var wheel = document.getElementById("prize-wheel");
      wheel.style.transform = "rotate(" + (360 * 6 + (360 - c.rewardIndex * 36 - 18)) + "deg)";
      saveState();
      window.setTimeout(function () {
        if (state.phase !== "challenge" || state.challenge.category !== "wheel") return;
        c.revealed = true;
        var reward = REWARDS[c.rewardIndex], points = 0, description = reward.label;
        if (reward.type === "points") points = reward.value;
        if (reward.type === "steal") {
          var opponent = 1 - state.turn;
          state.scores[opponent] = Math.max(0, state.scores[opponent] - reward.value);
          animateScore(opponent, -reward.value);
          description = "Bottino rubato: " + reward.value + " punti sottratti agli avversari!";
        }
        if (reward.type === "double") {
          state.doubleNext[state.turn] = true;
          description = "Bonus ×2 attivo sulla prossima prova di questa squadra!";
        }
        finishChallenge(points, description, points > 0, true);
      }, 3200);
    });
  }

  function runMemoryReveal() {
    var count = 3;
    var target = document.getElementById("memory-countdown");
    var challengeRef = state.challenge;
    var reveal = setInterval(function () {
      if (state.phase !== "challenge" || state.challenge !== challengeRef || challengeRef.stage !== "show") { clearInterval(reveal); return; }
      count--;
      if (target) target.textContent = count > 0 ? count : "VIA!";
      soundEffect("count");
      if (count <= 0) {
        clearInterval(reveal);
        challengeRef.stage = "input";
        saveState();
        render();
      }
    }, 1000);
  }
  function runMissingReveal() {
    var challengeRef = state.challenge;
    window.setTimeout(function () {
      if (state.phase !== "challenge" || state.challenge !== challengeRef || challengeRef.stage !== "show") return;
      challengeRef.stage = "answer";
      saveState();
      render();
    }, Math.min(3300, Math.max(1800, state.config.seconds * 100)));
  }

  function finishChallenge(points, message, success, directReward) {
    if (state.phase !== "challenge" || state.challenge.answered) return;
    state.challenge.answered = true;
    state.challenge.points = points;
    state.feedback = message || (success ? "Prova completata!" : "Tempo scaduto!");
    if (state.playoff) {
      state.playoffAnswered[state.turn] = true;
      state.challenge.points = success ? 1 : 0;
      if (success) state.scores[state.turn] += 1;
    } else {
      if (points) state.scores[state.turn] = Math.max(0, state.scores[state.turn] + points);
      if (!(state.challenge.category === "wheel" && REWARDS[state.challenge.rewardIndex].type === "double")) state.doubleNext[state.turn] = false;
    }
    state.phase = "result";
    state.phaseDeadline = 0;
    saveState();
    if (points > 0 || success) soundEffect("points"); else soundEffect("wrong");
    if (points) animateScore(state.turn, points);
    render();
    if (!directReward && points >= 150) burstAtCenter();
  }
  function animateScore(index, delta) {
    setTimeout(function () {
      var element = document.getElementById("score-team-" + index);
      if (!element) return;
      element.classList.remove("bump", "drop");
      void element.offsetWidth;
      element.classList.add(delta < 0 ? "drop" : "bump");
      if (delta > 0) burstAtElement(element);
    }, 40);
  }
  function renderResult() {
    var points = state.challenge ? state.challenge.points : 0;
    var css = escapeClass(state.turn);
    app.innerHTML = '<section class="screen">' + scoreboardMarkup() +
      '<div class="game-layout"><section class="game-card result-screen"><div class="result-caption">' + (state.playoff ? "PUNTO SPAREGGIO" : "RIEPILOGO DEL TURNO") + '</div>' +
      '<div class="result-score ' + (points < 0 ? "bad" : "") + '">' + (points > 0 ? "+" : "") + points + '</div><div class="result-caption">PUNTI ' + (points < 0 ? "PERSI" : "CONQUISTATI") + '</div>' +
      '<h2 class="result-title">' + escapeHtml(teamName(state.turn)) + '</h2><div class="feedback ' + (points > 0 ? "good" : (state.challenge && state.challenge.lastCorrect === false ? "bad" : "")) + '">' + escapeHtml(state.feedback) + '</div>' +
      '<div class="action-row"><button class="primary-button" id="continue-button">PROSSIMA SQUADRA →</button></div></section>' +
      '<div class="side-panel"><div class="side-box"><div class="side-title">TOTALE AGGIORNATO</div><div class="side-stat"><span>' + escapeHtml(teamName(0)) + '</span><strong>' + state.scores[0] + '</strong></div><div class="side-stat"><span>' + escapeHtml(teamName(1)) + '</span><strong>' + state.scores[1] + '</strong></div><div class="side-stat"><span>Differenza</span><strong>' + Math.abs(state.scores[0] - state.scores[1]) + '</strong></div></div>' +
      '<div class="side-box"><div class="side-title">LA SFIDA CONTINUA</div><div class="side-rule">Ogni turno cambia la squadra in gara. Chi conquisterà l’ultima parola?</div></div></div></div></section>';
    document.getElementById("continue-button").addEventListener("click", advanceTurn);
  }
  function advanceTurn() {
    if (state.phase !== "result") return;
    if (state.playoff) {
      if (state.playoffAnswered[0] && state.playoffAnswered[1] && state.scores[0] !== state.scores[1]) { showFinal(); return; }
      state.turn = 1 - state.turn;
      state.playoffAnswered[state.turn] = false;
      state.phase = "spin";
      announceTurn();
      return;
    }
    state.roundsPlayed++;
    if (state.roundsPlayed >= state.config.turns) {
      if (state.scores[0] === state.scores[1]) {
        state.playoff = true;
        state.playoffAnswered = [false, false];
        state.turn = 0;
        showToast("Parità! Si parte con lo spareggio.");
        state.phase = "spin";
        state.bag = ["quiz"];
        announceTurn();
        return;
      }
      showFinal();
      return;
    }
    state.turn = state.roundsPlayed % 2;
    state.phase = "spin";
    soundEffect("pass");
    saveState();
    announceTurn();
  }
  function showFinal() {
    state.phase = "final";
    state.phaseDeadline = 0;
    saveState();
    soundEffect("win");
    render();
    dropConfetti();
  }
  function renderFinal() {
    var winner = state.scores[0] === state.scores[1] ? -1 : (state.scores[0] > state.scores[1] ? 0 : 1);
    var title = winner === -1 ? "PARITÀ!" : "CAMPIONI!";
    var winnerText = winner === -1 ? "L’arena ha due regine e due re!" : teamName(winner) + " DOMINA L’ARENA";
    app.innerHTML = '<section class="screen final-screen"><div class="eyebrow">LA SFIDA È TERMINATA</div><h1 class="result-title">' + title + '</h1><div class="winner-name">' + escapeHtml(winnerText) + '</div>' +
      '<div class="final-scores"><div class="final-score blue"><strong>◆ ' + escapeHtml(teamName(0)) + '</strong><span>' + state.scores[0] + '</span></div><div class="final-score red"><strong>' + escapeHtml(teamName(1)) + ' ◈</strong><span>' + state.scores[1] + '</span></div></div>' +
      '<div class="eyebrow">IL PUBBLICO DELL’ARENA VI SALUTA!</div><div class="action-row"><button class="primary-button" id="new-game">NUOVA PARTITA</button><button class="secondary-button" id="rematch">RIVINCITA</button><button class="secondary-button" id="edit-teams">MODIFICA SQUADRE</button></div></section>';
    document.getElementById("new-game").addEventListener("click", function () { state = defaultState(); saveState(); render(); });
    document.getElementById("rematch").addEventListener("click", function () {
      var config = state.config;
      state = defaultState(); state.config = config; state.phase = "spin"; saveState(); announceTurn();
    });
    document.getElementById("edit-teams").addEventListener("click", function () {
      var config = state.config; state = defaultState(); state.config.teams = config.teams; state.config.sound = config.sound; saveState(); render();
    });
  }

  function timeLeft() { return Math.max(0, Math.ceil((state.phaseDeadline - Date.now()) / 1000)); }
  function startTimer() {
    timerHandle = setInterval(function () {
      if (!state || state.phase !== "challenge" || !state.challenge || state.challenge.answered) return;
      var seconds = timeLeft(), element = document.getElementById("timer");
      if (element) { element.textContent = seconds; element.classList.toggle("urgent", seconds <= 5); }
      if (seconds <= 5 && seconds > 0) soundEffect("count");
      if (seconds <= 0) {
        if (state.challenge.category === "falcon" && state.challenge.found.length) {
          finishChallenge(Math.round(scoreBase() * state.challenge.found.length / state.challenge.differences), "Tempo! Avete trovato " + state.challenge.found.length + " differenze.");
        } else if (state.challenge.category === "reflex" && state.challenge.hits.length) {
          finishChallenge(Math.round(scoreBase() * state.challenge.hits.length / state.challenge.pattern.length), "Tempo scaduto! Buoni riflessi, ma non abbastanza in fretta.");
        } else finishChallenge(0, "Tempo scaduto! La prossima volta tenete d’occhio il cronometro.");
      }
    }, 350);
  }

  function attachCommonHandlers() {
    document.getElementById("sound-toggle").onclick = function () {
      initAudio();
      state.mute = !state.mute; saveState(); updateSoundButton();
      if (!state.mute) soundEffect("select");
    };
    document.getElementById("restart-button").onclick = restartGame;
    document.getElementById("home-brand").onclick = function (event) {
      event.preventDefault();
      if (state.phase !== "setup") restartGame();
    };
  }
  function restartGame() {
    if (state.phase !== "setup" && !window.confirm("Ricominciare la partita? I punteggi attuali verranno azzerati.")) return;
    var config = state.config;
    state = defaultState();
    state.config = config;
    saveState();
    render();
  }

  function handleKeyboard(event) {
    initAudio();
    var key = event.key && event.key !== "Unidentified" ? event.key : event.keyCode;
    if (key === "Escape" || key === "Backspace" || key === 461 || key === "BrowserBack") {
      if (event.target && event.target.tagName === "INPUT") return;
      event.preventDefault();
      if (state.phase === "result") advanceTurn();
      else if (state.phase === "spin" && !state.spinning) restartGame();
      return;
    }
    if (key === "Enter" || key === 13) {
      if (document.activeElement && document.activeElement.tagName === "BUTTON") return;
      var first = app.querySelector("button, input");
      if (first) { first.focus(); event.preventDefault(); }
    }
    if (key === "ArrowUp" || key === "ArrowDown" || key === "ArrowLeft" || key === "ArrowRight") {
      if (event.target && event.target.tagName === "INPUT") return;
      event.preventDefault();
      moveFocus(key);
    }
  }
  function moveFocus(key) {
    var candidates = Array.prototype.slice.call(app.querySelectorAll("button:not(:disabled),input"));
    if (!candidates.length) return;
    var current = document.activeElement, index = candidates.indexOf(current);
    if (index < 0) { candidates[0].focus(); return; }
    var rect = current.getBoundingClientRect(), cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    var dx = key === "ArrowLeft" ? -1 : (key === "ArrowRight" ? 1 : 0);
    var dy = key === "ArrowUp" ? -1 : (key === "ArrowDown" ? 1 : 0);
    var best = -1, bestScore = Infinity;
    candidates.forEach(function (candidate, candidateIndex) {
      if (candidateIndex === index) return;
      var box = candidate.getBoundingClientRect(), x = box.left + box.width / 2, y = box.top + box.height / 2;
      var primary = dx ? (x - cx) * dx : (y - cy) * dy;
      if (primary <= 3) return;
      var cross = dx ? Math.abs(y - cy) : Math.abs(x - cx);
      var score = primary + cross * 2.4;
      if (score < bestScore) { bestScore = score; best = candidateIndex; }
    });
    if (best < 0) best = (index + (dx > 0 || dy > 0 ? 1 : -1) + candidates.length) % candidates.length;
    candidates[best].focus();
  }
  document.addEventListener("keydown", handleKeyboard);
  document.addEventListener("mousedown", initAudio);
  document.addEventListener("touchstart", initAudio);
  window.addEventListener("beforeunload", saveState);
  window.addEventListener("resize", resizeCanvas);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && state) saveState();
    else if (!document.hidden && state && state.phase === "challenge" && timeLeft() <= 0) {
      finishChallenge(0, "Il tempo è scaduto mentre eravate via!");
    }
  });
  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./service-worker.js").then(function () {
        // The cache is an optional offline enhancement; the game has no remote dependencies.
      }, function (error) {
        if (window.console && window.console.warn) window.console.warn("Cache offline non disponibile:", error);
      });
    });
  }

  function burstAtCenter() {
    var box = app.getBoundingClientRect();
    createBurst(box.left + box.width / 2, box.top + box.height / 2);
  }
  function burstAtElement(element) {
    var box = element.getBoundingClientRect();
    createBurst(box.left + box.width / 2, box.top + box.height / 2);
  }
  function createBurst(x, y) {
    for (var i = 0; i < 32; i++) {
      var angle = Math.random() * Math.PI * 2, speed = 1.4 + Math.random() * 4;
      particles.push({ x: x, y: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, color: COLORS[rand(COLORS.length)], size: 2 + Math.random() * 3 });
    }
    if (!particleFrame) particleFrame = window.requestAnimationFrame(animateParticles);
  }
  function resizeCanvas() {
    var canvas = document.getElementById("particles");
    var scale = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(window.innerWidth * scale));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * scale));
    canvas.style.width = window.innerWidth + "px"; canvas.style.height = window.innerHeight + "px";
    particleContext.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function animateParticles() {
    var width = window.innerWidth, height = window.innerHeight;
    particleContext.clearRect(0, 0, width, height);
    for (var i = particles.length - 1; i >= 0; i--) {
      var particle = particles[i];
      particle.x += particle.vx; particle.y += particle.vy; particle.vy += .055; particle.life -= .014;
      if (particle.life <= 0 || particle.y > height + 15) { particles.splice(i, 1); continue; }
      particleContext.globalAlpha = Math.min(1, particle.life);
      particleContext.fillStyle = particle.color;
      particleContext.fillRect(particle.x, particle.y, particle.size, particle.size);
    }
    particleContext.globalAlpha = 1;
    if (particles.length) particleFrame = window.requestAnimationFrame(animateParticles);
    else particleFrame = 0;
  }
  function dropConfetti() {
    var colors = ["#45c7ff", "#ff735d", "#ffd36b", "#9a72ff", "#55e3a4"];
    for (var i = 0; i < 95; i++) {
      var piece = document.createElement("i");
      piece.className = "confetti";
      piece.style.left = Math.random() * 100 + "vw";
      piece.style.backgroundColor = colors[rand(colors.length)];
      piece.style.animationDelay = Math.random() * 2 + "s";
      piece.style.animationDuration = (3 + Math.random() * 2) + "s";
      document.body.appendChild(piece);
      window.setTimeout((function (element) { return function () { if (element.parentNode) element.parentNode.removeChild(element); }; })(piece), 5500);
    }
  }

  state = loadState();
  resizeCanvas();
  render();
  if (state.phase === "spin") {
    if (state.spinning) { state.spinning = false; state.phase = "spin"; saveState(); }
    announceTurn();
  } else if (state.phase === "final") dropConfetti();
  else if (state.phase === "challenge" && state.challenge.category === "memory" && state.challenge.stage === "show") runMemoryReveal();
  else if (state.phase === "challenge" && state.challenge.category === "missing" && state.challenge.stage === "show") runMissingReveal();
  else if (state.phase === "challenge" && timeLeft() <= 0) finishChallenge(0, "Il tempo è scaduto durante il ripristino della partita.");
  else if (state.phase !== "setup") showToast("Partita ripristinata.");
}());
