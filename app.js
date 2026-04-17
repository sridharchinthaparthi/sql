/**
 * app.js — SQLab Application Controller
 * Features: validation, progress tracking, streak, attempt history
 */

// ── DOM references ──
const loadingOverlay  = document.getElementById("loading-overlay");
const sqlEditor       = document.getElementById("sql-editor");
const lineNums        = document.getElementById("line-nums");
const runBtn          = document.getElementById("run-btn");
const clearBtn        = document.getElementById("clear-btn");
const resetBtn        = document.getElementById("reset-btn");
const playgroundBtn   = document.getElementById("playground-btn");
const themeToggle     = document.getElementById("theme-toggle");
const resultsBody     = document.getElementById("results-body");
const resultsMeta     = document.getElementById("results-meta");
const exportBtn       = document.getElementById("export-btn");
const resultsExpandBtn = document.getElementById("results-expand-btn");
const panelCenter     = document.querySelector(".panel-center");
const qList           = document.getElementById("q-list");
const qSearch         = document.getElementById("q-search");
const qCount          = document.getElementById("q-count");
const schemaBtn       = document.getElementById("schema-btn");
const schemaModal     = document.getElementById("schema-modal");
const schemaClose     = document.getElementById("schema-close");
const schemaContent   = document.getElementById("schema-content");
const levelTabs       = document.querySelectorAll(".level-tab");
const editorSection   = document.getElementById("editor-section");
const verticalResizer = document.getElementById("vertical-resizer");
const editorLaunchLabel = document.getElementById("editor-launch-label");

// ── Results panel expand / minimize ──
// States: "normal" | "maximized" | "minimized"
let resultsPanelState = "normal";

resultsExpandBtn.addEventListener("click", () => {
  if (resultsPanelState === "normal") {
    // Expand: hide the editor, fill with results
    resultsPanelState = "maximized";
    panelCenter.classList.add("results-maximized");
    panelCenter.classList.remove("results-minimized");
    resultsExpandBtn.textContent = "⤡ Restore";
    resultsExpandBtn.title = "Restore split view";
  } else if (resultsPanelState === "maximized") {
    // Go to minimized: show only editor
    resultsPanelState = "minimized";
    panelCenter.classList.add("results-minimized");
    panelCenter.classList.remove("results-maximized");
    resultsExpandBtn.textContent = "⤢ Expand";
    resultsExpandBtn.title = "Maximize results panel";
  } else {
    // Back to normal split
    resultsPanelState = "normal";
    panelCenter.classList.remove("results-maximized", "results-minimized");
    resultsExpandBtn.textContent = "⤢ Expand";
    resultsExpandBtn.title = "Maximize results panel";
  }
  editorSection.style.height = ""; // Reset explicit drag height
  // Refresh CodeMirror layout after resize
  setTimeout(() => editor.refresh(), 260);
});

editorLaunchLabel.addEventListener("click", () => {
  if (resultsPanelState === "maximized") {
    resultsPanelState = "normal";
    panelCenter.classList.remove("results-maximized", "results-minimized");
    resultsExpandBtn.textContent = "⤢ Expand";
    resultsExpandBtn.title = "Maximize results panel";
    editorSection.style.height = "";
    setTimeout(() => editor.refresh(), 260);
  }
});

// ── Vertical Resizer ──
let isDraggingResizer = false;
let startY = 0;
let startHeight = 0;

verticalResizer.addEventListener("mousedown", (e) => {
  if (resultsPanelState !== "normal") return; // Only allow drag in normal split mode
  isDraggingResizer = true;
  startY = e.clientY;
  startHeight = editorSection.getBoundingClientRect().height;
  document.body.style.cursor = "row-resize";
  e.preventDefault();
});

document.addEventListener("mousemove", (e) => {
  if (!isDraggingResizer) return;
  const dy = e.clientY - startY;
  const newHeight = Math.max(48, Math.min(window.innerHeight - 100, startHeight + dy));
  editorSection.style.height = `${newHeight}px`;
});

document.addEventListener("mouseup", () => {
  if (isDraggingResizer) {
    isDraggingResizer = false;
    document.body.style.cursor = "";
    if (typeof editor !== "undefined") {
      editor.refresh();
    }
  }
});

// ── Playground Toggle ──
let isPlayground = false;

playgroundBtn.addEventListener("click", () => {
  isPlayground = !isPlayground;
  
  if (isPlayground) {
    document.querySelector(".layout").classList.add("playground-mode");
    playgroundBtn.innerHTML = "📚 Questions";
    playgroundBtn.title = "Back to practice questions";
    
    // Deselect current question
    currentQuestion = null;
    document.querySelectorAll(".q-item").forEach(el => el.classList.remove("active"));
    
    // Reset editor
    editor.setValue("");
    editor.clearHistory();
    resultsBody.innerHTML = `<div class="results-placeholder"><div class="placeholder-icon">🧪</div><div class="placeholder-text">Playground Mode<br><span style="font-size:0.75rem;opacity:0.6;font-weight:normal;line-height:2">Create tables, insert rows, and run arbitrary queries</span></div></div>`;
    resultsMeta.innerHTML = "";
    exportBtn.style.display = "none";
  } else {
    document.querySelector(".layout").classList.remove("playground-mode");
    playgroundBtn.innerHTML = "🧪 Playground";
    playgroundBtn.title = "Free practice environment";
    resultsBody.innerHTML = `<div class="results-placeholder"><div class="placeholder-icon">⚡</div><div class="placeholder-text">Select a question to practice</div></div>`;
  }
  // Refresh CodeMirror layout
  setTimeout(() => editor.refresh(), 260);
});

// ── Progress DOM ──
const progressBar     = document.getElementById("progress-bar-fill");
const progressText    = document.getElementById("progress-text");
const scoreEl         = document.getElementById("score-count");
const streakEl        = document.getElementById("streak-count");
const progressModal   = document.getElementById("progress-modal");
const progressClose   = document.getElementById("progress-close");
const progressBtn     = document.getElementById("progress-btn");
const historyBody     = document.getElementById("history-body");

// ── State ──
let currentLevel    = "all";
let currentQuestion = null;
let lastResults     = null;
let searchTerm      = "";
// ── Hint state: tracks which hint level each question is on ──
// { qId: 0|1|2 }  (0 = none revealed yet)
const HINTS_KEY = "sqlab_hints_v1";
function loadHintLevels() {
  try { return JSON.parse(localStorage.getItem(HINTS_KEY)) || {}; }
  catch { return {}; }
}
function saveHintLevel(qId, level) {
  const h = loadHintLevels(); h[qId] = level;
  localStorage.setItem(HINTS_KEY, JSON.stringify(h));
}
function getHintLevel(qId) { return loadHintLevels()[qId] ?? 0; }

// ── Progress State (persisted) ──
const PROGRESS_KEY  = "sqlab_progress_v2";
// ── Per-question saved editor drafts ──
const DRAFTS_KEY    = "sqlab_drafts_v1";

function loadDrafts() {
  try { return JSON.parse(localStorage.getItem(DRAFTS_KEY)) || {}; }
  catch { return {}; }
}
function saveDraft(qId, sql) {
  const drafts = loadDrafts();
  drafts[qId]  = sql;
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
}
function getDraft(qId) {
  return loadDrafts()[qId] ?? "";
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {
      solved: {},       // { qId: true }
      attempts: {},     // { qId: [ { ts, correct, sql } ] }
      score: 0,
      streak: 0,
      lastSolvedTs: null
    };
  } catch { return { solved: {}, attempts: {}, score: 0, streak: 0, lastSolvedTs: null }; }
}

function saveProgress(p) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

let progress = loadProgress();

// ══════════════════════════════════════════
//  BOOT
// ══════════════════════════════════════════

window.addEventListener("DOMContentLoaded", async () => {
  try { await initDB(); } catch (err) { console.error("[SQLab] DB init failed:", err); }
  setTimeout(() => { loadingOverlay.classList.add("hidden"); }, 1800);
  renderQuestions();
  updateLineNums();
  loadTheme();
  updateProgressUI();
});

// ══════════════════════════════════════════
//  PROGRESS UI
// ══════════════════════════════════════════

function updateProgressUI() {
  const total   = QUESTIONS.length;
  const solved  = Object.keys(progress.solved).length;
  const pct     = Math.round((solved / total) * 100);

  progressBar.style.width = pct + "%";
  progressText.textContent = `${solved} / ${total}`;
  scoreEl.textContent  = progress.score;
  streakEl.textContent = progress.streak;
}

function recordAttempt(qId, sql, correct) {
  if (!progress.attempts[qId]) progress.attempts[qId] = [];

  progress.attempts[qId].push({
    ts: Date.now(),
    correct,
    sql
  });

  if (correct && !progress.solved[qId]) {
    progress.solved[qId] = true;
    progress.score += 10;

    // Streak logic: if last solve was within 24h, increment streak
    const now = Date.now();
    const last = progress.lastSolvedTs;
    if (last && (now - last) < 86400000) {
      progress.streak += 1;
    } else if (!last) {
      progress.streak = 1;
    } else {
      progress.streak = 1; // reset
    }
    progress.lastSolvedTs = now;
  }

  saveProgress(progress);
  updateProgressUI();
  renderQuestions(); // refresh checkmarks
}

// ══════════════════════════════════════════
//  ANSWER VALIDATION
// ══════════════════════════════════════════

/**
 * Strip SQL comments and normalise whitespace.
 */
function stripComments(sql) {
  return sql
    .replace(/--[^\n]*/g, " ")
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Return the top-level tokens of a SQL string (ignores content inside parentheses).
 * e.g. "SELECT a FROM (SELECT b ORDER BY c) t ORDER BY a"
 *   → tokens include ORDER BY at depth 0, not the one inside ().
 */
function topLevelUpper(sql) {
  const s = stripComments(sql).toUpperCase();
  let result = "";
  let depth  = 0;
  for (let i = 0; i < s.length; i++) {
    if      (s[i] === "(") { depth++; result += " "; }
    else if (s[i] === ")") { depth--;  result += " "; }
    else if (depth === 0)  { result += s[i]; }
  }
  return result;
}

/** Does the answer SQL require a specific ORDER BY at the top level? */
function answerRequiresOrder(sql) {
  return /\bORDER\s+BY\b/.test(topLevelUpper(sql));
}

/** Does the answer SQL use LIMIT at the top level? */
function answerRequiresLimit(sql) {
  return /\bLIMIT\b/.test(topLevelUpper(sql));
}

/** Does the answer SQL use SELECT DISTINCT at the top level? */
function answerRequiresDistinct(sql) {
  return /\bSELECT\s+DISTINCT\b/.test(topLevelUpper(sql));
}

/** Does the user SQL have a given keyword at top level? */
function userHasKeyword(sql, keyword) {
  return new RegExp(`\\b${keyword}\\b`).test(topLevelUpper(sql));
}

/**
 * Normalise a result set for comparison.
 * - orderSensitive: keep original row order
 * - otherwise: sort rows so comparison is order-agnostic
 */
function normalizeResult(result, orderSensitive = false) {
  if (!result || result.error || !result.isSelect) return null;
  const rows = result.rows.map(r => r.map(v => v === null ? "__NULL__" : String(v)));
  if (!orderSensitive) {
    rows.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  }
  return JSON.stringify({ cols: result.columns.map(c => c.toLowerCase()), rows });
}

/**
 * Full validation with a structured failure reason so the UI can
 * show a precise message instead of just "Not Quite Right".
 *
 * Returns: { pass: true } | { pass: false, reason: string }
 */
function validateAnswerFull(userResult) {
  if (!currentQuestion) return { pass: false, reason: "No question selected." };

  const answerSQL    = currentQuestion.answer;
  const userSQL      = editor.getValue();
  const answerResult = runQuery(answerSQL);

  // ── 1. Answer itself must run without error ──
  if (!answerResult || answerResult.error) {
    return { pass: false, reason: "Internal error: reference answer failed to run." };
  }

  // ── 2. User result must be a SELECT ──
  if (!userResult.isSelect) {
    return { pass: false, reason: "Your query must be a SELECT statement." };
  }

  // ── 3. Column count must match ──
  if (userResult.columns.length !== answerResult.columns.length) {
    return {
      pass: false,
      reason: `Wrong number of columns. Expected ${answerResult.columns.length}, got ${userResult.columns.length}.`
    };
  }

  // ── 4. Column names must match (case-insensitive) ──
  const userCols   = userResult.columns.map(c => c.toLowerCase());
  const answerCols = answerResult.columns.map(c => c.toLowerCase());
  const colMismatch = answerCols.find((c, i) => c !== userCols[i]);
  if (colMismatch !== undefined) {
    return {
      pass: false,
      reason: `Column names don't match. Expected "${answerCols.join(", ")}", got "${userCols.join(", ")}".`
    };
  }

  // ── 5. Row count must match ──
  if (userResult.rows.length !== answerResult.rows.length) {
    return {
      pass: false,
      reason: `Wrong number of rows. Expected ${answerResult.rows.length}, got ${userResult.rows.length}.`
    };
  }

  // ── 6. DISTINCT check ──
  // If answer uses DISTINCT, user must too — otherwise they might get the same
  // rows by coincidence on this data but wrong logic.
  if (answerRequiresDistinct(answerSQL) && !userHasKeyword(userSQL, "DISTINCT")) {
    return {
      pass: false,
      reason: "This question requires DISTINCT to remove duplicate values."
    };
  }

  // ── 7. LIMIT check ──
  // If answer uses LIMIT, user must use LIMIT too.
  if (answerRequiresLimit(answerSQL) && !userHasKeyword(userSQL, "LIMIT")) {
    return {
      pass: false,
      reason: "This question requires a LIMIT clause to restrict the number of rows."
    };
  }

  // ── 8. ORDER BY check ──
  // If answer requires order, user must also ORDER BY — and comparison is order-sensitive.
  const needsOrder = answerRequiresOrder(answerSQL);
  if (needsOrder && !userHasKeyword(userSQL, "ORDER")) {
    return {
      pass: false,
      reason: "This question requires a specific row order — add an ORDER BY clause."
    };
  }

  // ── 9. Data comparison ──
  const orderSensitive = needsOrder;
  const userNorm   = normalizeResult(userResult, orderSensitive);
  const answerNorm = normalizeResult(answerResult, orderSensitive);

  if (!userNorm || !answerNorm) {
    return { pass: false, reason: "Could not compare results." };
  }

  if (userNorm !== answerNorm) {
    return {
      pass: false,
      reason: orderSensitive
        ? "Row values or order don't match the expected result."
        : "Row values don't match the expected result."
    };
  }

  return { pass: true };
}

/** Thin wrapper used by executeQuery — returns true/false/null. */
function validateAnswer(userResult) {
  if (!currentQuestion) return null;
  const { pass } = validateAnswerFull(userResult);
  return pass;
}

// ══════════════════════════════════════════
//  QUESTION PANEL
// ══════════════════════════════════════════

function renderQuestions() {
  const filtered = QUESTIONS.filter(q => {
    const matchLevel  = currentLevel === "all" || q.level === currentLevel;
    const matchSearch = !searchTerm ||
      q.title.toLowerCase().includes(searchTerm) ||
      q.description.toLowerCase().includes(searchTerm);
    return matchLevel && matchSearch;
  });

  qCount.textContent = `${filtered.length} Question${filtered.length !== 1 ? "s" : ""}`;

  const groups = {};
  filtered.forEach(q => {
    if (!groups[q.level]) groups[q.level] = [];
    groups[q.level].push(q);
  });

  const levelOrder  = ["beginner", "intermediate", "advanced"];
  const levelLabels = { beginner: "🟢 Beginner", intermediate: "🟠 Intermediate", advanced: "🟣 Advanced" };

  qList.innerHTML = "";

  if (filtered.length === 0) {
    qList.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-3);font-family:var(--font-mono);font-size:0.75rem">No questions match your search.</div>`;
    return;
  }

  levelOrder.forEach(level => {
    if (!groups[level]) return;
    const label = document.createElement("div");
    label.className = "q-group-label";
    label.textContent = levelLabels[level];
    qList.appendChild(label);

    groups[level].forEach(q => {
      const isSolved  = !!progress.solved[q.id];
      const attempts  = progress.attempts[q.id]?.length || 0;
      const isActive  = currentQuestion?.id === q.id;

      const item = document.createElement("div");
      item.className = `q-item${isActive ? " active" : ""}${isSolved ? " solved" : ""}`;
      item.dataset.id = q.id;
      item.innerHTML = `
        <span class="q-status">${isSolved ? "✓" : attempts > 0 ? "○" : "·"}</span>
        <span class="q-num">#${q.id}</span>
        <span class="q-text">${q.title}</span>
        <span class="q-badge badge-${q.level}">${q.level.substring(0, 3)}</span>
      `;
      item.addEventListener("click", () => selectQuestion(q));
      qList.appendChild(item);
    });
  });
}

function selectQuestion(q) {
  currentQuestion = q;
  document.querySelectorAll(".q-item").forEach(el => {
    el.classList.toggle("active", +el.dataset.id === q.id);
  });
  showQuestionHint(q);
  const activeEl = qList.querySelector(".q-item.active");
  if (activeEl) activeEl.scrollIntoView({ block: "nearest" });

  // ── Restore this question's saved draft (fresh terminal per question) ──
  const saved = getDraft(q.id);
  editor.setValue(saved);
  editor.clearHistory();   // Ctrl+Z won't bleed into another question's history
  const lastLine = editor.lineCount() - 1;
  editor.setCursor({ line: lastLine, ch: editor.getLine(lastLine).length });

  setTimeout(() => editor.focus(), 0);
}

function showQuestionHint(q) {
  const levelColor = { beginner: "var(--green)", intermediate: "var(--orange)", advanced: "var(--purple)" };
  const isSolved     = !!progress.solved[q.id];
  const attempts     = progress.attempts[q.id] || [];
  const attemptCount = attempts.length;
  const hasDraft     = !!getDraft(q.id).trim();
  const hintLevel    = getHintLevel(q.id);   // 0 = none shown, 1/2/3 = levels revealed

  // ── MySQL note (shown for questions where SQLite syntax differs) ──
  const mysqlNotes = {
    24: "MySQL: Use CONCAT(first_name, ' ', last_name)",
    47: "MySQL: Same — UPPER() and LENGTH() work identically",
    48: "MySQL: Use YEAR(NOW()) - YEAR(hire_date) or TIMESTAMPDIFF(YEAR, hire_date, NOW())",
    56: "MySQL: Use YEAR(hire_date) instead of strftime",
    70: "MySQL: Use DATE_FORMAT(hire_date, '%Y-%m') instead of strftime",
    78: "MySQL: Window frame syntax is identical",
    91: "MySQL: GROUP_CONCAT() works the same way",
    95: "MySQL: Use YEAR(hire_date) instead of strftime('%Y', hire_date)",
  };
  const mysqlNote = mysqlNotes[q.id]
    ? `<div style="margin-bottom:14px;background:rgba(255,159,67,0.08);border:1px solid rgba(255,159,67,0.3);
        border-radius:6px;padding:10px 14px;display:flex;gap:8px;align-items:flex-start">
        <span style="font-size:0.8rem">🐬</span>
        <div>
          <div style="font-family:var(--font-mono);font-size:0.6rem;font-weight:700;text-transform:uppercase;
            letter-spacing:0.08em;color:var(--orange);margin-bottom:3px">MySQL Equivalent</div>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-1)">${mysqlNotes[q.id]}</div>
        </div>
      </div>`
    : "";

  // ── Status badge ──
  const statusBadge = isSolved
    ? `<span style="background:rgba(0,232,150,0.15);border:1px solid var(--green-dim);color:var(--green);
        font-family:var(--font-mono);font-size:0.6rem;font-weight:700;padding:2px 8px;border-radius:99px;">
        ✓ SOLVED${attemptCount > 1 ? ` in ${attemptCount} attempt${attemptCount>1?"s":""}` : ""}</span>`
    : attemptCount > 0
    ? `<span style="background:rgba(255,159,67,0.12);border:1px solid var(--orange);color:var(--orange);
        font-family:var(--font-mono);font-size:0.6rem;font-weight:700;padding:2px 8px;border-radius:99px;">
        ${attemptCount} attempt${attemptCount>1?"s":""} — keep going!</span>`
    : "";

  const draftBadge = hasDraft && !isSolved
    ? `<span style="background:rgba(0,212,255,0.1);border:1px solid var(--accent-dim);color:var(--accent);
        font-family:var(--font-mono);font-size:0.6rem;font-weight:700;padding:2px 8px;border-radius:99px;"
        title="Your last query has been restored">💾 Draft Restored</span>`
    : "";

  // ── Progressive hint section ──
  const hints = q.hints || [`Try: ${q.hint}`, q.hint, q.hint];
  const hintCost = [0, 3, 3, 4];  // cost to reveal level 1, 2, 3
  const totalPenalty = hintCost.slice(1, hintLevel + 1).reduce((a,b) => a+b, 0);

  let hintHtml = "";
  if (hintLevel === 0) {
    hintHtml = `
      <div style="background:var(--bg-3);border:1px solid var(--border);border-radius:6px;
        padding:12px 16px;margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
          <div style="font-family:var(--font-mono);font-size:0.62rem;font-weight:700;text-transform:uppercase;
            letter-spacing:0.1em;color:var(--text-3)">💡 Hints</div>
          <span style="font-family:var(--font-mono);font-size:0.6rem;color:var(--text-3)">3 levels available</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-3);margin-bottom:10px">
          Hints cost points. Try solving it yourself first.
        </div>
        <button class="btn btn-ghost btn-sm hint-reveal-btn" data-qid="${q.id}" data-next="1"
          style="color:var(--yellow);border-color:rgba(255,209,102,0.3)">
          💡 Get Hint 1 <span style="opacity:0.6;font-size:0.6rem">(-${hintCost[1]} pts)</span>
        </button>
      </div>`;
  } else {
    const revealedHints = hints.slice(0, hintLevel).map((h, i) => {
      const labels = ["Nudge", "Directional", "Near Answer"];
      const colors = ["var(--text-2)", "var(--accent)", "var(--yellow)"];
      return `
        <div style="margin-bottom:10px">
          <div style="font-family:var(--font-mono);font-size:0.58rem;font-weight:700;text-transform:uppercase;
            letter-spacing:0.08em;color:${colors[i]};margin-bottom:4px">Hint ${i+1} · ${labels[i]}</div>
          <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-1);line-height:1.6">${escapeHtml(h)}</div>
        </div>`;
    }).join('<div style="border-top:1px solid var(--border);margin:10px 0"></div>');

    const nextBtn = hintLevel < 3
      ? `<button class="btn btn-ghost btn-sm hint-reveal-btn" data-qid="${q.id}" data-next="${hintLevel + 1}"
          style="color:var(--yellow);border-color:rgba(255,209,102,0.3);margin-top:10px">
          💡 Get Hint ${hintLevel + 1} <span style="opacity:0.6;font-size:0.6rem">(-${hintCost[hintLevel + 1]} pts)</span>
        </button>`
      : `<div style="font-family:var(--font-mono);font-size:0.65rem;color:var(--text-3);margin-top:10px">All hints revealed.</div>`;

    const penaltyNote = totalPenalty > 0
      ? `<div style="font-family:var(--font-mono);font-size:0.6rem;color:var(--red);margin-bottom:10px">
          −${totalPenalty} pts from hints</div>`
      : "";

    hintHtml = `
      <div style="background:var(--bg-3);border:1px solid var(--border);border-radius:6px;
        padding:12px 16px;margin-bottom:14px">
        <div style="font-family:var(--font-mono);font-size:0.62rem;font-weight:700;text-transform:uppercase;
          letter-spacing:0.1em;color:var(--text-3);margin-bottom:10px">💡 Hints</div>
        ${penaltyNote}
        ${revealedHints}
        ${nextBtn}
      </div>`;
  }

  // ── Expected output preview ──
  const expectedResult = runQuery(q.answer);
  let expectedHtml = "";
  if (expectedResult && !expectedResult.error && expectedResult.isSelect && expectedResult.rows.length > 0) {
    const previewRows = expectedResult.rows.slice(0, 5);
    const moreCount   = expectedResult.rows.length - previewRows.length;
    const headerCells = expectedResult.columns.map(c =>
      `<th style="padding:5px 10px;text-align:left;font-size:0.6rem;text-transform:uppercase;
        letter-spacing:0.06em;color:var(--text-3);border-bottom:1px solid var(--border);
        white-space:nowrap">${escapeHtml(c)}</th>`).join("");
    const bodyRows = previewRows.map(row =>
      `<tr>${row.map(val => {
        if (val === null) return `<td style="padding:5px 10px;font-size:0.68rem;color:var(--text-3);font-style:italic;border-bottom:1px solid var(--border)">NULL</td>`;
        if (typeof val === "number") return `<td style="padding:5px 10px;font-size:0.68rem;color:var(--yellow);border-bottom:1px solid var(--border)">${val}</td>`;
        return `<td style="padding:5px 10px;font-size:0.68rem;color:var(--text-1);border-bottom:1px solid var(--border);max-width:180px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(String(val))}</td>`;
      }).join("")}</tr>`).join("");

    expectedHtml = `
      <div style="margin-bottom:14px">
        <div style="font-family:var(--font-mono);font-size:0.62rem;font-weight:700;text-transform:uppercase;
          letter-spacing:0.1em;color:var(--text-3);margin-bottom:8px">
          🎯 Expected Output
          <span style="font-weight:400;color:var(--text-3)"> · ${expectedResult.rows.length} row${expectedResult.rows.length !== 1 ? "s" : ""} total</span>
        </div>
        <div style="overflow-x:auto;border:1px solid var(--border);border-radius:6px;background:var(--bg-2)">
          <table style="width:100%;border-collapse:collapse;font-family:var(--font-mono)">
            <thead><tr>${headerCells}</tr></thead>
            <tbody>${bodyRows}</tbody>
          </table>
          ${moreCount > 0 ? `<div style="padding:6px 10px;font-family:var(--font-mono);font-size:0.62rem;
            color:var(--text-3);border-top:1px solid var(--border)">+ ${moreCount} more row${moreCount !== 1 ? "s" : ""} not shown</div>` : ""}
        </div>
      </div>`;
  }

  resultsBody.innerHTML = `
    <div style="padding:20px;animation:fade-in 0.2s ease">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap">
        <span style="font-family:var(--font-mono);font-size:0.65rem;font-weight:700;text-transform:uppercase;
          letter-spacing:0.1em;color:${levelColor[q.level]}">Q${q.id} · ${q.level}</span>
        <span style="font-size:0.9rem;font-weight:700;color:var(--text-0)">${q.title}</span>
        ${statusBadge}
        ${draftBadge}
      </div>
      <p style="font-size:0.82rem;color:var(--text-1);line-height:1.7;margin-bottom:16px">${q.description}</p>
      ${mysqlNote}
      ${hintHtml}
      ${expectedHtml}
      ${attempts.length ? renderAttemptHistory(attempts) : ""}
      <div style="margin-top:16px;font-family:var(--font-mono);font-size:0.72rem;color:var(--text-3)">
        Write your query in the editor → press <span style="color:var(--accent)">▶ Run Query</span> to check
      </div>
    </div>`;

  resultsMeta.innerHTML = "";
  exportBtn.style.display = "none";

  // ── Hint reveal button handler ──
  resultsBody.querySelectorAll(".hint-reveal-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qId  = +btn.dataset.qid;
      const next = +btn.dataset.next;
      const cost = [0, 3, 3, 4][next];

      // Deduct points only if they have enough (min 0)
      if (progress.score >= cost) {
        progress.score -= cost;
      } else {
        progress.score = 0;
      }
      saveHintLevel(qId, next);
      saveProgress(progress);
      updateProgressUI();
      showQuestionHint(currentQuestion);   // re-render with new hint level
      setTimeout(() => editor.focus(), 0);
    });
  });
}

function renderAttemptHistory(attempts) {
  const recent = [...attempts].reverse().slice(0, 5);
  const rows = recent.map(a => {
    const d = new Date(a.ts);
    const timeStr = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const dateStr = d.toLocaleDateString([], { month: "short", day: "numeric" });
    return `<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--border)">
      <span style="color:${a.correct ? "var(--green)" : "var(--red)"};font-size:0.75rem">${a.correct ? "✓" : "✗"}</span>
      <code style="flex:1;font-size:0.65rem;color:var(--text-2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(a.sql)}</code>
      <span style="font-size:0.6rem;color:var(--text-3);white-space:nowrap">${dateStr} ${timeStr}</span>
    </div>`;
  }).join("");

  return `
    <div style="margin-top:16px">
      <div style="font-family:var(--font-mono);font-size:0.62rem;font-weight:700;text-transform:uppercase;
        letter-spacing:0.1em;color:var(--text-3);margin-bottom:8px">🔁 Recent Attempts</div>
      ${rows}
    </div>`;
}

// ── Level Tabs ──
levelTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    levelTabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentLevel = tab.dataset.level;
    renderQuestions();
  });
});

// ── Search ──
qSearch.addEventListener("input", (e) => {
  searchTerm = e.target.value.toLowerCase().trim();
  renderQuestions();
});

// ══════════════════════════════════════════
//  SQL EDITOR
// ══════════════════════════════════════════


function updateLineNums() {
  const lines = sqlEditor.value.split("\n").length;
  lineNums.textContent = Array.from({ length: lines }, (_, i) => i + 1).join("\n");
}

function syncScroll() { lineNums.scrollTop = sqlEditor.scrollTop; }

function handleEditorKeys(e) {
  if (e.key === "Tab") {
    e.preventDefault();
    const start = sqlEditor.selectionStart;
    const end   = sqlEditor.selectionEnd;
    sqlEditor.value = sqlEditor.value.slice(0, start) + "  " + sqlEditor.value.slice(end);
    sqlEditor.selectionStart = sqlEditor.selectionEnd = start + 2;
    updateLineNums();
  }
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    executeQuery();
  }
}

runBtn.addEventListener("click", executeQuery);

clearBtn.addEventListener("click", () => {
  editor.setValue("");
  editor.clearHistory();
  editor.focus();
  updateLineNums();
  // Also clear the saved draft so next visit starts fresh
  if (currentQuestion) saveDraft(currentQuestion.id, "");
  resultsBody.innerHTML = `<div class="results-placeholder"><div class="placeholder-icon">⚡</div><div class="placeholder-text">Run a query to see results</div></div>`;
  resultsMeta.innerHTML = "";
  exportBtn.style.display = "none";
});

resetBtn.addEventListener("click", async () => {
  if (!confirm("Reset the database to its original state? All custom changes will be lost.")) return;
  resetBtn.textContent = "Resetting…";
  resetBtn.disabled = true;
  try {
    await resetDB();
    resultsBody.innerHTML = `
      <div style="padding:24px">
        <div class="error-box" style="background:rgba(0,232,150,0.08);border-color:var(--green-dim)">
          <div class="error-label" style="color:var(--green)">✓ Database Reset</div>
          <div class="error-message" style="color:var(--green)">Database has been restored to its original state.</div>
        </div>
      </div>`;
    resultsMeta.innerHTML = `<span class="meta-ok">Database reset successfully</span>`;
  } catch (err) { alert("Reset failed: " + err.message); }
  resetBtn.textContent = "⟳ Reset DB";
  resetBtn.disabled = false;
});

// ══════════════════════════════════════════
//  QUERY EXECUTION + VALIDATION
// ══════════════════════════════════════════

function executeQuery() {
  const sql = editor.getValue().trim();
  if (!sql) return;
  setTimeout(() => editor.focus(), 0);

  // ── Auto-save draft for this question ──
  if (currentQuestion) {
    saveDraft(currentQuestion.id, editor.getValue());
  }

  // If no question selected, just run freely
  if (!currentQuestion) {
    const result = runQuery(sql);
    displayResult(result, null, null);
    return;
  }

  const result = runQuery(sql);

  let correct      = null;
  let failReason   = null;

  if (result.isSelect && !result.error) {
    const validation = validateAnswerFull(result);
    correct    = validation.pass;
    failReason = validation.pass ? null : validation.reason;
  }

  // Record attempt only if query ran without error
  if (!result.error) {
    recordAttempt(currentQuestion.id, sql, !!correct);
  }

  displayResult(result, correct, failReason);
}

function displayResult(result, correct, failReason) {
  if (result.error) {
    resultsBody.innerHTML = `
      <div class="results-error fade-in">
        <div class="error-box">
          <div class="error-label">⚠ SQL Error</div>
          <div class="error-message">${escapeHtml(result.error)}</div>
        </div>
        <div style="margin-top:12px;font-family:var(--font-mono);font-size:0.68rem;color:var(--text-3)">
          Execution time: ${result.time}ms
        </div>
      </div>`;
    resultsMeta.innerHTML = `<span class="meta-err">Error</span> <span class="meta-time">· ${result.time}ms</span>`;
    exportBtn.style.display = "none";
    lastResults = null;
    return;
  }

  if (!result.isSelect) {
    resultsBody.innerHTML = `
      <div style="padding:20px;animation:fade-in 0.2s ease">
        <div class="error-box" style="background:rgba(0,232,150,0.08);border-color:var(--green-dim)">
          <div class="error-label" style="color:var(--green)">✓ Query Executed Successfully</div>
          <div class="error-message" style="color:var(--green)">${result.rowsAffected} row(s) affected</div>
        </div>
        <div style="margin-top:12px;font-family:var(--font-mono);font-size:0.68rem;color:var(--text-3)">
          Execution time: ${result.time}ms
        </div>
      </div>`;
    resultsMeta.innerHTML = `<span class="meta-ok">✓ ${result.rowsAffected} row(s) affected</span> <span class="meta-time">· ${result.time}ms</span>`;
    exportBtn.style.display = "none";
    lastResults = null;
    return;
  }

  lastResults = result;

  // ── Validation banner ──
  let validationBanner = "";
  if (correct === true) {
    const firstSolve = !progress.solved[currentQuestion?.id];
    validationBanner = `
      <div class="validation-banner validation-correct fade-in">
        <span class="v-icon">🎉</span>
        <div>
          <div class="v-title">${firstSolve ? "First Solve! +10 pts" : "Correct Answer!"}</div>
          <div class="v-sub">Your query output matches the expected result.</div>
        </div>
        <button class="btn btn-ghost btn-sm v-next" id="next-q-btn">Next Question →</button>
      </div>`;
  } else if (correct === false) {
    validationBanner = `
      <div class="validation-banner validation-wrong fade-in">
        <span class="v-icon">✗</span>
        <div>
          <div class="v-title">Not Quite Right</div>
          <div class="v-sub">${escapeHtml(failReason || "The output doesn't match the expected result.")}</div>
        </div>
      </div>`;
  }

  if (result.rows.length === 0) {
    resultsBody.innerHTML = validationBanner + `<div class="results-empty fade-in">Query returned 0 rows.</div>`;
    resultsMeta.innerHTML = `<span class="meta-ok">0 rows</span> <span class="meta-time">· ${result.time}ms</span>`;
    exportBtn.style.display = "none";
  } else {
    const tableHtml = buildTable(result.columns, result.rows);
    resultsBody.innerHTML = validationBanner + `<div class="results-table-wrap fade-in">${tableHtml}</div>`;
    resultsMeta.innerHTML = `
      <span class="meta-ok">✓ ${result.rows.length} row${result.rows.length !== 1 ? "s" : ""}</span>
      <span class="meta-time">· ${result.columns.length} col${result.columns.length !== 1 ? "s" : ""} · ${result.time}ms</span>`;
    exportBtn.style.display = "";
  }

  // Next question button
  const nextBtn = document.getElementById("next-q-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      const idx = QUESTIONS.findIndex(q => q.id === currentQuestion?.id);
      if (idx >= 0 && idx < QUESTIONS.length - 1) {
        selectQuestion(QUESTIONS[idx + 1]);
      }
    });
  }
}

function buildTable(columns, rows) {
  const headerCells = columns.map(col => `<th title="${escapeHtml(col)}">${escapeHtml(col)}</th>`).join("");
  const bodyRows = rows.map(row => {
    const cells = row.map(val => {
      if (val === null)         return `<td class="cell-null">NULL</td>`;
      if (typeof val === "number") return `<td class="cell-num">${val}</td>`;
      return `<td title="${escapeHtml(String(val))}">${escapeHtml(String(val))}</td>`;
    }).join("");
    return `<tr>${cells}</tr>`;
  }).join("");
  return `<table class="results-table"><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
}

// ── CSV Export ──
exportBtn.addEventListener("click", () => {
  if (!lastResults) return;
  const { columns, rows } = lastResults;
  const csvRows = [
    columns.join(","),
    ...rows.map(row => row.map(val => {
      if (val === null) return "";
      const s = String(val);
      return s.includes(",") || s.includes('"') || s.includes("\n") ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(","))
  ];
  const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "sqlab_results.csv"; a.click();
  URL.revokeObjectURL(url);
});

// ══════════════════════════════════════════
//  PROGRESS MODAL (full history)
// ══════════════════════════════════════════

progressBtn.addEventListener("click", () => {
  renderProgressModal();
  progressModal.style.display = "flex";
});
progressClose.addEventListener("click", () => {
  progressModal.style.display = "none";
  setTimeout(() => editor.focus(), 0);
});
progressModal.addEventListener("click", e => { if (e.target === progressModal) progressModal.style.display = "none"; });

function renderProgressModal() {
  const total  = QUESTIONS.length;
  const solved = Object.keys(progress.solved).length;

  // Build per-level stats
  const levels = ["beginner", "intermediate", "advanced"];
  const levelStats = levels.map(lv => {
    const qs = QUESTIONS.filter(q => q.level === lv);
    const done = qs.filter(q => progress.solved[q.id]).length;
    return { lv, total: qs.length, done };
  });

  const levelBars = levelStats.map(s => {
    const pct = Math.round((s.done / s.total) * 100);
    const color = s.lv === "beginner" ? "var(--green)" : s.lv === "intermediate" ? "var(--orange)" : "var(--purple)";
    return `
      <div style="margin-bottom:14px">
        <div style="display:flex;justify-content:space-between;margin-bottom:5px">
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-1);text-transform:capitalize">${s.lv}</span>
          <span style="font-family:var(--font-mono);font-size:0.7rem;color:var(--text-3)">${s.done}/${s.total}</span>
        </div>
        <div style="height:6px;background:var(--bg-3);border-radius:99px;overflow:hidden">
          <div style="height:100%;width:${pct}%;background:${color};border-radius:99px;transition:width 0.5s ease"></div>
        </div>
      </div>`;
  }).join("");

  // Recent attempts across all questions
  const allAttempts = [];
  Object.entries(progress.attempts).forEach(([qId, attempts]) => {
    const q = QUESTIONS.find(q => q.id === +qId);
    attempts.forEach(a => allAttempts.push({ ...a, q }));
  });
  allAttempts.sort((a, b) => b.ts - a.ts);
  const recent = allAttempts.slice(0, 20);

  const historyRows = recent.length === 0
    ? `<div style="text-align:center;color:var(--text-3);font-size:0.78rem;padding:30px">No attempts yet. Start solving!</div>`
    : recent.map(a => {
        const d = new Date(a.ts);
        const timeStr = d.toLocaleDateString([], { month: "short", day: "numeric" }) + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
        return `
          <tr>
            <td style="color:var(--text-3)">#${a.q?.id}</td>
            <td style="color:var(--text-1)">${escapeHtml(a.q?.title || "?")}</td>
            <td style="color:${a.correct ? "var(--green)" : "var(--red)"};font-weight:700">${a.correct ? "✓" : "✗"}</td>
            <td style="color:var(--text-3);font-size:0.65rem;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"><code>${escapeHtml(a.sql)}</code></td>
            <td style="color:var(--text-3);font-size:0.65rem;white-space:nowrap">${timeStr}</td>
          </tr>`;
      }).join("");

  historyBody.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:24px">
      <div class="stat-card">
        <div class="stat-num">${solved}</div>
        <div class="stat-label">Questions Solved</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${progress.score}</div>
        <div class="stat-label">Total Score</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${progress.streak}</div>
        <div class="stat-label">Current Streak</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${allAttempts.length}</div>
        <div class="stat-label">Total Attempts</div>
      </div>
    </div>

    <div style="margin-bottom:24px">
      <div style="font-family:var(--font-mono);font-size:0.65rem;font-weight:700;text-transform:uppercase;
        letter-spacing:0.1em;color:var(--text-3);margin-bottom:14px">Progress by Level</div>
      ${levelBars}
    </div>

    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <div style="font-family:var(--font-mono);font-size:0.65rem;font-weight:700;text-transform:uppercase;
          letter-spacing:0.1em;color:var(--text-3)">Recent Attempts</div>
        <button class="btn btn-danger btn-xs" id="clear-progress-btn">Clear All Progress</button>
      </div>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-family:var(--font-mono);font-size:0.72rem">
          <thead>
            <tr style="color:var(--text-3);font-size:0.62rem;text-transform:uppercase;letter-spacing:0.06em">
              <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border)">#</th>
              <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border)">Question</th>
              <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border)">Result</th>
              <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border)">Query</th>
              <th style="padding:6px 10px;text-align:left;border-bottom:1px solid var(--border)">Time</th>
            </tr>
          </thead>
          <tbody>${historyRows}</tbody>
        </table>
      </div>
    </div>`;

  document.getElementById("clear-progress-btn")?.addEventListener("click", () => {
    if (!confirm("Clear all progress? This cannot be undone.")) return;
    progress = { solved: {}, attempts: {}, score: 0, streak: 0, lastSolvedTs: null };
    saveProgress(progress);
    localStorage.removeItem(DRAFTS_KEY);
    localStorage.removeItem(HINTS_KEY);
    updateProgressUI();
    renderQuestions();
    if (currentQuestion) { editor.setValue(""); editor.clearHistory(); }
    progressModal.style.display = "none";
  });
}

// ══════════════════════════════════════════
//  SCHEMA MODAL
// ══════════════════════════════════════════

schemaBtn.addEventListener("click", () => { renderSchema(); schemaModal.style.display = "flex"; });
schemaClose.addEventListener("click", () => {
  schemaModal.style.display = "none";
  setTimeout(() => editor.focus(), 0);
});
schemaModal.addEventListener("click", e => {
  if (e.target === schemaModal) {
    schemaModal.style.display = "none";
    setTimeout(() => editor.focus(), 0);
  }
});
function renderSchema() {
  const tablesResult = runQuery("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'");
  if (tablesResult.error || tablesResult.rows.length === 0) {
    schemaContent.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-3)">No tables found in database.</div>`;
    return;
  }

  const tables = tablesResult.rows.map(row => {
    const tableName = row[0];
    const infoResult = runQuery(`PRAGMA table_info('${tableName}')`);
    let cols = [];
    if (!infoResult.error && infoResult.rows) {
      cols = infoResult.rows.map(cRow => {
        const cname = cRow[1];
        const ctype = cRow[2];
        const notnull = cRow[3];
        const dflt = cRow[4];
        const pk = cRow[5];
        
        let notes = [];
        if (pk) notes.push("PK");
        if (notnull) notes.push("NOT NULL");
        if (dflt !== null) notes.push("DEFAULT " + dflt);
        
        const fkResult = runQuery(`PRAGMA foreign_key_list('${tableName}')`);
        if (!fkResult.error && fkResult.rows) {
          fkResult.rows.forEach(fk => {
            const fkFrom = fk[3]; 
            const fkTable = fk[2]; 
            if (fkFrom === cname) {
              notes.push(`FK→${fkTable}`);
            }
          });
        }
        
        return { name: cname, type: ctype, note: notes.join(", ") };
      });
    }
    return { name: tableName, cols: cols };
  });

  schemaContent.innerHTML = tables.map(tbl => `
    <div class="schema-card">
      <div class="schema-card-header">📋 ${tbl.name}</div>
      <table>
        <thead><tr><th>Column</th><th>Type</th><th>Notes</th></tr></thead>
        <tbody>
          ${tbl.cols.map(col => `
            <tr>
              <td class="${col.note?.includes("PK") ? "schema-pk" : col.note?.includes("FK") ? "schema-fk" : ""}">${col.name}</td>
              <td><span class="type-tag">${col.type || "UNKNOWN"}</span></td>
              <td style="color:var(--text-3);font-size:0.65rem">${col.note || ""}</td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>`).join("");
}

// ══════════════════════════════════════════
//  THEME TOGGLE
// ══════════════════════════════════════════

function loadTheme() {
  const saved = localStorage.getItem("sqlab_theme") || "dark";
  document.documentElement.dataset.theme = saved;
  themeToggle.textContent = saved === "dark" ? "☀ Light" : "🌙 Dark";
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme;
  const next    = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("sqlab_theme", next);
  themeToggle.textContent = next === "dark" ? "☀ Light" : "🌙 Dark";
  if (typeof editor !== "undefined") {
    editor.setOption("theme", next === "dark" ? "material-darker" : "default");
  }
});

// ══════════════════════════════════════════
//  UTILITIES
// ══════════════════════════════════════════

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
const editor = CodeMirror.fromTextArea(
  document.getElementById("sql-editor"),
  {
    mode: "text/x-sql",
    theme: (document.documentElement.dataset.theme || localStorage.getItem("sqlab_theme") || "dark") === "dark" ? "material-darker" : "default",
    lineNumbers: true,
    indentWithTabs: true,
    smartIndent: true,
    matchBrackets: true,
    autofocus: true,
    extraKeys: {
      "Ctrl-Enter": () => executeQuery(),
      "Cmd-Enter": () => executeQuery()
    }
  }
);
editor.focus();   // set initial cursor

// ── Auto-save draft on every keystroke ──
editor.on("change", () => {
  if (currentQuestion) {
    saveDraft(currentQuestion.id, editor.getValue());
  }
});

document.addEventListener("click", (e) => {
  // don't steal focus when user is typing in search
  if (e.target.closest("#q-search")) return;

  // don't refocus if already inside editor
  if (e.target.closest(".CodeMirror")) return;

  setTimeout(() => editor.focus(), 0);
});