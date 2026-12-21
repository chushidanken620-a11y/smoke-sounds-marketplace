
export default {
  async fetch(request, env) {
    const supabaseUrl = (env.SUPABASE_URL || "").replace(/\/$/, "");
    const supabaseKey = env.SUPABASE_PUBLISHABLE_KEY || "";
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey)
      });
    }

    if (!supabaseUrl || !supabaseKey) {
      return new Response("Smoke Sounds configuration is incomplete.", { status: 500 });
    }

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101010">
<title>Smoke Sounds | Zambian Music Marketplace</title>
<meta name="description" content="Discover Zambian music and support independent artists.">
<style>
:root{--gold:#e5b84b;--bg:#101010;--panel:#1b1b1b;--muted:#aaa}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:#fff;font-family:Arial,sans-serif}
header{padding:18px 6%;display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:1px solid #292929}
.logo{font-size:23px;font-weight:900}.logo span,.gold{color:var(--gold)}
nav{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
nav a{color:#fff;text-decoration:none;font-size:14px}
button{background:var(--gold);color:#111;border:0;border-radius:7px;padding:12px 17px;font-weight:bold;cursor:pointer}
button.secondary{background:transparent;border:1px solid var(--gold);color:var(--gold)}
button:disabled{opacity:.5;cursor:wait}
.hero{padding:75px 8%;text-align:center;background:radial-gradient(ellipse at top,#493713 0%,#17140e 35%,#101010 75%)}
.tag{color:var(--gold);letter-spacing:3px;font-size:12px;font-weight:bold}
.hero h1{font-size:clamp(38px,7vw,76px);margin:22px 0;line-height:1.05}
.hero h1 span{color:var(--gold)}
.hero p{color:#c5c5c5;max-width:600px;margin:0 auto 28px;line-height:1.7}
section{padding:48px 7%}.section-title{font-size:28px;margin-bottom:10px}
.section-subtitle,.muted{color:var(--muted);line-height:1.6}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px}
.card,.panel,.track{background:var(--panel);padding:22px;border:1px solid #303030;border-radius:12px}
.card h3{color:var(--gold)}.panel{max-width:850px;margin:20px auto}
input,textarea{display:block;width:100%;padding:13px;margin:10px 0 17px;border:1px solid #444;border-radius:7px;background:#111;color:#fff;font:inherit}
input[type=file]{font-size:13px}textarea{min-height:90px;resize:vertical}
label{color:#ddd;font-size:13px}.hidden{display:none!important}
.notice{padding:13px;margin:13px 0;border-radius:7px;background:#302817;color:var(--gold);line-height:1.5;overflow-wrap:anywhere}
.track{padding:17px}.track p{color:var(--muted)}
.track img{width:100%;max-height:180px;object-fit:cover;border-radius:8px;margin-bottom:10px}
.track-status{font-size:12px;color:var(--gold);text-transform:uppercase}
.stat{font-size:26px;font-weight:bold;color:var(--gold)}
hr{border:0;border-top:1px solid #333;margin:25px 0}
footer{text-align:center;padding:30px;color:#888;border-top:1px solid #292929}
.small{font-size:12px;color:#999;line-height:1.5}.empty{color:var(--muted)}
@media(max-width:600px){header{padding:15px 4%;align-items:flex-start}nav{gap:9px}nav a{font-size:12px}.hero{padding:55px 5%}section{padding:35px 5%}.panel{padding:17px}}
</style>
</head>
<body>
<header>
  <div class="logo">SMOKE <span>SOUNDS</span></div>
  <nav>
    <a href="#music">Music</a>
    <a href="#artists">Artists</a>
    <button id="accountButton" onclick="showAuth()">Join</button>
  </nav>
</header>

<div class="hero">
  <div class="tag">THE HOME OF ZAMBIAN MUSIC</div>
  <h1>Discover Music.<br><span>Support Artists.</span></h1>
  <p>Your music, your price, your platform. Discover amazing Zambian talent and support artists through Smoke Sounds.</p>
  <button onclick="document.getElementById('music').scrollIntoView({behavior:'smooth'})">Explore Music</button>
  <button class="secondary" onclick="showAuth()">Join Smoke Sounds</button>
</div>

<section id="music">
  <h2 class="section-title">Explore the Music</h2>
  <p class="section-subtitle">Discover your next favourite sound.</p>
  <div id="catalogue" class="cards">
    <div class="card"><h3>Music coming soon</h3><p>Our artists are getting ready to bring you their music.</p></div>
  </div>
</section>

<section id="artists">
  <h2 class="section-title">For the Artists</h2>
  <p class="section-subtitle">Your talent deserves a platform.</p>
  <div class="cards">
    <div class="card"><h3>Upload your music</h3><p>Share your songs with listeners across Zambia and beyond.</p></div>
    <div class="card"><h3>Set your price</h3><p>Choose your own song price, starting from K5.</p></div>
    <div class="card"><h3>Earn from your music</h3><p>The planned revenue model gives artists 90% and Smoke Sounds 10% of eligible sales.</p></div>
  </div>
  <div style="text-align:center;margin-top:25px"><button onclick="showAuth()">Become an Artist</button></div>
</section>

<section id="authSection" class="hidden">
<div class="panel">
  <h2 class="gold">Join Smoke Sounds</h2>
  <p class="muted">Create an account or sign in.</p>
  <div id="authMessage" class="notice hidden"></div>
  <div id="authForms">
    <div id="signupForm">
      <h3>Create an account</h3>
      <form id="register">
        <label>Your name</label>
        <input id="displayName" required placeholder="Your full name">
        <label>Email address</label>
        <input id="signupEmail" type="email" required placeholder="Email address">
        <label>Password</label>
        <input id="signupPassword" type="password" minlength="6" required placeholder="At least 6 characters">
        <button type="submit">Create account</button>
      </form>
      <p class="muted">Already registered? <a href="#" class="gold" onclick="switchForm('login');return false">Sign in</a></p>
    </div>

    <div id="loginForm" class="hidden">
      <h3>Welcome back</h3>
      <form id="login">
        <label>Email address</label>
        <input id="loginEmail" type="email" required placeholder="Email address">
        <label>Password</label>
        <input id="loginPassword" type="password" required placeholder="Password">
        <button type="submit">Sign in</button>
      </form>
      <p class="muted">New here? <a href="#" class="gold" onclick="switchForm('signup');return false">Create an account</a></p>
    </div>
  </div>

  <div id="userArea" class="hidden">
    <h3 id="welcomeMessage"></h3>
    <p class="muted">Your Smoke Sounds account is active.</p>
    <div id="artistApplication">
      <hr>
      <h3>Become an artist</h3>
      <p class="muted">Apply for an artist profile. Applications require approval.</p>
      <form id="artistForm">
        <label>Artist or stage name</label>
        <input id="stageName" required placeholder="Your stage name">
        <label>Short artist biography</label>
        <textarea id="artistBio" placeholder="Tell listeners about yourself"></textarea>
        <button type="submit">Submit artist application</button>
      </form>
    </div>

    <div id="artistDashboard" class="hidden">
      <hr>
      <h2 class="gold">Artist Dashboard</h2>
      <p id="artistWelcome" class="muted"></p>
      <div class="cards">
        <div class="card"><p class="muted">Songs uploaded</p><div class="stat" id="songCount">0</div></div>
        <div class="card"><p class="muted">Recorded artist earnings</p><div class="stat" id="earningsTotal">K0.00</div></div>
      </div>
      <p class="small">Earnings show recorded entries only. Payment processing and artist payouts are not active yet.</p>
      <hr>
      <h3>Upload new music</h3>
      <div id="uploadMessage" class="notice hidden"></div>
      <form id="uploadForm">
        <label>Song title</label>
        <input id="songTitle" required maxlength="120" placeholder="Enter song title">
        <label>Song description</label>
        <textarea id="songDescription" placeholder="Tell listeners about this song"></textarea>
        <label>Song price (minimum K5)</label>
        <input id="songPrice" type="number" min="5" step="0.01" value="5" required>
        <label>MP3 audio file (maximum 20 MB)</label>
        <input id="audioFile" type="file" accept=".mp3,audio/mpeg" required>
        <label>Cover artwork (maximum 5 MB)</label>
        <input id="coverFile" type="file" accept="image/jpeg,image/png,image/webp" required>
        <button id="uploadButton" type="submit">Upload song</button>
        <p class="small">Your song will be submitted for review before it appears in the public catalogue.</p>
      </form>
      <hr>
      <h3>My Music</h3>
      <div id="myTracks" class="cards"><p class="muted">Your uploaded songs will appear here.</p></div>
    </div>

    <hr>
    <button class="secondary" onclick="logout()">Sign out</button>
  </div>
</div>
</section>

<footer>
  <div class="logo">SMOKE <span>SOUNDS</span></div>
  <p>Zambian Music Marketplace</p>
  <p>© 2026 Smoke Sounds. All rights reserved.</p>
</footer>

<script>
const SUPABASE_URL = __SUPABASE_URL__;
const SUPABASE_KEY = __SUPABASE_KEY__;

let accessToken = sessionStorage.getItem("ss_access_token") || "";
let currentUser = null;
let currentArtist = null;
const messageBox = document.getElementById("authMessage");

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.classList.remove("hidden");
}
function hideMessage() {
  messageBox.textContent = "";
  messageBox.classList.add("hidden");
}
function showUploadMessage(message) {
  const box = document.getElementById("uploadMessage");
  box.textContent = message;
  box.classList.remove("hidden");
}
function showAuth() {
  document.getElementById("authSection").classList.remove("hidden");
  document.getElementById("authSection").scrollIntoView({behavior:"smooth"});
}
function switchForm(type) {
  hideMessage();
  document.getElementById("signupForm").classList.toggle("hidden", type !== "signup");
  document.getElementById("loginForm").classList.toggle("hidden", type !== "login");
}

async function supabaseRequest(path, method, body, token) {
  const options = {
    method:method,
    headers:{
      "apikey":SUPABASE_KEY,
      "Authorization":"Bearer " + (token || SUPABASE_KEY),
      "Content-Type":"application/json"
    }
  };
  if (body !== undefined && body !== null) options.body = JSON.stringify(body);

  const response = await fetch(SUPABASE_URL + path, options);
  const raw = await response.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; }
  catch(error) { data = {message:raw}; }

  if (!response.ok) {
    throw new Error(data.message || data.msg || data.error_description || data.error || "Request failed. Please try again.");
  }
  return data;
}

function setLoggedIn(user, token) {
  currentUser = user;
  accessToken = token;
  sessionStorage.setItem("ss_access_token", token);
  document.getElementById("authForms").classList.add("hidden");
  document.getElementById("userArea").classList.remove("hidden");
  document.getElementById("welcomeMessage").textContent =
    "Welcome, " + ((user.user_metadata && user.user_metadata.display_name) || user.email || "Listener") + "!";
  document.getElementById("accountButton").textContent = "My account";
  hideMessage();
  loadAccountArea();
}

document.getElementById("register").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;
  try {
    const data = await supabaseRequest("/auth/v1/signup", "POST", {
      email:document.getElementById("signupEmail").value.trim(),
      password:document.getElementById("signupPassword").value,
      data:{display_name:document.getElementById("displayName").value.trim()}
    });
    if (data.session && data.user) {
      setLoggedIn(data.user, data.session.access_token);
      showMessage("Your account has been created successfully!");
    } else {
      showMessage("Registration successful! Check your email to confirm your account, then sign in.");
      switchForm("login");
    }
  } catch(error) {
    showMessage(error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("login").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;
  try {
    const data = await supabaseRequest("/auth/v1/token?grant_type=password", "POST", {
      email:document.getElementById("loginEmail").value.trim(),
      password:document.getElementById("loginPassword").value
    });
    setLoggedIn(data.user, data.access_token);
    showMessage("You are signed in successfully!");
  } catch(error) {
    showMessage(error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("artistForm").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;
  try {
    await supabaseRequest("/rest/v1/artists", "POST", {
      user_id:currentUser.id,
      stage_name:document.getElementById("stageName").value.trim(),
      bio:document.getElementById("artistBio").value.trim(),
      status:"pending"
    }, accessToken);
    showMessage("Your artist application has been submitted and is awaiting approval.");
    this.reset();
    await loadAccountArea();
  } catch(error) {
    showMessage("Application could not be submitted: " + error.message);
  } finally {
    button.disabled = false;
  }
});

async function loadAccountArea() {
  if (!currentUser || !accessToken) return;
  const application = document.getElementById("artistApplication");
  const dashboard = document.getElementById("artistDashboard");
  application.classList.add("hidden");
  dashboard.classList.add("hidden");

  try {
    const artists = await supabaseRequest(
      "/rest/v1/artists?select=id,user_id,stage_name,status&user_id=eq." +
      encodeURIComponent(currentUser.id) + "&limit=1",
      "GET", null, accessToken
    );

    if (!artists || !artists.length) {
      currentArtist = null;
      application.classList.remove("hidden");
      return;
    }

    currentArtist = artists[0];
    if (currentArtist.status === "approved") {
      dashboard.classList.remove("hidden");
      document.getElementById("artistWelcome").textContent =
        "Welcome to your artist workspace, " + currentArtist.stage_name + ".";
      await loadMyTracks();
      await loadEarnings();
    } else {
      showMessage("Your artist application is currently " + currentArtist.status + ". Dashboard access requires approval.");
    }
  } catch(error) {
    showMessage("Could not load your artist profile: " + error.message);
  }
}

async function uploadStorageFile(bucket, path, file) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    SUPABASE_URL + "/storage/v1/object/" + bucket + "/" + encodedPath,
    {
      method:"POST",
      headers:{
        "apikey":SUPABASE_KEY,
        "Authorization":"Bearer " + accessToken,
        "Content-Type":file.type || "application/octet-stream",
        "x-upsert":"false"
      },
      body:file
    }
  );

  const raw = await response.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; }
  catch(error) { data = {message:raw}; }
  if (!response.ok) throw new Error(data.message || data.error || "File upload failed.");
  return data;
}

document.getElementById("uploadForm").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = document.getElementById("uploadButton");
  const title = document.getElementById("songTitle").value.trim();
  const description = document.getElementById("songDescription").value.trim();
  const price = Number(document.getElementById("songPrice").value);
  const audio = document.getElementById("audioFile").files[0];
  const cover = document.getElementById("coverFile").files[0];

  if (!currentArtist || currentArtist.status !== "approved") {
    showUploadMessage("Your artist account must be approved before uploading.");
    return;
  }
  if (!title || !audio || !cover) {
    showUploadMessage("Please complete the required fields and select both files.");
    return;
  }
  if (!Number.isFinite(price) || price < 5) {
    showUploadMessage("The minimum song price is K5.");
    return;
  }
  if (audio.size > 20 * 1024 * 1024 || !audio.name.toLowerCase().endsWith(".mp3")) {
    showUploadMessage("Please choose an MP3 file no larger than 20 MB.");
    return;
  }
  if (cover.size > 5 * 1024 * 1024 || !["image/jpeg","image/png","image/webp"].includes(cover.type)) {
    showUploadMessage("Artwork must be JPG, PNG or WEBP and no larger than 5 MB.");
    return;
  }

  button.disabled = true;
  showUploadMessage("Uploading your music and artwork. Please wait...");
  let audioUploaded = false;

  try {
    const folder = currentUser.id + "/" + crypto.randomUUID();
    const safeAudioName = audio.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const safeCoverName = cover.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const audioPath = folder + "/" + safeAudioName;
    const coverPath = folder + "/" + safeCoverName;

    await uploadStorageFile("music-files", audioPath, audio);
    audioUploaded = true;
    await uploadStorageFile("cover-art", coverPath, cover);

    await supabaseRequest("/rest/v1/tracks", "POST", {
      artist_id:currentArtist.id,
      title:title,
      description:description,
      price_zmw:price,
      audio_path:audioPath,
      cover_path:coverPath,
      status:"pending"
    }, accessToken);

    showUploadMessage("Upload successful! Your song is now awaiting review.");
    this.reset();
    await loadMyTracks();
  } catch(error) {
    let message = "Upload could not be completed: " + error.message;
    if (audioUploaded) message += " Your audio file may already be stored. Check My Music before trying again.";
    showUploadMessage(message);
  } finally {
    button.disabled = false;
  }
});

function publicCoverUrl(path) {
  if (!path) return "";
  return SUPABASE_URL + "/storage/v1/object/public/cover-art/" +
    path.split("/").map(encodeURIComponent).join("/");
}

async function loadMyTracks() {
  const container = document.getElementById("myTracks");
  container.replaceChildren();
  try {
    const tracks = await supabaseRequest(
      "/rest/v1/tracks?select=id,title,description,price_zmw,status,cover_path&artist_id=eq." +
      encodeURIComponent(currentArtist.id) + "&order=created_at.desc",
      "GET", null, accessToken
    );

    document.getElementById("songCount").textContent = String(tracks.length);
    if (!tracks.length) {
      container.innerHTML = '<p class="empty">You have not uploaded any songs yet.</p>';
      return;
    }

    tracks.forEach(function(track) {
      const card = document.createElement("div");
      card.className = "track";

      if (track.cover_path) {
        const img = document.createElement("img");
        img.src = publicCoverUrl(track.cover_path);
        img.alt = "Cover artwork";
        card.appendChild(img);
      }

      const title = document.createElement("h3");
      title.textContent = track.title;
      const price = document.createElement("p");
      price.textContent = "Price: K" + Number(track.price_zmw).toFixed(2);
      const status = document.createElement("div");
      status.className = "track-status";
      status.textContent = "Status: " + track.status;
      card.append(title, price, status);
      container.appendChild(card);
    });
  } catch(error) {
    container.textContent = "Could not load your songs: " + error.message;
  }
}

async function loadEarnings() {
  try {
    const rows = await supabaseRequest(
      "/rest/v1/earnings?select=amount_zmw&artist_id=eq." +
      encodeURIComponent(currentArtist.id) + scrollIntoView({behavior:"smooth"});
}
function switchForm(type) {
  hideMessage();
  document.getElementById("signupForm").classList.toggle("hidden", type !== "signup");
  document.getElementById("loginForm").classList.toggle("hidden", type !== "login");
}

async function supabaseRequest(path, method, body, token) {
  const options = {
    method:method,
    headers:{
      "apikey":SUPABASE_KEY,
      "Authorization":"Bearer " + (token || SUPABASE_KEY),
      "Content-Type":"application/json"
    }
  };

  if (body !== undefined && body !== null) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(SUPABASE_URL + path, options);
  const raw = await response.text();
  let data = {};

  try { data = raw ? JSON.parse(raw) : {}; }
  catch(error) { data = {message:raw}; }

  if (!response.ok) {
    throw new Error(data.message || data.msg || data.error_description || data.error || "Request failed. Please try again.");
  }
  return data;
}

function setLoggedIn(user, token) {
  currentUser = user;
  accessToken = token;
  sessionStorage.setItem("ss_access_token", token);

  document.getElementById("authForms").classList.add("hidden");
  document.getElementById("userArea").classList.remove("hidden");
  document.getElementById("welcomeMessage").textContent =
    "Welcome, " + ((user.user_metadata && user.user_metadata.display_name) || user.email || "Listener") + "!";

  document.getElementById("accountButton").textContent = "My account";
  hideMessage();
  loadAccountArea();
}

document.getElementById("register").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;

  try {
    const data = await supabaseRequest("/auth/v1/signup", "POST", {
      email:document.getElementById("signupEmail").value.trim(),
      password:document.getElementById("signupPassword").value,
      data:{display_name:document.getElementById("displayName").value.trim()}
    });

    if (data.session && data.user) {
      setLoggedIn(data.user, data.session.access_token);
      showMessage("Your account has been created successfully!");
    } else {
      showMessage("Registration successful! Check your email to confirm your account, then sign in.");
      switchForm("login");
    }
  } catch(error) {
    showMessage(error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("login").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;

  try {
    const data = await supabaseRequest("/auth/v1/token?grant_type=password", "POST", {
      email:document.getElementById("loginEmail").value.trim(),
      password:document.getElementById("loginPassword").value
    });
    setLoggedIn(data.user, data.access_token);
    showMessage("You are signed in successfully!");
  } catch(error) {
    showMessage(error.message);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("artistForm").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;

  try {
    await supabaseRequest("/rest/v1/artists", "POST", {
      user_id:currentUser.id,
      stage_name:document.getElementById("stageName").value.trim(),
      bio:document.getElementById("artistBio").value.trim(),
      status:"pending"
    }, accessToken);

    showMessage("Your artist application has been submitted and is awaiting approval.");
    this.reset();
    await loadAccountArea();
  } catch(error) {
    showMessage("Application could not be submitted: " + error.message);
  } finally {
    button.disabled = false;
  }
});

async function loadAccountArea() {
  if (!currentUser || !accessToken) return;

  const application = document.getElementById("artistApplication");
  const dashboard = document.getElementById("artistDashboard");
  application.classList.add("hidden");
  dashboard.classList.add("hidden");

  try {
    const artists = await supabaseRequest(
      "/rest/v1/artists?select=id,user_id,stage_name,status&user_id=eq." +
      encodeURIComponent(currentUser.id) + "&limit=1",
      "GET", null, accessToken
    );

    if (!artists || !artists.length) {
      currentArtist = null;
      application.classList.remove("hidden");
      return;
    }

    currentArtist = artists[0];

    if (currentArtist.status === "approved") {
      dashboard.classList.remove("hidden");
      document.getElementById("artistWelcome").textContent =
        "Welcome to your artist workspace, " + currentArtist.stage_name + ".";
      await loadMyTracks();
      await loadEarnings();
    } else {
      showMessage("Your artist application is currently " + currentArtist.status + ". Dashboard access requires approval.");
    }
  } catch(error) {
    showMessage("Could not load your artist profile: " + error.message);
  }
}

async function uploadStorageFile(bucket, path, file) {
  const encodedPath = path.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(
    SUPABASE_URL + "/storage/v1/object/" + bucket + "/" + encodedPath,
    {
      method:"POST",
      headers:{
        "apikey":SUPABASE_KEY,
        "Authorization":"Bearer " + accessToken,
        "Content-Type":file.type || "application/octet-stream",
        "x-upsert":"false"
      },
      body:file
    }
  );

  const raw = await response.text();
  let data = {};
  try { data = raw ? JSON.parse(raw) : {}; }
  catch(error) { data = {message:raw}; }

  if (!response.ok) {
    throw new Error(data.message || data.error || "File upload failed.");
  }
  return data;
}

document.getElementById("uploadForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const button = document.getElementById("uploadButton");
  const title = document.getElementById("songTitle").value.trim();
  const description = document.getElementById("songDescription").value.trim();
  const price = Number(document.getElementById("songPrice").value);
  const audio = document.getElementById("audioFile").files[0];
  const cover = document.getElementById("coverFile").files[0];

  if (!currentArtist || currentArtist.status !== "approved") {
    showUploadMessage("Your artist account must be approved before uploading.");
    return;
  }
  if (!title || !audio || !cover) {
    showUploadMessage("Please complete the required fields and select both files.");
    return;
  }
  if (!Number.isFinite(price) || price < 5) {
    showUploadMessage("The minimum song price is K5.");
    return;
  }
  if (audio.size > 20 * 1024 * 1024 || !audio.name.toLowerCase().endsWith(".mp3")) {
    showUploadMessage("Please choose an MP3 file no larger than 20 MB.");
    return;
  }
  if (cover.size > 5 * 1024 * 1024 || !["image/jpeg","image/png","image/webp"].includes(cover.type)) {
    showUploadMessage("Artwork must be JPG, PNG or WEBP and no larger than 5 MB.");
    return;
  }

  button.disabled = true;
  showUploadMessage("Uploading your music and artwork. Please wait...");
  let audioUploaded = false;

  try {
    const folder = currentUser.id + "/" + crypto.randomUUID();
    const safeAudioName = audio.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const safeCoverName = cover.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const audioPath = folder + "/" + safeAudioName;
    const coverPath = folder + "/" + safeCoverName;

    await uploadStorageFile("music-files", audioPath, audio);
    audioUploaded = true;
    await uploadStorageFile("cover-art", coverPath, cover);

    await supabaseRequest("/rest/v1/tracks", "POST", {
      artist_id:currentArtist.id,
      title:title,
      description:description,
      price_zmw:price,
      audio_path:audioPath,
      cover_path:coverPath,
      status:"pending"
    }, accessToken);

    showUploadMessage("Upload successful! Your song is now awaiting review.");
    this.reset();
    await loadMyTracks();
  } catch(error) {
    let message = "Upload could not be completed: " + error.message;
    if (audioUploaded) message += " Your audio file may already be stored. Check My Music before trying again.";
    showUploadMessage(message);
  } finally {
    button.disabled = false;
  }
});

function publicCoverUrl(path) {
  if (!path) return "";
  return SUPABASE_URL + "/storage/v1/object/public/cover-art/" +
    path.split("/").map(encodeURIComponent).join("/");
}

async function loadMyTracks() {
  const container = document.getElementById("myTracks");
  container.replaceChildren();

  try {
    const tracks = await supabaseRequest(
      "/rest/v1/tracks?select=id,title,description,price_zmw,status,cover_path&artist_id=eq." +
      encodeURIComponent(currentArtist.id) + "&order=created_at.desc",
      "GET", null, accessToken
    );

    document.getElementById("songCount").textContent = String(tracks.length);

    if (!tracks.length) {
      container.innerHTML = '<p class="empty">You have not uploaded any songs yet.</p>';
      return;
    }

    tracks.forEach(function(track) {
      const card = document.createElement("div");
      card.className = "track";

      if (track.cover_path) {
        const img = document.createElement("img");
        img.src = publicCoverUrl(track.cover_path);
        img.alt = "Cover artwork";
        card.appendChild(img);
      }

      const title = document.createElement("h3");
      title.textContent = track.title;

      const price = document.createElement("p");
      price.textContent = "Price: K" + Number(track.price_zmw).toFixed(2);

      const status = document.createElement("div");
      status.className = "track-status";
      status.textContent = "Status: " + track.status;

      card.append(title, price, status);
      container.appendChild(card);
    });
  } catch(error) {
    container.textContent = "Could not load your songs: " + error.message;
  }
}

async function loadEarnings() {
  try {
    const rows = await s
