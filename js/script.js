/* ==================== STATE & DATA ==================== */
const state = {
  screen: 'feed',
  history: [],
  profileTab: 'conquistas',
  gallerySortAsc: false,
  galleryIdx: 0,
  camFront: false,
  selectedPhoto: 'assets/treino.png',
  postDraftInitialized: false,
  pendingPost: null,
  selectedDojo: 'dojo-3f',
  selectedSession: null,
  profile: {
    name: 'Rafaela',
    handle: '@rafaela_bjj',
    gradeShort: 'Faixa azul · 2 graus',
    gradeSelect: 'Faixa Azul - 2º Grau',
    academy: 'Academia Faixa Coral',
    weight: 'Peso Leve (-64kg)',
    bio: 'Guardeira por essência. Constância por escolha. 🥋\nJiu-Jitsu · Faixa azul · Evoluindo a cada rola.',
    link: 'instagram.com/rafaela_bjj'
  }
};

const feedPosts = [
  {
    id: 'p1',
    type: 'conquista',
    author: 'Jorge Orelha',
    avatar: 'assets/avatar-jo-.png',
    meta: '13 de julho de 2026 | Open Rio 2026',
    photo: 'assets/podio.png',
    tag: 'No Gi',
    gold: true,
    title: 'O topo do pódio',
    desc: 'Cada treino valeu a pena. Ouro no Open Rio, com a equipe ao meu lado. OSS!',
    rows: [
      ['Evento', 'Open Rio 2026', false],
      ['Categoria e Peso', 'Peso Leve (até 73,5 kg)', false],
      ['Tipo', '1º lugar', true]
    ],
    oss: 12, liked: false, comments: 4, saved: false
  },
  {
    id: 'p2',
    type: 'completo',
    author: "Mateus 'Mata-Leão' Silva",
    avatar: 'assets/avatar-eu.png',
    meta: '13 de julho de 2026 | Academia Coral',
    photo: 'assets/treino.png',
    tag: 'No Gi',
    title: 'Treininho de sexta',
    desc: 'Defesa e transições de guarda em 5 rounds de sparring. Intensidade alta · 45 min de tatame. Evoluindo a cada treino. OSS!',
    metrics: [
      ['timer', '45 min', 'TEMPO TOTAL'],
      ['flame', 'Alta', 'INTENSIDADE']
    ],
    chips: ['Defesa', 'Transições de guarda'],
    oss: 12, liked: false, comments: 4, saved: false
  }
];

const achievements = [
  { title: 'Medalha de Ouro', event: 'Campeonato da Academia Faixa Coral', cat: 'Peso Leve / Faixa Azul', date: '08/10/2026', img: 'assets/conquista-ouro.png', isPodium: true, isGold: true },
  { title: 'Medalha de Prata', event: 'Open São Paulo de Jiu-Jitsu', cat: 'Peso Leve / Faixa Azul', date: '12/09/2026', img: 'assets/conquista-prata.png', isPodium: true, isGold: false },
  { title: 'Segundo grau na faixa azul', event: 'Graduação da equipe Faixa Coral', cat: 'Evolução técnica / Faixa Azul', date: '16/08/2026', img: 'assets/conquista-grau.png', isPodium: false, isGold: false }
];

const galleryPhotos = [
  { date: '03/11', fullDate: '03 de novembro de 2026 · 19:00', dayTitle: 'TERÇA, 03 DE NOVEMBRO', img: 'assets/foto-02.png', caption: 'Guarda aberta, mente focada. Mais um treino com a Camila e a Bia. OSS!' },
  { date: '02/11', fullDate: '02 de novembro de 2026 · 19:00', dayTitle: 'SEGUNDA, 02 DE NOVEMBRO', img: 'assets/foto-01.png', caption: 'Iniciando a semana com drills de passagem e controle lateral.' },
  { date: '31/10', fullDate: '31 de outubro de 2026 · 10:30', dayTitle: 'SÁBADO, 31 DE OUTUBRO', img: 'assets/foto-10.png', caption: 'Open Mat de sábado com a equipe completa. Energia lá em cima!' },
  { date: '29/10', fullDate: '29 de outubro de 2026 · 19:00', dayTitle: 'QUINTA, 29 DE OUTUBRO', img: 'assets/foto-09.png', caption: 'Ajustes de raspagem da meia-guarda e saída de quadril.' },
  { date: '26/10', fullDate: '26 de outubro de 2026 · 19:00', dayTitle: 'SEGUNDA, 26 DE OUTUBRO', img: 'assets/foto-08.png', caption: 'Cinco rolas de 5 minutos sem parar. Cardio em dia!' },
  { date: '22/10', fullDate: '22 de outubro de 2026 · 19:00', dayTitle: 'QUINTA, 22 DE OUTUBRO', img: 'assets/foto-07.png', caption: 'Transição de guarda fechada para arm-lock.' },
  { date: '19/10', fullDate: '19 de outubro de 2026 · 19:00', dayTitle: 'SEGUNDA, 19 DE OUTUBRO', img: 'assets/foto-06.png', caption: 'Pós-treino recuperando o fôlego no tatame.' },
  { date: '15/10', fullDate: '15 de outubro de 2026 · 20:00', dayTitle: 'QUINTA, 15 DE OUTUBRO', img: 'assets/conquista-grau.png', caption: 'Segundo grau na faixa azul! Gratidão ao mestre e à equipe.' },
  { date: '12/10', fullDate: '12 de outubro de 2026 · 18:30', dayTitle: 'SEGUNDA, 12 DE OUTUBRO', img: 'assets/foto-05.png', caption: 'Respeito no tatame antes do primeiro rola.' },
  { date: '08/10', fullDate: '08 de outubro de 2026 · 15:00', dayTitle: 'QUINTA, 08 DE OUTUBRO', img: 'assets/conquista-ouro.png', caption: 'Ouro no Campeonato da Academia Faixa Coral! OSS!' },
  { date: '06/10', fullDate: '06 de outubro de 2026 · 19:00', dayTitle: 'TERÇA, 06 DE OUTUBRO', img: 'assets/foto-04.png', caption: 'Últimos ajustes de pegada antes do campeonato.' },
  { date: '02/10', fullDate: '02 de outubro de 2026 · 19:00', dayTitle: 'SEXTA, 02 DE OUTUBRO', img: 'assets/foto-03.png', caption: 'Pressão no 100kg e transição para montada.' },
  { date: '29/09', fullDate: '29 de setembro de 2026 · 18:00', dayTitle: 'TERÇA, 29 DE SETEMBRO', img: 'assets/foto-17.png', caption: 'Preparação física específica para explosão de queda.' },
  { date: '23/09', fullDate: '23 de setembro de 2026 · 19:00', dayTitle: 'QUARTA, 23 DE SETEMBRO', img: 'assets/foto-16.png', caption: 'Defesa de costas e controle de ganchos.' },
  { date: '18/09', fullDate: '18 de setembro de 2026 · 19:00', dayTitle: 'SEXTA, 18 DE SETEMBRO', img: 'assets/foto-15.png', caption: 'Drills de reposição de guarda e triângulo.' },
  { date: '15/09', fullDate: '15 de setembro de 2026 · 19:00', dayTitle: 'TERÇA, 15 DE SETEMBRO', img: 'assets/foto-14.png', caption: 'Cumprimento e respeito entre parceiras de treino.' },
  { date: '12/09', fullDate: '12 de setembro de 2026 · 14:00', dayTitle: 'SÁBADO, 12 DE SETEMBRO', img: 'assets/conquista-prata.png', caption: 'Prata no Open São Paulo de Jiu-Jitsu. Aprendizado gigante.' },
  { date: '09/09', fullDate: '09 de setembro de 2026 · 20:00', dayTitle: 'QUARTA, 09 DE SETEMBRO', img: 'assets/foto-13.png', caption: 'Formação final da turma na Academia Faixa Coral.' },
  { date: '07/09', fullDate: '07 de setembro de 2026 · 19:00', dayTitle: 'SEGUNDA, 07 DE SETEMBRO', img: 'assets/foto-12.png', caption: 'Anotando os detalhes técnicos logo após o treino.' },
  { date: '03/09', fullDate: '03 de setembro de 2026 · 19:00', dayTitle: 'QUINTA, 03 DE SETEMBRO', img: 'assets/foto-11.png', caption: 'Primeiro registro da jornada no app. Vamos com tudo!' }
];

const pickerPhotos = [
  'assets/treino.png','assets/foto-18.png','assets/foto-02.png','assets/foto-19.png','assets/foto-20.png','assets/foto-21.png',
  'assets/foto-22.png','assets/foto-23.png','assets/foto-24.png','assets/foto-02.png','assets/foto-20.png','assets/foto-19.png',
  'assets/foto-24.png','assets/foto-21.png','assets/foto-18.png','assets/foto-23.png','assets/foto-22.png','assets/treino.png'
];

const dojos = {
  'dojo-3f': { name: 'DOJO 3F', rating: '3,0 (28)', dist: '2.3 km', addr: 'Rua dos Pinheiros, 870 · Pinheiros<br>São Paulo, SP', loc: 'Pinheiros · 2.3 km de você', style: 'Mundial / Juventude' },
  'coral': { name: 'ACADEMIA FAIXA CORAL', rating: '4,9 (64)', dist: '1.1 km', addr: 'Rua Fradique Coutinho, 412 · Pinheiros<br>São Paulo, SP', loc: 'Pinheiros · 1.1 km de você', style: 'Competição / Gi & No Gi' },
  'alliance': { name: 'ALLIANCE PINHEIROS', rating: '4,8 (92)', dist: '1.8 km', addr: 'Rua Teodoro Sampaio, 1220 · Pinheiros<br>São Paulo, SP', loc: 'Pinheiros · 1.8 km de você', style: 'IBJJF / Gi' },
  'checkmat': { name: 'CHECKMAT VILA MADALENA', rating: '4,7 (51)', dist: '2.9 km', addr: 'Rua Aspicuelta, 540 · Vila Madalena<br>São Paulo, SP', loc: 'Vila Madalena · 2.9 km de você', style: 'Sparring / No Gi' },
  'atos': { name: 'ATOS REBOUÇAS', rating: '4,8 (43)', dist: '1.5 km', addr: 'Av. Rebouças, 2110 · Pinheiros<br>São Paulo, SP', loc: 'Pinheiros · 1.5 km de você', style: 'Guarda Moderna / Gi' },
  'cicero': { name: 'CÍCERO COSTHA SP', rating: '4,9 (77)', dist: '3.4 km', addr: 'Rua Harmonia, 905 · Vila Madalena<br>São Paulo, SP', loc: 'Vila Madalena · 3.4 km de você', style: 'Competição / Todas as Faixas' }
};

const dojoSessions = [
  { id: 's1', kind: 'OM', kindLabel: 'OPEN MAT', slots: '4 vagas disponíveis', title: 'Treino Faixa Preta', time: '15:00 - 16:00', cat: 'Master', beltColor: '#26262a', beltBorder: '#555', allowedBelts: ['preta'] },
  { id: 's2', kind: 'OM', kindLabel: 'OPEN MAT', slots: '6 vagas disponíveis', title: 'Treino Faixa Roxa', time: '16:00 - 17:00', cat: 'Adulto', beltColor: '#7c3aed', allowedBelts: ['roxa'] },
  { id: 's3', kind: 'N', kindLabel: 'TREINO NORMAL', slots: 'Treino regular', title: 'Treino Faixa Azul', time: '17:00 - 18:00', cat: 'Adulto', beltColor: '#2563eb', allowedBelts: ['azul'] },
  { id: 's4', kind: 'OM', kindLabel: 'OPEN MAT', slots: '8 vagas disponíveis', title: 'Treino Todas as Faixas', time: '18:00 - 19:00', cat: 'Adulto / Master', beltColor: '#9ca3af', allowedBelts: ['branca','azul','roxa','marrom','preta'] },
  { id: 's5', kind: 'N', kindLabel: 'TREINO NORMAL', slots: 'Treino regular', title: 'Treino Faixa Branca', time: '19:00 - 20:00', cat: 'Adulto', beltColor: '#ffffff', allowedBelts: ['branca'] }
];

function getUserBelt() {
  const g = (state.profile.gradeSelect || 'Faixa Azul').toLowerCase();
  if (g.includes('preta')) return { key: 'preta', label: 'Faixa preta · Adulto' };
  if (g.includes('marrom')) return { key: 'marrom', label: 'Faixa marrom · Adulto' };
  if (g.includes('roxa')) return { key: 'roxa', label: 'Faixa roxa · Adulto' };
  if (g.includes('branca')) return { key: 'branca', label: 'Faixa branca · Adulto' };
  return { key: 'azul', label: 'Faixa azul · Adulto' };
}

function nowDateTime() {
  const d = new Date();
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yy = d.getFullYear();
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return { date: `${dd}/${mm}/${yy}`, time: `${hh}:${mi}` };
}

function markInvalid(id, isBad) {
  const box = document.getElementById('box-' + id);
  const err = document.getElementById('err-' + id);
  if (box) box.classList.toggle('invalid', isBad);
  if (err) err.classList.toggle('show', isBad);
}

function clearInvalid(id) {
  markInvalid(id, false);
}

/* ==================== NAVIGATION ==================== */
function goTo(name, pushHist = true) {
  if (pushHist && state.screen && state.screen !== name) {
    state.history.push(state.screen);
    if (state.history.length > 20) state.history.shift();
  }
  state.screen = name;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('screen-' + name);
  if (!target) return;
  target.classList.add('active');

  const navKey = target.dataset.nav || '';
  const dock = document.getElementById('dock');
  const dial = document.getElementById('dial');
  if (navKey) {
    dock.classList.remove('hidden');
    document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('on', b.dataset.navbtn === navKey));
  } else {
    dock.classList.add('hidden');
  }
  dial.classList.toggle('hidden', target.dataset.fab !== 'true');
  toggleDial(false);
  window.scrollTo(0, 0);

  if (name === 'profile') renderProfile();
  if (name === 'feed') renderFeed();
}

function goBack(fallback = 'feed') {
  const prev = state.history.pop();
  goTo(prev || fallback, false);
}

function toggleDial(force) {
  const dial = document.getElementById('dial'), fab = document.getElementById('fab'), scrim = document.getElementById('scrim');
  const open = typeof force === 'boolean' ? force : !dial.classList.contains('open');
  dial.classList.toggle('open', open);
  scrim.classList.toggle('on', open);
  fab.setAttribute('aria-expanded', open);
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ==================== FEED ==================== */
function renderFeed() {
  const wrap = document.getElementById('feed-posts');
  wrap.innerHTML = feedPosts.map(p => {
    const icon = p.type === 'conquista' ? 'award' : (p.type === 'rapido' ? 'zap' : 'clip');
    const rowsHtml = p.rows ? `<div class="rows">${p.rows.map(r => `<div><span>${r[0]}</span><b class="${r[2]?'gold':''}">${r[1]}</b></div>`).join('')}</div>` : '';
    const metricsHtml = p.metrics ? `<div class="metrics">${p.metrics.map(m => `<div class="metric"><strong><svg class="i"><use href="#${m[0]}"/></svg>${m[1]}</strong><small>${m[2]}</small></div>`).join('')}</div>` : '';
    const chipsHtml = p.chips ? `<div class="chips">${p.chips.map(c => `<span>${c}</span>`).join('')}</div>` : '';
    return `
    <article class="card">
      <header>
        <div class="avatar"><img src="${p.avatar}" alt="${p.author}"></div>
        <div class="who"><b>${p.author}</b><span>${p.meta}</span></div>
        <svg class="i"><use href="#${icon}"/></svg>
      </header>
      <div class="media ${p.gold?'gold':''}">
        <img src="${p.photo}" alt="${p.title}">
        ${p.tag ? `<span class="tag">${p.tag}</span>` : ''}
      </div>
      <div class="body">
        <h3>${p.title}</h3>
        ${p.desc ? `<p>${p.desc}</p>` : ''}
        ${rowsHtml}
      </div>
      ${metricsHtml}
      ${chipsHtml}
      <div class="actions">
        <div class="grp">
          <button class="oss ${p.liked?'on':''}" onclick="toggleOss('${p.id}',this)" aria-pressed="${p.liked}">
            <svg class="oss-flame"><use href="#oss-flame"/></svg>
            <span>OSS (<span class="n">${p.oss}</span>)</span>
          </button>
          <button style="display:flex;align-items:center;gap:4px;margin-left:8px" onclick="toast('${p.comments} comentários')">
            <svg class="i"><use href="#msg-circle"/></svg><span>${p.comments}</span>
          </button>
        </div>
        <div class="grp">
          <button onclick="toast('Link do post copiado!')" aria-label="Compartilhar"><svg class="i"><use href="#share"/></svg></button>
          <button class="save-btn ${p.saved?'saved':''}" onclick="toggleSave('${p.id}')" aria-label="Salvar"><svg class="i" style="font-size:19px"><use href="#bookmark"/></svg></button>
        </div>
      </div>
    </article>`;
  }).join('');
}

function toggleOss(id, btn) {
  const p = feedPosts.find(x => x.id === id);
  if (!p) return;
  p.liked = !p.liked;
  p.oss += p.liked ? 1 : -1;
  btn.classList.toggle('on', p.liked);
  btn.setAttribute('aria-pressed', p.liked);
  btn.querySelector('.n').textContent = p.oss;
  if (p.liked) {
    btn.classList.remove('anim');
    void btn.offsetWidth;
    btn.classList.add('anim');
  }
}

function toggleSave(id) {
  const p = feedPosts.find(x => x.id === id);
  if (!p) return;
  p.saved = !p.saved;
  renderFeed();
  toast(p.saved ? 'Post salvo!' : 'Removido dos salvos');
}

/* ==================== PROFILE ==================== */
function setProfileTab(tab) {
  state.profileTab = tab;
  document.querySelectorAll('.prof-tabs button').forEach(b => b.classList.toggle('on', b.dataset.ptab === tab));
  renderProfileBody();
}

function renderProfile() {
  document.getElementById('prof-name').textContent = state.profile.name.toUpperCase();
  document.getElementById('prof-handle').textContent = state.profile.handle;
  document.getElementById('prof-grade').textContent = state.profile.gradeShort;
  document.getElementById('prof-bio').innerHTML = state.profile.bio.replace(/\n/g, '<br>');
  renderProfileBody();
}

function renderProfileBody() {
  const body = document.getElementById('prof-body');
  if (state.profileTab === 'conquistas') {
    const podiums = achievements.filter(a => a.isPodium).length;
    const golds = achievements.filter(a => a.isGold).length;
    body.innerHTML = `
      <div class="sec-head"><h2>CADA LUTA, UMA CONQUISTA.</h2><span class="yr">2026</span></div>
      <div class="conq-summary">
        <div><b>${achievements.length}</b><span>conquistas</span></div>
        <div><b>${podiums}</b><span>pódios</span></div>
        <div><b>${golds}</b><span>ouro</span></div>
      </div>
      ${achievements.map(a => `
        <div class="conq-card">
          <img src="${a.img}" alt="${a.title}">
          <div class="conq-info">
            <h3>${a.title}</h3>
            <p>${a.event}</p>
            <small>${a.cat}</small>
            <small>${a.date}</small>
          </div>
        </div>`).join('')}
      <div class="prof-foot"><svg class="i"><use href="#trophy"/></svg>O próximo capítulo começa no tatame.</div>`;
  } else if (state.profileTab === 'progresso') {
    const weeks = [
      { l: '28/09', v: 2 }, { l: '05/10', v: 2 }, { l: '12/10', v: 2 },
      { l: '19/10', v: 2 }, { l: '26/10', v: 3 }, { l: '02/11', v: 2, now: true }
    ];
    body.innerHTML = `
      <div class="sec-head"><h2>CONSTÂNCIA VIRA EVOLUÇÃO.</h2></div>
      <div class="sec-sub">03 set — 03 nov 2026 · 20 treinos registrados</div>
      <div class="kpi-grid">
        <div class="kpi"><svg class="i"><use href="#timer"/></svg><b>30h</b><span class="lbl">HORAS DE TATAME</span><small>1h30 por treino</small></div>
        <div class="kpi"><svg class="i"><use href="#flame"/></svg><b>2 dias</b><span class="lbl">SEQUÊNCIA ATUAL</span><small>02 e 03 de novembro</small></div>
      </div>
      <div class="panel">
        <div class="panel-top"><h3>Consistência semanal</h3><span>TREINOS</span></div>
        <div class="bars">
          ${weeks.map(w => `
            <div class="bar-col ${w.now?'now':''}">
              <b>${w.v}</b>
              <div class="bar" style="height:${w.v*28}px"></div>
              <small>${w.l}</small>
            </div>`).join('')}
        </div>
        <p class="panel-note">13 treinos nas últimas 6 semanas. A semana atual está em andamento.</p>
      </div>
      <div class="panel">
        <div class="panel-top"><h3>Como você treina</h3></div>
        <div class="seg-bar">
          <span style="width:50%;background:var(--red)"></span>
          <span style="width:40%;background:#a86b6b"></span>
          <span style="width:10%;background:#d4d4d4"></span>
        </div>
        <div class="mode-list">
          <div class="mode-row"><span class="l"><i class="dot" style="background:var(--red)"></i>Sparring / Rola</span><span class="r"><b>15h</b><span>50%</span></span></div>
          <div class="mode-row"><span class="l"><i class="dot" style="background:#a86b6b"></i>Drill</span><span class="r"><b>12h</b><span>40%</span></span></div>
          <div class="mode-row"><span class="l"><i class="dot" style="background:#d4d4d4"></i>Preparação Física</span><span class="r"><b>3h</b><span>10%</span></span></div>
        </div>
        <p class="panel-note">Tempo combinado dos 20 check-ins. Um treino pode incluir mais de uma modalidade.</p>
      </div>`;
  } else if (state.profileTab === 'checkins') {
    const months = [
      { name: 'NOVEMBRO', count: '2 treinos', start: 0, days: 30, map: { 2: '02/11', 3: '03/11' }, today: 3 },
      { name: 'OUTUBRO', count: '10 treinos', start: 4, days: 31, map: { 2:'02/10',6:'06/10',8:'08/10',12:'12/10',15:'15/10',19:'19/10',22:'22/10',26:'26/10',29:'29/10',31:'31/10' } },
      { name: 'SETEMBRO', count: '8 treinos', start: 2, days: 30, map: { 3:'03/09',7:'07/09',9:'09/09',12:'12/09',15:'15/09',18:'18/09',23:'23/09',29:'29/09' } }
    ];
    const byDate = Object.fromEntries(galleryPhotos.map(g => [g.date, g]));
    body.innerHTML = `
      <div class="sec-head"><h2>SEU CAMINHO NO TATAME.</h2><span class="badge-red-soft">03 NOV</span></div>
      <div class="sec-sub">20 check-ins · 30h de dedicação</div>
      <div class="cal-hint">Dias com foto têm treino. Toque para ver o registro.</div>
      ${months.map(m => {
        let cells = '';
        for (let i = 0; i < m.start; i++) cells += `<div class="cal-cell"></div>`;
        for (let d = 1; d <= m.days; d++) {
          const key = m.map[d];
          const item = key ? byDate[key] : null;
          if (item) {
            cells += `<button class="cal-cell has-photo ${m.today===d?'today':''}" onclick="openCheckinModal('${key}')"><img src="${item.img}" alt=""><span>${d}</span></button>`;
          } else {
            cells += `<div class="cal-cell">${d}</div>`;
          }
        }
        return `
        <div class="cal-card">
          <div class="cal-head"><h3>${m.name} <span>2026</span></h3><small>${m.count}</small></div>
          <div class="cal-wds"><span>Dom</span><span>Seg</span><span>Ter</span><span>Qua</span><span>Qui</span><span>Sex</span><span>Sáb</span></div>
          <div class="cal-grid">${cells}</div>
        </div>`;
      }).join('')}
      <div class="prof-foot" style="justify-content:center">O primeiro passo foi em 03 de setembro. OSS!</div>`;
  } else {
    const list = state.gallerySortAsc ? [...galleryPhotos].reverse() : galleryPhotos;
    body.innerHTML = `
      <div class="sec-head">
        <h2>MEMÓRIAS DE LUTA.</h2>
        <button class="icon-btn" onclick="toggleGallerySort()" title="Inverter ordem"><svg class="i"><use href="#sort"/></svg></button>
      </div>
      <div class="sec-sub">20 fotos · Do treino ao pódio</div>
      <div class="gal-meta"><span>${state.gallerySortAsc?'MAIS ANTIGAS PRIMEIRO':'MAIS RECENTES PRIMEIRO'}</span><span>SET — NOV 2026</span></div>
      <div class="gal-grid">
        ${list.map((g, i) => `
          <button class="gal-item" onclick="openGalleryViewer(${state.gallerySortAsc ? galleryPhotos.length - 1 - i : i})">
            <img src="${g.img}" alt="Treino ${g.date}"><span>${g.date}</span>
          </button>`).join('')}
      </div>
      <div class="prof-foot" style="justify-content:center">20 momentos. A mesma vontade de evoluir.</div>`;
  }
}

function toggleGallerySort() {
  state.gallerySortAsc = !state.gallerySortAsc;
  renderProfileBody();
}

function openCheckinModal(dateKey) {
  const item = galleryPhotos.find(g => g.date === dateKey) || galleryPhotos[0];
  document.getElementById('mc-img').src = item.img;
  document.getElementById('mc-title').textContent = item.dayTitle;
  document.getElementById('mc-sub').textContent = '2026 · 19:00 — 20:30 · 1h30 de tatame';
  openModal('modal-checkin');
}

function openGalleryViewer(idx) {
  state.galleryIdx = idx;
  updateGalleryViewer();
  goTo('gallery-view');
}

function stepGallery(delta) {
  state.galleryIdx = (state.galleryIdx + delta + galleryPhotos.length) % galleryPhotos.length;
  updateGalleryViewer();
}

function updateGalleryViewer() {
  const g = galleryPhotos[state.galleryIdx];
  document.getElementById('gv-counter').textContent = `${state.galleryIdx + 1} de ${galleryPhotos.length}`;
  document.getElementById('gv-img').src = g.img;
  document.getElementById('gv-date').textContent = g.fullDate;
  document.getElementById('gv-text').textContent = g.caption;
}

/* ==================== EDIT & SHARE PROFILE ==================== */
function openEditProfile() {
  document.getElementById('ep-name').value = state.profile.name;
  document.getElementById('ep-handle').value = state.profile.handle;
  document.getElementById('ep-grade').value = state.profile.gradeSelect;
  document.getElementById('ep-academy').value = state.profile.academy;
  document.getElementById('ep-weight').value = state.profile.weight;
  document.getElementById('ep-bio').value = state.profile.bio;
  document.getElementById('ep-count').textContent = state.profile.bio.length + '/150';
  document.getElementById('ep-link').value = state.profile.link;
  goTo('edit-profile');
}

function saveProfile() {
  state.profile.name = document.getElementById('ep-name').value.trim() || 'Rafaela';
  state.profile.handle = document.getElementById('ep-handle').value.trim() || '@rafaela_bjj';
  state.profile.gradeSelect = document.getElementById('ep-grade').value;
  state.profile.gradeShort = state.profile.gradeSelect.replace(' - ', ' · ').replace('º Grau', ' graus');
  state.profile.academy = document.getElementById('ep-academy').value.trim();
  state.profile.weight = document.getElementById('ep-weight').value;
  state.profile.bio = document.getElementById('ep-bio').value;
  state.profile.link = document.getElementById('ep-link').value;
  toast('Perfil atualizado!');
  goTo('profile');
}

function openShareModal() {
  document.getElementById('sh-name').textContent = state.profile.name.toUpperCase();
  document.getElementById('sh-handle').textContent = state.profile.handle;
  document.getElementById('sh-grade').textContent = state.profile.gradeShort;
  const btn = document.getElementById('btn-copy-link');
  btn.className = 'share-act red';
  btn.innerHTML = '<svg class="i"><use href="#link"/></svg><span>Copiar Link</span>';
  openModal('modal-share');
}

function copyProfileLink() {
  const btn = document.getElementById('btn-copy-link');
  btn.className = 'share-act copied';
  btn.innerHTML = '<svg class="i"><use href="#check"/></svg><span>Link copiado</span>';
  if (navigator.clipboard) navigator.clipboard.writeText('https://guardup.app/' + state.profile.handle.replace('@', '')).catch(() => {});
  toast('Link copiado para a área de transferência!');
}

/* ==================== POSTAR TREINO FLOW ==================== */
function renderPicker() {
  document.getElementById('picker-grid').innerHTML = pickerPhotos.map(src => `
    <button class="gal-item" onclick="pickGalleryPhoto('${src}')"><img src="${src}" alt="Foto"></button>
  `).join('');
}

function flipCamera() {
  state.camFront = !state.camFront;
  document.getElementById('cam-bg').src = state.camFront ? 'assets/camera-frontal.png' : 'assets/treino.png';
}

function capturePhoto() {
  state.selectedPhoto = state.camFront ? 'assets/camera-frontal.png' : 'assets/treino.png';
  document.getElementById('preview-bg').src = state.selectedPhoto;
  goTo('photo-preview');
}

function pickGalleryPhoto(src) {
  state.selectedPhoto = src;
  document.getElementById('preview-bg').src = src;
  goTo('photo-preview');
}

function startNewPostFlow() {
  state.postDraftInitialized = false;
  state.camFront = false;
  document.getElementById('cam-bg').src = 'assets/treino.png';
  goTo('camera');
}

function openPostForm() {
  document.getElementById('pf-photo').src = state.selectedPhoto;
  if (!state.postDraftInitialized) {
    const dt = nowDateTime();
    document.getElementById('pf-title').value = 'Meu Treino';
    document.getElementById('pf-desc').value = '';
    document.getElementById('pf-date').value = dt.date;
    document.getElementById('pf-time').value = dt.time;
    document.getElementById('pf-academy').value = '';
    ['pf-title', 'pf-date', 'pf-time', 'pf-academy'].forEach(clearInvalid);
    state.postDraftInitialized = true;
  }
  goTo('post-form');
}

function submitPostTreino() {
  const title = document.getElementById('pf-title').value.trim();
  const desc = document.getElementById('pf-desc').value.trim();
  const date = document.getElementById('pf-date').value.trim();
  const time = document.getElementById('pf-time').value.trim();
  const academy = document.getElementById('pf-academy').value.trim();

  const checks = [
    ['pf-title', !title],
    ['pf-date', !date],
    ['pf-time', !time],
    ['pf-academy', !academy]
  ];
  let firstBad = null;
  checks.forEach(([id, bad]) => {
    markInvalid(id, bad);
    if (bad && !firstBad) firstBad = id;
  });
  if (firstBad) {
    document.getElementById(firstBad).focus();
    toast('Preencha título, data, horário e academia!');
    return;
  }

  state.pendingPost = {
    id: 'p-' + Date.now(),
    type: 'rapido',
    author: `${state.profile.name} · Agora`,
    avatar: 'assets/avatar-rafaela.png',
    meta: `${date} · ${time} · ${academy}`,
    photo: state.selectedPhoto,
    title,
    desc,
    oss: 0, liked: false, comments: 0, saved: false
  };
  openModal('modal-post-ok');
}

function confirmPostToFeed() {
  if (state.pendingPost) {
    feedPosts.unshift(state.pendingPost);
    state.pendingPost = null;
    state.postDraftInitialized = false;
  }
  closeModal('modal-post-ok');
  goTo('feed');
  toast('Treino publicado no feed!');
}

function deleteDraftPost() {
  state.pendingPost = null;
  state.postDraftInitialized = false;
  closeModal('modal-post-del');
  goTo('feed');
  toast('Treino removido');
}

/* ==================== PUBLICAR CONQUISTA FLOW ==================== */
const conqPhotos = ['assets/conquista-ouro.png', 'assets/conquista-prata.png', 'assets/conquista-grau.png', 'assets/podio.png'];
let conqPhotoIdx = 0;

function openNewConquista() {
  conqPhotoIdx = 0;
  document.getElementById('cf-photo').src = conqPhotos[0];
  document.querySelectorAll('#cf-types .conq-chip').forEach((b, i) => b.classList.toggle('on', i === 0));
  document.getElementById('cf-title').value = 'Minha Conquista';
  document.getElementById('cf-event').value = '';
  document.getElementById('cf-cat').value = '';
  document.getElementById('cf-date').value = nowDateTime().date;
  document.getElementById('cf-notes').value = '';
  ['cf-title', 'cf-event', 'cf-cat', 'cf-date'].forEach(clearInvalid);
  goTo('conquista-form');
}

document.querySelectorAll('#cf-types .conq-chip').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#cf-types .conq-chip').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
  });
});

function cycleConquistaPhoto() {
  conqPhotoIdx = (conqPhotoIdx + 1) % conqPhotos.length;
  document.getElementById('cf-photo').src = conqPhotos[conqPhotoIdx];
}

function submitConquista() {
  const title = document.getElementById('cf-title').value.trim();
  const event = document.getElementById('cf-event').value.trim();
  const cat = document.getElementById('cf-cat').value.trim();
  const date = document.getElementById('cf-date').value.trim();
  const notes = document.getElementById('cf-notes').value.trim();
  const activeChip = document.querySelector('#cf-types .conq-chip.on');
  const tipo = activeChip ? activeChip.dataset.val : title;

  const checks = [
    ['cf-title', !title],
    ['cf-event', !event],
    ['cf-cat', !cat],
    ['cf-date', !date]
  ];
  let firstBad = null;
  checks.forEach(([id, bad]) => {
    markInvalid(id, bad);
    if (bad && !firstBad) firstBad = id;
  });
  if (firstBad) {
    document.getElementById(firstBad).focus();
    toast('Preencha título, evento, categoria e data!');
    return;
  }

  const img = conqPhotos[conqPhotoIdx];
  const tipoLower = (tipo + ' ' + title).toLowerCase();

  achievements.unshift({
    title, event, cat, date, img,
    isPodium: tipoLower.includes('medalha') || tipoLower.includes('troféu') || tipoLower.includes('pódio'),
    isGold: tipoLower.includes('ouro')
  });
  feedPosts.unshift({
    id: 'c-' + Date.now(),
    type: 'conquista',
    author: state.profile.name,
    avatar: 'assets/avatar-rafaela.png',
    meta: `${date} | ${event}`,
    photo: img,
    gold: true,
    title,
    desc: notes,
    rows: [['Evento', event, false], ['Categoria e Peso', cat, false], ['Tipo', tipo, true]],
    oss: 0, liked: false, comments: 0, saved: false
  });
  openModal('modal-conq-ok');
}

/* ==================== MAPA & OPEN MAT ==================== */
function toggleMapFilter(btn) {
  btn.classList.toggle('on');
}

function filterMapPins() {
  const q = document.getElementById('map-search').value.toLowerCase().trim();
  let visible = 0;
  document.querySelectorAll('.map-pin').forEach(pin => {
    const d = dojos[pin.dataset.dojo];
    const match = !q || d.name.toLowerCase().includes(q) || d.addr.toLowerCase().includes(q);
    pin.style.display = match ? 'grid' : 'none';
    if (match) visible++;
  });
  document.getElementById('map-count').textContent = `${visible} Open Mat${visible===1?'':'s'} perto de você`;
}

function openDojoSheet(id) {
  state.selectedDojo = id;
  const d = dojos[id];
  document.querySelectorAll('.map-pin').forEach(p => p.classList.toggle('selected', p.dataset.dojo === id));
  document.getElementById('ds-name').textContent = d.name;
  document.getElementById('ds-rating').textContent = d.rating;
  document.getElementById('ds-dist').textContent = d.dist;
  document.getElementById('ds-addr').innerHTML = d.addr;
  document.getElementById('ds-style').textContent = d.style;
  document.getElementById('dojo-sheet').classList.add('open');
  document.getElementById('dial').classList.add('hidden');
}

function closeDojoSheet() {
  document.getElementById('dojo-sheet').classList.remove('open');
  document.querySelectorAll('.map-pin').forEach(p => p.classList.remove('selected'));
  if (state.screen === 'map') document.getElementById('dial').classList.remove('hidden');
}

function openDojoSchedule() {
  const d = dojos[state.selectedDojo];
  const belt = getUserBelt();
  document.getElementById('sc-name').textContent = d.name;
  document.getElementById('sc-loc').textContent = d.loc;
  document.getElementById('sc-profile-pill').textContent = `Seu perfil: ${belt.label}`;
  document.getElementById('sched-list').innerHTML = dojoSessions.map(s => `
    <button class="sched-card" onclick="selectSession('${s.id}')">
      <div class="sched-top">
        <span class="sched-kind"><span class="${s.kind==='OM'?'badge-om':'badge-n'}">${s.kind}</span>${s.kindLabel}</span>
        <span class="sched-slots">${s.slots}</span>
      </div>
      <div class="sched-main">
        <div class="sched-left">
          <div class="belt-bar" style="background:${s.beltColor};${s.beltBorder?'border:1px solid '+s.beltBorder:''}"></div>
          <div>
            <b>${s.title}</b>
            <div class="sched-time"><svg class="i" style="font-size:13px;color:var(--grey)"><use href="#clock"/></svg>${s.time} <span>· ${s.cat}</span></div>
          </div>
        </div>
        <svg class="i" style="font-size:18px;color:var(--grey)"><use href="#chev-right"/></svg>
      </div>
    </button>`).join('');
  goTo('schedule');
}

function selectSession(id) {
  const s = dojoSessions.find(x => x.id === id);
  const belt = getUserBelt();
  state.selectedSession = s;
  if (s.allowedBelts.includes(belt.key)) {
    document.getElementById('mcmp-desc').textContent = `Confirma a inscrição no ${s.title.toUpperCase()} (${s.time})?`;
    document.getElementById('mcmp-grade').textContent = belt.label;
    openModal('modal-compat');
  } else {
    document.getElementById('minc-desc').textContent = `O ${s.title.toUpperCase()} (${s.time}) é incompatível com a sua faixa (${belt.label.split(' · ')[0]})!`;
    openModal('modal-incompat');
  }
}

function confirmBooking() {
  const s = state.selectedSession || dojoSessions[2];
  const d = dojos[state.selectedDojo];
  closeModal('modal-compat');
  document.getElementById('mbk-desc').textContent = `${state.profile.handle}, você está inscrita no ${s.title.toUpperCase()} das ${s.time.replace(' - ', ' às ')} no ${d.name === 'DOJO 3F' ? 'Dojo 3F' : d.name}`;
  document.getElementById('mbk-meta').textContent = `Hoje, 03 nov · ${s.kind==='OM'?'Open Mat':'Treino Normal'} · ${s.cat}`;
  openModal('modal-booked');
}

/* ==================== TIMER (INTERATIVO + AUDIO) ==================== */
const tm = {
  mode: 'ROLA', gi: 'Gi',
  roundSec: 300, restSec: 60, rounds: 5, prepSec: 10, gong: true,
  phase: 'ready', // ready | combat | paused | rest
  prevActivePhase: 'combat',
  currentRound: 1,
  remaining: 300,
  interval: null
};
let cfgDraft = {};

function fmt(sec) {
  const m = Math.floor(sec / 60), s = sec % 60;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function totalMin(rSec, restS, rounds) {
  return Math.round((rSec * rounds + restS * Math.max(0, rounds - 1)) / 60);
}

function beep(freq = 660, dur = 0.25) {
  if (!tm.gong) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = 'sine'; osc.frequency.value = freq;
    g.gain.setValueAtTime(0.18, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch (e) {}
}

function renderTimer() {
  const circ = 666;
  const totalDur = tm.phase === 'rest' ? tm.restSec : tm.roundSec;
  const ratio = tm.phase === 'ready' ? 1 : (tm.remaining / Math.max(1, totalDur));
  const ring = document.getElementById('tm-ring');
  ring.setAttribute('stroke-dashoffset', String(circ * (1 - ratio)));
  ring.className = 'ring-prog ' + tm.phase;

  const badge = document.getElementById('tm-badge');
  badge.className = 'state-pill ' + tm.phase;
  const badgeTxt = { ready:'PRONTO', combat:'COMBATE', paused:'PAUSADO', rest:'DESCANSO' }[tm.phase];
  document.getElementById('tm-badge-txt').textContent = badgeTxt;

  const clock = document.getElementById('tm-clock');
  clock.textContent = fmt(tm.remaining);
  clock.className = 'clock-num' + (tm.phase === 'paused' ? ' paused' : '');

  const tot = totalMin(tm.roundSec, tm.restSec, tm.rounds);
  if (tm.phase === 'ready') {
    document.getElementById('tm-sub1').textContent = `${tm.rounds} ROUNDS · ${tot} MIN`;
    document.getElementById('tm-sub2').textContent = `Preparação: ${tm.prepSec}s · Descanso: ${fmt(tm.restSec)}`;
    document.getElementById('tm-prog-left').textContent = 'PRONTO PARA COMEÇAR';
    document.getElementById('tm-prog-right').textContent = `${tm.rounds} rounds`;
  } else if (tm.phase === 'combat') {
    document.getElementById('tm-sub1').textContent = `ROUND ${tm.currentRound} DE ${tm.rounds}`;
    document.getElementById('tm-sub2').textContent = `A seguir: Descanso · ${fmt(tm.restSec)}`;
    document.getElementById('tm-prog-left').textContent = 'SESSÃO EM ANDAMENTO';
    document.getElementById('tm-prog-right').textContent = `Total ${tot} min`;
  } else if (tm.phase === 'paused') {
    document.getElementById('tm-sub1').textContent = `ROUND ${tm.currentRound} DE ${tm.rounds} · PARADO`;
    document.getElementById('tm-sub2').textContent = 'Toque em Retomar para continuar';
    document.getElementById('tm-prog-left').textContent = 'SESSÃO PAUSADA';
    document.getElementById('tm-prog-right').textContent = `Total ${tot} min`;
  } else {
    document.getElementById('tm-sub1').textContent = `ROUND ${tm.currentRound} CONCLUÍDO`;
    document.getElementById('tm-sub2').textContent = `A seguir: Round ${Math.min(tm.rounds, tm.currentRound+1)} · ${fmt(tm.roundSec)}`;
    document.getElementById('tm-prog-left').textContent = 'INTERVALO ATIVO';
    document.getElementById('tm-prog-right').textContent = `Restam ${Math.max(0, tm.rounds - tm.currentRound)} rounds`;
  }

  let barsHtml = '';
  for (let i = 1; i <= tm.rounds; i++) {
    let cls = '';
    if (tm.phase !== 'ready') {
      if (i < tm.currentRound) cls = 'done';
      else if (i === tm.currentRound) cls = tm.phase === 'rest' ? 'done' : 'active';
      else if (i === tm.currentRound + 1 && tm.phase === 'rest') cls = 'rest';
    }
    barsHtml += `<span class="${cls}"></span>`;
  }
  document.getElementById('tm-bars').innerHTML = barsHtml;

  const mainBtn = document.getElementById('tm-btn-main');
  const rightBtn = document.getElementById('tm-btn-right');
  const resetBtn = document.getElementById('tm-btn-reset');
  mainBtn.className = 'btn-primary' + (tm.phase === 'rest' ? ' blue' : '');
  if (tm.phase === 'ready') {
    mainBtn.innerHTML = '<svg class="i"><use href="#play"/></svg><span>INICIAR TREINO</span>';
    rightBtn.innerHTML = '<svg class="i"><use href="#sliders"/></svg>';
    resetBtn.disabled = true;
  } else if (tm.phase === 'paused') {
    mainBtn.innerHTML = '<svg class="i"><use href="#play"/></svg><span>RETOMAR</span>';
    rightBtn.innerHTML = '<svg class="i"><use href="#skip"/></svg>';
    resetBtn.disabled = false;
  } else {
    mainBtn.innerHTML = '<svg class="i"><use href="#pause"/></svg><span>PAUSAR</span>';
    rightBtn.innerHTML = '<svg class="i"><use href="#skip"/></svg>';
    resetBtn.disabled = false;
  }

  document.getElementById('tm-v-rola').textContent = fmt(tm.roundSec);
  document.getElementById('tm-v-rest').textContent = fmt(tm.restSec);
  document.getElementById('tm-v-rounds').textContent = tm.rounds + 'x';
  document.getElementById('tm-p-rola').className = 'param-card' + (tm.phase !== 'rest' ? ' hl-red' : '');
  document.getElementById('tm-p-rest').className = 'param-card' + (tm.phase === 'rest' ? ' hl-blue' : '');
  document.getElementById('tm-gong-sw').classList.toggle('on', tm.gong);

  document.getElementById('tm-presets').style.display = tm.phase === 'ready' ? 'grid' : 'none';
  document.getElementById('tm-finish-btn').style.display = tm.phase === 'ready' ? 'none' : 'flex';
}

function tickTimer() {
  if (tm.remaining > 1) {
    tm.remaining--;
    if (tm.remaining === 10) beep(880, 0.18);
    renderTimer();
  } else {
    beep(440, 0.5);
    advancePhase();
  }
}

function advancePhase() {
  if (tm.phase === 'combat') {
    if (tm.currentRound >= tm.rounds) {
      finishTimerSession();
      return;
    }
    tm.phase = 'rest';
    tm.remaining = tm.restSec;
  } else if (tm.phase === 'rest') {
    tm.currentRound++;
    tm.phase = 'combat';
    tm.remaining = tm.roundSec;
  }
  renderTimer();
}

function toggleTimerMain() {
  if (tm.phase === 'ready') {
    tm.phase = 'combat';
    tm.currentRound = 1;
    tm.remaining = tm.roundSec;
    beep(520, 0.35);
    clearInterval(tm.interval);
    tm.interval = setInterval(tickTimer, 1000);
  } else if (tm.phase === 'combat' || tm.phase === 'rest') {
    tm.prevActivePhase = tm.phase;
    tm.phase = 'paused';
    clearInterval(tm.interval);
  } else if (tm.phase === 'paused') {
    tm.phase = tm.prevActivePhase || 'combat';
    clearInterval(tm.interval);
    tm.interval = setInterval(tickTimer, 1000);
  }
  renderTimer();
}

function timerRightAction() {
  if (tm.phase === 'ready') openTimerConfig();
  else {
    if (tm.phase === 'paused') tm.phase = tm.prevActivePhase || 'combat';
    advancePhase();
  }
}

function resetTimer() {
  clearInterval(tm.interval);
  tm.phase = 'ready';
  tm.currentRound = 1;
  tm.remaining = tm.roundSec;
  renderTimer();
}

function setTimerMode(m, btn) {
  tm.mode = m;
  document.querySelectorAll('#tm-modes button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

function setTimerGi(g, btn) {
  tm.gi = g;
  document.querySelectorAll('#tm-gi button').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
}

function toggleTimerGong() {
  tm.gong = !tm.gong;
  renderTimer();
}

function applyPreset(rSec, restS, rounds, prep, label) {
  clearInterval(tm.interval);
  tm.roundSec = rSec; tm.restSec = restS; tm.rounds = rounds; tm.prepSec = prep;
  tm.phase = 'ready'; tm.currentRound = 1; tm.remaining = rSec;
  document.querySelectorAll('#tm-presets .preset-btn').forEach(b => b.classList.toggle('on', b.textContent.trim() === label));
  renderTimer();
}

function openTimerConfig() {
  cfgDraft = { roundSec: tm.roundSec, restSec: tm.restSec, rounds: tm.rounds, prepSec: tm.prepSec };
  document.getElementById('cfg-gong').classList.toggle('on', tm.gong);
  renderCfgDraft();
  goTo('timer-config');
}

function setDraftPreset(rSec, restS, rounds, prep, btn) {
  cfgDraft = { roundSec: rSec, restSec: restS, rounds, prepSec: prep };
  document.querySelectorAll('#cfg-presets .preset-btn').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  renderCfgDraft();
}

function stepCfg(key, delta) {
  const limits = { roundSec: [30, 900], restSec: [15, 300], rounds: [1, 15], prepSec: [0, 60] };
  const [mn, mx] = limits[key];
  cfgDraft[key] = Math.max(mn, Math.min(mx, cfgDraft[key] + delta));
  renderCfgDraft();
}

function renderCfgDraft() {
  document.getElementById('cfg-round').textContent = fmt(cfgDraft.roundSec);
  document.getElementById('cfg-rest').textContent = fmt(cfgDraft.restSec);
  document.getElementById('cfg-rounds').textContent = cfgDraft.rounds + 'x';
  document.getElementById('cfg-prep').textContent = cfgDraft.prepSec + 's';
  document.getElementById('cfg-est').textContent = `${totalMin(cfgDraft.roundSec, cfgDraft.restSec, cfgDraft.rounds)} min · ${cfgDraft.rounds} rounds`;
}

function applyTimerConfig() {
  clearInterval(tm.interval);
  tm.roundSec = cfgDraft.roundSec;
  tm.restSec = cfgDraft.restSec;
  tm.rounds = cfgDraft.rounds;
  tm.prepSec = cfgDraft.prepSec;
  tm.gong = document.getElementById('cfg-gong').classList.contains('on');
  tm.phase = 'ready';
  tm.currentRound = 1;
  tm.remaining = tm.roundSec;
  renderTimer();
  goTo('timer');
  toast('Configuração aplicada!');
}

function finishTimerSession() {
  clearInterval(tm.interval);
  const tot = totalMin(tm.roundSec, tm.restSec, tm.rounds);
  const combatMin = Math.round((tm.roundSec * tm.rounds) / 60);
  document.getElementById('td-gi').textContent = tm.gi;
  document.getElementById('td-mode').textContent = `${tm.mode} · ${tm.rounds} ROUNDS`;
  document.getElementById('td-total').textContent = `${String(tot).padStart(2,'0')}:00`;
  document.getElementById('td-rounds').textContent = `${tm.rounds}/${tm.rounds}`;
  document.getElementById('td-combat').textContent = `${combatMin} min`;
  document.getElementById('td-bars').innerHTML = Array(tm.rounds).fill('<span class="active"></span>').join('');
  goTo('timer-done');
}

function postFromTimer() {
  const tot = totalMin(tm.roundSec, tm.restSec, tm.rounds);
  const combatMin = Math.round((tm.roundSec * tm.rounds) / 60);
  const dt = nowDateTime();
  state.selectedPhoto = 'assets/treino.png';
  state.postDraftInitialized = true;
  document.getElementById('pf-photo').src = state.selectedPhoto;
  document.getElementById('pf-title').value = `Treino de ${tm.mode} (${tm.gi}) · ${tm.rounds} rounds`;
  document.getElementById('pf-desc').value = `${tm.rounds} rounds de ${fmt(tm.roundSec)} com ${fmt(tm.restSec)} de descanso (${tm.gi}). Tempo total: ${tot} min (${combatMin} min de combate efetivo). OSS!`;
  document.getElementById('pf-date').value = dt.date;
  document.getElementById('pf-time').value = dt.time;
  document.getElementById('pf-academy').value = '';
  ['pf-title', 'pf-date', 'pf-time', 'pf-academy'].forEach(clearInvalid);
  goTo('post-form');
}

function restartFromDone() {
  resetTimer();
  goTo('timer');
}

/* ==================== INIT ==================== */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    toggleDial(false);
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
  }
});

renderFeed();
renderPicker();
renderTimer();
