/* Guin's Garden - v1.49: Measuring the snow.

   In winter a weather watcher's snow station stands in the open near her
   house: a square white snow board marked with a little red flag, and a
   measuring stick. When snow is lying, the big button says MEASURE. A card
   shows the stick close up, pushed down to the ground at three different
   places; she taps the stick where the top of the snow touches it (to the
   nearest half inch, as real volunteers do), writes each reading down, and
   the card works out the average with her, sum and all. Each day's answer
   goes in her snow notebook.

   Sources:
   - CoCoRaHS, "Measuring Snow" (media.cocorahs.org/docs/MeasuringSnow2.1.pdf):
     the snow measuring board is a "16x16" piece of "plywood painted white";
     "Before it snows, put your snow measuring board outside", "on the ground
     in an area not subject to drifting"; "mark the location of your snow
     board with a flag or reflector"; "sweep it clean"; "Snow is rarely
     uniform in coverage, so take several measurements and average them to
     obtain your total depth of snow"; "Slide your snow ruler into snow until
     it reaches the ground"; "Measure at eye level, as an angle will give you
     an inaccurate measurement"; "Dont measure artificial accumulations, such
     as plowed piles, large drifts, or shoveled snow"; "Report the total depth
     to the nearest half inch"; new snowfall "to the nearest tenth of an inch".
   - National Snow and Ice Data Center, "Why snow matters": "Fresh,
     uncompacted snow typically contains 90 to 95 percent trapped air"; deep
     snow "acts like a blanket, insulating" what is beneath, and some plants
     "use deep snow like a blanket to protect against the cold".
   - NCAR & UCAR News, "Accumulated wisdom: How to measure snow" (14 Nov
     2011): "a typical 12-to-1 ratio of snow accumulation to moisture"; it
     "can be less than 10 to 1 and sometimes as low as 5 to 1", and "20 to 1
     or more".
   - Colorado State University, "Every drop counts" (Russ Schumacher, June
     2023): after the 1997 flood in Fort Collins, "CoCoRaHS began as a local
     effort in Fort Collins, with the first observations entered on June 17,
     1998"; "over 26,000 volunteer observers across the United States".
     National Weather Service Pendleton, "CoCoRaHS": volunteers are "people
     of all ages and backgrounds" who measure "rain, hail, and snow" and
     report "each day".

   Sparkles: 4 the first time she finishes a measurement, then 1 on each
   new game day, and 1 more for three right readings first time (once a day).
   Saved: Save.data.snowdepth = { days, log: [[day, inches]], lastDay,
   paidDay, neatDay, hinted }. */
(function (GG) {
  'use strict';
  var MIN = 0.1;               // snow at least this deep (GG.Snow.level) can be measured
  var REACH = 60, HINT = 560;
  var FIRST_PAY = 4, PAY = 1, NEAT_PAY = 1;
  var FULL = 12;               // inches of snow at the deepest the garden gets
  var SPOTS = 3;
  /* the card: the stick close up, four inches of it at a time */
  var CW = 600, CH = 420, TOP = 34, BOT = 394, SPAN = 4, PX = (BOT - TOP) / SPAN;
  var STICK_X = 236, STICK_W = 128;
  var FACTS = [
    'Snow is hardly ever the same depth everywhere, so weather watchers measure it in several places and work out the average.',
    'Push the measuring stick straight down until it touches the ground. Then read it with your eye level with the top of the snow: looking at it from an angle gives the wrong number.',
    'Never measure a big drift, or a pile of snow that has been shovelled or ploughed. That is not how deep the snow really fell.',
    'A snow board is a square of plywood painted white, about 40 cm (16 inches) across. It goes out before the snow comes, marked with a flag so you can find it, and new snow is measured on it and then swept off.',
    'Weather watchers write down how deep the snow is to the nearest half inch, and new snow on the board to the nearest tenth of an inch.',
    'Fresh snow is 90 to 95 percent trapped air. That air makes the snow a warm blanket for the plants, the soil and the small animals underneath.',
    'Snow is much deeper than the water it melts into. A typical snowfall is about 12 times as deep as its water, but wet snow can be as little as 5 to 1, and light, fluffy snow 20 to 1 or more.',
    'Thousands of volunteers of all ages measure rain, hail and snow at home every day for a group called CoCoRaHS. It began in Fort Collins, Colorado, after a flood there in 1997, and its first reports came in on 17 June 1998.'
  ];
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };

  function half(v) { return Math.round(v * 2) / 2; }
  /* 7.5 -> "7½", 0.5 -> "½", 3 -> "3" */
  function fmt(v) {
    v = half(v);
    var w = Math.floor(v), h = v - w >= 0.5;
    return (w || !h ? String(w) : '') + (h ? '\u00bd' : '');
  }
  function inches(v) { return fmt(v) + (half(v) <= 1 ? ' inch' : ' inches'); }
  function cmOf(v) { return Math.round(v * 2.54); }
  function yOf(v, lo) { return BOT - (v - lo) * PX; }

  var SD = GG.SnowDepth = {
    spot: null, m: null, mode: 'measure', _hintT: 0, _entry: { y: 0, sdepth: true }, _bound: false,
    data: function () {
      var d = GG.Save.data;
      if (!d.snowdepth || typeof d.snowdepth !== 'object') d.snowdepth = {};
      var s = d.snowdepth;
      if (!(s.days >= 0)) s.days = 0;
      if (!Array.isArray(s.log)) s.log = [];
      return s;
    },
    on: function () { return !!(GG.Snow && GG.Snow.season()); },
    snowy: function () { return this.on() && GG.Snow.level >= MIN; },
    doneToday: function () { var s = GG.Save.data.snowdepth; return !!(s && s.lastDay === GG.Time.day); },

    /* An open spot near the house, the nearest one clear of the cottage,
       the garden beds, every place a habitat can go, water, paths, trees and
       rocks: weather watchers put their snow board out in the open. */
    where: function () {
      if (this.spot) return this.spot;
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i;
      /* v1.58.1: the spots and the props' buckets are shared with the other
         finders (util.js), and a spot with a solid thing plainly too close
         is turned down first; every test is still made, so the spot is the
         same */
      var bins = GG.houseBins(W), NF = GG.houseSolid(W), BS = 80;
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 300, 700), RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1]; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 260 && y > H.y - 260 && y < H.y + 90) continue;   // the cottage and its beds
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 53, x + 53, y - 53, y + 53)) continue;
        var inSlot = false;
        for (i = 0; i < S.length; i++) {
          var s = S[i];
          if (x > s.cx - s.mw / 2 - 40 && x < s.cx + s.mw / 2 + 40 && y > s.by - s.mh - 40 && y < s.by + 40) { inSlot = true; break; }
        }
        if (inSlot || W.isWater(x, y) || W.blocked(x, y, 40)) continue;
        var b = GG.ringBiome(W, k);
        if (b !== 'garden' && b !== 'meadow') continue;
        var crowd = 0, bad = false;
        var gx0 = Math.floor((x - 75) / BS), gx1 = Math.floor((x + 75) / BS), gy0 = Math.floor((y - 75) / BS), gy1 = Math.floor((y + 75) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var L = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!L) continue;
            for (i = 0; i < L.length; i++) {
              var q = L[i];
              if (Math.abs(q.x - H.x) >= 800 || Math.abs(q.y - H.y) >= 800) continue;
              if (Math.abs(q.x - x) > 75 || Math.abs(q.y - y) > 75 || Math.hypot(q.x - x, q.y - y) >= 75) continue;
              if (!FLORA[q.type]) { bad = true; break; }
              crowd++;
            }
          }
        }
        if (bad || crowd > 14) continue;
        this.spot = { x: x, y: y };
        return this.spot;
      }
      this.spot = { x: H.x + 180, y: H.y - 360 };
      return this.spot;
    },
    /* weather watchers keep the ground round the board open: the flowers
       and tufts just in front of it are not drawn in winter, so the board
       and the stick can be seen (once for each build of the world) */
    clearAround: function () {
      var W = GG.World, s = this.where();
      if (!W || !s || !W.props || this._cleared === W.props) return;
      var keep = [], gone = 0, i, q;
      for (i = 0; i < W.props.length; i++) {
        q = W.props[i];
        if (FLORA[q.type] && q.x > s.x - 52 && q.x < s.x + 40 && q.y > s.y - 24 && q.y < s.y + 64) gone++;
        else keep.push(q);
      }
      if (gone) {
        W.props = keep;
        if (W._rebuildSolids) W._rebuildSolids();
        if (W.reindex) W.reindex();
      }
      this._cleared = W.props;
    },
    near: function (P) {
      if (!this.on()) return null;
      var s = this.where();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - s.y) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    /* a tap on it, in the world */
    at: function (x, y) {
      if (!this.on()) return null;
      var s = this.where();
      return s && x > s.x - 30 && x < s.x + 26 && y > s.y - 58 && y < s.y + 10 ? s : null;
    },
    labelOf: function () { return ['MEASURE', 'the snow']; },
    promptOf: function () { return this.doneToday() ? 'Tap to look at your snow notebook' : 'Tap to measure how deep the snow is'; },
    act: function () {
      GG.Input.clearTarget();
      if (!this.snowy() && !this.data().log.length) {
        GG.UI.toast('There is no snow lying here to measure yet. When it has snowed, come back and measure how deep it is, just like a real weather watcher.', 5200);
        return;
      }
      this.open();
    },
    update: function (dt) {
      if (!this.snowy() || !GG.World) return;
      var D = this.data();
      if (D.hinted || D.days > 0) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.where(), P = GG.Player, H = GG.World.HOUSE;
      if (!s || Math.hypot(P.x - s.x, P.y - s.y) > HINT) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      D.hinted = true;
      GG.Save.save();
      var side = s.y < H.y - 100 ? 'behind your house' : (s.y > H.y + 100 ? 'in front of your house' : 'beside your house');
      GG.UI.toast('There is a white snow board and a measuring stick out in the open ' + side + '. Real weather watchers measure how deep the snow is every day. Go and measure it!', 6500);
    },

    /* ---- in the world, sorted in with Guin ---- */
    collect: function (list, cam) {
      if (!this.on()) return;
      this.clearAround();
      var s = this.where();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 20 || s.y > cam.y + vh + 80) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam) {
      var s = this.where();
      if (s) this.drawStation(c, s.x - cam.x, s.y - cam.y, GG.Snow ? GG.Snow.level : 0, this.doneToday());
    },
    drawStation: function (c, x, y, lv, swept) {
      var deep = lv >= MIN ? Math.min(1, lv) : 0;
      /* shadow */
      c.fillStyle = 'rgba(40,60,90,0.14)';
      c.beginPath(); c.ellipse(x - 4, y + 3, 30, 7, 0, 0, Math.PI * 2); c.fill();
      /* the board: a square of white plywood, seen from above and in front */
      var bx = x - 10, by = y;
      c.fillStyle = '#a7b1ba';
      c.beginPath(); c.moveTo(bx - 20, by); c.lineTo(bx + 14, by); c.lineTo(bx + 14, by + 3); c.lineTo(bx - 20, by + 3); c.closePath(); c.fill();
      c.fillStyle = '#fbfcfd';
      c.beginPath(); c.moveTo(bx - 20, by); c.lineTo(bx + 14, by); c.lineTo(bx + 19, by - 13); c.lineTo(bx - 15, by - 13); c.closePath(); c.fill();
      c.strokeStyle = '#b8c3cd'; c.lineWidth = 1; c.stroke();
      if (deep && !swept) {
        /* new snow on the board, not measured yet */
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(bx - 0.5, by - 7 - deep * 2, 17, 6 + deep * 3, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(150,175,200,0.7)'; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(bx - 0.5, by - 7 - deep * 2, 17, 6 + deep * 3, 0, 0.15, Math.PI - 0.15); c.stroke();
      } else if (deep) {
        /* swept clean this morning: a little heap at the side */
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(bx - 25, by - 1, 7, 3.5, 0, 0, Math.PI * 2); c.fill();
      }
      /* the little red flag that marks where it is */
      c.strokeStyle = '#5d6670'; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(bx - 17, by - 6); c.lineTo(bx - 17, by - 38); c.stroke();
      c.fillStyle = '#e8483f';
      c.beginPath(); c.moveTo(bx - 17, by - 38); c.lineTo(bx - 4, by - 34.5); c.lineTo(bx - 17, by - 31); c.closePath(); c.fill();
      /* the measuring stick, pushed down into the ground */
      var sx = x + 18, top = y - 52;
      c.fillStyle = '#e6c56c';
      c.fillRect(sx - 2.5, top, 5, y + 1 - top);
      c.fillStyle = '#c9a24a';
      c.fillRect(sx + 1.5, top, 1, y + 1 - top);
      c.fillStyle = '#3c3326';
      for (var i = 0; i < 13; i++) {
        var ty = y - 2 - i * 4;
        c.fillRect(sx - 2.5, ty, i % 3 === 0 ? 3.5 : 2, 0.8);
      }
      c.fillStyle = '#d23a32';
      c.fillRect(sx - 2.5, top, 5, 2.5);
      /* the snow round its foot */
      if (deep) {
        var h = 2 + deep * 7;
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(sx, y - h * 0.4, 13, h * 0.5 + 1.5, 0, Math.PI, 0); c.lineTo(sx + 13, y + 1); c.lineTo(sx - 13, y + 1); c.closePath(); c.fill();
        c.strokeStyle = 'rgba(150,175,200,0.6)'; c.lineWidth = 0.8;
        c.beginPath(); c.ellipse(sx, y - h * 0.4, 13, h * 0.5 + 1.5, 0, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
      }
    },

    /* ---- the card ---- */
    open: function () {
      var D = this.data();
      this.bind();
      this.fit();
      var ul = GG.$('sm-facts');
      if (ul && !ul.children.length) FACTS.forEach(function (f) { var li = document.createElement('li'); li.textContent = f; ul.appendChild(li); });
      if (this.doneToday() || !this.snowy()) this.book();
      else this.start();
      GG.UI.open('screen-snowdepth');
    },
    /* three new places to push the stick in, from how deep the snow lies now */
    start: function () {
      var day = GG.Time.day, base = Math.max(MIN, GG.Snow.level) * FULL;
      var m = this.m = { day: day, d: [], lo: [], got: [], tries: [], cur: 0, mark: null, neat: true };
      for (var i = 0; i < SPOTS; i++) {
        var v = Math.max(0.5, half(base * (0.82 + 0.36 * GG.hash2(day * 3 + i, 17, 9301))));
        var lo = Math.max(0, Math.floor(v) - 1 - (GG.hash2(day * 3 + i, 29, 9302) < 0.5 ? 1 : 0));
        if (v > lo + SPAN - 0.5) lo = Math.ceil(v - SPAN + 0.5);
        m.d.push(v); m.lo.push(lo); m.got.push(null); m.tries.push(0);
      }
      this.mode = 'measure';
      this.show(true);
      this.say('Spot 1: you have pushed the stick straight down until it touches the ground. Tap the stick where the top of the snow meets it, to the nearest half inch.');
      this.spots();
      GG.$('sm-sum').classList.add('hidden');
      this.render();
    },
    show: function (measuring) {
      var c = GG.$('sm-ctrl');
      if (c) c.classList.toggle('hidden', !measuring);
      var sp = GG.$('sm-spots');
      if (sp) sp.classList.toggle('hidden', !measuring && !(this.m && this.m.done));
    },
    say: function (s) { var e = GG.$('sm-say'); if (e) e.textContent = s; },
    spots: function () {
      var box = GG.$('sm-spots'), m = this.m;
      if (!box || !m) return;
      var html = '';
      for (var i = 0; i < SPOTS; i++) {
        var got = m.got[i] != null, cur = i === m.cur && !m.done;
        html += '<span class="sm-spot' + (got ? ' done' : '') + (cur ? ' cur' : '') + '">Spot ' + (i + 1) + ': ' + (got ? fmt(m.got[i]) + ' in' : '\u2013') + '</span>';
      }
      box.innerHTML = html;
    },
    setMark: function (v) {
      var m = this.m;
      if (!m || m.done || this.mode !== 'measure') return;
      var lo = m.lo[m.cur];
      m.mark = GG.clamp(half(v), lo, lo + SPAN);
      this.say('Your reading: ' + inches(m.mark) + '. Is that where the top of the snow meets the stick? Then write it down.');
      this.render();
    },
    nudge: function (by) {
      var m = this.m;
      if (!m || m.done) return;
      this.setMark(m.mark == null ? m.lo[m.cur] + SPAN / 2 : m.mark + by);
    },
    write: function () {
      var m = this.m;
      if (!m || m.done) return;
      if (m.mark == null) { this.say('First tap the stick where the top of the snow touches it.'); return; }
      var i = m.cur, d = m.d[i];
      if (Math.abs(m.mark - d) < 0.01) {
        m.got[i] = d;
        if (GG.Sfx.ding) GG.Sfx.ding(0.7);
        this.next(inches(d) + '. Written down!');
        return;
      }
      m.tries[i]++;
      m.neat = false;
      if (GG.Sfx.click) GG.Sfx.click();
      if (m.tries[i] === 1) this.say('Not quite. Bend down so your eye is level with the top of the snow, then look at the stick again.');
      else if (m.tries[i] === 2) {
        var a = Math.floor(d) === d ? d - 0.5 : Math.floor(d), b = a + 1;
        this.say('Look closely: the top of the snow is between ' + fmt(a) + ' and ' + inches(b) + ' here.');
      } else {
        m.got[i] = d;
        this.next('The top of the snow is at ' + inches(d) + ' here. Written down.');
        return;
      }
      this.render();
    },
    next: function (lead) {
      var m = this.m;
      m.mark = null;
      if (m.cur < SPOTS - 1) {
        m.cur++;
        this.say(lead + ' Now spot ' + (m.cur + 1) + ': push the stick down somewhere else, away from any drift, and read it again.');
        this.spots();
        this.render();
        return;
      }
      this.finish(lead);
    },
    finish: function (lead) {
      var m = this.m, D = this.data(), today = GG.Time.day, first = D.days === 0;
      m.done = true;
      var sum = m.got[0] + m.got[1] + m.got[2], avg = sum / 3, ans = half(avg);
      D.days++;
      D.lastDay = today;
      D.log.push([today, ans]);
      if (D.log.length > 10) D.log.splice(0, D.log.length - 10);
      var pay = 0;
      if (first) pay = FIRST_PAY;
      else if (D.paidDay !== today) pay = PAY;
      D.paidDay = today;
      var neat = m.neat && D.neatDay !== today;
      if (neat) { pay += NEAT_PAY; D.neatDay = today; }
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.spots();
      this.show(false);
      var a1 = Math.round(avg * 10) / 10, exact = Math.abs(avg * 10 - Math.round(avg * 10)) < 1e-9;
      var sumTxt = fmt(m.got[0]) + ' + ' + fmt(m.got[1]) + ' + ' + fmt(m.got[2]) + ' = ' + fmt(sum) + ' inches.';
      var divTxt = fmt(sum) + ' \u00f7 3 = ' + (exact ? String(a1) : 'about ' + a1.toFixed(1)) + ' inches.';
      var endTxt = Math.abs(ans - avg) < 1e-9 ? '' : ' To the nearest half inch, that is ' + inches(ans) + '.';
      var sm = GG.$('sm-sum');
      if (sm) {
        sm.innerHTML = '';
        var lines = ['Add up your three readings: ' + sumTxt, 'Share the total between the three: ' + divTxt + endTxt,
          'Today\u2019s snow depth: ' + inches(ans) + ' (about ' + cmOf(ans) + ' cm). It is in your snow notebook.'];
        lines.forEach(function (t, k) { var p = document.createElement('div'); p.textContent = t; if (k === 2) p.className = 'sm-big'; sm.appendChild(p); });
        sm.classList.remove('hidden');
      }
      this.say(lead + ' That is all three spots. Here is how to find the average.' + (pay ? ' \u2726 +' + pay : '') + (neat ? ' All three right first time!' : ''));
      this.mode = 'book';
      this.render();
    },
    /* the notebook only: already measured today, or no snow to measure */
    book: function () {
      var D = this.data(), last = D.log[D.log.length - 1];
      this.mode = 'book';
      this.m = null;
      this.show(false);
      GG.$('sm-spots').classList.add('hidden');
      GG.$('sm-sum').classList.add('hidden');
      if (this.doneToday() && last) this.say('You have measured the snow today: ' + inches(last[1]) + '. Come back tomorrow and measure it again, to see if it has grown or melted.');
      else this.say('There is no snow lying to measure today. Here is your snow notebook.');
      this.render();
    },

    /* ---- drawing the card ---- */
    fit: function () {
      var cv = GG.$('sm-stage');
      if (!cv) return;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = Math.round(CW * dpr), h = Math.round(CH * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    },
    render: function () {
      var cv = GG.$('sm-stage');
      if (!cv || !cv.getContext) return;
      var g = cv.getContext('2d');
      g.setTransform(cv.width / CW, 0, 0, cv.height / CH, 0, 0);
      if (this.mode === 'measure' && this.m) this.drawStick(g);
      else this.drawBook(g);
    },
    drawStick: function (g) {
      var m = this.m, i = m.cur, lo = m.lo[i], d = m.d[i];
      var sky = g.createLinearGradient(0, 0, 0, CH);
      sky.addColorStop(0, '#d5e6f4'); sky.addColorStop(1, '#f2f7fb');
      g.fillStyle = sky; g.fillRect(0, 0, CW, CH);
      /* far snowy bushes */
      g.fillStyle = 'rgba(120,150,130,0.35)';
      for (var b = 0; b < 6; b++) { g.beginPath(); g.arc(40 + b * 110, 70 + (b % 2) * 10, 40, Math.PI, 0); g.fill(); }
      /* the stick, four inches of it */
      var x0 = STICK_X, x1 = STICK_X + STICK_W;
      g.fillStyle = '#ecd085'; g.fillRect(x0, 0, STICK_W, CH);
      g.fillStyle = '#d9b75f'; g.fillRect(x1 - 10, 0, 10, CH);
      g.fillStyle = '#f6e3a6'; g.fillRect(x0, 0, 6, CH);
      g.fillStyle = '#2f281d';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.font = '700 30px Fredoka, Nunito, sans-serif';
      for (var q = Math.floor(lo * 4) - 4; q <= (lo + SPAN) * 4 + 4; q++) {
        var v = q / 4, y = yOf(v, lo);
        if (y < -10 || y > CH + 10 || v < 0) continue;
        var len = q % 4 === 0 ? 52 : (q % 2 === 0 ? 34 : 18), th = q % 4 === 0 ? 4 : (q % 2 === 0 ? 3 : 2);
        g.fillRect(x0, y - th / 2, len, th);
        if (q % 4 === 0) g.fillText(String(v), x0 + 62, y);
      }
      g.font = '800 16px Nunito, sans-serif';
      g.fillStyle = 'rgba(58,74,107,0.75)';
      g.fillText('inches', x1 + 12, 22);
      /* the snow, in front of the stick: its top meets the stick exactly at d */
      var ys = yOf(d, lo), cx = x0 + STICK_W / 2;
      g.beginPath();
      g.moveTo(0, CH);
      for (var px = 0; px <= CW; px += 10) {
        var far = Math.min(1, Math.max(0, (Math.abs(px - cx) - STICK_W * 0.55) / 90));
        var wob = Math.sin(px / 63 + d * 3.1 + i) * 14 + Math.sin(px / 23 + i * 2) * 4;
        g.lineTo(px, ys + wob * far);
      }
      g.lineTo(CW, CH);
      g.closePath();
      g.fillStyle = '#ffffff'; g.fill();
      g.strokeStyle = 'rgba(140,170,205,0.75)'; g.lineWidth = 2.5; g.stroke();
      /* a soft blue shadow just under the top, and a few glints */
      var sh = g.createLinearGradient(0, ys, 0, ys + 60);
      sh.addColorStop(0, 'rgba(170,195,225,0.35)'); sh.addColorStop(1, 'rgba(170,195,225,0)');
      g.fillStyle = sh; g.fillRect(0, ys, CW, 60);
      g.fillStyle = 'rgba(180,205,235,0.9)';
      for (var k = 0; k < 14; k++) {
        var gx = (k * 97 + i * 41) % CW, gy = ys + 30 + (k * 53) % Math.max(20, CH - ys - 30);
        if (gy < CH - 4) { g.beginPath(); g.arc(gx, gy, 2, 0, Math.PI * 2); g.fill(); }
      }
      /* her mark */
      if (m.mark != null) {
        var my = yOf(m.mark, lo);
        g.fillStyle = '#e8483f';
        g.fillRect(x0 - 40, my - 2, STICK_W + 80, 4);
        g.beginPath(); g.moveTo(x1 + 40, my); g.lineTo(x1 + 62, my - 14); g.lineTo(x1 + 62, my + 14); g.closePath(); g.fill();
        g.font = '800 26px Fredoka, Nunito, sans-serif';
        g.textAlign = 'left';
        g.fillStyle = '#ffffff';
        GG.roundRect(g, x1 + 66, my - 20, 92, 40, 12); g.fill();
        g.fillStyle = '#c23a33';
        g.fillText(fmt(m.mark) + ' in', x1 + 76, my + 1);
      }
      /* which spot */
      g.font = '800 20px Fredoka, Nunito, sans-serif';
      g.textAlign = 'left';
      g.fillStyle = 'rgba(255,255,255,0.85)';
      GG.roundRect(g, 12, 12, 132, 36, 12); g.fill();
      g.fillStyle = '#3a4a6b';
      g.fillText('Spot ' + (i + 1) + ' of ' + SPOTS, 24, 31);
    },
    /* her notebook: a lined page with a bar for each day */
    drawBook: function (g) {
      var D = this.data(), L = D.log.slice(-7);
      g.fillStyle = '#d5e6f4'; g.fillRect(0, 0, CW, CH);
      g.fillStyle = '#fffdf6';
      GG.roundRect(g, 30, 18, CW - 60, CH - 36, 16); g.fill();
      g.strokeStyle = 'rgba(120,160,210,0.35)'; g.lineWidth = 1.5;
      for (var y = 96; y < CH - 30; y += 42) { g.beginPath(); g.moveTo(50, y); g.lineTo(CW - 50, y); g.stroke(); }
      g.strokeStyle = 'rgba(232,72,63,0.45)';
      g.beginPath(); g.moveTo(96, 24); g.lineTo(96, CH - 24); g.stroke();
      g.fillStyle = '#3a4a6b';
      g.textAlign = 'left'; g.textBaseline = 'middle';
      g.font = '800 26px Fredoka, Nunito, sans-serif';
      g.fillText('My snow notebook', 108, 54);
      if (!L.length) {
        g.font = '700 20px Nunito, sans-serif';
        g.fillText('No measurements yet.', 108, 118);
        return;
      }
      var max = 1;
      L.forEach(function (e) { if (e[1] > max) max = e[1]; });
      var span = Math.max(4, Math.ceil(max));
      for (var i = 0; i < L.length; i++) {
        var e = L[i], ry = 117 + i * 42;
        if (ry > CH - 40) break;
        g.font = '700 18px Nunito, sans-serif';
        g.fillStyle = '#5a6a84';
        g.fillText('Day ' + e[0], 108, ry);
        var w = (CW - 380) * e[1] / span;
        g.fillStyle = i === L.length - 1 ? '#7fb6e6' : '#b9d6ef';
        GG.roundRect(g, 200, ry - 11, Math.max(8, w), 22, 8); g.fill();
        g.fillStyle = '#3a4a6b';
        g.font = '800 18px Fredoka, Nunito, sans-serif';
        g.fillText(inches(e[1]), 210 + Math.max(8, w), ry);
      }
    },

    /* ---- input ---- */
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, cv = GG.$('sm-stage'), down = false;
      var toV = function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.height || !self.m) return null;
        var y = (e.clientY - r.top) / r.height * CH;
        return self.m.lo[self.m.cur] + (BOT - y) / PX;
      };
      if (cv) {
        cv.addEventListener('pointerdown', function (e) {
          if (self.mode !== 'measure' || !self.m || self.m.done) return;
          down = true;
          var v = toV(e);
          if (v != null) self.setMark(v);
          if (cv.setPointerCapture && e.pointerId != null) { try { cv.setPointerCapture(e.pointerId); } catch (x) { /* fine */ } }
          e.preventDefault();
        });
        cv.addEventListener('pointermove', function (e) { if (down) { var v = toV(e); if (v != null) self.setMark(v); } });
        var up = function () { down = false; };
        cv.addEventListener('pointerup', up);
        cv.addEventListener('pointercancel', up);
      }
      var click = function (id, fn) {
        var b = GG.$(id);
        if (b) b.addEventListener('click', function () { if (GG.Sfx.click) GG.Sfx.click(); fn(); });
      };
      click('sm-up', function () { self.nudge(0.5); });
      click('sm-down', function () { self.nudge(-0.5); });
      click('sm-write', function () { self.write(); });
      window.addEventListener('keydown', function (e) {
        var p = GG.$('screen-snowdepth');
        if (!p || p.classList.contains('hidden') || self.mode !== 'measure') return;
        if (e.key === 'ArrowUp') { self.nudge(0.5); e.preventDefault(); }
        else if (e.key === 'ArrowDown') { self.nudge(-0.5); e.preventDefault(); }
      });
    },
    /* the spot is found, and its ground cleared, while the garden loads
       rather than on the first frame of play (the card's buttons are bound
       the first time it opens) */
    init: function () {
      if (this.on() && GG.World && GG.World.props) { this.where(); this.clearAround(); }
    },
    /* for tests */
    _fmt: fmt, _half: half
  };
})(window.GG = window.GG || {});
