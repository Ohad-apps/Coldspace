const state = {
  caseId: '409',
  activeCase: '409',
  selectedEvidence: null,
  selectedSuspect: null,
  score: 0,
  scanned: new Set(),
  pinned: new Set(),
  contradictions: new Set(),
  cases: {
    '409': {
      title: 'תיק #409 — הלילה שבו נעלם היהלום הכחול',
      culprit: 'technician',
      motive: 'גניבת יהלום למכירה בשוק השחור',
      smokingGun: 'keycard-log',
      evidence: [
        { id: 'security-still', title: 'תמונת אבטחה', text: 'מצלמה קלטה דמות ליד הכספת ב-21:55', hint: 'הדמות לבשת כפפות טכנאי', art: 'rain-slicked Tel Aviv museum gallery at night with a glowing empty vault', seed: 101 },
        { id: 'chat-log', title: 'הודעות נמחקו', text: 'צ\'אט בין האוצר לטכנאי על גישה למערכת', hint: 'נמחק דקות לפני הפסקת החשמל', art: 'encrypted smartphone screen with deleted messages noir', seed: 102 },
        { id: 'receipt', title: 'קבלת חניה', text: 'רכב של האספן יצא ב-22:10', hint: 'האספן טען שנשאר בגלריה', art: 'underground parking receipt crumpled on concrete noir', seed: 103 },
        { id: 'keycard-log', title: 'יומן כרטיס גישה', text: 'כרטיס הטכנאי פתח דלת קומה 3 ב-22:00', hint: 'סותר את טענתו שהיה במוסך', art: 'security camera frame with timestamp overlay noir', seed: 104 },
        { id: 'lab-report', title: 'דוח מעבדה', text: 'שרידי אבק יהלום על כפפות טכנאי', hint: 'הוכחה פיזית ישירה', art: 'shattered glass display case with diamond dust noir', seed: 105 }
      ],
      suspects: [
        { id: 'curator', name: 'אוצר הגלריה', alibi: 'הייתי באירוע VIP עד 22:30', pressure: 0, shattered: false, seed: 201 },
        { id: 'guard', name: 'מאבטח לילה', alibi: 'סיירתי בלובי כל הלילה', pressure: 0, shattered: false, seed: 202 },
        { id: 'collector', name: 'אספן אמנות', alibi: 'הייתי במוסך התת קרקעי', pressure: 0, shattered: false, seed: 203 },
        { id: 'technician', name: 'טכנאי מערכות ראשי', alibi: 'תיקנתי מערכת חשמל במוסך', pressure: 0, shattered: false, seed: 204 }
      ],
      timeline: [
        { time: '21:00', event: 'הגעת אורחים לגאלה', verified: true },
        { time: '21:55', event: 'הפסקת חשמל ל-4 דקות', verified: true },
        { time: '22:00', event: 'כרטיס גישה נוצל בקומה 3', verified: true },
        { time: '22:10', event: 'רכב האספן יצא מהחניון', verified: true },
        { time: '03:00', event: 'גילוי ההיעלמות בבוקר', verified: true }
      ],
      contradictions: [
        { a: '21:55', b: '22:00', label: 'הפסקת חשמל מול גישה לכספת' },
        { a: '22:00', b: '22:10', label: 'נוכחות טכנאי מול יציאת האספן' }
      ]
    },
    '512': {
      title: 'תיק #512: המכתב האחרון על היאכטה בהרצליה',
      culprit: 'captain',
      motive: 'נקמה על פיטורים מהשייט',
      smokingGun: 'captain-log',
      evidence: [
        { id: 'yacht-photo', title: 'תמונת היאכטה', text: 'ספינה עגנה במרינה בהרצליה ב-23:00', hint: 'אורות דולקים בסיפון העליון', art: 'luxury yacht at night Herzliya marina noir', seed: 301 },
        { id: 'letter', title: 'המכתב האחרון', text: 'מכתב התפטרות נמצא בתא הקברניט', hint: 'נכתב שעה לפני ההיעלמות', art: 'handwritten resignation letter on wooden desk noir', seed: 302 },
        { id: 'captain-log', title: 'יומן הקברניט', text: 'רישום יציאה ב-23:45 למים בינלאומיים', hint: 'סותר את טענת הצוות על עגינה', art: 'leather captain logbook with ink stains noir', seed: 303 },
        { id: 'radio-log', title: 'יומן רדיו ימי', text: 'קריאת מצוקה אחרונה ב-00:10', hint: 'הקברניט דיווח על שריפה בסיפון', art: 'marine radio device with frequency dial noir', seed: 304 },
        { id: 'life-jacket', title: 'חליפת הצלה', text: 'נמצאה ריקה על החוף ב-06:00', hint: 'סימני גרירה בחול הרטוב', art: 'orange life jacket on wet sand dawn noir', seed: 305 }
      ],
      suspects: [
        { id: 'captain', name: 'הקברניט', alibi: 'הייתי בגשר הפיקוד כל הלילה', pressure: 0, shattered: false, seed: 401 },
        { id: 'first-mate', name: 'הקצין הראשון', alibi: 'בדקתי את מנוע הסיפון התחתון', pressure: 0, shattered: false, seed: 402 },
        { id: 'owner', name: 'בעל היאכטה', alibi: 'הייתי באירוע על החוף עד חצות', pressure: 0, shattered: false, seed: 403 },
        { id: 'chef', name: 'השף של הספינה', alibi: 'הכנתי ארוחת ערב במטבח', pressure: 0, shattered: false, seed: 404 }
      ],
      timeline: [
        { time: '23:00', event: 'הגעת אורחים למרינה', verified: true },
        { time: '23:45', event: 'היאכטה יצאה למים בינלאומיים', verified: true },
        { time: '00:10', event: 'קריאת מצוקה אחרונה ברדיו', verified: true },
        { time: '06:00', event: 'גילוי חליפת הצלה על החוף', verified: true }
      ],
      contradictions: [
        { a: '23:45', b: '00:10', label: 'יציאה מסודרת מול קריאת מצוקה' }
      ]
    }
  }
};

function init() {
  renderHUD();
  renderHero();
  renderEvidence();
  renderTimeline();
  renderSuspectSelector();
  bindUI();
  window.lucide?.createIcons();
}

function getCase() {
  return state.cases[state.activeCase];
}

function getEvidence(id) {
  return getCase().evidence.find(e => e.id === id);
}

function getSuspect(id) {
  return getCase().suspects.find(s => s.id === id);
}

function renderHUD() {
  const c = getCase();
  const el = document.getElementById('case-selector-btn');
  if (el) el.textContent = `תיק #${c.title.match(/\d+/)?.[0] || state.activeCase}`;
  const titleEl = document.getElementById('case-title');
  if (titleEl) titleEl.textContent = c.title;
  const fill = document.getElementById('progress-fill');
  const val = document.getElementById('progress-value');
  const total = c.evidence.length;
  const scanned = state.scanned.size;
  const pct = total ? Math.round((scanned / total) * 100) : 0;
  if (fill) fill.style.width = `${pct}%`;
  if (val) val.textContent = `${pct}%`;
}

function renderHero() {
  const c = getCase();
  const el = document.getElementById('hero-title');
  if (el) el.textContent = c.title;
}

function evidenceArtSvg(ev) {
  const svgs = {
    'security-still': `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#0b1020"/>
        <rect x="40" y="40" width="520" height="280" rx="8" fill="#111827" stroke="#1f2937" stroke-width="2"/>
        <rect x="60" y="60" width="480" height="240" fill="#000"/>
        <rect x="80" y="80" width="440" height="200" fill="#050505" opacity="0.6"/>
        <text x="300" y="180" font-family="monospace" font-size="14" fill="#38bdf8" text-anchor="middle">CCTV 21:55</text>
        <rect x="250" y="140" width="100" height="80" fill="none" stroke="#ef4444" stroke-width="3"/>
        <circle cx="300" cy="180" r="6" fill="#ef4444"/>
      </svg>`,
    'chat-log': `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#0b1020"/>
        <rect x="40" y="40" width="520" height="280" rx="8" fill="#111827" stroke="#1f2937" stroke-width="2"/>
        <rect x="60" y="60" width="480" height="240" fill="#000"/>
        <rect x="80" y="80" width="440" height="60" rx="6" fill="#1f2937"/>
        <rect x="80" y="160" width="300" height="60" rx="6" fill="#1f2937" opacity="0.3"/>
        <line x1="80" y1="190" x2="380" y2="190" stroke="#ef4444" stroke-width="4"/>
        <text x="300" y="300" font-family="monospace" font-size="14" fill="#38bdf8" text-anchor="middle">DELETED LOGS</text>
      </svg>`,
    'receipt': `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#0b1020"/>
        <rect x="240" y="60" width="120" height="240" rx="4" fill="#111827" stroke="#1f2937" stroke-width="2"/>
        <rect x="260" y="80" width="80" height="20" fill="#38bdf8" opacity="0.2"/>
        <rect x="260" y="110" width="80" height="10" fill="#38bdf8" opacity="0.2"/>
        <rect x="260" y="140" width="80" height="10" fill="#38bdf8" opacity="0.2"/>
        <rect x="260" y="170" width="80" height="10" fill="#38bdf8" opacity="0.2"/>
        <rect x="260" y="200" width="80" height="10" fill="#38bdf8" opacity="0.2"/>
        <rect x="260" y="230" width="80" height="10" fill="#38bdf8" opacity="0.2"/>
        <text x="300" y="300" font-family="monospace" font-size="12" fill="#ef4444" text-anchor="middle">22:10 EXIT</text>
      </svg>`,
    'keycard-log': `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#0b1020"/>
        <rect x="40" y="40" width="520" height="280" rx="8" fill="#111827" stroke="#1f2937" stroke-width="2"/>
        <rect x="60" y="60" width="480" height="240" fill="#000"/>
        <rect x="80" y="80" width="440" height="40" rx="4" fill="#1f2937"/>
        <rect x="80" y="140" width="440" height="100" rx="4" fill="#1f2937" opacity="0.3"/>
        <text x="300" y="120" font-family="monospace" font-size="14" fill="#38bdf8" text-anchor="middle">ACCESS LOG FLOOR 3</text>
        <text x="300" y="200" font-family="monospace" font-size="14" fill="#ef4444" text-anchor="middle">22:00 SWIPE</text>
      </svg>`,
    'lab-report': `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360">
        <rect width="600" height="360" fill="#0b1020"/>
        <rect x="40" y="40" width="520" height="280" rx="8" fill="#111827" stroke="#1f2937" stroke-width="2"/>
        <rect x="60" y="60" width="480" height="240" fill="#000"/>
        <rect x="100" y="100" width="400" height="160" rx="8" fill="#111827" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="300" cy="180" r="40" fill="none" stroke="#ef4444" stroke-width="4"/>
        <text x="300" y="185" font-family="monospace" font-size="14" fill="#ef4444" text-anchor="middle">DIAMOND DUST</text>
      </svg>`
  };
  return svgs[ev.id] || svgs['security-still'];
}

function renderEvidence() {
  const c = getCase();
  const el = document.getElementById('evidence-grid');
  if (!el) return;
  el.innerHTML = c.evidence.map(ev => {
    const isScanned = state.scanned.has(ev.id);
    const isPinned = state.pinned.has(ev.id);
    const isSelected = state.selectedEvidence === ev.id;
    const status = isScanned ? (state.contradictions.has(ev.id) ? 'status-contradiction' : 'status-scanned') : 'status-new';
    const statusText = isScanned ? (state.contradictions.has(ev.id) ? 'סותר אליבי' : 'נסרק') : 'חדש';
    return `
      <div class="evidence-item ${isSelected ? 'selected' : ''}" data-id="${ev.id}">
        <div class="evidence-art">${evidenceArtSvg(ev)}</div>
        <div class="evidence-stamp">סודי ביותר</div>
        <div class="evidence-body">
          <div class="evidence-title rtl-text">${ev.title}</div>
          <div class="evidence-text rtl-text">${ev.text}</div>
        </div>
        <div class="evidence-status ${status}" title="${statusText}">${statusText}</div>
      </div>
    `;
  }).join('');
  el.querySelectorAll('.evidence-item').forEach(item => {
    item.addEventListener('click', () => openBottomSheet(item.dataset.id));
  });
}

function renderTimeline() {
  const c = getCase();
  const el = document.getElementById('timeline-container');
  if (!el) return;
  el.innerHTML = c.timeline.map((t, i) => {
    const links = c.contradictions.filter(cn => cn.a === t.time || cn.b === t.time);
    const hasLink = links.length > 0;
    const isConflict = state.contradictions.has(t.time);
    const linkHtml = hasLink ? `<button class="timeline-link ${isConflict ? 'active' : ''}" data-index="${i}">קשר סתירה</button>` : '';
    return `
      <div class="timeline-item ${isConflict ? 'conflict' : ''}" data-index="${i}">
        <span class="timeline-time mono">${t.time}</span>
        <span class="rtl-text timeline-event">${t.event}</span>
        ${linkHtml}
      </div>
    `;
  }).join('');
  el.querySelectorAll('.timeline-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const index = Number(btn.dataset.index);
      toggleContradiction(index);
    });
  });
}

function toggleContradiction(index) {
  const c = getCase();
  const t = c.timeline[index];
  const cn = c.contradictions.find(cn => cn.a === t.time || cn.b === t.time);
  if (!cn) return;
  const other = cn.a === t.time ? cn.b : cn.a;
  if (state.contradictions.has(t.time)) {
    state.contradictions.delete(t.time);
    state.contradictions.delete(other);
    state.score = Math.max(0, state.score - 20);
  } else {
    state.contradictions.add(t.time);
    state.contradictions.add(other);
    state.score += 20;
  }
  renderTimeline();
  renderHUD();
  showToast(`נרשמה סתירה: ${cn.label}`);
}

function renderSuspectSelector() {
  const c = getCase();
  const el = document.getElementById('suspect-selector');
  if (!el) return;
  el.innerHTML = c.suspects.map(s => {
    const active = state.selectedSuspect === s.id;
    return `
      <button class="suspect-pill ${active ? 'active' : ''}" data-id="${s.id}">
        <span>${s.name}</span>
      </button>
    `;
  }).join('');
  el.querySelectorAll('.suspect-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedSuspect = btn.dataset.id;
      renderSuspectSelector();
      renderSuspectDossier();
    });
  });
  if (c.suspects.length && !state.selectedSuspect) {
    state.selectedSuspect = c.suspects[0].id;
    renderSuspectSelector();
    renderSuspectDossier();
  }
}

function renderSuspectDossier() {
  const c = getCase();
  const s = getSuspect(state.selectedSuspect);
  const el = document.getElementById('suspect-dossier');
  if (!el || !s) return;
  el.innerHTML = `
    <div class="dossier-header">
      <img src="https://api.dicebear.com/9.x/notionists/svg?seed=${s.seed}" alt="${s.name}" class="dossier-portrait">
      <div class="dossier-info">
        <div class="dossier-name rtl-text">${s.name}</div>
        <div class="dossier-alibi rtl-text">${s.alibi}</div>
        <div class="dossier-pressure rtl-text mono">לחץ: ${s.pressure} ${s.shattered ? '| האליבי נשבר!' : ''}</div>
      </div>
    </div>
    <div class="dossier-actions">
      <button class="interaction-btn outline" id="btn-present-evidence">הטח ראיה</button>
    </div>
  `;
  const btn = el.querySelector('#btn-present-evidence');
  if (btn) btn.addEventListener('click', () => openInterrogation(s.id));
}

function openBottomSheet(evId) {
  const ev = getEvidence(evId);
  if (!ev) return;
  state.selectedEvidence = evId;
  document.getElementById('sheet-art').innerHTML = evidenceArtSvg(ev);
  document.getElementById('sheet-title').textContent = ev.title;
  document.getElementById('sheet-text').textContent = ev.text;
  const cluesEl = document.getElementById('sheet-clues');
  const isScanned = state.scanned.has(evId);
  cluesEl.classList.toggle('hidden', !isScanned);
  if (isScanned) {
    cluesEl.innerHTML = `
      <h4>ממצאי מעבדה</h4>
      <div class="clue-item rtl-text">${ev.hint}</div>
      <div class="clue-item rtl-text">חותמת זמן מטאדטאז ועקבות כימיים משטח הזיהוי.</div>
    `;
  }
  document.getElementById('btn-forensic').onclick = (e) => {
    e.stopPropagation();
    toggleForensic(evId);
  };
  document.getElementById('btn-confront').onclick = (e) => {
    e.stopPropagation();
    closeBottomSheet();
    openInterrogation(null, evId);
  };
  renderEvidence();
  document.getElementById('bottom-sheet').classList.remove('hidden');
}

function closeBottomSheet() {
  document.getElementById('bottom-sheet').classList.add('hidden');
}

function toggleForensic(evId) {
  if (state.scanned.has(evId)) {
    state.scanned.delete(evId);
    state.score = Math.max(0, state.score - 10);
  } else {
    state.scanned.add(evId);
    state.score += 10;
  }
  renderHUD();
  renderEvidence();
  const sheet = document.getElementById('bottom-sheet');
  if (!sheet.classList.contains('hidden')) {
    const cluesEl = document.getElementById('sheet-clues');
    const isScanned = state.scanned.has(evId);
    cluesEl.classList.toggle('hidden', !isScanned);
    if (isScanned) {
      const ev = getEvidence(evId);
      cluesEl.innerHTML = `
        <h4>ממצאי מעבדה</h4>
        <div class="clue-item rtl-text">${ev.hint}</div>
        <div class="clue-item rtl-text">חותמת זמן מטאדטאז ועקבות כימיים משטח הזיהוי.</div>
      `;
    }
  }
  showToast(isScanned ? 'הסריקה בוצעה' : 'הסריקה בוטלה');
}

function openInterrogation(suspectId, evidenceId) {
  const s = getSuspect(suspectId || state.selectedSuspect);
  if (!s) return;
  state.selectedSuspect = s.id;
  if (evidenceId) state.selectedEvidence = evidenceId;
  document.getElementById('drawer-alibi-text').textContent = s.alibi;
  document.getElementById('pulse-fill').style.width = `${s.pressure}%`;
  document.getElementById('pulse-value').textContent = `${s.pressure} BPM`;
  renderClueChips();
  document.getElementById('drawer-result').classList.add('hidden');
  document.getElementById('interrogation-drawer').classList.remove('hidden');
  renderSuspectSelector();
  renderSuspectDossier();
}

function closeInterrogation() {
  document.getElementById('interrogation-drawer').classList.add('hidden');
}

function renderClueChips() {
  const c = getCase();
  const el = document.getElementById('drawer-clues-list');
  if (!el) return;
  el.innerHTML = c.evidence.map(ev => {
    const active = state.selectedEvidence === ev.id;
    const scanned = state.scanned.has(ev.id);
    return `<button class="clue-chip ${active ? 'active' : ''} ${!scanned ? 'opacity-50' : ''}" data-id="${ev.id}" ${!scanned ? 'disabled' : ''}>${ev.title}</button>`;
  }).join('');
  el.querySelectorAll('.clue-chip').forEach(btn => {
    if (btn.disabled) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.selectedEvidence = btn.dataset.id;
      renderClueChips();
    });
  });
}

function presentEvidence() {
  const c = getCase();
  const s = getSuspect(state.selectedSuspect);
  const ev = getEvidence(state.selectedEvidence);
  if (!s || !ev) {
    showToast('בחר חשוד וראיה');
    return;
  }
  const contradicts = (s.id === 'technician' && ev.id === 'keycard-log') ||
                      (s.id === 'collector' && ev.id === 'receipt') ||
                      (s.id === 'captain' && ev.id === 'captain-log') ||
                      (s.id === 'first-mate' && ev.id === 'captain-log');
  if (contradicts) {
    s.shattered = true;
    s.pressure = 100;
    state.score += 50;
    state.contradictions.add(ev.id);
    showResult(`האליבי נשבר! ${s.name} נשבר תחת הלחץ.`, true);
  } else {
    s.pressure = Math.min(100, s.pressure + 25);
    showResult('הראיה לא סותרת את האליבי.', false);
  }
  document.getElementById('pulse-fill').style.width = `${s.pressure}%`;
  document.getElementById('pulse-value').textContent = `${s.pressure} BPM`;
  renderHUD();
  renderSuspectSelector();
  renderSuspectDossier();
}

function showResult(text, success) {
  const el = document.getElementById('drawer-result');
  el.classList.remove('hidden');
  el.innerHTML = `
    <div style="padding:1rem;border-radius:0.6rem;background:${success ? 'rgba(239,68,68,0.15)' : 'rgba(56,189,248,0.1)'};border:1px solid ${success ? 'var(--crimson)' : 'var(--cyan)'};color:${success ? 'var(--crimson)' : 'var(--cyan)'};font-weight:700;">
      ${text}
    </div>
  `;
}

function bindUI() {
  document.getElementById('sheet-close')?.addEventListener('click', closeBottomSheet);
  document.getElementById('drawer-close')?.addEventListener('click', closeInterrogation);
  document.getElementById('bottom-sheet')?.addEventListener('click', (e) => {
    if (e.target.id === 'bottom-sheet') closeBottomSheet();
  });
  document.getElementById('interrogation-drawer')?.addEventListener('click', (e) => {
    if (e.target.id === 'interrogation-drawer') closeInterrogation();
  });

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById(`page-${btn.dataset.tab}`).classList.add('active');
      if (btn.dataset.tab === 'solve') renderSolveSelects();
      window.lucide?.createIcons();
    });
  });

  document.querySelectorAll('.filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderEvidence();
    });
  });

  document.getElementById('case-selector-btn')?.addEventListener('click', () => {
    const next = state.activeCase === '409' ? '512' : '409';
    state.activeCase = next;
    state.selectedEvidence = null;
    state.selectedSuspect = null;
    renderHUD();
    renderHero();
    renderEvidence();
    renderTimeline();
    renderSuspectSelector();
  });

  document.getElementById('submit-indictment')?.addEventListener('click', submitIndictment);
  document.getElementById('reset-game')?.addEventListener('click', resetGame);

  document.getElementById('drawer-clues-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.clue-chip');
    if (btn) {
      state.selectedEvidence = btn.dataset.id;
      renderClueChips();
    }
  });

  document.getElementById('btn-present-evidence')?.addEventListener('click', presentEvidence);
}

function renderSolveSelects() {
  const c = getCase();
  const culpritSel = document.getElementById('culprit-select');
  const evidenceSel = document.getElementById('evidence-select');
  const motiveSel = document.getElementById('motive-select');
  if (culpritSel) {
    culpritSel.innerHTML = '<option value="">בחר חשוד</option>' + c.suspects.map(s => `<option value="${s.id}">${s.name}</option>`).join('');
  }
  if (evidenceSel) {
    evidenceSel.innerHTML = '<option value="">בחר ראיה</option>' + c.evidence.map(ev => `<option value="${ev.id}">${ev.title}</option>`).join('');
  }
  if (motiveSel) {
    motiveSel.innerHTML = '<option value="">בחר מניע</option>' +
      `<option value="theft">גניבת יהלום למכירה בשוק השחור</option>` +
      `<option value="revenge">נקמה על פיטורים</option>` +
      `<option value="sabotage">השבתת מערכת</option>`;
  }
}

function submitIndictment() {
  const c = getCase();
  const culprit = document.getElementById('culprit-select').value;
  const gun = document.getElementById('evidence-select').value;
  const motive = document.getElementById('motive-select').value;
  const correct = culprit === c.culprit && gun === c.smokingGun && motive === c.motive;
  document.getElementById('verdict-stamp').textContent = correct ? 'אשם' : 'זוכה';
  document.getElementById('verdict-stamp').style.color = correct ? 'var(--crimson)' : 'var(--cyan)';
  document.getElementById('verdict-stamp').style.borderColor = correct ? 'var(--crimson)' : 'var(--cyan)';
  document.getElementById('verdict-title').textContent = correct ? 'צדק יצא לאור' : 'טעית בחקירה';
  document.getElementById('verdict-details').innerHTML = `
    <div class="rtl-text">החשוד שבחרת: ${culprit ? getSuspect(culprit)?.name : 'לא נבחר'}</div>
    <div class="rtl-text">האשם האמיתי: ${c.suspects.find(s => s.id === c.culprit)?.name}</div>
    <div class="rtl-text">ראיה מכרעת: ${c.smokingGun}</div>
    <div class="rtl-text">מניע: ${c.motive}</div>
    <div class="rtl-text" style="margin-top:0.5rem;">דירוך בלש: ${correct ? 'בלש מאסטר' : 'מתמחה'}</div>
  `;
  document.getElementById('verdict-screen').classList.remove('hidden');
}

function resetGame() {
  const c = getCase();
  c.suspects.forEach(s => { s.pressure = 0; s.shattered = false; });
  state.selectedEvidence = null;
  state.selectedSuspect = null;
  state.scanned = new Set();
  state.pinned = new Set();
  state.contradictions = new Set();
  state.score = 0;
  document.getElementById('verdict-screen')?.classList.add('hidden');
  renderHUD();
  renderEvidence();
  renderTimeline();
  renderSuspectSelector();
  closeInterrogation();
}

function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 2500);
}

window.app = { init };

document.addEventListener('DOMContentLoaded', init);