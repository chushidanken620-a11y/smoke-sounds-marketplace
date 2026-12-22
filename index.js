
export default {
  async fetch(request, env) {
    const supabaseUrl = String(env.SUPABASE_URL || "").trim().replace(/\/+$/, "");
    const supabaseKey = String(env.SUPABASE_PUBLISHABLE_KEY || "").trim();
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      let supabaseResponse = null;

      if (supabaseUrl && supabaseKey) {
        try {
          const response = await fetch(supabaseUrl + "/rest/v1/", {
            headers: { apikey: supabaseKey }
          });
          supabaseResponse = response.status;
        } catch {
          supabaseResponse = "unreachable";
        }
      }

      return Response.json({
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
        urlExists: Boolean(supabaseUrl),
        keyExists: Boolean(supabaseKey),
        urlLength: supabaseUrl.length,
        keyLength: supabaseKey.length,
        supabaseResponse
      });
    }

    if (url.pathname.startsWith("/sb/")) {
      if (!supabaseUrl || !supabaseKey) {
        return Response.json({ error: "Supabase configuration is missing." }, { status: 500 });
      }

      const destination = supabaseUrl + url.pathname.slice(3) + url.search;
      const headers = new Headers(request.headers);

      headers.set("apikey", supabaseKey);

      if (!headers.has("authorization")) {
        headers.set("authorization", "Bearer " + supabaseKey);
      }

      headers.delete("host");

      try {
        const upstream = await fetch(destination, {
          method: request.method,
          headers,
          body: ["GET", "HEAD"].includes(request.method) ? undefined : request.body
        });

        const responseHeaders = new Headers(upstream.headers);
        responseHeaders.set("Access-Control-Allow-Origin", "*");
        responseHeaders.set("Access-Control-Allow-Headers", "*");
        responseHeaders.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");

        return new Response(upstream.body, {
          status: upstream.status,
          headers: responseHeaders
        });
      } catch {
        return Response.json({ error: "Could not connect to Supabase." }, { status: 502 });
      }
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Headers": "*",
          "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS"
        }
      });
    }

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#090909">
<title>Smoke Sounds | Music Marketplace</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#090909;color:#f5f5f5;font-family:Arial,sans-serif;padding-bottom:115px}
header{padding:22px 6%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #292929}
.logo{font-size:23px;font-weight:900;color:#e8bd53;letter-spacing:1px}
button{background:#d9aa37;color:#111;border:0;padding:12px 17px;border-radius:7px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5;cursor:not-allowed}
main{max-width:1100px;margin:auto;padding:25px 5%}
.hero{padding:35px 0 25px}
.hero h1{font-size:clamp(30px,6vw,52px);margin:0 0 12px}
.gold{color:#e8bd53}
.muted{color:#999;line-height:1.6}
.tools{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}
input,textarea,select{width:100%;padding:13px;background:#171717;color:white;border:1px solid #333;border-radius:7px;margin:7px 0 14px}
.tools input{flex:1;min-width:180px}
.tools select{width:auto;min-width:130px}
.music-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px}
.track{background:#151515;border:1px solid #292929;border-radius:12px;overflow:hidden}
.cover{height:190px;background:#222;display:flex;align-items:center;justify-content:center;color:#d9aa37;font-size:35px;overflow:hidden}
.cover img{width:100%;height:100%;object-fit:cover}
.track-info{padding:15px}
.track-info h3{margin:0 0 7px;font-size:18px}
.track-info p{color:#999;font-size:13px;min-height:18px}
.track-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:13px}
.track-actions button{flex:1}
.secondary{background:#292929;color:#eee}
.price{color:#e8bd53;font-weight:bold}
.panel{background:#151515;border:1px solid #292929;padding:20px;border-radius:12px;margin-top:25px}
.panel h2{margin-top:0}
.hidden{display:none!important}
.status{font-size:13px;color:#e8bd53;margin:8px 0;min-height:18px}
footer{text-align:center;color:#777;padding:35px 15px;font-size:13px}
.player{position:fixed;bottom:0;left:0;right:0;background:#171717;border-top:1px solid #383838;padding:12px 5%;z-index:10}
.player-top{display:flex;align-items:center;gap:12px;max-width:1100px;margin:auto}
.player-title{flex:1;min-width:0}
.player-title strong{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.player-title small{color:#999}
.player-controls{display:flex;align-items:center;gap:8px}
.player-controls button{padding:9px 13px}
.progress{width:100%;max-width:1100px;margin:9px auto 0;display:flex;align-items:center;gap:10px;font-size:11px;color:#aaa}
.progress input{padding:0;margin:0;accent-color:#d9aa37}
#volume{max-width:90px}
@media(max-width:520px){header{padding:17px 5%}.logo{font-size:19px}.player{padding:10px 3%}.player-top{gap:7px}.player-controls{gap:4px}.player-controls button{padding:9px}.player-title{max-width:120px}#volume{display:none}}
</style>
</head>
<body>
<header>
  <div class="logo">SMOKE SOUNDS</div>
  <button id="adminButton">Admin Login</button>
</header>

<main>
  <section class="hero">
    <h1>Discover your next <span class="gold">sound.</span></h1>
    <p class="muted">Discover music available on Smoke Sounds. Listen, explore and support the artists.</p>
  </section>

  <section>
    <h2>Latest Music</h2>
    <p class="muted">Discover music available on Smoke Sounds.</p>
    <div class="tools">
      <input id="searchInput" placeholder="Search songs or artists...">
      <select id="sortSelect">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="price-low">Price: Low to high</option>
        <option value="price-high">Price: High to low</option>
      </select>
    </div>
    <div id="musicGrid" class="music-grid">
      <p class="muted">Loading music...</p>
    </div>
    <p id="catalogueStatus" class="status"></p>
  </section>

  <section id="adminPanel" class="panel hidden">
    <h2>Administrator Dashboard</h2>
    <p class="muted">Upload music to publish it automatically on Smoke Sounds.</p>

    <div id="loginArea">
      <label>Email address</label>
      <input id="emailInput" type="email" placeholder="Email address">
      <label>Password</label>
      <input id="passwordInput" type="password" placeholder="Password">
      <button id="loginButton">Login</button>
    </div>

    <div id="uploadArea" class="hidden">
      <p class="muted">Logged in as <span id="loggedEmail"></span></p>
      <button id="logoutButton" class="secondary">Logout</button>
      <hr style="border-color:#333;margin:20px 0">

      <h3>Upload a song</h3>
      <label>Song title</label>
      <input id="songTitle" placeholder="Enter song title">

      <label>Artist name</label>
      <input id="artistName" placeholder="Enter artist name">

      <label>Description</label>
      <textarea id="songDescription" rows="3" placeholder="Tell listeners about this song"></textarea>

      <label>Song price (ZMW)</label>
      <input id="songPrice" type="number" min="5" step="1" value="5">

      <label>MP3 audio file (maximum 20 MB)</label>
      <input id="audioFile" type="file" accept="audio/mpeg,audio/mp3,.mp3">

      <label>Cover artwork (maximum 5 MB)</label>
      <input id="coverFile" type="file" accept="image/*">

      <button id="uploadButton">Upload and Publish</button>
      <p id="uploadStatus" class="status"></p>
    </div>
    <p id="loginStatus" class="status"></p>
  </section>
</main>

<footer>
  © 2026 Smoke Sounds. All rights reserved.
</footer>

<div class="player">
  <div class="player-top">
    <div class="player-title">
      <strong id="playerSong">Select a song</strong>
      <small id="playerStatus">Smoke Sounds Player</small>
    </div>
    <div class="player-controls">
      <button id="previousSong" class="secondary" aria-label="Previous song">|◀</button>
      <button id="playPause" aria-label="Play or pause">▶</button>
      <button id="nextSong" class="secondary" aria-label="Next song">▶|</button>
    </div>
    <input id="volume" type="range" min="0" max="1" step="0.05" value="0.8">
  </div>
  <div class="progress">
    <span id="currentTime">0:00</span>
    <input id="progressBar" type="range" min="0" max="100" value="0">
    <span id="duration">0:00</span>
  </div>
  <audio id="audioPlayer"></audio>
</div>

<script>
const ADMIN_EMAIL = "chushidanken620@gmail.com";
const el = id => document.getElementById(id);

let accessToken = null;
let currentUser = null;
let allTracks = [];
let currentTrack = null;

function message(id, text) {
  el(id).textContent = text || "";
}

async function api(path, options) {
  options = options || {};
  const headers = new Headers(options.headers || {});
  if (accessToken) headers.set("Authorization", "Bearer " + accessToken);
  if (options.body && !(options.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch("/sb/" + path.replace(/^\\//, ""), {
    ...options,
    headers
  });

  const text = await response.text();
  let data;
  try { data = text ? JSON.parse(text) : null; }
  catch { data = text; }

  if (!response.ok) {
    const error = data && (data.message || data.error_description || data.error)
      ? (data.message || data.error_description || data.error)
      : "Request failed (" + response.status + ")";
    throw new Error(error);
  }

  return data;
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return mins + ":" + String(secs).padStart(2, "0");
}

function coverUrl(path) {
  if (!path) return "";
  return "https://pbxtqmiffrjrcaxleubh.supabase.co/storage/v1/object/public/cover-art/" +
    path.split("/").map(encodeURIComponent).join("/");
}

async function getAudioUrl(path) {
  const result = await api(
    "storage/v1/object/sign/music-files/" +
    path.split("/").map(encodeURIComponent).join("/"),
    {
      method: "POST",
      body: JSON.stringify({ expiresIn: 3600 })
    }
  );

  if (!result || !result.signedURL) {
    throw new Error("Could not create a song playback link.");
  }

  if (result.signedURL.startsWith("http")) return result.signedURL;

  return "https://pbxtqmiffrjrcaxleubh.supabase.co/storage/v1" +
    (result.signedURL.startsWith("/") ? result.signedURL : "/" + result.signedURL);
}

function renderMusic() {
  const grid = el("musicGrid");
  const search = el("searchInput").value.trim().toLowerCase();
  const sort = el("sortSelect").value;

  let tracks = allTracks.filter(track => {
    const text = [
      track.title,
      track.description
    ].join(" ").toLowerCase();

    return text.includes(search);
  });

  tracks.sort((a, b) => {
    if (sort === "oldest") return new Date(a.created_at) - new Date(b.created_at);
    if (sort === "price-low") return Number(a.price_zmw || 0) - Number(b.price_zmw || 0);
    if (sort === "price-high") return Number(b.price_zmw || 0) - Number(a.price_zmw || 0);
    return new Date(b.created_at) - new Date(a.created_at);
  });

  if (!tracks.length) {
    grid.innerHTML = '<p class="muted">No music published yet. Check back soon!</p>';
    return;
  }

  grid.innerHTML = tracks.map(track => {
    const cover = coverUrl(track.cover_path);
    const artist = track.description || "Smoke Sounds artist";

    return '<article class="track">' +
      '<div class="cover">' +
      (cover ? '<img src="' + escapeHtml(cover) + '" alt="Song artwork">' : "♪") +
      '</div>' +
      '<div class="track-info">' +
      '<h3>' + escapeHtml(track.title) + '</h3>' +
      '<p>' + escapeHtml(artist) + '</p>' +
      '<div class="price">K' + Number(track.price_zmw || 0).toFixed(2) + '</div>' +
      '<div class="track-actions">' +
      '<button data-play="' + escapeHtml(track.id) + '">Play Song</button>' +
      '<button class="secondary" data-buy="' + escapeHtml(track.id) + '">Buy / Download</button>' +
      '</div></div></article>';
  }).join("");

  grid.querySelectorAll("[data-play]").forEach(button => {
    button.addEventListener("click", () => {
      const track = allTracks.find(item => String(item.id) === button.dataset.play);
      if (track) playTrack(track);
    });
  });

  grid.querySelectorAll("[data-buy]").forEach(button => {
    button.addEventListener("click", () => {
      alert("Secure payments are coming soon. Song purchases and downloads are not active yet.");
    });
  });
}

async function loadCatalogue() {
  message("catalogueStatus", "Loading music...");

  try {
    const tracks = await api(
      "rest/v1/tracks?select=*&status=eq.published&order=created_at.desc"
    );

    allTracks = Array.isArray(tracks) ? tracks : [];
    renderMusic();
    message("catalogueStatus", "");
  } catch (error) {
    el("musicGrid").innerHTML = '<p class="muted">Could not load music: ' +
      escapeHtml(error.message) + '</p>';
    message("catalogueStatus", "Check your Supabase connection and tracks table.");
  }
}

async function playTrack(track) {
  try {
    currentTrack = track;
    el("playerSong").textContent = track.title || "Untitled song";
    message("playerStatus", "Loading song...");
    el("audioPlayer").pause();

    const audioUrl = await getAudioUrl(track.audio_path);
    el("audioPlayer").src = audioUrl;
    await el("audioPlayer").play();
  } catch (error) {
    message("playerStatus", error.message || "Unable to play this song.");
  }
}

function playAdjacent(direction) {
  if (!allTracks.length) return;

  let index = -1;

  if (currentTrack) {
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
});

el("audioPlayer").addEventListener("pause", () => {
  el("playPause").textContent = "▶";
  if (currentTrack) message("playerStatus", "Paused");
});

el("audioPlayer").addEventListener("ended", () => {
  playAdjacent(1);
});

el("playPause").onclick = () => {
  const audio = el("audioPlayer");

  if (!audio.src) {
    if (allTracks.length) playTrack(allTracks[0]);
    return;
  }

  if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
};

el("audioPlayer").addEventListener("timeupdate", () => {
  const audio = el("audioPlayer");
  el("currentTime").textContent = formatTime(audio.currentTime);
  el("duration").textContent = formatTime(audio.duration);

  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    el("progressBar").value = (audio.currentTime / audio.duration) * 100;
  }
});

el("progressBar").addEventListener("input", () => {
  const audio = el("audioPlayer");
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (Number(el("progressBar").value) / 100) * audio.duration;
  }
});

el("volume").addEventListener("input", () => {
  el("audioPlayer").volume = Number(el("volume").value);
});

async function login() {
  message("loginStatus", "Signing in...");

  try {
    const email = el("emailInput").value.trim();
    const password = el("passwordInput").value;

    const result = await api("auth/v1/token?grant_type=password", {
      method: "POST",
      body: JSON.stringify({ email, password })
    });

    if (!result || !result.access_token || !result.user) {
      throw new Error("Login did not return a valid session.");
    }

    if (String(result.user.email).toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      throw new Error("This account is not authorised to access the administrator dashboard.");
    }

    accessToken = result.access_token;
    currentUser = result.user;

    sessionStorage.setItem("smoke_access_token", accessToken);
    sessionStorage.setItem("smoke_user", JSON.stringify(currentUser));

    showDashboard();
    message("loginStatus", "Login successful.");
  } catch (error) {
    accessToken = null;
    currentUser = null;
    message("loginStatus", error.message);
  }
}

function showDashboard() {
  el("loginArea").classList.add("hidden");
  el("uploadArea").classList.remove("hidden");
  el("loggedEmail").textContent = currentUser.email;
}

function logout() {
  accessToken = null;
  currentUser = null;
  sessionStorage.removeItem("smoke_access_token");
  sessionStorage.removeItem("smoke_user");
  el("loginArea").classList.remove("hidden");
  el("uploadArea").classList.add("hidden");
  message("loginStatus", "You have logged out.");
}

async function uploadFile(bucket, file, path, contentType) {
  const response = await fetch(
    "/sb/storage/v1/object/" + bucket + "/" +
    path.split("/").map(encodeURIComponent).join("/"),
    {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + accessToken,
        "Content-Type": contentType || file.type || "application/octet-stream",
        "x-upsert": "false"
      },
      body: file
    }
  );

  const text = await response.text();
  let data;

  try { data = text ? JSON.parse(text) : null; }
  catch { data = text; }

  if (!response.ok) {
    throw new Error(data && (data.message || data.error) ?
      (data.message || data.error) : "File upload failed (" + response.status + ")");
  }

  return data;
}

async function publishSong() {
  const title = el("songTitle").value.trim();
  const artistName = el("artistName").value.trim();
  const description = el("songDescription").value.trim();
  const price = Number(el("songPrice").value);
  const audio = el("audioFile").files[0];
  const cover = el("coverFile").files[0];

  if (!title || !artistName || !audio || !cover) {
    message("uploadStatus", "Please enter the song details and select both files.");
    return;
  }

  if (price < 5 || !Number.isFinite(price)) {
    message("uploadStatus", "The minimum song price is K5.");
    return;
  }

  if (audio.size > 20 * 1024 * 1024) {
    message("uploadStatus", "The MP3 file must not exceed 20 MB.");
    return;
  }

  if (cover.size > 5 * 1024 * 1024) {
    message("uploadStatus", "The cover artwork must not exceed 5 MB.");
    return;
  }

  if (!audio.name.toLowerCase().endsWith(".mp3")) {
    message("uploadStatus", "Please select an MP3 audio file.");
    return;
  }

  const button = el("uploadButton");
  button.disabled = true;
  message("uploadStatus", "Uploading song...");

  try {
    
const artistRows = await api(
  "rest/v1/artists?select=id&user_id=eq." +
  encodeURIComponent(currentUser.id) + "&status=eq.approved&limit=1"
);

if (!Array.isArray(artistRows) || !artistRows.length) {
  throw new Error("Your administrator account needs an approved artist profile in the artists table.");
}

const artistId = artistRows[0].id;
const safeName = Date.now() + "-" + audio.name.replace(/[^a-zA-Z0-9._-]/g, "-");
const audioPath = currentUser.id + "/" + safeName;
const coverPath = currentUser.id + "/" + Date.now() + "-" +
  cover.name.replace(/[^a-zA-Z0-9._-]/g, "-");

message("uploadStatus", "Uploading audio...");
await uploadFile("music-files", audio, audioPath, "audio/mpeg");

message("uploadStatus", "Uploading artwork...");
await uploadFile("cover-art", cover, coverPath, cover.type || "image/jpeg");

message("uploadStatus", "Publishing song...");

await api("rest/v1/tracks", {
  method: "POST",
  headers: { "Prefer": "return=minimal" },
  body: JSON.stringify({
    title: title,
    description: artistName + (description ? " — " + description : ""),
    price_zmw: price,
    audio_path: audioPath,
    cover_path: coverPath,
    status: "published",
    artist_id: artistId
  })
});

message("uploadStatus", "Success! Your song has been published.");
el("songTitle").value = "";
el("artistName").value = "";
el("songDescription").value = "";
el("songPrice").value = "5";
el("audioFile").value = "";
el("coverFile").value = "";

await loadCatalogue();

} catch (error) {
  message("uploadStatus", "Upload failed: " + error.message);
} finally {
  button.disabled = false;
}
}

el("adminButton").onclick = () => {
  el("adminPanel").classList.toggle("hidden");
  el("adminPanel").scrollIntoView({ behavior: "smooth", block: "start" });
};

el("loginButton").onclick = login;
el("logoutButton").onclick = logout;
el("uploadButton").onclick = publishSong;
el("searchInput").addEventListener("input", renderMusic);
el("sortSelect").addEventListener("change", renderMusic);

async function restoreSession() {
  const savedToken = sessionStorage.getItem("smoke_access_token");
  const savedUser = sessionStorage.getItem("smoke_user");

  if (!savedToken || !savedUser) return;

  try {
    const user = JSON.parse(savedUser);
    const response = await fetch("/sb/auth/v1/user", {
      headers: {
        "Authorization": "Bearer " + savedToken
      }
    });

    if (!response.ok) throw new Error("Session expired.");

    const verifiedUser = await response.json();

    if (String(verifiedUser.email).toLowerCase() !== ADMIN_EMAIL.toLowerCase()) {
      throw new Error("Not authorised.");
    }

    accessToken = savedToken;
    currentUser = user;
    showDashboard();
  } catch {
    logout();
  }
}

el("audioPlayer").volume = 0.8;

restoreSession();
loadCatalogue();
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

      "rest/v1/artists?select=id&user_id=eq." +
      encodeURIComponent(currentUser.id) + "&status=eq.approved&limit=1"
    );

    if (!Array.isArray(artistRows) || !artistRows.length) {
      throw new Error("Your administrator account needs an approved artist profile in the artists table.");
    }

    const artistId = artistRows[0].id;
    const safeName = Date.now() + "-" + audio.name.replace(/[^a-zA-Z0-9._-]/g, "-");
    const audioPath = currentUser.id + "/" + safeName;
    c
