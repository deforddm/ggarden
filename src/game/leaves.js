/* Guin's Garden - v1.34: leaf detective.

   Under some of the trees on the island (the spots are built in world.js)
   a fallen leaf lies twinkling every day: a maple leaf, an oak leaf, a
   sprig of fir, a spray of cedar. She picks it up and uses her tree kit:
   the hand lens on the edge (and the back), counting the lobes or the
   needles, looking up at the whole tree, a crayon rubbing of the bark, and
   looking down for the seeds, cones and fruit. Then she works out which
   tree it came from, and it goes in her Tree Book.

   Nothing about a spot is saved; the world makes them the same every time.
   What she has worked out lives in Save.data.leaves, which an older save
   does not have yet: it is made the first time she works a leaf out.
     { seen: { id: n }, read: n, where: { id: [place] }, day, done: { spot: id } } */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var REACH = 26;
  var PLACE = { forest: 'the Whispering Woods', rainforest: 'the Mossy Rainforest', orchard: 'the Apple Orchard',
    cherry: 'the Cherry Grove', savanna: 'the Oak Savanna', riverbank: 'the Riverbank', mountain: 'Cloudtop Ridge',
    taiga: 'the Spruce Taiga', tundra: 'the Lichen Tundra', meadow: 'the Sunny Meadow', garden: 'the Flower Garden',
    hill: 'the Pebble Hills', pond: 'the Lily Pond', glade: 'the Golden Glade', birdtown: 'Bird Town', farmyard: 'the Farmyard' };
  /* the trees on the map, and where they grow, for "look for it at" */
  var GROWS = { tree: ['forest', 'meadow', 'garden'], pine: ['forest'], mossyTrunk: ['rainforest'], vineMaple: ['rainforest'],
    garryOak: ['savanna'], cliffOak: ['savanna'], willow: ['riverbank'], arcticWillow: ['tundra'], appleTree: ['orchard'],
    cherryTree: ['cherry'], subalpineFir: ['mountain'], krummholz: ['mountain'], blackSpruce: ['taiga'] };
  var KEEP = { Garry: 1, 'Douglas-fir': 1, Sitka: 1, Pacific: 1 };

  function K(id) { return GG.LEAVES ? GG.LEAVES[id] : null; }
  function order() { return (GG.LEAF_ORDER || []).filter(function (id) { return !!K(id); }); }
  function kit() { return GG.LEAF_KIT || []; }
  function low(id) {
    var w = K(id).name.split(' ');
    if (!KEEP[w[0]]) w[0] = w[0].toLowerCase();
    return w.join(' ');
  }
  function aTree(id) { var n = low(id); return (/^[aeiou]/i.test(n) ? 'an ' : 'a ') + n; }
  function bit(id) { return GG.LeafArt && GG.LeafArt.isSprig(id) ? 'twig' : 'leaf'; }
  function lc(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function placesFor(id) {
    var out = [], TR = GG.LEAF_TREES || {};
    for (var t in TR) {
      if (TR[t].indexOf(id) < 0) continue;
      (GROWS[t] || []).forEach(function (pl) { var n = PLACE[pl] || pl; if (out.indexOf(n) < 0) out.push(n); });
    }
    return out;
  }
  function list(a) {
    if (a.length < 2) return a.join('');
    return a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
  }

  var Lf = GG.Leaves = {
    open_: false,
    cur: null,          // the card: { p, id, opts, wrong, solved, said, used, tool }
    view: null,         // the tree shown in the info box (may be one from the list)
    tapped: null,       // she tapped this spot, so it wins over NET there
    hinted: false,

    /* ---------- the saved part ---------- */
    data: function () {
      var d = GG.Save.data;
      if (!d.leaves || typeof d.leaves !== 'object') d.leaves = {};
      var D = d.leaves;
      if (!D.seen || typeof D.seen !== 'object') D.seen = {};
      if (!D.done || typeof D.done !== 'object') D.done = {};
      if (!D.where || typeof D.where !== 'object') D.where = {};
      if (!(D.read >= 0)) D.read = 0;
      return D;
    },
    peek: function () {
      var D = GG.Save.data.leaves;
      return D && typeof D === 'object' && D.seen ? D : null;
    },
    has: function (id) { var D = this.peek(); return !!(D && D.seen[id] > 0); },
    times: function (id) { var D = this.peek(); return (D && D.seen[id]) || 0; },
    foundCount: function () { var self = this; return order().filter(function (id) { return self.has(id); }).length; },
    kinds: function () { return order(); },
    info: function (id) { return K(id); },
    placesFor: placesFor,
    placeName: function (pl) { return PLACE[pl] || pl; },
    bit: bit,

    /* ---------- the spots ---------- */
    list: function () { return (GG.World && GG.World.leafSpots) || []; },
    leafOf: function (p) { return p && K(p.sp) ? p.sp : null; },
    doneToday: function (p) {
      var D = this.peek();
      return !!(D && D.day === GG.Time.day && D.done && D.done[p.lIdx]);
    },
    near: function (P) {
      var L = this.list(), best = null, bd = 1e9;
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = P.x - p.x, dy = P.y - p.y;
        if (dx > 90 || dx < -90 || dy > 70 || dy < -70) continue;
        var d = Math.sqrt(dx * dx + dy * dy) - p.r;
        if (d > REACH || !this.leafOf(p)) continue;
        if (d < bd) { bd = d; best = p; }
      }
      return best;
    },
    at: function (x, y) {
      var L = this.list();
      for (var i = 0; i < L.length; i++) {
        var p = L[i], dx = x - p.x, dy = y - p.y;
        if (dx * dx + dy * dy < (p.r + 14) * (p.r + 14) && this.leafOf(p)) return p;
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
    labelOf: function (p) {
      if (GG.Twigs && GG.Twigs.takes(p)) return GG.Twigs.labelOf(p);   // v1.52: the winter twig beside it
      return ['LOOK', 'at the ' + bit(this.leafOf(p) || 'x')];
    },
    promptOf: function (p) {
      if (GG.Twigs && GG.Twigs.takes(p)) return GG.Twigs.promptOf(p);
      var id = this.leafOf(p);
      if (this.doneToday(p)) {
        return 'You worked this one out today: ' + (id ? aTree(id) : 'a tree') + '. Another ' + bit(id) + ' will fall here tomorrow';
      }
      return 'Tap to pick up the ' + bit(id) + ' and find out which tree it fell from';
    },
    act: function (p) {
      if (GG.Twigs && GG.Twigs.takes(p)) { this.tapped = null; GG.Twigs.act(p); return; }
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
          GG.UI.toast('Look, a fallen ' + bit(this.leafOf(h)) + '! Tap it to find out which tree it came from.', 4400);
        }
      }
    },

    /* ---------- the card ---------- */
    open: function (p) {
      var id = this.leafOf(p);
      if (!id) return;
      var D = this.data();
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      var R = K(id), alike = (R.alike || []).filter(function (a) { return !!K(a) && a !== id; });
      /* two look-alikes, and the right one in a different place each time */
      var h = GG.hash2(GG.Time.day, p.lIdx, 5303);
      var two = alike.length > 2 ? (h < 0.5 ? alike.slice(0, 2) : [alike[0], alike[2]]) : alike.slice(0, 2);
      var opts = two.slice();
      opts.splice(Math.floor(GG.hash2(GG.Time.day, p.lIdx, 5304) * (opts.length + 1)) % (opts.length + 1), 0, id);
      var solved = !!(D.done[p.lIdx]);
      this.cur = { p: p, id: id, opts: opts, wrong: {}, solved: solved, said: '', fresh: false, used: {}, tool: null };
      this.view = solved ? id : null;
      this.open_ = true;
      this.render();
      GG.UI.open('screen-leaves');
      var body = document.querySelector('#screen-leaves .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.cur = null; this.view = null; },
    /* she tries one of the things in her kit */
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
        c.said = 'Not ' + aTree(id) + '. How to tell ' + aTree(id) + ': ' + lc(R.tell) + ' Try another part of your kit!';
        this.render();
        return;
      }
      var D = this.data();
      if (D.day !== GG.Time.day) { D.day = GG.Time.day; D.done = {}; }
      c.solved = true;
      D.done[c.p.lIdx] = c.id;
      D.read++;
      var first = !(D.seen[c.id] > 0);
      D.seen[c.id] = (D.seen[c.id] || 0) + 1;
      var wh = Array.isArray(D.where[c.id]) ? D.where[c.id] : (D.where[c.id] = []);
      if (wh.indexOf(c.p.pool) < 0) wh.push(c.p.pool);
      c.fresh = first;
      c.said = 'Yes! It fell from ' + aTree(c.id) + '. ' + (first ? 'It has a page in your Tree Book now.' : 'It is in your Tree Book.');
      /* v1.52: in winter a twig lies beside it too */
      if (GG.Twigs && GG.Twigs.takes(c.p)) c.said += ' And look: a twig has fallen beside it. In winter its buds can tell you the tree too!';
      this.view = c.id;
      GG.Save.save();
      if (first && GG.Sfx.unlocked) GG.Sfx.unlocked(); else GG.Sfx.click();
      if (GG.Favours) GG.Favours.note('leaves');
      this.render();
    },
    /* a tree from the list, to read about again */
    show: function (id) {
      if (!this.has(id)) return;
      GG.Sfx.click();
      this.view = id;
      this.render();
      var box = $('lf-info');
      if (box && box.scrollIntoView) { try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* old browsers */ } }
    },
    render: function () {
      var c = this.cur, self = this;
      if (!this.open_ || !c || !$('screen-leaves')) return;
      var D = this.peek() || this.data(), R = K(c.id), word = bit(c.id);
      this.drawStage($('lf-stage'), c.id, c.tool, c.p.seed);
      $('lf-kick').textContent = c.solved ? (c.fresh ? 'New tree for your book!' : 'Tree worked out') : 'Found at ' + (PLACE[c.p.pool] || 'the island');
      $('lf-kick').classList.toggle('new', !!(c.solved && c.fresh));
      $('lf-q').textContent = c.solved ? R.name : 'Which tree did this ' + word + ' fall from?';
      $('lf-hint').textContent = c.solved ? R.tell : 'Try each part of your tree kit, then pick the tree.';

      var kl = $('lf-kit');
      kl.innerHTML = '';
      kit().forEach(function (T) {
        var b = GG.el('button', 'btn lf-tool' + (c.tool === T.id ? ' on' : '') + (c.used[T.id] ? ' used' : ''));
        var ic = document.createElement('canvas'); ic.width = 64; ic.height = 64; ic.className = 'lf-ico';
        self.drawIcon(ic, T.id);
        b.appendChild(ic);
        b.appendChild(GG.el('span', 'lf-tname', T.name));
        b.addEventListener('click', function () { self.test(T.id); });
        kl.appendChild(b);
      });
      var nl = $('lf-notes');
      nl.innerHTML = '';
      kit().forEach(function (T) {
        if (!c.used[T.id]) return;
        var li = GG.el('li', c.tool === T.id ? 'on' : '');
        li.appendChild(GG.el('b', null, T.name + ': '));
        li.appendChild(document.createTextNode(R[T.id][1]));
        nl.appendChild(li);
      });
      nl.style.display = nl.children.length ? '' : 'none';

      var acts = $('lf-acts');
      acts.innerHTML = '';
      c.opts.forEach(function (id) {
        var O = K(id), right = c.solved && id === c.id;
        var b = GG.el('button', 'btn lf-pick' + (c.wrong[id] ? ' wrong' : '') + (right ? ' right' : ''));
        if (c.wrong[id] || c.solved) b.disabled = true;
        b.appendChild(GG.el('span', 'lf-who', O.name));
        if (c.wrong[id]) b.appendChild(GG.el('span', 'lf-mark', '✗'));
        if (right) b.appendChild(GG.el('span', 'lf-mark', '✓'));
        b.addEventListener('click', function () { self.pick(id); });
        acts.appendChild(b);
      });
      var say = $('lf-say');
      say.textContent = c.said;
      say.className = c.solved ? 'yes' : (c.said ? 'no' : '');
      say.style.display = c.said ? '' : 'none';
      var back = $('lf-back');
      if (back) back.textContent = c.solved ? 'Keep the ' + word + ' and go on' : 'Back to the garden';

      /* all about the one she worked out, or one tapped in the list */
      var v = this.view, info = $('lf-info');
      if (!v) info.style.display = 'none';
      else {
        var V = K(v), n = D.seen[v] || 0;
        info.style.display = '';
        this.drawPic($('lf-pic'), v, false);
        $('lf-name').textContent = V.name;
        $('lf-kind').textContent = 'A ' + V.kind;
        $('lf-tell').textContent = V.tell;
        this.fillTable($('lf-table'), v);
        var fl = $('lf-facts');
        fl.innerHTML = '';
        V.facts.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
        var wh = (D.where[v] || []).map(function (pl) { return PLACE[pl] || pl; });
        $('lf-book').textContent = 'Worked out ' + (n === 1 ? 'once' : n + ' times') +
          (wh.length ? ', at ' + list(wh) : '') + '. It has its own page in your Tree Book.';
      }

      var rl = $('lf-rules');
      if (!rl.children.length) (GG.LEAF_RULES || []).forEach(function (r) { rl.appendChild(GG.el('li', '', r)); });

      var ll = $('lf-kinds'), all = order(), got = 0;
      ll.innerHTML = '';
      all.forEach(function (id) {
        var has = D.seen[id] > 0, O = K(id);
        if (has) got++;
        var row = GG.el('div', 'favrow lfrow' + (has ? ' done' : '') + (v === id ? ' on' : ''));
        var cv = document.createElement('canvas'); cv.width = 112; cv.height = 112;
        self.drawPic(cv, id, !has);
        row.appendChild(cv);
        var tx = GG.el('div', 'grow');
        tx.appendChild(GG.el('div', 'who', has ? (D.seen[id] === 1 ? 'worked out once' : 'worked out ' + D.seen[id] + ' times') : 'not found yet'));
        tx.appendChild(GG.el('div', 'what', has ? O.name : '???'));
        tx.appendChild(GG.el('div', 'why', has ? O.tell : 'Look under the trees at ' + list(placesFor(id)) + '.'));
        row.appendChild(tx);
        row.appendChild(GG.el('div', 'tick', has ? '✓' : '?'));
        if (has) row.addEventListener('click', function () { self.show(id); });
        ll.appendChild(row);
      });
      $('lf-count').textContent = got + ' of ' + all.length + ' trees worked out' +
        (D.read ? ', from ' + D.read + (D.read === 1 ? ' leaf' : ' leaves') + ' picked up.' : '.');
    },
    /* every clue, in a little table, for the info box and the book */
    fillTable: function (box, id) {
      if (!box) return;
      var R = K(id);
      box.innerHTML = '';
      kit().forEach(function (T) {
        var row = GG.el('div', 'rk-trow');
        row.appendChild(GG.el('span', 'rk-tk', T.name));
        row.appendChild(GG.el('span', 'rk-tv', R[T.id][0]));
        box.appendChild(row);
      });
    },

    /* ---------- pictures ---------- */
    drawPic: function (cv, id, grey) {
      if (!cv || !GG.LeafArt) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      GG.LeafArt.leaf(c, id, W / 2, H / 2, Math.min(W, H) * 0.9, { grey: grey, rot: GG.LeafArt.isSprig(id) ? 0.5 : 0.25 });
    },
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
      } else if (tool === 'count') {
        GG.LeafArt.leaf(c, 'bigleafMaple', 32, 34, 56, { rot: 0 });
        c.fillStyle = '#d23a32'; c.font = '900 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.beginPath(); c.arc(50, 12, 9, 0, TAU); c.fill();
        c.fillStyle = '#fff'; c.fillText('5', 50, 13);
      } else if (tool === 'up') {
        c.fillStyle = '#2f6e45';
        c.beginPath(); c.moveTo(32, 4); c.lineTo(14, 40); c.lineTo(50, 40); c.closePath(); c.fill();
        c.fillStyle = '#6e4a2a'; c.fillRect(28, 40, 8, 16);
        c.strokeStyle = '#3f6fb5'; c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(54, 58); c.lineTo(54, 30); c.moveTo(47, 37); c.lineTo(54, 28); c.lineTo(61, 37); c.stroke();
      } else if (tool === 'bark') {
        c.fillStyle = '#fbfaf6'; GG.roundRect(c, 6, 8, 44, 50, 4); c.fill();
        c.strokeStyle = '#c7bfae'; c.lineWidth = 2; c.stroke();
        c.strokeStyle = '#5a3a24'; c.lineWidth = 3;
        for (var i = 0; i < 5; i++) { c.beginPath(); c.moveTo(12 + i * 8, 12); c.quadraticCurveTo(15 + i * 8, 32, 11 + i * 8, 54); c.stroke(); }
        c.save(); c.translate(48, 40); c.rotate(-0.7);
        c.fillStyle = '#3a6fd0'; GG.roundRect(c, -4, -18, 8, 30, 2); c.fill();
        c.fillStyle = '#e8d8a8'; c.fillRect(-4, -18, 8, 6);
        c.restore();
      } else if (tool === 'down') {
        GG.LeafArt.cone(c, 22, 40, 30, 15, -0.5, '#9a6a3c', '#5a3a1e');
        c.fillStyle = '#b07a3c'; c.beginPath(); c.ellipse(44, 46, 8, 11, 0.2, 0, TAU); c.fill();
        c.fillStyle = '#7a5a34'; c.beginPath(); c.ellipse(45, 37, 9, 5, 0.2, Math.PI, TAU); c.fill();
        c.strokeStyle = '#3f6fb5'; c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(54, 4); c.lineTo(54, 24); c.moveTo(47, 17); c.lineTo(54, 26); c.lineTo(61, 17); c.stroke();
      }
      c.restore();
    },

    /* the leaf on her notebook page, with whatever part of the kit she is using */
    drawStage: function (cv, id, tool, seed) {
      if (!cv) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, R = K(id), LA = GG.LeafArt, sprig = LA.isSprig(id);
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      this.paper(c, W, H);
      var caption = '';
      if (!tool) {
        LA.leaf(c, id, W / 2, H * 0.5, H * 0.9, { shadow: true, rot: sprig ? 0.9 : 0.12 });
        caption = 'pick something from your tree kit';
      } else if (tool === 'lens') {
        var F = LA.focus(id), L0 = H * 0.78, x0 = W * 0.2, y0 = H * 0.5;
        LA.leaf(c, id, x0, y0, L0, { under: F.under });
        var fp = LA.at(id, x0, y0, L0, F.p);
        var lx = W * 0.64, ly = H * 0.47, lr = 110, mag = 3.2;
        c.save();
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.clip();
        c.fillStyle = '#efe3c6'; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.translate(lx, ly); c.scale(mag, mag); c.translate(-fp[0], -fp[1]);
        LA.leaf(c, id, x0, y0, L0, { under: F.under });
        c.setTransform(1, 0, 0, 1, 0, 0);
        var g = c.createRadialGradient(lx - lr * 0.4, ly - lr * 0.4, 4, lx, ly, lr);
        g.addColorStop(0, 'rgba(255,255,255,0.28)'); g.addColorStop(0.6, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(120,150,170,0.25)');
        c.fillStyle = g; c.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);
        c.restore();
        c.strokeStyle = 'rgba(74,85,96,0.5)'; c.lineWidth = 1.5; c.setLineDash([4, 4]);
        c.beginPath(); c.arc(fp[0], fp[1], 9, 0, TAU); c.stroke();
        c.beginPath(); c.moveTo(fp[0] + 9, fp[1]); c.lineTo(lx - lr, ly); c.stroke();
        c.setLineDash([]);
        c.strokeStyle = '#6b4a2c'; c.lineWidth = 18; c.lineCap = 'round';
        c.beginPath(); c.moveTo(lx + lr * 0.74, ly + lr * 0.74); c.lineTo(lx + lr * 1.05, ly + lr * 1.05); c.stroke();
        c.strokeStyle = '#4a5560'; c.lineWidth = 10;
        c.beginPath(); c.arc(lx, ly, lr, 0, TAU); c.stroke();
        caption = F.under ? 'the back of the ' + bit(id) : 'hand lens';
      } else if (tool === 'count') {
        var Lc = H * 0.8, xc = W * 0.36, yc = H * 0.5;
        LA.leaf(c, id, xc, yc, Lc, { shadow: true });
        var T = LA.tips(id);
        c.font = '900 15px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        T.forEach(function (p, i) {
          var q = LA.at(id, xc, yc, Lc, p);
          c.fillStyle = '#d23a32'; c.beginPath(); c.arc(q[0], q[1], 12, 0, TAU); c.fill();
          c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke();
          c.fillStyle = '#fff'; c.fillText(String(i + 1), q[0], q[1] + 1);
        });
        c.textBaseline = 'alphabetic';
        this.note(c, W * 0.68, H * 0.3, W * 0.3, R.count[0]);
      } else if (tool === 'up') {
        LA.shape(c, id, 14, 10, W - 28, H - 20);
        c.strokeStyle = 'rgba(58,44,24,0.25)'; c.lineWidth = 2;
        c.strokeRect(14, 10, W - 28, H - 20);
        caption = R.up[0];
      } else if (tool === 'bark') {
        c.save();
        c.translate(W * 0.42, H * 0.5); c.rotate(-0.04);
        c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-W * 0.34 + 5, -H * 0.4 + 7, W * 0.68, H * 0.8);
        c.fillStyle = '#fbfaf6'; c.fillRect(-W * 0.34, -H * 0.4, W * 0.68, H * 0.8);
        c.drawImage(LA.bark(id), -W * 0.32, -H * 0.37, W * 0.64, H * 0.74);
        c.restore();
        /* the crayon */
        c.save(); c.translate(W * 0.86, H * 0.62); c.rotate(-0.8);
        c.fillStyle = '#5a3a24'; GG.roundRect(c, -9, -50, 18, 84, 4); c.fill();
        c.fillStyle = '#e8d8a8'; c.fillRect(-9, -20, 18, 26);
        c.fillStyle = '#5a3a24'; c.beginPath(); c.moveTo(-9, 34); c.lineTo(0, 48); c.lineTo(9, 34); c.fill();
        c.restore();
        caption = R.bark[0];
      } else if (tool === 'down') {
        c.fillStyle = '#b8a27a';
        c.beginPath(); c.ellipse(W / 2, H * 0.56, W * 0.42, H * 0.38, 0, 0, TAU); c.fill();
        c.fillStyle = 'rgba(120,150,70,0.35)';
        for (var i = 0; i < 26; i++) {
          var a = i * 2.4, rr = 0.6 + (i % 5) * 0.08;
          c.beginPath(); c.ellipse(W / 2 + Math.cos(a) * W * 0.38 * rr, H * 0.56 + Math.sin(a) * H * 0.33 * rr, 9, 3, a, 0, TAU); c.fill();
        }
        LA.seeds(c, id, W / 2, H * 0.52, H * 0.78);
        caption = R.down[0];
      }
      if (caption) {
        c.font = '800 16px system-ui, sans-serif';
        c.textAlign = 'right';
        c.fillStyle = 'rgba(58,44,24,0.8)';
        var tw = c.measureText(caption).width;
        c.fillStyle = 'rgba(243,234,210,0.85)'; c.fillRect(W - 20 - tw, H - 30, tw + 12, 24);
        c.fillStyle = 'rgba(58,44,24,0.8)';
        c.fillText(caption, W - 14, H - 12);
      }
    },
    /* a note written beside the leaf, wrapped */
    note: function (c, x, y, w, text) {
      c.font = '800 19px system-ui, sans-serif'; c.textAlign = 'left'; c.fillStyle = '#3a2c18';
      var words = text.split(' '), line = '', yy = y;
      for (var i = 0; i < words.length; i++) {
        var t = line ? line + ' ' + words[i] : words[i];
        if (c.measureText(t).width > w && line) { c.fillText(line, x, yy); line = words[i]; yy += 25; }
        else line = t;
      }
      if (line) c.fillText(line, x, yy);
    },
    paper: function (c, W, H) {
      c.fillStyle = '#f3ead2'; c.fillRect(0, 0, W, H);
      c.strokeStyle = 'rgba(120,150,170,0.18)'; c.lineWidth = 1;
      c.beginPath();
      for (var i = 20; i < W; i += 24) { c.moveTo(i, 0); c.lineTo(i, H); }
      for (i = 14; i < H; i += 24) { c.moveTo(0, i); c.lineTo(W, i); }
      c.stroke();
    },

    /* ---------- out in the world ---------- */
    _pics: new Map(),
    drawSpot: function (c, x, y, p, t) {
      var id = this.leafOf(p);
      if (!id || !GG.LeafArt) return;
      var m = c.getTransform ? (GG.matOf ? GG.matOf(c) : c.getTransform()) : null;   // v1.48.1: read only
      var s = m ? Math.max(Math.sqrt(m.a * m.a + m.b * m.b), Math.sqrt(m.c * m.c + m.d * m.d)) : 1;
      s = Math.round(s * 4) / 4;
      if (!(s >= 0.5 && s <= 8)) s = 1;
      var key = p.lIdx + '|' + id + '|' + s, e = this._pics.get(key);
      var w = 40, h = 40;
      if (!e) {
        e = document.createElement('canvas');
        e.width = Math.max(1, Math.ceil(w * s)); e.height = Math.max(1, Math.ceil(h * s));
        var g = e.getContext('2d');
        g.setTransform(s, 0, 0, s, 0, 0);
        /* a pale patch of leaf litter, so a dark sprig shows on dark ground */
        g.fillStyle = 'rgba(255,246,214,0.32)';
        g.beginPath(); g.ellipse(w / 2, h * 0.54, 17, 10, 0, 0, TAU); g.fill();
        g.fillStyle = 'rgba(70,50,30,0.12)';
        g.beginPath(); g.ellipse(w / 2, h * 0.6, 14, 6, 0, 0, TAU); g.fill();
        GG.LeafArt.leaf(g, id, w / 2, h / 2, GG.LeafArt.isSprig(id) ? 32 : 29, { rot: 0.9 + p.seed * 1.6, shadow: true });
        this._pics.set(key, e);
        if (this._pics.size > 48) this._pics.delete(this._pics.keys().next().value);
      }
      c.drawImage(e, x - w / 2, y - h / 2, w, h);
      if (GG.Twigs && GG.Twigs.lies(p)) GG.Twigs.drawSpot(c, x, y, p, t);   // v1.52
      if (!this.doneToday(p)) {
        var ph = (t || 0) * 1.7 + p.seed * 9, k = 0.5 + 0.5 * Math.sin(ph);
        var sx = x + 8 + Math.sin(p.seed * 20) * 3, sy = y - 10, rr = 2 + k * 4.5;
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

    /* ---------- for the Tree Book ---------- */
    drawBig: function (cv, id) {
      if (!cv || !GG.LeafArt) return;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, W, H);
      this.paper(c, W, H);
      GG.LeafArt.leaf(c, id, W * 0.3, H * 0.5, H * 0.86, { shadow: true, rot: GG.LeafArt.isSprig(id) ? 0.35 : 0.08 });
      GG.LeafArt.seeds(c, id, W * 0.74, H * 0.5, H * 0.62);
    },

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close="screen-leaves"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    }
  };

  if (GG.Props) {
    GG.Props.leafSpot = function (c, x, y, r, t, seed, label, p) {
      if (p) Lf.drawSpot(c, x, y, p, t);
    };
  }
})(window.GG = window.GG || {});
