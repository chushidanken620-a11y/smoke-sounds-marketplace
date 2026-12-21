const html = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#101014">
  <title>Smoke Sounds — Discover. Support. Download.</title>
  <meta name="description" content="Discover and support independent Zambian music on Smoke Sounds.">
  <style>
    :root{--bg:#101014;--panel:#19191f;--panel2:#22222a;--text:#f6f4f1;--muted:#a6a3ad;--gold:#f2bd55;--line:#303039}
    *{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}
    a{color:inherit;text-decoration:none}.wrap{width:min(1120px,92%);margin:auto}
    header{border-bottom:1px solid var(--line);position:sticky;top:0;background:#101014ed;backdrop-filter:blur(12px);z-index:5}
    .nav{height:72px;display:flex;align-items:center;justify-content:space-between;gap:16px}
    .brand{font-weight:900;letter-spacing:1.4px;font-size:1.18rem}.brand span{color:var(--gold)}
    nav{display:flex;gap:22px;color:var(--muted);font-size:.94rem}nav a:hover{color:var(--gold)}
    .btn{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:12px;padding:12px 17px;background:var(--gold);color:#17130b;font-weight:800;cursor:pointer}
    .btn.secondary{background:var(--panel2);color:var(--text);border:1px solid var(--line)}
    .hero{padding:76px 0 58px;display:grid;grid-template-columns:1.15fr .85fr;gap:34px;align-items:center}
    .eyebrow{color:var(--gold);font-weight:800;text-transform:uppercase;letter-spacing:2px;font-size:.75rem}
    h1{font-size:clamp(2.5rem,6vw,4.8rem);line-height:1.02;letter-spacing:-2px;margin:15px 0}
    .hero p{color:var(--muted);max-width:570px;font-size:1.08rem}
    .hero-art{min-height:300px;border-radius:28px;background:radial-gradient(circle at 70% 25%,#875d28 0,transparent 32%),linear-gradient(145deg,#36303a,#15151b 65%);display:flex;align-items:end;padding:26px;box-shadow:0 22px 70px #0007}
    .hero-art strong{font-size:1.6rem;max-width:240px;line-height:1.1}
    .actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:26px}
    section{padding:28px 0 58px}.section-head{display:flex;align-items:end;justify-content:space-between;gap:16px;margin-bottom:22px}
    h2{font-size:1.7rem;margin:0}.sub{color:var(--muted);margin:5px 0 0}
    .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
    .card{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:14px}
    .cover{aspect-ratio:1.25;border-radius:12px;background:linear-gradient(135deg,#65462f,#292333 65%,#17171d);display:flex;align-items:end;padding:14px;font-weight:900;font-size:1.1rem}
    .card h3{margin:13px 0 2px;font-size:1.05rem}.muted{color:var(--muted);font-size:.9rem}
    .card-bottom{display:flex;align-items:center;justify-content:space-between;margin-top:14px}
    .price{font-weight:900;color:var(--gold)}.notice{border:1px solid #65512d;background:#2a2318;color:#e8d4ae;padding:14px 16px;border-radius:14px;font-size:.9rem}
    footer{border-top:1px solid var(--line);padding:28px 0;color:var(--muted);font-size:.88rem}
    .search{width:min(340px,100%);background:var(--panel);border:1px solid var(--line);border-radius:11px;padding:11px 13px;color:var(--text)}
    @media(max-width:760px){nav{display:none}.hero{grid-template-columns:1fr;padding:54px 0 35px}.hero-art{min-height:220px}.grid{grid-template-columns:1fr 1fr}.section-head{align-items:start;flex-direction:column}}
    @media(max-width:480px){.grid{grid-template-columns:1fr}.nav{height:64px}.hero-art{min-height:190px}}
  </style>
</head>
<body>
<header><div class="wrap nav">
  <a class="brand" href="#">SMOKE <span>SOUNDS</span></a>
  <nav><a href="#music">Explore music</a><a href="#artists">For artists</a><a href="#about">About</a></nav>
  <a class="btn secondary" href="#artists">Artist portal</a>
</div></header>
<main class="wrap">
  <div class="hero">
    <div>
      <div class="eyebrow">A home for independent sound</div>
      <h1>Discover.<br><span style="color:var(--gold)">Support.</span><br>Download.</h1>
      <p>Find new music from independent artists in Zambia and beyond. Listen to previews, support the artists you love, and keep the music moving.</p>
      <div class="actions"><a class="btn" href="#music">Explore music</a><a class="btn secondary" href="#artists">Upload your music</a></div>
    </div>
    <div class="hero-art"><strong>YOUR SOUND.<br>YOUR PEOPLE.<br>YOUR PLATFORM.</strong></div>
  </div>
  <section id="music">
    <div class="section-head"><div><div class="eyebrow">The catalogue</div><h2>Explore music</h2><p class="sub">A preview of the Smoke Sounds marketplace.</p></div><input class="search" id="search" placeholder="Search songs or artists..." aria-label="Search songs or artists"></div>
    <div class="grid" id="tracks">
      <article class="card" data-search="sample track independent artist"><div class="cover">SMOKE SOUNDS · 001</div><h3>Artist release coming soon</h3><div class="muted">Independent artist</div><div class="card-bottom"><span class="price">From K5</span><span class="muted">Preview soon</span></div></article>
      <article class="card" data-search="new music zambia"><div class="cover" style="background:linear-gradient(135deg,#355b50,#1c242b 70%)">NEW WAVES</div><h3>New music coming soon</h3><div class="muted">Zambian sounds</div><div class="card-bottom"><span class="price">Artist sets price</span><span class="muted">Coming soon</span></div></article>
      <article class="card" data-search="afrobeats hip hop gospel"><div class="cover" style="background:linear-gradient(135deg,#79513b,#31213c 70%)">ALL GENRES</div><h3>More artists. More sounds.</h3><div class="muted">Afrobeats · Hip-hop · Gospel</div><div class="card-bottom"><span class="price">K5 minimum</span><span class="muted">Coming soon</span></div></article>
    </div>
  </section>
  <section id="artists">
    <div class="notice"><strong>Are you an artist?</strong><br>Smoke Sounds is being prepared for artist registration, music uploads, sales tracking and payouts. Artist onboarding will open after the secure account and payment systems are connected.</div>
  </section>
  <section id="about"><div class="eyebrow">Our mission</div><h2>Built to help music move.</h2><p class="sub">Smoke Sounds aims to connect artists directly with listeners, making it easier to discover music and support the people who create it.</p></section>
</main>
<footer><div class="wrap">© <span id="year"></span> Smoke Sounds. Independent music, direct support.<br><span>Preview build — purchases and downloads are not enabled yet.</span></div></footer>
<script>
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('search').addEventListener('input',function(){
  const q=this.value.toLowerCase();
  document.querySelectorAll('#tracks .card').forEach(card=>card.hidden=!card.dataset.search.includes(q));
});
</script>
</body></html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, app: "Smoke Sounds", stage: "preview" });
    }
    if (url.pathname !== "/") {
      return new Response("Not found", { status: 404 });
    }
    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }
};
