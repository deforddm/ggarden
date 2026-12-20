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
  function far(d) { return d < 80 ? 'right here' : (d < 400 ? 'close by' : (d < 1000 ? 'a short walk' : 'a long walk')); }
  function nameOf(k) {
    if (k === 'Compass') return 'the leaf compass';
    var L = (GG.Compass && GG.Compass.PLACES) || [];
    for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i][1];
    return null;
  }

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
      var n = R.filter(function (r) { return r.todo; }).length, nl = R.filter(function (r) { return r.later; }).length;
      if (head) head.textContent = !R.length ? 'The things to do near your house will appear as you explore.' :
        (n ? n + ' of the ' + R.length + ' things to do near your house ' + (n === 1 ? 'is' : 'are') + ' waiting for you today. On the map in the Garden Menu, ' + (n === 1 ? 'it is the teal dot.' : 'they are the teal dots.') :
          (nl ? 'Nothing is waiting for you just now. ' + (nl === 1 ? 'One will be ready again later.' : nl + ' will be ready again later.') :
            'You have done all ' + R.length + ' today. Come back tomorrow for more!'));
      var bs = { bronze: 0, silver: 0, gold: 0 }, any = 0;
      R.forEach(function (r) { var B = levelOf(r.days); if (B) { bs[B[1]]++; any++; } });
      var bh = GG.$('td-badges');
      if (bh) bh.textContent = any ? 'Your badges: ' + [['gold', 'gold'], ['silver', 'silver'], ['bronze', 'bronze']].filter(function (b) { return bs[b[0]]; }).map(function (b) { return bs[b[0]] + ' ' + b[1]; }).join(', ') + '.' :
        'Do a thing on 3 different days to earn a bronze badge for it, on 7 for silver and on 15 for gold.';
      if (ul) {
        while (ul.firstChild) ul.removeChild(ul.firstChild);
        R.forEach(function (r) {
          var li = GG.el('li', r.todo ? 'todo' : r.later ? 'later' : 'done');
          li.appendChild(GG.el('span', 'mark', r.todo ? '\u2726' : r.later ? '\u2026' : '\u2713'));
          var t = GG.el('span', 'what');
          t.appendChild(GG.el('b', '', r.name.charAt(0).toUpperCase() + r.name.slice(1)));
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
       to that thing to do, a leg of about 400 px at a time (each leg finds
       its own way round trees with the tap-to-walk route finder), and stops
       at the front of it, where its button shows. She can take over at any
       moment with the stick, the keys or a tap of her own. If two legs in a
       row bring her no nearer (a river with no bridge in reach, say), she
       stops and is told so. */
    guideTo: function (k) {
      var S = GG[k];
      if (!S || !S.front || !S.spotReady || !S.spotReady()) return false;
      var f = S.front();
      this._go = { k: k, x: f.x, y: f.y, leg: null, best: 1e9, fails: 0, f: GG.frameNo | 0 };
      return true;
    },
    going: function () { return this._go ? this._go.k : null; },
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
      var dx = G.x - P.x, dy = G.y - P.y, D = Math.sqrt(dx * dx + dy * dy);
      if (D < 24) { this._go = null; return; }
      if (G.leg) G.fails = D > G.best - 60 ? G.fails + 1 : 0;
      if (D < G.best) G.best = D;
      if (G.fails >= 2) {
        this._go = null;
        GG.UI.toast('I can\u2019t find the way there from here. Try walking round a different way.', 4200);
        return;
      }
      var L = D <= 520 ? { x: G.x, y: G.y } : this.legPoint(P, G, D);
      I.walkTo(L.x, L.y);
      G.leg = I.moveTarget;
    },
    /* the end of the next leg: about 420 px on towards it, turned a little
       either way, or shortened, if that spot is in a tree, a rock or water */
    legPoint: function (P, G, D) {
      var B = GG.Input.blockedFn, ux = (G.x - P.x) / D, uy = (G.y - P.y) / D;
      var lens = [420, 320, 220], angs = [0, 0.26, -0.26, 0.52, -0.52, 0.79, -0.79];
      for (var i = 0; i < lens.length; i++) for (var j = 0; j < angs.length; j++) {
        var cs = Math.cos(angs[j]), sn = Math.sin(angs[j]);
        var x = P.x + (ux * cs - uy * sn) * lens[i], y = P.y + (ux * sn + uy * cs) * lens[i];
        if (!B || !B(x, y, 14)) return { x: x, y: y };
      }
      return { x: P.x + ux * 420, y: P.y + uy * 420 };
    },
    init: function () {
      var self = this, b = GG.$('menu-today');
      if (b) b.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-menu'); self.open(); });
    }
  };
})(window.GG = window.GG || {});
