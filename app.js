const state = {
  caseId: '409',
  title: 'תיק #409 — הלילה שבו נעלם היהלום הכחול',
  culprit: 'technician',
  motive: 'גניבת יהלום למכירה בשוק השחור',
  smokingGun: 'keycard-log',
  evidence: [
    { id: 'security-still', title: 'תמונת אבטחה', text: 'מצלמה קלטה דמות ליד הכספת ב-21:55', hint: 'הדמות לבשת כפפות טכנאי', pinned: false },
    { id: 'chat-log', title: 'הודעות נמחקו', text: 'צ\'אט בין האוצר לטכנאי על גישה למערכת', hint: 'נמחק דקות לפני הפסקת החשמל', pinned: false },
    { id: 'receipt', title: 'קבלת חניה', text: 'רכב של האספן יצא ב-22:10', hint: 'האספן טען שנשאר בגלריה', pinned: false },
    { id: 'keycard-log', title: 'יומן כרטיס גישה', text: 'כרטיס הטכנאי פתח דלת קומה 3 ב-22:00', hint: 'סותר את טענתו שהיה במוסך', pinned: false },
    { id: 'lab-report', title: 'דוח מעבדה', text: 'שרידי אבק יהלום על כפפות טכנאי', hint: 'הוכחה פיזית ישירה', pinned: false }
  ],
  suspects: [
    { id: 'curator', name: 'אוצר הגלריה', alibi: 'הייתי באירוע VIP עד 22:30', pressure: 0, shattered: false },
    { id: 'guard', name: 'מאבטח לילה', alibi: 'סיירתי בלובי כל הלילה', pressure: 0, shattered: false },
    { id: 'collector', name: 'אספן אמנות', alibi: 'הייתי במוסך התת קרקעי', pressure: 0, shattered: false },
    { id: 'technician', name: 'טכנאי מערכות ראשי', alibi: 'תיקנתי מערכת חשמל במוסך', pressure: 0, shattered: false }
  ],
  timeline: [
    { time: '21:00', event: 'הגעת אורחים לגאלה', verified: true },
    { time: '21:55', event: 'הפסקת חשמל ל-4 דקות', verified: true },
    { time: '22:00', event: 'כרטיס גישה נוצל בקומה 3', verified: true },
    { time: '22:10', event: 'רכב האספן יצא מהחניון', verified: true },
    { time: '03:00', event: 'גילוי ההיעלמות בבוקר', verified: true }
  ],
  selectedEvidence: null,
  score: 0
};

function init() {
  renderHeader();
  renderTimeline();
  renderEvidence();
  renderSuspects();
  bindUI();
}

function renderHeader() {
  const el = document.getElementById('case-header');
  if (!el) return;
  el.innerHTML = `<h1>${state.title}</h1><div class="rtl-text">חוקר בכיר - יחידת פשעי אמנות</div>`;
}

function renderTimeline() {
  const el = document.getElementById('timeline-container');
  if (!el) return;
  el.innerHTML = state.timeline.map(t => `
    <div class="timeline-item dark-mode">
      <span>${t.time}</span>
      <span class="rtl-text">${t.event}</span>
      ${t.verified ? '<span class="evidence-badge">מאומת</span>' : ''}
    </div>
  `).join('');
}

function renderEvidence() {
  const el = document.getElementById('evidence-grid');
  if (!el) return;
  el.innerHTML = state.evidence.map(ev => `
    <div class="evidence-item dark-mode" data-id="${ev.id}">
      <div class="rtl-text">${ev.title}</div>
      <div class="rtl-text">${ev.text}</div>
      <div class="hidden-content rtl-text">${ev.hint}</div>
      <button class="interaction-btn" onclick="app.togglePin('${ev.id}')">${ev.pinned ? 'הסר מראיות מפתח' : 'סמן כראיה מפתח'}</button>
    </div>
  `).join('');
}

function renderSuspects() {
  const el = document.getElementById('suspect-list');
  if (!el) return;
  el.innerHTML = state.suspects.map(s => `
    <div class="suspect-card dark-mode" data-id="${s.id}">
      <div class="rtl-text">${s.name}</div>
      <div class="rtl-text alibi-status">${s.alibi}</div>
      <div>לחץ: ${s.pressure}</div>
      ${s.shattered ? '<div class="rtl-text">האליבי נופץ!</div>' : ''}
      <button class="interaction-btn" onclick="app.interrogate('${s.id}')">חקור</button>
    </div>
  `).join('');
}

function bindUI() {
  const toggle = document.getElementById('key-evidence-toggle');
  toggle?.addEventListener('change', (e) => {
    document.querySelectorAll('.evidence-item').forEach(item => {
      const pinned = state.evidence.find(ev => ev.id === item.dataset.id)?.pinned;
      item.style.display = (e.target.checked && !pinned) ? 'none' : 'block';
    });
  });

  const form = document.getElementById('indictment-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const culprit = fd.get('culprit');
    const motive = fd.get('motive');
    const gun = fd.get('smoking-gun');
    const correct = culprit === state.culprit && motive === state.motive && gun === state.smokingGun;
    const rank = correct ? 'מאסטר פיצוחים' : 'טירון';
    const panel = document.getElementById('interrogation-panel');
    panel?.classList.remove('hidden-content');
    panel.innerHTML = `
      <div class="rtl-text dark-mode">
        <h2>פסק הדין: ${correct ? 'צדק יצא לאור' : 'טעית בחקירה'}</h2>
        <div class="rtl-text">דירוג: ${rank}</div>
        <div class="rtl-text">האשם האמיתי: טכנאי מערכות ראשי</div>
        <div class="rtl-text">מניע: גניבת היהלום למכירה בשוק השחור</div>
        <div class="rtl-text">ראיית מכריע: יומן כרטיס גישה סותר אליבי</div>
        <button class="interaction-btn" onclick="app.resetGame()">שחק שוב</button>
      </div>
    `;
  });
}

window.app = {
  togglePin(id) {
    const ev = state.evidence.find(e => e.id === id);
    if (ev) {
      ev.pinned = !ev.pinned;
      if (ev.pinned) state.score += 10;
      renderEvidence();
    }
  },
  interrogate(id) {
    const s = state.suspects.find(s => s.id === id);
    if (!s) return;
    if (!state.selectedEvidence) {
      alert('בחר ראיה קודם');
      return;
    }
    const ev = state.evidence.find(e => e.id === state.selectedEvidence);
    const contradicts = (id === 'technician' && state.selectedEvidence === 'keycard-log') ||
                        (id === 'collector' && state.selectedEvidence === 'receipt');
    if (contradicts) {
      s.shattered = true;
      s.pressure = 100;
      state.score += 50;
    } else {
      s.pressure = Math.min(100, s.pressure + 20);
    }
    renderSuspects();
  },
  selectEvidence(id) {
    state.selectedEvidence = id;
  },
  resetGame() {
    state.suspects.forEach(s => { s.pressure = 0; s.shattered = false; });
    state.evidence.forEach(e => e.pinned = false);
    state.selectedEvidence = null;
    state.score = 0;
    document.getElementById('interrogation-panel')?.classList.add('hidden-content');
    renderEvidence();
    renderSuspects();
  }
};

document.addEventListener('DOMContentLoaded', init);