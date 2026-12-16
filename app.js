const state = {
  caseId: '409',
  activeCase: '409',
  selectedEvidence: null,
  selectedSuspect: null,
  score: 0,
  scanned: new Set(),
  pinned: new Set(),
  contradictions: new Set(),
  board: { x: 0, y: 0, scale: 1 },
  connections: [],
  cases: {
    '409': {
      title: 'תיק #409 — הלילה שבו נעלם היהלום הכחול',
      culprit: 'technician',
      motive: 'גניבת יהלום למכירה בשוק השחור',
      smokingGun: 'keycard-log',
      evidence: [
        { id: 'security-still', title: 'תמונת אבטחה', text: 'מצלמה קלטה דמות ליד הכספת ב-21:55', hint: 'הדמות לבשת כפפות טכנאי', art: './asset-17734b4a.jpg', seed: 101 },
        { id: 'chat-log', title: 'הודעות נמחקו', text: 'צ\'אט בין האוצר לטכנאי על גישה למערכת', hint: 'נמחק דקות לפני הפסקת החשמל', art: './asset-fe69613e.jpg', seed: 102 },
        { id: 'receipt', title: 'קבלת חניה', text: 'רכב של האספן יצא ב-22:10', hint: 'האספן טען שנשאר בגלריה', art: './asset-76eb98fa.jpg', seed: 103 },
        { id: 'keycard-log', title: 'יומן כרטיס גישה', text: 'כרטיס הטכנאי פתח דלת קומה 3 ב-22:00', hint: 'סותר את טענתו שהיה במוסך', art: './asset-d7f26926.jpg', seed: 104 },
        { id: 'lab-report', title: 'דוח מעבדה', text: 'שרידי אבק יהלום על כפפות טכנאי', hint: 'הוכחה פיזית ישירה', art: './asset-dc5f59f1.jpg', seed: 105 }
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
        { id: 'yacht-photo', title: 'תמונת היאכטה', text: 'ספינה עגנה במרינה בהרצליה ב-23:00', hint: 'אורות דולקים בסיפון העליון', art: './asset-5f8e0b34.jpg', seed: 301 },
        { id: 'letter', title: 'המכתב האחרון', text: 'מכתב התפטרות נמצא בתא הקברניט', hint: 'נכתב שעה לפני ההיעלמות', art: './asset-23ef9bbf.jpg', seed: 302 },
        { id: 'captain-log', title: 'יומן הקברניט', text: 'רישום יציאה ב-23:45 למים בינלאומיים', hint: 'סותר את טענת הצוות על עגינה', art: './asset-f2b21075.jpg', seed: 303 },
        { id: 'radio-log', title: 'יומן רדיו ימי', text: 'קריאת מצוקה אחרונה ב-00:10', hint: 'הקברניט דיווח על שריפה בסיפון', art: './asset-77583371.jpg', seed: 304 },
        { id: 'life-jacket', title: 'חליפת הצלה', text: 'נמצאה ריקה על החוף ב-06:00', hint: 'סימני גרירה בחול הרטוב', art: './asset-beb6aa60.jpg', seed: 305 }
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
  renderBoard();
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
  const el = document.getElementById('case-title');
  if (el) el.textContent = c.title;
  const fill = document.getElementById('progress-fill');
  const val = document.getElementById('progress-value');
  const total = c.evidence.length;
  const scanned = state.scanned.size;
  const pct = total ? Math.round((scanned / total) * 100) : 0;
  if (fill) fill.style.width = `${pct}%`;
  if (val) val.textContent = `${pct}%`;
}

function boardItemX(id, type) {
  const c = getCase();
  const items = type === 'suspect' ? c.suspects : c.evidence;
  const idx = items.findIndex(i => i.id === id);
  const count = items.length;
  const col = idx % 3;
  const row = Math.floor(idx / 3);
  return { x: 120 + col * 260, y: 120 + row * 220 };
}

function renderBoard() {
  const c = getCase();
  const el = document.getElementById('evidence-grid');
  if (!el) return;
  el.innerHTML = '';

  const viewport = document.createElement('div');
  viewport.className = 'board-viewport';
  viewport.style.transform = `translate(${state.board.x}px, ${state.board.y}px) scale(${state.board.scale})`;

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.className = 'board-strings';
  svg.style.position = 'absolute';
  svg.style.inset = '0';
  svg.style.pointerEvents = 'none';
  svg.style.width = '100%';
  svg.style.height = '100%';

  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const filter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
  filter.setAttribute('id', 'yarn-glow');
  filter.innerHTML = `<feGaussianBlur stdDeviation="1.5" result="blur"/><feComposite in="SourceGraphic" in2="blur" operator="over"/>`;
  defs.appendChild(filter);
  svg.appendChild(defs);

  const allItems = [];
  c.evidence.forEach(ev => allItems.push({ id: ev.id, type: 'evidence', pos: boardItemX(ev.id, 'evidence') }));
  c.suspects.forEach(s => allItems.push({ id: s.id, type: 'suspect', pos: boardItemX(s.id, 'suspect') }));

  allItems.forEach(item => {
    const pin = document.createElement('div');
    pin.className = `board-pin ${item.type}`;
    pin.dataset.id = item.id;
    pin.style.left = `${item.pos.x}px`;
    pin.style.top = `${item.pos.y}px`;
    pin.addEventListener('click', (e) => {
      e.stopPropagation();
      openFocus(item.type === 'evidence' ? item.id : null, item.type === 'suspect' ? item.id : null);
    });
    viewport.appendChild(pin);

    const img = document.createElement('img');
    img.className = 'board-photo';
    img.src = item.type === 'evidence' ? getEvidence(item.id).art : `https://api.dicebear.com/9.x/notionists/svg?seed=${getSuspect(item.id).seed}`;
    img.alt = item.type === 'evidence' ? getEvidence(item.id).title : getSuspect(item.id).name;
    img.loading = 'lazy';
    pin.appendChild(img);

    const cap = document.createElement('div');
    cap.className = 'board-caption';
    cap.textContent = item.type === 'evidence' ? getEvidence(item.id).title : getSuspect(item.id).name;
    pin.appendChild(cap);

    const pushpin = document.createElement('div');
    pushpin.className = 'pushpin';
    pin.appendChild(pushpin);
  });

  state.connections.forEach(conn => {
    const a = allItems.find(i => i.id === conn.a && i.type === conn.typeA);
    const b = allItems.find(i => i.id === conn.b && i.type === conn.typeB);
    if (!a || !b) return;
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const x1 = a.pos.x + 24, y1 = a.pos.y + 24;
    const x2 = b.pos.x + 24, y2 = b.pos.y + 24;
    const cp1x = (x1 + x2) / 2 + 40, cp1y = (y1 + y2) / 2 - 60;
    const cp2x = (x1 + x2) / 2 - 40, cp2y = (y1 + y2) / 2 + 60;
    path.setAttribute('d', `M ${x1} ${y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`);
    path.setAttribute('stroke', 'var(--crimson)');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('fill', 'none');
    path.setAttribute('filter', 'url(#yarn-glow)');
    svg.appendChild(path);
  });

  viewport.appendChild(svg);
  el.appendChild(viewport);

  const centerBtn = document.createElement('button');
  centerBtn.className = 'board-center-btn';
  centerBtn.innerHTML = '<i data-lucide="rotate-ccw"></i>';
  centerBtn.title = 'מרכז לוח';
  centerBtn.addEventListener('click', centerBoard);
  el.appendChild(centerBtn);

  initBoardPan(viewport);
  window.lucide?.createIcons();
}

function initBoardPan(viewport) {
  let isPanning = false;
  let startX = 0, startY = 0;
  const getClient = (e) => e.touches ? e.touches[0] : e;
  const start = (e) => {
    isPanning = true;
    startX = getClient(e).clientX - state.board.x;
    startY = getClient(e).clientY - state.board.y;
    viewport.style.cursor = 'grabbing';
  };
  const move = (e) => {
    if (!isPanning) return;
    e.preventDefault();
    state.board.x = getClient(e).clientX - startX;
    state.board.y = getClient(e).clientY - startY;
    viewport.style.transform = `translate(${state.board.x}px, ${state.board.y}px) scale(${state.board.scale})`;
  };
  const end = () => { isPanning = false; viewport.style.cursor = 'grab'; };
  viewport.addEventListener('pointerdown', start);
  window.addEventListener('pointermove', move);
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

function centerBoard() {
  state.board.x = 0;
  state.board.y = 0;
  state.board.scale = 1;
  const viewport = document.querySelector('.board-viewport');
  if (viewport) viewport.style.transform = `translate(0, 0) scale(1)`;
}

function addConnection(typeA, idA, typeB, idB) {
  if (state.connections.some(c => c.typeA === typeA && c.a === idA && c.typeB === typeB && c.b === idB)) return;
  state.connections.push({ typeA, a: idA, typeB, b: idB });
  renderBoard();
}

function openFocus(evId, suspectId) {
  state.selectedEvidence = evId;
  state.selectedSuspect = suspectId;
  const sheet = document.getElementById('bottom-sheet');
  if (!sheet) return;
  if (evId) {
    const ev = getEvidence(evId);
    document.getElementById('sheet-art').innerHTML = `<img src="${ev.art}" alt="${ev.title}" class="sheet-art-img">`;
    document.getElementById('sheet-title').textContent = ev.title;
    document.getElementById('sheet-text').textContent = ev.text;
  } else if (suspectId) {
    const s = getSuspect(suspectId);
    document.getElementById('sheet-art').innerHTML = `<img src="https://api.dicebear.com/9.x/notionists/svg?seed=${s.seed}" alt="${s.name}" class="sheet-art-img">`;
    document.getElementById('sheet-title').textContent = s.name;
    document.getElementById('sheet-text').textContent = s.alibi;
  }
  const btnForensic = document.getElementById('btn-forensic');
  const btnConfront = document.getElementById('btn-confront');
  if (btnForensic) btnForensic.onclick = (e) => { e.stopPropagation(); toggleForensic(evId || suspectId); };
  if (btnConfront) btnConfront.onclick = (e) => { e.stopPropagation(); closeBottomSheet(); openInterrogation(suspectId, evId); };
  sheet.classList.remove('hidden');
}

function closeBottomSheet() {
  document.getElementById('bottom-sheet')?.classList.add('hidden');
}

function toggleForensic(id) {
  if (state.scanned.has(id)) {
    state.scanned.delete(id);
    state.score = Math.max(0, state.score - 10);
  } else {
    state.scanned.add(id);
    state.score += 10;
  }
  renderHUD();
  renderBoard();
  const sheet = document.getElementById('bottom-sheet');
  if (!sheet.classList.contains('hidden')) {
    showToast(state.scanned.has(id) ? 'הסריקה בוצעה' : 'הסריקה בוטלה');
  }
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
  document.getElementById('interrogation-drawer')?.classList.add('hidden');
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
    addConnection('evidence', ev.id, 'suspect', s.id);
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
  renderBoard();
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
  if (btn) btn.addEventListener('click', presentEvidence);
}

function bindUI() {
  document.getElementById('sheet-close')?.addEventListener('click', closeBottomSheet);
  document.getElementById('bottom-sheet')?.addEventListener('click', (e) => {
    if (e.target.id === 'bottom-sheet') closeBottomSheet();
  });
  document.getElementById('drawer-close')?.addEventListener('click', closeInterrogation);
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
      if (btn.dataset.tab === 'board') renderBoard();
      window.lucide?.createIcons();
    });
  });

  document.getElementById('case-drawer-btn')?.addEventListener('click', () => {
    const c = getCase();
    document.getElementById('case-hero-img').src = c.evidence[0]?.art || '';
    document.getElementById('case-detail-title').textContent = c.title;
    document.getElementById('case-detail-desc').textContent = c.motive;
    document.getElementById('case-drawer').classList.remove('hidden');
  });

  document.getElementById('drawer-case-close')?.addEventListener('click', () => {
    document.getElementById('case-drawer').classList.add('hidden');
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
  state.connections = [];
  state.score = 0;
  document.getElementById('verdict-screen')?.classList.add('hidden');
  renderHUD();
  renderBoard();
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