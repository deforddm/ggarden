/* Guin's Garden - v1.33: rock hounding.

   A few spots in the rocky places of the island (built in world.js) each
   hold an interesting rock every day, twinkling where it lies. She picks it
   up and tries the tools in her kit on it: the hand lens, the lamp, the
   scratch test, the streak tile, a magnet, a drop of vinegar and a bowl of
   water. Then she works out what it is, it goes in her Rock Book, and she
   puts it back where she found it.

   Nothing about a spot is saved; the world makes them the same every time.
   What she has worked out lives in Save.data.rocks, which an older save
   does not have yet: it is made the first time she works a rock out.
     { seen: { id: n }, read: n, where: { id: [place] }, day,
       today: { spot: id }, done: { spot: id } } */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var REACH = 26;
  var PLACE = { riverbank: 'the Riverbank', beach: 'Shell Beach', shore: 'the Tidepools', hill: 'the Pebble Hills',
    mountain: 'Cloudtop Ridge', tundra: 'the Lichen Tundra', badlands: 'the Scablands', desert: 'the Sagebrush Desert',
    mesa: 'the Mesa' };
  var COUNTED = { thunderegg: 1 };   // "a thunderegg"; the rest are "basalt", "quartz"...

  function K(id) { return GG.ROCKS ? GG.ROCKS[id] : null; }
  function order() { return (GG.ROCK_ORDER || []).filter(function (id) { return !!K(id); }); }
  function kit() { return GG.ROCK_KIT || []; }
  function low(id) { return K(id).name.toLowerCase(); }
  function itIs(id) { return (COUNTED[id] ? 'a ' : '') + low(id); }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function placesFor(id) {
    var out = [];
    for (var pl in (GG.ROCK_PLACES || {})) if (GG.ROCK_PLACES[pl].indexOf(id) >= 0) out.push(PLACE[pl] || pl);
    return out;
  }
  function list(a) {
    if (a.length < 2) return a.join('');
    return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }

  var Rk = GG.Rocks = {
    open_: false,
    cur: null,          // the card: { p, id, opts, wrong, solved, said, used, tool }
    view: null,         // the rock shown in the info box (may be one from the list)
    tapped: null,       // she tapped this spot, so it wins over NET there
    hinted: false,
    _day: -1, _ids: null,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.rocks || typeof d.rocks !== 'object') d.rocks = {};
      var D = d.rocks;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!D.done || typeof D.done !== 'object') D.done = {};
      if (!D.where || typeof D.where !== 'object') D.where = {};
      if (!(D.read >= 0)) D.read = 0;
      return D;
    },
    peek: function () {
      var D = GG.Save.data.rocks;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    has: function (id) { var D = this.peek(); return !!(D && D.seen[id] > 0); },
    times: function (id) { var D = this.peek(); return (D && D.seen[id]) || 0; },
    foundCount: function () { var self = this; return order().filter(function (id) { return self.has(id); }).length; },
    kinds: function () { return order(); },
    info: function (id) { return K(id); },
    placesFor: placesFor,
    placeName: function (pl) { return PLACE[pl] || pl; },

    /* ---------- the spots ---------- */
    list: function () { return (GG.World && GG.World.rockSpots) || []; },
    /* which rock lies at each spot today: fixed for the day, and the ones
       she has not found yet turn up more often */
    today: function () {
      var day = GG.Time.day, L = this.list();
      if (this._day === day && this._ids && this._n === L.length) return this._ids;
      var D = this.peek(), ids = {}, i;
      if (D && D.day === day && D.today && typeof D.today === 'object') {
        for (i in D.today) if (K(D.today[i])) ids[i] = D.today[i];
      }
      for (i = 0; i < L.length; i++) {
        var p = L[i];
        if (ids[p.rIdx]) continue;
        var pool = ((GG.ROCK_PLACES || {})[p.pool] || []).filter(function (id) { return !!K(id); });
        if (!pool.length) continue;
        var un = pool.filter(function (id) { return !(D && D.seen[id] > 0); });
        var use = un.length && GG.hash2(day, p.rIdx, 5201) < 0.7 ? un : pool;
        ids[p.rIdx] = use[Math.floor(GG.hash2(day, p.rIdx, 5202) * use.length) % use.length];
      }
      if (D) {
        if (D.day !== day) { D.day = day; D.done = {}; }
        D.today = ids;
      }
      this._day = day; this._ids = ids; this._n = L.length;
      return ids;
    },
    rockOf: function (p) { return this.today()[p.rIdx] || null; },
    doneToday: function (p) {
      var D = this.peek();
      return !!(D && D.day === GG.Time.day && D.done && D.done[p.rIdx]);
    },
    near: function (P) {
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = P.y - p.y;
        if (dx > 90 || dx < -90 || dy > 70 || dy < -70) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - p.r;
        if (d > REACH) continue;
        if (!this.rockOf(p)) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    at: function (x, y) {
      var L = this.list();
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = x - p.x, dy = y - p.y;
        if (dx * dx + dy * dy < (p.r + 14) * (p.r + 14) && this.rockOf(p)) return p;
      }
      return null;
    },
    /* where to stand to look: beside it, not on it */
    front: function (p, P) {
      var W = GG.World, side = p.r + 22;
      var tries = (P && P.x < p.x) ? [[-side, 4], [side, 4]] : [[side, 4], [-side, 4]];
      tries.push([0, p.r + 18]);
      for (var i = 0; i < tries.length; i++) {
        var x = p.x + tries[i][0], y = p.y + tries[i][1];
        if (!W.blocked(x, y, 8) && !W.isWater(x, y)) return { x: x, y: y };
      }
      return { x: p.x, y: p.y + p.r + 18 };
    },

    /* ---------- the button and the prompt ---------- */
    labelOf: function () { return ['LOOK', 'at the rock']; },
    promptOf: function (p) {
      if (this.doneToday(p)) {
        var id = this.rockOf(p);
        return 'You worked this one out today: ' + (id ? itIs(id) : 'a rock') + '. Another rock will be here tomorrow';
      }
      return 'Tap to pick up the rock and test it';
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
          GG.UI.toast('Look, an interesting rock! Tap it to test it with your rock kit.', 4400);
        }
      }
    },

    /* ---------- the card ---------- */
    open: function (p) {
      var id = this.rockOf(p);
      if (!id) return;
      var D = this.data();
      this.today();   // keeps today's rocks with the save from now on
      var R = K(id), alike = (R.alike || []).filter(function (a) { return !!K(a) && a !== id; });
      /* two look-alikes, and the right one in a different place each time */
      var h = GG.hash2(GG.Time.day, p.rIdx, 5203);
      var two = alike.length > 2 ? (h < 0.5 ? alike.slice(0, 2) : [alike[0], alike[2]]) : alike.slice(0, 2);
      var opts = two.slice();
      opts.splice(Math.floor(GG.hash2(GG.Time.day, p.rIdx, 5204) * (opts.length + 1)) % (opts.length + 1), 0, id);
      var solved = !!(D.done[p.rIdx]);
      this.cur = { p: p, id: id, opts: opts, wrong: {}, solved: solved, said: '', fresh: false, used: {}, tool: null };
      this.view = solved ? id : null;
      this.open_ = true;
      this.render();
      GG.UI.open('screen-rocks');
      var body = document.querySelector('#screen-rocks .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.cur = null; this.view = null; },
    /* she tries one of the tools in her kit */
    test: function (tool) {
      var c = this.cur;
      if (!c) return;
      GG.Sfx.click();
      c.tool = tool;
      c.used[tool] = true;
      this.render();
    },
    pick: function (id) {
      var c = this.cur;
      if (!c || c.solved || c.wrong[id]) return;
      var R = K(id);
      if (id !== c.id) {
        c.wrong[id] = true;
        GG.Sfx.click();
        c.said = 'Not ' + itIs(id) + '. How to tell ' + low(id) + ': ' + lc(R.tell) + ' Try another tool!';
        this.render();
        return;
      }
      var ids = this.today(), D = this.data();
      /* the first rock she works out starts the record: keep today's in it */
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      D.today = ids;
      c.solved = true;
      D.done[c.p.rIdx] = c.id;
      D.read++;
      var first = !(D.seen[c.id] > 0);
      D.seen[c.id] = (D.seen[c.id] || 0) + 1;
      var wh = Array.isArray(D.where[c.id]) ? D.where[c.id] : (D.where[c.id] = []);
      if (wh.indexOf(c.p.pool) < 0) wh.push(c.p.pool);
      c.fresh = first;
      c.said = 'Yes! It is ' + itIs(c.id) + '. ' + (first ? 'It has a page in your Rock Book now.' : 'It is in your Rock Book.') +
        ' Put it back where you found it, for the next rockhound.';
      this.view = c.id;
      GG.Save.save();
      if (first && GG.Sfx.unlocked) GG.Sfx.unlocked(); else GG.Sfx.click();
      if (GG.Favours) GG.Favours.note('rocks');
      this.render();
    },
    /* a rock from the list, to read about again */
    show: function (id) {
      if (!this.has(id)) return;
      GG.Sfx.click();
      this.view = id;
      this.render();
      var box = $('rk-info');
      if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-rocks')) return;
      var D = this.peek() || this.data(), R = K(c.id);
      this.drawStage($('rk-stage'), c.id, c.tool, c.p.seed);
      $('rk-kick').textContent = c.solved ? (c.fresh ? 'New rock for your book!' : 'Rock worked out') : 'Found at ' + (PLACE[c.p.pool] || 'the island');
      $('rk-kick').classList.toggle('new', !!(c.solved && c.fresh));
      $('rk-q').textContent = c.solved ? R.name : 'What rock is this?';
      $('rk-hint').textContent = c.solved ? R.tell : 'Try the tools in your kit, then pick the rock it matches.';

      var kl = $('rk-kit');
      kl.innerHTML = '';
      kit().forEach(function (T) {
        var b = GG.el('button', 'btn rk-tool' + (c.tool === T.id ? ' on' : '') + (c.used[T.id] ? ' used' : ''));
        var ic = document.createElement('canvas'); ic.width = 64; ic.height = 64; ic.className = 'rk-ico';
        self.drawIcon(ic, T.id);
        b.appendChild(ic);
        b.appendChild(GG.el('span', 'rk-tname', T.name));
        b.addEventListener('click', function () { self.test(T.id); });
        kl.appendChild(b);
      });
      var nl = $('rk-notes');
      nl.innerHTML = '';
      kit().forEach(function (T) {
        if (!c.used[T.id]) return;
        var li = GG.el('li', c.tool === T.id ? 'on' : '');
        li.appendChild(GG.el('b', null, T.name + ': '));
        li.appendChild(document.createTextNode(self.result(c.id, T.id)));
        nl.appendChild(li);
      });
      nl.style.display = nl.children.length ? '' : 'none';

      var acts = $('rk-acts');
      acts.innerHTML = '';
      c.opts.forEach(function (id) {
        var O = K(id), right = c.solved && id === c.id;
        var b = GG.el('button', 'btn rk-pick' + (c.wrong[id] ? ' wrong' : '') + (right ? ' right' : ''));
        if (c.wrong[id] || c.solved) b.disabled = true;
        b.appendChild(GG.el('span', 'rk-who', O.name));
        if (c.wrong[id]) b.appendChild(GG.el('span', 'rk-mark', '✗'));
        if (right) b.appendChild(GG.el('span', 'rk-mark', '✓'));
        b.addEventListener('click', function () { self.pick(id); });
        acts.appendChild(b);
      });
      var say = $('rk-say');
      say.textContent = c.said;
      say.className = c.solved ? 'yes' : (c.said ? 'no' : '');
      say.style.display = c.said ? '' : 'none';
      var back = $('rk-back');
      if (back) back.textContent = c.solved ? 'Put it back' : 'Back to the garden';

      /* all about the one she worked out, or one tapped in the list */
      var v = this.view, info = $('rk-info');
      if (!v) info.style.display = 'none';
      else {
        var V = K(v), n = D.seen[v] || 0;
        info.style.display = '';
        this.drawPic($('rk-pic'), v, false);
        $('rk-name').textContent = V.name;
        $('rk-kind').textContent = 'A ' + V.kind;
        var wn = $('rk-warn');
        wn.textContent = V.warn || '';
        wn.style.display = V.warn ? '' : 'none';
        $('rk-tell').textContent = V.tell;
        this.fillTable($('rk-table'), v);
        var fl = $('rk-facts');
        fl.innerHTML = '';
        V.facts.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
        var wh = (D.where[v] || []).map(function (pl) { return PLACE[pl] || pl; });
        $('rk-book').textContent = 'Worked out ' + (n === 1 ? 'once' : n + ' times') +
          (wh.length ? ', at ' + list(wh) : '') + '. It has its own page in your Rock Book.';
      }

      var rl = $('rk-rules');
      if (!rl.children.length) (GG.ROCK_RULES || []).forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      var ll = $('rk-kinds'), all = order(), got = 0;
      ll.innerHTML = '';
      all.forEach(function (id) {
        var has = D.seen[id] > 0, O = K(id);
        if (has) got++;
        var row = GG.el('div', 'favrow rkrow' + (has ? ' done' : '') + (v === id ? ' on' : ''));
        var cv = document.createElement('canvas'); cv.width = 128; cv.height = 112;
        self.drawPic(cv, id, !has);
        row.appendChild(cv);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[id] === 1 ? 'worked out once' : 'worked out ' + D.seen[id] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? O.name : '???'));
        tx.appendChild(GG.el('div', 'why', has ? O.tell : 'Look for it at ' + list(placesFor(id)) + '.'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        if (has) row.addEventListener('click', function () { self.show(id); });
        ll.appendChild(row);
      });
      $('rk-count').textContent = got + ' of ' + all.length + ' rocks worked out' +
        (D.read ? ', from ' + D.read + (D.read === 1 ? ' rock' : ' rocks') + ' tested.' : '.');
    },

    /* what a tool shows on this rock, in words */
    result: function (id, tool) {
      var R = K(id);
      if (tool === 'lens') return R.look;
      var v = R[tool];
      return v ? v[1] : '';
    },
    /* every test, in a little table, for the info box and the book */
    fillTable: function (box, id) {
      if (!box) return;
      var self = this;
      box.innerHTML = '';
      kit().forEach(function (T) {
        if (T.id === 'lens') return;
        var row = GG.el('div', 'rk-trow');
        row.appendChild(GG.el('span', 'rk-tk', T.name));
        row.appendChild(GG.el('span', 'rk-tv', self.short(id, T.id)));
        box.appendChild(row);
      });
    },
    short: function (id, tool) {
      var R = K(id), v = R[tool];
      if (!v) return '';
      if (tool === 'light') return v[0] ? 'light comes through' : 'no light through';
      if (tool === 'scratch') {
        var s = v[0];
        if (s[0]) return 'your fingernail scratches it';
        if (s[1]) return 'the copper scratches it';
        if (s[2]) return 'only the steel nail scratches it';
        return 'nothing in the kit scratches it';
      }
      if (tool === 'streak') return v[0] ? this.streakWord(v[1]) : 'hardly any mark';
      if (tool === 'magnet') return v[0] ? 'it jumps to the magnet' : 'it does not stick';
      if (tool === 'vinegar') return v[0] ? 'it fizzes' : 'no fizz';
      if (tool === 'water') return v[0] ? 'it floats' : 'it sinks';
      return '';
    },
    streakWord: function (text) {
      var m = /^an? (.+?) streak/i.exec(text);
      return m ? m[1] + ' streak' : lc(text.replace(/\.$/, ''));
    },

    /* ---------- pictures ---------- */
    /* the little picture for a row or the info box */
    drawPic: function (cv, id, grey) {
      if (!cv || !GG.RockArt) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      if (grey) GG.RockArt.drawGrey(cv, id, W / 2, H * 0.47, Math.min(W, H) * 0.78);
      else GG.RockArt.draw(c, id, W / 2, H * 0.47, Math.min(W, H) * 0.78, 0.5);
    },
    /* the little picture on each tool's button */
    drawIcon: function (cv, tool) {
      var c = cv.getContext('2d'), W = cv.width;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, W);
      c.save();
      c.scale(W / 64, W / 64);
      c.lineCap = 'round'; c.lineJoin = 'round';
      if (tool === 'lens') {
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 7;
        c.beginPath(); c.moveTo(40, 40); c.lineTo(56, 56); c.stroke();
        c.fillStyle = 'rgba(190,225,240,0.8)'; c.beginPath(); c.arc(27, 27, 17, 0, TAU); c.fill();
        c.strokeStyle = '#4a5560'; c.lineWidth = 5; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(27, 27, 11, Math.PI * 1.1, Math.PI * 1.5); c.stroke();
      } else if (tool === 'light') {
        c.fillStyle = '#ffe58a';
        c.globalAlpha = 0.55;
        c.beginPath(); c.moveTo(26, 22); c.lineTo(58, 8); c.lineTo(58, 56); c.lineTo(26, 42); c.closePath(); c.fill();
        c.globalAlpha = 1;
        c.fillStyle = '#3f6fb5'; GG.roundRect(c, 4, 20, 24, 24, 5); c.fill();
        c.fillStyle = '#fff6c8'; c.beginPath(); c.ellipse(28, 32, 4, 10, 0, 0, TAU); c.fill();
      } else if (tool === 'scratch') {
        c.strokeStyle = '#8b939c'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(14, 50); c.lineTo(50, 14); c.stroke();
        c.fillStyle = '#8b939c'; c.beginPath(); c.ellipse(14, 50, 8, 4, -Math.PI / 4, 0, TAU); c.fill();
        c.strokeStyle = '#c46a2a'; c.lineWidth = 6;
        c.beginPath(); c.moveTo(8, 28); c.lineTo(28, 8); c.stroke();
        c.strokeStyle = '#a7b0b8'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(34, 58); c.lineTo(58, 46); c.moveTo(38, 62); c.lineTo(60, 52); c.stroke();
      } else if (tool === 'streak') {
        c.fillStyle = '#fbfaf6'; GG.roundRect(c, 6, 14, 52, 38, 5); c.fill();
        c.strokeStyle = '#c7bfae'; c.lineWidth = 2; c.stroke();
        c.strokeStyle = '#9a3b26'; c.lineWidth = 7;
        c.beginPath(); c.moveTo(14, 38); c.quadraticCurveTo(30, 26, 50, 30); c.stroke();
      } else if (tool === 'magnet') {
        c.lineCap = 'butt';
        c.strokeStyle = '#d23a32'; c.lineWidth = 11;
        c.beginPath(); c.arc(32, 28, 16, Math.PI, 0); c.lineTo(48, 46); c.moveTo(16, 28); c.lineTo(16, 46); c.stroke();
        c.strokeStyle = '#c9d0d6';
        c.beginPath(); c.moveTo(16, 46); c.lineTo(16, 58); c.moveTo(48, 46); c.lineTo(48, 58); c.stroke();
      } else if (tool === 'vinegar') {
        c.fillStyle = 'rgba(230,236,240,0.9)'; GG.roundRect(c, 18, 22, 28, 36, 6); c.fill();
        c.strokeStyle = '#8aa0ac'; c.lineWidth = 2.5; c.stroke();
        c.fillStyle = '#f4ecc8'; c.fillRect(20, 36, 24, 20);
        c.fillStyle = '#7b4b8f'; GG.roundRect(c, 25, 6, 14, 18, 4); c.fill();
        c.fillStyle = '#6a5a2a'; c.font = '800 9px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText('V', 32, 50);
      } else if (tool === 'water') {
        c.fillStyle = 'rgba(120,190,230,0.75)';
        c.beginPath(); c.moveTo(8, 34); c.lineTo(56, 34); c.quadraticCurveTo(56, 58, 32, 58); c.quadraticCurveTo(8, 58, 8, 34); c.fill();
        c.strokeStyle = '#4a7f9e'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(4, 24); c.lineTo(4, 30); c.quadraticCurveTo(4, 62, 32, 62); c.quadraticCurveTo(60, 62, 60, 30); c.lineTo(60, 24); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(14, 40); c.lineTo(28, 40); c.stroke();
      }
      c.restore();
    },

    /* the rock on her notebook page, with whatever tool she is trying */
    drawStage: function (cv, id, tool, seed) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, R = K(id), RA = GG.RockArt, i;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      this.paper(c, W, H);
      var caption = '';
      if (!tool) {
        RA.draw(c, id, W / 2, H * 0.5, 170, seed);
        caption = 'pick a tool from your kit';
      } else if (tool === 'lens') {
        RA.draw(c, id, W * 0.24, H * 0.56, 130, seed);
        /* the lens, with the rock big inside it */
        var lx = W * 0.64, ly = H * 0.45, lr = 108;
        c.save();
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.clip();
        c.fillStyle = '#efe3c6'; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        RA.draw(c, id, lx, ly + 10, 130 * 2.6, seed, true);
        var g = c.createRadialGradient(lx - lr * 0.4, ly - lr * 0.4, 4, lx, ly, lr);
        g.addColorStop(0, 'rgba(255,255,255,0.28)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,150,170,0.25)');
        c.fillStyle = g; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.restore();
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 18; c.lineCap = 'round';
        c.beginPath(); c.moveTo(lx + lr * 0.74, ly + lr * 0.74); c.lineTo(lx + lr * 1.05, ly + lr * 1.05); c.stroke();
        c.strokeStyle = '#4a5560'; c.lineWidth = 10;
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.stroke();
        caption = 'hand lens';
      } else if (tool === 'light') {
        /* the lamp behind the rock, in a dark room */
        c.fillStyle = '#1d1b2a'; c.fillRect(0, 0, W, H);
        var gx = W / 2, gy = H * 0.48;
        var gl = c.createRadialGradient(gx, gy, 10, gx, gy, 170);
        gl.addColorStop(0, 'rgba(255,246,200,1)'); gl.addColorStop(0.35, 'rgba(255,226,140,0.75)'); gl.addColorStop(1, 'rgba(255,200,90,0)');
        c.fillStyle = gl; c.fillRect(0, 0, W, H);
        var off = document.createElement('canvas'); off.width = W; off.height = H;
        var o = off.getContext('2d');
        RA.draw(o, id, gx, gy, 170, seed, true);
        o.globalCompositeOperation = 'source-atop';
        o.fillStyle = R.light[0] ? 'rgba(255,226,150,0.42)' : 'rgba(14,12,20,0.86)';
        o.fillRect(0, 0, W, H);
        c.drawImage(off, 0, 0);
        caption = R.light[0] ? 'light comes through' : 'no light comes through';
      } else if (tool === 'scratch') {
        var rx = W / 2, ry = H * 0.38;
        RA.draw(c, id, rx, ry, 150, seed);
        var S = R.scratch[0], names = ['Fingernail', 'Copper', 'Steel nail'];
        /* a groove where each one scratched it */
        for (i = 0; i < 3; i++) {
          if (!S[i]) continue;
          var sx = rx - 34 + i * 30, sy = ry - 20 + i * 14;
          c.lineCap = 'round';
          c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 3;
          c.beginPath(); c.moveTo(sx - 20, sy + 6); c.lineTo(sx + 22, sy - 8); c.stroke();
          c.strokeStyle = 'rgba(60,50,40,0.35)'; c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(sx - 20, sy + 8); c.lineTo(sx + 22, sy - 6); c.stroke();
        }
        for (i = 0; i < 3; i++) {
          var tx = W * (0.2 + i * 0.3), ty = H * 0.8;
          this.drawScratcher(c, i, tx, ty - 22);
          c.textAlign = 'center';
          c.fillStyle = '#3a2c18'; c.font = '800 15px system-ui, sans-serif';
          c.fillText(names[i], tx, ty + 16);
          c.fillStyle = S[i] ? '#1f6b45' : '#8a4a12'; c.font = '800 14px system-ui, sans-serif';
          c.fillText(S[i] ? 'scratches it!' : 'no mark', tx, ty + 34);
        }
      } else if (tool === 'streak') {
        RA.draw(c, id, W * 0.22, H * 0.5, 130, seed);
        /* the white tile, with the streak on it */
        var tx0 = W * 0.46, ty0 = H * 0.24, tw = W * 0.46, th = H * 0.5;
        c.save();
        c.translate(tx0 + tw / 2, ty0 + th / 2); c.rotate(-0.05);
        c.fillStyle = 'rgba(0,0,0,0.12)'; GG.roundRect(c, -tw / 2 + 5, -th / 2 + 7, tw, th, 10); c.fill();
        c.fillStyle = '#fbfaf6'; GG.roundRect(c, -tw / 2, -th / 2, tw, th, 10); c.fill();
        c.strokeStyle = '#cfc6b2'; c.lineWidth = 2; c.stroke();
        var col = R.streak[0];
        c.lineCap = 'round';
        if (col) {
          for (i = 0; i < 4; i++) {
            c.strokeStyle = col; c.globalAlpha = 0.35 + i * 0.15; c.lineWidth = 26 - i * 6;
            c.beginPath(); c.moveTo(-tw * 0.34, th * 0.12); c.quadraticCurveTo(-tw * 0.05, -th * 0.12, tw * 0.34, -th * 0.02); c.stroke();
          }
          c.globalAlpha = 1;
          /* a white streak on a white tile is hard to see: a faint edge round it */
          if (/^#f/i.test(col)) {
            c.strokeStyle = 'rgba(150,140,120,0.4)'; c.lineWidth = 1.2;
            [-13, 13].forEach(function (d) {
              c.beginPath(); c.moveTo(-tw * 0.34, th * 0.12 + d); c.quadraticCurveTo(-tw * 0.05, -th * 0.12 + d, tw * 0.34, -th * 0.02 + d); c.stroke();
            });
          }
        } else {
          c.strokeStyle = 'rgba(120,120,120,0.16)'; c.lineWidth = 10;
          c.beginPath(); c.moveTo(-tw * 0.3, th * 0.1); c.quadraticCurveTo(-tw * 0.05, -th * 0.08, tw * 0.3, 0); c.stroke();
        }
        c.restore();
        caption = col ? this.streakWord(R.streak[1]) : 'hardly any mark';
      } else if (tool === 'magnet') {
        var stick = R.magnet[0], mx = W / 2, my = H * 0.06;
        this.drawMagnet(c, mx, my);
        if (stick) {
          RA.draw(c, id, mx, my + 140, 120, seed, true);
          c.strokeStyle = 'rgba(80,70,60,0.45)'; c.lineWidth = 2.5; c.lineCap = 'round';
          for (i = 0; i < 3; i++) {
            c.beginPath(); c.moveTo(mx - 100 - i * 12, my + 118 + i * 18); c.lineTo(mx - 82 - i * 12, my + 118 + i * 18); c.stroke();
            c.beginPath(); c.moveTo(mx + 82 + i * 12, my + 118 + i * 18); c.lineTo(mx + 100 + i * 12, my + 118 + i * 18); c.stroke();
          }
          c.fillStyle = 'rgba(0,0,0,0.12)'; c.beginPath(); c.ellipse(mx, H * 0.92, 50, 9, 0, 0, TAU); c.fill();
        } else {
          RA.draw(c, id, mx, H * 0.76, 120, seed);
        }
        caption = stick ? 'it jumps to the magnet!' : 'it does not stick';
      } else if (tool === 'vinegar') {
        var fizz = R.vinegar[0], vx = W / 2, vy = H * 0.64;
        RA.draw(c, id, vx, vy, 160, seed);
        this.drawDropper(c, vx + 16, H * 0.0);
        if (fizz) {
          var BR = GG.mulberry32(77);
          for (i = 0; i < 34; i++) {
            var bx = vx - 40 + BR() * 80, by = vy - 50 - BR() * 64, br = 2 + BR() * 5;
            c.strokeStyle = 'rgba(255,255,255,0.95)'; c.fillStyle = 'rgba(220,235,245,0.55)'; c.lineWidth = 1.6;
            c.beginPath(); c.arc(bx, by, br, 0, TAU); c.fill(); c.stroke();
          }
          c.fillStyle = 'rgba(230,240,245,0.75)';
          c.beginPath(); c.ellipse(vx + 6, vy - 42, 34, 10, 0, 0, TAU); c.fill();
        } else {
          c.fillStyle = 'rgba(200,225,240,0.8)'; c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2;
          c.beginPath(); c.ellipse(vx + 8, vy - 40, 16, 8, 0, 0, TAU); c.fill(); c.stroke();
        }
        caption = fizz ? 'it fizzes!' : 'no fizz';
      } else if (tool === 'water') {
        var floats = R.water[0], bx0 = W * 0.22, bx1 = W * 0.78, top = H * 0.3, bot = H * 0.94, wl = H * 0.42;
        var rockY = floats ? wl + 2 : bot - 44;
        RA.draw(c, id, W / 2, rockY, 110, seed, true);
        c.fillStyle = 'rgba(110,180,225,0.42)';
        c.beginPath(); c.moveTo(bx0 + 3, wl); c.lineTo(bx1 - 3, wl);
        c.quadraticCurveTo(bx1 - 3, bot, W / 2, bot); c.quadraticCurveTo(bx0 + 3, bot, bx0 + 3, wl); c.fill();
        if (floats) {
          /* the part above the water stays bright */
          c.save();
          c.beginPath(); c.rect(0, 0, W, wl); c.clip();
          RA.draw(c, id, W / 2, rockY, 110, seed, true);
          c.restore();
        }
        c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(bx0 + 14, wl); c.lineTo(W / 2 - 70, wl); c.moveTo(W / 2 + 70, wl); c.lineTo(bx1 - 14, wl); c.stroke();
        c.strokeStyle = 'rgba(80,120,150,0.75)'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(bx0, top); c.quadraticCurveTo(bx0, bot + 4, W / 2, bot + 4); c.quadraticCurveTo(bx1, bot + 4, bx1, top); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(bx0 + 12, top + 26); c.quadraticCurveTo(bx0 + 14, bot - 30, bx0 + 50, bot - 12); c.stroke();
        caption = floats ? 'it floats!' : 'it sinks';
      }
      if (caption && tool !== 'scratch') {
        c.font = '800 16px system-ui, sans-serif';
        c.textAlign = 'right';
        c.fillStyle = tool === 'light' ? 'rgba(255,255,255,0.85)' : 'rgba(58,44,24,0.75)';
        c.fillText(caption, W - 14, H - 12);
      }
    },
    /* a page of her field notebook, with squares on it */
    paper: function (c, W, H) {
      c.fillStyle = '#f3ead2'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(120,150,170,0.18)'; c.lineWidth = 1;
      c.beginPath();
      for (var i = 20; i < W; i += 24) { c.moveTo(i, 0); c.lineTo(i, H); }
      for (i = 14; i < H; i += 24) { c.moveTo(0, i); c.lineTo(W, i); }
      c.stroke();
    },
    drawScratcher: function (c, i, x, y) {
      c.save();
      c.translate(x, y);
      c.lineCap = 'round'; c.lineJoin = 'round';
      if (i === 0) {
        /* a fingertip, with its nail */
        c.fillStyle = '#f2c3a4'; GG.roundRect(c, -15, -18, 30, 40, 14); c.fill();
        c.strokeStyle = '#c98f6c'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#fbe3d6'; GG.roundRect(c, -9, -14, 18, 16, 7); c.fill();
        c.strokeStyle = '#e2b3a0'; c.lineWidth = 1.5; c.stroke();
      } else if (i === 1) {
        /* a strip of copper */
        c.rotate(-0.5);
        var g = c.createLinearGradient(0, -6, 0, 6);
        g.addColorStop(0, '#e8a06a'); g.addColorStop(0.5, '#c46a2a'); g.addColorStop(1, '#8e4718');
        c.fillStyle = g; GG.roundRect(c, -26, -6, 52, 12, 3); c.fill();
      } else {
        /* a steel nail */
        c.rotate(-0.5);
        c.strokeStyle = '#8b939c'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(-24, 0); c.lineTo(20, 0); c.stroke();
        c.fillStyle = '#8b939c';
        c.beginPath(); c.moveTo(20, -2.5); c.lineTo(30, 0); c.lineTo(20, 2.5); c.fill();
        c.beginPath(); c.ellipse(-25, 0, 2.5, 8, 0, 0, TAU); c.fill();
      }
      c.restore();
    },
    drawMagnet: function (c, x, y) {
      c.save();
      c.lineCap = 'butt';
      c.strokeStyle = '#d23a32'; c.lineWidth = 28;
      c.beginPath(); c.arc(x, y + 40, 46, Math.PI, 0, false); c.lineTo(x + 46, y + 72); c.moveTo(x - 46, y + 40); c.lineTo(x - 46, y + 72); c.stroke();
      c.strokeStyle = '#d0d6dc';
      c.beginPath(); c.moveTo(x - 46, y + 72); c.lineTo(x - 46, y + 96); c.moveTo(x + 46, y + 72); c.lineTo(x + 46, y + 96); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 5;
      c.beginPath(); c.arc(x, y + 40, 52, Math.PI * 1.15, Math.PI * 1.45); c.stroke();
      c.restore();
    },
    drawDropper: function (c, x, y) {
      c.save();
      c.fillStyle = '#7b4b8f'; GG.roundRect(c, x - 12, y, 24, 30, 9); c.fill();
      c.fillStyle = 'rgba(225,235,240,0.92)'; GG.roundRect(c, x - 8, y + 28, 16, 44, 4); c.fill();
      c.strokeStyle = 'rgba(120,140,150,0.8)'; c.lineWidth = 2; c.stroke();
      c.fillStyle = 'rgba(225,235,240,0.92)';
      c.beginPath(); c.moveTo(x - 5, y + 72); c.lineTo(x - 2, y + 86); c.lineTo(x + 2, y + 86); c.lineTo(x + 5, y + 72); c.fill();
      c.fillStyle = 'rgba(200,225,240,0.95)';
      c.beginPath(); c.arc(x, y + 94, 4.5, 0, TAU); c.fill();
      c.restore();
    },

    /* ---------- out in the world ---------- */
    _pics: new Map(),
    drawSpot: function (c, x, y, p, t) {
      var id = this.rockOf(p);
      if (!id || !GG.RockArt) return;
      var m = c.getTransform ? (GG.matOf ? GG.matOf(c) : c.getTransform()) : null;   // v1.48.1: read only
      var s = m ? Math.max(Math.sqrt(m.a * m.a + m.b * m.b), Math.sqrt(m.c * m.c + m.d * m.d)) : 1;
      s = Math.round(s * 4) / 4;
      if (!(s >= 0.5 && s <= 8)) s = 1;
      var key = p.rIdx + '|' + id + '|' + s, e = this._pics.get(key);
      var w = 44, h = 36;
      if (!e) {
        e = document.createElement('canvas');
        e.width = Math.max(1, Math.ceil(w * s)); e.height = Math.max(1, Math.ceil(h * s));
        var g = e.getContext('2d');
        g.setTransform(s, 0, 0, s, 0, 0);
        /* a scuffed patch of ground, and the rock on it */
        g.fillStyle = 'rgba(90,70,50,0.16)';
        g.beginPath(); g.ellipse(w / 2, h * 0.64, 19, 8, 0, 0, TAU); g.fill();
        GG.RockArt.draw(g, id, w / 2, h * 0.5, 22, p.seed);
        this._pics.set(key, e);
        if (this._pics.size > 48) this._pics.delete(this._pics.keys().next().value);
      }
      c.drawImage(e, x - w / 2, y - h / 2, w, h);
      if (!this.doneToday(p)) {
        /* a twinkle, so she can spot it from a little way off */
        var ph = (t || 0) * 1.7 + p.seed * 9, k = 0.5 + 0.5 * Math.sin(ph);
        var sx = x + 7 + Math.sin(p.seed * 20) * 3, sy = y - 9, rr = 2 + k * 4.5;
        c.save();
        c.globalAlpha = 0.35 + k * 0.6;
        c.fillStyle = '#fffbe6';
        c.beginPath();
        c.moveTo(sx, sy - rr); c.lineTo(sx + rr * 0.28, sy - rr * 0.28); c.lineTo(sx + rr, sy); c.lineTo(sx + rr * 0.28, sy + rr * 0.28);
        c.lineTo(sx, sy + rr); c.lineTo(sx - rr * 0.28, sy + rr * 0.28); c.lineTo(sx - rr, sy); c.lineTo(sx - rr * 0.28, sy - rr * 0.28);
        c.closePath(); c.fill();
        c.restore();
      }
    },

    /* ---------- for the Rock Book ---------- */
    drawBig: function (cv, id) {
      if (!cv || !GG.RockArt) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      this.paper(c, W, H);
      GG.RockArt.draw(c, id, W / 2, H * 0.5, Math.min(W * 0.46, H * 0.74), 0.5);
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-rocks"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };

  if (GG.Props) {
    GG.Props.rockSpot = function (c, x, y, r, t, seed, label, p) {
      if (p) Rk.drawSpot(c, x, y, p, t);
    };
  }
})(window.GG = window.GG || {});
