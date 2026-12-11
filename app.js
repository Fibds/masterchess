const TEXT = {
  en: { tagline:"Learn. Play. Master.", level:"LEVEL", points:"POINTS", progress:(p)=>`${p} / 100 to next level`,
    openings:"Openings Trainer", openingsSub:"5 openings to master", puzzles:"Puzzles", puzzlesSub:"6 puzzles • Mate in 1 & 2",
    ai:"Vs AI Levels", aiSub:"20 levels • Beat the AI", friend:"Play vs Friend", friendSub:"2 players, same phone",
    stats:"My Stats", statsSub:"Wins • Checkmates • Streak",
    coming:"Coming soon! ", back:"Back", openingsTitle:"📖 Openings Trainer", openingsPageSub:"Choose an opening to learn",
    moves:"First Moves", why:"Why it's good", tip:"💡 Pro Tip", learnedBtn:"I Learned It • +20 Points", already:"✅ Already learned — +20 already added!",
    whiteMove:"White to move", blackMove:"Black to move", check:"CHECK!", playOpening:"▶ Play This Opening On Real Board", finishOpening:"✅ I Finished Opening • +20 Points",
    settings:"⚙️ Settings", settingsSub:"Choose language and theme", settingsLang:"🌍 Language", settingsTheme:"🎨 Theme", themeDark:"🌙 Dark", themeLight:"☀️ Light",
    aiTitle:"🤖 Vs AI Levels", aiSub2:"Beat Level 1 to unlock Level 2... up to Level 20!" },
  sw: { tagline:"Jifunze. Cheza. Shinda.", level:"KIWANGO", points:"POINTI", progress:(p)=>`${p} / 100 hadi kiwango kijacho`,
    openings:"Mafunzo ya Ufunguzi", openingsSub:"Mifunguo 5 ya kujua", puzzles:"Mafumbo", puzzlesSub:"Mafumbo 6 • Mate kwa 1 & 2",
    ai:"Vs AI Viwango", aiSub:"Viwango 20 • Mshinde AI", friend:"Cheza na Rafiki", friendSub:"Wachezaji 2, simu moja",
    stats:"Takwimu Zangu", statsSub:"Ushindi • Mate • Mfululizo",
    coming:"Inakuja hivi karibuni! ", back:"Rudi", openingsTitle:"📖 Mafunzo ya Ufunguzi", openingsPageSub:"Chagua ufunguzi ujifunze",
    moves:"Hatua za Kwanza", why:"Kwa nini ni mzuri", tip:"💡 Ushauri wa Pro", learnedBtn:"Nimejifunza • +20 Pointi", already:"✅ Tayari umejifunza — +20 tayari zimeongezwa!",
    whiteMove:"Mweupe kucheza", blackMove:"Mweusi kucheza", check:"CHECK!", playOpening:"▶ Cheza Ufunguzi Huu Kwenye Bodi", finishOpening:"✅ Nimemaliza Ufunguzi • +20 Pointi",
    settings:"⚙️ Mipangilio", settingsSub:"Chagua lugha na mandhari", settingsLang:"🌍 Lugha", settingsTheme:"🎨 Mandhari", themeDark:"🌙 Giza", themeLight:"☀️ Nuru",
    aiTitle:"🤖 Vs AI Viwango", aiSub2:"Shinda Kiwango 1 kufungua Kiwango 2... hadi 20!" },
  fr: { tagline:"Apprends. Joue. Maîtrise.", level:"NIVEAU", points:"POINTS", progress:(p)=>`${p} / 100 pour le niveau suivant`,
    openings:"Ouvertures", openingsSub:"5 ouvertures à maîtriser", puzzles:"Puzzles", puzzlesSub:"6 puzzles • Mat en 1 & 2",
    ai:"Vs IA Niveaux", aiSub:"20 niveaux • Bats l'IA", friend:"Jouer vs Ami", friendSub:"2 joueurs, même téléphone",
    stats:"Mes Stats", statsSub:"Victoires • Mats • Série",
    coming:"Bientôt ! ", back:"Retour", openingsTitle:"📖 Ouvertures", openingsPageSub:"Choisis une ouverture à apprendre",
    moves:"Premiers Coups", why:"Pourquoi c'est bon", tip:"💡 Conseil Pro", learnedBtn:"J'ai Appris • +20 Points", already:"✅ Déjà appris — +20 déjà ajoutés !",
    whiteMove:"Blanc à jouer", blackMove:"Noir à jouer", check:"ÉCHEC !", playOpening:"▶ Jouer Cette Ouverture Sur Le Vrai Échiquier", finishOpening:"✅ J'ai Fini L'Ouverture • +20 Points",
    settings:"⚙️ Paramètres", settingsSub:"Choisis la langue et le thème", settingsLang:"🌍 Langue", settingsTheme:"🎨 Thème", themeDark:"🌙 Sombre", themeLight:"☀️ Clair",
    aiTitle:"🤖 Vs IA Niveaux", aiSub2:"Bats le Niveau 1 pour débloquer le 2... jusqu'à 20 !" }
};
const OPENINGS = [
  { id:'london', icon:'🏰', color:'White • d4', moves:'1. d4 d5 2. Bf4 Nf6 3. e3', name:{en:'London System', sw:'Mfumo wa London', fr:'Système de Londres'}, why:{en:'Super solid. Same setup every game.', sw:'Imara sana.', fr:'Super solide.'}, tip:{en:'Play Bf4 early, then e3, Nf3, c3.', sw:'Cheza Bf4 mapema.', fr:'Joue Bf4 tôt.'} },
  { id:'italian', icon:'🇮🇹', color:'White • e4', moves:'1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5', name:{en:'Italian Game', sw:'Mchezo wa Kiitaliano', fr:'Partie Italienne'}, why:{en:'Classic and aggressive.', sw:'Wa zamani na mkali.', fr:'Classique.'}, tip:{en:'After Bc4, look for Ng5.', sw:'Baada ya Bc4, tafuta Ng5.', fr:'Après Bc4, cherche Ng5.'} },
  { id:'queens', icon:'👑', color:'White • d4 + c4', moves:'1. d4 d5 2. c4', name:{en:"Queen's Gambit", sw:'Gambit ya Malkia', fr:"Gambit de la Dame"}, why:{en:'Offer a pawn to control center.', sw:'Toa pawn.', fr:'Offre un pion.'}, tip:{en:'Don’t panic if Black takes c4.', sw:'Usiogope.', fr:'Ne panique pas.'} },
  { id:'french', icon:'🇫🇷', color:'Black • e6', moves:'1. e4 e6 2. d4 d5', name:{en:'French Defense', sw:'Ulinzi wa Kifaransa', fr:'Défense Française'}, why:{en:'Best for Black vs e4.', sw:'Bora kwa Mweusi.', fr:'La meilleure pour Noir.'}, tip:{en:'Play e6, d5, then c5.', sw:'Cheza e6, d5, c5.', fr:'Joue e6, d5, c5.'} },
  { id:'kingsindian', icon:'🐘', color:'Black • Nf6 + g6', moves:'1. d4 Nf6 2. c4 g6 3. Nc3 Bg7', name:{en:"King's Indian", sw:'Mfalme wa Kihindi', fr:'Indienne du Roi'}, why:{en:'Let White take center, then destroy it.', sw:'Mruhusu Mweupe.', fr:'Laisse Blanc.'}, tip:{en:'Play Nf6, g6, Bg7.', sw:'Cheza Nf6, g6.', fr:'Joue Nf6, g6.'} }
];
const OPENING_BOOK = { london:['d2d4','d7d5','c1f4','g8f6','e2e3'], italian:['e2e4','e7e5','g1f3','b8c6','f1c4','f8c5'], queens:['d2d4','d7d5','c2c4'], french:['e2e4','e7e6','d2d4','d7d5'], kingsindian:['d2d4','g8f6','c2c4','g7g6','b1c3','f8g7'] };
const PUZZLES = [
  { id:'p1', icon:'⚡', level:'Mate in 1 • Easy', name:{en:'Scholar’s Mate Finish', sw:'Mate ya Scholar', fr:'Mat du Berger'}, hint:{en:'Queen takes f7 — protected by bishop!', sw:'Malkia achukue f7!', fr:'La Dame prend f7 !'}, setup:[['e1','wK'],['c4','wB'],['h5','wQ'],['e8','bK'],['d8','bR'],['f8','bB'],['d7','bP'],['e7','bP'],['f7','bP'],['g7','bP'],['h7','bP']], solution:['h5f7'] },
  { id:'p2', icon:'🏰', level:'Mate in 2 • Medium', name:{en:'Rook Sacrifice Mate', sw:'Kafara ya Rook', fr:'Sacrifice de Tour'}, hint:{en:'1. Rook to d8 check! Black must take, then Queen takes back — mate!', sw:'1. Rook kwenda d8!', fr:'1. Tour en d8 !'}, setup:[['g1','wK'],['d1','wQ'],['d2','wR'],['g8','bK'],['f7','bP'],['g7','bP'],['h7','bP'],['f8','bR']], solution:['d2d8','f8d8','d1d8'] },
  { id:'p3', icon:'🐴', level:'Mate in 1 • Easy', name:{en:'Knight Smothered', sw:'Mate ya Knight', fr:'Mat Étouffé'}, hint:{en:'Knight to f7 — smothered mate!', sw:'Knight kwenda f7!', fr:'Cavalier en f7 !'}, setup:[['g1','wK'],['g5','wN'],['e6','wQ'],['h8','bK'],['g8','bR'],['h7','bP'],['g7','bP']], solution:['g5f7'] },
  { id:'p4', icon:'👑', level:'Mate in 1 • Medium', name:{en:'Queen Takes h7', sw:'Malkia Achukue h7', fr:'Dame Prend h7'}, hint:{en:'Queen takes h7 — defended by Bishop on b1!', sw:'Malkia achukue h7 — Askofu analinda!', fr:'Dame prend h7 — défendue par le Fou !'}, setup:[['g1','wK'],['h5','wQ'],['b1','wB'],['g8','bK'],['f7','bP'],['g7','bP'],['h7','bP'],['f8','bR']], solution:['h5h7'] },
  { id:'p5', icon:'♗', level:'Mate in 1 • Medium', name:{en:'Bishop + Queen', sw:'Askofu + Malkia', fr:'Fou + Dame'}, hint:{en:'Queen takes g7 — defended by Bishop on a1!', sw:'Malkia achukue g7 — Askofu analinda!', fr:'Dame prend g7 — défendue par le Fou !'}, setup:[['g1','wK'],['g5','wQ'],['a1','wB'],['h8','bK'],['g7','bP'],['h7','bP'],['f8','bR'],['g8','bB']], solution:['g5g7'] },
  { id:'p6', icon:'🔥', level:'Mate in 1 • Hard', name:{en:'Queen to g7 Mate', sw:'Mate ya Malkia g7', fr:'Dame en g7 Mat'}, hint:{en:'Queen to g7 — defended by Bishop on f4!', sw:'Malkia kwenda g7 — Askofu analinda!', fr:'Dame en g7 — défendue par le Fou !'}, setup:[['g1','wK'],['g4','wQ'],['f4','wB'],['h8','bK'],['g8','bB'],['g7','bP'],['h7','bP']], solution:['g4g7'] },
];
function aiLevelName(l){
  if(l<=3) return {en:'Easy', sw:'Rahisi', fr:'Facile'}[lang];
  if(l<=6) return {en:'Beginner', sw:'Mwanzo', fr:'Débutant'}[lang];
  if(l<=10) return {en:'Medium', sw:'Wastani', fr:'Moyen'}[lang];
  if(l<=14) return {en:'Hard', sw:'Ngumu', fr:'Difficile'}[lang];
  if(l<=17) return {en:'Expert', sw:'Mtaalam', fr:'Expert'}[lang];
  return {en:'MASTER', sw:'MABINGWA', fr:'MAÎTRE'}[lang];
}
let lang = localStorage.getItem('mc_lang') || 'en';
let theme = localStorage.getItem('mc_theme') || 'dark';
let points = parseInt(localStorage.getItem('mc_points') || '0');
let learned = JSON.parse(localStorage.getItem('mc_learned') || '[]');
let solvedPuzzles = JSON.parse(localStorage.getItem('mc_puzzles') || '[]');
let aiUnlocked = parseInt(localStorage.getItem('mc_ai_unlocked') || '1');
let aiWins = JSON.parse(localStorage.getItem('mc_ai_wins') || '[]');
let stats = JSON.parse(localStorage.getItem('mc_stats') || '{"games":0,"wins":0,"losses":0,"draws":0,"mates":0}');
let streak = parseInt(localStorage.getItem('mc_streak') || '0');
let currentOpening = null;
let currentPuzzle = null;
let currentAiLevel = 1;
let puzzleMode = false;
let boardMode = 'friend';
let boardFlipped = false;
let aiEnabled = false;
let aiColor = 'b';
let gameOver = false;
let castleRights = { wK:true, wQ:true, bK:true, bQ:true };
let enPassant = null;
let pendingPromo = null;
let whiteTime = 600, blackTime = 600, timerId = null;
const START = [['bR','bN','bB','bQ','bK','bB','bN','bR'],['bP','bP','bP','bP','bP','bP','bP','bP'],[null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null],[null,null,null,null,null,null,null,null],['wP','wP','wP','wP','wP','wP','wP','wP'],['wR','wN','wB','wQ','wK','wB','wN','wR']];
let board = JSON.parse(JSON.stringify(START));
let turn = 'w';
let selected = null;
let history = [];
let moveList = [];
const SYM = { wK:'♔', wQ:'♕', wR:'♖', wB:'♗', wN:'♘', wP:'♙', bK:'♚', bQ:'♛', bR:'♜', bB:'♝', bN:'♞', bP:'♟' };
const VAL = { P:1, N:3, B:3, R:5, Q:9, K:100 };

// ===== REAL CHESS SOUNDS + BACKGROUND MUSIC =====
let audioCtx=null;
let soundOn = localStorage.getItem('mc_sound') !== 'off';
let musicOn = localStorage.getItem('mc_music') === 'on';
let musicTimer = null;
let musicNotes = [262, 330, 392, 440, 392, 330, 262, 294, 330, 392];
let musicIdx = 0;
const SOUND_URLS = {
  move: 'https://lichess1.org/assets/sound/standard/move.mp3',
  capture: 'https://lichess1.org/assets/sound/standard/capture.mp3',
  check: 'https://lichess1.org/assets/sound/standard/check.mp3',
  castle: 'https://lichess1.org/assets/sound/standard/castle.mp3',
  promote: 'https://lichess1.org/assets/sound/standard/promote.mp3',
  mate: 'https://lichess1.org/assets/sound/standard/game-end.mp3',
  start: 'https://lichess1.org/assets/sound/standard/game-start.mp3',
  select: 'https://lichess1.org/assets/sound/standard/select.mp3',
  illegal: 'https://lichess1.org/assets/sound/standard/illegal.mp3'
};
let soundCache = {};
function getAudio(kind){
  if(!soundCache[kind]){
    const a = new Audio(SOUND_URLS[kind] || SOUND_URLS.move);
    a.volume = 0.6;
    soundCache[kind] = a;
  }
  return soundCache[kind];
}
function playWoodKnock(loud){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended') audioCtx.resume();
    const dur = 0.08;
    const buffer = audioCtx.createBuffer(1, audioCtx.sampleRate*dur, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i] = (Math.random()*2-1) * Math.pow(1 - i/data.length, 2);
    const src = audioCtx.createBufferSource(); src.buffer = buffer;
    const filter = audioCtx.createBiquadFilter(); filter.type='lowpass'; filter.frequency.value = loud ? 800 : 1200;
    const gain = audioCtx.createGain(); gain.gain.value = loud ? 0.5 : 0.3;
    src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
    src.start();
  }catch(e){}
}
function playChime(){
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended') audioCtx.resume();
    [880, 1320].forEach((f, i)=>{
      const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
      o.frequency.value=f; o.type='sine'; g.gain.value=0.15;
      o.connect(g); g.connect(audioCtx.destination);
      o.start(audioCtx.currentTime + i*0.08); o.stop(audioCtx.currentTime + i*0.08 + 0.4);
    });
  }catch(e){}
}
function playSound(kind){
  if(!soundOn) return;
  try{
    const a = getAudio(kind);
    a.currentTime = 0;
    const p = a.play();
    if(p) p.catch(()=>{
      if(kind==='capture') playWoodKnock(true);
      else if(kind==='check' || kind==='mate') playChime();
      else playWoodKnock(false);
    });
    return;
  }catch(e){
    if(kind==='capture') playWoodKnock(true);
    else if(kind==='check' || kind==='mate') playChime();
    else playWoodKnock(false);
  }
}
function setSound(on){ soundOn=on; localStorage.setItem('mc_sound', on?'on':'off'); updateUI(); if(on) playSound('move'); }
function playMusicNote(){
  if(!musicOn) return;
  try{
    if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)();
    if(audioCtx.state==='suspended') audioCtx.resume();
    const freq = musicNotes[musicIdx % musicNotes.length]; musicIdx++;
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.frequency.value = freq; o.type = 'triangle';
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime+0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime+1.2);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(); o.stop(audioCtx.currentTime+1.3);
  }catch(e){}
}
function setMusic(on){
  musicOn=on; localStorage.setItem('mc_music', on?'on':'off');
  if(on){
    if(musicTimer) clearInterval(musicTimer);
    musicTimer = setInterval(playMusicNote, 900);
    playMusicNote();
  } else {
    if(musicTimer){ clearInterval(musicTimer); musicTimer=null; }
  }
  updateUI();
}

// DAILY REWARD
function checkDaily(){
  const today=new Date().toDateString();
  const last=localStorage.getItem('mc_last_daily');
  if(last!==today){
    const yesterday=new Date(Date.now()-86400000).toDateString();
    streak = (last===yesterday) ? streak+1 : 1;
    localStorage.setItem('mc_streak', String(streak));
    localStorage.setItem('mc_last_daily', today);
    points+=20; localStorage.setItem('mc_points', String(points));
    const b=document.getElementById('daily-banner');
    if(b){ b.style.display='block'; b.textContent='🎁 Daily Reward +20 Points! 🔥 Streak: '+streak+' days'; }
  }
}
function saveStats(){ localStorage.setItem('mc_stats', JSON.stringify(stats)); }
function setLang(l){ lang=l; localStorage.setItem('mc_lang',l); updateUI(); }
function setTheme(t){ theme=t; localStorage.setItem('mc_theme',t); document.body.classList.toggle('light', theme==='light'); updateUI(); }
function addPoints(n){ points+=n; localStorage.setItem('mc_points',points); updateUI(); }
function hideAll(){ ['view-home','view-settings','view-openings','view-opening-detail','view-ai','view-stats','view-board','view-puzzles'].forEach(id=>{ const el=document.getElementById(id); if(el) el.style.display='none'; }); stopClock(); }
function showHome(){ hideAll(); document.getElementById('view-home').style.display='block'; }
function showSettings(){ hideAll(); document.getElementById('view-settings').style.display='block'; }
function showOpenings(){ hideAll(); document.getElementById('view-openings').style.display='block'; }
function showPuzzles(){ hideAll(); document.getElementById('view-puzzles').style.display='block'; }
function showAiLevels(){ hideAll(); document.getElementById('view-ai').style.display='block'; }
function showStats(){ hideAll(); document.getElementById('view-stats').style.display='block'; renderStats(); }
function backFromBoard(){ stopClock(); if(boardMode==='opening') showOpenings(); else if(boardMode==='puzzle') showPuzzles(); else if(boardMode==='ai-level') showAiLevels(); else showHome(); }
function go(where){ if(where==='openings') showOpenings(); else if(where==='puzzles') showPuzzles(); else if(where==='ai') showAiLevels(); else if(where==='stats') showStats(); else alert(TEXT[lang].coming + where); }
function renderStats(){
  const el=document.getElementById('stats-card'); if(!el) return;
  const bestAi = aiWins.length ? Math.max(...aiWins) : 0;
  el.innerHTML = `<h2>🏆 ${points} Points • Level ${Math.floor(points/100)+1}</h2><p style="margin-top:10px; font-size:16px; line-height:2;">
  🎮 Games: <b>${stats.games}</b><br>
  ✅ Wins: <b style="color:#4CAF50;">${stats.wins}</b> &nbsp; ❌ Losses: <b style="color:#ff4444;">${stats.losses}</b> &nbsp; 🤝 Draws: <b>${stats.draws}</b><br>
  👑 Checkmates: <b>${stats.mates}</b><br>
  🤖 Best AI Level Beaten: <b>${bestAi} / 20</b><br>
  📖 Openings Learned: <b>${learned.length} / 5</b><br>
  🧩 Puzzles Solved: <b>${solvedPuzzles.length} / 6</b><br>
  🔥 Daily Streak: <b>${streak} days</b></p>`;
}
function shareStats(){
  const bestAi = aiWins.length ? Math.max(...aiWins) : 0;
  const text = `🏆 MasterChess — My Stats!\nPoints: ${points} • Level ${Math.floor(points/100)+1}\nWins: ${stats.wins} • Checkmates: ${stats.mates} • Best AI: Level ${bestAi}/20\n🔥 Streak: ${streak} days\nPlay with me!`;
  window.open('https://wa.me/?text='+encodeURIComponent(text), '_blank');
}
function fmtTime(s){ const m=Math.floor(s/60), sec=s%60; return m+':'+(sec<10?'0':'')+sec; }
function updateTimerUI(){
  const w=document.getElementById('timer-white'), b=document.getElementById('timer-black');
  if(w) w.textContent='White '+fmtTime(whiteTime);
  if(b) b.textContent='Black '+fmtTime(blackTime);
}
function startClock(){
  stopClock();
  if(boardMode!=='friend' && boardMode!=='ai-level') return;
  const bar=document.getElementById('timer-bar'); if(bar) bar.style.display='flex';
  updateTimerUI();
  timerId=setInterval(()=>{
    if(gameOver){ stopClock(); return; }
    if(turn==='w') whiteTime--; else blackTime--;
    updateTimerUI();
    if(whiteTime<=0){ onTimeUp('b'); }
    else if(blackTime<=0){ onTimeUp('w'); }
  },1000);
}
function stopClock(){ if(timerId){ clearInterval(timerId); timerId=null; } }
function onTimeUp(winner){
  if(gameOver) return; gameOver=true; stopClock();
  stats.games++; if(winner==='w'){ stats.wins++; } else { stats.losses++; } saveStats();
  const winnerName=winner==='w'?'White':'Black';
  showEndBanner('⏰ TIME UP! '+winnerName+' Wins on Time!');
  setTimeout(()=>{ alert('⏰ TIME UP! '+winnerName+' Wins!'); updateUI(); },500);
}
function updateModeControls(){
  const wrap=document.getElementById('mode-controls');
  const btnF=document.getElementById('btn-vs-friend');
  const btnA=document.getElementById('btn-vs-ai');
  if(!wrap) return;
  if(boardMode==='puzzle' || boardMode==='ai-level'){ wrap.style.display='none'; }
  else if(boardMode==='opening'){ wrap.style.display='flex'; if(btnF) btnF.style.display='none'; if(btnA) btnA.style.display='block'; }
  else { wrap.style.display='flex'; if(btnF) btnF.style.display='block'; if(btnA) btnA.style.display='block'; }
}
function updateUI(){
  const t=TEXT[lang]; const g=id=>document.getElementById(id);
  document.body.classList.toggle('light', theme==='light');
  if(g('tagline')) g('tagline').textContent=t.tagline;
  if(g('level-label')) g('level-label').textContent=t.level;
  if(g('points-label')) g('points-label').textContent=t.points;
  if(g('m-openings')) g('m-openings').textContent=t.openings;
  if(g('m-openings-sub')) g('m-openings-sub').textContent=t.openingsSub;
  if(g('m-puzzles')) g('m-puzzles').textContent=t.puzzles;
  if(g('m-puzzles-sub')) g('m-puzzles-sub').textContent=t.puzzlesSub;
  if(g('m-ai')) g('m-ai').textContent=t.ai;
  if(g('m-ai-sub')) g('m-ai-sub').textContent=t.aiSub;
  if(g('m-stats')) g('m-stats').textContent=t.stats;
  if(g('m-stats-sub')) g('m-stats-sub').textContent=t.statsSub;
  if(g('m-friend')) g('m-friend').textContent=t.friend;
  if(g('m-friend-sub')) g('m-friend-sub').textContent=t.friendSub;
  if(g('back-text')) g('back-text').textContent=t.back;
  if(g('back2-text')) g('back2-text').textContent=t.back;
  if(g('back3-text')) g('back3-text').textContent=t.back;
  if(g('back-text-puzzles')) g('back-text-puzzles').textContent=t.back;
  if(g('back-settings-text')) g('back-settings-text').textContent=t.back;
  if(g('back-ai-text')) g('back-ai-text').textContent=t.back;
  if(g('back-stats-text')) g('back-stats-text').textContent=t.back;
  if(g('settings-title')) g('settings-title').textContent=t.settings;
  if(g('settings-sub')) g('settings-sub').textContent=t.settingsSub;
  if(g('settings-lang-title')) g('settings-lang-title').textContent=t.settingsLang;
  if(g('settings-theme-title')) g('settings-theme-title').textContent=t.settingsTheme;
  if(g('set-dark')) g('set-dark').textContent=t.themeDark;
  if(g('set-light')) g('set-light').textContent=t.themeLight;
  if(g('openings-title')) g('openings-title').textContent=t.openingsTitle;
  if(g('openings-sub')) g('openings-sub').textContent=t.openingsPageSub;
  if(g('moves-label')) g('moves-label').textContent=t.moves;
  if(g('why-label')) g('why-label').textContent=t.why;
  if(g('tip-label')) g('tip-label').textContent=t.tip;
  if(g('learn-btn')) g('learn-btn').textContent=t.learnedBtn;
  if(g('learned-msg')) g('learned-msg').textContent=t.already;
  if(g('play-opening-btn')) g('play-opening-btn').textContent=t.playOpening;
  if(g('finish-opening-btn')) g('finish-opening-btn').textContent=t.finishOpening;
  if(g('ai-title')) g('ai-title').textContent=t.aiTitle;
  if(g('ai-sub')) g('ai-sub').textContent=t.aiSub2;
  if(g('set-sound-on')) g('set-sound-on').classList.toggle('active', soundOn);
  if(g('set-sound-off')) g('set-sound-off').classList.toggle('active', !soundOn);
  if(g('set-music-on')) g('set-music-on').classList.toggle('active', musicOn);
  if(g('set-music-off')) g('set-music-off').classList.toggle('active', !musicOn);
  ['set-en','set-sw','set-fr'].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.remove('active'); });
  const langBtn=document.getElementById('set-'+lang); if(langBtn) langBtn.classList.add('active');
  ['set-dark','set-light'].forEach(id=>{ const el=document.getElementById(id); if(el) el.classList.remove('active'); });
  const themeBtn=document.getElementById('set-'+theme); if(themeBtn) themeBtn.classList.add('active');
  const level=Math.floor(points/100)+1, inLevel=points%100;
  if(g('level-num')) g('level-num').textContent=level;
  if(g('points-num')) g('points-num').textContent=points;
  if(g('progress-bar')) g('progress-bar').style.width=inLevel+'%';
  if(g('progress-text')) g('progress-text').textContent=t.progress(inLevel);
  renderOpeningsList(); renderPuzzlesList(); renderAiLevels();
  if(currentOpening) renderDetail(currentOpening);
  updateTurnUI();
}
function renderOpeningsList(){
  const list=document.getElementById('openings-list'); if(!list) return;
  list.innerHTML=OPENINGS.map(o=>{
    const done=learned.includes(o.id);
    return `<button class="menu-btn" onclick="openOpening('${o.id}')"><span class="icon">${o.icon}</span><span class="menu-text"><b>${o.name[lang]} ${done?'<span class="done-badge">✓ DONE</span>':''}</b><small>${o.moves}</small></span><span class="arrow">›</span></button>`;
  }).join('');
}
function renderPuzzlesList(){
  const list=document.getElementById('puzzles-list'); if(!list) return;
  list.innerHTML=PUZZLES.map(p=>{
    const done=solvedPuzzles.includes(p.id);
    return `<button class="menu-btn" onclick="openPuzzle('${p.id}')"><span class="icon">${p.icon}</span><span class="menu-text"><b>${p.name[lang]} ${done?'<span class="done-badge">✓ SOLVED</span>':''}</b><small>${p.level} • +10 Points</small></span><span class="arrow">›</span></button>`;
  }).join('');
}
function renderAiLevels(){
  const list=document.getElementById('ai-levels-list'); if(!list) return;
  let html='';
  for(let l=1; l<=20; l++){
    const locked = l > aiUnlocked;
    const won = aiWins.includes(l);
    const icon = locked ? '🔒' : won ? '🏆' : '🤖';
    const label = locked ? 'LOCKED — Beat Level '+(l-1) : won ? '✓ BEATEN • Play again' : 'Play • +'+(l*10)+' Points';
    html += `<button class="menu-btn ${locked?'locked':''}" onclick="startAiLevel(${l})"><span class="icon">${icon}</span><span class="menu-text"><b>Level ${l} — ${aiLevelName(l)} ${won?'<span class="done-badge">✓ DONE</span>':''}</b><small>${label}</small></span><span class="arrow">›</span></button>`;
  }
  list.innerHTML=html;
}
function startAiLevel(l){
  if(l > aiUnlocked){ alert(lang==='sw' ? '🔒 Fungua kwanza! Shinda Kiwango '+(l-1) : lang==='fr' ? '🔒 Verrouillé ! Bats le Niveau '+(l-1) : '🔒 Locked! Beat Level '+(l-1)+' first!'); return; }
  currentAiLevel=l; boardMode='ai-level'; puzzleMode=false; currentPuzzle=null; currentOpening=null;
  document.getElementById('board-title').textContent='🤖 AI Level '+l+' — '+aiLevelName(l);
  document.getElementById('board-sub').textContent='You are White • Checkmate Black King to win! 10 min each';
  document.getElementById('ai-level-badge').style.display='block';
  document.getElementById('ai-level-badge').textContent='🤖 AI LEVEL '+l+' • '+aiLevelName(l).toUpperCase()+' • Beat the AI!';
  document.getElementById('ai-badge').style.display='none';
  document.getElementById('puzzle-badge').style.display='none';
  document.getElementById('puzzle-hint-btn').style.display='none';
  document.getElementById('finish-opening-btn').style.display='none';
  const comp=document.getElementById('opening-complete'); if(comp) comp.style.display='none';
  const hint=document.getElementById('opening-hint'); if(hint) hint.style.display='none';
  board=JSON.parse(JSON.stringify(START)); turn='w'; selected=null; history=[]; moveList=[]; gameOver=false; castleRights={wK:true,wQ:true,bK:true,bQ:true}; enPassant=null; whiteTime=600; blackTime=600;
  aiEnabled=true; aiColor='b'; renderBoard(); updateTurnUI(); updateModeControls();
  hideAll(); document.getElementById('view-board').style.display='block'; startClock(); playSound('start');
}
function openOpening(id){ currentOpening=id; renderDetail(id); hideAll(); document.getElementById('view-opening-detail').style.display='block'; }
function renderDetail(id){
  const o=OPENINGS.find(x=>x.id===id); if(!o) return;
  const t=TEXT[lang];
  document.getElementById('detail-icon').textContent=o.icon;
  document.getElementById('detail-name').textContent=o.name[lang];
  document.getElementById('detail-color').textContent=o.color;
  document.getElementById('detail-moves').textContent=o.moves;
  document.getElementById('detail-why').textContent=o.why[lang];
  document.getElementById('detail-tip').textContent=o.tip[lang];
  const done=learned.includes(id);
  document.getElementById('learn-btn').disabled=done;
  document.getElementById('learn-btn').textContent=t.learnedBtn;
  document.getElementById('learned-msg').style.display=done?'block':'none';
  document.getElementById('learned-msg').textContent=t.already;
}
function learnOpening(){
  if(!currentOpening || learned.includes(currentOpening)) return;
  learned.push(currentOpening); localStorage.setItem('mc_learned', JSON.stringify(learned));
  addPoints(20); renderDetail(currentOpening); renderOpeningsList();
}
function finishOpeningFromBoard(){
  if(!currentOpening || learned.includes(currentOpening)) return;
  learned.push(currentOpening); localStorage.setItem('mc_learned', JSON.stringify(learned));
  addPoints(20); updateUI(); alert('✅ +20 Points!'); showOpenings();
}
function sqToRC(sq){ const file=sq.charCodeAt(0)-97; const rank=parseInt(sq[1]); return [8-rank, file]; }
function openPuzzle(id){
  currentPuzzle=id; puzzleMode=true; boardMode='puzzle';
  const p=PUZZLES.find(x=>x.id===id);
  document.getElementById('board-title').textContent='🧩 ' + p.name[lang];
  document.getElementById('board-sub').textContent=p.level + ' • White to move — Find Mate!';
  document.getElementById('puzzle-badge').style.display='block';
  document.getElementById('ai-badge').style.display='none';
  document.getElementById('ai-level-badge').style.display='none';
  document.getElementById('puzzle-hint-btn').style.display='block';
  document.getElementById('finish-opening-btn').style.display='none';
  board = Array(8).fill(null).map(()=>Array(8).fill(null));
  p.setup.forEach(([sq, piece])=>{ const [r,c]=sqToRC(sq); board[r][c]=piece; });
  turn='w'; selected=null; history=[]; moveList=[]; gameOver=false; castleRights={wK:false,wQ:false,bK:false,bQ:false}; enPassant=null;
  const comp=document.getElementById('opening-complete'); if(comp) comp.style.display='none';
  const hint=document.getElementById('opening-hint'); if(hint) hint.style.display='none';
  aiEnabled=false;
  renderBoard(); updateTurnUI(); updateModeControls();
  hideAll(); document.getElementById('view-board').style.display='block';
}
function showPuzzleHint(){
  if(!currentPuzzle) return;
  const p=PUZZLES.find(x=>x.id===currentPuzzle);
  const hintEl=document.getElementById('opening-hint');
  if(hintEl){ hintEl.style.display='block'; hintEl.textContent='💡 ' + p.hint[lang] + ' • Move: ' + p.solution[0].slice(0,2).toUpperCase() + ' → ' + p.solution[0].slice(2,4).toUpperCase(); }
}
function startFriendGame(){
  stopClock();
  boardMode='friend'; currentOpening=null; currentPuzzle=null; puzzleMode=false; aiEnabled=false; aiColor='b';
  document.getElementById('board-title').textContent='⚔️ ' + TEXT[lang].friend;
  document.getElementById('finish-opening-btn').style.display='none';
  document.getElementById('puzzle-badge').style.display='none';
  document.getElementById('ai-level-badge').style.display='none';
  document.getElementById('puzzle-hint-btn').style.display='none';
  board=JSON.parse(JSON.stringify(START)); turn='w'; selected=null; history=[]; moveList=[]; gameOver=false; castleRights={wK:true,wQ:true,bK:true,bQ:true}; enPassant=null; whiteTime=600; blackTime=600;
  renderBoard(); updateTurnUI();
  hideAll(); document.getElementById('view-board').style.display='block'; updateModeControls(); startClock(); playSound('start');
}
function playOpeningOnBoard(){
  const comp0=document.getElementById('opening-complete'); if(comp0) comp0.style.display='none';
  const hint0=document.getElementById('opening-hint'); if(hint0) hint0.style.display='none';
  if(!currentOpening) return;
  boardMode='opening'; puzzleMode=false; currentPuzzle=null;
  const o=OPENINGS.find(x=>x.id===currentOpening);
  document.getElementById('board-title').textContent='📖 ' + o.name[lang];
  document.getElementById('board-sub').textContent=o.moves + ' • Try to play these moves!';
  document.getElementById('puzzle-badge').style.display='none';
  document.getElementById('ai-level-badge').style.display='none';
  document.getElementById('puzzle-hint-btn').style.display='none';
  document.getElementById('finish-opening-btn').style.display = learned.includes(currentOpening) ? 'none' : 'block';
  board=JSON.parse(JSON.stringify(START)); turn='w'; selected=null; history=[]; moveList=[]; gameOver=false; castleRights={wK:true,wQ:true,bK:true,bQ:true}; enPassant=null; whiteTime=600; blackTime=600;
  renderBoard(); updateTurnUI();
  hideAll(); document.getElementById('view-board').style.display='block'; setBoardMode('ai'); updateModeControls();
}
function resetBoard(){
  const comp0=document.getElementById('opening-complete'); if(comp0) comp0.style.display='none';
  const hint0=document.getElementById('opening-hint'); if(hint0) hint0.style.display='none';
  if(puzzleMode && currentPuzzle){ openPuzzle(currentPuzzle); return; }
  if(boardMode==='ai-level'){ startAiLevel(currentAiLevel); return; }
  if(boardMode==='friend'){ startFriendGame(); return; }
  board=JSON.parse(JSON.stringify(START)); turn='w'; selected=null; history=[]; moveList=[]; gameOver=false; castleRights={wK:true,wQ:true,bK:true,bQ:true}; enPassant=null; whiteTime=600; blackTime=600; renderBoard(); updateTurnUI();
}
function flipBoard(){ boardFlipped=!boardFlipped; renderBoard(); }
function undoMove(){
  if(!history.length) return;
  gameOver=false; stopClock();
  const last=history.pop(); board=last.board; turn=last.turn; castleRights=last.castleRights || {wK:true,wQ:true,bK:true,bQ:true}; enPassant=last.enPassant || null; moveList.pop(); selected=null;
  const comp=document.getElementById('opening-complete'); if(comp) comp.style.display='none';
  renderBoard(); updateTurnUI();
  if(boardMode==='ai-level' && history.length && turn==='b'){ const l2=history.pop(); board=l2.board; turn=l2.turn; castleRights=l2.castleRights || castleRights; enPassant=l2.enPassant || null; moveList.pop(); renderBoard(); updateTurnUI(); }
  else if(aiEnabled && history.length && turn===aiColor){ undoMove(); }
  if(boardMode==='friend' || boardMode==='ai-level') startClock();
}
function inBoard(r,c){ return r>=0 && r<8 && c>=0 && c<8; }
function getRawMoves(r,c){
  const p=board[r][c]; if(!p) return [];
  const color=p[0], type=p[1]; let moves=[];
  const dir = color==='w' ? -1 : 1;
  const add=(nr,nc)=>{ if(!inBoard(nr,nc)) return false; const t=board[nr][nc]; if(!t){ moves.push([nr,nc]); return true; } if(t[0]!==color){ moves.push([nr,nc]); return false; } return false; };
  if(type==='P'){
    if(inBoard(r+dir,c) && !board[r+dir][c]){ moves.push([r+dir,c]); if((color==='w' && r===6)||(color==='b' && r===1)){ if(!board[r+2*dir][c]) moves.push([r+2*dir,c]); } }
    [[r+dir,c-1],[r+dir,c+1]].forEach(([nr,nc])=>{
      if(inBoard(nr,nc) && board[nr][nc] && board[nr][nc][0]!==color) moves.push([nr,nc]);
      if(enPassant && nr===enPassant[0] && nc===enPassant[1] && !board[nr][nc]) moves.push([nr,nc]);
    });
  }
  else if(type==='N'){ [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr,dc])=>add(r+dr,c+dc)); }
  else if(type==='K'){ for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++) if(dr||dc) add(r+dr,c+dc); }
  else { const dirs = type==='B' ? [[1,1],[1,-1],[-1,1],[-1,-1]] : type==='R' ? [[1,0],[-1,0],[0,1],[0,-1]] : [[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]]; dirs.forEach(([dr,dc])=>{ let nr=r+dr, nc=c+dc; while(inBoard(nr,nc)){ const t=board[nr][nc]; if(!t){ moves.push([nr,nc]); } else { if(t[0]!==color) moves.push([nr,nc]); break; } nr+=dr; nc+=dc; } }); }
  return moves;
}
function isSquareAttacked(tr,tc,attackerColor){
  for(let r=0;r<8;r++) for(let c=0;c<8;c++){
    const p=board[r][c];
    if(!p || p[0]!==attackerColor) continue;
    if(p[1]==='P'){
      const dir = attackerColor==='w' ? -1 : 1;
      if(r+dir===tr && (c-1===tc || c+1===tc)) return true;
      continue;
    }
    const ms=getRawMoves(r,c);
    if(ms.some(([mr,mc])=>mr===tr && mc===tc)) return true;
  }
  return false;
}
function isInCheckOnBoard(bd,color){
  let kr=-1,kc=-1; for(let r=0;r<8;r++) for(let c=0;c<8;c++) if(bd[r][c]===color+'K'){ kr=r; kc=c; }
  if(kr===-1) return false;
  const enemy = color==='w' ? 'b' : 'w';
  const saved=board; board=bd;
  const attacked=isSquareAttacked(kr,kc,enemy);
  board=saved;
  return attacked;
}
function isInCheck(color){ return isInCheckOnBoard(board,color); }
function getMoves(r,c){
  const p=board[r][c]; if(!p) return [];
  const color=p[0], type=p[1];
  let raw=getRawMoves(r,c);
  let legal=[];
  raw.forEach(([tr,tc])=>{
    const copy=JSON.parse(JSON.stringify(board));
    if(p[1]==='P' && enPassant && tr===enPassant[0] && tc===enPassant[1] && !copy[tr][tc]) copy[r][tc]=null;
    copy[tr][tc]=copy[r][c]; copy[r][c]=null;
    if(!isInCheckOnBoard(copy,color)) legal.push([tr,tc]);
  });
  if(type==='K'){
    const row = color==='w' ? 7 : 0;
    const enemy = color==='w' ? 'b' : 'w';
    if(r===row && c===4 && !isInCheck(color)){
      const kSide = color==='w' ? castleRights.wK : castleRights.bK;
      const qSide = color==='w' ? castleRights.wQ : castleRights.bQ;
      if(kSide && !board[row][5] && !board[row][6] && board[row][7]===color+'R' && !isSquareAttacked(row,5,enemy) && !isSquareAttacked(row,6,enemy)) legal.push([row,6]);
      if(qSide && !board[row][3] && !board[row][2] && !board[row][1] && board[row][0]===color+'R' && !isSquareAttacked(row,3,enemy) && !isSquareAttacked(row,2,enemy)) legal.push([row,2]);
    }
  }
  return legal;
}
function hasAnyLegalMove(color){
  for(let r=0;r<8;r++) for(let c=0;c<8;c++){
    const p=board[r][c];
    if(p && p[0]===color && getMoves(r,c).length>0) return true;
  }
  return false;
}
function isCheckmate(color){ return isInCheck(color) && !hasAnyLegalMove(color); }
function isStalemate(color){ return !isInCheck(color) && !hasAnyLegalMove(color); }
function findKing(color){
  for(let r=0;r<8;r++) for(let c=0;c<8;c++) if(board[r][c]===color+'K') return true;
  return false;
}
function showEndBanner(text){
  const comp=document.getElementById('opening-complete'); if(comp){ comp.style.display='block'; comp.textContent=text; }
}
function checkForGameEnd(){
  if(gameOver) return true;
  if(puzzleMode) return false;
  if(isCheckmate(turn)){
    gameOver=true; stopClock(); stats.games++; stats.mates++;
    const winner = turn==='w' ? 'b' : 'w';
    const winnerName = winner==='w' ? 'White' : 'Black';
    if(boardMode==='ai-level'){
      if(winner==='w'){
        stats.wins++; saveStats();
        const pts=currentAiLevel*10;
        const firstWin=!aiWins.includes(currentAiLevel);
        if(firstWin){ aiWins.push(currentAiLevel); localStorage.setItem('mc_ai_wins', JSON.stringify(aiWins)); addPoints(pts); }
        if(currentAiLevel>=aiUnlocked && currentAiLevel<20){ aiUnlocked=currentAiLevel+1; localStorage.setItem('mc_ai_unlocked', String(aiUnlocked)); }
        showEndBanner('🏆 CHECKMATE! YOU BEAT AI LEVEL '+currentAiLevel+'! +'+pts+' Points!');
        playSound('mate');
        setTimeout(()=>{ alert('🏆 CHECKMATE! You beat AI Level '+currentAiLevel+'!'+(firstWin ? ' +'+pts+' Points! Level '+(currentAiLevel+1)+' unlocked!' : '')); updateUI(); }, 600);
      } else {
        stats.losses++; saveStats();
        showEndBanner('💔 CHECKMATE! AI Won Level '+currentAiLevel+'. Try again!');
        playSound('mate');
        setTimeout(()=>{ alert('💔 CHECKMATE! AI Wins Level '+currentAiLevel+'. Try again!'); }, 600);
      }
    } else {
      if(boardMode==='friend'){
        if(winner==='w') stats.wins++; else stats.losses++;
        saveStats();
      }
      showEndBanner('🏆 CHECKMATE! '+winnerName+' Wins!');
      playSound('mate');
      setTimeout(()=>{ alert('🏆 CHECKMATE! '+winnerName+' Wins!'); }, 600);
    }
    return true;
  }
  if(isStalemate(turn)){
    gameOver=true; stopClock(); stats.games++; stats.draws++; saveStats();
    showEndBanner('🤝 STALEMATE! Draw - No legal moves!');
    setTimeout(()=>{ alert('🤝 STALEMATE! Draw!'); }, 600);
    return true;
  }
  return false;
}
function checkAiLevelGameOver(){
  if(boardMode!=='ai-level' || gameOver) return true;
  if(!findKing('b')){
    gameOver=true; stopClock();
    const pts=currentAiLevel*10;
    const firstWin=!aiWins.includes(currentAiLevel);
    if(firstWin){ aiWins.push(currentAiLevel); localStorage.setItem('mc_ai_wins', JSON.stringify(aiWins)); addPoints(pts); }
    if(currentAiLevel>=aiUnlocked && currentAiLevel<20){ aiUnlocked=currentAiLevel+1; localStorage.setItem('mc_ai_unlocked', String(aiUnlocked)); }
    showEndBanner('🏆 YOU BEAT AI LEVEL '+currentAiLevel+'! +'+pts+' Points!');
    setTimeout(()=>{ alert('🏆 YOU WIN! You beat AI Level '+currentAiLevel+'!'+(firstWin ? ' +'+pts+' Points! Level '+(currentAiLevel+1)+' unlocked!' : '')); updateUI(); }, 600);
    return true;
  }
  if(!findKing('w')){
    gameOver=true; stopClock();
    showEndBanner('💔 AI Won Level '+currentAiLevel+'. Try again!');
    setTimeout(()=>{ alert('💔 AI Wins Level '+currentAiLevel+'. Try again! Protect your King!'); }, 600);
    return true;
  }
  return false;
}
// FIXED renderBoard - no pr bug, no half-board glitch
function renderBoard(){
  const el=document.getElementById('board'); if(!el) return; el.innerHTML='';
  const poss = selected ? getMoves(selected[0], selected[1]) : [];
  for(let dispR=0; dispR<8; dispR++){
    for(let dispC=0; dispC<8; dispC++){
      const r = boardFlipped ? 7-dispR : dispR; const c = boardFlipped ? 7-dispC : dispC;
      const div=document.createElement('div'); const isLight=(r+c)%2===0;
      div.className='square '+(isLight?'light':'dark');
      if(selected && selected[0]===r && selected[1]===c) div.classList.add('selected');
      const possEntry = poss.find(([pr,pc])=>pr===r && pc===c);
      const isPoss = !!possEntry;
      if(isPoss){
        const selPiece = selected ? board[selected[0]][selected[1]] : null;
        const isEnPassantCapture = enPassant && possEntry[0]===enPassant[0] && possEntry[1]===enPassant[1] && selPiece && selPiece[1]==='P' && !board[r][c];
        if(board[r][c] || isEnPassantCapture) div.classList.add('capture');
        else div.classList.add('possible');
      }
      const p=board[r][c];
      if(p){ const span=document.createElement('span'); span.textContent=SYM[p]; span.className = p[0]==='w' ? 'piece-w' : 'piece-b'; div.appendChild(span); }
      const files='abcdefgh';
      if(dispC===0){ const rl=document.createElement('span'); rl.className='coord-rank'; rl.textContent=8-r; div.appendChild(rl); }
      if(dispR===7){ const fl=document.createElement('span'); fl.className='coord-file'; fl.textContent=files[c]; div.appendChild(fl); }
      div.onclick=()=>onSquare(r,c); el.appendChild(div);
    }
  }
  const log=document.getElementById('moves-log'); if(log) log.textContent='Moves: ' + (moveList.length ? moveList.join(' ') : '—');
}
function onSquare(r,c){
  if(gameOver) return;
  if(aiEnabled && turn===aiColor) return;
  if(boardMode==='opening' && currentOpening && moveList.length >= OPENING_BOOK[currentOpening].length) return;
  if(puzzleMode && currentPuzzle && moveList.length >= PUZZLES.find(x=>x.id===currentPuzzle).solution.length) return;
  const p=board[r][c];
  if(selected){
    const moves=getMoves(selected[0], selected[1]);
    const ok=moves.some(([mr,mc])=>mr===r && mc===c);
    if(ok){
      if(boardMode==='opening' && currentOpening){
        const book=OPENING_BOOK[currentOpening]; const expected=book[moveList.length]; const files='abcdefgh';
        const playedFull=files[selected[1]]+(8-selected[0]) + files[c]+(8-r);
        if(playedFull!==expected){
          const hintEl=document.getElementById('opening-hint');
          if(hintEl){ hintEl.style.display='block'; const pretty=expected.slice(0,2).toUpperCase()+' → '+expected.slice(2,4).toUpperCase(); hintEl.textContent = lang==='sw' ? '❌ Sio hatua sahihi! Jaribu: '+pretty : lang==='fr' ? '❌ Pas le bon coup ! Essaie : '+pretty : '❌ Not the opening move! Try: '+pretty; }
          selected=null; renderBoard(); return;
        } else { const hintEl=document.getElementById('opening-hint'); if(hintEl) hintEl.style.display='none'; }
      }
      const selPiece=board[selected[0]][selected[1]];
      if(selPiece && selPiece[1]==='P' && (r===0 || r===7) && !puzzleMode){
        pendingPromo={fr:selected[0], fc:selected[1], tr:r, tc:c};
        const modal=document.getElementById('promo-modal'); if(modal) modal.style.display='flex';
        return;
      }
      doMove(selected[0], selected[1], r, c); return;
    }
    if(p && p[0]===turn){ selected=[r,c]; playSound('select'); renderBoard(); return; }
    selected=null; renderBoard(); return;
  }
  if(p && p[0]===turn){ selected=[r,c]; playSound('select'); renderBoard(); }
}
function choosePromotion(type){
  const modal=document.getElementById('promo-modal'); if(modal) modal.style.display='none';
  if(!pendingPromo) return;
  const {fr,fc,tr,tc}=pendingPromo; pendingPromo=null;
  doMove(fr,fc,tr,tc,type);
}
function doMove(fr,fc,tr,tc,promoChoice){
  if(gameOver) return;
  history.push({ board: JSON.parse(JSON.stringify(board)), turn, castleRights: JSON.parse(JSON.stringify(castleRights)), enPassant: enPassant ? [...enPassant] : null });
  let piece=board[fr][fc];
  const capturedBefore=board[tr][tc];
  const isEnPassantCapture = piece[1]==='P' && enPassant && tr===enPassant[0] && tc===enPassant[1] && !board[tr][tc];
  const isCapture = !!capturedBefore || isEnPassantCapture;
  if(capturedBefore==='wR' && tr===7 && tc===0) castleRights.wQ=false;
  if(capturedBefore==='wR' && tr===7 && tc===7) castleRights.wK=false;
  if(capturedBefore==='bR' && tr===0 && tc===0) castleRights.bQ=false;
  if(capturedBefore==='bR' && tr===0 && tc===7) castleRights.bK=false;
  if(piece==='wK'){ castleRights.wK=false; castleRights.wQ=false; }
  if(piece==='bK'){ castleRights.bK=false; castleRights.bQ=false; }
  if(piece==='wR' && fr===7 && fc===0) castleRights.wQ=false;
  if(piece==='wR' && fr===7 && fc===7) castleRights.wK=false;
  if(piece==='bR' && fr===0 && fc===0) castleRights.bQ=false;
  if(piece==='bR' && fr===0 && fc===7) castleRights.bK=false;
  let newEnPassant=null;
  if(piece[1]==='P' && Math.abs(tr-fr)===2){ newEnPassant=[(fr+tr)/2, fc]; }
  let isPromo=false;
  if(piece[1]==='P' && (tr===0 || tr===7)){
    isPromo=true;
    const choice = promoChoice || 'Q';
    piece=piece[0]+choice;
  }
  const isCastle = piece[1]==='K' && Math.abs(tc-fc)===2;
  board[tr][tc]=piece; board[fr][fc]=null;
  if(isEnPassantCapture){ board[fr][tc]=null; }
  if(isCastle){
    if(tc===6){ board[tr][5]=board[tr][7]; board[tr][7]=null; }
    if(tc===2){ board[tr][3]=board[tr][0]; board[tr][0]=null; }
  }
  enPassant=newEnPassant;
  const files='abcdefgh'; moveList.push(files[fc]+(8-fr)+'→'+files[tc]+(8-tr)+(isPromo?'='+ (promoChoice||'Q') : ''));
  turn = turn==='w' ? 'b' : 'w'; selected=null; renderBoard(); updateTurnUI();
  if(isCastle) playSound('castle');
  else if(isCapture) playSound('capture');
  else if(isPromo) playSound('promote');
  else playSound('move');
  if(isInCheck(turn) && !isCheckmate(turn)) playSound('check');
  if(checkForGameEnd()) return;
  if(boardMode==='ai-level'){ if(checkAiLevelGameOver()) return; }
  if(boardMode==='opening' && currentOpening){
    const book=OPENING_BOOK[currentOpening];
    if(moveList.length >= book.length){
      const comp=document.getElementById('opening-complete'); if(comp) comp.style.display='block';
      const hintEl=document.getElementById('opening-hint'); if(hintEl) hintEl.style.display='none';
      setTimeout(()=>{ if(!learned.includes(currentOpening)){ learned.push(currentOpening); localStorage.setItem('mc_learned', JSON.stringify(learned)); addPoints(20); alert('✅ Opening Complete! +20 Points!'); } else alert('✅ Opening Complete!'); updateUI(); }, 600);
      return;
    }
  }
  if(puzzleMode && currentPuzzle){
    const puz=PUZZLES.find(x=>x.id===currentPuzzle);
    const files2='abcdefgh';
    const lastPlayed = files2[fc]+(8-fr) + files2[tc]+(8-tr);
    const expectedMove = puz.solution[moveList.length-1];
    if(lastPlayed !== expectedMove){
      const hintEl=document.getElementById('opening-hint');
      if(hintEl){ hintEl.style.display='block'; hintEl.textContent = lang==='sw' ? '❌ FAIL! Sio mate. Jaribu tena.' : lang==='fr' ? '❌ ÉCHEC! Pas le mat. Réessaie.' : '❌ FAIL! Not mate. Try again.'; }
      setTimeout(()=>{ undoMove(); const h2=document.getElementById('opening-hint'); if(h2) h2.style.display='none'; }, 1200);
      return;
    }
    if(moveList.length < puz.solution.length && turn==='b'){
      setTimeout(()=>{
        const blackMove = puz.solution[moveList.length];
        const [bfr,bfc]=sqToRC(blackMove.slice(0,2));
        const [btr,btc]=sqToRC(blackMove.slice(2,4));
        doMove(bfr,bfc,btr,btc);
      }, 800);
      return;
    }
    if(moveList.length >= puz.solution.length){
      const comp=document.getElementById('opening-complete'); if(comp){ comp.style.display='block'; comp.textContent='🏆 CHECKMATE! Puzzle Solved!'; }
      setTimeout(()=>{
        if(!solvedPuzzles.includes(currentPuzzle)){ solvedPuzzles.push(currentPuzzle); localStorage.setItem('mc_puzzles', JSON.stringify(solvedPuzzles)); addPoints(10); alert('🏆 CHECKMATE! +10 Points!'); }
        else alert('🏆 CHECKMATE! Already solved before.');
        updateUI();
      }, 600);
      return;
    }
  }
  maybeAiMove();
}
function updateTurnUI(){
  const t=TEXT[lang];
  const tt=document.getElementById('turn-text'); if(tt) tt.textContent = turn==='w' ? t.whiteMove : t.blackMove;
  const dot=document.getElementById('turn-dot'); if(dot) dot.className='dot '+(turn==='w'?'white-dot':'black-dot');
  const chk=document.getElementById('check-text'); if(chk) chk.textContent = isInCheck(turn) ? ' • ' + t.check : '';
  const sub=document.getElementById('board-sub');
  if(sub && boardMode==='friend') sub.textContent = (turn==='w' ? t.whiteMove : t.blackMove) + ' • Tap a piece, then tap where to go';
}
function setBoardMode(mode){
  try{
    if(mode==='ai'){ aiEnabled=true; const o=currentOpening ? OPENINGS.find(x=>x.id===currentOpening) : null; if(boardMode==='opening' && o && o.color.includes('Black')) aiColor='w'; else aiColor='b'; }
    else { aiEnabled=false; aiColor='b'; }
    const badge=document.getElementById('ai-badge'); if(badge) badge.style.display = (aiEnabled && boardMode!=='puzzle' && boardMode!=='ai-level') ? 'block' : 'none';
    const bAi=document.getElementById('btn-vs-ai'); if(bAi){ bAi.style.background = aiEnabled ? '#FFD700' : '#161616'; bAi.style.color = aiEnabled ? '#000' : '#FFD700'; }
    const bFr=document.getElementById('btn-vs-friend'); if(bFr){ bFr.style.background = !aiEnabled ? '#FFD700' : '#161616'; bFr.style.color = !aiEnabled ? '#000' : 'white'; }
    maybeAiMove();
  }catch(e){ console.log(e); }
}
function isCastlingMove(fr,fc,tr,tc){
  const p=board[fr][fc];
  return p && p[1]==='K' && Math.abs(tc-fc)===2;
}
function findAttackersOfKing(color){
  let kr=-1,kc=-1; for(let r=0;r<8;r++) for(let c=0;c<8;c++) if(board[r][c]===color+'K'){ kr=r; kc=c; }
  if(kr===-1) return [];
  const enemy = color==='w' ? 'b' : 'w';
  let attackers=[];
  for(let r=0;r<8;r++) for(let c=0;c<8;c++){
    const p=board[r][c];
    if(p && p[0]===enemy){
      if(p[1]==='P'){
        const dir = enemy==='w' ? -1 : 1;
        if(r+dir===kr && (c-1===kc || c+1===kc)) attackers.push([r,c]);
      } else {
        if(getRawMoves(r,c).some(([mr,mc])=>mr===kr && mc===kc)) attackers.push([r,c]);
      }
    }
  }
  return attackers;
}
function aiLevelScore(fr,fc,tr,tc, lvl){
  let score=Math.random()*2;
  const piece=board[fr][fc];
  const target=board[tr][tc];
  const myColor = piece ? piece[0] : 'b';
  const inCheckBefore = isInCheck(myColor);
  if(isCastlingMove(fr,fc,tr,tc)) score += 12 + lvl*0.6;
  if(inCheckBefore){
    if(piece && piece[1]==='K') score += 30;
    const attackers=findAttackersOfKing(myColor);
    if(attackers.some(([ar,ac])=>ar===tr && ac===tc)) score += 40;
    if(piece && piece[1]==='K'){
      const copy=JSON.parse(JSON.stringify(board));
      copy[tr][tc]=copy[fr][fc]; copy[fr][fc]=null;
      const saved=board; board=copy;
      const enemy = myColor==='w' ? 'b' : 'w';
      const stillAttacked = isSquareAttacked(tr,tc,enemy);
      board=saved;
      if(!stillAttacked) score += 15;
    }
  }
  if(piece && piece[1]==='P' && enPassant && tr===enPassant[0] && tc===enPassant[1]) score += 12;
  if(piece && piece[1]==='P' && (tr===0 || tr===7)) score += 50;
  if(target){ score += VAL[target[1]]*10; }
  const center = (tr>=2 && tr<=5 && tc>=2 && tc<=5) ? 1 : 0;
  score += center * (lvl>=5 ? 1.5 : 0.5);
  if(piece && piece[1]==='P' && lvl>=3){ score += 0.5; }
  if(piece && (piece[1]==='N' || piece[1]==='B') && lvl>=4){
    const startRow = piece[0]==='b' ? 0 : 7;
    if(fr===startRow) score += 2;
  }
  if(piece && piece[1]==='K'){
    const copy=JSON.parse(JSON.stringify(board));
    copy[tr][tc]=copy[fr][fc]; copy[fr][fc]=null;
    const saved=board; board=copy;
    const enemy = myColor==='w' ? 'b' : 'w';
    if(isSquareAttacked(tr,tc,enemy)) score -= 50;
    board=saved;
  }
  const old=board[tr][tc]; board[tr][tc]=piece; board[fr][fc]=null;
  const opp = myColor==='w' ? 'b' : 'w';
  const givesCheck = isInCheckOnBoard(board,opp);
  board[fr][fc]=piece; board[tr][tc]=old;
  if(givesCheck) score += lvl>=8 ? 8 : 3;
  const copy2=JSON.parse(JSON.stringify(board));
  copy2[tr][tc]=copy2[fr][fc]; copy2[fr][fc]=null;
  const saved2=board; board=copy2;
  if(isCheckmate(opp)) score += 100;
  board=saved2;
  return score;
}
function maybeAiMove(){
  if(!aiEnabled) return; if(turn!==aiColor) return; if(gameOver) return;
  setTimeout(()=>{
    if(!aiEnabled || turn!==aiColor || gameOver) return;
    let bookMove=null;
    if(boardMode==='opening' && currentOpening && OPENING_BOOK[currentOpening]){ const book=OPENING_BOOK[currentOpening]; if(moveList.length < book.length) bookMove=book[moveList.length]; }
    if(bookMove){
      const [fr,fc]=sqToRC(bookMove.slice(0,2)); const [tr,tc]=sqToRC(bookMove.slice(2,4));
      if(board[fr] && board[fr][fc] && board[fr][fc][0]===turn){ doMove(fr,fc,tr,tc); return; }
    }
    let allMoves=[]; for(let r=0;r<8;r++) for(let c=0;c<8;c++){ const p=board[r][c]; if(p && p[0]===turn){ getMoves(r,c).forEach(([tr,tc])=>{ allMoves.push({fr:r,fc:c,tr,tc}); }); } }
    if(!allMoves.length) return;
    let pick;
    const aiInCheck = isInCheck(aiColor);
    if(boardMode==='ai-level'){
      const lvl=currentAiLevel;
      const mistakeChance = aiInCheck ? 0 : Math.max(0, (20-lvl)/20 * 0.6);
      if(Math.random() < mistakeChance){
        pick = allMoves[Math.floor(Math.random()*allMoves.length)];
      } else {
        let best=null, bestScore=-999;
        allMoves.forEach(m=>{
          const s=aiLevelScore(m.fr,m.fc,m.tr,m.tc,lvl) + (aiInCheck ? 0 : Math.random()*(20-lvl)*0.2);
          if(s>bestScore){ bestScore=s; best=m; }
        });
        pick=best || allMoves[0];
      }
    } else {
      let best=null, bestScore=-999;
      allMoves.forEach(m=>{
        let s = aiLevelScore(m.fr,m.fc,m.tr,m.tc,10);
        if(s>bestScore){ bestScore=s; best=m; }
      });
      pick = (!aiInCheck && Math.random()<0.3) ? allMoves[Math.floor(Math.random()*allMoves.length)] : (best || allMoves[0]);
    }
    const aiPiece = board[pick.fr][pick.fc];
    if(aiPiece && aiPiece[1]==='P' && (pick.tr===0 || pick.tr===7)) doMove(pick.fr,pick.fc,pick.tr,pick.tc,'Q');
    else doMove(pick.fr,pick.fc,pick.tr,pick.tc);
  }, 700);
}
checkDaily();
updateUI();
if(musicOn) setMusic(true);