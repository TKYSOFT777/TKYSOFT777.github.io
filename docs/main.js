/* TKYSOFT — トップページ（GSAP + ScrollTrigger + Lenis）
   作品は games.js、動画は videos.js、文言は i18n.js から作ります。 */
(() => {
  const I = window.TKY_I18N, t = k => I.t(k), lang = I.lang;
  const G = window.TKY_GAMES, M = window.TKY_MEDIA || {};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CJK = /^(ja|zh|ko)/.test(lang);

  // 言語を切り替えたら作り直す（スクロール演出ごと組み直すため再読み込み）
  document.addEventListener('tky:lang', () => location.reload());

  /* ── 作品データ ── */
  const rank = { live: 0, review: 1, soon: 2 };
  const all = Object.entries(G).map(([id, g], i) => ({
    id, ...g, i,
    nm: g.nameKey ? t(g.nameKey) : g.name,
    icon: `assets/games/${id}-icon.jpg`, shot1: `assets/games/${id}-1.jpg`, shot2: `assets/games/${id}-2.jpg`,
    info: g.page || (lang !== 'ja' && g.supportEn) || g.support || '',
  })).sort((a, b) => rank[a.status] - rank[b.status] || a.i - b.i);
  const apps = all.filter(x => x.cat === 'app'), games = all.filter(x => x.cat === 'game');
  const live = all.filter(x => x.status === 'live');
  const storeAttr = x => `data-store="${x.appId}"${x.jpOnly ? ' data-store-jp' : ''} href="https://apps.apple.com/app/id${x.appId}" target="_blank" rel="noopener"`;
  const links = x => x.status === 'live'
    ? `<a ${storeAttr(x)}>${esc(t('store'))} ›</a>${x.info ? `<a href="${x.info}">${esc(t('details'))} ›</a>` : ''}`
    : `<span>${esc(t(x.status === 'review' ? 'review' : 'soon'))}</span>`;
  const jpTag = x => x.jpOnly ? `<span class="tag">${esc(t('jpOnly'))}</span>` : '';
  // 文字を1つずつ span に（日本語・中国語・韓国語は1文字ずつ、それ以外は単語の中で折り返さないように）
  const split = (text, cls) => CJK
    ? [...text].map(c => `<span class="${cls}">${c}</span>`).join('')
    : text.split(' ').map(w => `<span class="w">${[...w].map(c => `<span class="${cls}">${c}</span>`).join('')}</span>`).join(' ');

  /* ── スムーズスクロール ── */
  gsap.registerPlugin(ScrollTrigger);
  let lenis = null;
  if (!REDUCED) {
    lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const h = a.getAttribute('href'); if (h.length < 2 || !lenis) return;
    e.preventDefault(); lenis.scrollTo(h === '#top' ? 0 : h, { offset: h === '#top' ? 0 : -48 });
  }));
  const scrub = .8;

  /* ── hero：見出しを一文字ずつ。散らばったアイコンがスクロールで整列 ── */
  document.getElementById('h1').innerHTML = split(t('heroH'), 'ch');
  document.querySelectorAll('#h1 .ch').forEach((c, i) => c.style.animationDelay = `${.1 + i * .045}s`);
  document.getElementById('heroCount').textContent = t('heroCount').replace('{n}', all.length).replace('{m}', live.length);
  const news = document.getElementById('heroNews'), nw = live[0];
  news.dataset.store = nw.appId; if (nw.jpOnly) news.dataset.storeJp = '';

  const iconsEl = document.getElementById('icons');
  iconsEl.innerHTML = all.map(x => x.status === 'live'
    ? `<a ${storeAttr(x)} title="${esc(x.nm)}"><img src="${x.icon}" alt="${esc(x.nm)}"></a>`
    : `<a href="#${x.cat === 'app' ? 'apps' : 'games'}" title="${esc(x.nm)}"><img src="${x.icon}" alt="${esc(x.nm)}"></a>`).join('');
  const icons = [...iconsEl.children];
  const rnd = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const layout = () => {
    const W = innerWidth, H = innerHeight, mob = W < 700;
    const cols = mob ? 4 : 6, s = Math.min(mob ? 64 : 92, W / (cols + 2.4));
    const gap = s * .32, rows = Math.ceil(icons.length / cols);
    iconsEl.style.setProperty('--s', s + 'px');
    return icons.map((el, i) => {
      const a = (i / icons.length) * Math.PI * 2 + rnd(i, 1) * .5;   // 見出しを避けて楕円状に散らす
      const rx = W * .40 + rnd(i, 2) * W * .06, ry = H * .36 + rnd(i, 3) * H * .08;
      const c = i % cols, r = Math.floor(i / cols);
      return { sx: Math.cos(a) * rx, sy: Math.sin(a) * ry, ss: .8 + rnd(i, 4) * .7, sr: (rnd(i, 5) - .5) * 24,
               gx: (c - (Math.min(cols, icons.length - r * cols) - 1) / 2) * (s + gap), gy: (r - (rows - 1) / 2) * (s + gap) - H * .06 };
    });
  };
  let L = layout();
  if (!REDUCED) {
    icons.forEach((el, i) => gsap.set(el, { x: L[i].sx, y: L[i].sy, scale: L[i].ss, rotation: L[i].sr }));
    gsap.from(icons.map(a => a.firstElementChild), { opacity: 0, scale: .4, duration: 1.6, ease: 'expo.out', stagger: { each: .05, from: 'random' }, delay: .3, clearProps: 'opacity' });
    gsap.timeline({ scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom bottom', scrub, invalidateOnRefresh: true } })
      .to('#heroCopy', { scale: .86, opacity: 0, y: -60, filter: 'blur(8px)', duration: .35, ease: 'power1.in' }, 0)
      .to('#cue', { opacity: 0, duration: .1 }, 0)
      .to(icons, { x: i => L[i].gx, y: i => L[i].gy, scale: 1, rotation: 0, duration: .55, ease: 'power3.inOut', stagger: { each: .012, from: 'random' } }, .05)
      .fromTo('#heroEnd', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .2 }, .55)
      .to({}, { duration: .25 });
    ScrollTrigger.addEventListener('refreshInit', () => { L = layout(); });
    if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', e => {   // マウスに合わせてわずかに漂う
      if (scrollY > innerHeight * .3) return;
      gsap.to(iconsEl, { x: (e.clientX / innerWidth - .5) * -24, y: (e.clientY / innerHeight - .5) * -18, duration: 1.2, ease: 'power3.out' });
    });
  }

  /* ── apps：端末を固定し、章ごとに画面と背景色を切り替える ── */
  const chapsEl = document.getElementById('chaps'), scr = document.getElementById('devScreen');
  const dev = (src, on = true) => `<div class="device"><span class="device__island"></span><div class="device__screen"><img ${on ? 'class="on" ' : ''}src="${src}" alt="" loading="lazy"></div></div>`;
  chapsEl.innerHTML = apps.map(x => `
    <article class="chap">
      <div class="chap__top"><img src="${x.icon}" alt=""><span><b>${esc(x.nm)}${jpTag(x)}</b>${esc(t(x.genre))}</span></div>
      <h3>${t(x.key + 'Catch')}</h3>
      <p>${t(x.key + 'Desc')}</p>
      <div class="links">${links(x)}</div>
      <div class="chap__shot">${dev(x.shot1)}</div>
    </article>`).join('');
  scr.innerHTML = apps.map((x, i) => `<img src="${x.shot1}" alt="${esc(x.nm)}" class="${i ? '' : 'on'}">`).join('');
  const shots = [...scr.children], chaps = [...chapsEl.children], story = document.querySelector('.story');
  const setApp = i => {
    shots.forEach((s, k) => s.classList.toggle('on', k === i));
    chaps.forEach((c, k) => c.classList.toggle('on', k === i));
    story.style.setProperty('--tint', `color-mix(in srgb, ${apps[i].accent} 9%, #fbfbfd)`);
    document.getElementById('devCount').textContent = `${String(i + 1).padStart(2, '0')} / ${String(apps.length).padStart(2, '0')}`;
  };
  setApp(0);
  chaps.forEach((c, i) => ScrollTrigger.create({ trigger: c, start: 'top 55%', end: 'bottom 55%', onToggle: s => s.isActive && setApp(i) }));
  if (!REDUCED) gsap.fromTo('#dev', { rotateX: 18, rotateY: -14, y: 60, scale: .92 }, { rotateX: 0, rotateY: 0, y: 0, scale: 1, ease: 'none', transformPerspective: 1400, scrollTrigger: { trigger: '.story__grid', start: 'top bottom', end: 'top 30%', scrub } });

  /* ── games：横スクロール ── */
  const track = document.getElementById('track');
  track.innerHTML = games.map(x => `
    <article class="gp${x.wide ? ' gp--wide' : ''}" style="--a:${x.accent}">
      <div class="gp__vis">${x.wide ? `<img src="${x.shot1}" alt="" loading="lazy">` : dev(x.shot1) + dev(x.shot2)}</div>
      <div class="gp__txt"><img class="gp__icon" src="${x.icon}" alt=""><small>${esc(t(x.genre))}</small><h3>${esc(x.nm)}</h3><p>${t(x.key + 'Catch')}。${t(x.key + 'Desc')}</p><div class="links">${links(x)}</div></div>
    </article>`).join('');
  if (!CJK) track.querySelectorAll('.gp__txt p').forEach((p, i) => p.innerHTML = `${t(games[i].key + 'Catch')}. ${t(games[i].key + 'Desc')}`);
  const hs = document.getElementById('hs');
  if (!REDUCED) {
    const dist = () => track.scrollWidth - innerWidth;
    const sizeHs = () => { hs.style.height = (dist() + innerHeight) + 'px'; };
    sizeHs(); ScrollTrigger.addEventListener('refreshInit', sizeHs);
    const htl = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: hs, start: 'top top', end: 'bottom bottom', scrub, invalidateOnRefresh: true } });
    track.querySelectorAll('.gp').forEach(p => gsap.fromTo(p.querySelector('.gp__vis'), { xPercent: 12 }, { xPercent: -6, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: htl, start: 'left right', end: 'right left', scrub: true } }));
  }
  ScrollTrigger.create({ trigger: '#games', start: 'top 48px', endTrigger: '#about', end: 'bottom 48px', toggleClass: { targets: '#nav', className: 'dark' } });

  /* ── statement：ロゴを線で描き、文章を一文字ずつ灯す ── */
  const sym = document.getElementById('tk-mark');
  const sm = document.getElementById('stmtMark');
  sm.innerHTML = [...sym.querySelectorAll('.mk-line')].map(p => `<path class="ln" d="${p.getAttribute('d')}"/>`).join('')
    + `<path class="fl" fill-rule="evenodd" d="${sym.querySelector('.mk-fill').getAttribute('d')}"/>`;
  const st = document.getElementById('stmtText');
  st.innerHTML = split(t('stmt'), 'c');
  if (!REDUCED) {
    sm.querySelectorAll('.ln').forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    gsap.timeline({ scrollTrigger: { trigger: '#about', start: 'top 70%', end: 'top 20%', scrub } })
      .to(sm.querySelectorAll('.ln'), { strokeDashoffset: 0, duration: 1, stagger: .04 })
      .to(sm.querySelector('.fl'), { opacity: 1, duration: .3 }, '-=.2');
    gsap.to(st.querySelectorAll('.c'), { opacity: 1, stagger: .02, ease: 'none', scrollTrigger: { trigger: st, start: 'top 72%', end: 'bottom 50%', scrub } });
  } else sm.querySelector('.fl').style.opacity = 1;

  /* ── movies：見ている言語の動画（なければ英語）。動画がまだない配信中の作品は「近日公開」 ── */
  const ytId = u => (u.match(/(?:shorts\/|v=|youtu\.be\/)([\w-]{11})/) || [])[1];
  const at = v => v.from ? Date.parse(v.from) : 0;   // 予約公開の動画は公開時刻まで出さない
  const out = (M.videos || []).filter(v => at(v) <= Date.now()).sort((a, b) => at(b) - at(a));
  const vids = out.filter(v => !v.lang || v.lang === lang
    || (v.lang === 'en' && !out.some(o => o.game === v.game && o.lang === lang)));
  const vName = g => (all.find(x => x.name === g || x.nm === g) || {}).nm || g;   // 見ている言語の作品名
  const hasVideo = new Set(vids.map(v => v.game));
  const thumb = v => v.thumb || (ytId(v.url) ? `https://i.ytimg.com/vi/${ytId(v.url)}/hqdefault.jpg` : (all.find(x => x.name === v.game || x.nm === v.game) || all[0]).shot1);
  document.getElementById('reel').innerHTML = vids.map(v => `
    <a href="${v.url}" target="_blank" rel="noopener"><img src="${thumb(v)}" alt="" loading="lazy"><span class="play"></span><span class="cap"><small>${esc(vName(v.game || ''))}</small>${esc(v.title || '')}</span></a>`).join('')
    + live.filter(x => !hasVideo.has(x.name) && !hasVideo.has(x.nm)).slice(0, 5)
      .map(x => `<div class="soon" style="background-image:linear-gradient(180deg,rgba(245,245,247,.2),#f5f5f7 62%),url(${x.shot1})"><img src="${x.icon}" alt=""><b>${esc(x.nm)}</b>${esc(t('vidSoon'))}</div>`).join('');
  const ch = M.channels || {}, chName = { youtube: 'YouTube', tiktok: 'TikTok' };
  document.getElementById('chans').innerHTML = Object.entries(ch).filter(([, u]) => u)
    .map(([k, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t('watchOn').replace('{ch}', chName[k] || k))} ›</a>`).join('');

  /* ── footer ── */
  const col = (h, list) => `<div><h4>${esc(h)}</h4><ul>${list.map(x => `<li><a ${storeAttr(x)}>${esc(x.nm)}</a></li>`).join('')}</ul></div>`;
  document.getElementById('footCols').innerHTML = col(t('navApps'), apps.filter(x => x.status === 'live')) + col(t('navGames'), games.filter(x => x.status === 'live'))
    + `<div><h4>TKYSOFT</h4><ul>${Object.entries(ch).filter(([, u]) => u).map(([k, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${chName[k] || k}</a></li>`).join('')}<li><a href="mailto:tkysoft777@gmail.com">${esc(t('navContact'))}</a></li></ul></div>`;

  I.refreshStore();   // 言語に合わせて App Store のリンク先を決める

  /* ── 見出しのフェードアップ ── */
  if (REDUCED) gsap.set('.fadeup', { opacity: 1, y: 0 });
  else document.querySelectorAll('.fadeup').forEach(el => gsap.to(el, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  addEventListener('load', () => ScrollTrigger.refresh());
})();
