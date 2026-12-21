
export default {
  async fetch(request, env) {
    const rawUrl = env?.SUPABASE_URL || "";
    const rawKey = env?.SUPABASE_PUBLISHABLE_KEY || "";

    const supabaseUrl = String(rawUrl).trim().replace(/\/+$/, "");
    const supabaseKey = String(rawKey).trim();
    const url = new URL(request.url);

    // Diagnostic health check
    if (url.pathname === "/health") {
      const diagnostics = {
        status: "online",
        supabaseConfigured: Boolean(supabaseUrl && supabaseKey),
        urlExists: Boolean(supabaseUrl),
        keyExists: Boolean(supabaseKey),
        urlLength: supabaseUrl.length,
        keyLength: supabaseKey.length
      };

      if (!supabaseUrl || !supabaseKey) {
        return Response.json(diagnostics, {
          headers: { "Cache-Control": "no-store" }
        });
      }

      try {
        const test = await fetch(supabaseUrl + "/auth/v1/health", {
          headers: { apikey: supabaseKey }
        });

        return Response.json({
          ...diagnostics,
          supabaseResponse: test.status
        }, {
          headers: { "Cache-Control": "no-store" }
        });
      } catch (error) {
        return Response.json({
          ...diagnostics,
          connectionError: error.message
        }, {
          headers: { "Cache-Control": "no-store" }
        });
      }
    }

    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        "Supabase configuration is missing. Check /health for diagnostics.",
        { status: 500 }
      );
    }

    // Supabase proxy
    if (url.pathname.startsWith("/sb/")) {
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
        const response = await fetch(
          supabaseUrl + "/" + path + url.search,
          {
            method: request.method,
            headers,
            body: ["GET", "HEAD"].includes(request.method)
              ? undefined
              : request.body
          }
        );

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

    const page = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#080808">
<title>Smoke Sounds | Zambian Music</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#080808;color:#fff;font-family:Arial,sans-serif}
header{padding:20px 6%;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #282828}
.logo{font-size:25px;font-weight:900;color:#e6b84b}
button{background:#e6b84b;color:#111;border:0;padding:12px 18px;border-radius:7px;font-weight:bold;cursor:pointer}
button:disabled{opacity:.5;cursor:not-allowed}
button.secondary{background:#252525;color:#fff}
.hero{padding:65px 6%;background:linear-gradient(110deg,#19140a,#080808 75%)}
.hero h1{font-size:clamp(36px,7vw,65px);margin:0 0 12px}
.hero h1 span{color:#e6b84b}
.hero p{color:#bbb;line-height:1.6}
main{padding:30px 6%}
h2{color:#e6b84b}
input,textarea{width:100%;padding:13px;margin:7px 0 15px;background:#171717;color:white;border:1px solid #444;border-radius:6px}
input[type=file]{padding:10px}
label{color:#ccc;font-size:14px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:18px}
.song{background:#171717;border:1px solid #292929;border-radius:10px;overflow:hidden}
.song img{width:100%;aspect-ratio:1;object-fit:cover;background:#222}
.songinfo{padding:14px}
.song h3{margin:0 0 7px}
.muted{color:#aaa;font-size:13px}
.price{color:#e6b84b;font-weight:bold;margin:10px 0}
.panel{background:#151515;border:1px solid #333;border-radius:10px;padding:20px;margin:25px 0}
.hidden{display:none!important}
.notice{color:#e6b84b;font-size:14px;line-height:1.5}
.status{color:#aaa;font-size:13px;margin-top:10px}
footer{padding:30px;text-align:center;color:#888;border-top:1px solid #292929}
@media(max-width:500px){header{padding:16px 4%}.hero,main{padding-left:4%;padding-right:4%}}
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
<p class="muted">Your private music management dashboard.</p>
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
<p class="notice">Your successfully uploaded songs are automatically published.</p>
</div>

<div class="panel">
<h2>Payments and Earnings</h2>
<p>Song prices are displayed in Zambian Kwacha (ZMW).</p>
<p>Planned payment methods: Airtel Money, MTN MoMo and Zamtel.</p>
<p>Planned revenue split: 90% to you and 10% to Smoke Sounds.</p>
<p class="notice">Payment processing and paid downloads are not active yet. Secure payment verification must be connected before accepting payments.</p>
</div>
</section>
</main>

<footer>© <span id="year"></span> Smoke Sounds. All rights reserved.</footer>

<script>
const SB = "/sb";
let session = null;
let adminArtist = null;

const el = id => document.getElementById(id);
const message = (id, value) => el(id).textContent = value;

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
      (
        data.message ||
        data.msg ||
        data.error_description ||
        data.error ||
        data.details ||
        data.response ||
        raw ||
        "Unknown error"
      )
    );
  }

  return data;
}

async function loadMusic() {
  const box = el("catalogue");
  box.textContent = "Loading music...";

  try {
    const tracks = await api(
      "/rest/v1/tracks?select=id,title,description,price_zmw,cover_path,status&status=eq.published&order=created_at.desc"
    );

    if (!tracks.length) {
      box.textContent = "No music published yet. Check back soon!";
      return;
    }

    box.innerHTML = "";

    tracks.forEach(track => {
      const card = document.createElement("article");
      card.className = "song";

      const img = document.createElement("img");
      img.alt = "Song cover";

      if (track.cover_path) {
        img.src = SB + "/storage/v1/object/public/cover-art/" +
          track.cover_path.split("/").map(encodeURIComponent).join("/");
      }

      const info = document.createElement("div");
      info.className = "songinfo";

      const title = document.createElement("h3");
      title.textContent = track.title;

      const description = document.createElement("p");
      description.className = "muted";
      description.textContent = track.description || "Zambian music";

      const price = document.createElement("p");
      price.className = "price";
      price.textContent = "K" + Number(track.price_zmw).toFixed(2);

      const buy = document.createElement("button");
      buy.textContent = "Download / Buy";
      buy.disabled = true;

      const note = document.createElement("p");
      note.className = "muted";
      note.textContent = "Secure payments coming soon";

      info.append(title, description, price, buy, note);
      card.append(img, info);
      box.appendChild(card);
    });

  } catch (error) {
    box.textContent = "Could not load music: " + error.message;
  }
}

el("loginOpen").onclick = () => {
  el("loginPanel").classList.remove("hidden");
};

el("closeLogin").onclick = () => {
  el("loginPanel").classList.add("hidden");
};

el("loginButton").onclick = async () => {
  const button = el("loginButton");
  button.disabled = true;
  message("loginMessage", "Signing in...");

  try {
    const result = await api(
      "/auth/v1/token?grant_type=password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: el("email").value.trim(),
          password: el("password").value
        })
      }
    );

    session = result;

    const artists = await api(
      "/rest/v1/artists?select=id,stage_name,status&user_id=eq." +
      encodeURIComponent(result.user.id) +
      "&status=eq.approved",
      {},
      result.access_token
    );

    if (!artists.length) {
      session = null;
      throw new Error("Your account does not have an approved administrator profile.");
    }

    adminArtist = artists[0];

    el("loginPanel").classList.add("hidden");
    el("dashboard").classList.remove("hidden");

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });

  } catch (error) {
    message("loginMessage", error.message);
  } finally {
    button.disabled = false;
  }
};

el("logout").onclick = () => {
  session = null;
  adminArtist = null;
  el("dashboard").classList.add("hidden");
  message("loginMessage", "You have logged out.");
};

function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

async function uploadFile(bucket, path, file) {
  const response = await fetch(
    SB + "/storage/v1/object/" + bucket + "/" +
    path.split("/").map(encodeURIComponent).join("/"),
    {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + session.access_token,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "false"
      },
      body: file
    }
  );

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
      (data.message || data.error || data.response || raw || "File upload failed.")
    );
  }
}

el("uploadButton").onclick = async () => {
  const button = el("uploadButton");

  const title = el("title").value.trim();
  const artistName = el("artistName").value.trim();
  const description = el("description").value.trim();
  const price = Number(el("price").value);
  const audio = el("audio").files[0];
  const cover = el("cover").files[0];

  if (!session || !adminArtist) {
    message("uploadMessage", "Please log in first.");
    return;
  }

  if (!title || !artistName || !audio || !cover) {
    message("uploadMessage", "Complete all fields and select both files.");
    return;
  }

  if (!audio.name.toLowerCase().endsWith(".mp3") || audio.size > 20 * 1024 * 1024) {
    message("uploadMessage", "Choose an MP3 file no larger than 20 MB.");
    return;
  }

  if (!cover.type.startsWith("image/") || cover.size > 5 * 1024 * 1024) {
    message("uploadMessage", "Choose an image no larger than 5 MB.");
    return;
  }

  if (!Number.isFinite(price) || price < 5) {
    message("uploadMessage", "Minimum song price is K5.");
    return;
  }

  button.disabled = true;

  const folder = session.user.id;
  const unique = Date.now();
  const audioPath = folder + "/" + unique + "-" + safeFileName(audio.name);
  const coverPath = folder + "/" + unique + "-" + safeFileName(cover.name);

  try {
    message("uploadMessage", "Uploading artwork...");
    await uploadFile("cover-art", coverPath, cover);

    message("uploadMessage", "Uploading music...");
    await uploadFile("music-files", audioPath, audio);

    message("uploadMessage", "Publishing your song...");

    await api(
      "/rest/v1/tracks",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          artist_id: adminArtist.id,
          title: title,
          description: artistName + " — " + description,
          price_zmw: price,
          audio_path: audioPath,
          cover_path: coverPath,
          status: "published"
        })
      },
      session.access_token
    );

    message("uploadMessage", "Success! Your song is published.");

    el("title").value = "";
    el("artistName").value = "";
    el("description").value = "";
    el("audio").value = "";
    el("cover").value = "";

    await loadMusic();

  } catch (error) {
    message("uploadMessage", "Upload error: " + error.message);
  } finally {
    button.disabled = false;
  }
};

el("year").textContent = new Date().getFullYear();
loadMusic();
</script>
</body>
</html>`;

    return new Response(page, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
word: el("password").value
        })
      }
    );

    session = result;

    const artists = await api(
      "/rest/v1/artists?select=id,stage_name,status&user_id=eq." +
      encodeURIComponent(result.user.id) +
      "&status=eq.approved",
      {},
      result.access_token
    );

    if (!artists.length) {
      session = null;
      throw new Error("Your account does not have an approved administrator profile.");
    }

    adminArtist = artists[0];

    el("loginPanel").classList.add("hidden");
    el("dashboard").classList.remove("hidden");

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });

  } catch (error) {
    message("loginMessage", error.message);
  } finally {
    button.disabled = false;
  }
};

el("logout").onclick = () => {
  session = null;
  adminArtist = null;
  el("dashboard").classList.add("hidden");
  message("loginMessage", "You have logged out.");
};

function safeFileName(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}

async function uploadFile(bucket, path, file) {
  const response = await fetch(
    SB + "/storage/v1/object/" + bucket + "/" +
    path.split("/").map(encodeURIComponent).join("/"),
    {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + session.access_token,
        "Content-Type": file.type || "application/octet-stream",
        "x-upsert": "false"
      },
      body: file
    }
  );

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
      (data.message || data.error || data.response || raw || "File upload failed.")
    );
  }
}

el("uploadButton").onclick = async () => {
  const button = el("uploadButton");

  const title = el("title").value.trim();
  const artistName = el("artistName").value.trim();
  const description = el("description").value.trim();
  const price = Number(el("price").value);
  const audio = el("audio").files[0];
  const cover = el("cover").files[0];

  if (!session || !adminArtist) {
    message("uploadMessage", "Please log in first.");
    return;
  }

  if (!title || !artistName || !audio || !cover) {
    message("uploadMessage", "Complete all fields and select both files.");
    return;
  }

  if (!audio.name.toLowerCase().endsWith(".mp3") || audio.size > 20 * 1024 * 1024) {
    message("uploadMessage", "Choose an MP3 file no larger than 20 MB.");
    return;
  }

  if (!cover.type.startsWith("image/") || cover.size > 5 * 1024 * 1024) {
    message("uploadMessage", "Choose an image no larger than 5 MB.");
    return;
  }

  if (!Number.isFinite(price) || price < 5) {
    message("uploadMessage", "Minimum song price is K5.");
    return;
  }

  button.disabled = true;

  const folder = session.user.id;
  const unique = Date.now();
  const audioPath = folder + "/" + unique + "-" + safeFileName(audio.name);
  const coverPath = folder + "/" + unique + "-" + safeFileName(cover.name);

  try {
    message("uploadMessage", "Uploading artwork...");
    await uploadFile("cover-art", coverPath, cover);

    message("uploadMessage", "Uploading music...");
    await uploadFile("music-files", audioPath, audio);

    message("uploadMessage", "Publishing your song...");

    await api(
      "/rest/v1/tracks",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify({
          artist_id: adminArtist.id,
          title: title,
          description: artistName + " — " + description,
          price_zmw: price,
          audio_path: audioPath,
          cover_path: coverPath,
          status: "published"
        })
      },
      session.access_token
    );

    message("uploadMessage", "Success! Your song is published.");

    el("title").value = "";
    el("artistName").value = "";
    el("description").value = "";
    el("audio").value = "";
    el("cover").value = "";

    await loadMusic();

  } catch (error) {
    message("uploadMessage", "Upload error: " + error.message);
  } finally {
    button.disabled = false;
  }
};

el("year").textContent = new Date().getFullYear();
loadMusic();
</script>
</body>
</html>`;

    return new Response(page, {
      headers: {
        "Content-Type": "text/html;charset=UTF-8",
        "Cache-Control": "no-store"
      }
    });
  }
};
