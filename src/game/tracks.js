/* Guin's Garden - v1.32: animal tracks.

   Patches of soft mud lie about the island (sand in the desert), built in
   world.js. Every morning each one holds a fresh set of tracks from an
   animal that lives in that place. She looks closely, counts the toes,
   measures a print with the ruler, and works out who walked there. The
   tracks she has worked out go on that animal's page in her Friends Book.

   Nothing about a patch is saved; the world makes them the same every
   time. What she has worked out lives in Save.data.tracks, which an older
   save does not have yet: it is made the first time she reads a patch.
     { seen: { kind: n }, read: n, day, today: { patch: kind }, done: { patch: kind } } */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var REACH = 30;
  /* how many prints out in the world, and on the card */
  var WORLD_UNITS = { line: 4, walk: 3, paired: 3, over: 2, otter: 2, squirrel: 2, rabbit: 2, bird: 5, turtle: 3, snake: 3 };
  var CARD_UNITS = { line: 6, walk: 5, paired: 4, over: 4, otter: 3, squirrel: 3, rabbit: 3, bird: 7, turtle: 5, snake: 5 };
  /* the print shown close up with the ruler: the back one where that is
     the one the guides measure, or the one that gives it away */
  var LENS_HIND = { black_bear: 1, cottontail: 1, fox_squirrel: 1, river_otter: 1 };

  function K(k) { return GG.TRACKS ? GG.TRACKS[k] : null; }
  function order() { return (GG.TRACK_ORDER || []).filter(function (k) { return !!K(k); }); }
  function art(name) { return (/^[aeiou]/i.test(name) ? 'an ' : 'a ') + name; }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function showDef(k) { var T = K(k); return T && GG.ANIMAL_BY_ID ? GG.ANIMAL_BY_ID[T.show] : null; }
  /* v1.37: in the winter months some animals are asleep (see data/tracks.js) */
  function winter() { return !!(GG.Snow && GG.Snow.season()); }
  function asleep(k) { var T = K(k); return !!(T && T.winter && winter()); }
  /* a patch under lying snow shows its tracks in the snow */
  function snowy(p) { return !!(GG.Snow && GG.Snow.level >= 0.3 && GG.Snow.coverAt(p.x, p.y) > 0.5); }
  function ground(p) { return snowy(p) ? 'snow' : p.sand ? 'sand' : 'mud'; }
  function palOf(p) { var TA = GG.TrackArt; return snowy(p) ? TA.SNOW : p.sand ? TA.SAND : TA.MUD; }

  var Tr = GG.Tracks = {
    open_: false,
    cur: null,          // the card: { p, k, opts, wrong, solved, said }
    view: null,         // the kind shown in the info box (may be one from the list)
    tapped: null,       // she tapped this patch, so it wins over NET there
    hinted: false,
    snowHinted: false,  // v1.37: the first tracks in the snow, once a session
    _day: -1, _kinds: null,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.tracks || typeof d.tracks !== 'object') d.tracks = {};
      var D = d.tracks;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!D.done || typeof D.done !== 'object') D.done = {};
      if (!(D.read >= 0)) D.read = 0;
      return D;
    },
    peek: function () {
      var D = GG.Save.data.tracks;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    has: function (k) { var D = this.peek(); return !!(D && D.seen[k] > 0); },
    times: function (k) { var D = this.peek(); return (D && D.seen[k]) || 0; },
    foundCount: function () { var self = this; return order().filter(function (k) { return self.has(k); }).length; },
    kinds: function () { return order(); },
    /* which kind of track belongs to a friend in the Friends Book */
    kindFor: function (def) {
      if (!def || !GG.TRACKS) return null;
      for (var k in GG.TRACKS) {
        var T = GG.TRACKS[k];
        if (T.credit.indexOf(def.id) >= 0 || (T.family && T.family === def.family)) return k;
      }
      return null;
    },

    /* ---------- the patches ---------- */
    list: function () { return (GG.World && GG.World.trackMud) || []; },
    /* who walked across each patch today: fixed for the day, and the ones
       she has not worked out yet turn up more often */
    today: function () {
      var day = GG.Time.day, list = this.list();
      if (this._day === day && this._kinds && this._n === list.length) return this._kinds;
      var D = this.peek(), kinds = {}, i;
      if (D && D.day === day && D.today && typeof D.today === 'object') {
        /* a sleeper picked before the winter rule came in goes, unless she
           has already worked it out today */
        for (i in D.today) if (K(D.today[i]) && (!asleep(D.today[i]) || (D.done && D.done[i]))) kinds[i] = D.today[i];
      }
      for (i = 0; i < list.length; i++) {
        var p = list[i];
        if (kinds[p.tIdx]) continue;
        var pool = ((GG.TRACK_PLACES || {})[p.pool] || []).filter(function (k) { return !!K(k) && !asleep(k); });
        if (!pool.length) continue;
        var un = pool.filter(function (k) { return !(D && D.seen[k] > 0); });
        var use = un.length && GG.hash2(day, p.tIdx, 5101) < 0.7 ? un : pool;
        kinds[p.tIdx] = use[Math.floor(GG.hash2(day, p.tIdx, 5102) * use.length) % use.length];
      }
      if (D) {
        if (D.day !== day) { D.day = day; D.done = {}; }
        D.today = kinds;
      }
      this._day = day; this._kinds = kinds; this._n = list.length;
      return kinds;
    },
    kindOf: function (p) { return this.today()[p.tIdx] || null; },
    doneToday: function (p) {
      var D = this.peek();
      return !!(D && D.day === GG.Time.day && D.done && D.done[p.tIdx]);
    },
    near: function (P) {
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = P.y - p.y;
        if (dx > 120 || dx < -120 || dy > 80 || dy < -80) continue;
        /* how far outside the patch's edge she is */
        var e = Math.sqrt((dx / p.rx) * (dx / p.rx) + (dy / p.ry) * (dy / p.ry));
        var d = e > 1 ? Math.sqrt(dx * dx + dy * dy) * (1 - 1 / e) : -1;
        if (d > REACH) continue;
        if (!this.kindOf(p)) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    at: function (x, y) {
      var L = this.list();
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = (x - p.x) / (p.rx + 6), dy = (y - p.y) / (p.ry + 6);
        if (dx * dx + dy * dy < 1 && this.kindOf(p)) return p;
      }
      return null;
    },
    /* where to stand to look: beside it, not on it */
    front: function (p, P) {
      var W = GG.World, side = p.rx + 16;
      var tries = (P && P.x < p.x) ? [[-side, 4], [side, 4]] : [[side, 4], [-side, 4]];
      tries.push([0, p.ry + 16]);
      for (var i = 0; i < tries.length; i++) {
        var x = p.x + tries[i][0], y = p.y + tries[i][1];
        if (!W.blocked(x, y, 8) && !W.isWater(x, y)) return { x: x, y: y };
      }
      return { x: p.x, y: p.y + p.ry + 16 };
    },

    /* ---------- the button and the prompt ---------- */
    labelOf: function () { return ['LOOK', 'at the tracks']; },
    promptOf: function (p) {
      if (this.doneToday(p)) {
        var T = K(this.kindOf(p));
        return 'You worked these out today: ' + (T ? T.name : 'an animal') + ' tracks. Fresh ones tomorrow';
      }
      return 'Tap to look at the tracks in the ' + ground(p);
    },
    act: function (p) {
      GG.Input.clearTarget();
      this.tapped = null;
      GG.Sfx.click();
      var P = GG.Player;
      if (P) {
        var a = Math.atan2(p.y - P.y, p.x - P.x);
        P.angle = a;
        P.dir = (a > -Math.PI / 4 && a <= Math.PI / 4) ? 'right' : (a > Math.PI / 4 && a <= 3 * Math.PI / 4) ? 'down' :
          (a > -3 * Math.PI / 4 && a <= -Math.PI / 4) ? 'up' : 'left';
      }
      this.open(p);
    },
    update: function (dt, P) {
      if (this.tapped && !GG.Input.moveTarget && this.near(P) !== this.tapped) this.tapped = null;
      if (!this.hinted && !this.peek()) {
        var h = this.near(P);
        if (h && !GG.UI.anyOpen() && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
          this.hinted = true;
          GG.UI.toast('Look, animal tracks in the ' + ground(h) + '! Tap them to work out who walked here.', 4400);
        }
      }
      /* v1.37: once a session, the first tracks she comes to in the snow */
      if (!this.snowHinted && GG.Snow && GG.Snow.level >= 0.3) {
        var s = this.near(P);
        if (s && snowy(s) && !this.doneToday(s) && !GG.UI.anyOpen() && !(GG.UI.toastBusy && GG.UI.toastBusy())) {
          this.snowHinted = true;
          GG.UI.toast('Tracks in the snow! Tap them to work out who walked here.', 3600);
        }
      }
    },

    /* ---------- the card ---------- */
    open: function (p) {
      var k = this.kindOf(p);
      if (!k) return;
      var D = this.data();
      this.today();   // keeps today's tracks with the save from now on
      var T = K(k), alike = (T.alike || []).filter(function (a) { return !!K(a) && a !== k; });
      /* two look-alikes, and the right one in a different place each time */
      var h = GG.hash2(GG.Time.day, p.tIdx, 5103);
      var two = alike.length > 2 ? (h < 0.5 ? alike.slice(0, 2) : [alike[0], alike[2]]) : alike.slice(0, 2);
      var opts = two.slice();
      opts.splice(Math.floor(GG.hash2(GG.Time.day, p.tIdx, 5104) * (opts.length + 1)) % (opts.length + 1), 0, k);
      var solved = !!(D.done[p.tIdx]);
      this.cur = { p: p, k: k, opts: opts, wrong: {}, solved: solved, said: '', fresh: false,
        dir: GG.hash2(p.tIdx, 3, 5105) < 0.5 ? -0.16 : 0.12 };
      this.view = solved ? k : null;
      this.open_ = true;
      this.render();
      GG.UI.open('screen-tracks');
      var body = document.querySelector('#screen-tracks .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.cur = null; this.view = null; },
    pick: function (k) {
      var c = this.cur;
      if (!c || c.solved || c.wrong[k]) return;
      var T = K(k);
      if (k !== c.k) {
        c.wrong[k] = true;
        GG.Sfx.click();
        c.said = 'Not ' + art(T.name) + '. ' + T.name + ' tracks look like this: ' + lc(T.tell) + ' Look again!';
        this.render();
        return;
      }
      var kinds = this.today(), D = this.data(), R = K(c.k);
      /* the first tracks she reads start the record: keep today's in it */
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      D.today = kinds;
      c.solved = true;
      D.done[c.p.tIdx] = c.k;
      D.read++;
      var first = !(D.seen[c.k] > 0);
      D.seen[c.k] = (D.seen[c.k] || 0) + 1;
      c.fresh = first;
      c.said = 'Yes! ' + art(R.name).replace(/^a/, 'A') + ' walked here.';
      this.view = c.k;
      GG.Save.save();
      if (first && GG.Sfx.unlocked) GG.Sfx.unlocked(); else GG.Sfx.click();
      if (GG.Favours) GG.Favours.note('tracks');
      this.render();
    },
    /* a kind from the list, to read about again */
    show: function (k) {
      if (!this.has(k)) return;
      GG.Sfx.click();
      this.view = k;
      this.render();
      var box = $('tk-info');
      if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-tracks')) return;
      var D = this.peek() || this.data(), T = K(c.k), pal = palOf(c.p);
      this.drawMud($('tk-mud'), c.k, pal, c.dir, c.p.seed);
      this.drawLens($('tk-lens'), c.k, pal);
      $('tk-kick').textContent = c.solved ? (c.fresh ? 'New tracks worked out!' : 'Tracks worked out') : ('Fresh in the ' + ground(c.p) + ' today');
      $('tk-kick').classList.toggle('new', !!(c.solved && c.fresh));
      $('tk-q').textContent = c.solved ? T.name + ' tracks' : 'Who walked here?';
      $('tk-hint').textContent = c.solved ? (T.size || T.tell) : 'Count the toes, look for claw marks, and measure a print with the ruler.';
      var acts = $('tk-acts');
      acts.innerHTML = '';
      c.opts.forEach(function (k) {
        var O = K(k), def = showDef(k), right = c.solved && k === c.k;
        var b = GG.el('button', 'btn tk-pick' + (c.wrong[k] ? ' wrong' : '') + (right ? ' right' : ''));
        if (c.wrong[k] || c.solved) b.disabled = true;
        if (def && GG.Book && GG.Book.thumb) {
          var th = GG.Book.thumb(def, 52, 44);
          th.className = 'tk-thumb';
          b.appendChild(th);
        }
        b.appendChild(GG.el('span', 'tk-who', O.name));
        if (c.wrong[k]) b.appendChild(GG.el('span', 'tk-mark', '✗'));
        if (right) b.appendChild(GG.el('span', 'tk-mark', '✓'));
        b.addEventListener('click', function () { self.pick(k); });
        acts.appendChild(b);
      });
      var say = $('tk-say');
      say.textContent = c.said;
      say.className = c.solved ? 'yes' : (c.said ? 'no' : '');
      say.style.display = c.said ? '' : 'none';

      /* all about the one she worked out, or one tapped in the list */
      var v = this.view, info = $('tk-info');
      if (!v) info.style.display = 'none';
      else {
        var V = K(v), n = D.seen[v] || 0;
        info.style.display = '';
        this.drawPrints($('tk-pic'), v, 'mud');
        $('tk-name').textContent = V.name;
        $('tk-size').textContent = V.size ? 'Real size: ' + lc(V.size) : '';
        $('tk-size').style.display = V.size ? '' : 'none';
        $('tk-tell').textContent = V.tell;
        var fl = $('tk-facts');
        fl.innerHTML = '';
        V.facts.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
        var names = V.family === 'dog' ? 'every dog' : V.credit.map(function (id) {
          var a = GG.ANIMAL_BY_ID[id]; return a ? a.name : id;
        }).join(', ');
        $('tk-book').textContent = 'Worked out ' + (n === 1 ? 'once' : n + ' times') + '. You can find them on the page for ' +
          names + ' in your Friends Book.';
      }

      var rl = $('tk-rules');
      if (!rl.children.length) (GG.TRACK_RULES || []).forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      var kl = $('tk-kinds'), all = order(), got = 0;
      kl.innerHTML = '';
      all.forEach(function (k) {
        var has = D.seen[k] > 0, O = K(k);
        if (has) got++;
        var row = GG.el('div', 'favrow tkrow' + (has ? ' done' : '') + (v === k ? ' on' : ''));
        var cv = document.createElement('canvas'); cv.width = 128; cv.height = 112;
        self.drawPrints(cv, k, has ? 'mud' : 'grey');
        row.appendChild(cv);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[k] === 1 ? 'worked out once' : 'worked out ' + D.seen[k] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? O.name : '???'));
        tx.appendChild(GG.el('div', 'why', asleep(k) ? O.winter : has ? O.tell : 'Keep looking in soft mud and sand.'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        if (has) row.addEventListener('click', function () { self.show(k); });
        kl.appendChild(row);
      });
      $('tk-count').textContent = got + ' of ' + all.length + ' kinds of tracks worked out' +
        (D.read ? ', from ' + D.read + (D.read === 1 ? ' patch.' : ' patches.') : '.');
    },

    /* ---------- pictures ---------- */
    /* the mud on the card, with the whole trail across it */
    drawMud: function (cv, k, pal, dir, seed) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, T = K(k), TA = GG.TrackArt;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      rect(c, pal.base, 0, 0, W, H);
      TA.ground(c, W / 2, H / 2, W * 0.47, H * 0.42, { base: pal.wet, wet: pal.wet, fleck: pal.fleck, sheen: pal.sheen }, seed);
      var units = CARD_UNITS[T.gait] || 4, len = TA.span(k, units);
      var ppi = Math.min((W - 70) / len, 46 / Math.max(T.front, T.hind));
      TA.trail(c, k, units, W / 2, H / 2, ppi, dir, pal);
      /* which way it was going is part of the puzzle, so no arrow; just a
         little label of the scale */
      c.fillStyle = 'rgba(255,255,255,0.75)';
      c.font = '700 15px system-ui, sans-serif';
      c.textAlign = 'right';
      c.fillText('the whole trail', W - 12, H - 12);
    },
    /* one print close up, with a ruler in inches under it */
    drawLens: function (cv, k, pal) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, T = K(k), TA = GG.TrackArt;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      c.save();
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 2, 0, TAU); c.clip();
      rect(c, pal.wet, 0, 0, W, H);
      var hind = !!LENS_HIND[k], Lin = hind ? T.hind : T.front;
      var tall = Lin * ((k === 'mule_deer' || k === 'moose') ? 1.5 : 1.05);
      var ppi, cy = H * 0.41;
      if (T.gait === 'turtle' || T.gait === 'snake') {
        ppi = T.gait === 'turtle' ? 20 : 15;
        c.save(); c.beginPath(); c.rect(0, 0, W, H * 0.74); c.clip();
        TA.trail(c, k, 2, W / 2, cy, ppi, -Math.PI / 2, pal);
        c.restore();
      } else {
        ppi = Math.min(128 / tall, 78);
        var off = (k === 'mule_deer' || k === 'moose') ? -Lin * ppi * 0.14 : 0;
        TA.print(c, k, hind, W / 2, cy + off, Lin * ppi, -Math.PI / 2, 1, pal);
      }
      c.restore();
      this.ruler(c, W, H, ppi);
      nib(c, '#5b4631', 4);
      c.beginPath(); c.arc(W / 2, H / 2, W / 2 - 2, 0, TAU); c.stroke();
    },
    ruler: function (c, W, H, ppi) {
      var y0 = H * 0.75, h = 26, inches = Math.floor((W * 0.84) / ppi);
      if (inches < 1) inches = 1;
      var len = inches * ppi, x0 = (W - len) / 2;
      c.save();
      c.fillStyle = '#f6edcf'; nib(c, '#7b6440', 1.5);
      c.beginPath(); c.rect(x0 - 6, y0, len + 12, h); c.fill(); c.stroke();
      c.strokeStyle = '#3a2c18'; c.fillStyle = '#3a2c18';
      c.font = '700 15px system-ui, sans-serif'; c.textAlign = 'center';
      var step = ppi > 40 ? 0.25 : (ppi > 18 ? 0.5 : 1);
      for (var i = 0; i <= inches / step + 0.001; i++) {
        var v = i * step, x = x0 + v * ppi, whole = Math.abs(v - Math.round(v)) < 1e-6;
        var tl = whole ? 11 : (Math.abs(v * 2 - Math.round(v * 2)) < 1e-6 ? 7 : 4);
        c.lineWidth = whole ? 1.6 : 1;
        sline(c, x, y0, x, y0 + tl);
        if (whole && (inches <= 6 || v % 2 === 0)) c.fillText(String(Math.round(v)), x, y0 + 23);
      }
      c.font = '700 15px system-ui, sans-serif';
      /* (v1.220.1) a dark edge, so the word shows on pale mud and sand too */
      c.lineWidth = 3; c.lineJoin = 'round'; c.strokeStyle = 'rgba(40,30,18,0.75)';
      c.strokeText('inches', W / 2, y0 + h + 15);
      c.fillStyle = '#fff';
      c.fillText('inches', W / 2, y0 + h + 15);
      c.restore();
    },
    /* the little picture for a row, or a friend's page: front and back
       prints side by side (or a bit of trail) */
    drawPrints: function (cv, k, look) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, T = K(k), TA = GG.TrackArt;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      var pal = TA.MUD;
      c.fillStyle = pal.wet;
      TA.ground(c, W / 2, H / 2, W * 0.47, H * 0.44, { base: pal.base, wet: pal.wet, fleck: pal.fleck, sheen: 'rgba(0,0,0,0)' }, 0.4, true);
      if (T.gait === 'turtle' || T.gait === 'snake') {
        c.save();
        c.beginPath(); c.ellipse(W / 2, H / 2, W * 0.42, H * 0.39, 0, 0, Math.PI * 2); c.clip();
        TA.trail(c, k, 1, W / 2, H / 2, H / 7.5, -Math.PI / 2, pal);
        c.restore();
      } else {
        var big = Math.max(T.front, T.hind), Lp = H * 0.72;
        var two = Math.abs(T.front - T.hind) > 0.3 || k === 'raccoon' || k === 'black_bear' || k === 'fox_squirrel';
        if (two) {
          TA.print(c, k, false, W * 0.31, H / 2, Lp * T.front / big * (k === 'mule_deer' || k === 'moose' ? 0.7 : 0.92), -Math.PI / 2, 1, pal);
          TA.print(c, k, true, W * 0.69, H / 2, Lp * T.hind / big * 0.92, -Math.PI / 2, -1, pal);
        } else {
          TA.print(c, k, false, W / 2, H / 2 - (k === 'mule_deer' || k === 'moose' ? H * 0.08 : 0),
            Lp * (k === 'mule_deer' || k === 'moose' ? 0.68 : 0.88), -Math.PI / 2, 1, pal);
        }
      }
      if (look === 'grey') {
        c.save();
        c.globalCompositeOperation = 'source-in';
        rect(c, '#c3ccbb', 0, 0, W, H);
        c.restore();
      }
    },

    /* ---------- for the Friends Book ---------- */
    bookBox: function (def) {
      var k = this.kindFor(def);
      if (!k) return null;
      var T = K(k), has = this.has(k), n = this.times(k);
      var box = GG.el('div', 'foodchain tk-book');
      box.appendChild(GG.el('b', null, 'Its tracks'));
      var row = GG.el('div', 'tk-bookrow');
      var cv = document.createElement('canvas'); cv.width = 128; cv.height = 112;
      this.drawPrints(cv, k, has ? 'mud' : 'grey');
      row.appendChild(cv);
      var tx = GG.el('div', 'grow');
      if (has) {
        tx.appendChild(GG.el('div', 'fcline', T.tell));
        if (T.size) tx.appendChild(GG.el('div', 'fcnote', 'Real size: ' + lc(T.size)));
        tx.appendChild(GG.el('div', 'fcnote', 'You have worked out ' + (T.family === 'dog' ? 'dog' : 'its') + ' tracks ' +
          (n === 1 ? 'once.' : n + ' times.')));
      } else {
        tx.appendChild(GG.el('div', 'fcline', 'You have not worked out its tracks yet.'));
        tx.appendChild(GG.el('div', 'fcnote', asleep(k) ? T.winter : 'Look for patches of soft mud and sand. Fresh tracks turn up in them every day.'));
      }
      if (has && asleep(k)) tx.appendChild(GG.el('div', 'fcnote', T.winter));
      row.appendChild(tx);
      box.appendChild(row);
      return box;
    },

    /* ---------- out in the world ---------- */
    _pics: new Map(),
    drawPatch: function (c, x, y, p) {
      var k = this.kindOf(p), m = c.getTransform ? (GG.matOf ? GG.matOf(c) : c.getTransform()) : null;   // v1.48.1: read only
      var s = m ? Math.max(Math.sqrt(m.a * m.a + m.b * m.b), Math.sqrt(m.c * m.c + m.d * m.d)) : 1;
      s = Math.round(s * 4) / 4;
      if (!(s >= 0.5 && s <= 8)) s = 1;
      var sn = snowy(p), key = p.tIdx + '|' + (k || '-') + '|' + s + (sn ? '|s' : ''), e = this._pics.get(key);
      var w = p.rx * 2 + 8, h = p.ry * 2 + 8;
      if (!e) {
        e = document.createElement('canvas');
        e.width = Math.max(1, Math.ceil(w * s)); e.height = Math.max(1, Math.ceil(h * s));
        var g = e.getContext('2d');
        g.setTransform(s, 0, 0, s, 0, 0);
        this.paintPatch(g, w / 2, h / 2, p, k, sn);
        this._pics.set(key, e);
        if (this._pics.size > 48) this._pics.delete(this._pics.keys().next().value);
      }
      c.drawImage(e, x - w / 2, y - h / 2, w, h);
    },
    paintPatch: function (g, x, y, p, k, sn) {
      var TA = GG.TrackArt, pal = sn ? TA.SNOW : p.sand ? TA.SAND : TA.MUD;
      TA.ground(g, x, y, p.rx, p.ry, pal, p.seed);
      if (!k) return;
      var T = K(k), units = WORLD_UNITS[T.gait] || 3, len = TA.span(k, units);
      var ppi = Math.min((p.rx * 2 - 18) / len, 3.4);
      var big = Math.max(1.35, Math.min(3.2, 9 / (Math.max(T.front, T.hind) * ppi)));
      var dir = (GG.hash2(p.tIdx, 7, 5106) < 0.5 ? Math.PI : 0) + (p.seed - 0.5) * 0.5;
      g.save();
      g.beginPath(); g.ellipse(x, y, p.rx * 0.97, p.ry * 0.9, 0, 0, TAU); g.clip();
      TA.trail(g, k, units, x, y, ppi, dir, pal, { big: big });
      g.restore();
    },

    init: function () {
      var self = this;
      GG.closers('screen-tracks').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };

  if (GG.Props) {
    GG.Props.trackMud = function (c, x, y, r, t, seed, label, p) {
      if (p) Tr.drawPatch(c, x, y, p);
    };
  }
})(window.GG = window.GG || {});
