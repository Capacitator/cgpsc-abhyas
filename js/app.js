/* CGPSC Abhyas: practice, quick quiz, mock test and mistakes notebook.
   Plain JavaScript, no build step. Data comes from data/questions.js (window.CGPSC_BANK).
   Progress lives in localStorage under LS_KEY. */
(function () {
  'use strict';

  var BANK = window.CGPSC_BANK || { questions: [] };
  var QS = BANK.questions || [];
  var QMAP = new Map(QS.map(function (q) { return [q.id, q]; }));
  var LS_KEY = 'cgpsc-abhyas-v1';
  var MARKS = 2, NEG = 2 / 3, SEC_PER_Q = 72; // real paper: 100 questions, 200 marks, 2 hours, one third negative

  var GROUPS = [
    { key: 'gs', en: 'Paper 1 · Part 1: General Studies', hi: 'प्रश्न पत्र 1 · भाग 1: सामान्य अध्ययन' },
    { key: 'cg', en: 'Paper 1 · Part 2: General Knowledge of Chhattisgarh', hi: 'प्रश्न पत्र 1 · भाग 2: छत्तीसगढ़ का सामान्य ज्ञान' },
    { key: 'apt', en: 'Paper 2: Aptitude Test', hi: 'प्रश्न पत्र 2: योग्यता परीक्षा' }
  ];
  // quota = questions from this topic in one 100-question Paper 1 mock (each part sums to 50)
  var TOPICS = {
    HIS: { g: 'gs', quota: 9, en: 'History of India & National Movement', hi: 'भारत का इतिहास एवं स्वतंत्रता आंदोलन' },
    GEO: { g: 'gs', quota: 7, en: 'Geography of India', hi: 'भारत का भूगोल' },
    POL: { g: 'gs', quota: 8, en: 'Constitution & Polity', hi: 'भारत का संविधान एवं राजव्यवस्था' },
    ECO: { g: 'gs', quota: 6, en: 'Indian Economy', hi: 'भारत की अर्थव्यवस्था' },
    SCI: { g: 'gs', quota: 6, en: 'General Science & Technology', hi: 'सामान्य विज्ञान एवं प्रौद्योगिकी' },
    CUL: { g: 'gs', quota: 5, en: 'Indian Philosophy, Art, Literature & Culture', hi: 'भारतीय दर्शन, कला, साहित्य एवं संस्कृति' },
    CA: { g: 'gs', quota: 7, en: 'Current Affairs & Sports', hi: 'समसामयिक घटनाएँ एवं खेल' },
    ENV: { g: 'gs', quota: 2, en: 'Environment', hi: 'पर्यावरण' },
    CG_HIS: { g: 'cg', quota: 8, en: 'History of Chhattisgarh & Freedom Movement', hi: 'छत्तीसगढ़ का इतिहास एवं स्वतंत्रता आंदोलन में योगदान' },
    CG_GEO: { g: 'cg', quota: 7, en: 'Geography, Climate, Census, Archaeological & Tourist Centres', hi: 'छत्तीसगढ़ का भूगोल, जलवायु, जनगणना, पुरातात्विक एवं पर्यटन केंद्र' },
    CG_CUL: { g: 'cg', quota: 7, en: 'Literature, Music, Dance, Art, Culture, Idioms & Proverbs', hi: 'छत्तीसगढ़ का साहित्य, संगीत, नृत्य, कला, संस्कृति, जनऊला, मुहावरे, हाना' },
    CG_TRB: { g: 'cg', quota: 5, en: 'Tribes, Special Traditions, Teej & Festivals', hi: 'छत्तीसगढ़ की जनजातियाँ, विशेष परंपराएँ, तीज एवं त्योहार' },
    CG_ECO: { g: 'cg', quota: 6, en: 'Economy, Forest & Agriculture', hi: 'छत्तीसगढ़ की अर्थव्यवस्था, वन एवं कृषि' },
    CG_ADM: { g: 'cg', quota: 6, en: 'Administrative Structure, Local Government & Panchayati Raj', hi: 'छत्तीसगढ़ का प्रशासनिक ढाँचा, स्थानीय शासन एवं पंचायती राज' },
    CG_IND: { g: 'cg', quota: 5, en: 'Industry, Energy, Water & Mineral Resources', hi: 'छत्तीसगढ़ में उद्योग, ऊर्जा, जल एवं खनिज संसाधन' },
    CG_CA: { g: 'cg', quota: 6, en: 'Current Affairs of Chhattisgarh', hi: 'छत्तीसगढ़ की समसामयिक घटनाएँ' },
    APT_REASON: { g: 'apt', quota: 0, en: 'Logical Reasoning & Mental Ability', hi: 'तार्किक तर्क एवं मानसिक योग्यता' },
    APT_NUM: { g: 'apt', quota: 0, en: 'Basic Numeracy & Data Interpretation', hi: 'आधारभूत संख्यात्मक योग्यता एवं आँकड़ों की व्याख्या' },
    APT_IPS: { g: 'apt', quota: 0, en: 'Communication, Decision Making & Problem Solving', hi: 'संचार कौशल, निर्णयन एवं समस्या समाधान' },
    APT_HINDI: { g: 'apt', quota: 0, en: 'Hindi Language', hi: 'हिंदी भाषा ज्ञान' },
    APT_CGL: { g: 'apt', quota: 0, en: 'Chhattisgarhi Language', hi: 'छत्तीसगढ़ी भाषा ज्ञान' }
  };
  var TOPIC_KEYS = Object.keys(TOPICS);
  var BY_TOPIC = {};
  TOPIC_KEYS.forEach(function (k) { BY_TOPIC[k] = []; });
  QS.forEach(function (q) { if (BY_TOPIC[q.topic]) BY_TOPIC[q.topic].push(q.id); });

  /* ---------- store ---------- */
  function defaults() { return { lang: 'both', stats: {}, wrong: {}, stars: {}, days: {}, history: [], exam: null }; }
  var S = (function () {
    try { return Object.assign(defaults(), JSON.parse(localStorage.getItem(LS_KEY) || '{}')); }
    catch (e) { return defaults(); }
  })();
  function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { /* storage full or blocked */ } }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }

  function record(q, correct) {
    var st = S.stats[q.id] || { s: 0, r: 0, w: 0, k: 0 };
    st.s++; st.t = Date.now();
    if (correct) { st.r++; st.k = (st.k || 0) + 1; st.l = 'r'; if (S.wrong[q.id] && st.k >= 2) delete S.wrong[q.id]; }
    else { st.w++; st.k = 0; st.l = 'w'; S.wrong[q.id] = Date.now(); }
    S.stats[q.id] = st;
    var d = S.days[today()] || { a: 0, r: 0 };
    d.a++; if (correct) d.r++;
    S.days[today()] = d;
  }
  function streak() {
    var n = 0, d = new Date();
    for (;;) {
      var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (S.days[key] && S.days[key].a > 0) n++;
      else if (n > 0 || key !== today()) break;
      d.setDate(d.getDate() - 1);
      if (n > 3650) break;
    }
    return n;
  }

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // UI text: in the two-language mode short labels show both, full sentences show Hindi only to stay readable
  function L(en, hi) { return S.lang === 'hi' ? hi : S.lang === 'en' ? en : en.length > 34 ? hi : hi + ' · ' + en; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function shuffled(arr, rnd) { var a = arr.slice(); rnd = rnd || Math.random; for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmtTime(sec) { sec = Math.max(0, Math.round(sec)); var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); }
  function fmtNum(n) { return (Math.round(n * 100) / 100).toString(); }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function permFor(q, rnd) { var n = q.options.length, idx = []; for (var i = 0; i < n; i++) idx.push(i); return q.shuffle === false ? idx : shuffled(idx, rnd); }
  function topicName(k) { var t = TOPICS[k]; return t ? L(t.en, t.hi) : k; }
  var app = document.getElementById('app');

  function confirmBox(title, body, yes) {
    var dlg = document.getElementById('confirm-dialog');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-body').textContent = body;
    var y = document.getElementById('confirm-yes'), n = document.getElementById('confirm-no');
    y.textContent = yes || 'OK';
    return new Promise(function (res) {
      function done(v) { y.onclick = n.onclick = dlg.oncancel = null; dlg.close(); res(v); }
      y.onclick = function () { done(true); }; n.onclick = function () { done(false); };
      dlg.oncancel = function (e) { e.preventDefault(); done(false); };
      dlg.showModal();
    });
  }

  /* ---------- question rendering ---------- */
  function colHtml(q, lang, num) {
    var h = '<div class="qcol" lang="' + lang + '">';
    h += '<p class="stem">' + (num ? '<span class="qnum">' + num + '.</span>' : '') + esc(q.q[lang] || q.q.en || q.q.hi) + '</p>';
    if (q.statements && q.statements.length) {
      h += '<ol class="stmts">' + q.statements.map(function (s) { return '<li>' + esc(s[lang] || s.en || s.hi) + '</li>'; }).join('') + '</ol>';
    }
    if (q.match && q.match.left) {
      var n = Math.max(q.match.left.length, q.match.right.length);
      h += '<table class="match"><thead><tr><th colspan="2">' + (lang === 'hi' ? 'कॉलम – I' : 'Column – I') + '</th><th colspan="2">' + (lang === 'hi' ? 'कॉलम – II' : 'Column – II') + '</th></tr></thead><tbody>';
      for (var i = 0; i < n; i++) {
        var l = q.match.left[i], r = q.match.right[i];
        h += '<tr><td>' + (l ? (i + 1) + '.' : '') + '</td><td>' + (l ? esc(l[lang] || l.en || l.hi) : '') + '</td><td>' + (r ? 'abcdefgh'[i] + '.' : '') + '</td><td>' + (r ? esc(r[lang] || r.en || r.hi) : '') + '</td></tr>';
      }
      h += '</tbody></table>';
    }
    if (q.tail) h += '<p class="stem">' + esc(q.tail[lang] || q.tail.en || q.tail.hi) + '</p>';
    return h + '</div>';
  }
  function qTextHtml(q, num) {
    if (S.lang === 'both' && q.q.hi && q.q.en) return '<div class="qtext both">' + colHtml(q, 'hi', num) + colHtml(q, 'en', num) + '</div>';
    return '<div class="qtext">' + colHtml(q, S.lang === 'en' ? 'en' : 'hi', num) + '</div>';
  }
  function optText(o) {
    var hi = o.hi, en = o.en;
    if (S.lang === 'hi' || !en) return '<span class="hi" lang="hi">' + esc(hi || en) + '</span>';
    if (S.lang === 'en' || !hi || hi === en) return '<span class="en">' + esc(en) + '</span>';
    return '<span class="hi" lang="hi">' + esc(hi) + '</span><span class="en">' + esc(en) + '</span>';
  }
  // chosen = original option index or null; reveal = show right/wrong; perm = display order of original indexes
  function optsHtml(q, perm, chosen, reveal, disabled) {
    return '<div class="opts">' + perm.map(function (orig, pos) {
      var cls = 'opt', mark = '';
      if (reveal) {
        if (orig === q.answer) { cls += ' correct'; mark = '✓'; }
        else if (orig === chosen) { cls += ' wrong'; mark = '✗'; }
      } else if (orig === chosen) cls += ' sel';
      return '<button type="button" class="' + cls + '" data-act="pick" data-opt="' + orig + '"' + (disabled ? ' disabled' : '') + '>' +
        '<span class="lab">(' + 'ABCDEF'[pos] + ')</span><span class="txt">' + optText(q.options[orig]) + '</span><span class="mark">' + mark + '</span></button>';
    }).join('') + '</div>';
  }
  function explainHtml(q, wasWrong) {
    if (!q.exp) return '';
    var h = '<div class="explain' + (wasWrong ? ' was-wrong' : '') + '"><h4>' + L('Explanation', 'व्याख्या') + '</h4>';
    if (S.lang !== 'en' && q.exp.hi) h += '<p lang="hi">' + esc(q.exp.hi) + '</p>';
    if (S.lang !== 'hi' && q.exp.en) h += '<p class="' + (S.lang === 'both' && q.exp.hi ? 'en' : '') + '">' + esc(q.exp.en) + '</p>';
    if (q.asOf) h += '<div class="asof">' + L('Fact as of', 'तथ्य की स्थिति') + ': ' + esc(q.asOf) + '</div>';
    return h + '</div>';
  }
  function metaHtml(q, left) {
    return '<div class="qmeta"><span>' + left + '</span><span class="row"><span class="tag">' + esc(topicName(q.topic)) + '</span>' +
      '<button type="button" class="star' + (S.stars[q.id] ? ' on' : '') + '" data-act="star" data-id="' + esc(q.id) + '" title="Bookmark">' + (S.stars[q.id] ? '★' : '☆') + '</button></span></div>';
  }

  /* ---------- question selection ---------- */
  function pick(opts) {
    var pool = QS.filter(function (q) { return opts.topics.has(q.topic); });
    if (opts.filter === 'new') pool = pool.filter(function (q) { return !S.stats[q.id]; });
    if (opts.filter === 'wrong') pool = pool.filter(function (q) { return S.wrong[q.id]; });
    if (opts.filter === 'star') pool = pool.filter(function (q) { return S.stars[q.id]; });
    pool = shuffled(pool);
    // least-seen first so practice keeps reaching new questions
    pool.sort(function (a, b) { return ((S.stats[a.id] || {}).s || 0) - ((S.stats[b.id] || {}).s || 0); });
    return pool.slice(0, opts.n).map(function (q) { return q.id; });
  }
  function topicsOf(group) { return new Set(TOPIC_KEYS.filter(function (k) { return TOPICS[k].g === group; })); }
  function paper1Topics() { return new Set(TOPIC_KEYS.filter(function (k) { return TOPICS[k].g !== 'apt'; })); }

  var FIXED_MOCKS = (function () {
    var rnd = mulberry32(20261212), per = {}, n = 99;
    TOPIC_KEYS.forEach(function (k) {
      if (TOPICS[k].g === 'apt') return;
      per[k] = shuffled(BY_TOPIC[k].slice().sort(), rnd);
      n = Math.min(n, Math.floor(per[k].length / TOPICS[k].quota));
    });
    n = Math.min(n, 6);
    var mocks = [];
    for (var m = 0; m < n; m++) {
      var parts = { gs: [], cg: [] };
      TOPIC_KEYS.forEach(function (k) { var t = TOPICS[k]; if (t.g === 'apt') return; parts[t.g] = parts[t.g].concat(per[k].slice(m * t.quota, (m + 1) * t.quota)); });
      mocks.push(shuffled(parts.gs, rnd).concat(shuffled(parts.cg, rnd)));
    }
    return mocks;
  })();
  function randomPart(group, total) {
    var ids = [], rest = [];
    TOPIC_KEYS.forEach(function (k) {
      var t = TOPICS[k]; if (t.g !== group) return;
      var want = Math.round(t.quota * total / 50);
      var got = pick({ topics: new Set([k]), n: BY_TOPIC[k].length, filter: 'all' });
      ids = ids.concat(got.slice(0, want)); rest = rest.concat(got.slice(want));
    });
    rest = shuffled(rest);
    while (ids.length < total && rest.length) ids.push(rest.pop());
    return shuffled(ids.slice(0, total));
  }

  /* ---------- views ---------- */
  var P = null;         // running practice-style session (memory only)
  var tick = null;      // interval handle
  var resFilter = 'all';

  function setNav(name) {
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var wb = Object.keys(S.wrong).filter(function (id) { return QMAP.has(id); }).length, b = document.getElementById('wrong-badge');
    b.hidden = !wb; b.textContent = wb;
  }
  function overall() {
    var seen = 0, att = 0, right = 0;
    Object.keys(S.stats).forEach(function (id) { if (!QMAP.has(id)) return; var s = S.stats[id]; seen++; att += s.s; right += s.r; });
    return { seen: seen, att: att, right: right };
  }

  function viewHome() {
    setNav('');
    var o = overall(), td = S.days[today()] || { a: 0, r: 0 }, wb = Object.keys(S.wrong).filter(function (id) { return QMAP.has(id); }).length;
    var h = '<h1>' + L('CGPSC Prelims practice', 'सीजीपीएससी प्रारंभिक परीक्षा अभ्यास') + '</h1>' +
      '<p class="sub">' + QS.length + ' ' + L('original bilingual questions on the real paper pattern: 4 options, +2 for a right answer, one third negative.', 'मौलिक द्विभाषी प्रश्न, वास्तविक प्रश्न पत्र के पैटर्न पर: 4 विकल्प, सही उत्तर पर +2, एक तिहाई ऋणात्मक अंकन।') + '</p>';
    if (S.exam) h += '<article><div class="spread"><span><strong>' + esc(S.exam.name) + '</strong> ' + L('is in progress.', 'जारी है।') + '</span><a role="button" href="#/exam">' + L('Resume test', 'टेस्ट जारी रखें') + '</a></div></article>';
    h += '<div class="statbar">' +
      '<div class="stat"><b>' + o.seen + '<small class="muted"> / ' + QS.length + '</small></b><span>' + L('questions attempted', 'प्रश्न हल किए') + '</span></div>' +
      '<div class="stat"><b>' + pct(o.right, o.att) + '%</b><span>' + L('accuracy', 'शुद्धता') + '</span></div>' +
      '<div class="stat"><b>' + td.a + '</b><span>' + L('answered today', 'आज हल किए') + '</span></div>' +
      '<div class="stat"><b>' + streak() + '</b><span>' + L('day streak', 'लगातार दिन') + '</span></div>' +
      '<div class="stat"><b>' + wb + '</b><span>' + L('in mistakes notebook', 'गलतियों की कॉपी में') + '</span></div></div>';
    h += '<div class="tiles">' +
      tile(L('Practice by topic', 'विषयवार अभ्यास'), L('Pick syllabus topics, answer one by one and see the explanation at once.', 'विषय चुनें, एक-एक प्रश्न हल करें और तुरंत व्याख्या देखें।'), '#/practice', L('Start practice', 'अभ्यास शुरू करें')) +
      tile(L('Quick 10', 'झटपट 10'), L('Ten mixed questions when you have five minutes.', 'पाँच मिनट हों तो दस मिले-जुले प्रश्न।'), '#/quick', L('Quick questions', 'झटपट प्रश्न')) +
      tile(L('Mock test', 'मॉक टेस्ट'), L('Full Paper 1: 100 questions, 2 hours, 200 marks, with negative marking and analysis.', 'पूरा प्रश्न पत्र 1: 100 प्रश्न, 2 घंटे, 200 अंक, ऋणात्मक अंकन और विश्लेषण सहित।'), '#/mock', L('Choose a mock', 'मॉक चुनें')) +
      tile(L('Review mistakes', 'गलतियाँ दोहराएँ'), L('Questions you got wrong wait here (' + wb + ' now). Two correct answers in a row clear one.', 'गलत हुए प्रश्न यहाँ जमा होते हैं (अभी ' + wb + ')। लगातार दो सही उत्तर पर प्रश्न हट जाता है।'), '#/review', L('Open notebook', 'कॉपी खोलें')) +
      '</div>';
    h += '<h2>' + L('Progress by topic', 'विषयवार प्रगति') + '</h2><div class="overflow-auto"><table class="topics"><thead><tr><th>' + L('Topic', 'विषय') + '</th><th class="right">' + L('Done', 'हल') + '</th><th>' + L('Coverage', 'कवरेज') + '</th><th class="right">' + L('Accuracy', 'शुद्धता') + '</th><th></th></tr></thead><tbody>';
    GROUPS.forEach(function (g) {
      var keys = TOPIC_KEYS.filter(function (k) { return TOPICS[k].g === g.key && BY_TOPIC[k].length; });
      if (!keys.length) return;
      h += '<tr class="group"><th colspan="5">' + esc(L(g.en, g.hi)) + '</th></tr>';
      keys.forEach(function (k) {
        var ids = BY_TOPIC[k], seen = 0, att = 0, right = 0;
        ids.forEach(function (id) { var s = S.stats[id]; if (s) { seen++; att += s.s; right += s.r; } });
        h += '<tr><td>' + esc(topicName(k)) + '</td><td class="right nowrap">' + seen + ' / ' + ids.length + '</td><td><progress value="' + seen + '" max="' + ids.length + '"></progress></td><td class="right">' + (att ? pct(right, att) + '%' : '–') + '</td><td class="right"><a href="#/practice/' + k + '">' + L('Practice', 'अभ्यास') + '</a></td></tr>';
      });
    });
    h += '</tbody></table></div>';
    if (S.history.length) {
      h += '<h2>' + L('Recent tests', 'हाल के टेस्ट') + '</h2><div class="overflow-auto"><table class="topics"><tbody>' + S.history.slice(0, 8).map(function (r, i) {
        return '<tr><td>' + esc(r.name) + '</td><td class="nowrap muted">' + new Date(r.ts).toLocaleDateString() + '</td><td class="right nowrap"><strong>' + fmtNum(r.score) + '</strong> / ' + r.max + '</td><td class="right"><a href="#/result/' + i + '">' + L('Analysis', 'विश्लेषण') + '</a></td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    h += '<p class="small"><a href="#/stars">' + L('Bookmarked questions', 'बुकमार्क किए प्रश्न') + ' (' + Object.keys(S.stars).length + ')</a> · <a href="#/about">' + L('Exam pattern, sources, backup', 'परीक्षा पैटर्न, स्रोत, बैकअप') + '</a></p>';
    app.innerHTML = h;
  }
  function tile(title, body, href, cta) { return '<article><h3>' + esc(title) + '</h3><p>' + esc(body) + '</p><a role="button" href="' + href + '">' + esc(cta) + '</a></article>'; }

  function viewPractice(pre) {
    setNav('practice');
    var h = '<h1>' + L('Practice by topic', 'विषयवार अभ्यास') + '</h1><p class="sub">' + L('Each answer is checked at once, with an explanation.', 'हर उत्तर तुरंत जाँचा जाता है, व्याख्या सहित।') + '</p><form id="practice-form">';
    GROUPS.forEach(function (g) {
      var keys = TOPIC_KEYS.filter(function (k) { return TOPICS[k].g === g.key && BY_TOPIC[k].length; });
      if (!keys.length) return;
      h += '<fieldset><legend>' + esc(L(g.en, g.hi)) + ' <a href="#" class="small" data-act="toggle-group" data-group="' + g.key + '">' + L('all / none', 'सभी / कोई नहीं') + '</a></legend><div class="topic-pick">';
      keys.forEach(function (k) {
        var checked = pre ? pre === k : g.key !== 'apt';
        h += '<label><input type="checkbox" name="topic" value="' + k + '" data-group="' + g.key + '"' + (checked ? ' checked' : '') + '> ' + esc(topicName(k)) + ' <span class="cnt">(' + BY_TOPIC[k].length + ')</span></label>';
      });
      h += '</div></fieldset>';
    });
    h += '<fieldset class="inline-opts"><legend>' + L('How many questions', 'कितने प्रश्न') + '</legend>' + [10, 20, 30, 50].map(function (n) { return '<label><input type="radio" name="n" value="' + n + '"' + (n === 20 ? ' checked' : '') + '> ' + n + '</label>'; }).join('') + '</fieldset>';
    h += '<fieldset class="inline-opts"><legend>' + L('Which questions', 'कौन से प्रश्न') + '</legend>' +
      '<label><input type="radio" name="filter" value="all" checked> ' + L('All (new ones first)', 'सभी (नए पहले)') + '</label>' +
      '<label><input type="radio" name="filter" value="new"> ' + L('Only not attempted', 'केवल जो हल नहीं किए') + '</label>' +
      '<label><input type="radio" name="filter" value="wrong"> ' + L('Only my mistakes', 'केवल मेरी गलतियाँ') + '</label>' +
      '<label><input type="radio" name="filter" value="star"> ' + L('Only bookmarked', 'केवल बुकमार्क') + '</label></fieldset>';
    h += '<button type="submit">' + L('Start', 'शुरू करें') + '</button></form>';
    app.innerHTML = h;
  }

  function startSession(kind, title, ids, back) {
    if (!ids.length) { app.insertAdjacentHTML('afterbegin', '<article class="explain was-wrong">' + L('No questions match that choice.', 'इस चयन में कोई प्रश्न नहीं मिला।') + '</article>'); window.scrollTo(0, 0); return; }
    var perm = {}; ids.forEach(function (id) { perm[id] = permFor(QMAP.get(id)); });
    P = { kind: kind, title: title, ids: ids, perm: perm, i: 0, ans: {}, t0: Date.now(), back: back || '#/' };
    if (location.hash === '#/run') viewRun(); else location.hash = '#/run';
  }

  function viewRun() {
    if (!P) { location.hash = '#/'; return; }
    setNav(P.kind === 'quick' ? 'quick' : P.kind === 'review' ? 'review' : 'practice');
    if (P.i >= P.ids.length) return viewRunDone();
    var id = P.ids[P.i], q = QMAP.get(id), answered = Object.prototype.hasOwnProperty.call(P.ans, id), chosen = P.ans[id];
    var right = P.ids.filter(function (x) { return P.ans[x] === QMAP.get(x).answer; }).length, done = Object.keys(P.ans).length;
    var h = '<div class="spread"><strong>' + esc(P.title) + '</strong><span class="small muted">' + L('Score', 'स्कोर') + ' ' + right + ' / ' + done + ' · <a href="#" data-act="end-run">' + L('End', 'समाप्त') + '</a></span></div>' +
      '<progress class="sess-progress" value="' + (P.i + (answered ? 1 : 0)) + '" max="' + P.ids.length + '"></progress>' +
      '<article class="qcard">' + metaHtml(q, L('Question', 'प्रश्न') + ' ' + (P.i + 1) + ' / ' + P.ids.length) + qTextHtml(q) + optsHtml(q, P.perm[id], answered ? chosen : null, answered, answered);
    if (answered) h += explainHtml(q, chosen !== q.answer);
    h += '<div class="qnav"><span class="small muted">' + (answered ? '' : L('Keys: 1–4 to answer', 'कुंजी: उत्तर के लिए 1–4')) + '</span>' +
      (answered ? '<button type="button" data-act="next" id="next-btn">' + (P.i + 1 >= P.ids.length ? L('Finish', 'समाप्त करें') : L('Next', 'अगला') + ' →') + '</button>' : '<button type="button" class="secondary outline" data-act="skip">' + L('Skip', 'छोड़ें') + '</button>') + '</div></article>';
    app.innerHTML = h;
  }
  function viewRunDone() {
    var ids = P.ids, right = 0, wrong = 0;
    ids.forEach(function (id) { if (!Object.prototype.hasOwnProperty.call(P.ans, id) || P.ans[id] == null) return; if (P.ans[id] === QMAP.get(id).answer) right++; else wrong++; });
    var wrongIds = ids.filter(function (id) { return P.ans[id] != null && P.ans[id] !== QMAP.get(id).answer; });
    var h = '<h1>' + esc(P.title) + ': ' + L('done', 'पूरा') + '</h1><div class="score">' +
      '<div class="stat big"><b>' + right + ' / ' + ids.length + '</b><span>' + L('correct', 'सही') + '</span></div>' +
      '<div class="stat"><b class="res-bad">' + wrong + '</b><span>' + L('wrong', 'गलत') + '</span></div>' +
      '<div class="stat"><b>' + (ids.length - right - wrong) + '</b><span>' + L('skipped', 'छोड़े') + '</span></div>' +
      '<div class="stat"><b>' + fmtTime((Date.now() - P.t0) / 1000) + '</b><span>' + L('time', 'समय') + '</span></div></div><div class="row">' +
      (wrongIds.length ? '<button type="button" data-act="retry-wrong">' + L('Retry the wrong ones', 'गलत प्रश्न दोबारा करें') + ' (' + wrongIds.length + ')</button>' : '') +
      '<a role="button" class="secondary" href="' + P.back + '">' + L('New set', 'नया सेट') + '</a><a role="button" class="secondary outline" href="#/">' + L('Home', 'होम') + '</a></div>' +
      reviewListHtml(ids, P.perm, P.ans, 'all');
    app.innerHTML = h; window.scrollTo(0, 0);
  }
  function reviewListHtml(ids, perm, ans, filter) {
    var h = '';
    ids.forEach(function (id, i) {
      var q = QMAP.get(id); if (!q) return;
      var c = ans[id], state = c == null ? 'skip' : c === q.answer ? 'ok' : 'bad';
      if (filter !== 'all' && filter !== state) return;
      h += '<div class="review-item">' + metaHtml(q, L('Q', 'प्र.') + ' ' + (i + 1) + ' <span class="verdict ' + state + '">' + (state === 'ok' ? L('Correct', 'सही') : state === 'bad' ? L('Wrong', 'गलत') : L('Skipped', 'छोड़ा')) + '</span>') +
        qTextHtml(q) + optsHtml(q, (perm && perm[id]) || permFor(Object.assign({}, q, { shuffle: false })), c == null ? null : c, true, true) + explainHtml(q, state === 'bad') + '</div>';
    });
    return h || '<p class="muted">' + L('Nothing in this filter.', 'इस फ़िल्टर में कुछ नहीं।') + '</p>';
  }

  function viewQuick() {
    setNav('quick');
    var sets = [
      ['mix', L('Mixed Paper 1', 'मिश्रित प्रश्न पत्र 1'), paper1Topics()],
      ['cg', L('Chhattisgarh GK', 'छत्तीसगढ़ सामान्य ज्ञान'), topicsOf('cg')],
      ['gs', L('General Studies', 'सामान्य अध्ययन'), topicsOf('gs')],
      ['ca', L('Current affairs (India + Chhattisgarh)', 'समसामयिकी (भारत + छत्तीसगढ़)'), new Set(['CA', 'CG_CA'])],
      ['apt', L('Aptitude (Paper 2)', 'योग्यता (प्रश्न पत्र 2)'), topicsOf('apt')]
    ];
    var h = '<h1>' + L('Quick 10', 'झटपट 10') + '</h1><p class="sub">' + L('Ten questions, instant answers. New questions come first.', 'दस प्रश्न, तुरंत उत्तर। नए प्रश्न पहले आते हैं।') + '</p><div class="tiles">';
    sets.forEach(function (s) {
      var n = QS.filter(function (q) { return s[2].has(q.topic); }).length;
      if (n) h += '<article><h3>' + esc(s[1]) + '</h3><p>' + n + ' ' + L('questions in the bank', 'प्रश्न उपलब्ध') + '</p><button type="button" data-act="quick" data-set="' + s[0] + '">' + L('Start 10', '10 शुरू करें') + '</button></article>';
    });
    app.innerHTML = h + '</div>';
    viewQuick.sets = sets;
  }

  function viewMock() {
    setNav('mock');
    var h = '<h1>' + L('Mock tests', 'मॉक टेस्ट') + '</h1><p class="sub">' + L('Exam conditions: timer, question palette, no answers until you submit. +2 for correct, −2/3 for wrong, 0 for blank.', 'परीक्षा जैसी स्थिति: टाइमर, प्रश्न पैलेट, जमा करने तक उत्तर नहीं। सही पर +2, गलत पर −2/3, खाली पर 0।') + '</p>';
    if (S.exam) h += '<article><div class="spread"><span><strong>' + esc(S.exam.name) + '</strong> ' + L('is in progress.', 'जारी है।') + '</span><span class="row"><a role="button" href="#/exam">' + L('Resume', 'जारी रखें') + '</a><button type="button" class="secondary outline" data-act="discard-exam">' + L('Discard', 'हटाएँ') + '</button></span></div></article>';
    h += '<h2>' + L('Paper 1: General Studies (full length)', 'प्रश्न पत्र 1: सामान्य अध्ययन (पूर्ण)') + '</h2><div class="tiles">';
    FIXED_MOCKS.forEach(function (ids, i) {
      var best = null; S.history.forEach(function (r) { if (r.key === 'fixed-' + i && (best == null || r.score > best)) best = r.score; });
      h += '<article><h3>' + L('Mock', 'मॉक') + ' ' + (i + 1) + '</h3><p>100 ' + L('questions · 120 min · 200 marks', 'प्रश्न · 120 मिनट · 200 अंक') + (best != null ? '<br><strong>' + L('Best', 'सर्वश्रेष्ठ') + ': ' + fmtNum(best) + '</strong>' : '') + '</p><button type="button" data-act="mock" data-kind="fixed" data-i="' + i + '">' + (best != null ? L('Retake', 'दोबारा दें') : L('Start', 'शुरू करें')) + '</button></article>';
    });
    h += '<article><h3>' + L('Random full mock', 'रैंडम पूर्ण मॉक') + '</h3><p>' + L('A fresh 100-question paper in the real topic mix, preferring questions you have not seen.', 'वास्तविक विषय अनुपात में नया 100 प्रश्नों का पेपर, नए प्रश्नों को वरीयता।') + '</p><button type="button" class="secondary" data-act="mock" data-kind="random">' + L('Start', 'शुरू करें') + '</button></article></div>';
    h += '<h2>' + L('Shorter tests', 'छोटे टेस्ट') + '</h2><div class="tiles">' +
      '<article><h3>' + L('Half mock', 'अर्ध मॉक') + '</h3><p>50 ' + L('questions · 60 min (25 GS + 25 Chhattisgarh)', 'प्रश्न · 60 मिनट (25 सा.अ. + 25 छत्तीसगढ़)') + '</p><button type="button" class="secondary" data-act="mock" data-kind="half">' + L('Start', 'शुरू करें') + '</button></article>' +
      '<article><h3>' + L('Part 1 only: General Studies', 'केवल भाग 1: सामान्य अध्ययन') + '</h3><p>50 ' + L('questions · 60 min', 'प्रश्न · 60 मिनट') + '</p><button type="button" class="secondary" data-act="mock" data-kind="gs">' + L('Start', 'शुरू करें') + '</button></article>' +
      '<article><h3>' + L('Part 2 only: Chhattisgarh', 'केवल भाग 2: छत्तीसगढ़') + '</h3><p>50 ' + L('questions · 60 min', 'प्रश्न · 60 मिनट') + '</p><button type="button" class="secondary" data-act="mock" data-kind="cg">' + L('Start', 'शुरू करें') + '</button></article>';
    var aptN = QS.filter(function (q) { return TOPICS[q.topic] && TOPICS[q.topic].g === 'apt'; }).length;
    if (aptN >= 20) { var an = Math.min(100, aptN >= 100 ? 100 : 50, aptN); h += '<article><h3>' + L('Paper 2: Aptitude', 'प्रश्न पत्र 2: योग्यता परीक्षा') + '</h3><p>' + an + ' ' + L('questions · ', 'प्रश्न · ') + Math.round(an * SEC_PER_Q / 60) + ' ' + L('min · qualifying paper (33%)', 'मिनट · क्वालिफाइंग पेपर (33%)') + '</p><button type="button" class="secondary" data-act="mock" data-kind="apt">' + L('Start', 'शुरू करें') + '</button></article>'; }
    h += '</div>';
    if (S.history.length) {
      h += '<h2>' + L('Past attempts', 'पिछले प्रयास') + '</h2><div class="overflow-auto"><table class="topics"><thead><tr><th>' + L('Test', 'टेस्ट') + '</th><th>' + L('Date', 'दिनांक') + '</th><th class="right">' + L('Score', 'स्कोर') + '</th><th class="right">✓ / ✗ / –</th><th></th></tr></thead><tbody>' + S.history.map(function (r, i) {
        return '<tr><td>' + esc(r.name) + '</td><td class="nowrap muted">' + new Date(r.ts).toLocaleDateString() + '</td><td class="right nowrap"><strong>' + fmtNum(r.score) + '</strong> / ' + r.max + '</td><td class="right nowrap">' + r.correct + ' / ' + r.wrong + ' / ' + r.skipped + '</td><td class="right"><a href="#/result/' + i + '">' + L('Analysis', 'विश्लेषण') + '</a></td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    app.innerHTML = h;
  }
  function startMock(kind, i) {
    var ids, name, key = kind;
    if (kind === 'fixed') { ids = FIXED_MOCKS[i]; name = 'Paper 1 Mock ' + (i + 1); key = 'fixed-' + i; }
    else if (kind === 'random') { ids = randomPart('gs', 50).concat(randomPart('cg', 50)); name = 'Paper 1 Random Mock'; }
    else if (kind === 'half') { ids = randomPart('gs', 25).concat(randomPart('cg', 25)); name = 'Paper 1 Half Mock'; }
    else if (kind === 'gs') { ids = randomPart('gs', 50); name = 'Part 1 General Studies Test'; }
    else if (kind === 'cg') { ids = randomPart('cg', 50); name = 'Part 2 Chhattisgarh Test'; }
    else { var all = pick({ topics: topicsOf('apt'), n: 999, filter: 'all' }); ids = shuffled(all.slice(0, all.length >= 100 ? 100 : Math.min(50, all.length))); name = 'Paper 2 Aptitude Test'; }
    if (!ids || !ids.length) return;
    var perm = {}; ids.forEach(function (id) { perm[id] = permFor(QMAP.get(id)); });
    var dur = ids.length * SEC_PER_Q;
    S.exam = { key: key, name: name, ids: ids, perm: perm, i: 0, ans: {}, marked: {}, visited: {}, startTs: Date.now(), endTs: Date.now() + dur * 1000, durSec: dur };
    save(); location.hash = '#/exam';
  }

  function viewExam() {
    var E = S.exam; if (!E) { location.hash = '#/mock'; return; }
    setNav('mock');
    var id = E.ids[E.i], q = QMAP.get(id);
    E.visited[id] = 1; save();
    var answeredN = E.ids.filter(function (x) { return E.ans[x] != null; }).length;
    var h = '<div class="exam-top"><h1>' + esc(E.name) + '</h1><span>' + L('Time left', 'शेष समय') + ' <span class="timer" id="timer">' + fmtTime((E.endTs - Date.now()) / 1000) + '</span></span></div><div class="exam"><div>' +
      '<article class="qcard">' + metaHtml(q, L('Question', 'प्रश्न') + ' ' + (E.i + 1) + ' / ' + E.ids.length) + qTextHtml(q) + optsHtml(q, E.perm[id], E.ans[id] == null ? null : E.ans[id], false, false) +
      '<div class="qnav"><span class="row"><button type="button" class="secondary outline" data-act="exam-clear">' + L('Clear', 'उत्तर हटाएँ') + '</button><button type="button" class="secondary outline" data-act="exam-mark">' + (E.marked[id] ? L('Unmark', 'चिह्न हटाएँ') : L('Mark for review', 'पुनर्विचार हेतु चिह्नित')) + '</button></span>' +
      '<span class="row"><button type="button" class="secondary" data-act="exam-prev"' + (E.i === 0 ? ' disabled' : '') + '>← ' + L('Previous', 'पिछला') + '</button><button type="button" data-act="exam-next"' + (E.i >= E.ids.length - 1 ? ' disabled' : '') + '>' + L('Save & next', 'सुरक्षित करें व अगला') + ' →</button></span></div></article></div>' +
      '<aside class="exam-side"><div class="spread"><strong>' + answeredN + ' / ' + E.ids.length + '</strong><span class="small muted">' + L('answered', 'उत्तरित') + '</span></div><h4>' + L('Question palette', 'प्रश्न पैलेट') + '</h4><div class="palette">' +
      E.ids.map(function (x, n) {
        var c = (E.ans[x] != null ? 'answered ' : E.visited[x] ? 'visited ' : '') + (E.marked[x] ? 'marked ' : '') + (n === E.i ? 'current' : '');
        return '<button type="button" class="' + c + '" data-act="exam-go" data-i="' + n + '">' + (n + 1) + '</button>';
      }).join('') + '</div><ul class="legend"><li><i class="answered"></i>' + L('Answered', 'उत्तरित') + '</li><li><i class="visited"></i>' + L('Not answered', 'अनुत्तरित') + '</li><li><i></i>' + L('Not visited', 'नहीं देखा') + '</li><li><i class="marked"></i>' + L('Marked', 'चिह्नित') + '</li></ul>' +
      '<button type="button" class="contrast" data-act="exam-submit" style="margin-top:.8rem">' + L('Submit test', 'टेस्ट जमा करें') + '</button></aside></div>';
    app.innerHTML = h;
    startTick();
  }
  function startTick() {
    stopTick();
    tick = setInterval(function () {
      var E = S.exam, el = document.getElementById('timer');
      if (!E || !el) { stopTick(); return; }
      var left = (E.endTs - Date.now()) / 1000;
      el.textContent = fmtTime(left); el.classList.toggle('low', left < 300);
      if (left <= 0) submitExam();
    }, 1000);
  }
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  function submitExam() {
    var E = S.exam; if (!E) return; stopTick();
    var correct = 0, wrong = 0, skipped = 0, byTopic = {};
    E.ids.forEach(function (id) {
      var q = QMAP.get(id), c = E.ans[id], t = byTopic[q.topic] || (byTopic[q.topic] = { n: 0, r: 0, w: 0 });
      t.n++;
      if (c == null) { skipped++; return; }
      if (c === q.answer) { correct++; t.r++; record(q, true); } else { wrong++; t.w++; record(q, false); }
    });
    var res = { key: E.key, name: E.name, ts: Date.now(), ids: E.ids, perm: E.perm, ans: E.ans, durSec: E.durSec, usedSec: Math.min(E.durSec, Math.round((Date.now() - E.startTs) / 1000)), correct: correct, wrong: wrong, skipped: skipped, score: Math.round((correct * MARKS - wrong * NEG) * 100) / 100, max: E.ids.length * MARKS, byTopic: byTopic };
    S.history.unshift(res); S.history = S.history.slice(0, 30); S.exam = null; save();
    resFilter = 'all';
    if (location.hash === '#/result/0') route(); else location.hash = '#/result/0';
  }
  function viewResult(i) {
    setNav('mock');
    var r = S.history[i]; if (!r) { location.hash = '#/mock'; return; }
    var att = r.correct + r.wrong;
    var h = '<h1>' + esc(r.name) + '</h1><p class="sub">' + new Date(r.ts).toLocaleString() + '</p><div class="score">' +
      '<div class="stat big"><b>' + fmtNum(r.score) + '<small class="muted"> / ' + r.max + '</small></b><span>' + L('marks', 'अंक') + ' (' + pct(Math.max(0, r.score), r.max) + '%)</span></div>' +
      '<div class="stat"><b class="res-ok">' + r.correct + '</b><span>' + L('correct', 'सही') + ' (+' + r.correct * MARKS + ')</span></div>' +
      '<div class="stat"><b class="res-bad">' + r.wrong + '</b><span>' + L('wrong', 'गलत') + ' (−' + fmtNum(r.wrong * NEG) + ')</span></div>' +
      '<div class="stat"><b>' + r.skipped + '</b><span>' + L('not attempted', 'अनुत्तरित') + '</span></div>' +
      '<div class="stat"><b>' + pct(r.correct, att) + '%</b><span>' + L('accuracy', 'शुद्धता') + '</span></div>' +
      '<div class="stat"><b>' + fmtTime(r.usedSec) + '</b><span>' + L('time used of', 'समय, कुल') + ' ' + fmtTime(r.durSec) + '</span></div></div>';
    h += '<h2>' + L('Topic-wise analysis', 'विषयवार विश्लेषण') + '</h2><div class="overflow-auto"><table class="topics"><thead><tr><th>' + L('Topic', 'विषय') + '</th><th class="right">' + L('Qs', 'प्रश्न') + '</th><th class="right">✓</th><th class="right">✗</th><th class="right">' + L('Marks', 'अंक') + '</th><th>' + L('Accuracy', 'शुद्धता') + '</th></tr></thead><tbody>' +
      TOPIC_KEYS.filter(function (k) { return r.byTopic[k]; }).map(function (k) {
        var t = r.byTopic[k];
        return '<tr><td>' + esc(topicName(k)) + '</td><td class="right">' + t.n + '</td><td class="right res-ok">' + t.r + '</td><td class="right res-bad">' + t.w + '</td><td class="right">' + fmtNum(t.r * MARKS - t.w * NEG) + '</td><td><progress value="' + t.r + '" max="' + t.n + '"></progress></td></tr>';
      }).join('') + '</tbody></table></div>';
    h += '<h2>' + L('Review answers', 'उत्तरों की समीक्षा') + '</h2><div class="filterbar">' + [['all', L('All', 'सभी') + ' (' + r.ids.length + ')'], ['bad', L('Wrong', 'गलत') + ' (' + r.wrong + ')'], ['skip', L('Skipped', 'छोड़े') + ' (' + r.skipped + ')'], ['ok', L('Correct', 'सही') + ' (' + r.correct + ')']].map(function (f) {
      return '<button type="button" class="' + (resFilter === f[0] ? '' : 'outline secondary') + '" data-act="res-filter" data-f="' + f[0] + '">' + f[1] + '</button>';
    }).join('') + '</div>' + reviewListHtml(r.ids, r.perm, r.ans, resFilter);
    app.innerHTML = h;
  }

  function viewList(kind) {
    setNav(kind === 'wrong' ? 'review' : '');
    var src = kind === 'wrong' ? S.wrong : S.stars;
    var ids = Object.keys(src).filter(function (id) { return QMAP.has(id); }).sort(function (a, b) { return (src[b] || 0) - (src[a] || 0); });
    var title = kind === 'wrong' ? L('Mistakes notebook', 'गलतियों की कॉपी') : L('Bookmarked questions', 'बुकमार्क किए प्रश्न');
    var h = '<h1>' + title + '</h1><p class="sub">' + (kind === 'wrong' ? L('Every question you answer wrong in practice or a mock lands here. Answer it correctly twice in a row and it leaves.', 'अभ्यास या मॉक में गलत हुआ हर प्रश्न यहाँ आता है। लगातार दो बार सही करने पर हट जाता है।') : L('Questions you starred.', 'आपके तारांकित प्रश्न।')) + '</p>';
    if (!ids.length) { app.innerHTML = h + '<article>' + (kind === 'wrong' ? L('No mistakes recorded yet. Do some practice first.', 'अभी कोई गलती दर्ज नहीं। पहले कुछ अभ्यास करें।') : L('Nothing bookmarked yet. Tap the ☆ on any question.', 'अभी कुछ बुकमार्क नहीं। किसी भी प्रश्न पर ☆ दबाएँ।')) + ' <a href="#/practice">' + L('Practice', 'अभ्यास') + '</a></article>'; return; }
    h += '<div class="row" style="margin-bottom:1rem"><button type="button" data-act="list-run" data-kind="' + kind + '" data-n="10">' + L('Practice 10', '10 का अभ्यास') + '</button><button type="button" class="secondary" data-act="list-run" data-kind="' + kind + '" data-n="999">' + L('Practice all', 'सभी का अभ्यास') + ' (' + ids.length + ')</button></div>';
    var counts = {}; ids.forEach(function (id) { var t = QMAP.get(id).topic; counts[t] = (counts[t] || 0) + 1; });
    h += '<p class="small muted">' + TOPIC_KEYS.filter(function (k) { return counts[k]; }).map(function (k) { return esc(topicName(k)) + ': ' + counts[k]; }).join(' · ') + '</p>';
    h += ids.slice(0, 200).map(function (id) {
      var q = QMAP.get(id), st = S.stats[id] || { r: 0, w: 0 };
      return '<details><summary>' + esc((S.lang === 'en' ? q.q.en : q.q.hi || q.q.en).slice(0, 110)) + ' <span class="small muted">· ✓' + st.r + ' ✗' + st.w + '</span></summary>' + metaHtml(q, esc(q.id)) + qTextHtml(q) + optsHtml(q, permFor(Object.assign({}, q, { shuffle: false })), null, true, true) + explainHtml(q) + '</details>';
    }).join('');
    app.innerHTML = h;
  }

  function viewAbout() {
    setNav('');
    var m = BANK.meta || {};
    app.innerHTML = '<h1>' + L('About this site', 'इस साइट के बारे में') + '</h1>' +
      '<h2>' + L('The exam pattern we follow', 'परीक्षा पैटर्न') + '</h2>' +
      '<ul><li>' + L('CGPSC State Service Preliminary Examination has two objective papers, each 100 questions, 200 marks, 2 hours.', 'सीजीपीएससी राज्य सेवा प्रारंभिक परीक्षा में दो वस्तुनिष्ठ प्रश्न पत्र होते हैं, प्रत्येक 100 प्रश्न, 200 अंक, 2 घंटे।') + '</li>' +
      '<li>' + L('Paper 1 (General Studies) decides merit: Part 1 General Studies (50 questions) and Part 2 General Knowledge of Chhattisgarh (50 questions).', 'प्रश्न पत्र 1 (सामान्य अध्ययन) से मेरिट बनती है: भाग 1 सामान्य अध्ययन (50 प्रश्न) और भाग 2 छत्तीसगढ़ का सामान्य ज्ञान (50 प्रश्न)।') + '</li>' +
      '<li>' + L('Paper 2 (Aptitude Test) is qualifying.', 'प्रश्न पत्र 2 (योग्यता परीक्षा) क्वालिफाइंग है।') + '</li>' +
      '<li>' + L('Each question carries 2 marks; one third of the marks (2/3) is deducted for a wrong answer. Recent papers have four options (A–D) and are printed in Hindi and English side by side.', 'प्रत्येक प्रश्न 2 अंक का है; गलत उत्तर पर एक तिहाई (2/3) अंक कटते हैं। हाल के प्रश्न पत्रों में चार विकल्प (A–D) होते हैं और हिंदी व अंग्रेज़ी साथ-साथ छपी होती है।') + '</li></ul>' +
      '<h2>' + L('About the questions', 'प्रश्नों के बारे में') + '</h2><p>' + L('All questions here are original practice questions written for this site after studying the 2017–2025 prelims papers. They are not the Commission\'s questions and this site is not affiliated with CGPSC. Current-affairs questions carry the date their fact was checked. If you find an error, please report it on the GitHub page of this project.', 'यहाँ के सभी प्रश्न 2017–2025 के प्रारंभिक प्रश्न पत्रों के अध्ययन के बाद इस साइट के लिए लिखे गए मौलिक अभ्यास प्रश्न हैं। ये आयोग के प्रश्न नहीं हैं और यह साइट सीजीपीएससी से संबद्ध नहीं है। समसामयिकी प्रश्नों में तथ्य जाँच की तिथि दी गई है। कोई त्रुटि मिले तो कृपया इस प्रोजेक्ट के GitHub पेज पर बताएँ।') + '</p>' +
      '<p class="small muted">' + L('Question bank', 'प्रश्न बैंक') + ': ' + QS.length + ' · ' + L('built', 'निर्मित') + ' ' + esc(m.built || '') + '. ' + L('Official papers and syllabus', 'आधिकारिक प्रश्न पत्र एवं पाठ्यक्रम') + ': <a href="https://psc.cg.gov.in" rel="noopener">psc.cg.gov.in</a></p>' +
      '<h2>' + L('Your progress', 'आपकी प्रगति') + '</h2><p>' + L('Progress is stored only in this browser. Back it up before clearing browser data or changing phone.', 'प्रगति केवल इसी ब्राउज़र में सुरक्षित है। ब्राउज़र डेटा मिटाने या फ़ोन बदलने से पहले बैकअप लें।') + '</p>' +
      '<div class="row"><button type="button" class="secondary" data-act="export">' + L('Download backup', 'बैकअप डाउनलोड करें') + '</button><label role="button" class="secondary outline" style="margin:0">' + L('Restore backup', 'बैकअप बहाल करें') + '<input type="file" id="import-file" accept="application/json" hidden></label><button type="button" class="outline contrast" data-act="reset">' + L('Reset all progress', 'सारी प्रगति मिटाएँ') + '</button></div>';
  }

  /* ---------- router ---------- */
  function route() {
    var parts = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (parts[0] !== 'exam') stopTick();
    switch (parts[0]) {
      case '': viewHome(); break;
      case 'practice': viewPractice(parts[1] && TOPICS[parts[1]] ? parts[1] : null); break;
      case 'run': viewRun(); break;
      case 'quick': viewQuick(); break;
      case 'mock': viewMock(); break;
      case 'exam': viewExam(); break;
      case 'result': viewResult(parseInt(parts[1], 10) || 0); break;
      case 'review': viewList('wrong'); break;
      case 'stars': viewList('stars'); break;
      case 'about': viewAbout(); break;
      default: viewHome();
    }
    if (parts[0] !== 'run' && parts[0] !== 'exam') window.scrollTo(0, 0);
  }

  /* ---------- events ---------- */
  function answerRun(orig) {
    var id = P.ids[P.i]; if (Object.prototype.hasOwnProperty.call(P.ans, id)) return;
    var q = QMAP.get(id); P.ans[id] = orig; record(q, orig === q.answer); save(); viewRun(); setNav(P.kind === 'quick' ? 'quick' : P.kind === 'review' ? 'review' : 'practice');
    var nb = document.getElementById('next-btn'); if (nb) nb.focus({ preventScroll: true });
  }
  app.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el) return;
    var act = el.dataset.act, E = S.exam, inExam = location.hash === '#/exam' && E;
    if (el.tagName === 'A') e.preventDefault();
    if (act === 'star') { var sid = el.dataset.id; if (S.stars[sid]) delete S.stars[sid]; else S.stars[sid] = Date.now(); save(); el.classList.toggle('on', !!S.stars[sid]); el.textContent = S.stars[sid] ? '★' : '☆'; return; }
    if (act === 'pick') {
      var orig = parseInt(el.dataset.opt, 10);
      if (inExam) { E.ans[E.ids[E.i]] = orig; save(); viewExam(); }
      else if (location.hash === '#/run' && P) answerRun(orig);
      return;
    }
    if (act === 'next') { P.i++; viewRun(); window.scrollTo(0, 0); return; }
    if (act === 'skip') { P.ans[P.ids[P.i]] = null; P.i++; viewRun(); window.scrollTo(0, 0); return; }
    if (act === 'end-run') { P.ids = P.ids.slice(0, Math.max(P.i + (Object.prototype.hasOwnProperty.call(P.ans, P.ids[P.i]) ? 1 : 0), 0)); P.i = P.ids.length; if (!P.ids.length) { location.hash = P.back; return; } viewRun(); return; }
    if (act === 'retry-wrong') { var w = P.ids.filter(function (id) { return P.ans[id] != null && P.ans[id] !== QMAP.get(id).answer; }); startSession(P.kind, P.title, shuffled(w), P.back); return; }
    if (act === 'toggle-group') { var boxes = app.querySelectorAll('input[name=topic][data-group=' + el.dataset.group + ']'), anyOff = Array.prototype.some.call(boxes, function (b) { return !b.checked; }); boxes.forEach(function (b) { b.checked = anyOff; }); return; }
    if (act === 'quick') { var set = viewQuick.sets.filter(function (s) { return s[0] === el.dataset.set; })[0]; startSession('quick', L('Quick 10', 'झटपट 10') + ': ' + set[1], pick({ topics: set[2], n: 10, filter: 'all' }), '#/quick'); return; }
    if (act === 'list-run') { var k = el.dataset.kind, src = k === 'wrong' ? S.wrong : S.stars; var ids = shuffled(Object.keys(src).filter(function (id) { return QMAP.has(id); })).slice(0, parseInt(el.dataset.n, 10)); startSession(k === 'wrong' ? 'review' : 'practice', k === 'wrong' ? L('Mistakes', 'गलतियाँ') : L('Bookmarks', 'बुकमार्क'), ids, k === 'wrong' ? '#/review' : '#/stars'); return; }
    if (act === 'mock') {
      var go = function () { startMock(el.dataset.kind, parseInt(el.dataset.i, 10)); };
      if (S.exam) confirmBox(L('Replace the test in progress?', 'जारी टेस्ट बदलें?'), L('Starting a new test discards the one in progress.', 'नया टेस्ट शुरू करने पर जारी टेस्ट हट जाएगा।'), L('Start new', 'नया शुरू करें')).then(function (ok) { if (ok) go(); }); else go();
      return;
    }
    if (act === 'discard-exam') { confirmBox(L('Discard this test?', 'यह टेस्ट हटाएँ?'), L('Your answers in it will be lost.', 'इसके उत्तर मिट जाएँगे।'), L('Discard', 'हटाएँ')).then(function (ok) { if (ok) { S.exam = null; save(); viewMock(); } }); return; }
    if (act === 'res-filter') { resFilter = el.dataset.f; route(); return; }
    if (act === 'export') { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: 'application/json' })); a.download = 'cgpsc-abhyas-progress-' + today() + '.json'; a.click(); return; }
    if (act === 'reset') { confirmBox(L('Reset all progress?', 'सारी प्रगति मिटाएँ?'), L('This clears attempts, mistakes, bookmarks and test history in this browser.', 'इससे इस ब्राउज़र के प्रयास, गलतियाँ, बुकमार्क और टेस्ट इतिहास मिट जाएँगे।'), L('Reset', 'मिटाएँ')).then(function (ok) { if (ok) { var lang = S.lang; S = defaults(); S.lang = lang; save(); route(); } }); return; }
    if (!inExam) return;
    var cur = E.ids[E.i];
    if (act === 'exam-clear') { delete E.ans[cur]; save(); viewExam(); }
    else if (act === 'exam-mark') { if (E.marked[cur]) delete E.marked[cur]; else E.marked[cur] = 1; save(); viewExam(); }
    else if (act === 'exam-prev') { if (E.i > 0) E.i--; save(); viewExam(); window.scrollTo(0, 0); }
    else if (act === 'exam-next') { if (E.i < E.ids.length - 1) E.i++; save(); viewExam(); window.scrollTo(0, 0); }
    else if (act === 'exam-go') { E.i = parseInt(el.dataset.i, 10); save(); viewExam(); window.scrollTo(0, 0); }
    else if (act === 'exam-submit') {
      var un = E.ids.filter(function (x) { return E.ans[x] == null; }).length;
      confirmBox(L('Submit the test?', 'टेस्ट जमा करें?'), (un ? un + ' ' + L('questions are unanswered. ', 'प्रश्न अनुत्तरित हैं। ') : '') + L('You cannot change answers after submitting.', 'जमा करने के बाद उत्तर नहीं बदल सकते।'), L('Submit', 'जमा करें')).then(function (ok) { if (ok) submitExam(); });
    }
  });
  app.addEventListener('submit', function (e) {
    if (e.target.id !== 'practice-form') return;
    e.preventDefault();
    var f = new FormData(e.target), topics = new Set(f.getAll('topic'));
    startSession('practice', L('Practice', 'अभ्यास'), pick({ topics: topics, n: parseInt(f.get('n'), 10), filter: f.get('filter') }), '#/practice');
  });
  app.addEventListener('change', function (e) {
    if (e.target.id !== 'import-file' || !e.target.files[0]) return;
    var rd = new FileReader();
    rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d || typeof d.stats !== 'object') throw 0; S = Object.assign(defaults(), d); save(); location.hash = '#/'; route(); } catch (err) { alert('That file is not a CGPSC Abhyas backup.'); } };
    rd.readAsText(e.target.files[0]);
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.matches('input, select, textarea') || e.metaKey || e.ctrlKey || e.altKey || document.getElementById('confirm-dialog').open) return;
    var n = '1234'.indexOf(e.key); if (n < 0) n = 'abcd'.indexOf(e.key.toLowerCase());
    if (location.hash === '#/run' && P && P.i < P.ids.length) {
      var id = P.ids[P.i], done = Object.prototype.hasOwnProperty.call(P.ans, id);
      if (!done && n >= 0 && n < P.perm[id].length) { answerRun(P.perm[id][n]); e.preventDefault(); }
      else if (done && (e.key === 'ArrowRight' || e.key === 'n')) { P.i++; viewRun(); window.scrollTo(0, 0); }
    } else if (location.hash === '#/exam' && S.exam) {
      var E = S.exam, cur = E.ids[E.i];
      if (n >= 0 && n < E.perm[cur].length) { E.ans[cur] = E.perm[cur][n]; save(); viewExam(); }
      else if (e.key === 'ArrowRight' && E.i < E.ids.length - 1) { E.i++; save(); viewExam(); }
      else if (e.key === 'ArrowLeft' && E.i > 0) { E.i--; save(); viewExam(); }
      else if (e.key.toLowerCase() === 'm') { if (E.marked[cur]) delete E.marked[cur]; else E.marked[cur] = 1; save(); viewExam(); }
    }
  });
  var langSel = document.getElementById('lang-select');
  langSel.value = S.lang;
  langSel.addEventListener('change', function () { S.lang = langSel.value; save(); document.documentElement.lang = S.lang === 'en' ? 'en' : 'hi'; route(); });
  document.documentElement.lang = S.lang === 'en' ? 'en' : 'hi';
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', function (e) { if (location.hash === '#/run' && P && P.i < P.ids.length && Object.keys(P.ans).length) { e.preventDefault(); e.returnValue = ''; } });
  route();
})();
