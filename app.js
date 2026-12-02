/* ============================================================
   app.js — renders every screen from config.js.
   You normally never need to edit this file.
   ============================================================ */
(() => {
  'use strict';

  const C = window.APOLOGY_CONFIG;
  if (!C) { document.body.textContent = 'config.js is missing or has a typo 💔'; return; }
  const T = C.texts;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- tiny helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rand = (a, b) => a + Math.random() * (b - a);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const vars = { from: C.from, to: C.to, nickname: C.nickname, NICKNAME: String(C.nickname ?? '').toUpperCase() };
  /** Escape a config string and swap {from} / {to} / {nickname} / extra placeholders. */
  const fill = (s, extra) => esc(s).replace(/\{(\w+)\}/g, (m, k) => {
    const v = extra && k in extra ? extra[k] : vars[k];
    return v === undefined ? m : esc(v);
  });
  const paragraphs = (s) => String(s ?? '').split(/\n\s*\n/).map((p) => `<p>${fill(p.trim())}</p>`).join('');
  const buzz = () => { try { navigator.vibrate && navigator.vibrate(10); } catch (_) { /* unsupported */ } };
  const fmtTime = (t) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : '0:00');

  const HEART_D = 'M0 10 C-22 -6 -11 -22 0 -9 C11 -22 22 -6 0 10Z';
  const icon = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="6" width="2.6" height="12" rx="1.2" fill="currentColor"/><path d="M19 6.6v10.8a.8.8 0 0 1-1.2.7l-8.6-5.4a.8.8 0 0 1 0-1.4l8.6-5.4a.8.8 0 0 1 1.2.7Z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="16.4" y="6" width="2.6" height="12" rx="1.2" fill="currentColor"/><path d="M5 6.6v10.8a.8.8 0 0 0 1.2.7l8.6-5.4a.8.8 0 0 0 0-1.4L6.2 5.9a.8.8 0 0 0-1.2.7Z" fill="currentColor"/></svg>',
    heart: `<svg viewBox="-24 -24 48 40" aria-hidden="true"><path d="${HEART_D}" fill="currentColor"/></svg>`,
  };

  /* ============================================================
     Mascot — an original chubby white kitten, drawn as inline SVG
     ============================================================ */
  const MOOD_ALT = {
    shy: 'A shy kitten hiding its face behind its paws',
    heart: 'A happy kitten hugging a big pink heart',
    sulk: 'A grumpy kitten with its arms crossed',
    cry: 'A teary kitten',
    cheeky: 'A cheeky kitten sticking its tongue out',
    wave: 'A kitten waving and holding a little sign',
    flower: 'A kitten holding a pink flower',
  };

  function mascot(mood, cls = '') {
    const custom = C.stickers && C.stickers[mood];
    if (custom) {
      return `<span class="mascot ${cls}" data-mood="${mood}"><img src="${esc(custom)}" alt="${MOOD_ALT[mood] || 'Mascot'}" loading="lazy" decoding="async"></span>`;
    }
    const INK = '#2B2B2B';
    const line = `stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"`;
    const limb = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="10.5" stroke-linecap="round"/>`;
    const paw = (x, y, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9.5" fill="#fff" ${line} transform="rotate(${r} ${x} ${y})"/>`;
    const eyesOpen = `<g class="m-eyes"><ellipse cx="78" cy="90" rx="5" ry="6.5" fill="${INK}"/><ellipse cx="122" cy="90" rx="5" ry="6.5" fill="${INK}"/><circle cx="79.6" cy="87.6" r="1.7" fill="#fff"/><circle cx="123.6" cy="87.6" r="1.7" fill="#fff"/></g>`;
    const mouthSmile = `<path d="M100 104 q-5 7 -11 2 M100 104 q5 7 11 2" fill="none" ${line} stroke-width="3"/>`;
    const sidePaws = paw(60, 152, 20) + paw(140, 152, -20);

    let eyes = eyesOpen;
    let mouth = mouthSmile;
    let extra = sidePaws;
    let blush = 0.75;

    if (mood === 'shy') {
      blush = 1;
      eyes = '';
      mouth = `<path d="M94 110 q6 5 12 0" fill="none" ${line} stroke-width="3"/>`;
      extra = limb('M64 146 Q54 122 72 100') + limb('M136 146 Q146 122 128 100')
        + `<ellipse cx="77" cy="91" rx="15" ry="13" fill="#fff" ${line}/><ellipse cx="123" cy="91" rx="15" ry="13" fill="#fff" ${line}/>`
        + `<path d="M72 82v6M79 81v6M121 81v6M128 82v6" ${line} stroke-width="2.5"/>`
        + `<g class="m-q" fill="#F28BAA" font-family="Fredoka, sans-serif" font-weight="700"><text x="14" y="42" font-size="24" transform="rotate(-18 14 42)">?</text><text x="170" y="30" font-size="19" transform="rotate(16 170 30)">?</text><text x="184" y="64" font-size="14" transform="rotate(8 184 64)">?</text></g>`;
    } else if (mood === 'heart') {
      eyes = `<path d="M70 93 q8 -11 16 0 M114 93 q8 -11 16 0" fill="none" ${line}/>`;
      extra = `<g class="m-beat"><path d="${HEART_D}" transform="translate(100 166) scale(2.5)" fill="#FF7FA5" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/><path d="M84 146 q-9 3 -9 12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/></g>`
        + paw(60, 164, 30) + paw(140, 164, -30);
    } else if (mood === 'sulk') {
      blush = 0.5;
      eyes = `<g class="m-eyes"><ellipse cx="78" cy="92" rx="5" ry="5" fill="${INK}"/><ellipse cx="122" cy="92" rx="5" ry="5" fill="${INK}"/></g><path d="M66 77 l19 8 M134 77 l-19 8" ${line}/>`;
      mouth = `<path d="M91 111 q9 -8 18 0" fill="none" ${line} stroke-width="3"/>`;
      extra = limb('M62 150 Q98 176 130 156') + limb('M138 150 Q102 176 70 156') + paw(132, 156, -10) + paw(68, 156, 10)
        + `<path d="M24 34 q7 3 6 10 M38 26 q-2 8 5 11 M22 50 q8 -2 12 4" fill="none" stroke="#F0465A" stroke-width="3.2" stroke-linecap="round"/>`;
    } else if (mood === 'cry') {
      eyes = `<g class="m-eyes"><ellipse cx="78" cy="90" rx="6.5" ry="7.5" fill="${INK}"/><ellipse cx="122" cy="90" rx="6.5" ry="7.5" fill="${INK}"/><circle cx="80" cy="87" r="2.6" fill="#fff"/><circle cx="124" cy="87" r="2.6" fill="#fff"/></g>`
        + `<path d="M66 79 l16 -6 M134 79 l-16 -6" ${line}/>`
        + `<g fill="#8CCBFF" stroke="${INK}" stroke-width="1.6"><path class="m-tear" d="M74 100 c-6 9 -6 16 0 16 c6 0 6 -7 0 -16Z"/><path class="m-tear m-tear2" d="M126 100 c-6 9 -6 16 0 16 c6 0 6 -7 0 -16Z"/></g>`;
      mouth = `<path d="M91 112 q9 -9 18 0 q-9 7 -18 0Z" fill="#FF8FB1" ${line} stroke-width="3"/>`;
    } else if (mood === 'cheeky') {
      eyes = `<g class="m-eyes"><ellipse cx="78" cy="90" rx="5" ry="6.5" fill="${INK}"/><circle cx="79.6" cy="87.6" r="1.7" fill="#fff"/></g><path d="M130 84 l-13 6 l13 6" fill="none" ${line}/>`;
      mouth = `<path d="M94 106 h12 q0 14 -6 14 q-6 0 -6 -14Z" fill="#FF7FA5" ${line} stroke-width="2.6"/>` + mouthSmile;
      extra = paw(60, 152, 20) + limb('M140 150 Q160 140 162 122') + paw(163, 118, -10);
    } else if (mood === 'wave') {
      eyes = `<path d="M70 93 q8 -11 16 0 M114 93 q8 -11 16 0" fill="none" ${line}/>`;
      extra = `<g class="m-wave">${limb('M140 150 Q166 138 168 110')}${paw(169, 105, -10)}</g>`
        + `<path d="M40 162 V200" ${line}/><rect x="3" y="126" width="76" height="36" rx="7" fill="#FFF6D9" ${line} stroke-width="3"/>`
        + `<text x="41" y="150" text-anchor="middle" font-family="Caveat, cursive" font-weight="700" font-size="${String(T.common.mascotSign || '').length > 10 ? 13 : 18}" fill="#C2344D">${fill(T.common.mascotSign)}</text>`
        + paw(58, 170, 20);
    } else if (mood === 'flower') {
      const petals = [0, 72, 144, 216, 288].map((a) => `<circle cx="100" cy="133" r="8.5" fill="#FF9DBB" stroke="${INK}" stroke-width="2.4" transform="rotate(${a} 100 144)"/>`).join('');
      extra = `<path d="M100 150 V196" stroke="#5DAA68" stroke-width="4.5" stroke-linecap="round"/><path d="M100 176 q14 -10 20 2 q-12 6 -20 -2Z" fill="#7CC78A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>${petals}<circle cx="100" cy="144" r="6.5" fill="#FFD766" stroke="${INK}" stroke-width="2.4"/>`
        + paw(86, 174, 25) + paw(114, 186, -25);
    }

    return `<span class="mascot ${cls}" data-mood="${mood}"><svg viewBox="0 0 200 210" role="img" aria-label="${MOOD_ALT[mood] || 'Kitten mascot'}">
      <path d="M140 180 q36 -2 30 -36" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><path d="M140 180 q36 -2 30 -36" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M50 64 L54 18 L92 40Z" fill="#fff" ${line}/><path d="M150 64 L146 18 L108 40Z" fill="#fff" ${line}/>
      <path d="M60 50 L62 32 L77 42Z" fill="#FFC2D4"/><path d="M140 50 L138 32 L123 42Z" fill="#FFC2D4"/>
      <ellipse cx="100" cy="160" rx="46" ry="40" fill="#fff" ${line}/>
      <ellipse cx="78" cy="197" rx="15" ry="9" fill="#fff" ${line}/><ellipse cx="122" cy="197" rx="15" ry="9" fill="#fff" ${line}/>
      <ellipse cx="100" cy="88" rx="60" ry="50" fill="#fff" ${line}/>
      <g opacity="${blush}"><ellipse cx="60" cy="105" rx="10" ry="6" fill="#FFB3C7"/><ellipse cx="140" cy="105" rx="10" ry="6" fill="#FFB3C7"/></g>
      <path d="M36 92 l-14 -4 M36 101 l-14 4 M164 92 l14 -4 M164 101 l14 4" ${line} stroke-width="2.4"/>
      ${eyes}
      <path d="M96 98.500 h8 l-4 4.500Z" fill="#FF8FB1" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      ${mouth}
      <g transform="translate(146 34) rotate(22)"><path d="M0 0 L-17 -11 Q-21 0 -17 11Z M0 0 L17 -11 Q21 0 17 11Z" fill="#FF8FB1" ${line} stroke-width="3"/><circle r="5.5" fill="#FF6F9C" ${line} stroke-width="3"/></g>
      ${extra}
    </svg></span>`;
  }

  /* ============================================================
     Particles — hand-rolled hearts + confetti on one canvas
     ============================================================ */
  const fx = (() => {
    const cv = $('#fx');
    const ctx = cv.getContext('2d');
    const heartPath = new Path2D(HEART_D);
    const PINKS = ['#FF7FA5', '#F6A5C0', '#E07A9B', '#FF9DBB', '#F0465A'];
    const CONFETTI = ['#FF7FA5', '#FFD766', '#8CCBFF', '#4CC38A', '#F0465A', '#C9A7FF'];
    let parts = [];
    let raf = 0;
    let last = 0;
    let dpr = 1;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(innerWidth * dpr);
      cv.height = Math.round(innerHeight * dpr);
    }
    addEventListener('resize', resize);
    resize();

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of parts) {
        p.age += dt;
        p.vy += p.g * dt;
        p.x += (p.vx + Math.sin(p.age * p.wf + p.ph) * p.wa) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        const k = p.age / p.life;
        if (k >= 1) continue;
        ctx.save();
        ctx.globalAlpha = k < 0.7 ? 1 : 1 - (k - 0.7) / 0.3;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.type === 'heart') {
          const s = p.size * Math.min(1, p.age * 8);
          ctx.scale(s, s);
          ctx.fill(heartPath);
        } else {
          ctx.scale(1, Math.cos(p.age * p.wf));
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      }
      parts = parts.filter((p) => p.age < p.life);
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
    }
    function start() {
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    }

    /** Hearts that pop out and float upward from a point. */
    function hearts(x, y, n = 8) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        parts.push({
          type: 'heart', x: x + rand(-10, 10), y: y + rand(-6, 6),
          vx: rand(-70, 70), vy: rand(-190, -80), g: 40,
          wa: rand(10, 30), wf: rand(2, 5), ph: rand(0, 6),
          rot: rand(-0.4, 0.4), vr: rand(-0.8, 0.8),
          size: rand(0.35, 0.8), life: rand(0.9, 1.6), age: 0,
          color: PINKS[(Math.random() * PINKS.length) | 0],
        });
      }
      start();
    }
    /** Confetti shower from the top of the screen. */
    function confetti(n = 90) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const isHeart = i % 5 === 0;
        parts.push({
          type: isHeart ? 'heart' : 'rect', x: rand(0, innerWidth), y: rand(-80, -10),
          vx: rand(-40, 40), vy: rand(120, 300), g: 160,
          wa: rand(20, 60), wf: rand(4, 10), ph: rand(0, 6),
          rot: rand(0, 6), vr: rand(-5, 5),
          size: isHeart ? rand(0.4, 0.7) : rand(7, 12), life: rand(2.2, 3.4), age: 0,
          color: CONFETTI[(Math.random() * CONFETTI.length) | 0],
        });
      }
      start();
    }
    const at = (el, n) => { const r = el.getBoundingClientRect(); hearts(r.left + r.width / 2, r.top + r.height / 2, n); };
    return { hearts, confetti, at };
  })();

  /* ---------- toast ---------- */
  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    el.classList.remove('show');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  /* ============================================================
     Music — one shared <audio>, so songs survive screen changes
     ============================================================ */
  const songs = Array.isArray(C.songs) ? C.songs : [];
  const audio = new Audio();
  audio.preload = 'metadata';
  const P = { i: 0, loaded: -1, playing: false, started: false, yt: false };
  // Spotify songs play through Spotify's own embedded player (its iFrame API), driven by our buttons
  const SP = { api: null, ctrl: null, uri: '', pos: 0, dur: 0, paused: true, loading: false };
  const kind = (s) => (!s ? 'none' : s.src ? 'audio' : s.spotifyId ? 'spotify' : s.youtubeId ? 'yt' : 'none');
  const spUri = (s) => `spotify:track:${s.spotifyId}`;
  const onSpotify = () => kind(songs[P.i]) === 'spotify' && SP.uri === spUri(songs[P.i]);
  const plain = (s) => fill(s).replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/&quot;/g, '"');

  function loadSong(i) {
    P.i = (i + songs.length) % songs.length;
    const s = songs[P.i];
    if (s && s.src) {
      if (P.loaded !== P.i) { audio.src = s.src; P.loaded = P.i; }
      return true;
    }
    audio.pause();
    return false;
  }
  function playSong(i) {
    if (!songs.length) return;
    if (kind(songs[(i + songs.length) % songs.length]) === 'spotify') {
      P.i = (i + songs.length) % songs.length;
      audio.pause();
      stopYouTube();
      if (!SP.ctrl) { syncPlayer(); toast(plain(T.common.spotifyWait || 'Spotify is still loading…')); return; }
      const uri = spUri(songs[P.i]);
      if (SP.uri !== uri) { SP.uri = uri; SP.pos = 0; SP.dur = 0; SP.ctrl.loadUri(uri); }
      SP.ctrl.play();
      syncPlayer();
      return;
    }
    if (!loadSong(i)) { syncPlayer(); toast(plain(T.common.noSong)); return; }
    stopYouTube();
    if (SP.ctrl && !SP.paused) SP.ctrl.pause();
    audio.play().catch(() => {});
    syncPlayer();
  }
  function togglePlay() {
    if (onSpotify() && SP.ctrl) SP.ctrl.togglePlay();
    else if (P.loaded === P.i && !audio.paused) audio.pause();
    else playSong(P.i);
  }
  function stepSong(dir, auto) {
    if (!songs.length) return;
    if (auto) {
      // after a song ends, jump to the next one that actually has a file
      for (let k = 1; k <= songs.length; k++) {
        const j = (P.i + k) % songs.length;
        if (songs[j].src || (songs[j].spotifyId && j !== P.i)) { playSong(j); return; }
      }
      return;
    }
    playSong(P.i + dir);
  }
  audio.addEventListener('play', () => { P.playing = true; P.started = true; syncPlayer(); });
  audio.addEventListener('pause', () => { if (!onSpotify()) P.playing = false; syncPlayer(); });
  audio.addEventListener('ended', () => stepSong(1, true));
  audio.addEventListener('error', () => { if (P.loaded >= 0) { P.playing = false; P.loaded = -1; syncPlayer(); toast("Couldn't load that song. Check its path in config.js"); } });
  audio.addEventListener('timeupdate', syncTime);
  audio.addEventListener('loadedmetadata', syncTime);

  function syncTime() {
    const sp = onSpotify();
    const cur = sp ? SP.pos / 1000 : P.loaded === P.i ? audio.currentTime : 0;
    const dur = sp ? SP.dur / 1000 : P.loaded === P.i ? audio.duration : 0;
    const pct = dur ? (cur / dur) * 100 : 0;
    $$('[data-seek]').forEach((r) => {
      if (r.dataset.dragging) return;
      r.value = dur ? Math.round((cur / dur) * 1000) : 0;
      r.style.setProperty('--p', pct + '%');
    });
    $$('[data-time="cur"]').forEach((e) => { e.textContent = fmtTime(cur); });
    $$('[data-time="dur"]').forEach((e) => { e.textContent = fmtTime(dur); });
  }

  function syncPlayer() {
    const s = songs[P.i] || {};
    const title = s.title || '';
    // mini-player pill
    const mini = $('#mini');
    mini.hidden = !P.started;
    mini.classList.toggle('playing', P.playing);
    $('.mini-icon', mini).textContent = P.playing ? '❚❚' : '▶';
    $('.mini-title', mini).textContent = title;
    mini.setAttribute('aria-label', `${P.playing ? 'Pause' : 'Play'} ${title}`);
    // playlist screen
    const pl = $('[data-screen="playlist"]');
    if (pl) {
      pl.classList.toggle('is-playing', P.playing);
      const cover = $('.pl-cover', pl);
      if (s.cover && cover.getAttribute('src') !== s.cover) cover.src = s.cover;
      $('.pl-status', pl).textContent = P.playing ? T.playlist.playing : T.playlist.paused;
      $('.pl-title', pl).textContent = title;
      $('.pl-artist', pl).textContent = s.artist || '';
      const b = $('.pl-play', pl);
      b.innerHTML = P.playing ? icon.pause : icon.play;
      b.setAttribute('aria-label', P.playing ? 'Pause' : 'Play');
      $$('.pl-row', pl).forEach((row, i) => {
        row.classList.toggle('active', i === P.i);
        row.setAttribute('aria-current', i === P.i ? 'true' : 'false');
      });
    }
    // gift 2 (vinyl)
    const g2 = $('[data-screen="gifts/2"]');
    if (g2) {
      const gi = +g2.dataset.song;
      const on = P.yt || (P.playing && P.i === gi);
      $('.vinyl', g2).classList.toggle('spinning', on);
      const b = $('.song-play', g2);
      b.innerHTML = on ? icon.pause : icon.play;
      b.setAttribute('aria-label', on ? 'Pause' : 'Play');
    }
    syncTime();
  }

  /* Spotify embed: one player, mounted wherever the page has a .sp-host */
  function mountSpotify() {
    const host = $('.sp-host');
    const g2 = $('[data-screen="gifts/2"]');
    const first = songs[g2 ? +g2.dataset.song : 0];
    const song = kind(first) === 'spotify' ? first : songs.find((s) => kind(s) === 'spotify');
    if (!host || !song || !SP.api) return;
    host.innerHTML = '<div></div>';
    SP.uri = spUri(song);
    SP.api.createController(host.firstChild, { uri: SP.uri, width: '100%', height: 80 }, (ctrl) => {
      SP.ctrl = ctrl;
      let wasPlaying = false;
      ctrl.addListener('playback_update', (e) => {
        const d = e.data || {};
        SP.pos = d.position || 0;
        SP.dur = d.duration || 0;
        SP.paused = !!d.isPaused;
        if (!onSpotify()) return;
        const playing = !SP.paused;
        if (playing) P.started = true;
        // the song ran to its end: move on to the next one, if there is another
        if (wasPlaying && !playing && SP.dur && SP.pos >= SP.dur - 800 && songs.length > 1) { wasPlaying = false; P.playing = false; stepSong(1, true); return; }
        wasPlaying = playing;
        if (playing !== P.playing) { P.playing = playing; syncPlayer(); } else syncTime();
      });
    });
  }
  function initSpotify() {
    if (SP.ctrl) {
      try { SP.ctrl.destroy(); } catch (_) { /* already gone */ }
      SP.ctrl = null; SP.paused = true; SP.pos = 0;
      if (kind(songs[P.i]) === 'spotify') P.playing = false;
    }
    if (!songs.some((s) => kind(s) === 'spotify') || !$('.sp-host')) return;
    if (SP.api) { mountSpotify(); return; }
    if (SP.loading) return;
    SP.loading = true;
    window.onSpotifyIframeApiReady = (api) => { SP.api = api; mountSpotify(); };
    const s = document.createElement('script');
    s.src = 'https://open.spotify.com/embed/iframe-api/v1';
    s.async = true;
    document.head.appendChild(s);
  }

  function ytCommand(func) {
    const f = $('[data-screen="gifts/2"] iframe');
    if (f && f.contentWindow) f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
  }
  function stopYouTube() { if (P.yt) { ytCommand('pauseVideo'); P.yt = false; } }

  $('#mini').addEventListener('click', togglePlay);

  /* ============================================================
     Modal (balloon messages) + lightbox
     ============================================================ */
  let modalDone = null;
  let lastFocus = null;
  function openOverlay(el, focusEl) {
    lastFocus = document.activeElement;
    el.hidden = false;
    void el.offsetWidth;
    el.classList.add('open');
    focusEl.focus({ preventScroll: true });
  }
  function closeOverlay(el) {
    el.classList.remove('open');
    el.hidden = true;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function openModal(m, done) {
    $('#modal-label').textContent = m.label;
    $('#modal-title').innerHTML = m.title;
    $('#modal-text').innerHTML = m.text;
    $('#modal-sign').innerHTML = m.sign || '';
    $('#modal-sign').hidden = !m.sign;
    $('#modal-ok').innerHTML = m.ok;
    modalDone = done;
    openOverlay($('#modal'), $('#modal-ok'));
  }
  function closeModal() {
    if ($('#modal').hidden) return;
    closeOverlay($('#modal'));
    const d = modalDone; modalDone = null;
    if (d) d();
  }
  $('#modal-ok').addEventListener('click', closeModal);

  function openLightbox(src, alt, cap) {
    $('#lightbox-img').src = src;
    $('#lightbox-img').alt = alt || '';
    $('#lightbox-cap').textContent = cap || '';
    openOverlay($('#lightbox'), $('#lightbox-close'));
  }
  const closeLightbox = () => { if (!$('#lightbox').hidden) closeOverlay($('#lightbox')); };
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox' || e.target.closest('#lightbox-close')) closeLightbox(); });

  document.addEventListener('keydown', (e) => {
    const open = !$('#modal').hidden || !$('#lightbox').hidden;
    if (!open) return;
    if (e.key === 'Escape') { closeModal(); closeLightbox(); }
    if (e.key === 'Tab') e.preventDefault(); // each dialog has a single control: keep focus on it
  });

  /* ============================================================
     Screens
     ============================================================ */
  const order = (Array.isArray(C.screens) ? C.screens : []).slice();
  const nextOf = (id) => order[order.indexOf(id) + 1] || null;
  const prevOf = (id) => order[order.indexOf(id) - 1] || null;

  /** Wrap screen content in its <section>. */
  const page = (route, body, cls = '') => `
    <section class="screen ${cls}" data-screen="${route}" tabindex="-1" hidden>
      <div class="frame">
        <div class="winbar" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="inner stagger">${body}</div>
      </div>
    </section>`;

  /** Back / Next row. */
  function nav(id, o = {}) {
    const p = o.backTo || prevOf(id);
    const n = nextOf(id);
    const back = p && o.back !== false ? `<button type="button" class="btn btn-back" data-go="${p}">${fill(o.backLabel || T.common.back)}</button>` : '';
    const next = n && o.next !== false ? `<button type="button" class="btn btn-next" data-next data-go="${n}" data-burst ${o.locked ? 'disabled' : ''}>${fill(o.nextLabel || T.common.next)}</button>` : '';
    return `<div class="nav">${back}${next}${o.extra || ''}</div>`;
  }
  const img = (src, alt, cls = '', w = 300, h = 300) => `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async">`;

  const enterHooks = {};
  const defs = {};

  /* ---- 1. intro ---- */
  defs['intro'] = {
    render: (id) => page(id, `
      <p class="label">${fill(T.intro.label)}</p>
      <h1 class="intro-title">
        <span class="intro-pre">${fill(T.intro.pre)}<span class="intro-tag">${fill(T.intro.tag)}</span></span>
        <span class="intro-big">${fill(T.intro.big)}</span>
      </h1>
      <p class="copy">${fill(T.intro.copy)}</p>
      <div class="divider" aria-hidden="true">✦</div>
      <div class="heart-frame">
        <svg class="draw-heart" viewBox="0 0 200 184" aria-hidden="true"><path pathLength="1" d="M101 172 C 38 128, 4 82, 22 44 C 40 8, 90 12, 100 52 C 108 14, 160 4, 180 42 C 198 82, 160 130, 101 172"/></svg>
        ${mascot('wave')}
      </div>
      ${nextOf(id) ? `<button type="button" class="btn btn-primary" data-go="${nextOf(id)}" data-burst>${fill(T.intro.button)}</button>` : ''}
    `),
  };

  /* ---- 2. forgive yes / no ---- */
  defs['forgive-yes-no'] = {
    render: (id) => page(id, `
      <div class="ask">
        ${mascot('shy', 'mascot-lg')}
        <h1 class="question" data-q>${fill(T.forgive.question)}</h1>
        <div class="yn">
          <button type="button" class="btn-chunk btn-yes" data-yes data-burst>${fill(T.common.yes)}</button>
          <button type="button" class="btn-chunk btn-no" data-no>${fill(T.common.no)}</button>
        </div>
      </div>
      <div class="celebrate" hidden>
        ${mascot('heart', 'mascot-lg')}
        <h1 class="t-serif">${fill(T.forgive.celebrate)}</h1>
        ${nav(id, { back: false })}
      </div>
    `),
    init(id, sec) {
      const replies = T.forgive.noReplies || [];
      const yes = $('[data-yes]', sec), no = $('[data-no]', sec), q = $('[data-q]', sec);
      let n = 0, timer = 0;
      const paint = () => {
        yes.style.setProperty('--grow', n);
        no.style.setProperty('--shrink', Math.pow(0.75, n).toFixed(3));
        no.classList.toggle('dot', n >= replies.length && n > 0);
        q.innerHTML = fill(n === 0 ? T.forgive.question : replies[Math.min(n, replies.length) - 1]);
      };
      no.addEventListener('click', () => {
        if (n < replies.length) n++;
        paint();
        q.classList.remove('bump'); void q.offsetWidth; q.classList.add('bump');
      });
      yes.addEventListener('click', () => {
        $('.ask', sec).hidden = true;
        $('.celebrate', sec).hidden = false;
        const m = $('.celebrate .mascot', sec);
        let k = 0;
        const loop = setInterval(() => { if (current !== id || k++ > 5) return clearInterval(loop); fx.at(m, 6); }, 380);
        clearTimeout(timer);
        timer = setTimeout(() => { if (current === id && nextOf(id)) go(nextOf(id)); }, 3200);
      });
      enterHooks[id] = () => {
        clearTimeout(timer);
        n = 0; paint();
        $('.ask', sec).hidden = false;
        $('.celebrate', sec).hidden = true;
      };
    },
  };

  /* ---- 3. forgiveness meter ---- */
  defs['forgiveness-meter'] = {
    render: (id) => page(id, `
      <h1 class="t-hand">${fill(T.meter.title)}</h1>
      <p class="copy">${fill(T.meter.subtitle)}</p>
      <div class="gauge">
        <svg viewBox="0 0 220 124" role="img" aria-label="Forgiveness gauge">
          <defs><linearGradient id="gaugeGrad" gradientUnits="userSpaceOnUse" x1="20" y1="0" x2="200" y2="0">
            <stop offset="0" stop-color="#F0465A"/><stop offset=".35" stop-color="#FF9A3D"/><stop offset=".65" stop-color="#FFD84D"/><stop offset="1" stop-color="#4CC38A"/>
          </linearGradient></defs>
          <path class="gauge-track" d="M20 110 A90 90 0 0 1 200 110"/>
          <path class="gauge-fill" d="M20 110 A90 90 0 0 1 200 110" pathLength="100" stroke="url(#gaugeGrad)"/>
          <g class="gauge-needle"><path d="M110 110 L106.500 106 L110 38 L113.500 106Z"/><circle cx="110" cy="110" r="8"/></g>
        </svg>
      </div>
      <p class="gauge-pct" data-pct>0%</p>
      <p class="gauge-status"><span data-emoji></span> <span data-status></span></p>
      <div class="oval" data-mascot>${mascot('sulk')}</div>
      <button type="button" class="btn btn-primary" data-tap>${fill(T.meter.tap)}</button>
      ${nav(id, { nextLabel: T.common.continue, locked: true })}
    `),
    init(id, sec) {
      let level = 0, mood = 'sulk';
      const levels = (T.meter.levels || []).slice().sort((a, b) => a.from - b.from);
      const paint = () => {
        const st = levels.filter((l) => l.from <= level).pop() || {};
        $('[data-pct]', sec).textContent = level + '%';
        $('[data-emoji]', sec).textContent = st.emoji || '';
        $('[data-status]', sec).innerHTML = fill(st.text || '');
        $('.gauge-fill', sec).style.strokeDasharray = `${level} 100`;
        $('.gauge-fill', sec).style.opacity = level ? 1 : 0;
        $('.gauge-needle', sec).style.transform = `rotate(${-90 + level * 1.8}deg)`;
        const want = level >= 100 ? 'heart' : 'sulk';
        if (want !== mood) { mood = want; $('[data-mascot]', sec).innerHTML = mascot(mood); }
        const next = $('[data-next]', sec);
        if (next) next.disabled = level < 100;
        $('[data-tap]', sec).disabled = level >= 100;
      };
      $('[data-tap]', sec).addEventListener('click', () => {
        if (level >= 100) return;
        level = Math.min(100, level + 10);
        paint();
        fx.at($('[data-mascot]', sec), 5);
        const pct = $('[data-pct]', sec);
        pct.classList.remove('bump'); void pct.offsetWidth; pct.classList.add('bump');
        if (level >= 100) fx.confetti();
      });
      paint();
    },
  };

  /* ---- 4. heart puzzle ---- */
  defs['heart-puzzle'] = {
    render: (id) => page(id, `
      <h1 class="t-serif">${fill(T.puzzle.title)}</h1>
      <div class="card puzzle-card">
        <div class="puzzle" role="group" aria-label="Heart puzzle">
          ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
            if (i === 0 || i === 8) return `<button type="button" class="tile has-heart diag" data-i="${i}" aria-label="Heart"><span class="pop" style="--d:${i ? 0.75 : 0.45}s">❤️</span></button>`;
            if (i === 4) return `<button type="button" class="tile empty diag" data-i="4" aria-label="Empty tile. Place the missing heart here"></button>`;
            return `<button type="button" class="tile" data-i="${i}" aria-label="Crossed tile">✖</button>`;
          }).join('')}
        </div>
        <p class="puzzle-win" aria-live="polite" hidden>${fill(T.puzzle.win)}</p>
      </div>
      ${nav(id)}
    `),
    init(id, sec) {
      let won = false;
      $('.puzzle', sec).addEventListener('click', (e) => {
        const t = e.target.closest('.tile');
        if (!t || won) return;
        if (t.dataset.i === '4') {
          won = true;
          t.innerHTML = '<span class="pop" style="--d:0s">❤️</span>';
          t.classList.remove('empty');
          t.setAttribute('aria-label', 'Heart');
          $('.puzzle-card', sec).classList.add('glow');
          fx.at(t, 14);
          setTimeout(() => {
            $('.puzzle-card', sec).classList.add('won');
            $('.puzzle-win', sec).hidden = false;
          }, reduceMotion ? 0 : 900);
        } else {
          t.classList.remove('shake'); void t.offsetWidth; t.classList.add('shake');
        }
      });
    },
  };

  /* ---- 5. surprise gate (+ "no" and "excited" sub-screens) ---- */
  defs['surprise-gate'] = {
    render: (id) => page(id, `
      <h1 class="t-hand">${fill(T.gate.title)}</h1>
      ${mascot('sulk', 'mascot-lg')}
      <h2 class="question">${fill(T.gate.question)}</h2>
      <div class="yn">
        <button type="button" class="btn-chunk btn-yes" data-go="${id}/excited" data-burst>${fill(T.common.yes)}</button>
        <button type="button" class="btn-chunk btn-no" data-go="${id}/no">${fill(T.common.no)}</button>
      </div>
      ${nav(id, { next: false })}
    `) + page(`${id}/no`, `
      <h1 class="t-hand t-shout">${fill(T.gate.noTitle)}</h1>
      ${mascot('cry', 'mascot-lg')}
      <p class="copy">${fill(T.gate.noText)}</p>
      <button type="button" class="btn btn-primary" data-go="${id}" data-burst>${fill(T.gate.tryAgain)}</button>
    `) + page(`${id}/excited`, `
      <h1 class="t-hand">${fill(T.gate.excited)}</h1>
      ${mascot('cheeky', 'mascot-lg')}
      <div class="yn">
        <button type="button" class="btn-chunk btn-yes" data-go="${nextOf(id) || id}" data-burst>${fill(T.common.yes)}</button>
        <button type="button" class="btn-chunk btn-yes" data-go="${nextOf(id) || id}" data-burst>${fill(T.common.yes)}</button>
      </div>
      ${nav(id, { next: false, backTo: id })}
    `),
  };

  /* ---- 6. you are my ---- */
  const WORD_SLOTS = [[25, 8, -8], [76, 13, 7], [14, 40, -5], [86, 43, 6], [21, 76, 6], [79, 79, -7], [50, 95, -3], [50, 1, 3]];
  defs['you-are-my'] = {
    render: (id) => page(id, `
      <h1 class="t-serif">${fill(T.youAreMy.title)}</h1>
      <div class="words">
        ${mascot('flower')}
        ${(T.youAreMy.words || []).map((w, i) => {
          const [x, y, r] = WORD_SLOTS[i % WORD_SLOTS.length];
          return `<span class="word" style="left:${x}%;top:${y}%;--r:${r}deg;--w:${i}">${fill(w)}</span>`;
        }).join('')}
      </div>
      ${nav(id, { nextLabel: T.common.continue })}
    `),
  };

  /* ---- 7. balloons ---- */
  const BALLOON_COLORS = [['#FFD3E2', '#F2709E', '#C9477A'], ['#FFF0B8', '#EDB52F', '#B98412'], ['#FFB3C2', '#DB3F63', '#A82345'], ['#FFE2D0', '#F7A072', '#CC6E3F']];
  defs['balloons'] = {
    render: (id) => {
      const msgs = T.balloons.messages || [];
      return page(id, `
        <h1 class="t-hand">${fill(T.balloons.title)}</h1>
        <p class="copy">${fill(T.balloons.subtitle)}</p>
        <div class="balloons">
          ${msgs.map((m, i) => {
            const c = BALLOON_COLORS[i % BALLOON_COLORS.length];
            return `<button type="button" class="balloon" data-b="${i}" aria-label="Balloon ${i + 1}. Tap to pop" style="--c1:${c[0]};--c2:${c[1]};--c3:${c[2]};--dur:${4.2 + (i % 4) * 0.7}s;--delay:${-i * 1.3}s">
              <span class="b-body">${icon.heart}</span>
              <svg class="b-string" viewBox="0 0 20 64" aria-hidden="true"><path d="M10 0 q9 14 0 30 q-9 16 0 34"/></svg>
            </button>`;
          }).join('')}
        </div>
        <p class="b-count" data-count aria-live="polite"></p>
        <div class="b-progress">
          <span>${fill(T.balloons.progress)}</span>
          <div class="bar" role="progressbar" aria-label="${fill(T.balloons.progress)}" aria-valuemin="0" aria-valuemax="${msgs.length}" aria-valuenow="0"><i></i></div>
        </div>
        ${nav(id, { nextLabel: T.common.continue, locked: msgs.length > 0 })}
      `);
    },
    init(id, sec) {
      const msgs = T.balloons.messages || [];
      const total = msgs.length;
      let popped = 0;
      const paint = () => {
        const all = popped >= total;
        $('[data-count]', sec).innerHTML = fill(all ? T.balloons.done : T.balloons.counter, { n: popped, total });
        $('[data-count]', sec).classList.toggle('done', all);
        const bar = $('.bar', sec);
        bar.setAttribute('aria-valuenow', popped);
        $('i', bar).style.width = (total ? (popped / total) * 100 : 100) + '%';
        const next = $('[data-next]', sec);
        if (next) next.disabled = !all;
      };
      $('.balloons', sec).addEventListener('click', (e) => {
        const b = e.target.closest('.balloon');
        if (!b || b.classList.contains('popping')) return;
        const i = +b.dataset.b, m = msgs[i];
        b.classList.add('popping');
        b.disabled = true;
        fx.at($('.b-body', b), 16);
        setTimeout(() => {
          b.classList.add('popped');
          popped++;
          paint();
          openModal({
            label: fill(T.balloons.label, { n: i + 1, total }).replace(/&#39;/g, "'"),
            title: fill(m.title), text: fill(m.text), sign: m.sign ? fill(m.sign) : '', ok: fill(T.balloons.ok),
          }, () => { if (popped >= total) fx.confetti(60); });
        }, reduceMotion ? 0 : 380);
      });
      paint();
    },
  };

  /* ---- 8. note ---- */
  function stampSvg(text) {
    const t = fill(text);
    return `<svg class="stamp" viewBox="0 0 120 120" role="img" aria-label="${t} stamp">
      <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3.5"/>
      <circle cx="60" cy="60" r="47" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray=".1 6" stroke-linecap="round"/>
      <circle cx="60" cy="60" r="22" fill="none" stroke="currentColor" stroke-width="2"/>
      <path id="stampArc" d="M60 60 m-33 0 a33 33 0 1 1 66 0 a33 33 0 1 1 -66 0" fill="none"/>
      <text font-family="Montserrat, sans-serif" font-weight="800" font-size="11.500" fill="currentColor"><textPath href="#stampArc" textLength="200" lengthAdjust="spacing">${t} • ${t} • ${t} •</textPath></text>
      <path d="${HEART_D}" transform="translate(60 64) scale(.95)" fill="currentColor"/>
    </svg>`;
  }
  defs['note'] = {
    render: (id) => page(id, `
      <div class="card note-card">
        ${T.note.sticker ? img(T.note.sticker, T.note.stickerAlt || '', 'note-sticker', 120, 120) : ''}
        <p class="label">${fill(T.note.label)}</p>
        <p class="note-heading">${fill(T.note.heading)}</p>
        <h1 class="t-serif note-greeting">${fill(T.note.greeting)}</h1>
        <p class="copy note-letter">${fill(T.note.letter)}</p>
        <p class="note-sign">${fill(T.note.signature)}</p>
        ${stampSvg(T.note.stamp)}
      </div>
      ${nav(id)}
    `),
  };

  /* ---- 9. gifts (+ three sub-screens) ---- */
  const KISS = (x, y, r, o) => `<g fill='%23D6294A' opacity='${o}' transform='translate(${x} ${y}) rotate(${r})'><path d='M-28 0 C-18 -14 -8 -16 0 -10 C8 -16 18 -14 28 0 C16 -3 8 -3 0 -1 C-8 -3 -16 -3 -28 0Z'/><path d='M-28 2 C-16 1 -8 2 0 3 C8 2 16 1 28 2 C18 18 8 22 0 22 C-8 22 -18 18 -28 2Z'/></g>`;
  const KISS_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='170' height='170'%3E${[KISS(40, 36, -18, 0.26), KISS(128, 112, 14, 0.2), KISS(52, 138, 30, 0.14)].join('').replace(/</g, '%3C').replace(/>/g, '%3E')}%3C/svg%3E")`;

  defs['gifts'] = {
    render: (id) => {
      const G = T.gifts;
      const P_ = C.photos || {};
      const pol = P_.polaroids || [];
      const half = Math.ceil(pol.length / 2);
      const polaroid = (p, i) => `<button type="button" class="polaroid" data-photo="${esc(p.src)}" data-cap="${fill(p.caption || '')}" style="--r:${[-6, 5, 4, -5][i % 4]}deg;--y:${[0, 14, 10, -4][i % 4]}px">
          ${img(p.src, p.alt || p.caption || `Photo ${i + 1}`, '', 240, 240)}<span>${fill(p.caption || '')}</span></button>`;
      const strips = (P_.strips || []).map((st, si) => `<div class="strip" style="--r:${si % 2 ? 5 : -5}deg">
          ${st.map((src, k) => `<button type="button" data-photo="${esc(src)}" data-cap="" aria-label="Open photo booth picture ${k + 1}">${img(src, `Photo booth picture ${k + 1}`, '', 120, 120)}</button>`).join('')}</div>`).join('');

      const si = Math.min(Math.max(+G.songIndex || 0, 0), Math.max(songs.length - 1, 0));
      const song = songs[si] || {};
      const useYT = !song.src && song.youtubeId;
      const media = useYT
        ? `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(song.youtubeId)}?enablejsapi=1&playsinline=1&rel=0" title="${esc(song.title || 'Our song')}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`
        : `<div class="song-now">${song.cover ? img(song.cover, `Cover of ${song.title || 'the song'}`, 'song-cover', 120, 120) : ''}
             <div class="song-seek"><input type="range" min="0" max="1000" value="0" data-seek data-seek-song="${si}" aria-label="Seek"><div class="times"><span data-time="cur">0:00</span><span data-time="dur">0:00</span></div></div></div>`;

      return page(id, `
        <h1 class="t-serif">${fill(G.title)}</h1>
        ${mascot('heart', 'mascot-md')}
        <p class="copy">${fill(G.hint)}</p>
        <div class="gift-row">
          ${[1, 2, 3].map((n) => `<button type="button" class="gift" data-gift="${n}" style="--delay:${-n * 0.5}s" aria-label="Open ${fill((G.labels || [])[n - 1] || 'gift ' + n)}">
            <span class="g-box"><span class="g-lid"></span><span class="g-body"></span><span class="g-check" aria-hidden="true">✓</span></span>
            <span class="g-label">${fill((G.labels || [])[n - 1] || 'GIFT ' + n)}</span>
          </button>`).join('')}
        </div>
        ${nav(id)}
      `) + page(`${id}/1`, `
        <h1 class="t-serif">${fill(G.memoriesTitle)}</h1>
        <div class="memories">
          ${pol.slice(0, half).map(polaroid).join('')}
          <div class="strips">${strips}</div>
          ${pol.slice(half).map((p, i) => polaroid(p, i + half)).join('')}
        </div>
        <div class="nav"><button type="button" class="btn btn-back" data-go="${id}">${fill(T.common.goBack)}</button></div>
      `) + page(`${id}/2`, `
        <h1 class="t-serif">${fill(G.songTitle)}</h1>
        <div class="card song-card" data-yt="${useYT ? 1 : 0}">
          <div class="song-left"><div class="vinyl" aria-hidden="true"><span class="vinyl-label">${icon.heart}</span></div></div>
          <div class="song-right">${media}</div>
          <div class="song-bar">
            <button type="button" class="song-play" aria-label="Play">${icon.play}</button>
            <div class="song-meta"><strong>${esc(song.title || '')}</strong><span>${esc(song.artist || '')}</span></div>
          </div>
          ${songs.some((s) => kind(s) === 'spotify') ? '<div class="sp-host"></div>' : ''}
        </div>
        <div class="nav"><button type="button" class="btn btn-back" data-go="${id}">${fill(T.common.goBack)}</button></div>
      `).replace('data-screen="' + id + '/2"', `data-screen="${id}/2" data-song="${si}"`) + page(`${id}/3`, `
        <div class="paper">
          <h1 class="script paper-greeting">${fill(G.letterGreeting)}</h1>
          <div class="paper-body">${paragraphs(G.letter)}</div>
          <p class="script paper-sign">${fill(G.letterSign)}</p>
        </div>
        <div class="nav"><button type="button" class="btn btn-back" data-go="${id}">${fill(T.common.goBack)}</button></div>
      `, 'kiss-screen');
    },
    init(id, sec, all) {
      $$('.gift', sec).forEach((g) => g.addEventListener('click', () => {
        if (g.classList.contains('opening')) return;
        g.classList.add('opening');
        fx.at(g, 10);
        setTimeout(() => {
          g.classList.remove('opening');
          g.classList.add('opened');
          go(`${id}/${g.dataset.gift}`);
        }, reduceMotion ? 0 : 650);
      }));
      all(`${id}/3`).style.setProperty('--kiss', KISS_BG);
      all(`${id}/1`).addEventListener('click', (e) => {
        const b = e.target.closest('[data-photo]');
        if (b) openLightbox(b.dataset.photo, $('img', b).alt, b.dataset.cap);
      });
      const g2 = all(`${id}/2`);
      const si = +g2.dataset.song;
      $('.song-play', g2).addEventListener('click', () => {
        if ($('.song-card', g2).dataset.yt === '1') {
          if (!P.yt) audio.pause();
          P.yt = !P.yt;
          ytCommand(P.yt ? 'playVideo' : 'pauseVideo');
          syncPlayer();
        } else if (P.i === si) togglePlay();
        else playSong(si);
      });
      bindSeek(g2);
    },
  };

  function bindSeek(root) {
    $$('[data-seek]', root).forEach((r) => {
      r.addEventListener('input', () => {
        r.dataset.dragging = '1';
        r.style.setProperty('--p', r.value / 10 + '%');
      });
      r.addEventListener('change', () => {
        delete r.dataset.dragging;
        if (onSpotify() && SP.ctrl && SP.dur) SP.ctrl.seek(Math.round((r.value / 1000) * (SP.dur / 1000)));
        else if (P.loaded === P.i && isFinite(audio.duration)) audio.currentTime = (r.value / 1000) * audio.duration;
        else syncTime();
      });
    });
  }

  /* ---- 10. little surprises ---- */
  defs['little-surprises'] = {
    render: (id) => {
      const S = T.surprises, items = C.surprises || [];
      return page(id, `
        <div class="ticket-wrap"><div class="ticket">
          <h1 class="ticket-title">${fill(S.title)}</h1>
          <div class="ticket-row"><span><b>${fill(S.fromLabel)}</b> ${esc(C.from)}</span><span><b>${fill(S.toLabel)}</b> ${esc(C.nickname)}</span></div>
          <div class="carousel" role="group" aria-roledescription="carousel" aria-label="${fill(S.title)}">
            <div class="c-view"><div class="c-track">
              ${items.map((s, i) => `<figure class="slide" aria-label="${i + 1} of ${items.length}">
                ${img(s.image, s.alt || s.caption || `Surprise ${i + 1}`, '', 320, 240)}
                <button type="button" class="like" aria-label="Love this one" aria-pressed="false">${icon.heart}</button>
                <figcaption class="chip">${fill(s.caption || '')}</figcaption>
              </figure>`).join('')}
            </div></div>
            ${items.length > 1 ? `<button type="button" class="c-arrow c-prev" aria-label="Previous surprise">‹</button><button type="button" class="c-arrow c-next" aria-label="Next surprise">›</button>` : ''}
            <div class="c-dots" aria-hidden="true">${items.map(() => '<i></i>').join('')}</div>
          </div>
          <div class="ticket-foot">
            <p class="ticket-meta">${fill(S.date)}<br>${fill(S.valid)}</p>
            <p class="script ticket-sealed">${fill(S.sealed)}</p>
          </div>
        </div></div>
        ${nav(id)}
      `);
    },
    init(id, sec) {
      const n = (C.surprises || []).length;
      if (!n) return;
      let i = 0;
      const track = $('.c-track', sec), view = $('.c-view', sec);
      const show = (k) => {
        i = (k + n) % n;
        track.style.transform = `translateX(${-i * 100}%)`;
        $$('.c-dots i', sec).forEach((d, j) => d.classList.toggle('on', j === i));
        $$('.slide', sec).forEach((s, j) => { s.toggleAttribute('inert', j !== i); });
      };
      const prev = $('.c-prev', sec), next = $('.c-next', sec);
      if (prev) prev.addEventListener('click', () => show(i - 1));
      if (next) next.addEventListener('click', () => show(i + 1));
      let x0 = null;
      view.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
      const end = (e) => {
        if (x0 === null) return;
        const dx = e.clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
      };
      view.addEventListener('pointerup', end);
      view.addEventListener('pointercancel', () => { x0 = null; });
      view.addEventListener('pointerleave', end);
      $$('.like', sec).forEach((b) => b.addEventListener('click', () => {
        const on = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', on);
        if (on) fx.at(b, 8);
      }));
      show(0);
    },
  };

  /* ---- 11. playlist ---- */
  defs['playlist'] = {
    render: (id) => {
      const s0 = songs[P.i] || {};
      return page(id, `
        <h1 class="t-serif">${fill(T.playlist.title)}</h1>
        ${img(s0.cover || '', 'Album cover', 'pl-cover', 220, 220)}
        <p class="pl-status">${fill(T.playlist.paused)}</p>
        <div class="pl-head"><h2 class="pl-title">${esc(s0.title || '')}</h2><p class="pl-artist">${esc(s0.artist || '')}</p></div>
        <div class="pl-progress">
          <input type="range" min="0" max="1000" value="0" data-seek aria-label="Seek">
          <div class="times"><span data-time="cur">0:00</span><span data-time="dur">0:00</span></div>
        </div>
        <div class="pl-controls">
          <button type="button" class="pl-btn" data-step="-1" aria-label="Previous song">${icon.prev}</button>
          <button type="button" class="pl-play" aria-label="Play">${icon.play}</button>
          <button type="button" class="pl-btn" data-step="1" aria-label="Next song">${icon.next}</button>
        </div>
        ${songs.some((s) => kind(s) === 'spotify') && !order.includes('gifts') ? '<div class="sp-host"></div>' : ''}
        <ol class="pl-list">
          ${songs.map((s, i) => `<li><button type="button" class="pl-row" data-song="${i}">
            ${img(s.cover || '', '', '', 44, 44)}
            <span class="pl-row-title">${esc(s.title || '')}</span>
            <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="pl-num">${String(i + 1).padStart(2, '0')}</span>
          </button></li>`).join('')}
        </ol>
        ${nav(id)}
      `);
    },
    init(id, sec) {
      $('.pl-play', sec).addEventListener('click', togglePlay);
      $$('[data-step]', sec).forEach((b) => b.addEventListener('click', () => stepSong(+b.dataset.step)));
      $$('.pl-row', sec).forEach((r) => r.addEventListener('click', () => {
        const i = +r.dataset.song;
        if (i === P.i) togglePlay(); else playSong(i);
      }));
      bindSeek(sec);
    },
  };

  /* ---- 12. certificate ---- */
  defs['certificate'] = {
    render: (id) => {
      const K = T.certificate;
      return page(id, `
        <h1 class="t-hand">${fill(K.header)}</h1>
        <div class="certificate"><div class="cert-inner">
          <svg class="cert-seal" viewBox="0 0 100 100" role="img" aria-label="${fill(K.seal)} seal">
            <circle cx="50" cy="50" r="44" fill="#3B6FD9" stroke="#3B6FD9" stroke-width="10" stroke-dasharray="7 5.560" stroke-linecap="round"/>
            <circle cx="50" cy="50" r="37" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 3"/>
            <text x="50" y="55" text-anchor="middle" font-family="Montserrat, sans-serif" font-weight="800" font-size="13" fill="#fff" transform="rotate(-10 50 50)">${fill(K.seal)}</text>
          </svg>
          <h2 class="cert-title">${fill(K.title)}</h2>
          <p class="cert-small">${fill(K.presented)}</p>
          <p class="script cert-name">${fill(K.name || '{to}')}</p>
          <p class="cert-body">${fill(K.body)}</p>
          <p class="cert-thanks">${fill(K.thanks)}</p>
          <svg class="cert-wax" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M50 6 C66 2 80 12 88 24 C98 38 96 58 88 72 C80 88 62 98 46 94 C28 92 10 80 6 60 C0 42 10 22 26 12 C34 6 42 8 50 6Z" fill="#C62F3F"/>
            <circle cx="50" cy="50" r="31" fill="none" stroke="#A32232" stroke-width="3"/>
            <path d="${HEART_D}" transform="translate(50 56) scale(1.5)" fill="#E9606E"/>
          </svg>
        </div></div>
        ${nav(id, { nextLabel: T.common.continue, extra: `<button type="button" class="btn btn-ghost" data-print>${fill(K.save)}</button>` })}
      `);
    },
    init(id, sec) {
      $('[data-print]', sec).addEventListener('click', () => window.print());
    },
  };

  /* ---- 13. finale ---- */
  defs['finale'] = {
    render: (id) => {
      const F = T.finale;
      const falling = Array.from({ length: 14 }, (_, i) => `<i style="left:${(i * 7.3 + rand(0, 4)).toFixed(1)}%;--s:${rand(0.6, 1.3).toFixed(2)};--dur:${rand(7, 13).toFixed(1)}s;--delay:${rand(-12, 0).toFixed(1)}s">${i % 3 ? '💗' : '💕'}</i>`).join('');
      return page(id, `
        <div class="card finale-card">
          <p class="label">${fill(F.label)}</p>
          <h1 class="t-serif finale-title">${fill(F.title)}</h1>
          <p class="finale-sub">${fill(F.sub)}</p>
          <p class="finale-emoji" aria-hidden="true">${fill(F.emoji)}</p>
          <p class="copy">${fill(F.text)}</p>
          <p class="script finale-foot">${fill(F.footer)}</p>
          ${mascot('wave', 'finale-mascot')}
        </div>
        <div class="nav">
          ${prevOf(id) ? `<button type="button" class="btn btn-back" data-go="${prevOf(id)}">${fill(T.common.back)}</button>` : ''}
          <button type="button" class="btn btn-next" data-restart data-burst>${fill(F.restart)}</button>
        </div>
      `).replace('<div class="frame">', `<div class="falling" aria-hidden="true">${falling}</div><div class="frame">`);
    },
    init(id, sec) {
      $('[data-restart]', sec).addEventListener('click', () => { build(); go(order[0]); });
    },
  };

  /* ============================================================
     Build + router
     ============================================================ */
  const app = $('#app');
  let sections = new Map();
  let current = null;

  function build() {
    current = null;
    const ids = order.filter((id) => defs[id] || console.warn(`config.screens: unknown screen "${id}" was skipped`));
    order.length = 0; order.push(...ids);
    app.innerHTML = order.map((id) => defs[id].render(id)).join('');
    sections = new Map($$('.screen', app).map((s) => [s.dataset.screen, s]));
    sections.forEach((s) => $$('.stagger > *', s).forEach((el, i) => el.style.setProperty('--i', i)));
    order.forEach((id) => defs[id].init && defs[id].init(id, sections.get(id), (r) => sections.get(r)));
    initSpotify();
    syncPlayer();
  }

  const routeFromHash = () => {
    let r = '';
    try { r = decodeURIComponent(location.hash.replace(/^#\/?/, '')); } catch (_) { /* bad hash */ }
    return sections.has(r) ? r : order[0];
  };

  function go(route) {
    if (location.hash === '#/' + route) render();
    else location.hash = '/' + route;
  }

  function render() {
    const route = routeFromHash();
    if (route === current || !sections.has(route)) return;
    const prevRoute = current;
    const prev = sections.get(prevRoute);
    const next = sections.get(route);
    current = route;
    sections.forEach((s) => { if (s !== next && s !== prev) { s.hidden = true; s.classList.remove('active', 'leaving'); } });
    if (prev) {
      prev.classList.remove('active');
      prev.classList.add('leaving');
      setTimeout(() => { if (current !== prevRoute) { prev.hidden = true; prev.classList.remove('leaving'); } }, reduceMotion ? 0 : 260);
    }
    if (enterHooks[route]) enterHooks[route]();
    next.classList.remove('leaving');
    next.hidden = false;
    next.classList.add('active');
    window.scrollTo(0, 0);
    if (prev) {
      const wash = $('#wash');
      wash.classList.remove('go'); void wash.offsetWidth; wash.classList.add('go');
      next.focus({ preventScroll: true });
    }
  }

  /* ---------- global interactions ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled) return;
    buzz();
    if (btn.hasAttribute('data-burst')) {
      if (e.clientX || e.clientY) fx.hearts(e.clientX, e.clientY, 9);
      else fx.at(btn, 9);
    }
    if (btn.dataset.go) go(btn.dataset.go);
  });

  /* ---------- ambient sparkles ---------- */
  function ambient() {
    $('#ambient').innerHTML = Array.from({ length: 16 }, (_, i) =>
      `<i class="${i % 3 === 0 ? 'h' : 's'}" style="left:${rand(2, 96).toFixed(1)}%;top:${rand(4, 96).toFixed(1)}%;--s:${rand(0.6, 1.5).toFixed(2)};--dur:${rand(9, 18).toFixed(1)}s;--delay:${rand(-18, 0).toFixed(1)}s">${i % 3 === 0 ? '♥' : '✦'}</i>`).join('');
  }

  /* ---------- boot ---------- */
  const urlTheme = new URLSearchParams(location.search).get('theme');
  const theme = ['blush', 'picnic'].includes(urlTheme) ? urlTheme : (['blush', 'picnic'].includes(C.theme) ? C.theme : 'blush');
  document.body.dataset.theme = theme;
  const metaTheme = $('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme === 'picnic' ? '#D8382F' : '#FBD3DF';
  if (C.pageTitle) document.title = fill(C.pageTitle).replace(/&#39;/g, "'").replace(/&amp;/g, '&');

  ambient();
  build();
  if (!order.length) { app.innerHTML = '<p style="padding:2rem;text-align:center">Add at least one screen to <code>screens</code> in config.js 💗</p>'; return; }
  addEventListener('hashchange', render);
  render();
})();
