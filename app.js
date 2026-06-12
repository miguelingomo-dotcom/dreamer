/* ============ STORAGE ============ */
const STORAGE_KEY = "porra-mundial-2026-status";

function loadStatus(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){ return {}; }
}
function saveStatus(map){
  try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(map)); }catch(e){}
}
let statusMap = loadStatus();

function getStatus(id, pre){
  return statusMap[id] || pre || "pendiente";
}
function setStatus(id, value){
  statusMap[id] = value;
  saveStatus(statusMap);
}

/* ============ FLAGS ============ */
const FLAGS = [
  ["Bosnia y Herzegovina","🇧🇦"],
  ["Corea del Sur","🇰🇷"],
  ["Arabia Saudí","🇸🇦"],
  ["Nueva Zelanda","🇳🇿"],
  ["Estados Unidos","🇺🇸"],
  ["Costa de Marfil","🇨🇮"],
  ["RD del Congo","🇨🇩"],
  ["Países Bajos","🇳🇱"],
  ["Rep. Checa","🇨🇿"],
  ["Cabo Verde","🇨🇻"],
  ["Sudáfrica","🇿🇦"],
  ["Uzbekistán","🇺🇿"],
  ["Argentina","🇦🇷"],
  ["Inglaterra","🏴󠁧󠁢󠁥󠁮󠁧󠁿"],
  ["Australia","🇦🇺"],
  ["Colombia","🇨🇴"],
  ["Alemania","🇩🇪"],
  ["Portugal","🇵🇹"],
  ["Paraguay","🇵🇾"],
  ["Curaçao","🇨🇼"],
  ["Marruecos","🇲🇦"],
  ["Chequia","🇨🇿"],
  ["Ecuador","🇪🇨"],
  ["Senegal","🇸🇳"],
  ["Noruega","🇳🇴"],
  ["Croacia","🇭🇷"],
  ["Jordania","🇯🇴"],
  ["Túnez","🇹🇳"],
  ["Turquía","🇹🇷"],
  ["México","🇲🇽"],
  ["Canadá","🇨🇦"],
  ["Escocia","🏴󠁧󠁢󠁳󠁣󠁴󠁿"],
  ["Bélgica","🇧🇪"],
  ["Egipto","🇪🇬"],
  ["Uruguay","🇺🇾"],
  ["Francia","🇫🇷"],
  ["Austria","🇦🇹"],
  ["Argelia","🇩🇿"],
  ["EE.UU.","🇺🇸"],
  ["España","🇪🇸"],
  ["Brasil","🇧🇷"],
  ["Suecia","🇸🇪"],
  ["Catar","🇶🇦"],
  ["Suiza","🇨🇭"],
  ["Haití","🇭🇹"],
  ["Irán","🇮🇷"],
  ["Irak","🇮🇶"],
  ["Japón","🇯🇵"],
  ["Ghana","🇬🇭"],
  ["Panamá","🇵🇦"]
].sort((a,b)=> b[0].length - a[0].length);

function addFlags(text){
  let out = text;
  FLAGS.forEach(([name,flag])=>{
    out = out.split(name).join(flag + " " + name);
  });
  return out;
}

/* ============ STATS ============ */
function betStatus(apuesta){
  let anyLost = false, allWon = true;
  apuesta.selecciones.forEach((s,i)=>{
    const st = getStatus(apuesta.id+"-"+i, s.pre);
    if(st === "perdida") anyLost = true;
    if(st !== "ganada") allWon = false;
  });
  if(anyLost) return "perdida";
  if(allWon) return "ganada";
  return "en_curso";
}

function betGanancia(apuesta){
  const cuota = apuesta.selecciones.reduce((acc,s)=>acc*s.c, 1);
  return apuesta.importe * cuota;
}

function casaStats(casaObj){
  let total=0, live=0, won=0, lost=0, potential=0;
  casaObj.apuestas.forEach(ap=>{
    total++;
    const st = betStatus(ap);
    if(st==="ganada") won++;
    else if(st==="perdida") lost++;
    else live++;
    if(st !== "perdida") potential += betGanancia(ap);
  });
  return {total, live, won, lost, potential};
}

function globalStats(){
  const t = {total:0, live:0, won:0, lost:0, potential:0};
  DATA.forEach(c=>{
    const s = casaStats(c);
    t.total += s.total; t.live += s.live; t.won += s.won; t.lost += s.lost; t.potential += s.potential;
  });
  return t;
}

function scoreboardHTML(stats){
  return `
    <div class="cell"><div class="num">${stats.total}</div><div class="lbl">Apuestas</div></div>
    <div class="cell live"><div class="num">${stats.live}</div><div class="lbl">En juego</div></div>
    <div class="cell win"><div class="num">${stats.won}</div><div class="lbl">Ganadas</div></div>
    <div class="cell lose"><div class="num">${stats.lost}</div><div class="lbl">Perdidas</div></div>
  `;
}

/* ============ BET CARD RENDER ============ */
function statusLabel(st){
  return st==="ganada" ? "Ganada" : st==="perdida" ? "Perdida" : "En juego";
}

function renderBetCard(apuesta){
  const status = betStatus(apuesta);
  const gan = betGanancia(apuesta).toFixed(2);

  let rows = "";
  apuesta.selecciones.forEach((sel,i)=>{
    const id = apuesta.id+"-"+i;
    const st = getStatus(id, sel.pre);
    rows += `
      <div class="sel-row">
        <div class="sel-text">${addFlags(sel.t)}<span class="sel-meta">· ${sel.f} · @${sel.c}</span></div>
        <div class="segctrl" data-sel="${id}" data-bet="${apuesta.id}">
          <button data-val="pendiente" class="${st==='pendiente'?'active pendiente':''}">Pendiente</button>
          <button data-val="ganada" class="${st==='ganada'?'active ganada':''}">Ganada</button>
          <button data-val="perdida" class="${st==='perdida'?'active perdida':''}">Perdida</button>
        </div>
      </div>`;
  });

  return `
    <details class="bet-card">
      <summary class="bet-summary">
        <div class="info">
          <div class="name">${apuesta.titulo}</div>
          <div class="meta"><b>${apuesta.importe}€</b> &rarr; ${gan}€ &middot; ${apuesta.selecciones.length} sel.</div>
        </div>
        <span class="status-pill ${status}">${statusLabel(status)}</span>
        <span class="chev">&rsaquo;</span>
      </summary>
      <div class="sel-list">${rows}</div>
    </details>`;
}

/* ============ EVENT WIRING ============ */
function findApuesta(apId){
  for(const casaObj of DATA){
    const found = casaObj.apuestas.find(a=>a.id===apId);
    if(found) return found;
  }
  return null;
}

function wireSegControls(onChange){
  document.querySelectorAll(".segctrl").forEach(seg=>{
    seg.querySelectorAll("button").forEach(btn=>{
      btn.addEventListener("click", (e)=>{
        e.preventDefault();
        e.stopPropagation();
        const id = seg.dataset.sel;
        const apId = seg.dataset.bet;
        const apuesta = findApuesta(apId);
        const val = btn.dataset.val;

        setStatus(id, val);

        seg.querySelectorAll("button").forEach(b=>{
          b.classList.remove("active","pendiente","ganada","perdida");
        });
        btn.classList.add("active", val);

        const card = seg.closest(".bet-card");
        const st = betStatus(apuesta);
        const pill = card.querySelector(".status-pill");
        pill.className = "status-pill " + st;
        pill.textContent = statusLabel(st);

        if(onChange) onChange();
      });
    });
  });
}

/* ============ UPCOMING ============ */
function getUpcoming(limit){
  const items = [];
  DATA.forEach(casaObj=>{
    casaObj.apuestas.forEach(ap=>{
      ap.selecciones.forEach((sel,i)=>{
        const id = ap.id+"-"+i;
        const st = getStatus(id, sel.pre);
        if(st === "pendiente" && /^\d{2}\/\d{2}$/.test(sel.f)){
          const [d,m] = sel.f.split("/").map(Number);
          items.push({sortKey:m*100+d, date:sel.f, text:sel.t, casa:casaObj.casa});
        }
      });
    });
  });
  items.sort((a,b)=>a.sortKey-b.sortKey);
  return items.slice(0, limit||8);
}

function upcomingHTML(){
  const items = getUpcoming(8);
  if(items.length===0) return `<div class="empty">No quedan partidos pendientes por marcar 🎉</div>`;
  return items.map(it=>`
    <div class="upcoming-row">
      <span class="upcoming-date">${it.date}</span>
      <span class="upcoming-text">${addFlags(it.text)}</span>
      <span class="upcoming-casa">${it.casa==='Winamax'?'WNX':'B365'}</span>
    </div>`).join("");
}

/* ============ RESET ============ */
function wireReset(btnId, onDone){
  const btn = document.getElementById(btnId);
  if(!btn) return;
  btn.addEventListener("click", ()=>{
    if(confirm("¿Reiniciar todos los estados a Pendiente? Esto no se puede deshacer.")){
      statusMap = {};
      saveStatus(statusMap);
      if(onDone) onDone();
      else location.reload();
    }
  });
}
