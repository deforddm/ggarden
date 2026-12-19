/* Guin's Garden - v1.41: Feeder Watch.

   At a bird feeder in the daytime she can sit and count the birds, the way
   real bird scientists ask people to count them for Project FeederWatch
   (the Cornell Lab of Ornithology and Birds Canada). For each kind of bird
   she writes down the MOST she could see at one time. That is the real
   rule, and the reason for it is real too: it stops the same bird being
   counted twice when it keeps coming back.

   Sources (feederwatch.org):
   - "Methods Behind the Madness: Why Only Count the Most Birds Seen at
     Once?": the protocol is "reporting only the highest number of each
     species seen simultaneously", "designed to prevent you from counting
     the same bird more than once".
   - "How to participate": the season runs "from early November through
     the end of April"; each count covers two days in a row, as often as
     once a week; "Even if you don't provide feeders, you can still count
     birds for FeederWatch"; count the birds "attracted to resources that
     you provide".
   - All About Birds (Cornell Lab), Dark-eyed Junco: look for them "in
     flocks at your feeders or on the ground beneath them".

   The watch lasts thirty seconds. Juncos feed on the ground under the
   feeder, chickadees and nuthatches on the tray. Each visit is made up in
   advance from the day and the count number, and the right answer for each
   kind is worked out from those visits, so it is always exactly right.
   Saved: Save.data.feeder = { counts, exact, day, paid } (a new save has
   none until the first count).

   v1.44: the Christmas Bird Count. From 14 December to 5 January (the
   real dates, on the device's own calendar) counting at three different
   feeders in one game day makes her own count: her numbers are added up
   into a tally, and finishing pays 10 sparkles once a game day.
   Sources (audubon.org):
   - "History of the Christmas Bird Count": hunters had a holiday
     tradition, the Christmas "Side Hunt"; "Beginning on Christmas Day
     1900, ornithologist Frank M. Chapman" proposed counting birds instead;
     "27 dedicated birders, 25 Christmas Bird Counts were held that day";
     they "tallied around 90 species"; "From December 14 through January 5
     each year"; the data are used "to assess the health of bird
     populations".
   - "About the Christmas Bird Count": circles "15 miles/24 kilometers
     wide"; volunteers count "every bird they see or hear" within "a
     24-hour period"; groups can be "assigned to specific areas or bird
     feeders within the circle boundaries"; "one of the world's
     longest-running community science projects".
   Saved: Save.data.cbc = { day, poles, tally, today, done, said }. */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var REACH = 40, LEN = 30, FLY = 0.7;
  var W = 600, H = 320, GROUND = 284, TRAY = 146;
  var KINDS = [
    { id: 'dark_eyed_junco', where: 'ground', visits: [6, 9], stay: [4, 9] },
    { id: 'chickadee', where: 'tray', visits: [5, 8], stay: [1.5, 3.2] },
    { id: 'red_breasted_nuthatch', where: 'tray', visits: [2, 4], stay: [2, 4.5] }
  ];
  var SPOTS = {
    ground: [[84, GROUND], [160, GROUND + 6], [234, GROUND - 2], [370, GROUND + 4], [446, GROUND - 2], [522, GROUND + 6]],
    tray: [[256, TRAY], [300, TRAY], [344, TRAY]]
  };
  var FACTS = [
    'Real bird scientists count this way. Project FeederWatch asks people to write down the most birds of each kind they can see at one time.',
    'Counting only the most you see at once stops you counting the same bird twice, even when a chickadee keeps coming back again and again.',
    'FeederWatch runs every winter, from early November to the end of April. Each count lasts two days in a row, and you can count as often as once a week.',
    'You do not even need a feeder. FeederWatchers count the birds that come to the food, water or plants they put out.',
    'Juncos often feed on the ground under a feeder, picking up the seeds the other birds drop.'
  ];

  var CBC_FACTS = [
    'The Christmas Bird Count began on Christmas Day in 1900. People used to have a holiday tradition of hunting birds, so a bird scientist called Frank Chapman suggested counting them instead.',
    'On that very first count, 27 birdwatchers held 25 counts and found about 90 kinds of birds between them.',
    'Every year from 14 December to 5 January, volunteers count every bird they see or hear in one day, inside a circle 15 miles (24 kilometres) wide.',
    'Some counters are given an area to walk, and some are given bird feeders to watch.',
    'It is one of the longest-running community science projects in the world, and scientists use the counts to check how birds are doing.'
  ];
  var CBC_FEEDERS = 3, CBC_PAY = 10;
  /* the count is on from 14 December to 5 January */
  function cbcOn(d) {
    d = d || new Date();
    var m = d.getMonth(), day = d.getDate();
    return (m === 11 && day >= 14) || (m === 0 && day <= 5);
  }
  function cbcSeason(d) { d = d || new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }
  function def(id) { return GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[id] : null; }
  function rnd(R, a, b) { return a + R() * (b - a); }

  var FW = GG.FeederWatch = {
    open_: false, tapped: null, cur: null, _raf: 0,
    data: function () {
      var d = GG.Save.data;
      if (!d.feeder || typeof d.feeder !== 'object') d.feeder = { counts: 0, exact: 0, day: -1, paid: 0 };
      return d.feeder;
    },
    cbcOn: cbcOn,
    cbc: function () {
      var d = GG.Save.data;
      if (!d.cbc || typeof d.cbc !== 'object') d.cbc = { day: -1, poles: [], tally: [0, 0, 0], today: false, done: 0, said: 0 };
      var C = d.cbc;
      if (!Array.isArray(C.poles)) C.poles = [];
      if (!Array.isArray(C.tally) || C.tally.length !== KINDS.length) C.tally = KINDS.map(function () { return 0; });
      if (!(C.done >= 0)) C.done = 0;
      if (C.day !== GG.Time.day) { C.day = GG.Time.day; C.poles = []; C.tally = KINDS.map(function () { return 0; }); C.today = false; }
      return C;
    },
    /* once each season, in the daytime, the news that the count is on
       (v1.44.1: only when no other message is showing, so it never covers
       one she has not read yet) */
    update: function () {
      if (this._told || GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy()) || !cbcOn()) return;
      var d = GG.Save.data, season = cbcSeason();
      if (d.cbc && d.cbc.said === season) { this._told = true; return; }
      if (!this.daytime()) return;
      this._told = true;
      this.cbc().said = season;
      GG.Save.save();
      GG.UI.toast('The Christmas Bird Count is on, from 14 December to 5 January! Count the birds at three different feeders in Bird Town in one day to do your own count.', 6000);
    },
    list: function () {
      if (!this._poles) this._poles = (GG.World && GG.World.props || []).filter(function (q) { return q.type === 'feederPole'; });
      return this._poles;
    },
    daytime: function () { var ph = GG.Time.phase(); return ph === 'morning' || ph === 'day'; },
    near: function (P) {
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = P.y - p.y;
        if (dx > 80 || dx < -80 || dy > 70 || dy < -70) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - (p.rad || 10);
        if (d > REACH) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    labelOf: function () { return this.daytime() ? ['WATCH', 'and count'] : ['WATCH', 'come by day']; },
    promptOf: function () {
      return this.daytime() ? 'Tap to sit by the feeder and count the birds, the way real bird scientists do'
        : 'The feeder birds are asleep for the night. Come back in the morning to count them';
    },
    act: function (p) {
      GG.Input.clearTarget();
      this.tapped = null;
      GG.Sfx.click();
      if (!this.daytime()) { GG.UI.toast('The feeder birds are asleep for the night. Come back in the morning to count them.', 3000); return; }
      this.open(p);
    },

    /* ---------- one watch ---------- */
    /* the visits, made up in advance; each is { k, x, y, from, land, leave } */
    plan: function (seed) {
      var R = GG.mulberry32(seed >>> 0), out = [], busy = { ground: [], tray: [] };
      KINDS.forEach(function (K, ki) {
        var n = Math.round(rnd(R, K.visits[0], K.visits[1] + 0.99) - 0.5);
        for (var i = 0; i < n; i++) {
          var land = rnd(R, 0.8, LEN - 4), leave = Math.min(LEN - FLY - 0.2, land + rnd(R, K.stay[0], K.stay[1]));
          /* a free spot for the whole stay, with a moment to spare */
          var S = SPOTS[K.where], spot = -1, start = Math.floor(R() * S.length);
          for (var j = 0; j < S.length && spot < 0; j++) {
            var s = (start + j) % S.length, free = true;
            busy[K.where].forEach(function (b) { if (b.s === s && land < b.leave + FLY + 0.3 && leave > b.land - FLY - 0.3) free = false; });
            if (free) spot = s;
          }
          if (spot < 0) continue;
          busy[K.where].push({ s: spot, land: land, leave: leave });
          var from = R() < 0.5 ? -40 : W + 40;
          out.push({ k: ki, s: spot, x: S[spot][0], y: S[spot][1], fx: from, fy: K.where === 'tray' ? 40 + R() * 60 : 150 + R() * 60,
            land: land, leave: leave, left: from < 0 });
        }
      });
      return out;
    },
    /* the most of each kind landed at one time */
    answer: function (V) {
      return KINDS.map(function (K, ki) {
        var ev = [];
        V.forEach(function (v) { if (v.k === ki) { ev.push([v.land, 1]); ev.push([v.leave, -1]); } });
        ev.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
        var n = 0, most = 0;
        ev.forEach(function (e) { n += e[1]; if (n > most) most = n; });
        return most;
      });
    },
    open: function (p) {
      var D = this.data();
      var seed = (GG.Time.day * 977 + D.counts * 131 + Math.round((p.x + p.y) % 1000)) | 0;
      var V = this.plan(seed);
      this.cur = { p: p, V: V, ans: this.answer(V), said: [0, 0, 0], t: -1, done: false, checked: false };
      this.open_ = true;
      this.render();
      GG.UI.open('screen-feeder');
      var body = document.querySelector('#screen-feeder .body');
      if (body) body.scrollTop = 0;
      this.loop();
    },
    close: function () {
      this.open_ = false; this.cur = null;
      if (this._raf) cancelAnimationFrame(this._raf);
      this._raf = 0;
    },
    start: function () {
      var c = this.cur;
      if (!c || c.t >= 0) return;
      GG.Sfx.click();
      c.t = 0; c.last = performance.now();
      this.render();
    },
    loop: function () {
      var self = this;
      if (this._raf) cancelAnimationFrame(this._raf);
      this._drawn = '';
      var step = function (now) {
        if (!self.open_ || !self.cur) { self._raf = 0; return; }
        var c = self.cur;
        if (c.t >= 0 && !c.done) {
          c.t += Math.min(0.1, (now - (c.last || now)) / 1000);
          c.last = now;
          if (c.t >= LEN) { c.t = LEN; c.done = true; self.render(); }
          var bar = $('fw-bar');
          if (bar) bar.style.width = (100 * c.t / LEN).toFixed(1) + '%';
        }
        /* before Start and after time is up nothing moves, so the stage
           is drawn once and left; while watching it is drawn every frame */
        var key = (c.t < 0 ? 'wait' : c.done ? 'done' : 'run') + (GG.Snow && GG.Snow.level > 0.35 ? 's' : '');
        if (key === 'run' || key === 'runs' || key !== self._drawn) {
          self.drawStage($('fw-stage'), c, now / 1000);
          self._drawn = key;
        }
        self._raf = requestAnimationFrame(step);
      };
      this._raf = requestAnimationFrame(step);
    },
    bump: function (i, d) {
      var c = this.cur;
      if (!c || c.checked || c.t < 0) return;
      c.said[i] = Math.max(0, Math.min(9, c.said[i] + d));
      GG.Sfx.click();
      this.render();
    },
    check: function () {
      var c = this.cur;
      if (!c || !c.done || c.checked) return;
      c.checked = true;
      var D = this.data(), right = 0;
      c.ans.forEach(function (a, i) { if (c.said[i] === a) right++; });
      D.counts++;
      if (right === KINDS.length) D.exact++;
      /* sparkles for the first count of each day: 3 for each kind right,
         and 5 more for getting them all */
      var pay = 0;
      if (D.day !== GG.Time.day) {
        D.day = GG.Time.day;
        pay = right * 3 + (right === KINDS.length ? 5 : 0);
        GG.Save.data.sparkles += pay;
        D.paid += pay;
      }
      c.pay = pay; c.right = right;
      /* v1.44: the Christmas Bird Count - the first count at each feeder
         today goes into her tally */
      if (cbcOn()) {
        var C = this.cbc(), pi = this.list().indexOf(c.p);
        if (pi >= 0 && C.poles.indexOf(pi) < 0) {
          C.poles.push(pi);
          c.said.forEach(function (n, i) { C.tally[i] += n; });
          c.cbcAdded = true;
          if (C.poles.length >= CBC_FEEDERS && !C.today) {
            C.today = true; C.done++;
            GG.Save.data.sparkles += CBC_PAY;
            c.cbcDone = true;
          }
        }
      }
      GG.Save.save();
      if ((pay || c.cbcDone) && GG.Sfx.coin) GG.Sfx.coin(); else GG.Sfx.click();
      if (GG.Favours) GG.Favours.note('feeder');
      this.render();
    },
    again: function () {
      if (!this.cur) return;
      this.open(this.cur.p);
    },

    /* ---------- the card ---------- */
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-feeder')) return;
      var D = this.data();
      $('fw-kick').textContent = c.checked ? (c.right === KINDS.length ? 'Every kind right!' : c.right + ' of ' + KINDS.length + ' kinds right')
        : c.done ? 'Time is up!' : c.t >= 0 ? 'Watching\u2026 count as you go' : 'Feeder Watch';
      $('fw-q').textContent = c.checked ? 'How did you do?' : 'What is the most of each kind you can see at one time?';
      $('fw-hint').textContent = c.t < 0
        ? 'Birds will come and go for thirty seconds. Do not add up every bird that lands. Watch for the moment when the most of one kind are there together.'
        : c.done && !c.checked ? 'Set your numbers, then check them.' : '';
      var rows = $('fw-rows');
      rows.innerHTML = '';
      KINDS.forEach(function (K, i) {
        var A = def(K.id), row = GG.el('div', 'fw-row');
        var cv = document.createElement('canvas'); cv.width = 96; cv.height = 80; cv.className = 'fw-ico';
        self.drawIcon(cv, A);
        row.appendChild(cv);
        var nm = GG.el('div', 'grow');
        nm.appendChild(GG.el('div', 'fw-name', A ? A.name : K.id));
        nm.appendChild(GG.el('div', 'fw-where', K.where === 'ground' ? 'feeds on the ground' : 'feeds on the tray'));
        if (c.checked) {
          var ok = c.said[i] === c.ans[i];
          nm.appendChild(GG.el('div', 'fw-res' + (ok ? ' ok' : ''), ok ? 'Right! ' + c.ans[i] + ' at once.' :
            'The most at once was ' + c.ans[i] + '. You said ' + c.said[i] + '.'));
        }
        row.appendChild(nm);
        var minus = GG.el('button', 'btn fw-b', '\u2212'), plus = GG.el('button', 'btn fw-b', '+');
        var num = GG.el('div', 'fw-num', String(c.said[i]));
        minus.disabled = plus.disabled = c.checked || c.t < 0;
        minus.addEventListener('click', function () { self.bump(i, -1); });
        plus.addEventListener('click', function () { self.bump(i, 1); });
        row.appendChild(minus); row.appendChild(num); row.appendChild(plus);
        rows.appendChild(row);
      });
      var go = $('fw-go');
      go.textContent = c.checked ? 'Count again' : c.done ? 'Check my count' : c.t >= 0 ? 'Watching\u2026' : 'Start watching';
      go.disabled = c.t >= 0 && !c.done;
      $('fw-bar').style.width = (c.t < 0 ? 0 : 100 * c.t / LEN).toFixed(1) + '%';
      $('fw-say').textContent = c.checked ? (c.pay ? '\u2726 ' + c.pay + ' sparkles for your first count today. ' : '') +
        (c.right === KINDS.length ? 'That is exactly how a real FeederWatcher counts.' : 'Tricky! Real counters get better with practice.') : '';
      $('fw-count').textContent = D.counts ? 'Counts done: ' + D.counts + '. Every kind right: ' + D.exact + ' time' + (D.exact === 1 ? '' : 's') + '.' : '';
      /* v1.44: the Christmas Bird Count */
      var on = cbcOn(), cb = $('fw-cbc'), box = $('fw-cbcbox');
      if (box) box.classList.toggle('hidden', !on);
      if (cb) {
        cb.classList.toggle('hidden', !on);
        if (on) {
          var C = this.cbc(), here = C.poles.indexOf(this.list().indexOf(c.p)) >= 0 && !c.cbcAdded;
          cb.textContent = C.today ? '\u2605 Your Christmas Bird Count is done for today!' :
            'Christmas Bird Count: ' + C.poles.length + ' of ' + CBC_FEEDERS + ' feeders counted today' + (here ? '. This one is already counted.' : '.');
          if (c.cbcDone) {
            cb.textContent = '\u2605 Three feeders! Your Christmas Bird Count is done. Your tally: ' +
              KINDS.map(function (K, i) { var A = def(K.id), n = C.tally[i]; return n + ' ' + (A ? A.name : K.id) + (n === 1 || !A ? '' : (/(s|sh|ch|x)$/.test(A.name) ? 'es' : 's')); }).join(', ') +
              '. \u2726 ' + CBC_PAY + ' sparkles.';
          }
        }
      }
    },
    drawIcon: function (cv, A) {
      var g = cv.getContext('2d');
      g.clearRect(0, 0, cv.width, cv.height);
      if (A && GG.AnimalArt) GG.AnimalArt.draw(g, A, cv.width / 2, cv.height - 10, 2.2 / (A.size || 1) * 0.42, false, 0, 0, null);
    },
    /* the feeder, the snow or grass under it, and the birds */
    drawStage: function (cv, c, now) {
      if (!cv) return;
      var g = cv.getContext('2d'), t = c.t < 0 ? -1 : c.t;
      var snow = GG.Snow && GG.Snow.level > 0.35;
      /* the sky, hedge, ground and feeder never move: paint them once into
         a picture of their own (one for snow, one without) and copy it in */
      var bk = snow ? 'bgS' : 'bg', bg = this[bk];
      if (!bg) {
        bg = this[bk] = document.createElement('canvas');
        bg.width = W; bg.height = H;
        this.drawBack(bg.getContext('2d'), snow);
      }
      g.drawImage(bg, 0, 0);
      this.drawBirds(g, c, t, now);
    },
    drawBack: function (g, snow) {
      var i;
      var sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, snow ? '#dfe9f5' : '#cfe9fb'); sky.addColorStop(1, snow ? '#f4f7fb' : '#eef8e4');
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      /* a hedge at the back */
      g.fillStyle = snow ? '#9db3a2' : '#7fb070';
      for (i = 0; i < 9; i++) { g.beginPath(); g.ellipse(i * 75 + 10, 228, 60, 38, 0, 0, Math.PI * 2); g.fill(); }
      if (snow) { g.fillStyle = '#f7faff'; for (i = 0; i < 9; i++) { g.beginPath(); g.ellipse(i * 75 + 10, 198, 44, 12, 0, 0, Math.PI * 2); g.fill(); } }
      g.fillStyle = snow ? '#f5f8fd' : '#9fd07c'; g.fillRect(0, 250, W, H - 250);
      g.fillStyle = snow ? 'rgba(160,178,210,0.35)' : 'rgba(80,130,60,0.25)';
      g.beginPath(); g.ellipse(300, 290, 170, 18, 0, 0, Math.PI * 2); g.fill();
      /* spilled seed under the feeder */
      g.fillStyle = '#5a4630';
      for (i = 0; i < 40; i++) { var sx = 300 + Math.sin(i * 12.9898) * 150, sy = 284 + Math.sin(i * 78.233) * 12; g.fillRect(sx, sy, 2.2, 1.4); }
      /* the pole and the tray feeder with its roof */
      g.fillStyle = '#6b4a2c'; g.fillRect(295, 150, 10, 140);
      g.fillStyle = '#8a5f36'; g.fillRect(232, 146, 136, 10);
      g.fillStyle = '#a5763f'; g.fillRect(236, 140, 128, 6);
      g.fillStyle = '#c9a25c';
      for (i = 0; i < 14; i++) g.fillRect(244 + i * 8.5, 141, 3, 2);
      g.fillStyle = '#6b4a2c'; g.fillRect(240, 96, 4, 46); g.fillRect(356, 96, 4, 46);
      g.fillStyle = '#c45a3e';
      g.beginPath(); g.moveTo(222, 100); g.lineTo(300, 66); g.lineTo(378, 100); g.closePath(); g.fill();
      if (snow) { g.fillStyle = '#f7faff'; g.beginPath(); g.moveTo(226, 96); g.lineTo(300, 62); g.lineTo(374, 96); g.lineTo(300, 74); g.closePath(); g.fill(); }
    },
    drawBirds: function (g, c, t, now) {
      var i, V = c.V;
      for (i = 0; i < V.length; i++) {
        var v = V[i], A = def(KINDS[v.k].id);
        if (!A || t < 0 || t < v.land - FLY || t > v.leave + FLY) continue;
        var x, y, gait = 0, bob = 0, left = v.left;
        if (t < v.land) {            // flying in
          var f = (t - (v.land - FLY)) / FLY;
          x = v.fx + (v.x - v.fx) * f; y = v.fy + (v.y - v.fy) * f - Math.sin(f * Math.PI) * 30; gait = 1.4;
          left = v.fx > v.x;
        } else if (t > v.leave) {    // flying away
          var h = (t - v.leave) / FLY;
          x = v.x + (v.fx - v.x) * h; y = v.y + (v.fy - v.y) * h - Math.sin(h * Math.PI) * 30; gait = 1.4;
          left = v.fx < v.x;
        } else {                     // landed: pecking, hopping a little
          x = v.x; y = v.y; left = v.left;
          bob = KINDS[v.k].where === 'ground' ? -Math.abs(Math.sin((now + i) * 3)) * 3 : 0;
        }
        GG.AnimalArt.draw(g, A, x, y + bob, 2.2 / (A.size || 1) * 0.8, left, now + i, gait, null);
      }
      if (t < 0) {
        g.fillStyle = 'rgba(255,255,255,0.75)';
        GG.roundRect(g, 150, 18, 300, 34, 12); g.fill();
        g.fillStyle = '#4a3a1a'; g.font = '700 17px Nunito, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText('Ready? Tap Start watching', 300, 35);
      }
    },

    init: function () {
      var self = this;
      var go = $('fw-go');
      if (go) go.addEventListener('click', function () {
        var c = self.cur;
        if (!c) return;
        if (c.checked) self.again(); else if (c.done) self.check(); else self.start();
      });
      var fl = $('fw-facts');
      if (fl && !fl.children.length) FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
      var cf = $('fw-cbcfacts');
      if (cf && !cf.children.length) CBC_FACTS.forEach(function (f) { cf.appendChild(GG.el('li', '', f)); });
      document.querySelectorAll('[data-close="screen-feeder"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };
})(window.GG = window.GG || {});
