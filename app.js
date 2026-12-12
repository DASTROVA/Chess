import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getDatabase, ref, set, get, update, push, onValue, runTransaction, serverTimestamp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";
import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm";

const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getDatabase(app);
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const i18n = {
 uz:{workspace:"ISH MAYDONI",play:"O‘ynash",puzzles:"Masalalar",learn:"O‘rganish",analysis:"Tahlil",community:"JAMIYAT",leaderboard:"Reyting",profile:"Profil",signIn:"Kirish",createAccount:"Hisob yaratish",yourArena:"SIZNING MAYDONINGIZ",playChess:"Shaxmat o‘ynang",playSubtitle:"Keyingi yurishingizni qiling. Har bir o‘yin sizni kuchaytiradi.",readyToPlay:"O‘ynashga tayyor",flip:"Aylantirish",undo:"Ortga",newGame:"Yangi o‘yin",resign:"Taslim",computer:"Kompyuter",online:"Online",playComputer:"Kompyuterga qarshi",stockfishDesc:"Ichki shaxmat dvigateli",difficulty:"Qiyinlik",playAs:"Qaysi rangda",startGame:"O‘yinni boshlash",engineStatus:"Dvigatel holati",engineHelp:"Ichki kompyuter dvigateli ishlaydi. Qo‘shimcha sozlash shart emas.",playFriend:"Do‘st bilan o‘ynash",liveFirebase:"Firebase orqali jonli multiplayer",createRoom:"Yopiq xona yaratish",shareCode:"Xona kodini do‘stingizga yuboring",orJoin:"YOKI O‘YINGA QO‘SHILING",roomCode:"Xona kodi",joinGame:"O‘yinga qo‘shilish",onlineHelp:"Ikkala o‘yinchi ham tizimga kirgan bo‘lishi kerak.",gameMoves:"Yurishlar",movesAppear:"Yurishlar shu yerda ko‘rinadi",levelUp:"O‘yiningizni rivojlantiring",practiceDaily:"Har kuni mashq qiling.",exploreLessons:"Darslarni ko‘rish ↗",puzzleTitle:"Kunlik masalalar",puzzleSubtitle:"Eng kuchli yurishni toping va hisoblashni rivojlantiring.",findBest:"Eng yaxshi yurishni toping",resetPuzzle:"Qayta boshlash",trainingStats:"Mashq statistikasi",puzzlesSolved:"Bugun yechilgan masalalar",dailyTip:"Kunlik maslahat",puzzleTip:"Yurishdan oldin shoh, olish va tahdidlarni tekshiring.",learnChess:"Shaxmatni o‘rganing",learnSubtitle:"Kuchli asoslarni bir darsdan qurib boring.",basics:"Shaxmat asoslari",basicsDesc:"Donalar yurishi, shoh, mot va asosiy qoidalar.",tactics:"Taktika va kombinatsiyalar",tacticsDesc:"Fork, bog‘lash, shpilka va ochilgan hujum.",openings:"Debyut tamoyillari",openingsDesc:"Markazni egallang, donalarni rivojlantiring.",startLearning:"O‘rganishni boshlash →",analysisTitle:"Partiya tahlili",analysisSubtitle:"Stockfish yordamida pozitsiyani tahlil qiling.",engineAnalysis:"Dvigatel tahlili",topPlayers:"Eng kuchli o‘yinchilar",leaderSubtitle:"Ro‘yxatdan o‘tgan o‘yinchilar reytingi.",globalRanking:"Umumiy reyting",yourProfile:"Profilingiz",profileSubtitle:"Shaxmatdagi natijalaringiz va rivojlanishingiz.",recentGames:"So‘nggi o‘yinlar"},
 en:{workspace:"WORKSPACE",play:"Play",puzzles:"Puzzles",learn:"Learn",analysis:"Analysis",community:"COMMUNITY",leaderboard:"Leaderboard",profile:"Profile",signIn:"Sign in",createAccount:"Create account",yourArena:"YOUR ARENA",playChess:"Play chess",playSubtitle:"Make your next move. Every game makes you stronger.",readyToPlay:"Ready to play",flip:"Flip",undo:"Undo",newGame:"New game",resign:"Resign",computer:"Computer",online:"Online",playComputer:"Play vs computer",stockfishDesc:"Built-in chess engine",difficulty:"Difficulty",playAs:"Play as",startGame:"Start game",engineStatus:"Engine status",engineHelp:"The built-in chess engine works without extra setup.",playFriend:"Play a friend",liveFirebase:"Live multiplayer via Firebase",createRoom:"Create private game",shareCode:"Share this room code",orJoin:"OR JOIN A GAME",roomCode:"Room code",joinGame:"Join game",onlineHelp:"Both players must sign in. Share the room code with your friend.",gameMoves:"Game moves",movesAppear:"Moves will appear here",levelUp:"Level up your game",practiceDaily:"Practice daily. Improve steadily.",exploreLessons:"Explore lessons ↗",puzzleTitle:"Daily puzzles",puzzleSubtitle:"Find the strongest move and sharpen your calculation.",findBest:"Find the best move",resetPuzzle:"Reset puzzle",trainingStats:"Training stats",puzzlesSolved:"Puzzles solved today",dailyTip:"Daily tip",puzzleTip:"Before moving, check all checks, captures and threats.",learnChess:"Learn chess",learnSubtitle:"Build strong fundamentals, one lesson at a time.",basics:"Chess fundamentals",basicsDesc:"Piece movement, check, checkmate and basic rules.",tactics:"Tactics & combinations",tacticsDesc:"Forks, pins, skewers and discovered attacks.",openings:"Opening principles",openingsDesc:"Control the center, develop pieces and protect your king.",startLearning:"Start learning →",analysisTitle:"Game analysis",analysisSubtitle:"Review a position with the Stockfish chess engine.",engineAnalysis:"Engine analysis",topPlayers:"Top players",leaderSubtitle:"A community leaderboard based on registered player ratings.",globalRanking:"Global ranking",yourProfile:"Your profile",profileSubtitle:"Your chess identity and progress.",recentGames:"Recent games"},
 ru:{workspace:"РАБОЧАЯ ЗОНА",play:"Играть",puzzles:"Задачи",learn:"Обучение",analysis:"Анализ",community:"СООБЩЕСТВО",leaderboard:"Рейтинг",profile:"Профиль",signIn:"Войти",createAccount:"Создать аккаунт",yourArena:"ВАША АРЕНА",playChess:"Играть в шахматы",playSubtitle:"Сделайте следующий ход. Каждая партия делает вас сильнее.",readyToPlay:"Готовы играть",flip:"Перевернуть",undo:"Назад",newGame:"Новая игра",resign:"Сдаться",computer:"Компьютер",online:"Онлайн",playComputer:"Играть с компьютером",stockfishDesc:"Встроенный шахматный движок",difficulty:"Сложность",playAs:"Ваш цвет",startGame:"Начать игру",engineStatus:"Статус движка",engineHelp:"Встроенный шахматный движок работает без дополнительной настройки.",playFriend:"Играть с другом",liveFirebase:"Онлайн через Firebase",createRoom:"Создать закрытую комнату",shareCode:"Отправьте код другу",orJoin:"ИЛИ ПРИСОЕДИНИТЬСЯ",roomCode:"Код комнаты",joinGame:"Войти в игру",onlineHelp:"Оба игрока должны войти в аккаунт.",gameMoves:"Ходы",movesAppear:"Здесь появятся ходы",levelUp:"Развивайте свою игру",practiceDaily:"Тренируйтесь каждый день.",exploreLessons:"Уроки ↗",puzzleTitle:"Задачи дня",puzzleSubtitle:"Найдите лучший ход и развивайте расчёт.",findBest:"Найдите лучший ход",resetPuzzle:"Сбросить задачу",trainingStats:"Статистика",puzzlesSolved:"Решено сегодня",dailyTip:"Совет дня",puzzleTip:"Перед ходом проверьте шахи, взятия и угрозы.",learnChess:"Учитесь шахматам",learnSubtitle:"Развивайте основы шаг за шагом.",basics:"Основы шахмат",basicsDesc:"Ходы фигур, шах, мат и основные правила.",tactics:"Тактика и комбинации",tacticsDesc:"Вилки, связки, сквозные удары.",openings:"Принципы дебюта",openingsDesc:"Захватите центр и развивайте фигуры.",startLearning:"Начать урок →",analysisTitle:"Анализ партии",analysisSubtitle:"Анализируйте позицию с движком Stockfish.",engineAnalysis:"Анализ движка",topPlayers:"Лучшие игроки",leaderSubtitle:"Рейтинг зарегистрированных игроков.",globalRanking:"Общий рейтинг",yourProfile:"Ваш профиль",profileSubtitle:"Ваш шахматный профиль и прогресс.",recentGames:"Последние партии"}
};
let lang="uz", game=new Chess(), boardOrientation="w", selected=null, legalTargets=[], lastMove=null, mode="computer", engine=null, engineReady=false, engineBusy=false, engineColor="b", roomId=null, roomUnsub=null, roomData=null, authMode="signin", analysisGame=new Chess(), analysisMoves=[], analysisIndex=0, puzzleCount=0, currentPuzzle=0, aiThinking=false, lastSyncedAt=0, resigned=false, resignationMessage="";
const pieces={w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}};
const toast=msg=>{const el=$("#toast");el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2500)};
function translate(){ $("[data-i18n]") && $$("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(i18n[lang][k])el.textContent=i18n[lang][k]}); }
function page(name){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));$$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===name));const nav=$(`.nav-item[data-page="${name}"] b`);$("#pageTitle").textContent=nav?.textContent||({play:"Play",puzzles:"Puzzles",learn:"Learn",analysis:"Analysis",leaderboard:"Leaderboard",profile:"Profile"}[name]||name);$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});if(location.hash!=="#"+name)history.replaceState(null,"","#"+name);}
$$(".nav-item").forEach(b=>b.addEventListener("click",()=>page(b.dataset.page)));
$$("[data-page]").filter(b=>!b.classList.contains("nav-item")).forEach(b=>b.addEventListener("click",()=>page(b.dataset.page)));
$$(".launch-card").forEach(b=>b.addEventListener("click",()=>{const target=b.dataset.page;page(target);if(b.dataset.openTab){const tab=$(`.panel-tab[data-tab="${b.dataset.openTab}"]`);tab?.click();$("#tab-"+b.dataset.openTab)?.scrollIntoView({behavior:"smooth",block:"center"});}}));
$("#menuBtn").onclick=()=>$("#sidebar").classList.toggle("open");
$("#languageSelect").onchange=e=>{lang=e.target.value;translate();};
function renderBoard(target, position=game, orientation=boardOrientation, interactive=true){
  const el=$(target); if(!el)return;el.innerHTML="";
  const files=orientation==="w"?"abcdefgh":"hgfedcba",ranks=orientation==="w"?"87654321":"12345678";
  for(const rank of ranks){for(const file of files){const sq=file+rank,p=position.get(sq),btn=document.createElement("button");btn.className="square "+(((file.charCodeAt(0)-97+Number(rank))%2===0)?"light":"dark");btn.dataset.square=sq;btn.type="button";
    if(lastMove&&(lastMove.from===sq||lastMove.to===sq))btn.classList.add("last");
    if(selected===sq&&interactive)btn.classList.add("selected");
    if(legalTargets.includes(sq)&&interactive)btn.classList.add(p?"capture":"legal");
    btn.innerHTML=(p?`<span class="piece piece-${p.color}" aria-label="${p.color==="w"?"White":"Black"} ${p.type}">${pieces[p.color][p.type]}</span>`:"")+((file==="a")?`<span class="coord">${rank}</span>`:"")+((rank==="1")?`<span class="coord" style="left:auto;right:4px;top:auto;bottom:2px">${file}</span>`:"");
    if(!interactive)btn.disabled=true;btn.onclick=()=>interactive&&onSquare(sq);el.appendChild(btn);
  }}
}
function renderMoves(){const el=$("#moveList");const hist=game.history();if(!hist.length){el.innerHTML=`<div class="empty-moves">${i18n[lang].movesAppear}</div>`;return}let html="";for(let i=0;i<hist.length;i+=2)html+=`<div class="move-row"><span>${i/2+1}.</span><span>${hist[i]||""}</span><span>${hist[i+1]||""}</span></div>`;el.innerHTML=html;el.scrollTop=el.scrollHeight;}
function renderGame(){renderBoard("#board",game,boardOrientation,!resigned);renderMoves();const msg=resigned?resignationMessage:game.isCheckmate()?"Checkmate — "+(game.turn()==="w"?"Black":"White")+" wins.":game.isDraw()?"Game drawn.":(game.turn()==="w"?"White":"Black")+" to move"+(game.isCheck()?" · Check":"");$("#gameMessage").textContent=msg;$("#undoMove").disabled=game.history().length===0;$("#copyPgn").disabled=game.history().length===0;}
function onlineColor(){
  const uid=auth.currentUser?.uid, meta=roomData?.meta;
  if(!uid||!meta)return null;
  if(meta.hostUid===uid)return "w";
  if(meta.guestUid===uid)return "b";
  return null;
}
function onSquare(sq){
  if(game.isGameOver()||aiThinking||resigned)return;
  if(roomId){const myColor=onlineColor();if(!myColor){toast("Bu xona sizga tegishli emas.");return;}if(!roomData?.meta?.guestUid){toast("Raqibingiz xonaga qo‘shilishini kuting.");return;}if(game.turn()!==myColor){toast("Hozir raqibingizning navbati.");return;}}
  if(mode==="computer"&&game.turn()===engineColor)return;
  const p=game.get(sq);
  if(selected&&legalTargets.includes(sq)){
    const move=game.move({from:selected,to:sq,promotion:"q"});selected=null;legalTargets=[];
    if(move){lastMove=move;afterMove();return;}
  }
  if(p&&p.color===game.turn()){selected=sq;legalTargets=game.moves({square:sq,verbose:true}).map(m=>m.to);}else{selected=null;legalTargets=[];}
  renderGame();
}
function afterMove(){
  renderGame();
  if(roomId)syncRoom();
  if(mode==="computer"&&game.turn()===engineColor&&!game.isGameOver())computerMove();
  if(game.isGameOver())saveCompletedGame();
}
function newLocalGame(){
  if(roomUnsub){roomUnsub();roomUnsub=null;}
  game=new Chess();selected=null;legalTargets=[];lastMove=null;roomId=null;roomData=null;aiThinking=false;lastSyncedAt=0;resigned=false;resignationMessage="";
  $("#opponentName").textContent=mode==="computer"?"CHESS Engine":"Online opponent";
  $("#opponentMeta").textContent=mode==="computer"?"Built-in chess AI":"Online opponent";
  $("#roomCreated").classList.add("hidden");
  renderGame();
}
$("#flipBoard").onclick=()=>{boardOrientation=boardOrientation==="w"?"b":"w";renderGame()};
$("#undoMove").onclick=()=>{if(roomId){toast("Online games cannot be undone.");return}game.undo();if(mode==="computer"&&game.history().length)game.undo();lastMove=null;renderGame()};
$("#newGame").onclick=()=>{newLocalGame();toast("New game ready.")};
$("#resignGame").onclick=async()=>{
  if(game.isGameOver()||resigned)return;
  if(!confirm("Taslim bo‘lishni tasdiqlaysizmi?"))return;
  resigned=true;
  if(roomId&&auth.currentUser){
    const color=onlineColor();resignationMessage=color==="w"?"Oq tomon taslim bo‘ldi. Qora tomon g‘alaba qildi.":"Qora tomon taslim bo‘ldi. Oq tomon g‘alaba qildi.";
    try{await set(ref(db,"rooms/"+roomId+"/resignations/"+auth.currentUser.uid),{name:auth.currentUser.displayName||"Player",color,at:Date.now()});}catch(e){toast("Taslim bo‘lish yuborilmadi: "+e.message);}
  }else resignationMessage="Siz taslim bo‘ldingiz. O‘yin yakunlandi.";
  renderGame();toast("O‘yin yakunlandi.");
};
$$(".panel-tab").forEach(b=>b.onclick=()=>{$$(".panel-tab").forEach(x=>x.classList.toggle("active",x===b));$$(".tab-content").forEach(x=>x.classList.toggle("active",x.id==="tab-"+b.dataset.tab));});
$$("[data-color]").forEach(b=>b.onclick=()=>{$$("[data-color]").forEach(x=>x.classList.toggle("selected",x===b));});
const pieceValue={p:100,n:320,b:335,r:500,q:900,k:0};
function evaluatePosition(position,perspective){
  if(position.isCheckmate())return position.turn()===perspective?-100000:100000;
  if(position.isDraw())return 0;
  let score=0;const board=position.board();
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){
    const piece=board[r][f];if(!piece)continue;
    const sign=piece.color===perspective?1:-1;let value=pieceValue[piece.type]||0;
    const center=3.5-(Math.abs(3.5-f)+Math.abs(3.5-r))/2;
    if(piece.type==="n"||piece.type==="b")value+=center*7;
    if(piece.type==="p")value+=(piece.color==="w"?(6-r):(r-1))*5;
    score+=sign*value;
  }
  return score;
}
function minimax(position,depth,alpha,beta,perspective){
  if(depth===0||position.isGameOver())return evaluatePosition(position,perspective);
  const maximizing=position.turn()===perspective;
  const moves=position.moves({verbose:true}).sort((a,b)=>((b.captured?pieceValue[b.captured]:0)-(a.captured?pieceValue[a.captured]:0)));
  if(maximizing){let best=-Infinity;for(const m of moves){position.move({from:m.from,to:m.to,promotion:m.promotion||"q"});best=Math.max(best,minimax(position,depth-1,alpha,beta,perspective));position.undo();alpha=Math.max(alpha,best);if(beta<=alpha)break;}return best;}
  let best=Infinity;for(const m of moves){position.move({from:m.from,to:m.to,promotion:m.promotion||"q"});best=Math.min(best,minimax(position,depth-1,alpha,beta,perspective));position.undo();beta=Math.min(beta,best);if(beta<=alpha)break;}return best;
}
async function computerMove(){
  if(aiThinking||game.isGameOver()||game.turn()!==engineColor)return;
  aiThinking=true;$("#engineStatus").textContent="Thinking…";$("#gameMessage").textContent="CHESS Engine yurishni hisoblamoqda…";
  await new Promise(resolve=>setTimeout(resolve,140));
  try{
    const legal=game.moves({verbose:true});if(!legal.length)return;
    const level=Number($("#engineLevel").value)||9;
    if(level<=5){const captures=legal.filter(m=>m.captured);const pool=captures.length?captures:legal;const move=pool[Math.floor(Math.random()*pool.length)];const made=game.move({from:move.from,to:move.to,promotion:move.promotion||"q"});if(made)lastMove=made;}
    else{
      const depth=level>=17?3:2,perspective=engineColor;let scored=[];
      for(const move of legal){game.move({from:move.from,to:move.to,promotion:move.promotion||"q"});const score=minimax(game,depth-1,-Infinity,Infinity,perspective);game.undo();scored.push({move,score:score+(Math.random()-.5)*(level>=13?4:22)});}
      scored.sort((a,b)=>b.score-a.score);const choice=level>=17?scored[0]:level>=13?scored[Math.min(1,scored.length-1)]:scored[Math.min(Math.floor(Math.random()*Math.min(3,scored.length)),scored.length-1)];
      const made=game.move({from:choice.move.from,to:choice.move.to,promotion:choice.move.promotion||"q"});if(made)lastMove=made;
    }
  }catch(error){console.error(error);toast("Kompyuter yurishida xatolik yuz berdi.");}
  finally{aiThinking=false;$("#engineStatus").textContent="Ready";}
  renderGame();if(game.isGameOver())saveCompletedGame();
}
$("#startComputer").onclick=()=>{
  mode="computer";newLocalGame();let c=$(".segmented button.selected")?.dataset.color||"w";if(c==="random")c=Math.random()<.5?"w":"b";
  engineColor=c==="w"?"b":"w";boardOrientation=c;$("#selfMeta").textContent=(c==="w"?"White":"Black")+" · You";
  $("#opponentName").textContent="CHESS Engine";$("#opponentMeta").textContent="Built-in chess AI";$("#engineStatus").textContent="Ready";
  if(c==="b")computerMove();toast("Kompyuterga qarshi o‘yin boshlandi!");
};
function loadEngine(){return new Promise((resolve,reject)=>{if(engineReady){resolve();return;}$("#analysisStatus").textContent="Stockfish yuklanmoqda…";try{engine=new Worker("https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-lite-single.js");engine.onmessage=e=>{if(String(e.data)==="uciok"){engineReady=true;resolve();}};engine.onerror=()=>reject(new Error("Stockfish yuklanmadi. Internet ulanishini tekshiring."));engine.postMessage("uci");}catch(error){reject(error);}});}
$("#copyPgn").onclick=async()=>{try{await navigator.clipboard.writeText(game.pgn());toast("PGN copied")}catch{toast("Clipboard unavailable")}};
const makeCode=()=>Math.random().toString(36).slice(2,10).toUpperCase().padEnd(8,"X");
async function createRoom(){if(!auth.currentUser){openAuth("signin");toast("Sign in to create an online game.");return}mode="online";boardOrientation="w";newLocalGame();const id=makeCode(),uid=auth.currentUser.uid;const meta={hostUid:uid,guestUid:"",hostName:auth.currentUser.displayName||"Player",guestName:"",createdAt:Date.now(),status:"waiting"};const initialState={fen:game.fen(),pgn:"",turnUid:uid,updatedAt:Date.now()};try{await set(ref(db,"rooms/"+id+"/meta"),meta);await set(ref(db,"rooms/"+id+"/state"),initialState);roomId=id;$("#roomCreated").classList.remove("hidden");$("#roomCodeText").textContent=id;$("#roomStatus").textContent="Waiting for your friend…";$("#selfMeta").textContent="White · You";listenRoom(id);toast("Private room created.");}catch(e){toast("Could not create room: "+e.message)}}
$("#createRoom").onclick=createRoom;
$("#copyRoom").onclick=()=>navigator.clipboard?.writeText($("#roomCodeText").textContent).then(()=>toast("Room code copied"));
async function joinRoom(){if(!auth.currentUser){openAuth("signin");toast("Sign in to join an online game.");return}const id=$("#roomCodeInput").value.trim().toUpperCase();if(id.length!==8){toast("8 belgili xona kodini kiriting.");return}try{const roomRef=ref(db,"rooms/"+id+"/meta");const tx=await runTransaction(roomRef,current=>{if(!current||current.status!=="waiting"||current.hostUid===auth.currentUser.uid||current.guestUid)return;current.guestUid=auth.currentUser.uid;current.guestName=auth.currentUser.displayName||"Player";current.status="playing";return current;});if(!tx.committed){toast("Room unavailable or already full.");return}mode="online";roomId=id;roomData=null;game=new Chess();selected=null;legalTargets=[];lastMove=null;lastSyncedAt=0;boardOrientation="b";renderGame();$("#roomStatus").textContent="Connected to room "+id;listenRoom(id);toast("Joined game.");}catch(e){toast("Join failed: "+e.message)}}
$("#joinRoom").onclick=joinRoom;
function listenRoom(id){
  if(roomUnsub)roomUnsub();
  roomUnsub=onValue(ref(db,"rooms/"+id),snap=>{
    if(!snap.exists()){toast("Xona yopilgan.");return;}
    roomData=snap.val();const meta=roomData.meta||{},me=auth.currentUser?.uid,white=meta.hostUid===me;
    $("#opponentName").textContent=white?(meta.guestName||"Raqib kutilmoqda"):(meta.hostName||"Raqib");
    $("#opponentMeta").textContent="Online · "+id;$("#selfMeta").textContent=(white?"White":"Black")+" · You";
    if(roomData.state?.fen&&roomData.state.updatedAt!==lastSyncedAt){
      try{
        if(roomData.state.pgn){const fresh=new Chess();fresh.loadPgn(roomData.state.pgn);game=fresh;}else game.load(roomData.state.fen);
        lastSyncedAt=roomData.state.updatedAt||0;selected=null;legalTargets=[];lastMove=game.history({verbose:true}).slice(-1)[0]||null;renderGame();
      }catch(e){console.error("Room state error",e);}
    }
    const resignations=Object.entries(roomData.resignations||{});
    if(resignations.length&&!resigned){const [uid,data]=resignations[0];resigned=true;resignationMessage=uid===me?"Siz taslim bo‘ldingiz.":`${data.name||"Raqib"} taslim bo‘ldi. Siz g‘alaba qildingiz!`;renderGame();}
    if(meta.status==="playing")$("#roomStatus").textContent="Raqib ulandi. O‘yin boshlandi!";
  });
}
async function syncRoom(){
  if(!roomId||!auth.currentUser)return;const uid=auth.currentUser.uid,meta=roomData?.meta;
  if(!meta||!meta.guestUid){toast("Raqibingiz ulanishini kuting.");return;}
  const myColor=onlineColor();if(!myColor||game.turn()===myColor){toast("Yurish navbati xato. Xonani qayta ulang.");return;}
  const nextUid=meta.hostUid===uid?meta.guestUid:meta.hostUid;
  try{const stamp=Math.max(Date.now(),lastSyncedAt+1);await update(ref(db,"rooms/"+roomId+"/state"),{fen:game.fen(),pgn:game.pgn(),turnUid:nextUid,updatedAt:stamp});lastSyncedAt=stamp;}
  catch(e){toast("Yurish yuborilmadi: "+e.message);}
}
function openAuth(type){authMode=type;$("#authError").textContent="";$("#authTitle").textContent=type==="signin"?"Welcome back":"Create your account";$("#authSubtitle").textContent=type==="signin"?"Sign in to continue your chess journey.":"Join CHESS and save your progress.";$("#authSubmit").textContent=type==="signin"?"Sign in":"Create account";$("#displayNameLabel").classList.toggle("hidden",type==="signin");$("#displayNameInput").classList.toggle("hidden",type==="signin");$("#authDialog").showModal();}
$("#loginOpen").onclick=()=>openAuth("signin");$("#signupOpen").onclick=()=>openAuth("signup");$("#profileAuthButton").onclick=()=>openAuth("signin");
$("#authSwitch").onclick=()=>openAuth(authMode==="signin"?"signup":"signin");
$("#authForm").onsubmit=async e=>{e.preventDefault();$("#authError").textContent="";const email=$("#authEmail").value.trim(),password=$("#authPassword").value;try{let cred;if(authMode==="signup"){cred=await createUserWithEmailAndPassword(auth,email,password);const name=$("#displayNameInput").value.trim()||email.split("@")[0];await updateProfile(cred.user,{displayName:name});await set(ref(db,"users/"+cred.user.uid),{displayName:name,email,elo:800,games:0,wins:0,createdAt:Date.now()});await set(ref(db,"publicProfiles/"+cred.user.uid),{displayName:name,elo:800,games:0,wins:0});}else{cred=await signInWithEmailAndPassword(auth,email,password);}$("#authDialog").close();toast("Welcome to CHESS.");}catch(err){$("#authError").textContent=err.message.replace("Firebase: ","")}};
$("#logoutButton").onclick=()=>signOut(auth).then(()=>toast("Signed out."));$("#userChip").onclick=()=>page("profile");
onAuthStateChanged(auth,user=>{const logged=!!user;$("#loginOpen").classList.toggle("hidden",logged);$("#signupOpen").classList.toggle("hidden",logged);$("#userChip").classList.toggle("hidden",!logged);$("#logoutButton").classList.toggle("hidden",!logged);$("#profileAuthButton").classList.toggle("hidden",logged);if(user){const name=user.displayName||user.email.split("@")[0];$("#userNameTop").textContent=name;$("#avatarMini").textContent=name[0].toUpperCase();$("#selfName").textContent=name;$("#selfAvatar").textContent=name[0].toUpperCase();$("#profileName").textContent=name;$("#profileEmail").textContent=user.email;$("#profileAvatar").textContent=name[0].toUpperCase();loadProfile(user);}else{$("#selfName").textContent="Guest player";$("#profileName").textContent="Guest player";$("#profileEmail").textContent="Sign in to save your progress";}});
async function loadProfile(user){try{const s=await get(ref(db,"users/"+user.uid));const d=s.val()||{elo:800,games:0,wins:0};$("#profileRating").textContent=d.elo||800;$("#profileGames").textContent=d.games||0;$("#profileWins").textContent=d.wins||0;const h=await get(ref(db,"users/"+user.uid+"/history"));const games=Object.values(h.val()||{}).slice(-8).reverse();$("#recentGames").innerHTML=games.length?games.map(g=>`<div class="recent-game"><span>${g.opponent||"Game"} · ${g.result||"Finished"}</span><b>${new Date(g.date||Date.now()).toLocaleDateString()}</b></div>`).join(""):'<div class="empty-state">Your completed games will appear here.</div>';}catch(e){console.warn(e)}}
async function saveCompletedGame(){if(!auth.currentUser||roomId)return;const user=auth.currentUser;const result=game.isDraw()?"Draw":(game.turn()==="w"?"Black wins":"White wins");const h=push(ref(db,"users/"+user.uid+"/history"));await set(h,{opponent:mode==="computer"?"Stockfish":"Friend",result,date:Date.now(),pgn:game.pgn()});const userRef=ref(db,"users/"+user.uid);await runTransaction(userRef,d=>{if(!d)return d;d.games=(d.games||0)+1;if(result.includes("wins")&&((result.startsWith("White")&&boardOrientation==="w")||(result.startsWith("Black")&&boardOrientation==="b")))d.wins=(d.wins||0)+1;d.elo=Math.max(100,Math.min(3000,(d.elo||800)+(result==="Draw"?4:result.includes("wins")?12:-8)));return d;});await runTransaction(ref(db,"publicProfiles/"+user.uid),d=>{if(!d)return d;d.games=(d.games||0)+1;if(result==="Draw"){}else if(result.includes("wins"))d.wins=(d.wins||0)+1;d.elo=Math.max(100,Math.min(3000,(d.elo||800)+(result==="Draw"?4:result.includes("wins")?12:-8)));return d;});loadProfile(user);}
async function loadLeaderboard(){try{const s=await get(ref(db,"publicProfiles"));const arr=Object.entries(s.val()||{}).map(([uid,d])=>({uid,...d})).sort((a,b)=>(b.elo||800)-(a.elo||800)).slice(0,50);$("#leaderTable").innerHTML=arr.length?'<div class="leader-row header"><span>#</span><span>PLAYER</span><span>RATING</span><span>GAMES</span></div>'+arr.map((p,i)=>`<div class="leader-row"><span>${i+1}</span><span class="leader-user"><span class="leader-avatar">${(p.displayName||"P")[0].toUpperCase()}</span>${escapeHtml(p.displayName||"Player")}</span><b>${p.elo||800}</b><span>${p.games||0}</span></div>`).join(""):'<div class="empty-state">No players yet. Create an account to join the leaderboard.</div>';}catch(e){$("#leaderTable").innerHTML='<div class="empty-state">Sign in to load the leaderboard.</div>'}}
document.querySelector('[data-page="leaderboard"]').addEventListener("click",loadLeaderboard);
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

// Mate-in-one puzzle: White queen captures on g7 with checkmate.
const puzzleFen="7k/6pp/5KQ1/8/8/8/8/8 w - - 0 1";
const puzzleSolution={from:"g6",to:"g7"};let puzzleSelected=null;
function renderPuzzle(){
  const p=new Chess(puzzleFen),el=$("#puzzleBoard");el.innerHTML="";puzzleSelected=null;let solved=false;
  for(let r=8;r>=1;r--)for(let f=0;f<8;f++){
    const sq="abcdefgh"[f]+r,piece=p.get(sq),b=document.createElement("button");b.dataset.square=sq;
    b.className="square "+((f+r)%2===0?"light":"dark");
    b.innerHTML=piece?`<span class="piece piece-${piece.color}">${pieces[piece.color][piece.type]}</span>`:"";
    b.onclick=()=>{
      if(solved)return;
      if(!puzzleSelected){if(sq===puzzleSolution.from){puzzleSelected=sq;b.classList.add("selected");$("#puzzleFeedback").textContent="To‘g‘ri. Endi g7 katagiga yuring.";}else $("#puzzleFeedback").textContent="Avval oq farzinni tanlang.";return;}
      if(puzzleSelected===puzzleSolution.from&&sq===puzzleSolution.to){p.move({from:puzzleSolution.from,to:puzzleSolution.to});solved=true;puzzleSelected=null;$("#puzzleFeedback").textContent="To‘g‘ri! Mot. Ajoyib yurish!";puzzleCount++;$("#puzzleSolved").innerHTML=`${puzzleCount} <small>/ 5</small>`;$("#puzzleScore").textContent=1200+puzzleCount*12;$("#puzzleProgress").style.width=Math.min(100,puzzleCount*20)+"%";renderPuzzleSolved(p);}
      else{$("#puzzleFeedback").textContent="Bu yurish emas. Yana urinib ko‘ring.";puzzleSelected=null;}
    };
    el.appendChild(b);
  }
}
function renderPuzzleSolved(position){const el=$("#puzzleBoard");[...el.children].forEach(b=>{const sq=b.dataset.square;if(!sq)return;const piece=position.get(sq);b.innerHTML=piece?`<span class="piece piece-${piece.color}">${pieces[piece.color][piece.type]}</span>`:"";});}

const lessons={
 basics:{title:"Chess fundamentals",text:"A chess game is a battle of plans. Learn how each piece moves, then focus on king safety and coordination.",points:["The king moves one square in any direction. Never leave it in check.","The queen moves along ranks, files and diagonals.","Rooks move horizontally and vertically; bishops move diagonally.","Knights jump in an L-shape. Pawns move forward and capture diagonally.","Check means the king is attacked. Checkmate ends the game."]},
 tactics:{title:"Tactics & combinations",text:"Tactics are short sequences that win material or deliver checkmate. Always look for forcing moves.",points:["Fork: one piece attacks two or more targets at once.","Pin: a piece cannot move without exposing a more valuable piece.","Skewer: attack a valuable piece that must move, exposing another behind it.","Discovered attack: moving one piece opens an attack from another.","Before every move, scan checks, captures and threats."]},
 openings:{title:"Opening principles",text:"You do not need to memorize dozens of moves. Follow sound principles and understand the purpose behind each move.",points:["Fight for the center with pawns and pieces.","Develop knights and bishops toward active squares.","Castle early to protect your king.","Avoid moving the same piece repeatedly without a reason.","Connect your rooks and avoid bringing the queen out too early."]}
};
$$(".lesson-open").forEach(b=>b.onclick=()=>{const l=lessons[b.dataset.lesson];$("#lessonDetail").classList.remove("hidden");$("#lessonTitle").textContent=l.title;$("#lessonText").textContent=l.text;$("#lessonPoints").innerHTML="<ul>"+l.points.map(x=>`<li>${x}</li>`).join("")+"</ul>";$("#lessonDetail").scrollIntoView({behavior:"smooth"})});
$("#closeLesson").onclick=()=>$("#lessonDetail").classList.add("hidden");$("#lessonComplete").onclick=()=>toast("Lesson marked as completed.");

function renderAnalysis(){renderBoard("#analysisBoard",analysisGame,"w",false);$("#evalNumber").textContent="—";$("#bestMove").textContent="Position ready. Run analysis to find the best move."}
$("#loadPgn").onclick=()=>{const raw=$("#pgnInput").value.trim();try{const candidate=new Chess();if(raw.includes("[" )||raw.includes("1.")){candidate.loadPgn(raw)}else candidate.load(raw);analysisGame=candidate;analysisMoves=candidate.history({verbose:true});analysisIndex=analysisMoves.length;renderAnalysis();toast("Position loaded.");}catch(e){toast("Invalid PGN or FEN.")}};
function analysisAt(i){const start=new Chess();for(let n=0;n<i;n++)start.move(analysisMoves[n]);analysisGame=start;renderAnalysis()}
$("#analysisStart").onclick=()=>analysisAt(0);$("#analysisBack").onclick=()=>{analysisIndex=Math.max(0,analysisIndex-1);analysisAt(analysisIndex)};$("#analysisForward").onclick=()=>{analysisIndex=Math.min(analysisMoves.length,analysisIndex+1);analysisAt(analysisIndex)};$("#analysisEnd").onclick=()=>analysisAt(analysisMoves.length);
$("#runAnalysis").onclick=async()=>{try{await loadEngine();$("#analysisStatus").textContent="Tahlil qilinmoqda…";engine.onmessage=e=>{const line=String(e.data);if(line.startsWith("info")&&line.includes(" score ")){const cpMatch=line.match(/score cp (-?\d+)/),mateMatch=line.match(/score mate (-?\d+)/);if(cpMatch){const cp=Number(cpMatch[1])/100;$("#evalNumber").textContent=(cp>0?"+":"")+cp.toFixed(2);$("#evalBar").style.width=Math.max(4,Math.min(96,50+cp*8))+"%";}else if(mateMatch){$("#evalNumber").textContent="M"+mateMatch[1];}}if(line.startsWith("bestmove")){$("#bestMove").textContent="Best move: "+line.split(" ")[1];$("#analysisStatus").textContent="Tahlil yakunlandi.";}};engine.postMessage("stop");engine.postMessage("position fen "+analysisGame.fen());engine.postMessage("go depth 13");}catch(e){$("#analysisStatus").textContent=e.message}};
renderAnalysis();renderGame();translate();const initialPage=location.hash.slice(1);if(["play","puzzles","learn","analysis","leaderboard","profile"].includes(initialPage))page(initialPage);
