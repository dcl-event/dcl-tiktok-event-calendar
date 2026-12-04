/* ══════════════════════════════════════════════════════════════
   PRIDE 歴代優勝者 ─ ここが名簿の正本です
   ──────────────────────────────────────────────────────────────
   大会ページはこのファイルを読んで、出場者の名前の左に王冠を出します。
   殿堂入りのボードもここを読みます。
   月ごとのデータファイル(pride5-data.js など)に書く必要はありません。
   大会が終わったら、ここに1行足すだけで、以降の全ページに反映されます。

     ev    : 大会の名前。第3回までは「PRIDE 第N回」、
             11月からは「PRIDE with FEST ◯月」（2026-11-09に回次表記をやめたため）
     ttl   : 称号。初めての回の優勝者は「初代王者」と書く（第1回であることに価値を置く）
     label : 王冠にカーソルを乗せたとき（スマホは長押し）に出る文字。
             ev と ttl をつないだもの。古いページがこれを読むので残しています
     div   : 王冠の色。"TOP"=赤 / "MIDDLE"=金
     name  : ライバー名。user が無い人はこの名前で突き合わせます
     user  : TikTokのユーザー名(@なし)。同じ表示名の人が実在するので、
             分かるかぎりこちらで突き合わせます（名前が変わっても追えます）
     when  : いつの大会か

   ※大会の数え方
     赤（TOP）は 第1回→第2回→第3回 と続き、11月から月の名前になりました。
     黄（MIDDLE）は2026年10月に始まった別の系列で、第1回から数え直します。
   ══════════════════════════════════════════════════════════════ */
window.PRIDE_CHAMPIONS = [
  { ev: "PRIDE 第1回",            ttl: "初代王者",
    label: "PRIDE 第1回 ／ 初代王者",
    div: "TOP",    name: "イマミオ",       user: "",              when: "",
    note: "表記はカタカナで「イマミオ」。8月の DCL MATCH とは別の大会（2026-11-17 福本確認）" },

  { ev: "PRIDE 第2回",            ttl: "優勝",
    label: "PRIDE 第2回 優勝",
    div: "TOP",    name: "ぐでち。🍳💫",   user: "gudechi11131",  when: "2026年9月" },

  { ev: "PRIDE 第3回",            ttl: "TOP 優勝",
    label: "PRIDE 第3回 TOP 優勝",
    div: "TOP",    name: "おどぎ",         user: "odogiwww",      when: "2026年10月" },

  { ev: "PRIDE 第1回 MIDDLE",     ttl: "MIDDLE 初代王者",
    label: "PRIDE 第1回 MIDDLE ／ 初代王者",
    div: "MIDDLE", name: "絢斗-ｹﾝﾄ-",      user: "kent.room0235", when: "2026年10月" },

  /* 11月から「第N回」の数え方をやめたので、ここから月で書いています（2026-11-09の決定） */
  { ev: "PRIDE with FEST 11月",   ttl: "TOP 優勝",
    label: "PRIDE with FEST 11月 TOP 優勝",
    div: "TOP",    name: "いぶ将軍🪭",     user: "eve_122394",    when: "2026年11月" },

  { ev: "PRIDE with FEST 11月",   ttl: "MIDDLE 優勝",
    label: "PRIDE with FEST 11月 MIDDLE 優勝",
    div: "MIDDLE", name: "工藤阿弥香🤍🪽", user: "ayakakudo0210", when: "2026年11月" }
];
