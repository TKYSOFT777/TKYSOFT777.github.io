/* ==========================================================
   動画の設定ファイル（YouTube / TikTok）
   ----------------------------------------------------------
   動画を公開したら、下の videos に 1 本ずつ追加するだけで
   サイトの「MOVIES」欄に並びます（URL をそのまま貼れば OK）。

   対応している URL の形：
     YouTube   https://www.youtube.com/watch?v=XXXXXXXXXXX
               https://youtu.be/XXXXXXXXXXX
     Shorts    https://www.youtube.com/shorts/XXXXXXXXXXX   （縦長で表示）
     TikTok    https://www.tiktok.com/@アカウント/video/1234567890123456789（縦長で表示）

   項目：
     url    … 動画の URL（必須）
     title  … カードに出すタイトル
     game   … 関連するゲーム名（SUPERNOVA / Palette Bullet / BrawlerOne など）
     thumb  … サムネイル画像（省略可。YouTube は自動取得。TikTok は指定がなければゲーム画像）
     lang   … 言語別の動画なら "ja" / "en" など（省略可）。その言語でサイトを見ている人にだけ出る。
              その言語の動画がないときは "en" の動画が代わりに出る。
     from   … 予約公開の動画なら公開日時（例 "2027-01-09T19:00+09:00"）。省略可。
              この時刻になるまでサイトに出ない（予約中の動画は非公開なので）。
     並び順は新しい公開日時が先。from のない動画は後ろに並ぶ。

   channels にアカウントの URL を入れると、フッターと MOVIES 欄に
   YouTube / TikTok へのリンクボタンが出ます（空のままなら出ません）。
   ========================================================== */
window.TKY_MEDIA = {
  channels: {
    youtube: "https://www.youtube.com/@TKYSOFT",
    tiktok: "https://www.tiktok.com/@tkysoft"
  },
  videos: [
    { url: "https://youtu.be/1xxIBlqPeFc", title: "道具と、遊びを。ブランドムービー", game: "TKYSOFT", thumb: "assets/videos/brand-film.jpg", lang: "ja", from: "2026-12-13T08:45+09:00" },
    { url: "https://youtu.be/uP9qdk2rZ6I", title: "Tools and play. Brand film", game: "TKYSOFT", thumb: "assets/videos/brand-film-en.jpg", lang: "en", from: "2026-12-13T09:30+09:00" },
    { url: "https://www.youtube.com/shorts/WGOa-f5fHUI", title: "色を撃つと絵になる！？ 紹介ムービー", game: "Palette Bullet", lang: "ja" },
    { url: "https://www.youtube.com/shorts/1tMgNCMotas", title: "Shoot colors, make ART", game: "Palette Bullet", lang: "en" },
    // ── YouTube ショート（予約公開。SCHEDULED.txt と同じ） ──
    { url: "https://www.youtube.com/shorts/q3lfTCkdHMY", title: "レシートをなぞるだけで合計", game: "Practical Calc", lang: "ja", from: "2026-12-11T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/bFehkajPero", title: "Swipe a receipt, get the total", game: "Practical Calc", lang: "en", from: "2026-12-11T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/o2EK8Tegt94", title: "行った場所だけ霧が晴れる地図", game: "テリトリーMAP", lang: "ja", from: "2026-12-13T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/hSCTGI2FnoU", title: "A map that clears only where you go", game: "テリトリーMAP", lang: "en", from: "2026-12-13T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/MByaCW1vsIo", title: "ゴールの時刻から逆算するタイマー", game: "ダンドリ", lang: "ja", from: "2026-12-15T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/pa5IusoaDgE", title: "Start from the deadline and count back", game: "ダンドリ", lang: "en", from: "2026-12-15T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/jBWw_CWHLe0", title: "かざした瞬間に読めるQRリーダー", game: "QRultra", lang: "ja", from: "2026-12-18T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/wWytFUFipDs", title: "The fastest way to scan a QR code", game: "QRultra", lang: "en", from: "2026-12-18T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/aZZaHul2-jQ", title: "メーターを撮るだけで検針完了", game: "メーターヨミトル", lang: "ja", from: "2026-12-20T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/uRTmJxHUSDA", title: "撃った色がそのまま絵になる", game: "Palette Bullet", lang: "ja", from: "2026-12-22T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/Jk7f1RgNxNw", title: "Every shot paints", game: "Palette Bullet", lang: "en", from: "2026-12-22T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/GkLI2Rozteo", title: "海外のレシートも外貨の割り勘も", game: "Practical Calc", lang: "ja", from: "2026-12-23T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/Kj41hA8lb1I", title: "Foreign receipt? Split the bill", game: "Practical Calc", lang: "en", from: "2026-12-23T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/93Toc4G4Suo", title: "ぐにゃぐにゃ棒人間で大乱闘", game: "BrawlerOne", lang: "ja", from: "2026-12-25T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/lZC8r8VN5Xc", title: "Wobbly stick-figure brawls", game: "BrawlerOne", lang: "en", from: "2026-12-25T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/cuw1el4IEt8", title: "1年をまとめる「今年」の年鑑", game: "テリトリーMAP", lang: "ja", from: "2026-12-26T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/SZkAXiim9RM", title: "Your year on a map", game: "テリトリーMAP", lang: "en", from: "2026-12-26T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/0h3QtLfdiNE", title: "作業前のKYをスマホで「ヨシ！」", game: "ゆびさしKY", lang: "ja", from: "2026-12-27T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/J-ERTQpqQCs", title: "本格カクテルをつくって覚える", game: "Bar Craft", lang: "ja", from: "2026-12-29T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/V1G9Bn3OazM", title: "Learn real cocktails behind the bar", game: "Bar Craft", lang: "en", from: "2026-12-29T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/-uLRalMLqYY", title: "家族全員の支度を1画面で逆算", game: "ダンドリ", lang: "ja", from: "2026-12-30T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/h1Nyw-ia_N8", title: "Everyone's prep on one screen", game: "ダンドリ", lang: "en", from: "2026-12-30T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/kz9Ju_t2xvI", title: "偽サイトを開く前に見抜く", game: "QRultra", lang: "ja", from: "2027-01-03T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/9f9u_8iPdZE", title: "Is that QR code safe?", game: "QRultra", lang: "en", from: "2027-01-03T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/CLlEyfG1_Eg", title: "積まれた段ボールを写真で数える", game: "PileCount", lang: "ja", from: "2027-01-05T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/_URXK1uyW_o", title: "針のメーターも撮るだけ、PDF報告書まで", game: "メーターヨミトル", lang: "ja", from: "2027-01-07T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/ubJeQXagiE0", title: "画材で描き心地が変わる", game: "Palette Bullet", lang: "ja", from: "2027-01-09T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/p4iIIFW9Kls", title: "Every tool feels different", game: "Palette Bullet", lang: "en", from: "2027-01-09T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/sugq9FqB_Kw", title: "KYの記録、改ざんなしを証明", game: "ゆびさしKY", lang: "ja", from: "2027-01-12T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/PnF5Jzv6EzI", title: "タップして奥行きから個数を推定", game: "PileCount", lang: "ja", from: "2027-01-14T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/qM8-jwHNcFg", title: "仕掛けだらけのステージで大乱闘", game: "BrawlerOne", lang: "ja", from: "2027-01-16T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/WN-7x6FCeL0", title: "13 wild stages", game: "BrawlerOne", lang: "en", from: "2027-01-16T20:00+09:00" },
    { url: "https://www.youtube.com/shorts/vCgV9rcMcug", title: "比重で3層、プース・カフェ", game: "Bar Craft", lang: "ja", from: "2027-01-19T19:00+09:00" },
    { url: "https://www.youtube.com/shorts/1_Wf8CqyYgI", title: "Layer a pousse-café", game: "Bar Craft", lang: "en", from: "2027-01-19T20:00+09:00" },
    // { url: "https://www.youtube.com/watch?v=XXXXXXXXXXX", title: "SUPERNOVA 公式トレーラー", game: "SUPERNOVA" },
    // { url: "https://www.youtube.com/shorts/XXXXXXXXXXX", title: "1分でわかる Palette Bullet", game: "Palette Bullet" },
    // { url: "https://www.tiktok.com/@tkysoft777/video/1234567890123456789", title: "BrawlerOne 4人対戦", game: "BrawlerOne" },
  ]
};
