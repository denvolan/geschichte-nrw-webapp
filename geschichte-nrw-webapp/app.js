// Geschichte NRW – Sek I (Hauptschule) – reine HTML/CSS/JS Demo-App mit Fortschritt
// Inhalte orientieren sich am Lehrplannavigator NRW (Gesellschaftslehre, ab 2022/23)
// Quelle: https://lehrplannavigator.nrw.de/sekundarstufe-i/hauptschule/gesellschaftslehre-erdkunde-geschichte-politik-neu-ab-20222023

(function(){
  const app = document.getElementById('app');
  const navBtns = document.querySelectorAll('.nav-btn');
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  let MODULES = [];
  let STATE = { route: 'home', moduleId: null, progress: loadProgress() };

  function saveProgress(){ localStorage.setItem('gnrw_progress', JSON.stringify(STATE.progress)); }
  function loadProgress(){ try{ return JSON.parse(localStorage.getItem('gnrw_progress')) || { xp:0, modules:{} }; } catch(e){ return { xp:0, modules:{} }; } }
  function addXP(amount){ STATE.progress.xp = (STATE.progress.xp||0) + amount; saveProgress(); }
  function markLesson(moduleId, lessonId){ const m = STATE.progress.modules[moduleId] || (STATE.progress.modules[moduleId] = { completedLessons:[], quizBest:0, comp:{Sach:0,Methoden:0,Urteil:0,Handlung:0} }); if(!m.completedLessons.includes(lessonId)){ m.completedLessons.push(lessonId); addXP(5); } saveProgress(); }
  function updateQuiz(moduleId, score, compBoost){ const m = STATE.progress.modules[moduleId] || (STATE.progress.modules[moduleId] = { completedLessons:[], quizBest:0, comp:{Sach:0,Methoden:0,Urteil:0,Handlung:0} }); if(score > (m.quizBest||0)) m.quizBest = score; Object.keys(compBoost||{}).forEach(k=> m.comp[k] = (m.comp[k]||0) + compBoost[k]); addXP(Math.round(score*10)); saveProgress(); }
  function resetProgress(){ STATE.progress = { xp:0, modules:{} }; saveProgress(); render(); }

  function navigate(route, moduleId=null){ STATE.route = route; STATE.moduleId = moduleId; window.location.hash = moduleId? `#${route}/${moduleId}` : `#${route}`; render(); }
  window.addEventListener('hashchange', ()=>{ const [r, m] = window.location.hash.slice(1).split('/'); if(r) { STATE.route=r; STATE.moduleId=m||null; render(); }});

  function setActiveNav(){ navBtns.forEach(b=> b.setAttribute('aria-current', b.dataset.route===STATE.route ? 'page' : 'false')); }
  function pct(a,b){ return b? Math.round((a/b)*100) : 0; }
  function openModal(html){ modal.setAttribute('aria-hidden','false'); modalBody.innerHTML = html; }
  function closeModal(){ modal.setAttribute('aria-hidden','true'); modalBody.innerHTML = ''; }
  modalClose.addEventListener('click', closeModal); modal.addEventListener('click', (e)=>{ if(e.target===modal) closeModal(); });

  function renderHome(){
    const totalLessons = MODULES.reduce((s,m)=> s + m.lessons.length, 0);
    const doneLessons = Object.entries(STATE.progress.modules).reduce((s,[id,pm])=> s + (pm.completedLessons?.length||0), 0);
    app.innerHTML = `
      <section>
        <h2 class="section-title">Willkommen!</h2>
        <p>Diese Lern-App unterstützt Schüler*innen der Hauptschule NRW (Sekundarstufe I, Klassen 5–10) beim Lernen in Geschichte. Inhalte und Beispiele orientieren sich am <a href="https://lehrplannavigator.nrw.de/sekundarstufe-i/hauptschule/gesellschaftslehre-erdkunde-geschichte-politik-neu-ab-20222023" target="_blank" rel="noopener">Lehrplannavigator NRW</a>.</p>
        <div class="kpi">
          <div class="pill">XP: <strong>${STATE.progress.xp||0}</strong></div>
          <div class="pill">Lektionen: <strong>${doneLessons}/${totalLessons}</strong></div>
        </div>
        <div class="grid">
          ${['5/6','7/8','9/10'].map((gb)=>{ const mods = MODULES.filter(m=>m.gradeBand===gb); const done = mods.reduce((s,m)=> s + (STATE.progress.modules[m.id]?.completedLessons.length||0),0); const total = mods.reduce((s,m)=> s + m.lessons.length, 0); const p = pct(done,total); return `
              <article class="card">
                <span class="badge">Jahrgang ${gb}</span>
                <h3>Lernpfad ${gb}</h3>
                <p class="muted small">${mods.length} Module</p>
                <div class="progressbar" aria-label="Fortschritt ${gb}"><span style="width:${p}%"></span></div>
                <p class="small muted">${done}/${total} Lektionen erledigt</p>
                <button class="btn" data-route="lernpfade" data-gb="${gb}">Öffnen</button>
              </article>`; }).join('')}
        </div>
      </section>`;
    app.querySelectorAll('button[data-gb]').forEach(b=> b.addEventListener('click', ()=> showLernpfade(b.dataset.gb)));
  }

  function showLernpfade(gradeBand){
    STATE.route = 'lernpfade'; setActiveNav(); const mods = MODULES.filter(m=>!gradeBand || m.gradeBand===gradeBand);
    app.innerHTML = `
      <section>
        <h2 class="section-title">Lernpfade ${gradeBand? gradeBand: ''}</h2>
        <div class="grid">
          ${mods.map(m=>{ const pm = STATE.progress.modules[m.id]||{completedLessons:[],quizBest:0}; const p = pct(pm.completedLessons.length, m.lessons.length); return `
              <article class="card">
                <span class="badge">Jg. ${m.gradeBand}</span>
                <h3>${m.title}</h3>
                <p class="muted small">${m.subtitle||''}</p>
                <div class="progressbar"><span style="width:${p}%"></span></div>
                <p class="small muted">${pm.completedLessons.length}/${m.lessons.length} Lektionen • Quiz‑Best: ${pm.quizBest||0}/10</p>
                <button class="btn" data-open="${m.id}">Modul öffnen</button>
              </article>`; }).join('')}
        </div>
        <p><button class="btn secondary" data-route="home">Zurück</button></p>
      </section>`;
    app.querySelectorAll('button[data-open]').forEach(b=> b.addEventListener('click', ()=> navigate('modul', b.dataset.open)));
    app.querySelector('button[data-route="home"]').addEventListener('click', ()=> navigate('home'));
  }

  function renderModule(id){
    const m = MODULES.find(x=>x.id===id); if(!m){ app.innerHTML = '<p class="warn">Modul nicht gefunden.</p>'; return; }
    const pm = STATE.progress.modules[id] || { completedLessons:[], quizBest:0, comp:{Sach:0,Methoden:0,Urteil:0,Handlung:0} };
    app.innerHTML = `
      <section class="card">
        <span class="badge">Jg. ${m.gradeBand}</span>
        <h2 class="section-title">${m.title}</h2>
        <p class="muted small">${m.subtitle||''}</p>
        <div class="kpi">
          <div class="pill">XP: <strong>${STATE.progress.xp||0}</strong></div>
          <div class="pill">Quiz‑Best: <strong>${pm.quizBest||0}/10</strong></div>
        </div>
        <div class="list">
          ${m.lessons.map(ls=> `
            <div class="lesson">
              <div>
                <strong>${ls.title}</strong>
                <div class="muted small">Typ: ${ls.type}</div>
              </div>
              ${ls.type==='quiz' ? `<button class="btn" data-quiz="${ls.id}">Quiz starten</button>` : `<button class="btn secondary" data-lesson="${ls.id}">Lektion öffnen</button>`}
            </div>
          `).join('')}
        </div>
        <p style="margin-top:14px"><button class="btn ghost" data-route="lernpfade">Zurück zu Lernpfaden</button></p>
      </section>`;
    app.querySelectorAll('button[data-lesson]').forEach(b=> b.addEventListener('click', ()=> showLesson(m,b.dataset.lesson)));
    app.querySelector('button[data-route="lernpfade"]').addEventListener('click', ()=> showLernpfade());
    app.querySelectorAll('button[data-quiz]').forEach(b=> b.addEventListener('click', ()=> showQuiz(m)));
  }

  function showLesson(module, lessonId){
    const ls = module.lessons.find(l=>l.id===lessonId);
    const html = `
      <article>
        <h3>${ls.title}</h3>
        <p class="small muted">Arbeite den Text durch und beantworte die Leitfragen.</p>
        <p>${ls.body||'(Kurztext – Beispielinhalt)'} </p>
        ${ls.guidingQuestions? `<ul>`+ls.guidingQuestions.map(q=>`<li>${q}</li>`).join('')+`</ul>`: ''}
        <p><button class="btn" id="done">Als erledigt markieren (+5 XP)</button></p>
      </article>`;
    openModal(html);
    document.getElementById('done').addEventListener('click', ()=>{ markLesson(module.id, lessonId); closeModal(); renderModule(module.id); });
  }

  function showQuiz(module){
    const questions = (module.quiz && module.quiz.items) || [];
    if(!questions.length){ openModal('<p>Kein Quiz vorhanden.</p>'); return; }
    const formId = 'quizform';
    const html = `
      <form id="${formId}" class="quiz">
        <h3>Quiz: ${module.title}</h3>
        ${questions.map((q,qi)=> `
          <fieldset class="q">
            <legend>${qi+1}. ${q.text}</legend>
            ${q.options.map((opt,oi)=> `
              <label><input type="radio" name="q${qi}" value="${oi}" required> ${opt}</label>
            `).join('')}
          </fieldset>
        `).join('')}
        <p><button class="btn" type="submit">Abschicken</button></p>
      </form>`;
    openModal(html);
    document.getElementById(formId).addEventListener('submit', (e)=>{
      e.preventDefault(); const data = new FormData(e.target); let correct = 0; questions.forEach((q,qi)=>{ if(parseInt(data.get('q'+qi))===q.correct){ correct++; }});
      const score = correct; const boost = module.quiz?.competencyBoost || { Sach: correct }; updateQuiz(module.id, Math.round((score/questions.length)*10), boost);
      openModal(`<p>Du hast <strong>${correct} / ${questions.length}</strong> richtig. <br>Dein Modul‑Bestwert wurde aktualisiert. (+XP)</p>`);
      document.getElementById('modal-close').focus();
    });
  }

  function renderProgress(){
    const totalXP = STATE.progress.xp||0;
    const mods = MODULES.map(m=>({ id:m.id, title:m.title, gb:m.gradeBand, lessons:m.lessons.length, done:(STATE.progress.modules[m.id]?.completedLessons.length||0), quizBest:(STATE.progress.modules[m.id]?.quizBest||0), comp:(STATE.progress.modules[m.id]?.comp||{Sach:0,Methoden:0,Urteil:0,Handlung:0}) }));
    const totals = mods.reduce((t,m)=>{ t.lessons += m.lessons; t.done += m.done; t.comp.Sach += m.comp.Sach; t.comp.Methoden += m.comp.Methoden; t.comp.Urteil += m.comp.Urteil; t.comp.Handlung += m.comp.Handlung; return t; },{lessons:0,done:0,comp:{Sach:0,Methoden:0,Urteil:0,Handlung:0}});

    app.innerHTML = `
      <section>
        <h2 class="section-title">Fortschritt</h2>
        <div class="kpi">
          <div class="pill">Gesamt‑XP: <strong>${totalXP}</strong></div>
          <div class="pill">Lektionen: <strong>${totals.done}/${totals.lessons}</strong></div>
          <div class="pill">Kompetenzen – Sach: ${totals.comp.Sach} • Methoden: ${totals.comp.Methoden} • Urteil: ${totals.comp.Urteil} • Handlung: ${totals.comp.Handlung}</div>
        </div>
        <div class="grid">
          ${mods.map(m=>{ const p = pct(m.done, m.lessons); return `
              <article class="card">
                <span class="badge">Jg. ${m.gb}</span>
                <h3>${m.title}</h3>
                <div class="progressbar"><span style="width:${p}%"></span></div>
                <p class="small muted">${m.done}/${m.lessons} Lektionen • Quiz‑Best: ${m.quizBest}/10</p>
              </article>`; }).join('')}
        </div>
        <p style="margin-top:16px"><button class="btn ghost" id="reset">Fortschritt zurücksetzen</button></p>
      </section>`;
    document.getElementById('reset').addEventListener('click', ()=>{ if(confirm('Wirklich gesamten Fortschritt löschen?')) resetProgress(); });
  }

  function renderInfo(){
    app.innerHTML = `
      <section class="card">
        <h2 class="section-title">Info & Quellen</h2>
        <p>Diese Demo richtet sich an die <strong>Hauptschule NRW, Sek I (Kl. 5–10)</strong>. Inhalte folgen thematisch den Beispielen im <a href="https://lehrplannavigator.nrw.de/sekundarstufe-i/hauptschule/gesellschaftslehre-erdkunde-geschichte-politik-neu-ab-20222023" target="_blank" rel="noopener">Lehrplannavigator NRW – Gesellschaftslehre</a>. Offizieller Überblick zu <a href="https://www.schulministerium.nrw/kernlehrplaene" target="_blank" rel="noopener">Kernlehrplänen</a>.</p>
        <p class="small muted">Fortschritte werden lokal im Browser (localStorage) gespeichert. Keine Server‑Übertragung.</p>
        <p><button class="btn secondary" data-route="home">Zur Startseite</button></p>
      </section>`;
    app.querySelector('button[data-route="home"]').addEventListener('click', ()=> navigate('home'));
  }

  function render(){ setActiveNav(); if(STATE.route==='home') renderHome(); else if(STATE.route==='lernpfade') showLernpfade(); else if(STATE.route==='modul' && STATE.moduleId) renderModule(STATE.moduleId); else if(STATE.route==='fortschritt') renderProgress(); else if(STATE.route==='info') renderInfo(); else renderHome(); app.focus(); }

  navBtns.forEach(b=> b.addEventListener('click', ()=> navigate(b.dataset.route)));
  fetch('content/modules.json').then(r=>r.json()).then(data=>{ MODULES = data; render(); });
})();
