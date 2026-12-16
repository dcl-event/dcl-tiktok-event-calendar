/* ══════════════════════════════════════════════════════════════
   PRIDE 歴代王者 ─ ここが名簿の正本です
   ──────────────────────────────────────────────────────────────
   大会ページはこのファイルを読んで、出場者の名前の左に王冠を出します。
   ページ下の「歴代王者」もここを読みます。
   月ごとのデータファイル(pride5-data.js など)に書く必要はありません。
   大会が終わったら、ここに1行足すだけで、以降の全ページに反映されます。

   ■ 肩書きの数え方（2026-12-16 福本判断で変更）
     「PRIDE with FEST」は11月から始まった新しいシリーズなので、
     代はその中だけで数える。11月が初代、12月が2代目。
       🔴TOP     11月 いぶ将軍🪭 ＝初代 → 12月 もえの湯♨️ ＝2代目
       🟡MIDDLE  11月 工藤阿弥香🤍🪽 ＝初代 → 12月 ひな🌻🦀🍜 ＝2代目
     それより前の PRIDE 第1回〜第3回は別の系列なので、代を付けず
     「PRIDE 第N回 王者」と書く。混ぜて通算で数えない。
     次の王者を足すときは、with FEST の中でいちばん大きい代に1を足すこと。

     ⚠️ 優勝カードに出る大きな肩書きは、ここではなく月ごとのデータファイル
        (assets/pride5-data.js など)の championTitle です。両方直すこと。

     ev    : 大会の名前。第3回までは「PRIDE 第N回」、
             11月からは「PRIDE with FEST ◯月」（2026-11-09に回次表記をやめたため）
     ttl   : 肩書き。「初代王者」「2代目王者」…。
             部門名は入れない（ページ側が🔴🟡で分けて並べるため）
     label : 王冠にカーソルを乗せたとき（スマホは長押し）に出る文字。
             こちらは部門名まで入れる（単体で見られるので）
     div   : 王冠の色と並べる棚。"TOP"=赤 / "MIDDLE"=金
     name  : ライバー名。user が無い人はこの名前で突き合わせます
     user  : TikTokのユーザー名(@なし)。同じ表示名の人が実在するので、
             分かるかぎりこちらで突き合わせます（名前が変わっても追えます）
     when  : いつの大会か
   ══════════════════════════════════════════════════════════════ */
window.PRIDE_CHAMPIONS = [
  /* ── 🔴 TOP の系譜 ── */
  { ev: "PRIDE 第1回",          ttl: "PRIDE 第1回 王者",
    label: "PRIDE 第1回 ／ 王者",
    div: "TOP",    name: "イマミオ",       user: "mio_nico5",     when: "",
    note: "表記はカタカナで「イマミオ」。8月の DCL MATCH とは別の大会（2026-11-17 福本確認）。"
        + "TikTokのユーザー名は 2026-12-04 に福本から。いまの表示名は「ミオ☕️🌿夜カフェ」" },

  { ev: "PRIDE 第2回",          ttl: "PRIDE 第2回 王者",
    label: "PRIDE 第2回 ／ 王者",
    div: "TOP",    name: "ぐでち。🍳💫",   user: "gudechi11131",  when: "2026年9月" },

  { ev: "PRIDE 第3回",          ttl: "PRIDE 第3回 王者",
    label: "PRIDE 第3回 TOP ／ 王者",
    div: "TOP",    name: "おどぎ",         user: "odogiwww",      when: "2026年10月" },

  /* 11月から「第N回」の数え方をやめたので、ここから月で書いています（2026-11-09の決定） */
  { ev: "PRIDE with FEST 11月", ttl: "PRIDE with FEST 初代王者",
    label: "PRIDE with FEST 11月 TOP ／ 初代王者",
    div: "TOP",    name: "いぶ将軍🪭",     user: "eve_122394",    when: "2026年11月" },

  { ev: "PRIDE with FEST 12月", ttl: "PRIDE with FEST 2代目王者",
    label: "PRIDE with FEST 12月 TOP ／ 2代目王者",
    div: "TOP",    name: "もえの湯♨️",     user: "moena0604",     when: "2026年12月" },

  /* ── 🟡 MIDDLE の系譜（2026年10月に始まった別の系列）── */
  { ev: "PRIDE 第1回 MIDDLE",   ttl: "PRIDE 第1回 王者",
    label: "PRIDE 第1回 MIDDLE ／ 王者",
    div: "MIDDLE", name: "絢斗-ｹﾝﾄ-",      user: "kent.room0235", when: "2026年10月" },

  { ev: "PRIDE with FEST 11月", ttl: "PRIDE with FEST 初代王者",
    label: "PRIDE with FEST 11月 MIDDLE ／ 初代王者",
    div: "MIDDLE", name: "工藤阿弥香🤍🪽", user: "ayakakudo0210", when: "2026年11月" },

  { ev: "PRIDE with FEST 12月", ttl: "PRIDE with FEST 2代目王者",
    label: "PRIDE with FEST 12月 MIDDLE ／ 2代目王者",
    div: "MIDDLE", name: "ひな🌻🦀🍜",     user: "h8n27kn",       when: "2026年12月" }
];
