const state = {
  caseId: '409',
  title: 'תיק #409 — הלילה שבו נעלם היהלום הכחול',
  culprit: 'technician',
  motive: 'גניבת יהלום למכירה בשוק השחור',
  smokingGun: 'keycard-log',
  selectedEvidence: null,
  score: 0,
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
  },
  activeCase: '409'
};

function init() {
  renderHeader();
  renderTimeline();
  renderEvidence();
  renderSuspects();
  bindUI();
}

function getCase() {
  return state.cases[state.activeCase];
}

function renderHeader() {
  const c = getCase();
  const el = document.getElementById('case-header');
  if (!el) return;
  const confidence = Math.min(100, state.score);
  el.innerHTML = `
    <div class="rtl-text" style="display:flex;flex-direction:column;align-items:flex-end;gap:0.25rem;">
      <h1 style="margin:0;font-size:1.25rem;">${c.title}</h1>
      <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;opacity:0.9;">
        <span>מד ודאות ראייתית</span>
        <div style="width:60px;height:6px;background:#1a1a1a;border:1px solid #333;border-radius:3px;overflow:hidden;">
          <div style="width:${confidence}%;height:100%;background:linear-gradient(90deg,#ffb703,#fb8500);"></div>
        </div>
        <span>${confidence}%</span>
      </div>
    </div>
    <button id="key-evidence-toggle" class="interaction-btn">ראיות מפתח</button>
  `;
}

function renderTimeline() {
  const c = getCase();
  const el = document.getElementById('timeline-container');
  if (!el) return;
  el.innerHTML = c.timeline.map((t, i) => {
    const links = c.contradictions.filter(cn => cn.a === t.time || cn.b === t.time);
    const linkHtml = links.length ? `<button class="interaction-btn" style="padding:0.2rem 0.5rem;font-size:0.7rem;" onclick="app.linkContradiction(${i})">קשר סתירה</button>` : '';
    return `
      <div class="timeline-item dark-mode" data-index="${i}">
        <span>${t.time}</span>
        <span class="rtl-text">${t.event}</span>
        ${t.verified ? '<span class="evidence-badge">מאומת</span>' : ''}
        ${linkHtml}
      </div>
    `;
  }).join('');
}

function renderEvidence() {
  const c = getCase();
  const el = document.getElementById('evidence-grid');
  if (!el) return;
  el.innerHTML = c.evidence.map(ev => `
    <div class="evidence-item dark-mode case-card" data-id="${ev.id}" onclick="app.selectEvidence('${ev.id}')">
      <img src="https://image.pollinations.ai/prompt/${encodeURIComponent(ev.art)}?width=600&height=360&nologo=true&seed=${ev.seed}" alt="${ev.title}" loading="lazy" style="width:100%;height:140px;object-fit:cover;border-radius:0.5rem;margin-bottom:0.5rem;background:#111;">
      <div class="rtl-text" style="font-weight:700;">${ev.title}</div>
      <div class="rtl-text" style="font-size:0.85rem;opacity:0.85;">${ev.text}</div>
      <div class="rtl-text" style="margin-top:0.5rem;font-size:0.8rem;opacity:0.7;">${ev.hint}</div>
      <button class="interaction-btn" style="margin-top:0.5rem;width:100%;" onclick="event.stopPropagation();app.toggleForensic('${ev.id}')">סריקה פורנזית</button>
      <div id="forensic-${ev.id}" class="hidden-content rtl-text" style="margin-top:0.5rem;font-size:0.75rem;background:rgba(255,183,3,0.1);padding:0.5rem;border-radius:0.4rem;border:1px solid rgba(255,183,3,0.3);">
        ממצאי מעבדה: חותמת זמן מטאדטאז, עקבות כימיים משטח הזכוכית, ורישום גישה מאובטח.
      </div>
      <button class="interaction-btn" style="margin-top:0.5rem;width:100%;opacity:0.9;" onclick="event.stopPropagation();app.togglePin('${ev.id}')">${ev.pinned ? 'הסר מראיות מפתח' : 'סמן כראיה מפתח'}</button>
    </div>
  `).join('');
}

function renderSuspects() {
  const c = getCase();
  const el = document.getElementById('suspect-list');
  if (!el) return;
  el.innerHTML = c.suspects.map(s => `
    <div class="suspect-card dark-mode case-card" data-id="${s.id}">
      <img src="https://api.dicebear.com/9.x/notionists/svg?seed=${s.seed}" alt="${s.name}" style="width:60px;height:60px;border-radius:50%;border:2px solid #ffb703;margin-bottom:0.5rem;background:#111;">
      <div class="rtl-text" style="font-weight:700;">${s.name}</div>
      <div class="rtl-text alibi-status">${s.alibi}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.5rem;">
        <span style="font-size:0.8rem;">לחץ: ${s.pressure}</span>
        ${s.shattered ? '<span style="color:#ff4d4d;font-weight:700;">האליבי נשבר!</span>' : ''}
      </div>
      <button class="interaction-btn" style="margin-top:0.5rem;width:100%;" onclick="app.interrogate('${s.id}')">חקור</button>
    </div>
  `).join('');
}

function bindUI() {
  const toggle = document.getElementById('key-evidence-toggle');
  toggle?.addEventListener('change', (e) => {
    document.querySelectorAll('.evidence-item').forEach(item => {
      const id = item.dataset.id;
      const pinned = state.cases[state.activeCase].evidence.find(ev => ev.id === id)?.pinned;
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
    const c = getCase();
    const correct = culprit === c.culprit && motive === c.motive && gun === c.smokingGun;
    const rank = correct ? 'בלש מאסטר' : 'מתמחה';
    const panel = document.getElementById('interrogation-panel');
    panel?.classList.remove('hidden-content');
    panel.innerHTML = `
      <div class="rtl-text dark-mode">
        <h2 style="margin-top:0;">פסק הדין: ${correct ? 'צדק יצא לאור' : 'טעית בחקירה'}</h2>
        <div class="rtl-text">דירוך בלש: ${rank}</div>
        <div class="rtl-text">האשם האמיתי: ${c.suspects.find(s => s.id === c.culprit)?.name}</div>
        <div class="rtl-text">מניע: ${c.motive}</div>
        <div class="rtl-text">ראייה מכרעת: ${c.smokingGun}</div>
        <button class="interaction-btn" onclick="app.resetGame()">שחק שוב</button>
      </div>
    `;
  });

  const submitBtn = document.getElementById('submit-indictment');
  submitBtn?.addEventListener('click', () => {
    form?.requestSubmit?.();
  });
}

window.app = {
  togglePin(id) {
    const c = getCase();
    const ev = c.evidence.find(e => e.id === id);
    if (ev) {
      ev.pinned = !ev.pinned;
      if (ev.pinned) state.score += 10;
      renderEvidence();
      renderHeader();
    }
  },
  toggleForensic(id) {
    const el = document.getElementById(`forensic-${id}`);
    if (!el) return;
    const isHidden = el.classList.contains('hidden-content');
    document.querySelectorAll('[id^="forensic-"]').forEach(e => e.classList.add('hidden-content'));
    if (isHidden) el.classList.remove('hidden-content');
  },
  selectEvidence(id) {
    state.selectedEvidence = id;
    document.querySelectorAll('.evidence-item').forEach(item => {
      item.style.borderColor = item.dataset.id === id ? '#ffb703' : '#333';
    });
  },
  interrogate(id) {
    const c = getCase();
    const s = c.suspects.find(s => s.id === id);
    if (!s) return;
    if (!state.selectedEvidence) {
      const toast = document.createElement('div');
      toast.className = 'rtl-text dark-mode';
      toast.style.cssText = 'position:fixed;top:1rem;left:1rem;right:1rem;background:#fb8500;color:#000;padding:0.75rem;border-radius:0.5rem;text-align:center;z-index:100;';
      toast.textContent = 'בחר ראיה קודם';
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 2000);
      return;
    }
    const ev = c.evidence.find(e => e.id === state.selectedEvidence);
    const contradicts = (id === 'technician' && state.selectedEvidence === 'keycard-log') ||
                        (id === 'collector' && state.selectedEvidence === 'receipt') ||
                        (id === 'captain' && state.selectedEvidence === 'captain-log');
    if (contradicts) {
      s.shattered = true;
      s.pressure = 100;
      state.score += 50;
      this.triggerShatter(s);
    } else {
      s.pressure = Math.min(100, s.pressure + 25);
    }
    renderSuspects();
    renderHeader();
  },
  triggerShatter(suspect) {
    const panel = document.getElementById('interrogation-panel');
    panel?.classList.remove('hidden-content');
    panel.innerHTML = `
      <div class="rtl-text dark-mode" style="text-align:center;">
        <h2 style="color:#ff4d4d;margin-top:0;">האליבי נשבר!</h2>
        <div class="rtl-text">${suspect.name} נשבר תחת הלחץ.</div>
        <div class="rtl-text" style="margin-top:0.5rem;">הודאה: ${suspect.id === 'technician' ? 'גנבתי את היהלום למכירה בשוק השחור.' : suspect.id === 'collector' ? 'הייתי בגלריה, לא במוסך.' : 'השקר נחשף.'}</div>
        <button class="interaction-btn" onclick="app.closeInterrogation()">סגור חקירה</button>
      </div>
    `;
    const btn = panel.querySelector('button');
    btn?.animate([
      { transform: 'scale(1)', boxShadow: '0 0 0 #ff4d4d' },
      { transform: 'scale(1.05)', boxShadow: '0 0 20px #ff4d4d' },
      { transform: 'scale(1)', boxShadow: '0 0 0 #ff4d4d' }
    ], { duration: 600, iterations: 2 });
  },
  closeInterrogation() {
    document.getElementById('interrogation-panel')?.classList.add('hidden-content');
  },
  linkContradiction(index) {
    const c = getCase();
    const t = c.timeline[index];
    const cn = c.contradictions.find(c => c.a === t.time || c.b === t.time);
    if (!cn) return;
    const toast = document.createElement('div');
    toast.className = 'rtl-text dark-mode';
    toast.style.cssText = 'position:fixed;top:1rem;left:1rem;right:1rem;background:#ffb703;color:#000;padding:0.75rem;border-radius:0.5rem;text-align:center;z-index:100;';
    toast.textContent = `נרשמה סתירה: ${cn.label}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
    state.score += 20;
    renderHeader();
  },
  resetGame() {
    const c = getCase();
    c.suspects.forEach(s => { s.pressure = 0; s.shattered = false; });
    c.evidence.forEach(e => e.pinned = false);
    state.selectedEvidence = null;
    state.score = 0;
    document.getElementById('interrogation-panel')?.classList.add('hidden-content');
    renderEvidence();
    renderSuspects();
    renderHeader();
    renderTimeline();
  }
};

document.addEventListener('DOMContentLoaded', init);