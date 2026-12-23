export default {
  async fetch(request, env) {
    const supabaseUrl = String(env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    const supabaseKey = String(env.SUPABASE_PUBLISHABLE_KEY || "").trim();
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "apikey, authorization, content-type, x-upsert, prefer",
      "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS"
    };

    if (request.method === "OPTIONS") return new Response(null, { headers: cors });

    if (url.pathname === "/health") {
      let supabaseResponse = null;
      if (supabaseUrl && supabaseKey) {
        try {
          const r = await fetch(supabaseUrl + "/rest/v1/", { headers: { apikey: supabaseKey } });
          supabaseResponse = r.status;
        } catch {
          supabaseResponse = "unreachable";
        }
      }
      return Response.json({
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
        urlExists: Boolean(supabaseUrl),
        keyExists: Boolean(supabaseKey),
        supabaseResponse
      }, { headers: cors });
    }

    if (url.pathname.startsWith("/sb/")) {
      if (!supabaseUrl || !supabaseKey) {
        return Response.json({ error: "Supabase configuration is missing." }, { status: 500, headers: cors });
      }
      const destination = supabaseUrl + url.pathname.slice(3) + url.search;
      const headers = new Headers(request.headers);
      headers.set("apikey", supabaseKey);
      if (!headers.has("authorization")) headers.set("authorization", "Bearer " + supabaseKey);
      headers.delete("host");
      try {
        const upstream = await fetch(destination, {
          method: request.method,
          headers,
          body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body
        });
        const responseHeaders = new Headers(upstream.headers);
        for (const [key, value] of Object.entries(cors)) responseHeaders.set(key, value);
        return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
      } catch {
        return Response.json({ error: "Could not connect to Supabase." }, { status: 502, headers: cors });
      }
    }

    const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#090909">
<title>Smoke Sounds | Free Music Downloads</title>
<style>
:root{color-scheme:dark;--bg:#090a0d;--surface:#14161b;--surface2:#1c2027;--text:#f5f6f8;--muted:#a1a6b1;--line:#292e38;--gold:#e8bd53;--gold2:#f3d27c;--shadow:0 18px 50px rgba(0,0,0,.22)}
:root[data-theme="light"]{color-scheme:light;--bg:#f5f6f8;--surface:#fff;--surface2:#eef0f4;--text:#17191e;--muted:#687080;--line:#dfe2e8;--gold:#a87508;--gold2:#c18b19;--shadow:0 16px 40px rgba(24,32,48,.09)}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;transition:background .2s,color .2s}body.player-open{padding-bottom:125px}header{position:sticky;top:0;z-index:20;padding:15px max(5%,calc((100% - 1160px)/2));display:flex;justify-content:space-between;align-items:center;gap:16px;background:color-mix(in srgb,var(--bg) 88%,transparent);backdrop-filter:blur(16px);border-bottom:1px solid var(--line)}.brand{display:flex;align-items:center;gap:11px;text-decoration:none;color:inherit}.brand-mark{width:39px;height:39px;border-radius:13px;background:linear-gradient(135deg,#f3d27c,#b77a14);display:grid;place-items:center;color:#17120a;font-size:22px;box-shadow:0 5px 18px #c28b2633}.logo{font-size:19px;font-weight:950;color:var(--text);letter-spacing:1.3px}.logo span{color:var(--gold)}.header-actions{display:flex;align-items:center;gap:9px}.icon-button,.menu-button{width:42px;height:42px;padding:0;border:1px solid var(--line);border-radius:13px;background:var(--surface);color:var(--text);font-size:19px;display:grid;place-items:center}.menu-button{display:none}button{background:linear-gradient(135deg,var(--gold2),var(--gold));color:#17130a;border:0;padding:12px 17px;border-radius:11px;font-weight:800;cursor:pointer;transition:transform .18s,filter .18s}button:hover{filter:brightness(1.06);transform:translateY(-1px)}button:disabled{opacity:.5;cursor:not-allowed;transform:none}main{max-width:1160px;margin:auto;padding:30px 5% 45px}.hero{position:relative;overflow:hidden;padding:clamp(34px,7vw,76px);margin:16px 0 44px;border:1px solid #c18b193d;border-radius:28px;background:radial-gradient(ellipse at 85% 15%,#d8a83a35,transparent 40%),linear-gradient(120deg,var(--surface),var(--surface2));box-shadow:var(--shadow)}.hero:after{content:"♫";position:absolute;right:7%;bottom:-65px;font-size:clamp(170px,25vw,300px);line-height:1;color:#d5a53a13;pointer-events:none}.eyebrow{display:inline-flex;align-items:center;gap:8px;color:var(--gold);font-size:12px;font-weight:850;letter-spacing:2px;text-transform:uppercase}.eyebrow:before{content:"";width:20px;height:2px;background:var(--gold)}.hero h1{position:relative;z-index:1;font-size:clamp(38px,7vw,72px);line-height:1.02;letter-spacing:-2px;max-width:720px;margin:18px 0}.hero .muted{position:relative;z-index:1;max-width:540px;font-size:16px}.hero-cta{position:relative;z-index:1;display:flex;gap:12px;flex-wrap:wrap;margin-top:25px}.gold{color:var(--gold)}.muted{color:var(--muted);line-height:1.7}.section-heading{display:flex;justify-content:space-between;align-items:end;gap:15px}.section-heading h2{font-size:26px;margin:0 0 5px;letter-spacing:-.5px}.section-heading p{margin:0}.tools{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0}.tools input{flex:1;min-width:210px}.tools select{width:auto;min-width:145px}input,textarea,select{width:100%;padding:13px 14px;background:var(--surface);color:var(--text);border:1px solid var(--line);border-radius:11px;margin:7px 0 14px;font:inherit}input:focus,textarea:focus,select:focus{outline:2px solid #d9aa3766;border-color:var(--gold)}.music-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px}.track{background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;box-shadow:var(--shadow);transition:transform .2s,border-color .2s}.track:hover{transform:translateY(-4px);border-color:#d9aa3780}.cover{height:210px;background:linear-gradient(135deg,var(--surface2),var(--bg));display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:48px;overflow:hidden}.cover img{width:100%;height:100%;object-fit:cover;transition:transform .35s}.track:hover .cover img{transform:scale(1.04)}.track-info{padding:17px}.track-info h3{margin:0 0 7px;font-size:18px}.track-info p{color:var(--muted);font-size:13px;min-height:18px}.track-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}.track-actions button{flex:1}.secondary{background:var(--surface2);color:var(--text);border:1px solid var(--line)}.panel{background:var(--surface);border:1px solid var(--line);padding:22px;border-radius:18px;margin-top:35px;box-shadow:var(--shadow)}.panel h2{margin-top:0}.hidden{display:none!important}.status{font-size:13px;color:var(--gold);margin:8px 0;min-height:18px}footer{border-top:1px solid var(--line);text-align:center;color:var(--muted);padding:30px 15px;font-size:13px}footer strong{color:var(--gold)}.footer-links{display:flex;justify-content:center;gap:20px;flex-wrap:wrap;margin-bottom:12px}.footer-links a{color:var(--muted);text-decoration:none}.footer-links a:hover{color:var(--gold)}.player{position:fixed;bottom:0;left:0;right:0;background:var(--surface);border-top:1px solid var(--line);padding:10px 4%;z-index:25;box-shadow:0 -8px 28px rgba(0,0,0,.2)}.player-close{background:transparent;color:var(--muted);padding:7px 9px;font-size:20px;line-height:1}.player-close:hover{color:var(--text)}.player-top{display:flex;align-items:center;gap:12px;max-width:1100px;margin:auto}.player-title{flex:1;min-width:0}.player-title strong{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.player-title small{color:var(--muted)}.player-controls{display:flex;align-items:center;gap:8px}.player-controls button{padding:9px 13px}.progress{width:100%;max-width:1100px;margin:9px auto 0;display:flex;align-items:center;gap:10px;font-size:11px;color:var(--muted)}.progress input{padding:0;margin:0;accent-color:var(--gold)}#volume{max-width:90px}.mobile-nav{display:none}hr{border-color:var(--line)}@media(max-width:650px){header{padding:12px 4%}.logo{font-size:16px}.menu-button{display:grid}.desktop-admin{display:none}.mobile-nav{position:absolute;top:calc(100% + 8px);left:4%;right:4%;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:15px;box-shadow:var(--shadow);display:none}.mobile-nav.open{display:grid;gap:5px}.mobile-nav a,.mobile-nav button{padding:13px;text-align:left;text-decoration:none;color:var(--text);background:transparent;border:0;border-radius:9px;font-weight:700}.mobile-nav a:hover,.mobile-nav button:hover{background:var(--surface2)}main{padding:18px 4% 35px}.hero{margin:10px 0 35px;padding:34px 25px;border-radius:21px}.hero h1{letter-spacing:-1.5px}.music-grid{grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:12px}.cover{height:165px}.track-info{padding:12px}.track-info h3{font-size:16px}.track-actions{gap:6px}.track-actions button{padding:10px 8px;font-size:12px}.player{padding:10px 3%}.player-top{gap:7px}.player-controls{gap:4px}.player-controls button{padding:9px}.player-title{max-width:120px}#volume{display:none}.section-heading h2{font-size:23px}}
</style>
</head>
<body>
<header><a class="brand" href="#home" aria-label="Smoke Sounds home"><span class="brand-mark">♫</span><span class="logo">SMOKE <span>SOUNDS</span></span></a><div class="header-actions"><button class="icon-button" id="themeToggle" type="button" aria-label="Switch colour theme" title="Switch light or dark mode">☀</button><button class="menu-button" id="menuToggle" type="button" aria-label="Open navigation" aria-expanded="false">☰</button><button id="adminButton" class="desktop-admin">Artist / Admin</button></div><nav class="mobile-nav" id="mobileNav" aria-label="Main navigation"><a href="#home">Home</a><a href="#music">Explore music</a><a href="#about">About Smoke Sounds</a><button type="button" id="mobileAdminButton">Artist / Admin login</button></nav></header>
<main>
<section class="hero" id="home"><span class="eyebrow">Your sound. Your scene.</span><h1>Discover your next <span class="gold">sound.</span></h1><p class="muted">Find fresh music, support independent artists and download your favourite tracks for free. Welcome to the sound of Smoke Sounds.</p><div class="hero-cta"><button type="button" id="exploreButton">Explore music ↓</button><button type="button" class="secondary" id="heroAdminButton">Artist / Admin</button></div></section>
<section id="music"><div class="section-heading"><div><h2>Latest music</h2><p class="muted">Fresh sounds from independent artists.</p></div></div><div class="tools"><input id="searchInput" placeholder="Search songs or artists..."><select id="sortSelect"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></div><div id="musicGrid" class="music-grid"><p class="muted">Loading music...</p></div><p id="catalogueStatus" class="status"></p></section>
<section id="about" class="panel"><h2>About Smoke Sounds</h2><p class="muted">Smoke Sounds is a home for discovering and sharing music. Explore the catalogue, listen online and download published tracks for free. Music belongs to the people who make it and the people who love it.</p></section>
<section id="adminPanel" class="panel hidden"><h2>Administrator Dashboard</h2><p class="muted">Upload music to publish it automatically on Smoke Sounds.</p><div id="loginArea"><label>Email address</label><input id="emailInput" type="email" placeholder="Email address"><label>Password</label><input id="passwordInput" type="password" placeholder="Password"><button id="loginButton">Login</button></div><div id="uploadArea" class="hidden"><p class="muted">Logged in as <span id="loggedEmail"></span></p><button id="logoutButton" class="secondary">Logout</button><hr style="margin:20px 0"><h3>Upload a song</h3><label>Song title</label><input id="songTitle" placeholder="Enter song title"><label>Artist name</label><input id="artistName" placeholder="Enter artist name"><label>Description</label><textarea id="songDescription" rows="3" placeholder="Tell listeners about this song"></textarea><label>MP3 audio file (maximum 20 MB)</label><input id="audioFile" type="file" accept=".mp3,audio/mpeg"><label>Cover artwork (maximum 5 MB)</label><input id="coverFile" type="file" accept="image/*"><button id="uploadButton">Upload and Publish</button><p id="uploadStatus" class="status"></p></div><p id="loginStatus" class="status"></p></section>
</main>
<footer><div class="footer-links"><a href="#home">Home</a><a href="#music">Explore music</a><a href="#about">About</a></div>© 2026 <strong>Smoke Sounds</strong>. A home for fresh sounds.</footer>
<div class="player hidden" id="musicPlayer"><div class="player-top"><div class="player-title"><strong id="playerSong">Select a song</strong><small id="playerStatus">Smoke Sounds Player</small></div><div class="player-controls"><button id="previousSong" class="secondary" aria-label="Previous song">|◀</button><button id="playPause" aria-label="Play or pause">▶</button><button id="nextSong" class="secondary" aria-label="Next song">▶|</button><button id="closePlayer" class="player-close" aria-label="Close player" title="Close player">×</button></div><input id="volume" type="range" min="0" max="1" step="0.05" value="0.8"></div><div class="progress"><span id="currentTime">0:00</span><input id="progressBar" type="range" min="0" max="100" value="0"><span id="duration">0:00</span></div><audio id="audioPlayer"></audio></div>
<script>
"use strict";
const ADMIN_EMAIL="chushidanken620@gmail.com";
const SUPABASE_URL="https://pbxtqmiffrjrcaxleubh.supabase.co";
const el=id=>document.getElementById(id);
let accessToken=null,currentUser=null,allTracks=[],currentTrack=null,playbackRequest=0;
function message(id,text){el(id).textContent=text||"";}
async function api(path,options={}){
  const headers=new Headers(options.headers||{});
  if(accessToken)headers.set("Authorization","Bearer "+accessToken);
  if(options.body&&!(options.body instanceof FormData)&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
  const response=await fetch("/sb/"+path.replace(/^\\/+/,""),{...options,headers});
  const raw=await response.text();let data;
  try{data=raw?JSON.parse(raw):null;}catch{data=raw;}
  if(!response.ok){const err=data&&(data.message||data.error_description||data.error);throw new Error(err||"Request failed ("+response.status+")");}
  return data;
}
function escapeHtml(value){return String(value==null?"":value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);}
function formatTime(seconds){if(!Number.isFinite(seconds))return"0:00";return Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0");}
function coverUrl(path){if(!path)return"";return SUPABASE_URL+"/storage/v1/object/public/cover-art/"+path.split("/").map(encodeURIComponent).join("/");}
async function getAudioUrl(path){if(!path)throw new Error("This song has no audio file.");const result=await api("storage/v1/object/sign/music-files/"+path.split("/").map(encodeURIComponent).join("/"),{method:"POST",body:JSON.stringify({expiresIn:3600})});if(!result||!result.signedURL)throw new Error("Could not create a song playback link.");if(/^https?:\\/\\//i.test(result.signedURL))return result.signedURL;return SUPABASE_URL+"/storage/v1"+(result.signedURL.startsWith("/")?result.signedURL:"/"+result.signedURL);}
async function downloadTrack(track,button){const status=button.closest(".track-info").querySelector("[data-download-status]");button.disabled=true;if(status)status.textContent="Preparing download...";try{const url=await getAudioUrl(track.audio_path);const link=document.createElement("a");link.href=url;link.download=(track.title||"smoke-sounds-track").replace(/[^a-z0-9_-]+/gi,"-")+".mp3";link.rel="noopener";document.body.appendChild(link);link.click();link.remove();if(status)status.textContent="Your download should begin shortly.";}catch(error){if(status)status.textContent=error.message||"Download failed. Please try again.";}finally{button.disabled=false;}}
function renderMusic(){
  const grid=el("musicGrid"),search=el("searchInput").value.trim().toLowerCase(),sort=el("sortSelect").value;
  let tracks=allTracks.filter(t=>[t.title,t.description].join(" ").toLowerCase().includes(search));
  tracks.sort((a,b)=>sort==="oldest"?new Date(a.created_at)-new Date(b.created_at):new Date(b.created_at)-new Date(a.created_at));
  if(!tracks.length){grid.innerHTML='<p class="muted">No music published yet. Check back soon!</p>';return;}
  grid.innerHTML=tracks.map(t=>{const cover=coverUrl(t.cover_path);return '<article class="track"><div class="cover">'+(cover?'<img src="'+escapeHtml(cover)+'" alt="Song artwork">':'♪')+'</div><div class="track-info"><h3>'+escapeHtml(t.title)+'</h3><p>'+escapeHtml(t.description||"Smoke Sounds artist")+'</p><div class="track-actions"><button data-play="'+escapeHtml(t.id)+'">Play Song</button><button class="secondary" data-download="'+escapeHtml(t.id)+'">Download</button></div><p class="status" data-download-status="'+escapeHtml(t.id)+'"></p></div></article>';}).join("");
  grid.querySelectorAll("[data-play]").forEach(b=>b.addEventListener("click",()=>{const t=allTracks.find(x=>String(x.id)===b.dataset.play);if(t)playTrack(t);}));
  grid.querySelectorAll("[data-download]").forEach(b=>b.addEventListener("click",()=>{const t=allTracks.find(x=>String(x.id)===b.dataset.download);if(t)downloadTrack(t,b);}));
}
async function loadCatalogue(){message("catalogueStatus","Loading music...");try{const rows=await api("rest/v1/tracks?select=*&status=eq.published&order=created_at.desc");allTracks=Array.isArray(rows)?rows:[];renderMusic();message("catalogueStatus","");}catch(error){el("musicGrid").innerHTML='<p class="muted">Could not load music: '+escapeHtml(error.message)+'</p>';message("catalogueStatus","Check your Supabase connection and tracks table.");}}
function showPlayer(){el("musicPlayer").classList.remove("hidden");document.body.classList.add("player-open");}
function closePlayer(){playbackRequest++;const audio=el("audioPlayer");audio.pause();audio.removeAttribute("src");audio.load();currentTrack=null;el("musicPlayer").classList.add("hidden");document.body.classList.remove("player-open");el("playerSong").textContent="Select a song";message("playerStatus","Smoke Sounds Player");el("playPause").textContent="▶";el("currentTime").textContent="0:00";el("duration").textContent="0:00";el("progressBar").value=0;}
async function playTrack(track){const requestId=++playbackRequest,audio=el("audioPlayer");currentTrack=track;showPlayer();el("playerSong").textContent=track.title||"Untitled song";message("playerStatus","Loading song...");audio.pause();try{const src=await getAudioUrl(track.audio_path);if(requestId!==playbackRequest)return;audio.src=src;audio.load();await audio.play();}catch(error){if(requestId===playbackRequest)message("playerStatus",error.message||"Unable to play this song.");}}
function playAdjacent(direction){if(!allTracks.length)return;let index=currentTrack?allTracks.findIndex(t=>String(t.id)===String(currentTrack.id)):-1;if(index<0)index=direction>0?-1:0;playTrack(allTracks[(index+direction+allTracks.length)%allTracks.length]);}
async function login(){message("loginStatus","Signing in...");try{const email=el("emailInput").value.trim(),password=el("passwordInput").value;if(!email||!password)throw new Error("Enter your email address and password.");const result=await api("auth/v1/token?grant_type=password",{method:"POST",body:JSON.stringify({email,password})});if(!result||!result.access_token||!result.user)throw new Error("Login did not return a valid session.");if(String(result.user.email).toLowerCase()!==ADMIN_EMAIL.toLowerCase())throw new Error("This account is not authorised to access the dashboard.");accessToken=result.access_token;currentUser=result.user;sessionStorage.setItem("smoke_access_token",accessToken);sessionStorage.setItem("smoke_user",JSON.stringify(currentUser));showDashboard();message("loginStatus","Login successful.");}catch(error){accessToken=null;currentUser=null;message("loginStatus",error.message);}}
function showDashboard(){el("loginArea").classList.add("hidden");el("uploadArea").classList.remove("hidden");el("loggedEmail").textContent=currentUser.email;}
function logout(){accessToken=null;currentUser=null;sessionStorage.removeItem("smoke_access_token");sessionStorage.removeItem("smoke_user");el("loginArea").classList.remove("hidden");el("uploadArea").classList.add("hidden");message("loginStatus","You have logged out.");}
async function restoreSession(){try{const token=sessionStorage.getItem("smoke_access_token");if(!token)return;accessToken=token;const user=await api("auth/v1/user");if(!user||String(user.email).toLowerCase()!==ADMIN_EMAIL.toLowerCase()){logout();return;}currentUser=user;showDashboard();}catch{logout();}}
async function uploadFile(bucket,file,path){const response=await fetch("/sb/storage/v1/object/"+bucket+"/"+path.split("/").map(encodeURIComponent).join("/"),{method:"POST",headers:{Authorization:"Bearer "+accessToken,"Content-Type":file.type||"application/octet-stream","x-upsert":"false"},body:file});const raw=await response.text();let data;try{data=raw?JSON.parse(raw):null;}catch{data=raw;}if(!response.ok)throw new Error(data&&(data.message||data.error)||"File upload failed ("+response.status+")");return data;}
async function publishSong(){
  const title=el("songTitle").value.trim(),artistName=el("artistName").value.trim(),description=el("songDescription").value.trim(),audio=el("audioFile").files[0],cover=el("coverFile").files[0];
  if(!title||!artistName||!audio||!cover){message("uploadStatus","Please enter the song details and select both files.");return;}
  if(audio.size>20*1024*1024){message("uploadStatus","The MP3 file must not exceed 20 MB.");return;}
  if(cover.size>5*1024*1024){message("uploadStatus","The cover artwork must not exceed 5 MB.");return;}
  if(!audio.name.toLowerCase().endsWith(".mp3")){message("uploadStatus","Please select an MP3 audio file.");return;}
  if(!cover.type.startsWith("image/")){message("uploadStatus","Please select a valid image for the artwork.");return;}
  if(!currentUser||!accessToken){message("uploadStatus","Please log in again.");return;}
  const button=el("uploadButton");button.disabled=true;let audioPath=null,coverPath=null;
  try{
    message("uploadStatus","Checking artist account...");
    const artists=await api("rest/v1/artists?select=id&user_id=eq."+encodeURIComponent(currentUser.id)+"&status=eq.approved&limit=1");
    if(!Array.isArray(artists)||!artists.length)throw new Error("Your account needs an approved artist profile in the artists table.");
    const artistId=artists[0].id,stamp=Date.now();
    audioPath=currentUser.id+"/"+stamp+"-"+audio.name.replace(/[^a-zA-Z0-9._-]/g,"-");
    coverPath=currentUser.id+"/"+stamp+"-"+cover.name.replace(/[^a-zA-Z0-9._-]/g,"-");
    message("uploadStatus","Uploading MP3...");await uploadFile("music-files",audio,audioPath);
    message("uploadStatus","Uploading artwork...");await uploadFile("cover-art",cover,coverPath);
    message("uploadStatus","Publishing song...");
    await api("rest/v1/tracks",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify({title,description:artistName+(description?" — "+description:""),price_zmw:0,audio_path:audioPath,cover_path:coverPath,artist_id:artistId,status:"published"})});
    message("uploadStatus","Song published successfully!");
    el("songTitle").value="";el("artistName").value="";el("songDescription").value="";el("audioFile").value="";el("coverFile").value="";
    await loadCatalogue();
  }catch(error){message("uploadStatus",error.message||"Upload failed.");}
  finally{button.disabled=false;}
}
function openAdmin(){el("adminPanel").classList.toggle("hidden");if(!el("adminPanel").classList.contains("hidden"))el("adminPanel").scrollIntoView({behavior:"smooth"});el("mobileNav").classList.remove("open");el("menuToggle").setAttribute("aria-expanded","false");}
el("adminButton").addEventListener("click",openAdmin);el("mobileAdminButton").addEventListener("click",openAdmin);el("heroAdminButton").addEventListener("click",openAdmin);
el("exploreButton").addEventListener("click",()=>el("music").scrollIntoView({behavior:"smooth"}));
el("menuToggle").addEventListener("click",()=>{const open=el("mobileNav").classList.toggle("open");el("menuToggle").setAttribute("aria-expanded",String(open));});
el("mobileNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{el("mobileNav").classList.remove("open");el("menuToggle").setAttribute("aria-expanded","false");}));
function applyTheme(theme){document.documentElement.dataset.theme=theme;el("themeToggle").textContent=theme==="dark"?"☀":"☾";el("themeToggle").title=theme==="dark"?"Switch to light mode":"Switch to dark mode";el("themeToggle").setAttribute("aria-label",el("themeToggle").title);}
let savedTheme="dark";try{savedTheme=localStorage.getItem("smoke_theme")||"dark";}catch{}applyTheme(savedTheme);
el("themeToggle").addEventListener("click",()=>{const next=document.documentElement.dataset.theme==="dark"?"light":"dark";applyTheme(next);try{localStorage.setItem("smoke_theme",next);}catch{}});
el("loginButton").addEventListener("click",login);el("logoutButton").addEventListener("click",logout);el("uploadButton").addEventListener("click",publishSong);
el("searchInput").addEventListener("input",renderMusic);el("sortSelect").addEventListener("change",renderMusic);
el("previousSong").addEventListener("click",()=>playAdjacent(-1));el("nextSong").addEventListener("click",()=>playAdjacent(1));el("closePlayer").addEventListener("click",closePlayer);
el("playPause").addEventListener("click",()=>{const a=el("audioPlayer");if(!a.src){if(allTracks.length)playTrack(allTracks[0]);return;}if(a.paused)a.play().catch(e=>message("playerStatus",e.message));else a.pause();});
el("audioPlayer").addEventListener("play",()=>{showPlayer();el("playPause").textContent="Ⅱ";message("playerStatus","Now playing");});
el("audioPlayer").addEventListener("pause",()=>{el("playPause").textContent="▶";if(currentTrack)message("playerStatus","Paused");});
el("audioPlayer").addEventListener("ended",()=>playAdjacent(1));
el("audioPlayer").addEventListener("timeupdate",()=>{const a=el("audioPlayer");el("currentTime").textContent=formatTime(a.currentTime);el("duration").textContent=formatTime(a.duration);if(Number.isFinite(a.duration)&&a.duration>0)el("progressBar").value=a.currentTime/a.duration*100;});
el("progressBar").addEventListener("input",()=>{const a=el("audioPlayer");if(Number.isFinite(a.duration)&&a.duration>0)a.currentTime=Number(el("progressBar").value)/100*a.duration;});
el("volume").addEventListener("input",()=>{el("audioPlayer").volume=Number(el("volume").value);});
el("audioPlayer").volume=0.8;
restoreSession();loadCatalogue();
</script>
</body>
</html>`;

    return new Response(page, {
      headers: {
        "Content-Type": "text/html; charset=UTF-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
