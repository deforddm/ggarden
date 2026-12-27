/* Guin's Garden - v1.97: The quiz of the day.

   In My science notebook: each day, three questions to answer again, picked
   from the questions she has already got right at the things to do near the
   house (the cup telephone, the pepper dish and the rest). A wrong answer
   shows why, as the question did the first time, and she tries again. It
   asks nothing new: every question, every answer and every reason is the
   one that thing to do already asks and gives, so it is a way of going back
   over what she has learnt.

   v1.295.1: once today's three are done, Three more, just for fun asks
   three more of the questions she has already got right (never today's,
   and not ones she had again this time the quiz was open, while there are
   others), picked at random from different things to do and topics. They
   work just as the day's do, with why after each answer, but earn no
   sparkles and are not saved, so she can go on as long as she likes.

   Sparkles: 1 for each day's three questions, and 1 more when all three
   were right first time. Saved: Save.data.quiz = { days, right (days with
   all three right first time), day (the last day finished), got (that
   day's answers: 'r' right first time, 'w' not), ok (that day's
   questions answered right in the end), gotDay }. */
(function (GG) {
  'use strict';
  var day = GG.dr.day;
  var nameOf = GG.placeName;

  var PER_DAY = 3, PAY_DAY = 1, PAY_ALL = 1;
  /* v1.314.1: 1st, 2nd, 3rd, 4th ... 11th, 12th, 13th ... 21st, 22nd */
  function ordinal(n) {
    var t = n % 100, u = n % 10;
    return n + (t >= 11 && t <= 13 ? 'th' : u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th');
  }


  GG.Quiz = {
    v: null, open_: false, _bound: false, PER_DAY: PER_DAY,
    data: function () {
      var d = GG.Save.data;
      if (!d.quiz || typeof d.quiz !== 'object') d.quiz = {};
      var s = d.quiz;
      if (!(s.days >= 0)) s.days = 0;
      if (!(s.right >= 0)) s.right = 0;
      if (s.got && (typeof s.got !== 'object' || Array.isArray(s.got))) s.got = null;
      if (s.ok && (typeof s.ok !== 'object' || Array.isArray(s.ok))) s.ok = null;
      return s;
    },
    peek: function () { var s = GG.Save.data.quiz; return s && typeof s === 'object' ? s : null; },
    /* v1.314.1: her quiz days so far, for the notebook's quiz box: how
       many days she has finished the quiz of the day, on how many of them
       all three were right first time, and how many questions she has
       answered right at the things to do (the questions the quiz asks
       again). Read only: an old or odd save counts as none */
    tally: function () {
      var s = this.peek(), d = s && s.days > 0 ? Math.floor(s.days) : 0, r = s && s.right > 0 ? Math.floor(s.right) : 0;
      return { days: d, right: Math.min(r, d), got: this.pool().length };
    },
    tallyText: function () {
      var t = this.tally(), out = [];
      if (t.days > 0) {
        out.push('Quiz days so far: ' + t.days + (t.right <= 0 ? '.' : t.right === t.days ? (t.days === 1 ? ', with all three right first time.' : ', every one with all three right first time.') : ', with all three right first time on ' + t.right + ' of them.'));
      }
      if (t.got >= PER_DAY) out.push('Questions you have got right at the things to do: ' + t.got + '.');
      return out.join(' ');
    },
    /* every question she has already answered right at a thing to do */
    pool: function () {
      var out = [];
      (GG.STATIONS || []).forEach(function (k) {
        var S = GG[k], Q = S && S.QS, D = S && S.peek ? S.peek() : null;
        if (!Array.isArray(Q) || !D || !D.q || typeof D.q !== 'object') return;
        Q.forEach(function (q) { if (D.q[q.id] && q.q && q.opts && q.why) out.push({ key: k + ':' + q.id, k: k, Q: q }); });
      });
      return out;
    },
    /* today's three, the same all day, a new three tomorrow. v1.113.1: in
       the day's own order, but from three different things to do, and from
       three different topics of the notebook when she has questions in
       that many; any she has already answered today stay in */
    today: function () {
      var P = this.pool();
      if (P.length < PER_DAY) return [];
      var o = GG.answerOrder ? GG.answerOrder('quiz', P.length) : P.map(function (x, i) { return i; });
      var D = this.peek(), G = D && D.gotDay === day() && D.got && typeof D.got === 'object' ? D.got : {};
      var out = [], used = {}, tops = {}, NB = GG.Notebook;
      var topic = function (k) { return NB && NB.topicOf ? NB.topicOf(k) : k; };
      var take = function (x) { out.push(x); used[x.k] = 1; tops[topic(x.k)] = 1; };
      o.forEach(function (i) { if (out.length < PER_DAY && G[P[i].key]) take(P[i]); });
      [2, 1, 0].forEach(function (strict) {
        o.forEach(function (i) {
          var x = P[i];
          if (out.length >= PER_DAY || out.indexOf(x) >= 0) return;
          if (strict >= 1 && used[x.k]) return;
          if (strict >= 2 && tops[topic(x.k)]) return;
          take(x);
        });
      });
      return out;
    },
    /* v1.295.1: the questions for Three more, just for fun: any she has
       got right, but not today's three */
    funPool: function () {
      var T = {};
      this.today().forEach(function (A) { T[A.key] = 1; });
      return this.pool().filter(function (x) { return !T[x.key]; });
    },
    canFun: function () { return this.doneToday() && this.funPool().length >= PER_DAY; },
    /* three of them at random, from three different things to do and
       topics where it can, leaving out the ones already had since the
       quiz was opened while enough others are left */
    funPick: function () {
      var P = this.funPool(), seen = this._funSeen || (this._funSeen = {}), NB = GG.Notebook;
      var fresh = P.filter(function (x) { return !seen[x.key]; });
      if (fresh.length < PER_DAY) { this._funSeen = seen = {}; fresh = P; }
      var o = fresh.slice(), i, j, t;
      for (i = o.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)) % (i + 1); t = o[i]; o[i] = o[j]; o[j] = t; }
      var out = [], used = {}, tops = {};
      var topic = function (k) { return NB && NB.topicOf ? NB.topicOf(k) : k; };
      [2, 1, 0].forEach(function (strict) {
        o.forEach(function (x) {
          if (out.length >= PER_DAY || out.indexOf(x) >= 0) return;
          if (strict >= 1 && used[x.k]) return;
          if (strict >= 2 && tops[topic(x.k)]) return;
          out.push(x); used[x.k] = 1; tops[topic(x.k)] = 1;
        });
      });
      out.forEach(function (x) { seen[x.key] = 1; });
      return out;
    },
    /* v1.310.1: the questions she has got right at one thing to do, k,
       for Quiz me on a page of her notebook */
    pageQs: function (k) {
      var S = GG[k], Q = S && S.QS, D = S && S.peek ? S.peek() : null, out = [];
      if (!Array.isArray(Q) || !D || !D.q || typeof D.q !== 'object') return out;
      Q.forEach(function (q) { if (D.q[q.id] && q.q && q.opts && q.why) out.push({ key: k + ':' + q.id, k: k, Q: q }); });
      return out;
    },
    /* v1.311.1: how many of the things to do ks she has got a question
       right at, for Quiz me on a topic of her notebook */
    topicPages: function (ks) {
      var n = 0, self = this;
      (ks || []).forEach(function (k) { if (self.pageQs(k).length) n++; });
      return n;
    },
    /* up to three of the questions she has got right at the things to do ks
       (a topic of her notebook, called name), each from a different thing
       to do where it can be, in a shuffled order, just for fun; true if
       there were any */
    openTopic: function (name, ks, fav) {
      this.bind();
      var self = this, by = [], L = [], i, j, t;
      (ks || []).forEach(function (k) { var q = self.pageQs(k); if (q.length) by.push(q); });
      if (!by.length) return false;
      var mix = function (a) { for (i = a.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)) % (i + 1); t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
      mix(by); by.forEach(mix);
      for (var r = 0; L.length < PER_DAY && r < 99; r++) {
        var any = false;
        for (i = 0; i < by.length && L.length < PER_DAY; i++) if (by[i][r]) { L.push(by[i][r]); any = true; }
        if (!any) break;
      }
      this.open_ = true;
      this._funSeen = {};
      this.v = { wrong: {}, said: '', asked: null, solved: false, fun: { list: L, got: {}, ok: {}, topic: name, fav: !!fav } };
      this.render();
      GG.UI.open('screen-quiz');
      return true;
    },
    /* up to three of them, in a shuffled order, just for fun: why after each
       answer, but no sparkles and nothing saved; true if there were any */
    openPage: function (k) {
      this.bind();
      var L = this.pageQs(k), i, j, t;
      if (!L.length) return false;
      for (i = L.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)) % (i + 1); t = L[i]; L[i] = L[j]; L[j] = t; }
      this.open_ = true;
      this._funSeen = {};
      this.v = { wrong: {}, said: '', asked: null, solved: false, fun: { list: L.slice(0, PER_DAY), got: {}, ok: {}, page: k } };
      this.render();
      GG.UI.open('screen-quiz');
      return true;
    },
    startFun: function () {
      var v = this.v;
      if (!v || !this.canFun()) return;
      v.fun = { list: this.funPick(), got: {}, ok: {} };
      v.solved = false; v.wrong = {}; v.said = ''; v.asked = null;
      this.render();
    },
    doneToday: function () { var D = this.peek(); return !!(D && D.day === day()); },
    got: GG.dr.got,
    /* answered right today, at the first go or after a wrong one */
    solvedToday: function (key) { var D = this.data(); return !!(D.gotDay === day() && D.ok && D.ok[key]); },
    /* a line for the notebook: whether today's quiz is ready, done, or not open yet */
    status: function () {
      var n = this.pool().length;
      if (n < PER_DAY) return { ready: false, text: 'The quiz of the day opens once you have answered ' + PER_DAY + ' questions right at the things to do near your house. So far: ' + n + '.' };
      if (this.doneToday()) { var D = this.data(), G = this.got(), r = 0; for (var k in G) if (G[k] === 'r') r++; return { ready: false, done: true, text: 'Today\u2019s quiz is done: ' + r + ' of ' + PER_DAY + ' right first time. Come back tomorrow for three more.' }; }
      return { ready: true, text: 'Three questions to answer again, from the things to do you have tried. \u2726 +' + PAY_DAY + ', and +' + PAY_ALL + ' more if all three are right first time.' };
    },
    open: function (fun) {
      this.bind();
      if (!this.today().length) return;
      this.open_ = true;
      this._funSeen = {};
      this.v = { wrong: {}, said: '', asked: null, solved: false, fun: null };
      if (fun && this.canFun()) this.v.fun = { list: this.funPick(), got: {}, ok: {} };
      this.render();
      GG.UI.open('screen-quiz');
    },
    close: function () { this.open_ = false; this.v = null; },
    /* an answer to one of the three just for fun: why, as ever, but
       nothing saved and no sparkles */
    answerFun: function (k) {
      var v = this.v, F = v.fun, A = v.asked, Q = A.Q;
      if (k !== Q.right) {
        if (!(A.key in F.got)) F.got[A.key] = 'w';
        v.wrong[k] = 1;
        if (GG.Sfx.click) GG.Sfx.click();
        v.said = 'Not quite. ' + Q.why;
        this.render(true);
        return;
      }
      if (!(A.key in F.got)) F.got[A.key] = 'r';
      F.ok[A.key] = 1;
      if (GG.Sfx.coin) GG.Sfx.coin();
      v.said = 'Yes! ' + Q.why;
      v.solved = true;
      if (F.list.every(function (x) { return F.ok[x.key]; })) {
        var r = F.list.filter(function (x) { return F.got[x.key] === 'r'; }).length;
        if (F.page || F.topic) v.said += ' That is ' + (F.list.length === 1 ? 'the question' : 'all ' + F.list.length + ' questions') + (F.topic ? ' from ' + F.topic : ' from this page') + ': ' + r + ' of ' + F.list.length + ' right first time. ' + (F.list.length === 1 ? 'It was' : 'They were') + ' just for fun, with no sparkles.';
        else v.said += ' That is three more done: ' + r + ' of ' + F.list.length + ' right first time. These were just for fun, with no sparkles.';
      }
      this.render(true);
    },
    answer: function (k) {
      var v = this.v, A = v && v.asked;
      if (v && A && !v.solved && v.fun) { this.answerFun(k); return; }
      if (!v || !A || v.solved || this.doneToday()) return;
      var D = this.data();
      if (D.gotDay !== day() || !D.got) { D.got = {}; D.ok = {}; D.gotDay = day(); }
      if (!D.ok) D.ok = {};
      var Q = A.Q;
      if (k !== Q.right) {
        if (!(A.key in D.got)) D.got[A.key] = 'w';
        v.wrong[k] = 1;
        GG.Save.save();
        if (GG.Sfx.click) GG.Sfx.click();
        v.said = 'Not quite. ' + Q.why;
        this.render(true);
        return;
      }
      if (!(A.key in D.got)) D.got[A.key] = 'r';
      D.ok[A.key] = 1;
      GG.Save.save();
      if (GG.Sfx.coin) GG.Sfx.coin();
      v.said = 'Yes! ' + Q.why;
      v.solved = true;
      if (!this.left()) this.finish();
      this.render(true);
    },
    /* how many of today's three are still to be answered right */
    left: function () { var self = this, n = 0; this.today().forEach(function (A) { if (!self.solvedToday(A.key)) n++; }); return n; },
    finish: function () {
      var D = this.data(), G = this.got(), T = this.today();
      if (this.doneToday()) return;
      var all = T.every(function (A) { return G[A.key] === 'r'; }), pay = PAY_DAY + (all ? PAY_ALL : 0);
      D.days++; D.day = day();
      if (all) D.right++;
      GG.Save.data.sparkles += pay;
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      GG.Save.save();
      var r = T.filter(function (A) { return G[A.key] === 'r'; }).length;
      this.v.said += ' That is today\u2019s quiz done: ' + r + ' of ' + PER_DAY + ' right first time. \u2726 +' + pay + '.';
      /* v1.314.1: and which quiz day that was */
      this.v.said += ' That was your ' + ordinal(D.days) + ' quiz day.';
    },
    nextQ: function () {
      var v = this.v;
      if (!v) return;
      v.solved = false; v.wrong = {}; v.said = ''; v.asked = null;
      this.render();
    },
    render: function (keepSay) {
      var v = this.v, self = this;
      if (!this.open_ || !v) return;
      var F = v.fun, T = F ? F.list : this.today(), say = GG.$('qz-say'), head = GG.$('qz-head'), q = GG.$('qz-q'), opts = GG.$('qz-opts'), acts = GG.$('qz-acts');
      var isOk = function (key) { return F ? !!F.ok[key] : self.solvedToday(key); };
      if (!v.solved && !v.asked && (F || !this.doneToday())) {
        for (var i = 0; i < T.length; i++) if (!isOk(T[i].key)) { v.asked = T[i]; break; }
      }
      var A = v.asked, n = A ? T.indexOf(A) + 1 : T.length;
      [opts, acts].forEach(function (e) { if (e) while (e.firstChild) e.removeChild(e.firstChild); });
      var done = this.doneToday(), left = T.some(function (x) { return !isOk(x.key); });
      if (head) head.textContent = done && !A ? 'Today\u2019s quiz' : (F ? 'Just for fun: question ' : 'Question ') + n + ' of ' + T.length + (A ? ', from ' + (nameOf(A.k) || 'a thing to do') : '');
      if (q) q.textContent = A ? A.Q.q : '';
      if (opts && A) {
        var order = GG.answerOrder ? GG.answerOrder('quiz-o-' + A.key, A.Q.opts.length) : A.Q.opts.map(function (x, j) { return j; });
        order.forEach(function (k) {
          var b = GG.el('button', 'btn' + (v.wrong[k] ? ' wrong' : '') + (v.solved && k === A.Q.right ? ' right' : ''), A.Q.opts[k]);
          b.disabled = !!v.wrong[k] || v.solved;
          b.addEventListener('click', function () { self.answer(k); });
          opts.appendChild(b);
        });
      }
      if (say) say.textContent = keepSay && v.said ? v.said : (done && !A ? this.status().text : '');
      if (acts && F && (F.page || F.topic)) {
        /* v1.310.1: Quiz me from a page of the notebook: back to that page
           (v1.311.1: or from a topic: back to that topic) */
        if (v.solved && left) add('Next question', 'primary', function () { self.nextQ(); });
        add('Back to the notebook', left ? '' : 'primary', function () {
          var k = F.page, tn = F.topic;
          GG.UI.close('screen-quiz'); self.close();
          if (GG.Notebook) {
            GG.Notebook.open();
            if (k && GG.Notebook.openPage) GG.Notebook.openPage(k);
            /* v1.312.1: from Quiz me on my favourites, back to only her favourites */
            else if (F.fav && GG.Notebook.favOnly) GG.Notebook.favOnly(true);
            else if (tn && GG.Notebook.openTopic) GG.Notebook.openTopic(tn);
          }
        });
      } else if (acts) {
        if (v.solved && (F ? left : !done)) add('Next question', 'primary', function () { self.nextQ(); });
        /* v1.295.1: once today's three (or three more) are done */
        var over = done && (F ? !left : (!A || v.solved));
        if (over && this.canFun()) add('Three more, just for fun', 'primary', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); self.startFun(); });
        add('Back to the notebook', over && !this.canFun() ? 'primary' : '', function () { GG.UI.close('screen-quiz'); self.close(); if (GG.Notebook) GG.Notebook.open(); });
      }
      function add(label, cls, fn) { var b = GG.el('button', 'btn' + (cls ? ' ' + cls : ''), label); b.addEventListener('click', fn); acts.appendChild(b); return b; }
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this;
      GG.closers('screen-quiz').forEach(function (e) { e.addEventListener('click', function () { self.close(); }); });
    },
    init: GG.dr.init
  };
})(window.GG = window.GG || {});
