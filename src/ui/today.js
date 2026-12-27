/* Guin's Garden - v1.86: Things to do today.

   A list in the Garden Menu of the twenty things to do near the house (the
   tables, jars and benches that each give a sparkle a day), saying which
   are still waiting for her today and which way each one is from where she
   stands, in the eight compass ways the leaf compass teaches, with how far
   it is. The ones still waiting come first, nearest first. Nothing here
   changes the game; it only reads what each thing already knows: where it
   stands, and whether today's go is still to come (the same as the little
   twinkle drawn over it in the garden). */
(function (GG) {
  'use strict';
  var nameOf = GG.placeName;
  var _dots = null;   // v1.145.1: see mapDots

  /* v1.123.1: where a thing to do stands, by the name on the map, for the
     ones more than close by: 'in the Spruce Taiga', 'on Shell Beach' */
  var ON = { 'Shell Beach': 1, 'Cloudtop Ridge': 1 }, NOART = { 'Bird Town': 1, 'Gull Inlet': 1, 'Dog\u2019s Paradise': 1 };
  function placeOf(s) {
    var W = GG.World, n = W && W.placeName ? W.placeName(s.x, s.y) : '';
    if (!n) return '';
    if (ON[n]) return 'on ' + n;
    if (NOART[n]) return 'in ' + n;
    return 'in the ' + n.replace(/^The /, '');
  }
  /* v1.125.1: how many rows show before the Show all button */
  var SHORT = 10;
  var INSIDE = 'Go out into the garden first, then tap Go.';
  var NOWAY = 'I can\u2019t find the way there from here. Try walking round a different way.';
  function far(d) { return d < 80 ? 'right here' : (d < 400 ? 'close by' : (d < 1000 ? 'a short walk' : 'a long walk')); }

  /* v1.91: badges. A thing to do counts a day once she has done it that
     day (it was waiting earlier in the day and now it is done, not just
     resting); after 3 different days it earns a bronze badge, after 7 a
     silver one and after 15 a gold one. Counting starts with this version. */
  var LEVELS = [[3, 'bronze', 'Bronze', 1], [7, 'silver', 'Silver', 2], [15, 'gold', 'Gold', 3]];
  function levelOf(n) { var L = null; for (var i = 0; i < LEVELS.length; i++) if (n >= LEVELS[i][0]) L = LEVELS[i]; return L; }
  function nextOf(n) { for (var i = 0; i < LEVELS.length; i++) if (n < LEVELS[i][0]) return LEVELS[i]; return null; }

  GG.Today = {
    LEVELS: LEVELS,
    log: function () {
      var S = GG.Save.data, L = S.todo;
      if (!L || typeof L !== 'object') L = S.todo = {};
      if (!L.seen) L.seen = {};
      if (!L.done) L.done = {};
      if (!L.n) L.n = {};
      return L;
    },
    days: function (k) { return (this.log().n[k]) | 0; },
    badge: function (k) { return levelOf(this.days(k)); },
    /* a few times a second at most: which have been done today */
    tick: function (dt) {
      if (this._pend) this.pendStep();
      if (this._go) this.goStep();
      this._t = (this._t || 0) + dt;
      if (this._t < 1.5) return;
      this._t = 0;
      if (!GG.Time || !GG.Save || !GG.Save.data) return;
      var D = this.log(), day = GG.Time.day, self = this;
      (GG.STATIONS || []).forEach(function (k) {
        var S = GG[k];
        if (!S || !S.spotReady || !S.spotReady() || !S.busy) return;
        var busy = S.busy();
        if (busy) D.seen[k] = day;
        /* done today: not waiting and not only resting, or, for the wind
           watch (read again every two hours), read at least once today */
        var did = S.didToday ? S.didToday() : (!busy && !(S.later && S.later()));
        if (did && D.seen[k] === day && D.done[k] !== day) {
          D.done[k] = day;
          var n = D.n[k] = (D.n[k] | 0) + 1;
          for (var i = 0; i < LEVELS.length; i++) if (n === LEVELS[i][0]) self.earned(k, LEVELS[i], n);
          GG.Save.save();
        }
      });
    },
    earned: function (k, L, n) {
      var nm = nameOf(k) || 'this';
      GG.Save.data.sparkles += L[3];
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      if (GG.Sfx && GG.Sfx.unlocked) GG.Sfx.unlocked();
      GG.UI.toast(L[2] + ' badge for ' + nm + '! You have done it on ' + n + ' different days. \u2726 +' + L[3], 5200);
    },
    /* each thing that has found its place: its name, whether it is still
       waiting today, how far and which way it is from her */
    rows: function () {
      var P = GG.Player, C = GG.Compass, out = [];
      if (!P || !C) return out;
      (GG.STATIONS || []).forEach(function (k) {
        var S = GG[k];
        if (!S || !S.spot || !S.spotReady || !S.spotReady()) return;
        var s = S.spot(), nm = nameOf(k);
        if (!s || !nm) return;
        var d = Math.hypot(s.x - P.x, s.y - P.y);
        var todo = !!(S.busy && S.busy()), later = !todo && S.later ? S.later() : null;
        out.push({ k: k, name: nm, todo: todo, later: later, d: d, way: C.WAYS[Math.round(C.bearing(P.x, P.y, s.x, s.y) / 45) % 8], days: GG.Today.days(k), place: placeOf(s) });
      });
      /* waiting first, nearest first; then the ones that will be ready later; then the ones done */
      out.sort(function (a, b) { return (b.todo - a.todo) || (!!b.later - !!a.later) || (a.d - b.d); });
      return out;
    },
    open: function () {
      var R = this.rows(), head = GG.$('td-head'), ul = GG.$('td-list');
      /* v1.293.1: a topic to show, one of the notebook's topics; the list,
         its count and Surprise me then keep to that topic, and the menu
         says how many are waiting in each. Every topic is all of them, as
         before. It lasts until the game is closed */
      /* v1.298.1: and, above the topics, My favourites, once she has any:
         just the things to do she keeps among her favourites */
      var all = R, NB = GG.Notebook, tp = this._topic || '', self = this, FAV = this.FAV;
      var favs = all.filter(function (r) { return self.isFav(r.k); });
      if (tp === FAV) R = favs;
      else if (tp && NB && NB.topicOf) R = all.filter(function (r) { return NB.topicOf(r.k) === tp; });
      if (tp && !R.length) { tp = this._topic = ''; R = all; }
      var tl = tp === FAV ? 'your favourites' : tp;
      var sel = GG.$('td-topic'), row = GG.$('td-topicrow');
      if (sel && row && NB && NB.topicOf) {
        var names = [], wait = {}, order = (NB.TOPICS || []).map(function (t) { return t[0]; });
        all.forEach(function (r) { var t = NB.topicOf(r.k); if (names.indexOf(t) < 0) { names.push(t); wait[t] = 0; } if (r.todo) wait[t]++; });
        names.sort(function (a, b) { var ia = order.indexOf(a), ib = order.indexOf(b); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib); });
        while (sel.firstChild) sel.removeChild(sel.firstChild);
        [''].concat(favs.length ? [FAV] : [], names).forEach(function (t) {
          var w = t === FAV ? favs.filter(function (r) { return r.todo; }).length : t ? wait[t] : all.filter(function (r) { return r.todo; }).length;
          var o = GG.el('option', '', (t === FAV ? 'My favourites \u2726' : t || 'Every topic') + (w ? ' (' + w + ' waiting)' : ''));
          o.value = t; sel.appendChild(o);
        });
        sel.value = tp;
        row.hidden = names.length < 2 && !favs.length;
        if (!sel._bound) {
          sel._bound = true;
          sel.addEventListener('change', function () {
            if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
            self._topic = sel.value; self._all = false;
            self.open();
          });
        }
      }
      var n = R.filter(function (r) { return r.todo; }).length, nl = R.filter(function (r) { return r.later; }).length;
      if (head && tp) head.textContent = n ? n + ' of the ' + R.length + ' things to do in ' + tl + ' ' + (n === 1 ? 'is' : 'are') + ' waiting for you today.' :
        (nl ? 'Nothing in ' + tl + ' is waiting for you just now. ' + (nl === 1 ? 'One will be ready again later.' : nl + ' will be ready again later.') :
          'You have done all ' + R.length + ' in ' + tl + ' today. Come back tomorrow for more!');
      else if (head) head.textContent = !R.length ? 'The things to do near your house will appear as you explore.' :
        (n ? n + ' of the ' + R.length + ' things to do near your house ' + (n === 1 ? 'is' : 'are') + ' waiting for you today. On the map in the Garden Menu, ' + (n === 1 ? 'it is the teal dot.' : 'they are the teal dots.') :
          (nl ? 'Nothing is waiting for you just now. ' + (nl === 1 ? 'One will be ready again later.' : nl + ' will be ready again later.') :
            'You have done all ' + R.length + ' today. Come back tomorrow for more!'));
      var bs = { bronze: 0, silver: 0, gold: 0 }, any = 0;
      all.forEach(function (r) { var B = levelOf(r.days); if (B) { bs[B[1]]++; any++; } });
      var bh = GG.$('td-badges');
      if (bh) bh.textContent = any ? 'Your badges: ' + [['gold', 'gold'], ['silver', 'silver'], ['bronze', 'bronze']].filter(function (b) { return bs[b[0]]; }).map(function (b) { return bs[b[0]] + ' ' + b[1]; }).join(', ') + '.' :
        'Do a thing on 3 different days to earn a bronze badge for it, on 7 for silver and on 15 for gold.';
      /* v1.125.1: with fifty things to do, only the nearest come first; the rest wait behind a button */
      var fold = !this._all && R.length > SHORT + 2;
      if (ul) {
        while (ul.firstChild) ul.removeChild(ul.firstChild);
        R.forEach(function (r, i) {
          var li = GG.el('li', (r.todo ? 'todo' : r.later ? 'later' : 'done') + (fold && i >= SHORT ? ' folded' : ''));
          li.appendChild(GG.el('span', 'mark', r.todo ? '\u2726' : r.later ? '\u2026' : '\u2713'));
          var t = GG.el('span', 'what');
          var nm = GG.el('b', '', r.name.charAt(0).toUpperCase() + r.name.slice(1));
          /* v1.305.1: a gold star after one of her favourites, as in her notebook */
          if (self.isFav(r.k)) { var fs = GG.el('span', 'tdfav', '\u2726'); fs.title = 'One of your favourites'; nm.appendChild(fs); }
          t.appendChild(nm);
          t.appendChild(GG.el('span', 'where', r.todo ? (r.d < 80 ? 'Right here' : r.way.charAt(0).toUpperCase() + r.way.slice(1) + ' of you, ' + far(r.d) + (r.d >= 400 && r.place ? ', ' + r.place : '')) : (r.later || 'Done for today')));
          li.appendChild(t);
          /* v1.91: the badge so far, or how many days until the next one */
          var B = levelOf(r.days), N = nextOf(r.days);
          var m = GG.el('span', 'medal ' + (B ? B[1] : 'none'), r.days ? String(r.days) : '');
          m.title = B ? B[2] + ' badge: done on ' + r.days + ' days' : 'Done on ' + r.days + (r.days === 1 ? ' day' : ' days') + ', no badge yet';
          /* v1.124: walk there */
          if (r.d >= 80 && (r.todo || r.later)) {
            var go = GG.el('button', 'go', 'Go');
            go.setAttribute('aria-label', 'Walk to ' + r.name);
            go.addEventListener('click', function () {
              if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
              GG.UI.close('screen-today');
              if (GG.Today.guideTo(r.k)) GG.UI.toast('Off to ' + r.name + '! Move or tap anywhere to stop.', 3600);
            });
            li.appendChild(go);
          }
          if (B || r.days) li.appendChild(m);
          if (N) t.appendChild(GG.el('span', 'next', (N[0] - r.days) + ' more ' + (N[0] - r.days === 1 ? 'day' : 'days') + ' for a ' + N[1] + ' badge'));
          else t.appendChild(GG.el('span', 'next', 'Gold badge: done on ' + r.days + ' days'));
          ul.appendChild(li);
        });
      }
      var more = GG.$('td-more');
      if (more) {
        more.classList.toggle('hidden', R.length <= SHORT + 2);
        more.textContent = this._all ? 'Show only the nearest ' + SHORT : 'Show all ' + R.length + ' things to do';
        if (!more._bound) {
          more._bound = true;
          more.addEventListener('click', function () {
            if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
            self._all = !self._all;
            var top = document.querySelector('#screen-today .body'), y = top ? top.scrollTop : 0;
            self.open();
            if (top) top.scrollTop = self._all ? y : 0;
          });
        }
      }
      /* v1.292.1: Surprise me, beside Back to the garden: a walk to any
         one of the things still waiting today, picked at random, so she is
         not always sent to the nearest. Out in the garden, and only when at
         least two are waiting away from where she stands */
      var sur = GG.$('td-surprise');
      if (sur) {
        var pool = R.filter(function (r) { return r.todo && r.d >= 80; });
        sur.hidden = pool.length < 2 || !!(GG.debugScene && GG.debugScene() !== 'world');
        this._pool = pool;
        if (!sur._bound) {
          sur._bound = true;
          sur.addEventListener('click', function () {
            var L = GG.Today._pool || [];
            if (!L.length) return;
            var r = L[Math.floor(Math.random() * L.length) % L.length];
            if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
            GG.UI.close('screen-today');
            if (GG.Today.guideTo(r.k)) GG.UI.toast('Surprise! Off to ' + r.name + '. Move or tap anywhere to stop.', 3600);
          });
        }
      }
      GG.UI.open('screen-today');
      var body = document.querySelector('#screen-today .body');
      if (body) body.scrollTop = 0;
    },
    /* v1.90: where the ones still waiting today go on the map, scaled */
    waiting: function () {
      var out = [];
      (GG.STATIONS || []).forEach(function (k) {
        var S = GG[k];
        if (!S || !S.spot || !S.spotReady || !S.spotReady() || !S.busy || !S.busy()) return;
        var s = S.spot();
        if (s) out.push({ k: k, x: s.x, y: s.y });
      });
      return out;
    },
    /* v1.124: Go there. A tap on a row's Go button walks her all the way
       to that thing to do and stops at the front of it, where its button
       shows. She can take over at any moment with the stick, the keys or a
       tap of her own.
       v1.124.1: the way is worked out first over the whole garden (route,
       below), so she goes round by a bridge or the end of a hedge when one
       is in the way, then walked a leg at a time, each leg finding its own
       way round trees with the tap-to-walk route finder. If a leg ends
       short twice running, or there is no way at all, she stops and is
       told so. */
    guideTo: function (k) {
      var S = GG[k], P = GG.Player;
      if (!S || !S.front || !S.spotReady || !S.spotReady() || !P) return false;
      /* v1.126.1: only out in the garden, not from inside the house or the lava tube */
      if (GG.debugScene && GG.debugScene() !== 'world') { GG.UI.toast(INSIDE, 3600); return false; }
      var f = S.front();
      this._go = { k: k, x: f.x, y: f.y, pts: this.route(P.x, P.y, f.x, f.y), i: 0, leg: null, stuck: 0, f: GG.frameNo | 0 };
      if (!this._go.pts) { this._go = null; GG.UI.toast(NOWAY, 4200); return false; }
      return true;
    },
    /* v1.151.1: Go there from the What's new card. If the place is still
       being worked out (the first few seconds in the garden), she waits
       for it and then sets off; walking or tapping first calls it off. */
    goWhenReady: function (k) {
      var S = GG[k], nm = nameOf(k) || 'it';
      this._pend = null;
      if (!S || !S.spotReady) return false;
      if (GG.debugScene && GG.debugScene() !== 'world') { GG.UI.toast(INSIDE, 3600); return false; }
      if (S.spotReady()) {
        if (!this.guideTo(k)) return false;
        GG.UI.toast('Off to ' + nm + '! Move or tap anywhere to stop.', 3600);
        return true;
      }
      this._pend = { k: k, f: GG.frameNo | 0, n: 0 };
      GG.UI.toast('Finding the way to ' + nm + '\u2026', 2600);
      return true;
    },
    pending: function () { return this._pend ? this._pend.k : null; },
    pendStep: function () {
      var Pd = this._pend, I = GG.Input, f = GG.frameNo | 0;
      if (!Pd || !I) return;
      /* she went indoors or into a cave: forget it */
      if (f - Pd.f > 5) { this._pend = null; return; }
      Pd.f = f;
      var keyed = false;
      for (var kk in I.keys) if (I.keys[kk]) keyed = true;
      if ((I.stick && I.stick.active) || keyed || I.moveTarget) { this._pend = null; return; }
      if (GG.UI && GG.UI.anyOpen && GG.UI.anyOpen()) return;
      /* give up after a minute (it is found in a few seconds) */
      if (++Pd.n > 3600) { this._pend = null; return; }
      var S = GG[Pd.k];
      if (S && S.spotReady && S.spotReady()) {
        var k = Pd.k;
        this._pend = null;
        if (this.guideTo(k)) GG.UI.toast('Off to ' + (nameOf(k) || 'it') + '! Move or tap anywhere to stop.', 3600);
      }
    },
    going: function () { return this._go ? this._go.k : null; },
    /* v1.299.1: Walk me home, from the Garden Menu: the same kind of trip
       as Go there (so she hurries), to just in front of the front door.
       The button shows only out in the garden, when she is more than
       HOME_FAR px from the door */
    HOME_FAR: 600,
    homeFar: function () {
      var W = GG.World, P = GG.Player;
      if (!W || !W.DOOR || !P || (GG.debugScene && GG.debugScene() !== 'world')) return false;
      return Math.hypot(P.x - W.DOOR.x, P.y - W.DOOR.y - 40) > this.HOME_FAR;
    },
    guideHome: function () {
      var W = GG.World, P = GG.Player;
      if (!W || !W.DOOR || !P) return false;
      if (GG.debugScene && GG.debugScene() !== 'world') { GG.UI.toast(INSIDE, 3600); return false; }
      var x = W.DOOR.x, y = W.DOOR.y + 40;
      this._pend = null;
      this._go = { k: 'home', x: x, y: y, pts: this.route(P.x, P.y, x, y), i: 0, leg: null, stuck: 0, f: GG.frameNo | 0 };
      if (!this._go.pts) { this._go = null; GG.UI.toast(NOWAY, 4200); return false; }
      return true;
    },
    /* v1.298.1: the things to do she keeps among her favourites, from the
       button on each page of her notebook: Save.data.favs, a key for each
       (made the first time she adds one; older saves have none) */
    FAV: '\u2726fav',
    isFav: function (k) { var F = GG.Save && GG.Save.data && GG.Save.data.favs; return !!(F && typeof F === 'object' && F[k]); },
    setFav: function (k, on) {
      var D = GG.Save && GG.Save.data;
      if (!D || !k) return;
      if (!D.favs || typeof D.favs !== 'object') D.favs = {};
      if (on) D.favs[k] = 1; else delete D.favs[k];
      GG.Save.save();
    },
    /* v1.297.1: true while Go there (Surprise me, Next thing to do and the
       notebook's Go there all set off this way) is walking her somewhere
       out in the garden, and was this frame or the one before, so she
       hurries along (GG.Player.HURRY). Indoors, or once she has stepped in,
       it is false at once, before goStep notices and forgets the trip */
    hurrying: function () { var G = this._go; return !!G && (GG.frameNo | 0) - G.f <= 2; },
    stopGoing: function () { this._go = null; },
    goStep: function () {
      var G = this._go, I = GG.Input, P = GG.Player;
      if (!G || !I || !P) return;
      var f = GG.frameNo | 0;
      /* she went indoors or into a cave and came out again: forget it */
      if (f - G.f > 5) { this._go = null; return; }
      G.f = f;
      var keyed = false;
      for (var kk in I.keys) if (I.keys[kk]) keyed = true;
      if ((I.stick && I.stick.active) || keyed || (I.moveTarget && I.moveTarget !== G.leg)) { this._go = null; return; }
      if (I.moveTarget) return;
      if (GG.UI && GG.UI.anyOpen && GG.UI.anyOpen()) return;
      var last = G.pts.length - 1, T = G.pts[G.i], dT = Math.hypot(T.x - P.x, T.y - P.y);
      if (dT < 30) {
        if (G.i >= last) { this._go = null; return; }
        G.i++; G.stuck = 0; T = G.pts[G.i];
      } else if (G.leg) {
        /* the last leg ended short of where it was going: look for the way again from here, once */
        if (++G.stuck >= 2 || !(G.pts = this.route(P.x, P.y, G.x, G.y))) { this._go = null; GG.UI.toast(NOWAY, 4200); return; }
        G.i = 0; T = G.pts[0];
      }
      I.walkTo(T.x, T.y);
      G.leg = I.moveTarget;
    },
    /* v1.124.1: the way from (sx, sy) to (tx, ty) through the garden, as a
       few straight legs: A* over 24 px squares of the whole garden (a square
       is open if she could stand in the middle of it), then pulled tight to
       the furthest corner she can see from each one. Null if there is no
       way, or it would take too much working out. v1.128.1: the way between
       two squares has to be open as well as the squares themselves. */
    route: function (sx, sy, tx, ty) {
      var W = GG.World;
      if (!W || !W.blocked) return null;
      var CELL = 24, RAD = 13, nx = Math.ceil(W.W / CELL), ny = Math.ceil(W.H / CELL), N = nx * ny;
      /* v1.130.1: what it learns about which squares are open, and the ways
         between them, is kept for the next route, until anything solid in
         the garden changes (a new prop, a habitat put out in the yard) */
      var Y = GG.Yard && GG.Yard.list, K = this._known;
      if (!K || K.N !== N || K.grid !== W.gridN || K.ns !== W.solids.length || K.yl !== Y || K.yn !== (Y ? Y.length : 0)) {
        K = this._known = { N: N, grid: W.gridN, ns: W.solids.length, yl: Y, yn: Y ? Y.length : 0, state: new Uint8Array(N), ways: new Uint8Array(N * 4) };
      }
      var state = K.state, ways = K.ways;
      function free(i) {
        if (!state[i]) state[i] = W.blocked((i % nx) * CELL + CELL / 2, ((i / nx) | 0) * CELL + CELL / 2, RAD) ? 2 : 1;
        return state[i] === 1;
      }
      /* v1.128.1: and the way between two squares must be open too, not just
         their middles: a thin snag between them (a reed bed by a rock, say)
         stopped her dead before. (v1.130.1) Kept by the square nearer the
         top and the way it goes: right, down, down-right or down-left. */
      function between(a, b) {
        var lo = a < b ? a : b, hi = a < b ? b : a, d = hi - lo, w = d === 1 ? 0 : d === nx ? 1 : d === nx + 1 ? 2 : 3, k = lo * 4 + w, v = ways[k];
        if (!v) {
          v = ways[k] = W.blocked(((a % nx) + (b % nx)) / 2 * CELL + CELL / 2, (((a / nx) | 0) + ((b / nx) | 0)) / 2 * CELL + CELL / 2, RAD) ? 2 : 1;
        }
        return v === 1;
      }
      function cell(x, y) { return GG.clamp(Math.floor(y / CELL), 0, ny - 1) * nx + GG.clamp(Math.floor(x / CELL), 0, nx - 1); }
      /* the nearest open square to a point, within a few squares */
      function near(i) {
        if (free(i)) return i;
        var x0 = i % nx, y0 = (i / nx) | 0, best = -1, bd = 1e9;
        for (var r = 1; r <= 3 && best < 0; r++) for (var oy = -r; oy <= r; oy++) for (var ox = -r; ox <= r; ox++) {
          var ax = x0 + ox, ay = y0 + oy;
          if (ax < 0 || ay < 0 || ax >= nx || ay >= ny) continue;
          if (free(ay * nx + ax) && ox * ox + oy * oy < bd) { best = ay * nx + ax; bd = ox * ox + oy * oy; }
        }
        return best;
      }
      var si = near(cell(sx, sy)), gi = near(cell(tx, ty));
      if (si < 0 || gi < 0) return null;
      var gx = gi % nx, gy = (gi / nx) | 0;
      var g = new Float32Array(N).fill(1e9), from = new Int32Array(N).fill(-1), shut = new Uint8Array(N), heap = [], hf = [];
      function push(i, fv) {
        heap.push(i); hf.push(fv);
        for (var k = heap.length - 1; k > 0;) {
          var q = (k - 1) >> 1;
          if (hf[q] <= hf[k]) break;
          var t = heap[q]; heap[q] = heap[k]; heap[k] = t; t = hf[q]; hf[q] = hf[k]; hf[k] = t; k = q;
        }
      }
      function pop() {
        var top = heap[0], li = heap.pop(), lf = hf.pop();
        if (heap.length) {
          heap[0] = li; hf[0] = lf;
          for (var k = 0, n = heap.length;;) {
            var a = 2 * k + 1, b = a + 1, m = k;
            if (a < n && hf[a] < hf[m]) m = a;
            if (b < n && hf[b] < hf[m]) m = b;
            if (m === k) break;
            var t = heap[m]; heap[m] = heap[k]; heap[k] = t; t = hf[m]; hf[m] = hf[k]; hf[k] = t; k = m;
          }
        }
        return top;
      }
      function h(i) { var ax = Math.abs(i % nx - gx), ay = Math.abs(((i / nx) | 0) - gy); return Math.max(ax, ay) + 0.414 * Math.min(ax, ay); }
      var DX = [1, -1, 0, 0, 1, 1, -1, -1], DY = [0, 0, 1, -1, 1, -1, 1, -1], work = 0, found = false;
      g[si] = 0; push(si, h(si));
      while (heap.length && work < 40000) {
        var cur = pop();
        if (shut[cur]) continue;
        shut[cur] = 1; work++;
        if (cur === gi) { found = true; break; }
        var ux = cur % nx, uy = (cur / nx) | 0;
        for (var k = 0; k < 8; k++) {
          var vx = ux + DX[k], vy = uy + DY[k];
          if (vx < 0 || vy < 0 || vx >= nx || vy >= ny) continue;
          var vi = vy * nx + vx;
          if (shut[vi] || !free(vi)) continue;
          if (k >= 4 && (!free(uy * nx + vx) || !free(vy * nx + ux))) continue;
          if (!between(cur, vi)) continue;
          var ng = g[cur] + (k < 4 ? 1 : 1.414);
          if (ng < g[vi]) { g[vi] = ng; from[vi] = cur; push(vi, ng + h(vi)); }
        }
      }
      if (!found) return null;
      var pts = [];
      for (var c = gi; c >= 0 && c !== si; c = from[c]) pts.push({ x: (c % nx) * CELL + CELL / 2, y: ((c / nx) | 0) * CELL + CELL / 2 });
      pts.reverse();
      pts.push({ x: tx, y: ty });
      /* (v1.130.1) the same points along the line, but every sixteenth one
         first, then every eighth and so on, so a line through a bush is
         found blocked after a few looks, not after walking up to it */
      function clear(ax, ay, bx, by) {
        var L = Math.hypot(bx - ax, by - ay), n = Math.ceil(L / 6), i, st;
        for (st = 16; st >= 1; st >>= 1) {
          for (i = st; i <= n; i += st) {
            if (st < 16 && i % (st * 2) === 0) continue;
            if (W.blocked(ax + (bx - ax) * i / n, ay + (by - ay) * i / n, RAD)) return false;
          }
        }
        return true;
      }
      var out = [], ax0 = sx, ay0 = sy, at = 0;
      while (at < pts.length) {
        var far = at;
        for (var j = Math.min(pts.length - 1, at + 60); j > at; j--) if (clear(ax0, ay0, pts[j].x, pts[j].y)) { far = j; break; }
        out.push(pts[far]); ax0 = pts[far].x; ay0 = pts[far].y; at = far + 1;
      }
      return out;
    },
    /* v1.126.1: the waiting thing to do nearest a tap on the map (in the
       map's own 640 by 480), if the tap is within 26 of its dot
       (v1.145.1: of where its dot is drawn, see mapDots) */
    atMap: function (mx, my) {
      var W = GG.World, best = null, bd = 26, at = this.mapDots(), P = GG.Player;
      if (!W) return null;
      /* v1.172.1: a dot can stand for a few things to do close together;
         a tap on it goes to whichever of them still waiting is nearest her */
      var gs = (_dots && _dots.groups) || [], wt = this.waiting(), by = {}, own = {};
      wt.forEach(function (w) { by[w.k] = w; });
      gs.forEach(function (g) {
        var d = Math.hypot(g.x - mx, g.y - my), m = null, md = Infinity;
        g.ks.forEach(function (k) {
          own[k] = 1;
          var w = by[k]; if (!w) return;
          var e = P ? Math.hypot(w.x - P.x, w.y - P.y) : 0;
          if (e < md) { md = e; m = w; }
        });
        if (m && d < bd) { bd = d; best = m; }
      });
      wt.forEach(function (w) {
        if (own[w.k]) return;
        var q = at[w.k] || [w.x / W.W * 640, w.y / W.H * 480], d = Math.hypot(q[0] - mx, q[1] - my);
        if (d < bd) { bd = d; best = w; }
      });
      return best;
    },
    /* v1.145.1: where each thing to do's teal dot goes on the map (in its
       640 by 480): at its own place, but where two dots would overlap,
       each is moved a little apart (never more than 16), so every dot
       can be seen and tapped (v1.172.1: a few close together share one). Worked out from every thing to do with a
       place, waiting or not, so a dot stays put all day, and worked out
       again only if one of them moves. Keyed by the thing to do. */
    /* v1.172.1: the dots themselves: where each is drawn (in the map's 640
       by 480) and which things to do it stands for */
    mapGroups: function () { this.mapDots(); return (_dots && _dots.groups) || []; },
    mapDots: function () {
      var W = GG.World, L = GG.STATIONS || [], ks = [], ax = [], ay = [], i, j, it, T, p;
      if (!W || !W.W) return {};
      for (i = 0; i < L.length; i++) {
        T = GG[L[i]]; p = T && T.spotReady && T.spotReady() && T.spot ? T.spot() : null;
        if (p) { ks.push(L[i]); ax.push(p.x / W.W * 640); ay.push(p.y / W.H * 480); }
      }
      var key = ks.map(function (k, n) { return k + Math.round(ax[n] * 10) + ',' + Math.round(ay[n] * 10); }).join(';');
      if (_dots && _dots.key === key) return _dots.at;
      /* v1.172.1: with a hundred things to do, the dots crowded the map and
         hid its names. Things to do that stand close together (within 30 on the map)
         now share one dot, in the middle of them, which shows how many of
         them are waiting; each thing to do is in the first group close
         enough to it, in the order they came */
      var R = 30, gs = [], g;
      for (i = 0; i < ks.length; i++) {
        g = null;
        for (j = 0; j < gs.length; j++) if (Math.hypot(gs[j].bx - ax[i], gs[j].by - ay[i]) < R) { g = gs[j]; break; }
        if (!g) gs.push(g = { bx: ax[i], by: ay[i], sx: 0, sy: 0, ks: [] });
        g.ks.push(ks[i]); g.sx += ax[i]; g.sy += ay[i]; g.bx = g.sx / g.ks.length; g.by = g.sy / g.ks.length;
      }
      var n = gs.length, x = gs.map(function (q) { return q.bx; }), y = gs.map(function (q) { return q.by; }), D = 22, MOST = 16;
      for (it = 0; it < 80; it++) {
        var moved = false;
        for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) {
          var dx = x[j] - x[i], dy = y[j] - y[i], d = Math.sqrt(dx * dx + dy * dy);
          if (d >= D) continue;
          if (d < 0.01) { dx = 1; dy = 0; d = 1; }
          var push = (D - d) / 2 + 0.01, ux = dx / d, uy = dy / d;
          x[i] -= ux * push; y[i] -= uy * push; x[j] += ux * push; y[j] += uy * push; moved = true;
        }
        for (i = 0; i < n; i++) {
          var mx = x[i] - gs[i].bx, my = y[i] - gs[i].by, m = Math.sqrt(mx * mx + my * my);
          if (m > MOST) { x[i] = gs[i].bx + mx / m * MOST; y[i] = gs[i].by + my / m * MOST; }
          x[i] = Math.max(12, Math.min(628, x[i])); y[i] = Math.max(12, Math.min(468, y[i]));
        }
        if (!moved) break;
      }
      var at = {}, groups = [];
      for (i = 0; i < n; i++) {
        groups.push({ x: x[i], y: y[i], ks: gs[i].ks });
        for (j = 0; j < gs[i].ks.length; j++) at[gs[i].ks[j]] = [x[i], y[i]];
      }
      _dots = { key: key, at: at, groups: groups };
      return at;
    },
    init: function () {
      var self = this, b = GG.$('menu-today');
      if (b) b.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-menu'); self.open(); });
      /* v1.299.1: Walk me home, shown each time the menu opens if she is far from the door */
      var hb = GG.$('menu-home'), mb = GG.$('btn-menu');
      if (hb) {
        hb.addEventListener('click', function () {
          if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
          GG.UI.close('screen-menu');
          if (self.guideHome()) GG.UI.toast('Off home! Move or tap anywhere to stop.', 3600);
        });
        if (mb) mb.addEventListener('click', function () { hb.hidden = !self.homeFar(); });
      }
      /* v1.126.1: a tap on a teal dot on the map walks her there too */
      var mm = GG.$('minimap');
      if (mm) mm.addEventListener('click', function (e) {
        var r = mm.getBoundingClientRect(), w = mm.clientWidth, h = mm.clientHeight;
        if (!w || !h) return;
        var hit = self.atMap((e.clientX - r.left - mm.clientLeft) / w * 640, (e.clientY - r.top - mm.clientTop) / h * 480);
        if (!hit) return;
        if (GG.Sfx && GG.Sfx.click) GG.Sfx.click();
        var nm = nameOf(hit.k) || 'there';
        if (self.guideTo(hit.k)) { GG.UI.close('screen-menu'); GG.UI.toast('Off to ' + nm + '! Move or tap anywhere to stop.', 3600); }
      });
    }
  };
})(window.GG = window.GG || {});
