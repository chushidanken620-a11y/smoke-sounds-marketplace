
export default {
  async fetch(request, env) {
    const supabaseUrl = env.SUPABASE_URL || "";
    const supabaseKey = env.SUPABASE_PUBLISHABLE_KEY || "";

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#101010">
<title>Smoke Sounds | Zambian Music Marketplace</title>
<meta name="description" content="Discover Zambian music, support independent artists and buy music directly on Smoke Sounds.">
<style>
:root {
  --gold: #e5b84b;
  --bg: #101010;
  --panel: #1b1b1b;
  --muted: #aaa;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--bg);
  color: white;
  font-family: Arial, sans-serif;
}
header {
  padding: 20px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #292929;
}
.logo { font-size: 23px; font-weight: 900; }
.logo span { color: var(--gold); }
nav { display: flex; gap: 18px; align-items: center; }
nav a { color: white; text-decoration: none; font-size: 14px; }
button {
  background: var(--gold);
  color: #111;
  border: 0;
  border-radius: 7px;
  padding: 12px 19px;
  font-weight: bold;
  cursor: pointer;
}
button.secondary {
  background: transparent;
  border: 1px solid var(--gold);
  color: var(--gold);
}
button:disabled { opacity: .5; cursor: wait; }
.hero {
  padding: 85px 8%;
  text-align: center;
  background: radial-gradient(ellipse at top, #493713 0%, #17140e 35%, #101010 75%);
}
.tag {
  color: var(--gold);
  letter-spacing: 3px;
  font-size: 12px;
  font-weight: bold;
}
.hero h1 {
  font-size: clamp(38px, 7vw, 76px);
  margin: 22px 0;
  line-height: 1.05;
}
.hero h1 span { color: var(--gold); }
.hero p {
  color: #c5c5c5;
  max-width: 600px;
  margin: 0 auto 30px;
  line-height: 1.7;
}
section { padding: 55px 8%; }
.section-title { font-size: 29px; margin-bottom: 10px; }
.section-subtitle { color: var(--muted); margin-bottom: 30px; }
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit,minmax(220px,1fr));
  gap: 20px;
}
.card {
  background: var(--panel);
  padding: 25px;
  border: 1px solid #303030;
  border-radius: 12px;
}
.card h3 { color: var(--gold); }
.card p { color: var(--muted); line-height: 1.6; }
.panel {
  background: var(--panel);
  padding: 25px;
  border: 1px solid #333;
  border-radius: 12px;
  max-width: 520px;
  margin: 20px auto;
}
input, select {
  display: block;
  width: 100%;
  padding: 14px;
  margin: 12px 0;
  border: 1px solid #444;
  border-radius: 7px;
  background: #111;
  color: white;
}
label { color: #ddd; font-size: 13px; }
.hidden { display: none !important; }
.notice {
  padding: 12px;
  margin: 12px 0;
  border-radius: 7px;
  background: #302817;
  color: var(--gold);
  line-height: 1.5;
}
.track {
  background: #202020;
  border: 1px solid #333;
  padding: 18px;
  border-radius: 10px;
}
.track p { color: var(--muted); }
footer {
  text-align: center;
  padding: 30px;
  color: #888;
  border-top: 1px solid #292929;
}
.gold { color: var(--gold); }
@media(max-width:600px) {
  header { padding: 17px 5%; }
  nav { gap: 9px; }
  nav a { font-size: 12px; }
  .hero { padding: 65px 6%; }
  section { padding: 42px 6%; }
}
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
  <p>
    Your music, your price, your platform.
    Discover amazing Zambian talent and support artists
    directly through Smoke Sounds.
  </p>
  <button onclick="document.getElementById('music').scrollIntoView({behavior:'smooth'})">
    Explore Music
  </button>
  <button class="secondary" onclick="showAuth()">Join Smoke Sounds</button>
</div>

<section id="music">
  <h2 class="section-title">Explore the Music</h2>
  <p class="section-subtitle">Discover your next favourite sound.</p>
  <div id="catalogue" class="cards">
    <div class="card">
      <h3>Music coming soon</h3>
      <p>Our artists are getting ready to bring you their music.</p>
    </div>
  </div>
</section>

<section id="artists">
  <h2 class="section-title">For the Artists</h2>
  <p class="section-subtitle">Your talent deserves a platform.</p>
  <div class="cards">
    <div class="card">
      <h3>Upload your music</h3>
      <p>Share your songs with listeners across Zambia and beyond.</p>
    </div>
    <div class="card">
      <h3>Set your price</h3>
      <p>Choose your own song price, starting from K5.</p>
    </div>
    <div class="card">
      <h3>Earn from your music</h3>
      <p>Our planned revenue model gives artists 90% and Smoke Sounds 10% of eligible sales.</p>
    </div>
  </div>
  <div style="text-align:center;margin-top:30px">
    <button onclick="showAuth()">Become an Artist</button>
  </div>
</section>

<section id="authSection" class="hidden">
  <div class="panel">
    <h2 class="gold">Join Smoke Sounds</h2>
    <p style="color:#aaa">Create an account or sign in.</p>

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
        <p style="color:#aaa">Already registered?
          <a href="#" class="gold" onclick="switchForm('login');return false">Sign in</a>
        </p>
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
        <p style="color:#aaa">New here?
          <a href="#" class="gold" onclick="switchForm('signup');return false">Create an account</a>
        </p>
      </div>
    </div>

    <div id="userArea" class="hidden">
      <h3 id="welcomeMessage"></h3>
      <p style="color:#aaa">Your Smoke Sounds account is active.</p>

      <hr style="border-color:#333;margin:25px 0">
      <h3>Become an artist</h3>
      <p style="color:#aaa">Apply for an artist profile. Applications require approval.</p>
      <form id="artistForm">
        <label>Artist or stage name</label>
        <input id="stageName" required placeholder="Your stage name">
        <label>Short artist biography</label>
        <input id="artistBio" placeholder="Tell listeners about yourself">
        <button type="submit">Submit artist application</button>
      </form>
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

const messageBox = document.getElementById("authMessage");

function showMessage(message) {
  messageBox.textContent = message;
  messageBox.classList.remove("hidden");
}

function hideMessage() {
  messageBox.textContent = "";
  messageBox.classList.add("hidden");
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
  const response = await fetch(SUPABASE_URL + path, {
    method: method,
    headers: {
      "apikey": SUPABASE_KEY,
      "Authorization": "Bearer " + (token || SUPABASE_KEY),
      "Content-Type": "application/json"
    },
    body: body ? JSON.stringify(body) : undefined
  });

  const data = await response.json().catch(function() { return {}; });

  if (!response.ok) {
    throw new Error(data.msg || data.message || data.error_description || data.error || "Request failed.");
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
    "Welcome, " + (user.user_metadata?.display_name || user.email || "Listener") + "!";

  document.getElementById("accountButton").textContent = "My account";
  hideMessage();
}

document.getElementById("register").addEventListener("submit", async function(event) {
  event.preventDefault();
  const button = this.querySelector("button");
  button.disabled = true;

  try {
    if (!SUPABASE_URL || !SUPABASE_KEY) {
      throw new Error("Supabase connection is not configured.");
    }

    const data = await supabaseRequest("/auth/v1/signup", "POST", {
      email: document.getElementById("signupEmail").value.trim(),
      password: document.getElementById("signupPassword").value,
      data: {
        display_name: document.getElementById("displayName").value.trim()
      }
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
      email: document.getElementById("loginEmail").value.trim(),
      password: document.getElementById("loginPassword").value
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
    if (!accessToken) throw new Error("Please sign in again.");

    const result = await supabaseRequest("/rest/v1/artists", "POST", {
      user_id: currentUser.id,
      stage_name: document.getElementById("stageName").value.trim(),
      bio: document.getElementById("artistBio").value.trim(),
      status: "pending"
    }, accessToken);

    showMessage("Your artist application has been submitted. It is awaiting approval.");
    this.reset();
  } catch(error) {
    showMessage(error.message);
  } finally {
    button.disabled = false;
  }
});

async function logout() {
  try {
    if (accessToken) {
      await supabaseRequest("/auth/v1/logout", "POST", {}, accessToken);
    }
  } catch(error) {
    // Clear the local session even if the network request fails.
  }

  sessionStorage.removeItem("ss_access_token");
  accessToken = "";
  currentUser = null;

  document.getElementById("userArea").classList.add("hidden");
  document.getElementById("authForms").classList.remove("hidden");
  document.getElementById("accountButton").textContent = "Join";
  switchForm("login");
  showMessage("You have signed out.");
}

async function restoreSession() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    showAuth();
    showMessage("The website administrator needs to configure Supabase.");
    return;
  }

  if (!accessToken) return;

  try {
    const data = await supabaseRequest("/auth/v1/user", "GET", null, accessToken);
    setLoggedIn(data, accessToken);
  } catch(error) {
    sessionStorage.removeItem("ss_access_token");
    accessToken = "";
  }
}

async function loadCatalogue() {
  try {
    const response = await fetch(
      SUPABASE_URL + "/rest/v1/tracks?select=id,title,description,price_zmw&status=eq.published&order=created_at.desc",
      {headers: {"apikey": SUPABASE_KEY}}
    );

    if (!response.ok) return;

    const tracks = await response.json();
    if (!tracks.length) return;

    const catalogue = document.getElementById("catalogue");
    catalogue.replaceChildren();

    tracks.forEach(function(track) {
      const card = document.createElement("div");
      card.className = "track";

      const title = document.createElement("h3");
      title.textContent = track.title;

      const description = document.createElement("p");
      description.textContent = track.description || "Discover this track.";

      const price = document.createElement("strong");
      price.className = "gold";
      price.textContent = "K" + Number(track.price_zmw).toFixed(2);

      card.append(title, description, price);
      catalogue.appendChild(card);
    });
  } catch(error) {
    console.error("Catalogue could not load:", error);
  }
}

restoreSession();
loadCatalogue();
</script>
</body>
</html>`;

    const html = page
      .replace("__SUPABASE_URL__", JSON.stringify(supabaseUrl))
      .replace("__SUPABASE_KEY__", JSON.stringify(supabaseKey));

    if (new URL(request.url).pathname === "/api/health") {
      return Response.json({
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey)
      });
    }

    return new Response(html, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "strict-origin-when-cross-origin"
      }
    });
  }
};
