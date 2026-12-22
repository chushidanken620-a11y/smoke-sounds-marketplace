
export default {
  async fetch(request, env) {
    const supabaseUrl = String(env?.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    const supabaseKey = String(env?.SUPABASE_PUBLISHABLE_KEY || "").trim();
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      const diagnostics = {
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
        urlExists: Boolean(supabaseUrl),
        keyExists: Boolean(supabaseKey)
      };

      if (!supabaseUrl || !supabaseKey) {
        return Response.json(diagnostics);
      }

      try {
        const response = await fetch(supabaseUrl + "/auth/v1/health", {
          headers: { apikey: supabaseKey }
        });
        return Response.json({
          ...diagnostics,
          supabaseResponse: response.status
        });
      } catch (error) {
        return Response.json({
          ...diagnostics,
          connectionError: error.message
        }, { status: 502 });
      }
    }

    if (url.pathname.startsWith("/sb/")) {
      if (!supabaseUrl || !supabaseKey) {
        return Response.json({ error: "Supabase configuration is missing." }, { status: 500 });
      }

      const path = url.pathname.slice(4);

      if (
        !path.startsWith("auth/v1/") &&
        !path.startsWith("rest/v1/") &&
        !path.startsWith("storage/v1/")
      ) {
        return new Response("Not allowed", { status: 403 });
      }

      const headers = new Headers(request.headers);
      headers.set("apikey", supabaseKey);
      headers.delete("host");
      headers.delete("origin");

      try {
        const response = await fetch(supabaseUrl + "/" + path + url.search, {
          method: request.method,
          headers,
          body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body
        });

        const outputHeaders = new Headers(response.headers);
        outputHeaders.delete("content-encoding");
        outputHeaders.delete("content-length");

        return new Response(response.body, {
          status: response.status,
          headers: outputHeaders
        });
      } catch (error) {
        return Response.json({
          error: "Supabase connection failed",
          message: error.message
        }, { status: 502 });
      }
    }

    if (!supabaseUrl || !supabaseKey) {
      return new Response("Supabase configuration is missing. Check /health.", {
        status: 500
      });
    }

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#080808">
<title>Smoke Sounds | Zambian Music</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080808;color:#fff;font-family:Arial,sans-serif;padding-bottom:125px}
header{padding:20px 6%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #282828}
.logo{font-size:25px;font-weight:900;color:#e6b84b}
button{background:#e6b84b;color:#111;border:0;padding:12px 18px;border-radius:7px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5;cursor:not-allowed}
.secondary{background:#252525;color:#fff}
.hero{padding:65px 6%;background:linear-gradient(110deg,#19140a,#080808 75%)}
.hero h1{font-size:clamp(36px,7vw,65px);margin:0 0 12px}
.hero h1 span,h2{color:#e6b84b}
.hero p,.muted{color:#aaa;line-height:1.6}
main{padding:30px 6%}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}
.song,.panel{background:#171717;border:1px solid #292929;border-radius:10px;overflow:hidden}
.song img{width:100%;aspect-ratio:1;object-fit:cover;background:#222}
.songinfo{padding:14px}
.song h3{margin:0 0 7px}
.price{color:#e6b84b;font-weight:bold}
input,textarea,select{width:100%;padding:13px;margin:7px 0 15px;background:#171717;color:white;border:1px solid #444;border-radius:6px}
input[type=file]{padding:10px}
label{color:#ccc;font-size:14px}
.panel{padding:20px;margin:25px 0}
.hidden{display:none!important}
.notice{color:#e6b84b;font-size:14px;line-height:1.5}
.status{color:#aaa;font-size:13px;margin-top:10px;overflow-wrap:anywhere}
.search-tools{display:grid;grid-template-columns:2fr 1fr;gap:12px;margin:20px 0}
.search-tools input,.search-tools select{margin:0}
.catalogue-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.clear-button{background:#252525;color:white}
.play-song{width:100%;margin-top:8px}
.song.playing{border-color:#e6b84b}
.song.playing .play-song{background:#252525;color:#e6b84b}
.empty-results{grid-column:1/-1;padding:30px;text-align:center;color:#aaa}
.player{position:fixed;z-index:1000;bottom:0;left:0;right:0;background:#111;border-top:1px solid #4b3b19;padding:12px 5%;box-shadow:0 -5px 25px #0009}
.player-inner{max-width:1200px;margin:auto;display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:20px;align-items:center}
.player-song{display:flex;align-items:center;gap:12px;min-width:0}
.player-song img{width:55px;height:55px;object-fit:cover;border-radius:7px;background:#252525}
.player-details{min-width:0}
.player-details strong{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.player-details small{color:#aaa}
.player-controls{text-align:center}
.control-buttons{display:flex;justify-content:center;align-items:center;gap:15px}
.control-buttons button{padding:8px;background:transparent;color:white;font-size:20px}
.control-buttons .main-play{background:#e6b84b;color:#111;border-radius:50%;width:38px;height:38px;padding:0}
.progress-row{display:flex;align-items:center;gap:9px;margin-top:7px;color:#aaa;font-size:11px}
.progress-row input,.player-volume input{margin:0;padding:0;accent-color:#e6b84b}
.progress-row input{flex:1}
.player-volume{display:flex;align-items:center;gap:10px}
.player-volume input{width:100%}
.player-status{font-size:11px;color:#e6b84b;margin-top:5px}
footer{padding:25px 6%;color:#777;font-size:13px}
@media(max-width:650px){
header{padding:16px 4%}
.hero,main{padding-left:4%;padding-right:4%}
.search-tools{grid-template-columns:1fr}
.player{padding:10px 12px}
.player-inner{grid-template-columns:1fr auto;gap:8px}
.player-song{grid-column:1;grid-row:1}
.player-controls{grid-column:1/-1;grid-row:2}
.player-volume{grid-column:2;grid-row:1}
.player-song img{width:43px;height:43px}
.player-volume{max-width:110px}
.control-buttons{gap:20px}
body{padding-bottom:145px}
}
</style>
</head>
<body>
<header>
<div class="logo">SMOKE SOUNDS</div>
<button class="secondary" id="loginOpen">Admin Login</button>
</header>

<section class="hero">
<h1>THE SOUND OF <span>ZAMBIA.</span></h1>
<p>Discover music, support creativity and enjoy the sounds of Zambia.</p>
<button onclick="document.getElementById('music').scrollIntoView({behavior:'smooth'})">Explore Music</button>
</section>

<main>
<section id="music">
<h2>Latest Music</h2>
<p class="muted">Discover music available on Smoke Sounds.</p>
<div class="search-tools">
<input id="musicSearch" type="search" placeholder="Search songs or artists...">
<select id="musicSort">
<option value="newest">Newest first</option>
<option value="price-low">Price: Low to high</option>
<option value="price-high">Price: High to low</option>
<option value="title">Song title: A–Z</option>
</select>
</div>
<div class="catalogue-top">
<p id="musicCount" class="muted">Loading music...</p>
<button id="clearFilters" class="clear-button">Clear search</button>
</div>
<div id="catalogue" class="grid">Loading music...</div>
</section>

<section id="loginPanel" class="panel hidden">
<h2>Administrator Login</h2>
<label>Email address</label>
<input id="email" type="email" placeholder="Your email">
<label>Password</label>
<input id="password" type="password" placeholder="Your password">
<button id="loginButton">Login</button>
<button class="secondary" id="closeLogin">Close</button>
<p id="loginMessage" class="status"></p>
</section>

<section id="dashboard" class="hidden">
<div class="panel">
<h2>Smoke Sounds Admin</h2>
<p id="artistWelcome" class="muted">Your private music management dashboard.</p>
<button class="secondary" id="logout">Logout</button>
</div>
<div class="panel">
<h2>Upload New Song</h2>
<label>Song title</label>
<input id="title" placeholder="Enter song title">
<label>Artist name</label>
<input id="artistName" placeholder="Artist name">
<label>Description</label>
<textarea id="description" rows="3" placeholder="About this song"></textarea>
<label>Song price (ZMW)</label>
<input id="price" type="number" min="5" value="5">
<label>MP3 music file (maximum 20 MB)</label>
<input id="audio" type="file" accept=".mp3,audio/mpeg">
<label>Cover artwork (maximum 5 MB)</label>
<input id="cover" type="file" accept="image/*">
<button id="uploadButton">Upload and Publish Song</button>
<p id="uploadMessage" class="status"></p>
<p class="notice">Successfully uploaded songs are automatically published.</p>
</div>
<div class="panel">
<h2>Payments and Earnings</h2>
<p>Song prices are displayed in Zambian Kwacha (ZMW).</p>
<p>Planned payment methods: Airtel Money, MTN MoMo and Zamtel.</p>
<p>Planned revenue split: 90% to you and 10% to Smoke Sounds.</p>
<p class="notice">Payment processing and paid downloads are not active yet.</p>
</div>
</section>
</main>

<footer>© <span id="year"></span> Smoke Sounds. All rights reserved.</footer>

<div class="player">
<div class="player-inner">
<div class="player-song">
<img id="playerCover" alt="Artwork" style="visibility:hidden">
<div class="player-details">
<strong id="playerTitle">Smoke Sounds Player</strong>
<small id="playerArtist">Choose a song to start listening</small>
</div>
</div>
<div class="player-controls">
<div class="control-buttons">
<button id="previousSong">⏮</button>
<button id="playPause" class="main-play">▶</button>
<button id="nextSong">⏭</button>
</div>
<div class="progress-row">
<span id="currentTime">0:00</span>
<input id="progress" type="range" min="0" max="100" value="0">
<span id="duration">0:00</span>
</div>
<div id="playerStatus" class="player-status">Ready to play</div>
</div>
<div class="player-volume">
<span>🔊</span>
<input id="volume" type="range" min="0" max="1" step="0.01" value="0.8">
</div>
</div>
</div>
<audio id="audioPlayer" preload="none"></audio>

<script>
const SB="/sb";
let session=null;
let adminArtist=null;
let allTracks=[];
let currentTrack=null;
let currentTrackIndex=-1;
let signingTrack=false;

const el=id=>document.getElementById(id);
const message=(id,value)=>{el(id).textContent=value};

async function api(path,options={},token=null){
  const headers=new Headers(options.headers||{});
  if(token) headers.set("Authorization","Bearer "+token);
  const response=await fetch(SB+path,{...options,headers});
  const raw=await response.text();
  let data;
  try{data=raw?JSON.parse(raw):{}}
  catch{data={response:raw}}
  if(!response.ok){
    throw new Error("HTTP "+response.status+": "+
      (data.message||data.msg||data.error_description||data.error||data.details||data.response||raw));
  }
  return data;
}

function formatTime(seconds){
  if(!Number.isFinite(seconds))return "0:00";
  return Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0");
}

function coverUrl(track){
  if(!track?.cover_path)return "";
  return SB+"/storage/v1/object/public/cover-art/"+
    track.cover_path.split("/").map(encodeURIComponent).join("/");
}

function updatePlayerDetails(track){
  currentTrack=track;
  el("playerTitle").textContent=track.title||"Unknown song";
  el("playerArtist").textContent=String(track.description||"Zambian music").split(" — ")[0];
  const cover=coverUrl(track);
  el("playerCover").src=cover;
  el("playerCover").style.visibility=cover?"visible":"hidden";
  renderMusic();
}

async function getSignedAudioUrl(track){
  if(!track.audio_path)throw new Error("This song has no audio file.");
  const path=track.audio_path.split("/").map(encodeURIComponent).join("/");
  const result=await api("/storage/v1/object/sign/music-files/"+path,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({expiresIn:3600})
  });
  const signed=result.signedURL||result.signedUrl;
  if(!signed)throw new Error("Could not create a secure streaming link.");
  if(/^https?:\/\//i.test(signed))return signed;
  if(signed.startsWith("/storage/v1/"))return SB+signed;
  if(signed.startsWith("/object/"))return SB+"/storage/v1"+signed;
  if(signed.startsWith("storage/v1/"))return SB+"/"+signed;
  if(signed.startsWith("object/"))return SB+"/storage/v1/"+signed;
  throw new Error("Unexpected streaming link format.");
}

async function playTrack(track){
  if(signingTrack)return;
  signingTrack=true;
  el("playPause").disabled=true;
  message("playerStatus","Preparing secure stream...");
  try{
    const audio=el("audioPlayer");
    if(currentTrack?.id!==track.id){
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      updatePlayerDetails(track);
    }
    const signedUrl=await getSignedAudioUrl(track);
    audio.src=signedUrl;
    audio.load();
    await audio.play();
    currentTrackIndex=allTracks.findIndex(item=>item.id===track.id);
  }catch(error){
    message("playerStatus","Playback error: "+error.message);
  }finally{
    signingTrack=false;
    el("playPause").disabled=false;
  }
}

function renderMusic(){
  const box=el("catalogue");
  const search=el("musicSearch").value.trim().toLowerCase();
  const sort=el("musicSort").value;
  let filtered=allTracks.filter(track=>
    String(track.title||"").toLowerCase().includes(search)||
    String(track.description||"").toLowerCase().includes(search)
  );

  if(sort==="price-low")filtered.sort((a,b)=>Number(a.price_zmw)-Number(b.price_zmw));
  else if(sort==="price-high")filtered.sort((a,b)=>Number(b.price_zmw)-Number(a.price_zmw));
  else if(sort==="title")filtered.sort((a,b)=>String(a.title||"").localeCompare(String(b.title||"")));
  else filtered.sort((a,b)=>new Date(b.created_at||0)-new Date(a.created_at||0));

  el("musicCount").textContent=filtered.length+(filtered.length===1?" song found":" songs found");
  box.innerHTML="";

  if(!filtered.length){
    const empty=document.createElement("div");
    empty.className="empty-results";
    empty.textContent=search?"No songs match your search.":"No music published yet. Check back soon!";
    box.appendChild(empty);
    return;
  }

  filtered.forEach(track=>{
    const card=document.createElement("article");
    card.className="song";
    if(currentTrack?.id===track.id)card.classList.add("playing");

    const img=document.createElement("img");
    img.alt="Song cover";
    const image=coverUrl(track);
    if(image)img.src=image;

    const info=document.createElement("div");
    info.className="songinfo";
    const title=document.createElement("h3");
    title.textContent=track.title||"Untitled";

    const artist=document.createElement("p");
    artist.className="muted";
    artist.textContent=track.description||"Zambian music";

    const price=document.createElement("p");
    price.className="price";
    price.textContent="K"+Number(track.price_zmw||0).toFixed(2);

    const play=document.createElement("button");
    play.className="play-song";
    play.textContent=currentTrack?.id===track.id&&!el("audioPlayer").paused?"Playing ♪":"▶ Play Song";
    play.onclick=()=>{
      const audio=el("audioPlayer");
      if(currentTrack?.id===track.id&&!audio.paused)audio.pause();
      else if(currentTrack?.id===track.id&&audio.src){
        audio.play().catch(error=>message("playerStatus",error.message));
      }else playTrack(track);
    };

    const buy=document.createElement("button");
    buy.className="secondary";
    buy.style.width="100%";
    buy.style.marginTop="8px";
    buy.textContent="Download / Buy";
    buy.disabled=true;

    const note=document.createElement("p");
    note.className="muted";
    note.textContent="Secure payments coming soon";

    info.append(title,artist,price,play,buy,note);
    card.append(img,info);
    box.appendChild(card);
  });
}

async function loadMusic(){
  const box=el("catalogue");
  box.textContent="Loading music...";
  try{
    const tracks=await api("/rest/v1/tracks?select=id,title,description,price_zmw,cover_path,audio_path,status,created_at&status=eq.published&order=created_at.desc");
    allTracks=Array.isArray(tracks)?tracks:[];
    if(currentTrack)currentTrackIndex=allTracks.findIndex(item=>item.id===currentTrack.id);
    renderMusic();
  }catch(error){
    allTracks=[];
    box.textContent="Could not load music: "+error.message;
    message("musicCount","Unable to load music");
  }
}

el("musicSearch").addEventListener("input",renderMusic);
el("musicSort").addEventListener("change",renderMusic);
el("clearFilters").onclick=()=>{
  el("musicSearch").value="";
  el("musicSort").value="newest";
  renderMusic();
};

el("playPause").onclick=()=>{
  const audio=el("audioPlayer");
  if(!currentTrack){
    message("playerStatus","Choose a song from the catalogue first.");
  }else if(audio.paused&&audio.src){
    audio.play().catch(error=>message("playerStatus",error.message));
  }else if(!audio.paused)audio.pause();
  else playTrack(currentTrack);
};

function playAdjacent(direction){
  if(!allTracks.length)return;
  let index=currentTrackIndex;
  if(index<0&&currentTrack)index=allTracks.findIndex(t=>t.id===currentTrack.id);
  if(index<0)index=direction>0?-1:0;
  playTrack(allTracks[(index+direction+allTracks.length)%allTracks.length]);
}

el("previousSong").onclick=()=>playAdjacent(-1);
el("nextSong").onclick=()=>playAdjacent(1);

const audio=el("audioPlayer");

audio.addEventListener("play",()=>{
  el("playPause").textContent="Ⅱ";
  message("playerStatus","Now playing");
  renderMusic();
});
audio.addEventListener("pause",()=>{
  el("playPause").textContent="▶";
  renderMusic();
});
audio.addEventListener("ended",()=>playAdjacent(1));
audio.addEventListener("timeupdate",()=>{
  el("currentTime").textContent=formatTime(audio.currentTime);
  if(Number.isFinite(audio.duration)){
    el("duration").textContent=formatTime(audio.duration);
    el("progress").value=audio.duration?audio.currentTime/audio.duration*100:0;
  }
});
audio.addEventListener("loadedmetadata",()=>{
  el("duration").textContent=formatTime(audio.duration);
});
audio.addEventListener("error",()=>{
  if(audio.src)message("playerStatus","Audio could not be loaded. Check the song file and storage permissions.");
});

el("progress").oninput=()=>{
  if(Number.isFinite(audio.duration))audio.currentTime=(Number(el("progress").value)/100)*audio.duration;
};
el("volume").oninput=()=>audio.volume=Number(el("volume").value);
audio.volume=.8;

/* Administrator login and uploads */

el("loginOpen").onclick=()=>el("loginPanel").classList.remove("hidden");
el("closeLogin").onclick=()=>el("loginPanel").classList.add("hidden");

async function checkArtist(user){
  const rows=await api(
    "/rest/v1/artists?select=*&user_id=eq."+encodeURIComponent(user.id)+"&limit=1",
    {},session.access_token
  );
  if(!Array.isArray(rows)||!rows.length)throw new Error("No artist profile was found for this account.");
  const artist=rows[0];
  if(artist.status&&artist.status!=="approved")throw new Error("Your artist account is not approved.");
  return artist;
}

async function login(){
  message("loginMessage","Signing in...");
  try{
    const result=await api("/auth/v1/token?grant_type=password",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        email:el("email").value.trim(),
        password:el("password").value
      })
    });
    session=result;
    adminArtist=await checkArtist(result.user);
    sessionStorage.setItem("smoke_session",JSON.stringify(session));
    showDashboard();
    message("loginMessage","Login successful.");
  }catch(error){
    session=null;
    adminArtist=null;
    message("loginMessage",error.message);
  }
}

function showDashboard(){
  el("dashboard").classLied before accepting payments.</p>
</div>
</section>
</main>

<footer>© <span id="year"></span> Smoke Sounds. All rights reserved.</footer>

<div class="player">
<div class="player-inner">
<div class="player-song">
<img id="playerCover" alt="Now playing artwork" style="visibility:hidden">
<div class="player-details">
<strong id="playerTitle">Smoke Sounds Player</strong>
<small id="playerArtist">Choose a song to start listening</small>
</div>
</div>

<div class="player-controls">
<div class="control-buttons">
<button id="previousSong" title="Previous song">⏮</button>
<button id="playPause" class="main-play" title="Play or pause">▶</button>
<button id="nextSong" title="Next song">⏭</button>
</div>
<div class="progress-row">
<span id="currentTime">0:00</span>
<input id="progress" type="range" min="0" max="100" value="0">
<span id="duration">0:00</span>
</div>
<div id="playerStatus" class="player-status">Ready to play</div>
</div>

<div class="player-volume">
<span>🔊</span>
<input id="volume" type="range" min="0" max="1" step="0.01" value="0.8" aria-label="Volume">
</div>
</div>
</div>

<audio id="audioPlayer" preload="none"></audio>

<script>
const SB = "/sb";
let session = null;
let adminArtist = null;
let allTracks = [];
let currentTrack = null;
let currentTrackIndex = -1;
let signingTrack = false;

const el = id => document.getElementById(id);
const message = (id, value) => { el(id).textContent = value; };

async function api(path, options = {}, token = null) {
  const headers = new Headers(options.headers || {});
  if (token) headers.set("Authorization", "Bearer " + token);

  const response = await fetch(SB + path, {
    ...options,
    headers
  });

  const raw = await response.text();
  let data;

  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    data = { response: raw };
  }

  if (!response.ok) {
    throw new Error(
      "HTTP " + response.status + ": " +
      (data.message || data.msg || data.error_description ||
       data.error || data.details || data.response || raw ||
       "Unknown error")
    );
  }

  return data;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);
  return minutes + ":" + String(remaining).padStart(2, "0");
}

function coverUrl(track) {
  if (!track?.cover_path) return "";
  return SB + "/storage/v1/object/public/cover-art/" +
    track.cover_path.split("/").map(encodeURIComponent).join("/");
}

function updatePlayerDetails(track) {
  currentTrack = track;
  el("playerTitle").textContent = track.title || "Unknown song";
  el("playerArtist").textContent =
    String(track.description || "Zambian music").split(" — ")[0];

  const cover = coverUrl(track);
  el("playerCover").src = cover;
  el("playerCover").style.visibility = cover ? "visible" : "hidden";
  renderMusic();
}

async function getSignedAudioUrl(track) {
  if (!track.audio_path) {
    throw new Error("This song does not have an audio file.");
  }

  const encodedPath = track.audio_path.split("/")
    .map(encodeURIComponent).join("/");

  const result = await api(
    "/storage/v1/object/sign/music-files/" + encodedPath,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ expiresIn: 3600 })
    }
  );

  const signed = result.signedURL || result.signedUrl;
  if (!signed) throw new Error("Could not create a secure streaming link.");

  if (/^https?:\/\//i.test(signed)) return signed;
  if (signed.startsWith("/storage/v1/")) return SB + signed;
  if (signed.startsWith("/object/")) return SB + "/storage/v1" + signed;
  if (signed.startsWith("storage/v1/")) return SB + "/" + signed;
  if (signed.startsWith("object/")) return SB + "/storage/v1/" + signed;

  throw new Error("Unexpected streaming link format.");
}

async function playTrack(track) {
  if (signingTrack) return;

  signingTrack = true;
  el("playPause").disabled = true;
  message("playerStatus", "Preparing secure stream...");

  try {
    const audio = el("audioPlayer");

    if (currentTrack?.id !== track.id) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      updatePlayerDetails(track);
    }

    const signedUrl = await getSignedAudioUrl(track);
    audio.src = signedUrl;
    audio.load();
    await audio.play();

    currentTrackIndex = allTracks.findIndex(item => item.id === track.id);
    message("playerStatus", "Now playing");
  } catch (error) {
    message("playerStatus", "Playback error: " + error.message);
    el("playPause").textContent = "▶";
  } finally {
    signingTrack = false;
    el("playPause").disabled = false;
  }
}

function renderMusic() {
  const box = el("catalogue");
  const search = el("musicSearch").value.trim().toLowerCase();
  const sort = el("musicSort").value;

  let filtered = allTracks.filter(track => {
    const title = String(track.title || "").toLowerCase();
    const description = String(track.description || "").toLowerCase();
    return title.includes(search) || description.includes(search);
  });

  if (sort === "price-low") {
    filtered.sort((a, b) => Number(a.price_zmw) - Number(b.price_zmw));
  } else if (sort === "price-high") {
    filtered.sort((a, b) => Number(b.price_zmw) - Number(a.price_zmw));
  } else if (sort === "title") {
    filtered.sort((a, b) =>
      String(a.title || "").localeCompare(String(b.title || ""))
    );
  } else {
    filtered.sort((a, b) =>
      new Date(b.created_at || 0) - new Date(a.created_at || 0)
    );
  }

  el("musicCount").textContent =
    filtered.length + (filtered.length === 1 ? " song found" : " songs found");

  box.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("div");
    empty.className = "empty-results";
    empty.textContent = search
      ? "No songs match your search. Try another title or artist."
      : "No music published yet. Check back soon!";
    box.appendChild(empty);
    return;
  }

  filtered.forEach(track => {
    const card = document.createElement("article");
    card.className = "song";

    if (currentTrack?.id === track.id) card.classList.add("playing");

    const img = document.createElement("img");
    img.alt = "Song cover";
    const imageUrl = coverUrl(track);
    if (imageUrl) img.src = imageUrl;

    const info = document.createElement("div");
    info.className = "songinfo";

    const title = document.createElement("h3");
    title.textContent = track.title || "Untitled";

    const description = document.createElement("p");
    description.className = "muted";
    description.textContent = track.description || "Zambian music";

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = "K" + Number(track.price_zmw).toFixed(2);

    const play = document.createElement("button");
    play.className = "play-song";
    play.textContent =
      currentTrack?.id === track.id && !el("audioPlayer").paused
        ? "Playing ♪" : "▶ Play Song";

    play.onclick = () => {
      const audio = el("audioPlayer");

      if (currentTrack?.id === track.id && !audio.paused) {
        audio.pause();
      } else if (currentTrack?.id === track.id && audio.src) {
        audio.play().catch(error => {
          message("playerStatus", error.message);
        });
      } else {
        playTrack(track);
      }
    };

    const buy = document.createElement("button");
    buy.className = "secondary";
    buy.style.width = "100%";
    buy.style.marginTop = "8px";
    buy.textContent = "Download / Buy";
    buy.disabled = true;

    const note = document.createElement("p");
    note.className = "muted";
    note.textContent = "Secure payments coming soon";

    info.append(title, description, price, play, buy, note);
    card.append(img, info);
    box.appendChild(card);
  });
}

async function loadMusic() {
  const box = el("catalogue");
  box.textContent = "Loading music...";
  el("musicCount").textContent = "Loading music...";

  try {
    const tracks = await api(
      "/rest/v1/tracks?select=id,title,description,price_zmw,cover_path,audio_path,status,created_at&status=eq.published&order=created_at.desc"
    );

    allTracks = Array.isArray(tracks) ? tracks : [];

    if (currentTrack) {
      currentTrackIndex = allTracks.findIndex(
        item => item.id === currentTrack.id
      );
    }

    renderMusic();
  } catch (error) {
    allTracks = [];
    box.textContent = "Could not load music: " + error.message;
    el("musicCount").textContent = "Unable to load music";
  }
}

el("musicSearch").addEventListener("input", renderMusic);
el("musicSort").addEventListener("change", renderMusic);

el("clearFilters").onclick = () => {
  el("musicSearch").value = "";
  el("musicSort").value = "newest";
  renderMusic();
};

/* Music player controls */

el("playPause").onclick = () => {
  const audio = el("audioPlayer");

  if (!currentTrack) {
    message("playerStatus", "Choose a song from the catalogue first.");
    return;
  }

  if (audio.paused && audio.src) {
    audio.play().catch(error => {
      message("playerStatus", "Playback error: " + error.message);
    });
  } else if (!audio.paused) {
    audio.pause();
  } else {
    playTrack(currentTrack);
  }
};

function playAdjacent(direction) {
  if (!allTracks.length) return;

  let index = currentTrackIndex;

  if (index < 0 && currentTrack) {
    index = allTracks.findIndex(track => track.id === currentTrack.id);
  }

  if (index < 0) index = direction > 0 ? -1 : 0;

  const nextIndex = (index + direction + allTracks.length) % allTracks.length;
  playTrack(allTracks[nextIndex]);
}

el("previousSong").onclick = () => playAdjacent(-1);
el("nextSong").onclick = () => playAdjacent(1);

el("audioPlayer").addEventListener("play", () => {
  el("playPause").textContent = "Ⅱ";
  message("playerStatus", "Now playing");
  renderMusic();
});

el("audioPlayer").addEventListener("pause", () => {
  el("playPau
