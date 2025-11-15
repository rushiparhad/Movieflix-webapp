const DATA_URL = 'data/movies.json';
// Practical 10: JSON data file path

let movies = [];
// Practical 2: let variable storing movie list

const rowsConfig = [
  {title: 'Trending Now', filter: () => true},
  {title: 'Top Rated', filter: m => m.rating >= 8},
  {title: 'Action Movies', filter: m => m.genre.toLowerCase().includes('action')},
  {title: 'Hindi Favorites', filter: m => true},
  {title: 'Recently Added', filter: m => m.year >= 2018}
];
// Practical 5: Array of objects + filtering functions


async function fetchMovies(){ 
  // Practical 4: Function + async
  try{
    const r = await fetch(DATA_URL); 
    // Practical 10: Fetch JSON
    return await r.json();
  } catch(e){
    console.warn('fetch failed', e);
    // Practical 4: Error handling
    return [];
  }
}


function createRow(title, items){
  // Practical 4: Function definition

  const row = document.createElement('div'); 
  // Practical 7: DOM element create
  row.className='row';

  const h = document.createElement('h3'); 
  // Practical 7: DOM create
  h.textContent = title; 
  row.appendChild(h);

  const track = document.createElement('div'); 
  track.className='row-track';

  items.forEach(it => {
    // Practical 5: forEach loop on array

    const card = document.createElement('div'); 
    // Practical 7: DOM element
    card.className='card';

    card.innerHTML = `
      <img src="${it.poster}" alt="${it.title}">
      <div class="meta">
        <h4>${it.title}</h4>
        <p>${it.genre} - ${it.year}</p>
        <div style="margin-top:8px">
          <button class="btn playSmall">Play</button> 
          <button class="btn secondary addSmall">+ My List</button>
        </div>
        <div class="progress"><i style="width:0%"></i></div>
      </div>`;
    // Practical 2: Template literals

    card.querySelector('.playSmall').addEventListener('click', ()=> playMovie(it));
    // Practical 7: DOM event + Practical 4 Function

    card.querySelector('.addSmall').addEventListener('click', ()=> addToUserList(it.id));
    // Practical 9: Saving to Web Storage

    card.addEventListener('mouseenter', ()=> { card.style.transform='scale(1.06)'; });
    // Practical 7: Event handling

    card.addEventListener('mouseleave', ()=> { card.style.transform=''; });
    track.appendChild(card);
  });

  row.appendChild(track);

  // Arrow buttons
  const left = document.createElement('button'); 
  left.className='arrow left'; 
  left.innerHTML='&#9664;';
  // Practical 7: Dynamic DOM

  const right = document.createElement('button'); 
  right.className='arrow right'; 
  right.innerHTML='&#9654;';

  left.addEventListener('click', ()=> track.scrollBy({left:-700, behavior:'smooth'}));
  // Practical 7: DOM event

  right.addEventListener('click', ()=> track.scrollBy({left:700, behavior:'smooth'}));
  row.appendChild(left); row.appendChild(right);

  // Drag scroll
  let isDown=false, startX, scrollLeft;
  // Practical 2: let variables

  track.addEventListener('mousedown', (e)=>{
    isDown=true; 
    track.classList.add('active'); 
    startX=e.pageX - track.offsetLeft; 
    scrollLeft=track.scrollLeft;
  });
  // Practical 7: DOM event

  track.addEventListener('mouseleave', ()=>{ isDown=false; track.classList.remove('active'); });
  track.addEventListener('mouseup', ()=>{ isDown=false; track.classList.remove('active'); });

  track.addEventListener('mousemove', (e)=>{
    if(!isDown) return; 
    e.preventDefault(); 
    const x=e.pageX - track.offsetLeft; 
    const walk=(x-startX)*2; 
    track.scrollLeft = scrollLeft - walk;
  });

  return row;
}


function renderRows(containerSelector='#rowsContainer'){
  const root = document.querySelector(containerSelector);
  // Practical 7: Selecting DOM elements
  if(!root) return; 
  root.innerHTML='';

  rowsConfig.forEach(cfg=>{
    // Practical 5: forEach
    const items = movies.filter(cfg.filter).slice(0,12);
    // Practical 5: filter()

    const row = createRow(cfg.title, items);
    root.appendChild(row);
  });
}


let heroIndex = 0;
// Practical 2: let variable

function setupHeroAuto(){
  const hero = document.getElementById('hero'); 
  // Practical 7: DOM selection
  if(!hero) return;

  setInterval(()=>{
    // Practical 11: Timer interval
    heroIndex = (heroIndex + 1) % movies.length;

    const m = movies[heroIndex];
    hero.style.backgroundImage = `url('${m.banner || m.poster}')`;
    // Practical 2: Template literals again

    document.getElementById('heroTitle').textContent = m.title;
    document.getElementById('heroDesc').textContent = m.desc;

    document.getElementById('playHero').onclick = ()=> playMovie(m);
    // Practical 7: DOM events

    document.getElementById('infoHero').onclick = ()=> openDetails(m);
  }, 4500);
}


function playMovie(movie){
  const modal = document.getElementById('modal'); 
  const iframe = document.getElementById('trailer');

  iframe.src = movie.trailer + '?autoplay=1&rel=0';
  // Practical 2: template literal

  modal.style.display = 'flex';

  const recent = JSON.parse(localStorage.getItem('mf_recent')||'[]');
  // Practical 9: localStorage read/write

  if(!recent.find(r=> r.id===movie.id)) 
    recent.unshift({id:movie.id, at:Date.now()});

  localStorage.setItem('mf_recent', JSON.stringify(recent.slice(0,10)));

  const prog = JSON.parse(localStorage.getItem('mf_progress')||'{}');
  prog[movie.id] = Math.min(100, (prog[movie.id]||0) + 10);
  localStorage.setItem('mf_progress', JSON.stringify(prog));

  updateProgressDisplays();
}


function addToUserList(id){
  const user = JSON.parse(sessionStorage.getItem('mf_user')||'null');
  // Practical 9: sessionStorage

  const key = user ? `mf_list_${user.email}` : 'mf_list_guest';

  const list = JSON.parse(localStorage.getItem(key)||'[]');
  if(!list.includes(id)) list.push(id);

  localStorage.setItem(key, JSON.stringify(list));
  // Practical 9: localStorage

  alert('Added to My List');
  renderRows();
}


function openDetails(movie){
  const d = document.getElementById('detailContent');
  d.innerHTML = `
    <h2>${movie.title}</h2>
    <p>${movie.genre} - ${movie.year} - ⭐ ${movie.rating}</p>
    <p>${movie.desc}</p>
    <p>
      <button class="btn" onclick="playMovieById(${movie.id})">Play</button>
      <button class="btn secondary" onclick="addToUserList(${movie.id})">+ My List</button>
    </p>`;
  // Practical 2: Template literal

  document.getElementById('detailModal').style.display='flex';
}


function playMovieById(id){  
  const movie = movies.find(m=> m.id===id);
  // Practical 5: find()
  if(movie) playMovie(movie);
}


function updateProgressDisplays(){
  const prog = JSON.parse(localStorage.getItem('mf_progress')||'{}');
  // Practical 9: localStorage

  document.querySelectorAll('.card').forEach(card=>{
    const title = card.querySelector('.meta h4').textContent;
    const movie = movies.find(m=> m.title === title);

    if(movie){
      const p = prog[movie.id]||0;
      const el = card.querySelector('.progress > i');
      if(el) el.style.width = p + '%';
    }
  });
}


function renderCategories(){ 
  const root = document.getElementById('categories'); 
  if(!root) return;

  const set = new Set(movies.map(m=> m.genre));
  // Practical 5: map() + Set()

  root.innerHTML = '<h2>Categories</h2><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:12px"></div>';

  const container = root.querySelector('div');

  set.forEach(g=>{
    const b = document.createElement('button'); 
    b.className='btn secondary'; 
    b.textContent = g;

    b.addEventListener('click', ()=> { 
      const filtered = movies.filter(m=> m.genre === g); 
      // Practical 5: filter()

      const rootRows = document.querySelector('#rowsContainer'); 
      rootRows.innerHTML='';

      const row = createRow(g, filtered); 
      rootRows.appendChild(row); 
    });

    container.appendChild(b); 
  });
}


function renderWatchlist(){ 
  const root = document.querySelector('#rowsContainer'); 
  if(!root) return; 
  root.innerHTML='';

  const user = JSON.parse(sessionStorage.getItem('mf_user')||'null');
  // Practical 9: sessionStorage

  const key = user ? `mf_list_${user.email}` : 'mf_list_guest';

  const list = JSON.parse(localStorage.getItem(key)||'[]');
  // Practical 9: localStorage

  const items = movies.filter(m=> list.includes(m.id));
  // Practical 5: filter()

  if(items.length===0){
    root.innerHTML = '<p style="padding:20px 6%">No items in My List.</p>';
    return;
  }

  const row = createRow('My List', items);
  root.appendChild(row);
}


function setupProfile(){ 
  const btn = document.getElementById('profileBtn');
  if(!btn) return;

  btn.addEventListener('click', ()=> { 
    const modal = document.getElementById('profileModal'); 
    const area = document.getElementById('profileArea');

    const user = JSON.parse(sessionStorage.getItem('mf_user')||'null');

    area.innerHTML = user ? 
      `<p>Signed in as <strong>${user.email}</strong></p><p><button class="btn" id="signoutBtn">Sign Out</button></p>` 
      : 
      `<p>Not signed in</p><p><button class="btn" id="quickSign">Sign In</button></p>`;

    modal.style.display='flex';

    const signout = document.getElementById('signoutBtn'); 
    if(signout) signout.addEventListener('click', ()=> { 
      sessionStorage.removeItem('mf_user'); 
      alert('Signed out'); 
      modal.style.display='none'; 
    });

    const quick = document.getElementById('quickSign'); 
    if(quick) quick.addEventListener('click', ()=> { 
      const email = prompt('Enter email:'); 
      if(email){ 
        sessionStorage.setItem('mf_user', JSON.stringify({email})); 
        alert('Signed in'); 
        modal.style.display='none'; 
      } 
    });

    const themeSel = document.getElementById('themeSel'); 
    const theme = localStorage.getItem('mf_theme') || 'dark'; 

    themeSel.value = theme;

    themeSel.addEventListener('change', ()=> { 
      localStorage.setItem('mf_theme', themeSel.value); 
      applyTheme(); 
    });
  });
}


function applyTheme(){ 
  const t = localStorage.getItem('mf_theme') || 'dark'; 
  // Practical 9: localStorage theme persistence

  if(t === 'light'){ 
    document.body.style.background = '#f4f4f4'; 
    document.body.style.color='#111'; 
  } else { 
    document.body.style.background = ''; 
    document.body.style.color=''; 
  }
}


function setupSearch(){ 
  const s = document.getElementById('search') || document.getElementById('search2'); 
  if(!s) return;

  s.addEventListener('input', (e)=>{ 
    const q = e.target.value.toLowerCase(); 
    // Practical 6: String methods

    if(q==='') renderMain(); 
    else{
      const filtered = movies.filter(m=> 
        m.title.toLowerCase().includes(q) || 
        m.genre.toLowerCase().includes(q)
      );
      // Practical 5: filter()

      const root = document.querySelector('#rowsContainer'); 
      root.innerHTML='';

      const row = createRow(`Search results for \"${q}\"`, filtered); 
      root.appendChild(row);
    }
  });
}


async function renderMain(){ 
  renderRows(); 
  setupHeroAuto(); 
  updateProgressDisplays();
}


window.playMovieById = playMovieById;
// Practical 4: exposing function globally


function setupModalHandlers(){ 
  const modal = document.getElementById('modal'); 

  document.getElementById('closeModal').addEventListener('click', ()=>{
    document.getElementById('trailer').src=''; 
    modal.style.display='none'; 
  });

  document.getElementById('detailModal').addEventListener('click', (e)=>{
    if(e.target.id==='detailModal') 
      document.getElementById('detailModal').style.display='none'; 
  });

  document.getElementById('profileModal').addEventListener('click', (e)=>{
    if(e.target.id==='profileModal') 
      document.getElementById('profileModal').style.display='none'; 
  });

  document.getElementById('closeDetail').addEventListener('click', ()=>{
    document.getElementById('detailModal').style.display='none'; 
  });

  document.getElementById('closeProfile').addEventListener('click', ()=>{
    document.getElementById('profileModal').style.display='none'; 
  });

  document.addEventListener('keydown', (e)=>{
    if(e.key==='Escape'){ 
      document.getElementById('modal').style.display='none'; 
      document.getElementById('trailer').src=''; 
    }
  });
}


document.addEventListener('DOMContentLoaded', async ()=>{
  movies = await fetchMovies(); 
  applyTheme();

  const path = location.pathname.split('/').pop();

  if(path === 'watchlist.html') 
    renderWatchlist();
  else if(path === 'categories.html') 
    renderCategories();
  else 
    renderMain();

  setupSearch(); 
  setupProfile(); 
  setupModalHandlers();
});
// Practical 7: DOMContentLoaded event
