/**
 * Jõulukuldvillak — Mänguloogika (puhas staatiline JS GitHub Pagesi jaoks)
 */
(function () {
  "use strict";

  const STORAGE_KEY_STATE = "joulukuldvillak_state_v1";
  const STORAGE_KEY_CUSTOM_DATA = "joulukuldvillak_custom_questions_v1";
  const STORAGE_KEY_CUSTOM_SETS = "joulukuldvillak_custom_sets_v2";

  const DEFAULT_TEAM_NAMES = [
    "Päkapikud",
    "Piparkoogid",
    "Põhjapõdrad",
    "Jõulutähed",
    "Kuuseoksad",
    "Aisakellad"
  ];

  // =========================================================================
  // Web Audio helid
  // =========================================================================
  const SoundFX = {
    ctx: null,
    enabled: true,

    init() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    },

    playTone(freq, duration, type = "sine", startTimeOffset = 0, gainVal = 0.1) {
      if (!this.enabled) return;
      try {
        this.init();
        if (!this.ctx) return;
        const now = this.ctx.currentTime + startTimeOffset;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {}
    },

    tileOpen() {
      this.playTone(587.33, 0.12, "triangle", 0, 0.08);
    },

    dailyDouble() {
      const notes = [440, 554.37, 659.25, 880];
      notes.forEach((n, idx) => this.playTone(n, 0.18, "triangle", idx * 0.08, 0.11));
    },

    correct() {
      this.playTone(523.25, 0.12, "sine", 0, 0.1);
      this.playTone(659.25, 0.22, "sine", 0.09, 0.11);
    },

    wrong() {
      this.playTone(196, 0.24, "sawtooth", 0, 0.07);
    },

    timeUp() {
      this.playTone(293.66, 0.15, "square", 0, 0.06);
      this.playTone(293.66, 0.15, "square", 0.19, 0.06);
      this.playTone(220, 0.32, "square", 0.38, 0.07);
    }
  };

  // =========================================================================
  // Olek & Küsimustekomplektid
  // =========================================================================
  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getBaseSets() {
    if (Array.isArray(window.QUESTION_SETS) && window.QUESTION_SETS.length > 0) {
      return cloneDeep(window.QUESTION_SETS);
    }
    return [
      Object.assign(
        { id: "komplekt-1", name: "1. Pühadeõhtu", difficulty: "Mõõdukas", description: "" },
        cloneDeep(window.DEFAULT_GAME_DATA)
      )
    ];
  }

  function loadQuestionSets() {
    const base = getBaseSets();
    try {
      const savedRaw = localStorage.getItem(STORAGE_KEY_CUSTOM_SETS);
      if (savedRaw) {
        const savedMap = JSON.parse(savedRaw);
        if (savedMap && typeof savedMap === "object") {
          return base.map((s) => {
            const custom = savedMap[s.id];
            if (custom && Array.isArray(custom.categories) && custom.finalJeopardy) {
              return Object.assign({}, s, custom);
            }
            return s;
          });
        }
      }
    } catch (_) {}
    return base;
  }

  let questionSets = loadQuestionSets();

  function getQuestionSetById(setId) {
    return questionSets.find((s) => s.id === setId) || questionSets[0];
  }

  let gameData = questionSets[0];
  let state = loadOrCreateDefaultState();
  syncActiveGameData();

  let activeQuestion = null;
  let timerInterval = null;
  let timerRemaining = 30;
  let timerRunning = false;

  let finalStage = null;
  let editorSetsDraft = null;
  let editorSetId = null;
  let editorSelectedTab = 0;

  function syncActiveGameData() {
    gameData = getQuestionSetById(state.questionSetId);
    state.questionSetId = gameData.id;
  }

  function pickDailyDoubles(catCount, rowCount) {
    const chosenCats = [];
    while (chosenCats.length < Math.min(2, catCount)) {
      const c = Math.floor(Math.random() * catCount);
      if (!chosenCats.includes(c)) chosenCats.push(c);
    }
    return chosenCats.map((c) => {
      const minRow = rowCount > 1 ? 1 : 0;
      const r = minRow + Math.floor(Math.random() * (rowCount - minRow));
      return `${c}-${r}`;
    });
  }

  function createFreshState(options = {}) {
    const chosenSet = getQuestionSetById(options.questionSetId || questionSets[0].id);
    const teamNames = options.teamNames || ["Päkapikud", "Piparkoogid", "Põhjapõdrad"];
    const enableDailyDouble = options.enableDailyDouble !== undefined ? options.enableDailyDouble : true;
    const enableTimer = options.enableTimer !== undefined ? options.enableTimer : true;
    const timerSeconds = options.timerSeconds || 30;
    const enableSound = options.enableSound !== undefined ? options.enableSound : true;

    const catCount = chosenSet.categories.length;
    const rowCount = chosenSet.categories[0]?.questions.length || 5;

    return {
      started: Boolean(options.started),
      questionSetId: chosenSet.id,
      teams: teamNames.map((name, idx) => ({
        id: `team-${idx + 1}`,
        name: name.trim() || `Võistkond ${idx + 1}`,
        score: 0
      })),
      activeTeamIdx: 0,
      usedTiles: {},
      dailyDoubles: enableDailyDouble ? pickDailyDoubles(catCount, rowCount) : [],
      settings: {
        enableDailyDouble,
        enableTimer,
        timerSeconds,
        enableSound
      }
    };
  }

  function loadOrCreateDefaultState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_STATE);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.teams) && parsed.teams.length >= 1 && parsed.settings) {
          if (!parsed.questionSetId) {
            parsed.questionSetId = questionSets[0].id;
          }
          return parsed;
        }
      }
    } catch (_) {}
    return createFreshState({ started: false });
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(state));
    } catch (_) {}
  }

  // =========================================================================
  // DOM viited
  // =========================================================================
  const els = {};

  function cacheElements() {
    els.boardGrid = document.getElementById("board-grid");
    els.teamsTrack = document.getElementById("teams-track");
    els.progressTag = document.getElementById("progress-tag");
    els.activeSetBtn = document.getElementById("btn-active-set");
    els.soundToggleBtn = document.getElementById("btn-toggle-sound");
    els.openFinalBtn = document.getElementById("btn-open-final");
    els.openSetupBtn = document.getElementById("btn-open-setup");
    els.openEditorBtn = document.getElementById("btn-open-editor");

    els.setupModal = document.getElementById("setup-modal");
    els.setupSetsGrid = document.getElementById("setup-sets-grid");
    els.setupTeamsGrid = document.getElementById("setup-teams-grid");
    els.addTeamBtn = document.getElementById("btn-add-team");
    els.optDailyDouble = document.getElementById("opt-daily-double");
    els.optTimer = document.getElementById("opt-timer");
    els.optSound = document.getElementById("opt-sound");
    els.startGameBtn = document.getElementById("btn-start-game");
    els.resumeGameBtn = document.getElementById("btn-resume-game");

    els.questionModal = document.getElementById("question-modal");
    els.qCategory = document.getElementById("q-category");
    els.qPoints = document.getElementById("q-points");
    els.qSpecialBadge = document.getElementById("q-special-badge");
    els.qTimerControl = document.getElementById("q-timer-control");
    els.qTimerReadout = document.getElementById("q-timer-readout");
    els.qTimerToggleBtn = document.getElementById("btn-timer-toggle");

    els.qWagerStage = document.getElementById("q-wager-stage");
    els.qWagerTeamName = document.getElementById("q-wager-team-name");
    els.qWagerRangeHint = document.getElementById("q-wager-range-hint");
    els.qWagerInput = document.getElementById("q-wager-input");
    els.qLockWagerBtn = document.getElementById("btn-lock-wager");

    els.qClueStage = document.getElementById("q-clue-stage");
    els.qClueText = document.getElementById("q-clue-text");
    els.qShowAnswerBtn = document.getElementById("btn-show-answer");
    els.qAnswerBox = document.getElementById("q-answer-box");
    els.qAnswerText = document.getElementById("q-answer-text");
    els.qAnswerNote = document.getElementById("q-answer-note");

    els.qScoringSection = document.getElementById("q-scoring-section");
    els.qScoringGrid = document.getElementById("q-scoring-grid");
    els.qCancelTileBtn = document.getElementById("btn-cancel-tile");
    els.qFinishNoWinnerBtn = document.getElementById("btn-finish-no-winner");

    els.finalModal = document.getElementById("final-modal");
    els.finalBody = document.getElementById("final-modal-body");

    els.editorModal = document.getElementById("editor-modal");
    els.editorSetSelect = document.getElementById("editor-set-select");
    els.editorTabs = document.getElementById("editor-tabs");
    els.editorContent = document.getElementById("editor-content");
    els.editorSaveBtn = document.getElementById("btn-editor-save");
    els.editorExportBtn = document.getElementById("btn-editor-export");
    els.editorResetBtn = document.getElementById("btn-editor-reset");
    els.editorCloseBtn = document.getElementById("btn-editor-close");
  }

  // =========================================================================
  // Mängulaud & puldid
  // =========================================================================
  function getTotalTilesCount() {
    return gameData.categories.reduce((acc, cat) => acc + cat.questions.length, 0);
  }

  function getUsedTilesCount() {
    return Object.keys(state.usedTiles).length;
  }

  function renderTopControls() {
    const used = getUsedTilesCount();
    const total = getTotalTilesCount();
    els.progressTag.textContent = `${used}/${total}`;
    if (els.activeSetBtn) {
      els.activeSetBtn.textContent = gameData.name || "1. Pühadeõhtu";
    }

    SoundFX.enabled = Boolean(state.settings.enableSound);
    els.soundToggleBtn.setAttribute("aria-pressed", String(SoundFX.enabled));
    const soundLabel = els.soundToggleBtn.querySelector(".sound-state-label");
    if (soundLabel) {
      soundLabel.textContent = SoundFX.enabled ? "sees" : "väljas";
    }

    els.openFinalBtn.classList.toggle("is-highlighted", used === total && total > 0);
  }

  function renderBoard() {
    const categories = gameData.categories;
    const colCount = categories.length;
    const rowCount = categories[0]?.questions.length || 5;

    els.boardGrid.style.gridTemplateColumns = `repeat(${colCount}, minmax(140px, 1fr))`;
    els.boardGrid.style.gridTemplateRows = `minmax(72px, auto) repeat(${rowCount}, minmax(64px, 1fr))`;
    els.boardGrid.innerHTML = "";

    categories.forEach((cat) => {
      const cell = document.createElement("div");
      cell.className = "category-cell";
      const h2 = document.createElement("h2");
      h2.className = "category-title";
      h2.textContent = cat.title;
      cell.appendChild(h2);
      els.boardGrid.appendChild(cell);
    });

    for (let qIdx = 0; qIdx < rowCount; qIdx++) {
      for (let catIdx = 0; catIdx < colCount; catIdx++) {
        const q = categories[catIdx].questions[qIdx];
        if (!q) continue;
        const key = `${catIdx}-${qIdx}`;
        const isUsed = Boolean(state.usedTiles[key]);

        const btn = document.createElement("button");
        btn.type = "button";
        btn.id = `tile-${catIdx}-${qIdx}`;
        btn.className = `tile-btn${isUsed ? " is-used" : ""}`;
        btn.setAttribute(
          "aria-label",
          `${categories[catIdx].title}, ${q.points}${isUsed ? " (mängitud)" : ""}`
        );

        if (!isUsed) {
          const ptsSpan = document.createElement("span");
          ptsSpan.className = "tile-points";
          ptsSpan.textContent = String(q.points);
          btn.appendChild(ptsSpan);
          btn.addEventListener("click", () => openQuestionTile(catIdx, qIdx));
        } else {
          btn.title = "Shift + klõps uuesti avamiseks";
          btn.addEventListener("click", (e) => {
            if (e.shiftKey) openQuestionTile(catIdx, qIdx, true);
          });
        }

        els.boardGrid.appendChild(btn);
      }
    }
  }

  function renderScoreboard() {
    els.teamsTrack.innerHTML = "";
    state.teams.forEach((team, idx) => {
      const isActive = idx === state.activeTeamIdx;
      const lectern = document.createElement("div");
      lectern.className = `lectern${isActive ? " is-active" : ""}`;
      lectern.id = `scoreboard-team-${idx}`;
      lectern.title = isActive ? "Valib küsimuse" : "Klõpsa, et anda valimisjärg";

      lectern.addEventListener("click", (e) => {
        if (e.target.closest(".nudge-btn")) return;
        state.activeTeamIdx = idx;
        saveState();
        renderScoreboard();
      });

      const nameEl = document.createElement("div");
      nameEl.className = "lectern-name";
      nameEl.textContent = team.name;

      const rightWrap = document.createElement("div");
      rightWrap.className = "lectern-right";

      const nudges = document.createElement("div");
      nudges.className = "lectern-nudges";

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "nudge-btn";
      minusBtn.textContent = "−";
      minusBtn.title = "−100";
      minusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        team.score -= 100;
        saveState();
        renderScoreboard();
      });

      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "nudge-btn";
      plusBtn.textContent = "+";
      plusBtn.title = "+100";
      plusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        team.score += 100;
        saveState();
        renderScoreboard();
      });

      nudges.appendChild(minusBtn);
      nudges.appendChild(plusBtn);

      const scoreEl = document.createElement("div");
      scoreEl.className = `lectern-score${team.score < 0 ? " is-negative" : ""}`;
      scoreEl.textContent = String(team.score);

      rightWrap.appendChild(nudges);
      rightWrap.appendChild(scoreEl);

      lectern.appendChild(nameEl);
      lectern.appendChild(rightWrap);
      els.teamsTrack.appendChild(lectern);
    });
  }

  function renderAll() {
    renderTopControls();
    renderBoard();
    renderScoreboard();
  }

  // =========================================================================
  // Taimer
  // =========================================================================
  function stopQuestionTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
    updateTimerUI();
  }

  function startQuestionTimer(seconds) {
    stopQuestionTimer();
    timerRemaining = seconds || state.settings.timerSeconds || 30;
    timerRunning = true;
    updateTimerUI();

    timerInterval = setInterval(() => {
      timerRemaining -= 0.25;
      if (timerRemaining <= 0) {
        timerRemaining = 0;
        stopQuestionTimer();
        SoundFX.timeUp();
      }
      updateTimerUI();
    }, 250);
  }

  function toggleQuestionTimer() {
    const total = state.settings.timerSeconds || 30;
    if (timerRunning) {
      stopQuestionTimer();
    } else {
      if (timerRemaining <= 0) timerRemaining = total;
      timerRunning = true;
      timerInterval = setInterval(() => {
        timerRemaining -= 0.25;
        if (timerRemaining <= 0) {
          timerRemaining = 0;
          stopQuestionTimer();
          SoundFX.timeUp();
        }
        updateTimerUI();
      }, 250);
      updateTimerUI();
    }
  }

  function updateTimerUI() {
    const ceilSec = Math.ceil(timerRemaining);
    if (els.qTimerReadout) {
      els.qTimerReadout.textContent = timerRunning ? String(ceilSec) : `${ceilSec} ⏸`;
    }
    els.qTimerControl.classList.toggle("is-urgent", ceilSec <= 7);
  }

  // =========================================================================
  // Küsimuse vaade & Hõbevillak
  // =========================================================================
  function openQuestionTile(catIdx, qIdx, isReplay = false) {
    const category = gameData.categories[catIdx];
    const question = category.questions[qIdx];
    const key = `${catIdx}-${qIdx}`;
    const isDailyDouble = !isReplay && state.dailyDoubles.includes(key);

    activeQuestion = {
      catIdx,
      qIdx,
      key,
      categoryTitle: category.title,
      question,
      isDailyDouble,
      wagerLocked: !isDailyDouble,
      effectivePoints: question.points,
      answerShown: false,
      previousActiveTeamIdx: state.activeTeamIdx,
      verdicts: {}
    };

    els.qCategory.textContent = category.title;
    els.qPoints.textContent = String(question.points);
    els.qSpecialBadge.hidden = !isDailyDouble;

    els.qAnswerBox.hidden = true;
    els.qShowAnswerBtn.hidden = false;
    els.qScoringSection.hidden = true;

    const showTimer = Boolean(state.settings.enableTimer);
    els.qTimerControl.hidden = !showTimer || isDailyDouble;

    if (isDailyDouble) {
      SoundFX.dailyDouble();
      const activeTeam = state.teams[state.activeTeamIdx] || state.teams[0];
      const maxWager = Math.max(activeTeam.score, 500);
      const minWager = 50;

      els.qWagerTeamName.textContent = activeTeam.name;
      els.qWagerRangeHint.textContent = `Panus ${minWager}–${maxWager} (punktiseis ${activeTeam.score})`;
      els.qWagerInput.min = String(minWager);
      els.qWagerInput.max = String(maxWager);
      els.qWagerInput.step = "50";
      els.qWagerInput.value = String(Math.min(question.points, maxWager));

      els.qWagerStage.hidden = false;
      els.qClueStage.hidden = true;
      stopQuestionTimer();
    } else {
      SoundFX.tileOpen();
      showClueStage();
    }

    els.questionModal.hidden = false;
  }

  function lockDailyDoubleWager() {
    if (!activeQuestion) return;
    const activeTeam = state.teams[state.activeTeamIdx] || state.teams[0];
    const maxWager = Math.max(activeTeam.score, 500);
    const minWager = 50;
    let val = parseInt(els.qWagerInput.value, 10);
    if (Number.isNaN(val)) val = activeQuestion.question.points;
    val = Math.max(minWager, Math.min(maxWager, val));

    activeQuestion.effectivePoints = val;
    activeQuestion.wagerLocked = true;
    els.qPoints.textContent = String(val);

    showClueStage();
  }

  function showClueStage() {
    if (!activeQuestion) return;
    els.qWagerStage.hidden = true;
    els.qClueStage.hidden = false;
    els.qClueText.textContent = activeQuestion.question.clue;
    els.qAnswerText.textContent = activeQuestion.question.answer;
    els.qAnswerNote.textContent = activeQuestion.question.note || "";
    els.qAnswerNote.hidden = !activeQuestion.question.note;

    const showTimer = Boolean(state.settings.enableTimer);
    els.qTimerControl.hidden = !showTimer;

    if (showTimer) {
      startQuestionTimer(state.settings.timerSeconds || 30);
    }
  }

  function revealAnswer() {
    if (!activeQuestion) return;
    stopQuestionTimer();
    activeQuestion.answerShown = true;
    els.qShowAnswerBtn.hidden = true;
    els.qAnswerBox.hidden = false;
    els.qScoringSection.hidden = false;
    renderQuestionScoringGrid();
  }

  function applyTeamQuestionVerdict(idx, clickedVerdict) {
    if (!activeQuestion) return;
    const pts = activeQuestion.effectivePoints;
    const team = state.teams[idx];
    if (!team) return;

    const prevVerdict = activeQuestion.verdicts[idx] || null;
    const nextVerdict = prevVerdict === clickedVerdict ? null : clickedVerdict;

    if (prevVerdict === "correct") team.score -= pts;
    if (prevVerdict === "wrong") team.score += pts;

    if (nextVerdict === "correct") {
      team.score += pts;
      SoundFX.correct();
    } else if (nextVerdict === "wrong") {
      team.score -= pts;
      SoundFX.wrong();
    }

    activeQuestion.verdicts[idx] = nextVerdict;

    // Keep board control with the first team marked correct, or restore original chooser
    const firstCorrectIdx = state.teams.findIndex((_, tIdx) => activeQuestion.verdicts[tIdx] === "correct");
    state.activeTeamIdx =
      firstCorrectIdx !== -1 ? firstCorrectIdx : activeQuestion.previousActiveTeamIdx;

    saveState();
    renderScoreboard();
    renderQuestionScoringGrid();
  }

  function renderQuestionScoringGrid() {
    if (!activeQuestion) return;
    const pts = activeQuestion.effectivePoints;
    els.qScoringGrid.innerHTML = "";

    const hasAnyVerdict = Object.values(activeQuestion.verdicts).some(Boolean);
    els.qFinishNoWinnerBtn.textContent = hasAnyVerdict ? "Valmis" : "Keegi ei vastanud";
    els.qFinishNoWinnerBtn.classList.toggle("btn-primary", hasAnyVerdict);
    els.qFinishNoWinnerBtn.classList.toggle("btn-quiet", !hasAnyVerdict);

    state.teams.forEach((team, idx) => {
      const verdict = activeQuestion.verdicts[idx] || null;
      const unit = document.createElement("div");
      unit.className = `score-judge-unit${verdict ? " has-verdict" : ""}`;

      const nameEl = document.createElement("span");
      nameEl.className = "judge-team-name";
      nameEl.textContent = team.name;

      const scoreEl = document.createElement("span");
      scoreEl.className = "judge-team-score";
      scoreEl.textContent = String(team.score);

      const btns = document.createElement("div");
      btns.className = "judge-btns";

      const wrongBtn = document.createElement("button");
      wrongBtn.type = "button";
      wrongBtn.className = `judge-btn judge-btn--minus${verdict === "wrong" ? " is-selected" : ""}${verdict === "correct" ? " is-muted" : ""}`;
      wrongBtn.textContent = `−${pts}`;
      wrongBtn.title = verdict === "wrong" ? "Tühista miinuspunktid" : `Lahuta ${pts} punkti`;
      wrongBtn.addEventListener("click", () => applyTeamQuestionVerdict(idx, "wrong"));

      const correctBtn = document.createElement("button");
      correctBtn.type = "button";
      correctBtn.className = `judge-btn judge-btn--plus${verdict === "correct" ? " is-selected" : ""}${verdict === "wrong" ? " is-muted" : ""}`;
      correctBtn.textContent = `+${pts}`;
      correctBtn.title = verdict === "correct" ? "Tühista plusspunktid" : `Lisa ${pts} punkti`;
      correctBtn.addEventListener("click", () => applyTeamQuestionVerdict(idx, "correct"));

      btns.appendChild(wrongBtn);
      btns.appendChild(correctBtn);
      unit.appendChild(nameEl);
      unit.appendChild(scoreEl);
      unit.appendChild(btns);
      els.qScoringGrid.appendChild(unit);
    });
  }

  function completeQuestionTile() {
    if (!activeQuestion) return;
    stopQuestionTimer();
    state.usedTiles[activeQuestion.key] = true;
    saveState();
    els.questionModal.hidden = true;
    activeQuestion = null;
    renderAll();

    if (getUsedTilesCount() === getTotalTilesCount()) {
      setTimeout(openFinalJeopardy, 350);
    }
  }

  function cancelQuestionTile() {
    if (activeQuestion) {
      // Revert any partial verdicts if host cancels without completing the tile
      const pts = activeQuestion.effectivePoints;
      state.teams.forEach((team, idx) => {
        const v = activeQuestion.verdicts[idx];
        if (v === "correct") team.score -= pts;
        if (v === "wrong") team.score += pts;
      });
      state.activeTeamIdx = activeQuestion.previousActiveTeamIdx;
      saveState();
    }
    stopQuestionTimer();
    els.questionModal.hidden = true;
    activeQuestion = null;
    renderAll();
  }

  // =========================================================================
  // Finaalvillak
  // =========================================================================
  function openFinalJeopardy() {
    const wagers = {};
    const judgments = {};
    state.teams.forEach((t, idx) => {
      wagers[idx] = t.score > 0 ? Math.floor(t.score / 2) : 100;
      judgments[idx] = null;
    });

    finalStage = {
      step: "wager",
      freeWager: true,
      wagers,
      judgments
    };

    renderFinalJeopardyModal();
    els.finalModal.hidden = false;
  }

  function renderFinalJeopardyModal() {
    if (!finalStage) return;
    const fj = gameData.finalJeopardy;
    const container = els.finalBody;
    container.innerHTML = "";

    if (finalStage.step === "wager") {
      container.innerHTML = `
        <div class="monitor-top">
          <div class="monitor-crumb">
            <span>Finaalvillak</span>
            <span class="crumb-sep">/</span>
            <span style="color: var(--gold);">${escapeHtml(fj.category)}</span>
          </div>
          <button type="button" class="monitor-close" id="btn-final-close">Sulge</button>
        </div>
        <div class="monitor-center">
          <div class="wager-kicker">${escapeHtml(fj.category)}</div>
          <div class="final-grid" id="final-wagers-list"></div>
          <label class="rule-check" style="color: rgba(255,255,255,0.75); font-size: 0.82rem;">
            <input type="checkbox" id="chk-free-wager" ${finalStage.freeWager ? "checked" : ""} />
            <span>Luba kuni 500 panustada ka nullis või miinuses tiimidel</span>
          </label>
        </div>
        <div class="monitor-scoring" style="justify-content: flex-end;">
          <button type="button" class="btn btn-primary" id="btn-final-reveal-clue">Lukusta panused ja ava küsimus</button>
        </div>
      `;

      const listEl = container.querySelector("#final-wagers-list");
      state.teams.forEach((team, idx) => {
        const maxAllowed = finalStage.freeWager ? Math.max(team.score, 500) : Math.max(0, team.score);
        const currentVal = Math.max(0, Math.min(maxAllowed, finalStage.wagers[idx] || 0));
        finalStage.wagers[idx] = currentVal;

        const box = document.createElement("div");
        box.className = "final-box";
        box.innerHTML = `
          <div class="final-box-head">
            <strong>${escapeHtml(team.name)}</strong>
            <span style="color: rgba(255,255,255,0.7);">${team.score}</span>
          </div>
          <input
            type="number"
            class="input-field"
            min="0"
            max="${maxAllowed}"
            step="50"
            value="${currentVal}"
            ${maxAllowed === 0 ? "disabled" : ""}
            aria-label="Panus: ${escapeHtml(team.name)}"
          />
        `;
        const input = box.querySelector("input");
        input.addEventListener("input", () => {
          let v = parseInt(input.value, 10);
          if (Number.isNaN(v)) v = 0;
          finalStage.wagers[idx] = Math.max(0, Math.min(maxAllowed, v));
        });
        listEl.appendChild(box);
      });

      container.querySelector("#chk-free-wager").addEventListener("change", (e) => {
        finalStage.freeWager = e.target.checked;
        renderFinalJeopardyModal();
      });

      container.querySelector("#btn-final-close").addEventListener("click", () => {
        els.finalModal.hidden = true;
      });

      container.querySelector("#btn-final-reveal-clue").addEventListener("click", () => {
        SoundFX.dailyDouble();
        finalStage.step = "clue";
        renderFinalJeopardyModal();
      });
    } else if (finalStage.step === "clue") {
      container.innerHTML = `
        <div class="monitor-top">
          <div class="monitor-crumb">
            <span>Finaalvillak</span>
            <span class="crumb-sep">/</span>
            <span style="color: var(--gold);">${escapeHtml(fj.category)}</span>
          </div>
          <div class="monitor-timer">
            <span class="timer-btn" id="final-timer-readout">30</span>
          </div>
        </div>
        <div class="monitor-center">
          <p class="clue-text">${escapeHtml(fj.clue)}</p>
          <button type="button" class="btn btn-reveal" id="btn-final-reveal-answer">Näita vastust</button>
        </div>
        <div class="monitor-scoring">
          <button type="button" class="btn btn-quiet" id="btn-final-back-wagers">Tagasi panuste juurde</button>
        </div>
      `;

      let secLeft = 30;
      const readout = container.querySelector("#final-timer-readout");
      const fInterval = setInterval(() => {
        secLeft -= 1;
        if (!document.body.contains(readout)) {
          clearInterval(fInterval);
          return;
        }
        if (secLeft <= 0) {
          secLeft = 0;
          clearInterval(fInterval);
          SoundFX.timeUp();
        }
        readout.textContent = String(secLeft);
      }, 1000);

      container.querySelector("#btn-final-back-wagers").addEventListener("click", () => {
        clearInterval(fInterval);
        finalStage.step = "wager";
        renderFinalJeopardyModal();
      });

      container.querySelector("#btn-final-reveal-answer").addEventListener("click", () => {
        clearInterval(fInterval);
        finalStage.step = "judge";
        renderFinalJeopardyModal();
      });
    } else if (finalStage.step === "judge") {
      container.innerHTML = `
        <div class="monitor-top">
          <div class="monitor-crumb">
            <span>Finaalvillak</span>
            <span class="crumb-sep">/</span>
            <span style="color: var(--gold);">${escapeHtml(fj.category)}</span>
          </div>
        </div>
        <div class="monitor-center">
          <p class="clue-text">${escapeHtml(fj.clue)}</p>
          <div class="answer-block">
            <div class="answer-text">${escapeHtml(fj.answer)}</div>
            ${fj.note ? `<div class="answer-note">${escapeHtml(fj.note)}</div>` : ""}
          </div>
        </div>
        <div class="monitor-scoring">
          <div class="scoring-strip" id="final-judge-strip"></div>
          <button type="button" class="btn btn-primary" id="btn-final-podium">Lõppseis</button>
        </div>
      `;

      const strip = container.querySelector("#final-judge-strip");
      state.teams.forEach((team, idx) => {
        const wager = finalStage.wagers[idx] || 0;
        const verdict = finalStage.judgments[idx];

        const unit = document.createElement("div");
        unit.className = "score-judge-unit";
        unit.innerHTML = `
          <span class="judge-team-name">${escapeHtml(team.name)}</span>
          <div class="judge-btns">
            <button type="button" class="judge-btn judge-btn--minus" data-verdict="wrong" style="${verdict === "wrong" ? "outline: 2px solid #fff;" : ""}">
              −${wager}
            </button>
            <button type="button" class="judge-btn judge-btn--plus" data-verdict="correct" style="${verdict === "correct" ? "outline: 2px solid #fff;" : ""}">
              +${wager}
            </button>
          </div>
        `;

        unit.querySelectorAll("button[data-verdict]").forEach((b) => {
          b.addEventListener("click", () => {
            const nextVerdict = b.getAttribute("data-verdict");
            const prevVerdict = finalStage.judgments[idx];
            if (prevVerdict === nextVerdict) return;

            if (prevVerdict === "correct") team.score -= wager;
            if (prevVerdict === "wrong") team.score += wager;

            if (nextVerdict === "correct") {
              team.score += wager;
              SoundFX.correct();
            } else {
              team.score -= wager;
              SoundFX.wrong();
            }

            finalStage.judgments[idx] = nextVerdict;
            saveState();
            renderScoreboard();
            renderFinalJeopardyModal();
          });
        });

        strip.appendChild(unit);
      });

      container.querySelector("#btn-final-podium").addEventListener("click", () => {
        finalStage.step = "podium";
        renderFinalJeopardyModal();
      });
    } else if (finalStage.step === "podium") {
      const sorted = [...state.teams].sort((a, b) => b.score - a.score);
      const topScore = sorted[0]?.score ?? 0;
      const winners = sorted.filter((t) => t.score === topScore);
      const headline =
        winners.length > 1
          ? `Viik: ${winners.map((w) => w.name).join(" ja ")}`
          : winners[0].name;

      container.innerHTML = `
        <div class="monitor-top">
          <div class="monitor-crumb">Lõppseis</div>
          <button type="button" class="monitor-close" id="btn-podium-close">Sulge</button>
        </div>
        <div class="monitor-center">
          <div class="wager-kicker">${escapeHtml(headline)}</div>
          <table class="standings-table" id="podium-table"></table>
        </div>
        <div class="monitor-scoring" style="justify-content: flex-end;">
          <button type="button" class="btn btn-primary" id="btn-podium-new-game">Uus mäng</button>
        </div>
      `;

      const table = container.querySelector("#podium-table");
      sorted.forEach((team, idx) => {
        const tr = document.createElement("tr");
        if (team.score === topScore) tr.className = "is-first";
        tr.innerHTML = `
          <td class="col-rank">${idx + 1}.</td>
          <td>${escapeHtml(team.name)}</td>
          <td class="col-pts">${team.score}</td>
        `;
        table.appendChild(tr);
      });

      container.querySelector("#btn-podium-close").addEventListener("click", () => {
        els.finalModal.hidden = true;
      });

      container.querySelector("#btn-podium-new-game").addEventListener("click", () => {
        els.finalModal.hidden = true;
        openSetupModal(false, true);
      });
    }
  }

  // =========================================================================
  // Seaded & komplekti valik
  // =========================================================================
  let setupTeamDrafts = [];
  let setupSetIdDraft = null;
  let setupForceNew = false;

  function openSetupModal(forceNew = false, suggestNextSet = false) {
    setupForceNew = forceNew;
    setupTeamDrafts = state.teams.map((t) => t.name);
    if (setupTeamDrafts.length === 0) {
      setupTeamDrafts = ["Päkapikud", "Piparkoogid", "Põhjapõdrad"];
    }

    if (suggestNextSet && questionSets.length > 1) {
      const curIdx = questionSets.findIndex((s) => s.id === state.questionSetId);
      const nextIdx = (curIdx + 1) % questionSets.length;
      setupSetIdDraft = questionSets[nextIdx].id;
    } else {
      setupSetIdDraft = state.questionSetId || questionSets[0].id;
    }

    els.optDailyDouble.checked = Boolean(state.settings.enableDailyDouble);
    els.optTimer.checked = Boolean(state.settings.enableTimer);
    els.optSound.checked = Boolean(state.settings.enableSound);

    renderSetupSets();
    renderSetupTeams();
    updateSetupFooterButtons();
    els.setupModal.hidden = false;
  }

  function updateSetupFooterButtons() {
    if (!state.started) {
      els.resumeGameBtn.hidden = true;
      return;
    }
    const isDifferentSet = setupSetIdDraft !== state.questionSetId;
    if (setupForceNew && !isDifferentSet) {
      els.resumeGameBtn.hidden = true;
      return;
    }
    els.resumeGameBtn.hidden = false;
    els.resumeGameBtn.textContent = isDifferentSet
      ? "Vaheta komplekti (säilita punktid)"
      : "Jätka praegust";
  }

  function renderSetupSets() {
    if (!els.setupSetsGrid) return;
    els.setupSetsGrid.innerHTML = "";
    questionSets.forEach((setObj) => {
      const isSelected = setObj.id === setupSetIdDraft;
      const card = document.createElement("button");
      card.type = "button";
      card.className = `set-card${isSelected ? " is-selected" : ""}`;
      card.setAttribute("role", "radio");
      card.setAttribute("aria-checked", String(isSelected));
      card.id = `select-set-${setObj.id}`;
      card.innerHTML = `
        <div class="set-card-head">
          <span class="set-card-name">${escapeHtml(setObj.name)}</span>
          <span class="set-card-diff">${escapeHtml(setObj.difficulty || "")}</span>
        </div>
        <div class="set-card-desc">${escapeHtml(setObj.description || "")}</div>
      `;
      card.addEventListener("click", () => {
        setupSetIdDraft = setObj.id;
        renderSetupSets();
        updateSetupFooterButtons();
      });
      els.setupSetsGrid.appendChild(card);
    });
  }

  function renderSetupTeams() {
    els.setupTeamsGrid.innerHTML = "";
    setupTeamDrafts.forEach((name, idx) => {
      const row = document.createElement("div");
      row.className = "team-input-row";

      const input = document.createElement("input");
      input.type = "text";
      input.className = "input-field";
      input.maxLength = 28;
      input.placeholder = `Võistkond ${idx + 1}`;
      input.value = name;
      input.addEventListener("input", () => {
        setupTeamDrafts[idx] = input.value;
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.disabled = setupTeamDrafts.length <= 1;
      removeBtn.title = "Eemalda";
      removeBtn.innerHTML = "&times;";
      removeBtn.addEventListener("click", () => {
        if (setupTeamDrafts.length <= 1) return;
        setupTeamDrafts.splice(idx, 1);
        renderSetupTeams();
      });

      row.appendChild(input);
      row.appendChild(removeBtn);
      els.setupTeamsGrid.appendChild(row);
    });

    els.addTeamBtn.disabled = setupTeamDrafts.length >= 6;
  }

  function startNewGameFromSetup() {
    const cleanNames = setupTeamDrafts.map(
      (n, idx) => n.trim() || DEFAULT_TEAM_NAMES[idx] || `Võistkond ${idx + 1}`
    );
    state = createFreshState({
      started: true,
      questionSetId: setupSetIdDraft || questionSets[0].id,
      teamNames: cleanNames,
      enableDailyDouble: els.optDailyDouble.checked,
      enableTimer: els.optTimer.checked,
      enableSound: els.optSound.checked
    });
    syncActiveGameData();
    saveState();
    els.setupModal.hidden = true;
    SoundFX.init();
    renderAll();
  }

  // =========================================================================
  // Küsimuste redaktor (kõik komplektid)
  // =========================================================================
  function getActiveEditorSetDraft() {
    if (!editorSetsDraft) return null;
    return editorSetsDraft.find((s) => s.id === editorSetId) || editorSetsDraft[0];
  }

  function openEditorModal() {
    editorSetsDraft = cloneDeep(questionSets);
    editorSetId = state.questionSetId || editorSetsDraft[0].id;
    editorSelectedTab = 0;

    if (els.editorSetSelect) {
      els.editorSetSelect.innerHTML = "";
      editorSetsDraft.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = s.id;
        opt.textContent = `${s.name} (${s.difficulty || "Komplekt"})`;
        opt.selected = s.id === editorSetId;
        els.editorSetSelect.appendChild(opt);
      });
    }

    renderEditorModal();
    els.editorModal.hidden = false;
  }

  function renderEditorModal() {
    const currentSet = getActiveEditorSetDraft();
    if (!currentSet) return;
    els.editorTabs.innerHTML = "";

    currentSet.categories.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `editor-tab-btn${editorSelectedTab === idx ? " is-selected" : ""}`;
      btn.textContent = cat.title;
      btn.addEventListener("click", () => {
        editorSelectedTab = idx;
        renderEditorModal();
      });
      els.editorTabs.appendChild(btn);
    });

    const finalBtn = document.createElement("button");
    finalBtn.type = "button";
    finalBtn.className = `editor-tab-btn${editorSelectedTab === "final" ? " is-selected" : ""}`;
    finalBtn.textContent = "Finaalvillak";
    finalBtn.addEventListener("click", () => {
      editorSelectedTab = "final";
      renderEditorModal();
    });
    els.editorTabs.appendChild(finalBtn);

    els.editorContent.innerHTML = "";

    if (editorSelectedTab === "final") {
      const fj = currentSet.finalJeopardy;
      const box = document.createElement("div");
      box.className = "editor-row";
      box.innerHTML = `
        <div>
          <label class="editor-lbl">Kategooria</label>
          <input type="text" class="input-field" id="ed-fj-cat" value="${escapeAttr(fj.category)}" />
        </div>
        <div>
          <label class="editor-lbl">Vihje</label>
          <textarea class="input-field" id="ed-fj-clue">${escapeHtml(fj.clue)}</textarea>
        </div>
        <div>
          <label class="editor-lbl">Vastus</label>
          <input type="text" class="input-field" id="ed-fj-ans" value="${escapeAttr(fj.answer)}" />
        </div>
        <div>
          <label class="editor-lbl">Märkus (valikuline)</label>
          <input type="text" class="input-field" id="ed-fj-note" value="${escapeAttr(fj.note || "")}" />
        </div>
      `;
      box.querySelector("#ed-fj-cat").addEventListener("input", (e) => (fj.category = e.target.value));
      box.querySelector("#ed-fj-clue").addEventListener("input", (e) => (fj.clue = e.target.value));
      box.querySelector("#ed-fj-ans").addEventListener("input", (e) => (fj.answer = e.target.value));
      box.querySelector("#ed-fj-note").addEventListener("input", (e) => (fj.note = e.target.value));
      els.editorContent.appendChild(box);
    } else {
      const cat = currentSet.categories[editorSelectedTab];
      if (!cat) return;

      const catHeader = document.createElement("div");
      catHeader.className = "editor-row";
      catHeader.innerHTML = `
        <div>
          <label class="editor-lbl">Kategooria nimi</label>
          <input type="text" class="input-field" id="ed-cat-title" value="${escapeAttr(cat.title)}" />
        </div>
      `;
      catHeader.querySelector("#ed-cat-title").addEventListener("input", (e) => {
        cat.title = e.target.value;
        const activeTab = els.editorTabs.querySelectorAll(".editor-tab-btn")[editorSelectedTab];
        if (activeTab) activeTab.textContent = cat.title;
      });
      els.editorContent.appendChild(catHeader);

      cat.questions.forEach((q) => {
        const item = document.createElement("div");
        item.className = "editor-row";
        item.innerHTML = `
          <div style="font-family: var(--font-board); font-weight: 700; color: var(--gold); font-size: 1.1rem;">${q.points}</div>
          <div>
            <label class="editor-lbl">Vihje</label>
            <textarea class="input-field ed-q-clue">${escapeHtml(q.clue)}</textarea>
          </div>
          <div>
            <label class="editor-lbl">Vastus</label>
            <input type="text" class="input-field ed-q-ans" value="${escapeAttr(q.answer)}" />
          </div>
          <div>
            <label class="editor-lbl">Märkus</label>
            <input type="text" class="input-field ed-q-note" value="${escapeAttr(q.note || "")}" />
          </div>
        `;
        item.querySelector(".ed-q-clue").addEventListener("input", (e) => (q.clue = e.target.value));
        item.querySelector(".ed-q-ans").addEventListener("input", (e) => (q.answer = e.target.value));
        item.querySelector(".ed-q-note").addEventListener("input", (e) => (q.note = e.target.value));
        els.editorContent.appendChild(item);
      });
    }
  }

  function saveEditorChanges() {
    if (!editorSetsDraft) return;
    questionSets = cloneDeep(editorSetsDraft);
    const mapToSave = {};
    questionSets.forEach((s) => {
      mapToSave[s.id] = s;
    });
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOM_SETS, JSON.stringify(mapToSave));
    } catch (_) {}
    syncActiveGameData();
    els.editorModal.hidden = true;
    renderAll();
  }

  function exportQuestionsJsFile() {
    const setsToExport = editorSetsDraft || questionSets;
    const content =
      "window.QUESTION_SETS = " +
      JSON.stringify(setsToExport, null, 2) +
      ";\n\nwindow.DEFAULT_GAME_DATA = window.QUESTION_SETS[0];\n";
    const blob = new Blob([content], { type: "application/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "questions.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function resetQuestionsToDefault() {
    if (!window.confirm("Taasta kõigi komplektide algsed jõuluküsimused?")) return;
    localStorage.removeItem(STORAGE_KEY_CUSTOM_SETS);
    localStorage.removeItem(STORAGE_KEY_CUSTOM_DATA);
    questionSets = getBaseSets();
    editorSetsDraft = cloneDeep(questionSets);
    syncActiveGameData();
    renderEditorModal();
    renderAll();
  }

  // =========================================================================
  // Sündmused
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function bindEvents() {
    els.soundToggleBtn.addEventListener("click", () => {
      state.settings.enableSound = !state.settings.enableSound;
      SoundFX.enabled = state.settings.enableSound;
      if (SoundFX.enabled) SoundFX.tileOpen();
      saveState();
      renderTopControls();
    });

    if (els.activeSetBtn) {
      els.activeSetBtn.addEventListener("click", () => openSetupModal(false));
    }
    els.openSetupBtn.addEventListener("click", () => openSetupModal(false));
    els.openFinalBtn.addEventListener("click", () => openFinalJeopardy());
    els.openEditorBtn.addEventListener("click", () => openEditorModal());

    if (els.editorSetSelect) {
      els.editorSetSelect.addEventListener("change", (e) => {
        editorSetId = e.target.value;
        editorSelectedTab = 0;
        renderEditorModal();
      });
    }

    els.addTeamBtn.addEventListener("click", () => {
      if (setupTeamDrafts.length >= 6) return;
      const nextDefault =
        DEFAULT_TEAM_NAMES.find((n) => !setupTeamDrafts.includes(n)) ||
        `Võistkond ${setupTeamDrafts.length + 1}`;
      setupTeamDrafts.push(nextDefault);
      renderSetupTeams();
    });

    els.startGameBtn.addEventListener("click", () => {
      if (state.started && (getUsedTilesCount() > 0 || state.teams.some((t) => t.score !== 0))) {
        if (!window.confirm("Nullida punktid ja alustada uut mängu valitud komplektiga?")) return;
      }
      startNewGameFromSetup();
    });

    els.resumeGameBtn.addEventListener("click", () => {
      const isDifferentSet = setupSetIdDraft && setupSetIdDraft !== state.questionSetId;
      if (isDifferentSet && getUsedTilesCount() > 0 && getUsedTilesCount() < getTotalTilesCount()) {
        if (!window.confirm("Vahetada küsimustekomplekti? Senised punktid jäävad alles, kuid mängulaud uueneb.")) {
          return;
        }
      }

      const cleanNames = setupTeamDrafts.map(
        (n, idx) => n.trim() || DEFAULT_TEAM_NAMES[idx] || `Võistkond ${idx + 1}`
      );
      state.teams = cleanNames.map((name, idx) => ({
        id: state.teams[idx]?.id || `team-${idx + 1}`,
        name,
        score: state.teams[idx]?.score || 0
      }));
      if (state.activeTeamIdx >= state.teams.length) state.activeTeamIdx = 0;
      state.settings.enableDailyDouble = els.optDailyDouble.checked;
      state.settings.enableTimer = els.optTimer.checked;
      state.settings.enableSound = els.optSound.checked;

      if (isDifferentSet) {
        state.questionSetId = setupSetIdDraft;
        syncActiveGameData();
        state.usedTiles = {};
        const catCount = gameData.categories.length;
        const rowCount = gameData.categories[0]?.questions.length || 5;
        state.dailyDoubles = state.settings.enableDailyDouble
          ? pickDailyDoubles(catCount, rowCount)
          : [];
      }

      saveState();
      els.setupModal.hidden = true;
      renderAll();
    });

    els.qLockWagerBtn.addEventListener("click", lockDailyDoubleWager);
    els.qWagerInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        lockDailyDoubleWager();
      }
    });

    els.qShowAnswerBtn.addEventListener("click", revealAnswer);
    els.qTimerToggleBtn.addEventListener("click", toggleQuestionTimer);
    els.qCancelTileBtn.addEventListener("click", cancelQuestionTile);
    els.qFinishNoWinnerBtn.addEventListener("click", completeQuestionTile);

    els.editorSaveBtn.addEventListener("click", saveEditorChanges);
    els.editorExportBtn.addEventListener("click", exportQuestionsJsFile);
    els.editorResetBtn.addEventListener("click", resetQuestionsToDefault);
    els.editorCloseBtn.addEventListener("click", () => {
      els.editorModal.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if (!els.questionModal.hidden && activeQuestion && activeQuestion.wagerLocked) {
        if (e.code === "Space" && !activeQuestion.answerShown && document.activeElement?.tagName !== "INPUT") {
          e.preventDefault();
          revealAnswer();
        } else if (e.key === "Enter" && activeQuestion.answerShown && document.activeElement?.tagName !== "BUTTON") {
          e.preventDefault();
          completeQuestionTile();
        } else if (e.key === "Escape" && !Object.values(activeQuestion.verdicts).some(Boolean)) {
          e.preventDefault();
          cancelQuestionTile();
        }
      } else if (e.key === "Escape") {
        if (!els.editorModal.hidden) els.editorModal.hidden = true;
        else if (!els.setupModal.hidden && state.started) els.setupModal.hidden = true;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    cacheElements();
    bindEvents();
    renderAll();

    if (!state.started) {
      openSetupModal(false);
    }
  });
})();
