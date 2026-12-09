/* ==========================================================
   作品の一覧と公開状態
   ----------------------------------------------------------
   トップページのアイコン・アプリの章・ゲームの横スクロール・フッターは
   すべてここから作られます。上から順に並びます（新しい作品を上に）。

   status   live   … 配信中（App Store へのリンクを出す）
            review … 審査中
            soon   … 近日公開
   審査が通ったら status を "live" にして appId を入れるだけで切り替わります。

   cat      "app" はアプリの章、"game" はゲームの横スクロールに載る
   appId    App Store Connect の「Apple ID」（数字）
   jpOnly   true なら日本だけで配信。どの言語で見ても日本のストアを開き、「日本のみ」と表示
   support  サポートページ。supportEn を書くと日本語以外の人には英語版を開く
   page     作品の紹介ページ（あれば「詳しく見る」はこちらへ。なければ support へ）
   name     作品名。言語で名前が変わる作品は nameKey に i18n.js のキーを書く
   genre    i18n.js のジャンルのキー（gUtil など）
   key      i18n.js の説明文のキーの頭（"tm" なら tmCatch / tmDesc）
   accent   作品の色（アプリの章の背景のほのかな色、ゲームの光の色）
   wide     スクリーンショットが横長（iPad）の作品
   画像は assets/games/<id>-icon.jpg / <id>-1.jpg / <id>-2.jpg
   ========================================================== */
window.TKY_GAMES = {
  territorymap:  { cat: "app",  status: "live", appId: "6843503410", support: "https://tkysoft777.github.io/territorymap/support/", supportEn: "https://tkysoft777.github.io/territorymap/en/support/",
                   name: "テリトリーMAP", nameKey: "tmName", genre: "gNav", key: "tm", accent: "#ffb547" },
  practicalcalc: { cat: "app",  status: "live", appId: "6843053054", support: "https://tkysoft777.github.io/practicalcalc/support/", supportEn: "https://tkysoft777.github.io/practicalcalc/en/support/",
                   name: "Practical Calc", genre: "gUtil", key: "pk", accent: "#f0a81c" },
  countback:     { cat: "app",  status: "live", appId: "6842442153", support: "https://tkysoft777.github.io/countback/support/", page: "https://tkysoft777.github.io/countback/",
                   name: "ダンドリ", nameKey: "dbName", genre: "gProd", key: "db", accent: "#ff5a3c" },
  meterledger:   { cat: "app",  status: "live", appId: "6840463604", jpOnly: true, support: "https://tkysoft777.github.io/meterledger/support/", page: "https://tkysoft777.github.io/meterledger/",
                   name: "メーターヨミトル", genre: "gBiz", key: "ml", accent: "#f08a24" },
  yubisashiky:   { cat: "app",  status: "live", appId: "6840462964", jpOnly: true, support: "https://tkysoft777.github.io/yubisashi-ky/support/", page: "https://tkysoft777.github.io/yubisashi-ky/",
                   name: "ゆびさしKY", genre: "gSafety", key: "ky", accent: "#f5c400" },
  pilecount:     { cat: "app",  status: "live", appId: "6837785069", jpOnly: true, support: "", page: "https://tkysoft777.github.io/pilecount/",
                   name: "PileCount", genre: "gBiz", key: "pc", accent: "#e07a2e" },
  qrultra:       { cat: "app",  status: "live", appId: "6836314348", support: "https://tkysoft777.github.io/qrultra/support/", supportEn: "https://tkysoft777.github.io/qrultra/en/support/",
                   name: "QRultra", genre: "gUtil", key: "qr", accent: "#2fd39a" },
  barcraft:      { cat: "game", status: "live", appId: "6834939196", support: "https://tkysoft777.github.io/barcraft/",
                   name: "Bar Craft", genre: "gSim", key: "bc", accent: "#d49a45" },
  brawlerone:    { cat: "game", status: "live", appId: "6834494429", support: "https://tkysoft777.github.io/brawlerone/",
                   name: "BrawlerOne", genre: "gAction", key: "bo", accent: "#ffcc33", wide: true },
  palettebullet: { cat: "game", status: "live", appId: "6831254343", support: "https://tkysoft777.github.io/palettebullet/",
                   name: "Palette Bullet", genre: "gArcade", key: "pb", accent: "#ff4f8b" },
  supernova:     { cat: "game", status: "soon", appId: "", support: "",
                   name: "SUPERNOVA", genre: "gPuzzle", key: "sn", accent: "#ff8a3d" },
  displazma:     { cat: "app",  status: "soon", appId: "", support: "",
                   name: "DISPLAZMA", genre: "gSocial", key: "dz", accent: "#8a5cff" },
};
