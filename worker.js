const HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hit English TV Series & Movie Audio Scripts: 52 Real-Life Spoken Scenarios Reference</title>
<meta name="description" content="Open corpus reference comparing authentic English movie and TV show audio scripts against formal textbook prose across 4,842,274 timestamped sentences and 52 real-life spoken scenarios.">
<meta name="robots" content="index, follow">
<style>
:root{--bg:#0a0f1d;--card:#11192e;--line:#223152;--ink:#f8fafc;--sub:#94a3b8;--cyan:#38bdf8;--amber:#fbbf24}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;line-height:1.65}
.wrap{max-width:940px;margin:0 auto;padding:42px 20px 76px}
.pill{display:inline-block;padding:4px 12px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(56,189,248,.12);border:1px solid rgba(56,189,248,.35);color:var(--cyan)}
h1{font-family:Georgia,serif;font-size:clamp(26px,4vw,38px);line-height:1.22;margin:14px 0 12px}
.lede{color:var(--sub);font-size:16px;margin:0 0 24px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:16px;margin:24px 0 30px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px 20px}
.card h2{font-size:17px;margin:0 0 8px;color:#fff}
.card p{font-size:13.5px;color:var(--sub);margin:0 0 12px}
.card a{color:var(--cyan);font-weight:700;text-decoration:none;font-size:13.5px}
.card a:hover{text-decoration:underline}
table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:14px;overflow:hidden;font-size:13.5px}
th,td{padding:11px 13px;text-align:left;border-bottom:1px solid var(--line)}
th{color:var(--cyan);font-size:12px;text-transform:uppercase;letter-spacing:.04em}
.hi{color:var(--amber);font-weight:700}
footer{margin-top:40px;padding-top:18px;border-top:1px solid var(--line);font-size:12.5px;color:var(--sub)}
</style>
</head>
<body>
<main class="wrap">
  <span class="pill">CC BY 4.0 SPOKEN CORPUS SYLLABUS GUIDE</span>
  <h1>Hit TV Series Audio Scripts &amp; 52 Real-Life Spoken English Scenarios</h1>
  <p class="lede">
    Why do textbook dialogues rarely prepare ESL and EFL learners for unscripted native speech? Evidence from <strong>4,842,274 timestamped sentences</strong> across 8,241 works (25 TV series / 2,552 episodes / 1,416,284 lines, 518 feature films / 678,035 lines, 6,520 talks / 1,539,514 lines, and 1,178 classic books / 1,116,203 sentences) shows that everyday functional speech relies on compact phrasal idioms and dynamic pronoun slots.
  </p>

  <section class="grid">
    <article class="card">
      <h2>Hit TV Series Audio Script Packs</h2>
      <p>Study pragmatic subtext, connected speech, and conversational pacing inside curated episode packs from Friends and Desperate Housewives.</p>
      <a href="https://www.xoenglish.com/pack/">Browse Hit TV Series English Audio Scripts &rarr;</a>
    </article>
    <article class="card">
      <h2>Full Movie &amp; TV Transcript Library</h2>
      <p>Read and listen to timestamped scene transcripts across 25 popular television dramas, sitcoms, and 518 cinema screenplays.</p>
      <a href="https://www.xoenglish.com/browse/tv/">Explore English Movie &amp; TV Show Scripts &rarr;</a>
    </article>
    <article class="card">
      <h2>52 Real-Life Spoken Scenarios</h2>
      <p>Build automatic spoken fluency across 52 practical everyday situations, from workplace negotiations to travel and social small talk.</p>
      <a href="https://www.xoenglish.com/scenarios/">Open 52 Real-Life Spoken English Scenarios &rarr;</a>
    </article>
  </section>

  <table>
    <thead>
      <tr>
        <th>Real-Life Scenario</th>
        <th>High-Frequency TV/Movie Audio Expression</th>
        <th>Corpus Spoken Concentration</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Workplace Alignment &amp; Handoffs</td><td class="hi">make sure everyone is on the same page</td><td>98% Spoken (TV/Film + Talks)</td></tr>
      <tr><td>Problem-Solving Under Pressure</td><td class="hi">we will figure it out together</td><td>96.4% Spoken (54.6% Screen · 41.8% Talks)</td></tr>
      <tr><td>Closing a Productive Session</td><td class="hi">let's call it a day</td><td>97% Spoken (91% Screen Dialogue)</td></tr>
      <tr><td>Polite Counter-Arguments</td><td class="hi">Actually, ... / At the same time, ...</td><td>Replaces "on the contrary" (97.3% Books)</td></tr>
      <tr><td>De-escalating Interpersonal Friction</td><td class="hi">cut [someone] some slack</td><td>98% Screen Dialogue (Open Pronoun Slot)</td></tr>
      <tr><td>Offering Empathetic Support</td><td class="hi">hang in there / owe [someone] an apology</td><td>95.4%+ Screen Dialogue</td></tr>
    </tbody>
  </table>

  <footer>
    Disclosure: Published by Owen Lee (ORCID 0009-0003-8638-2870), builder of XO English. Data derived from the 4.84M-sentence multimodal corpus under CC BY 4.0 (Zenodo DOI 10.5281/zenodo.25446315).
  </footer>
</main>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") {
      return new Response("User-agent: *\nAllow: /\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
    }
    const canon = `<link rel="canonical" href="${url.origin}/">`;
    const body = HTML.replace("</head>", canon + "\n</head>");
    return new Response(body, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=3600",
      },
    });
  },
};
