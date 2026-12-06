/* ==========================================================
   作品ごとの公開状態
   ----------------------------------------------------------
   審査が通って App Store に並んだら、そのゲームの status を
   "live" に書き換えるだけで、サイト全体が「配信中」に切り替わります。
     live   … NOW ON APP STORE のバッジ + App Store ボタン（作品一覧の先頭へ）
     review … IN REVIEW のバッジ +「審査中・まもなく公開」
     soon   … COMING SOON のバッジ +「近日公開予定」
   appId は App Store Connect の「Apple ID」（数字）。ストアのリンクはここから作ります。
   supportEn を書くと、日本語以外で見ている人には英語のサポートページを開きます。
   page を書くと、その作品の紹介ページへの「詳しく見る」ボタンを出します（審査中・近日公開でも出る）。
   jpOnly: true は日本でだけ配信するアプリ。どの言語で見ていても日本の App Store を開きます。
   cat は載せる欄："game" は GAMES、"app" は APPS。
   ========================================================== */
window.TKY_GAMES = {
  palettebullet: { cat: "game", status: "live",   appId: "6831254343", support: "https://tkysoft777.github.io/palettebullet/" },
  brawlerone:    { cat: "game", status: "live",   appId: "6834494429", support: "https://tkysoft777.github.io/brawlerone/" },
  barcraft:      { cat: "game", status: "live",   appId: "6834939196", support: "https://tkysoft777.github.io/barcraft/" },
  qrultra:       { cat: "app",  status: "live",   appId: "6836314348", support: "https://tkysoft777.github.io/qrultra/support/", supportEn: "https://tkysoft777.github.io/qrultra/en/support/" },
  pilecount:     { cat: "app",  status: "live",   appId: "6837785069", jpOnly: true, support: "", page: "https://tkysoft777.github.io/pilecount/" },
  meterledger:   { cat: "app",  status: "live",   appId: "6840463604", jpOnly: true, support: "https://tkysoft777.github.io/meterledger/support/", page: "https://tkysoft777.github.io/meterledger/" },
  yubisashiky:   { cat: "app",  status: "live",   appId: "6840462964", jpOnly: true, support: "https://tkysoft777.github.io/yubisashi-ky/support/", page: "https://tkysoft777.github.io/yubisashi-ky/" },
  countback:     { cat: "app",  status: "live",   appId: "6842442153", support: "https://tkysoft777.github.io/countback/support/", page: "https://tkysoft777.github.io/countback/" },
  practicalcalc: { cat: "app",  status: "live",   appId: "6843053054", support: "https://tkysoft777.github.io/practicalcalc/support/", supportEn: "https://tkysoft777.github.io/practicalcalc/en/support/" },
  territorymap:  { cat: "app",  status: "live",   appId: "6843503410", support: "https://tkysoft777.github.io/territorymap/support/", supportEn: "https://tkysoft777.github.io/territorymap/en/support/" },
  supernova:     { cat: "game", status: "soon",   appId: "",           support: "" },
  displazma:     { cat: "app",  status: "soon",   appId: "",           support: "" },
};

(() => {
  const G = window.TKY_GAMES;
  const T = k => (window.TKY_I18N ? window.TKY_I18N.t(k) : k);
  const ORDER = { live: 0, review: 1, soon: 2 };
  const tracks = [...document.querySelectorAll('.works__track[data-cat]')];
  if (!tracks.length) return;
  const cards = [...document.querySelectorAll('.work[data-game]')];
  const badge = s => s === 'live'
    ? '<span class="live-badge mono"><i></i>NOW ON APP STORE</span>'
    : s === 'review'
      ? '<span class="review-badge mono"><i></i>IN REVIEW</span>'
      : '<span class="soon-badge mono"><i></i>COMING SOON</span>';
  // supportEn があれば、日本語以外では英語のサポートページへ
  const support = g => g.support ? `<a class="btn btn--ghost" href="${g.support}" data-support-ja="${g.support}" data-support-en="${g.supportEn || g.support}" data-i18n="support">${T('support')}</a>` : '';
  // 作品の紹介ページ（あれば、どの状態でも出す）
  const page = g => g.page ? `<a class="btn btn--ghost" href="${g.page}" data-magnet><span data-i18n="details">${T('details')}</span> <i>→</i></a>` : '';
  const jp = g => g.jpOnly ? ' data-store-jp' : '';
  const links = g => (g.status === 'live'
    ? `<a class="btn btn--store" data-store="${g.appId}"${jp(g)} href="https://apps.apple.com/app/id${g.appId}" target="_blank" rel="noopener" data-magnet><span data-i18n="store">${T('store')}</span> <i>↗</i></a>${support(g)}`
    : g.status === 'review'
      ? `<span class="btn btn--soon" data-i18n="review">${T('review')}</span>${support(g)}`
      : `<span class="btn btn--soon" data-i18n="soon">${T('soon')}</span>`) + page(g);

  cards.forEach(c => {
    const g = G[c.dataset.game] || { status: 'soon' };
    c.classList.toggle('work--soon', g.status !== 'live');
    c.querySelector('.work__badge').innerHTML = badge(g.status);
    c.querySelector('.work__links').innerHTML = links(g);
  });

  // 欄（GAMES / APPS）ごとに、配信中 → 審査中 → 近日公開 の順に並べ、番号を振り直す
  const order = c => ORDER[(G[c.dataset.game] || {}).status] ?? 2;
  tracks.forEach(track => {
    const mine = cards.map((c, i) => [c, i]).filter(([c]) => ((G[c.dataset.game] || {}).cat || 'game') === track.dataset.cat);
    const end = track.querySelector('.work-end');
    mine.sort((a, b) => order(a[0]) - order(b[0]) || a[1] - b[1])
      .forEach(([c], i) => { track.insertBefore(c, end); c.querySelector('.work__index').textContent = String(i + 1).padStart(2, '0'); });
    const total = track.closest('.works').querySelector('.works__total');
    if (total) total.textContent = String(mine.length).padStart(2, '0');
  });

  // フッター：配信中のゲームだけ App Store へのリンクを並べる
  const foot = document.querySelector('.footer__links');
  if (foot) {
    foot.innerHTML = cards.filter(c => (G[c.dataset.game] || {}).status === 'live').map(c => {
      const g = G[c.dataset.game], el = c.querySelector('.work__name');
      const name = el.dataset.i18n ? `<span data-i18n="${el.dataset.i18n}">${el.textContent}</span>` : el.textContent;   // 言語で名前が変わるアプリ（ダンドリ／Countback）
      return `<a data-store="${g.appId}"${jp(g)} href="https://apps.apple.com/app/id${g.appId}" target="_blank" rel="noopener">${name} <span aria-hidden="true">↗</span></a>`;
    }).join('');
  }
  if (window.TKY_I18N) window.TKY_I18N.refreshStore();
})();
