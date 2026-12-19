/* Guin's Garden - v1.53: the noon shadow stick.

   Out in the open near the house stands a straight stick one metre tall,
   with a tape measure lying on the ground beside it, running north. The card
   shows the stick at solar noon today (the real date, worked out by the Sun,
   sun.js): she slides a pin to the end of its shadow and reads the tape, to
   the nearest 10 cm, then says which way the shadow points. Each real day
   goes in her shadow notebook, so she can watch noon shadows grow until the
   winter solstice and then shrink again.

   The shadow of a 1 m stick is 1 / tan(the Sun's height) metres long. In
   eastern Washington (GG.SKY_PLACE) that is about 2.7 m at the December
   solstice and about 0.4 m at the June solstice.

   What is true here, and where it was checked (December 2026):
   - NOAA Global Monitoring Laboratory, Solar Calculator glossary: solar noon
     "is the time when the sun crosses the meridian", and "At solar noon, a
     shadow cast by a vertical pole will point either directly north or
     directly south"
   - Windows to the Universe, "What is solar noon?": "Solar noon is when the
     sun is at its highest point in the sky each day"; the Sun is due south
     then in the northern half of the world; its shortest shadow is then
   - Sky & Telescope (Bob King, 19 December 2016): "the winter solstice marks
     the Sun's lowest point in the sky and shortest day of the year"; the
     solar clock varies a little from one noon to the next
   - APS News, "June, ca. 240 B.C.: Eratosthenes Measures the Earth": the
     angle of a stick's shadow at noon in Alexandria, about 1/50 of a circle;
     his answer of 250,000 stadia comes to between about 24,000 and 29,000
     miles, and the Earth is about 24,900 miles round

   Saved as Save.data.shadow, which an older save does not have yet:
     { days, log: [{ k, L, cm, alt }], lastKey, paidKey, hinted } */
(function (GG) {
  'use strict';
  var TAU = Math.PI * 2, D2R = Math.PI / 180;
  var REACH = 58, HINT = 520;
  var FLORA = { flower: 1, grassTuft: 1, clover: 1 };
  /* the other places she can stand and use something */
  var SPOT = { trackMud: 1, rockSpot: 1, leafSpot: 1, mothSheet: 1, beeHotel: 1, dipDeck: 1, telescope: 1 };
  var FIRST_PAY = 3, PAY = 1;
  /* the card: the stick stands at SX, the ground is at GY, PXM pixels a metre */
  var CW = 600, CH = 360, SX = 110, GY = 270, PXM = 150, TAPE = 3;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  GG.SHADOW_FACTS = [
    'Solar noon is when the Sun is at its highest in the sky each day, so it is when shadows are at their shortest.',
    'At solar noon the shadow of a straight stick points straight north or straight south. Here it points north, because the noon Sun is in the south.',
    'On the winter solstice the noon Sun is at its lowest of the whole year, so noon shadows are the longest. After that they slowly get shorter again.',
    'Solar noon is not always at 12 o\u2019clock. It depends on where you are, and it moves a little from one day to the next.',
    'More than 2,200 years ago, a scientist called Eratosthenes measured the shadow of a stick at noon in Alexandria, in Egypt. From it he worked out how big the whole Earth is, and he came close!'
  ];

  function metres(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, '') + ' m'; }
  function cmText(cm) { var m = Math.floor(cm / 100), r = cm % 100; return (m ? m + ' m ' : '') + (r ? r + ' cm' : (m ? '' : '0 cm')); }
  function dayName(k) {
    var p = String(k).split('-');
    return p.length === 3 ? (+p[2]) + ' ' + MONTHS[(+p[1]) - 1] : k;
  }

  var SS = GG.Shadow = {
    spot: null, v: null, open_: false, _hintT: 0, _entry: { y: 0, shadowStick: true }, _bound: false,

    data: function () {
      var d = GG.Save.data;
      if (!d.shadow || typeof d.shadow !== 'object') d.shadow = {};
      var s = d.shadow;
      if (!(s.days >= 0)) s.days = 0;
      if (!Array.isArray(s.log)) s.log = [];
      return s;
    },
    peek: function () { var s = GG.Save.data.shadow; return s && typeof s === 'object' ? s : null; },
    today: function () {
      var S = GG.Sun, n = S && S.noon ? S.noon() : null;
      if (!n || !(n.alt > 0.5)) return null;
      var exact = 1 / Math.tan(n.alt * D2R);
      return { key: n.key, alt: n.alt, t: n.t, off: n.off, exact: exact, L: Math.round(exact * 10) / 10, cm: Math.round(exact * 100) };
    },
    doneToday: function () {
      var s = this.peek(), T = this.today();
      return !!(s && T && s.lastKey === T.key);
    },

    /* ---------- where it stands ---------- */
    /* An open spot near the house, like the snow board: clear of the
       cottage and its beds, the habitat slots, water, solid things, the snow
       board and the holes in the snow, with room for the tape to run north. */
    where: function () {
      if (this.spot) return this.spot;
      var W = GG.World, H = W && W.HOUSE;
      if (!W || !H || !W.props) return null;
      var S = (GG.Yard && GG.Yard.SLOTS) || [], i;
      var board = GG.SnowDepth && GG.SnowDepth.where ? GG.SnowDepth.where() : null;
      var holes = GG.UnderSnow && GG.UnderSnow.holes ? GG.UnderSnow.holes() : [];
      /* v1.54.1: the props near the house, sorted into squares, so each
         spot looks only at the ones close enough to count. v1.58.1: the
         squares and the spots are shared with the other finders (util.js),
         and a spot with a solid thing plainly on the tape is turned down
         first; every test is still made, so the spot is the same */
      var BS = 80, bins = GG.houseBins(W), NF = GG.houseSolid(W);
      var cand = GG.houseRing(), span = GG.ringSpan(cand, 320, 900), RB = GG.ringBioKnown(W), bk;
      for (var k = span[0]; k < span[1]; k++) {
        var x = H.x + cand[k][1], y = H.y + cand[k][2];
        if (Math.abs(x - H.x) < 280 && y > H.y - 280 && y < H.y + 110) continue;   // the cottage and its beds
        if (RB && (bk = RB[k]) !== undefined && bk !== 'garden' && bk !== 'meadow') continue;
        if (NF.inside(x - 70, x + 70, y - 150, y + 60)) continue;
        if (board && Math.hypot(board.x - x, board.y - y) < 260) continue;
        var bad = false;
        for (i = 0; i < holes.length && !bad; i++) if (Math.hypot(holes[i].x - x, holes[i].y - y) < 180) bad = true;
        for (i = 0; i < S.length && !bad; i++) {
          var s = S[i];
          if (x > s.cx - s.mw / 2 - 50 && x < s.cx + s.mw / 2 + 50 && y > s.by - s.mh - 140 && y < s.by + 50) bad = true;
        }
        if (bad) continue;
        /* v1.54.1: every test is still made and all must pass, so the spot
           is the same; the cheaper place test now goes before the tape's */
        var b = GG.ringBiome(W, k), b2 = W.biomeAt(x, y - 100);
        if ((b !== 'garden' && b !== 'meadow') || (b2 !== 'garden' && b2 !== 'meadow')) continue;
        /* the stick, and the tape running up the screen (north) from its foot */
        for (var ty = y + 10; ty >= y - 110 && !bad; ty -= 20) {
          if (W.isWater(x, ty) || W.blocked(x, ty, 26)) bad = true;
        }
        if (bad) continue;
        var crowd = 0;
        var gx0 = Math.floor((x - 160) / BS), gx1 = Math.floor((x + 160) / BS), gy0 = Math.floor((y - 170) / BS), gy1 = Math.floor((y + 130) / BS);
        for (var gx = gx0; gx <= gx1 && !bad; gx++) {
          for (var gy = gy0; gy <= gy1 && !bad; gy++) {
            var near = bins.get((gx + 512) * 4096 + (gy + 512));
            if (!near) continue;
            for (i = 0; i < near.length; i++) {
              var q = near[i];
              if (Math.abs(q.x - H.x) >= 1100 || Math.abs(q.y - H.y) >= 1100) continue;
              /* nothing else she can use close by, so the button is the stick's */
              if (SPOT[q.type] && Math.abs(q.x - x) < 160 && q.y > y - 170 && q.y < y + 130) { bad = true; break; }
              if (q.x < x - 70 || q.x > x + 70 || q.y < y - 150 || q.y > y + 60) continue;
              if (!FLORA[q.type]) { bad = true; break; }
              crowd++;
            }
          }
        }
        if (bad || crowd > 22) continue;
        this.spot = { x: x, y: y };
        return this.spot;
      }
      this.spot = { x: H.x - 420, y: H.y + 360 };
      return this.spot;
    },
    /* the flowers and tufts on the tape and round the stick are not drawn,
       so the tape and the shadow can be seen (once for each build) */
    clearAround: function () {
      var W = GG.World, s = this.where();
      if (!W || !s || !W.props || this._cleared === W.props) return;
      var keep = [], gone = 0, i, q;
      for (i = 0; i < W.props.length; i++) {
        q = W.props[i];
        if (FLORA[q.type] && q.x > s.x - 26 && q.x < s.x + 26 && q.y > s.y - 112 && q.y < s.y + 22) gone++;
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
      var s = this.where();
      if (!s) return null;
      var dx = P.x - s.x, dy = (P.y - (s.y - 20)) * 1.2;
      return dx * dx + dy * dy < REACH * REACH ? s : null;
    },
    at: function (x, y) {
      var s = this.where();
      return s && x > s.x - 22 && x < s.x + 22 && y > s.y - 110 && y < s.y + 10 ? s : null;
    },
    front: function () { var s = this.where(); return { x: s.x + 30, y: s.y + 16 }; },
    labelOf: function () { return ['MEASURE', 'the shadow']; },
    promptOf: function () {
      return this.doneToday() ? 'Tap to look at your shadow notebook' : 'Tap to measure the stick\u2019s shadow at noon today';
    },
    act: function () {
      GG.Input.clearTarget();
      if (!this.today()) { GG.UI.toast('The shadow stick needs the Sun. Come back in a little while!', 3600); return; }
      this.open();
    },
    update: function (dt) {
      if (!GG.World) return;
      var D = this.peek();
      if (D && (D.hinted || D.days > 0)) return;
      this._hintT -= dt;
      if (this._hintT > 0) return;
      this._hintT = 1;
      var s = this.where(), P = GG.Player;
      if (!s || !P || Math.hypot(P.x - s.x, P.y - s.y) > HINT || (GG.Time.isDark && GG.Time.isDark())) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) return;
      this.data().hinted = true;
      GG.Save.save();
      GG.UI.toast('There is a shadow stick near your house: a straight stick 1 metre tall, with a tape measure on the ground. Go and measure its shadow at noon!', 6500);
    },

    /* ---------- in the world, sorted in with Guin ---------- */
    collect: function (list, cam) {
      this.clearAround();
      var s = this.where();
      if (!s || !cam) return;
      var vw = GG.view.w, vh = GG.view.h;
      if (s.x < cam.x - 60 || s.x > cam.x + vw + 60 || s.y < cam.y - 20 || s.y > cam.y + vh + 140) return;
      this._entry.y = s.y;
      list.push(this._entry);
    },
    drawEntry: function (c, d, cam) {
      var s = this.where();
      if (s) this.drawStation(c, s.x - cam.x, s.y - cam.y);
    },
    drawStation: function (c, x, y) {
      var T = this.today(), dark = GG.Time && GG.Time.isDark && GG.Time.isDark(), M = 30;   // 30 px a metre out here
      /* the tape, lying on the ground and running north (up the screen) */
      c.fillStyle = 'rgba(60,50,30,0.16)';
      c.fillRect(x - 3, y - TAPE * M - 2, 10, TAPE * M + 5);
      c.fillStyle = '#f4d64a';
      c.fillRect(x - 4, y - TAPE * M - 4, 8, TAPE * M + 4);
      /* the stick's noon shadow lying along the tape, in daylight */
      if (T && !dark) {
        c.fillStyle = 'rgba(40,46,52,0.5)';
        c.fillRect(x - 4, y - T.exact * M, 8, T.exact * M);
      }
      c.fillStyle = '#5a4a24';
      for (var i = 0; i <= TAPE * 10; i++) {
        var ty = y - i * M / 10;
        c.fillRect(x - 4, ty - 0.4, i % 10 === 0 ? 8 : (i % 5 === 0 ? 5 : 3), 0.8);
      }
      /* a ring of white stones round the foot, and the stick */
      c.fillStyle = 'rgba(40,40,40,0.16)';
      c.beginPath(); c.ellipse(x + 1, y + 2, 11, 4.5, 0, 0, TAU); c.fill();
      c.fillStyle = '#eceae2';
      for (var k = 0; k < 7; k++) {
        var a = k / 7 * TAU;
        c.beginPath(); c.ellipse(x + Math.cos(a) * 8, y + Math.sin(a) * 3.2, 2.6, 1.8, 0, 0, TAU); c.fill();
      }
      c.fillStyle = '#6e4424';
      c.fillRect(x - 2.4, y - M - 2, 4.8, M + 2);
      c.fillStyle = '#a8703e';
      c.fillRect(x - 2.4, y - M - 2, 1.8, M + 2);
      c.fillStyle = '#d23a32';
      c.beginPath(); c.arc(x, y - M - 2.5, 3.2, 0, TAU); c.fill();
    },

    /* ---------- the card ---------- */
    open: function () {
      this.bind();
      var T = this.today(), D = this.data();
      if (!T) return;
      var done = D.lastKey === T.key;
      this.v = { T: T, stage: done ? 'done' : 'mark', pin: 1, tries: 0, dtries: 0 };
      this.open_ = true;
      this.render();
      this.say(done ? 'You measured the noon shadow today. Here is your shadow notebook.' :
        'This is the stick at solar noon today, when the Sun is at its highest. Slide the red pin to the very end of the shadow, then read the tape.');
      GG.UI.open('screen-shadow');
      var body = document.querySelector('#screen-shadow .body');
      if (body) body.scrollTop = 0;
    },
    close: function () { this.open_ = false; this.v = null; },
    say: function (s) { var e = GG.$('sh-say'); if (e) e.textContent = s; },
    setPin: function (m) {
      var v = this.v;
      if (!v || v.stage !== 'mark') return;
      v.pin = Math.max(0, Math.min(TAPE, Math.round(m * 10) / 10));
      this.render();
    },
    nudge: function (by) { if (this.v) { GG.Sfx.click(); this.setPin(this.v.pin + by); } },
    write: function () {
      var v = this.v;
      if (!v || v.stage !== 'mark') return;
      if (Math.abs(v.pin - v.T.L) < 0.05) {
        GG.Sfx.click();
        v.stage = 'dir';
        this.say('Yes! The shadow is ' + metres(v.T.L) + ' long. Now, which way does it point?');
        this.render();
        return;
      }
      v.tries++;
      GG.Sfx.click();
      if (v.tries === 1) this.say('Not quite. Find the very end of the dark shadow on the ground, and read the tape just below it.');
      else if (v.tries === 2) this.say('Look again: the shadow ends ' + (v.pin < v.T.L ? 'further along' : 'nearer the stick') + ' than your pin.');
      else {
        v.pin = v.T.L;
        v.stage = 'dir';
        this.say('The shadow ends at ' + metres(v.T.L) + '. Now, which way does it point?');
      }
      this.render();
    },
    dir: function (d) {
      var v = this.v;
      if (!v || v.stage !== 'dir') return;
      GG.Sfx.click();
      if (d !== 'north') {
        v.dtries++;
        if (v.dtries < 2) { this.say('Not ' + d + '. At noon the Sun is in the south. Shadows point away from the Sun, so which way is that?'); return; }
      }
      this.finish(d === 'north');
    },
    finish: function (rightDir) {
      var v = this.v, T = v.T, D = this.data(), first = !(D.days > 0), pay = 0;
      v.stage = 'done';
      var row = { k: T.key, L: T.L, cm: T.cm, alt: Math.round(T.alt * 10) / 10 };
      var at = -1;
      for (var i = 0; i < D.log.length; i++) if (D.log[i].k === T.key) at = i;
      if (at >= 0) D.log[at] = row; else D.log.push(row);
      if (D.log.length > 40) D.log.splice(0, D.log.length - 40);
      if (D.lastKey !== T.key) D.days++;
      D.lastKey = T.key;
      if (first) pay = FIRST_PAY;
      else if (D.paidKey !== T.key) pay = PAY;
      D.paidKey = T.key;
      if (pay) GG.Save.data.sparkles += pay;
      GG.Save.save();
      if (pay && GG.Sfx.coin) GG.Sfx.coin();
      if (GG.UI.refreshHud) GG.UI.refreshHud();
      this.say((rightDir ? 'Yes, north! ' : 'It points north, away from the noon Sun in the south. ') +
        'It is in your shadow notebook.' + (pay ? ' \u2726 +' + pay : ''));
      this.render();
    },

    /* ---------- drawing the card ---------- */
    render: function () {
      var v = this.v;
      if (!this.open_ || !v) return;
      var cv = GG.$('sh-stage');
      if (cv) this.drawStage(cv.getContext('2d'), v);
      var ctrl = GG.$('sh-ctrl'), dirs = GG.$('sh-dirs'), sum = GG.$('sh-sum');
      if (ctrl) ctrl.classList.toggle('hidden', v.stage !== 'mark');
      if (dirs) dirs.classList.toggle('hidden', v.stage !== 'dir');
      var pv = GG.$('sh-pin');
      if (pv) pv.textContent = metres(v.pin);
      if (sum) {
        sum.classList.toggle('hidden', v.stage !== 'done');
        if (v.stage === 'done') this.fillSum(sum, v.T);
      }
      var bk = GG.$('sh-book');
      if (bk) { bk.classList.toggle('hidden', v.stage !== 'done'); if (v.stage === 'done') this.drawBook(bk.getContext('2d')); }
      var fl = GG.$('sh-facts');
      if (fl && !fl.children.length) GG.SHADOW_FACTS.forEach(function (f) { fl.appendChild(GG.el('li', '', f)); });
    },
    fillSum: function (box, T) {
      var S = GG.Sun, D = this.peek() || this.data(), sun = S && S.today ? S.today() : null;
      box.innerHTML = '';
      box.appendChild(GG.el('div', 'sh-big', 'Today, ' + dayName(T.key) + ': the noon shadow of the 1 metre stick is ' + metres(T.L) + ' long.'));
      box.appendChild(GG.el('div', '', 'Solar noon was at ' + S.clock(T.t, T.off) + ', when the Sun was ' + Math.round(T.alt) + ' degrees up in the sky. Worked out to the centimetre, the shadow is ' + cmText(T.cm) + '.'));
      /* how it has changed */
      var prev = null;
      for (var i = D.log.length - 1; i >= 0; i--) if (D.log[i].k !== T.key) { prev = D.log[i]; break; }
      if (prev) {
        var dcm = T.cm - prev.cm;
        box.appendChild(GG.el('div', '', 'On ' + dayName(prev.k) + ' it was ' + cmText(prev.cm) + '. ' +
          (dcm === 0 ? 'That is the same, to the centimetre.' : 'So it is ' + Math.abs(dcm) + ' cm ' + (dcm > 0 ? 'longer' : 'shorter') + ' now.')));
      }
      if (sun && sun.event && sun.event.k === 270) box.appendChild(GG.el('div', 'sh-big', 'Today is the winter solstice: the noon Sun is at its lowest of the year, so this is the longest noon shadow of all!'));
      else if (sun && sun.next && sun.next.k === 270) box.appendChild(GG.el('div', '', 'Noon shadows will keep getting longer until the winter solstice, in ' + sun.next.days + (sun.next.days === 1 ? ' day.' : ' days.')));
      else if (sun && sun.next && sun.next.k === 90) box.appendChild(GG.el('div', '', 'Noon shadows are getting shorter. They will be shortest at the summer solstice, in ' + sun.next.days + ' days.'));
    },
    xOf: function (m) { return SX + m * PXM; },
    drawStage: function (c, v) {
      var T = v.T, alt = T.alt * D2R, top = GY - PXM, tipX = this.xOf(T.exact);
      c.setTransform(1, 0, 0, 1, 0, 0);
      /* sky and ground */
      var g = c.createLinearGradient(0, 0, 0, GY);
      g.addColorStop(0, '#8fc8f0'); g.addColorStop(1, '#dff0fb');
      c.fillStyle = g; c.fillRect(0, 0, CW, GY);
      c.fillStyle = '#9ccf6e'; c.fillRect(0, GY, CW, CH - GY);
      c.fillStyle = '#86bd5a'; c.fillRect(0, GY, CW, 4);
      /* the Sun, along the line from the shadow's tip past the top of the stick */
      var dx = -Math.cos(alt), dy = -Math.sin(alt);
      var reach = Math.min((SX - 36) / Math.cos(alt), (top - 30) / Math.max(0.01, Math.sin(alt)));
      var sx = SX + dx * reach, sy = top + dy * reach;
      c.strokeStyle = 'rgba(255,200,60,0.55)'; c.lineWidth = 2; c.setLineDash([6, 6]);
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(tipX, GY); c.stroke();
      c.setLineDash([]);
      c.fillStyle = 'rgba(255,214,80,0.35)';
      c.beginPath(); c.arc(sx, sy, 30, 0, TAU); c.fill();
      c.fillStyle = '#ffd23c';
      c.beginPath(); c.arc(sx, sy, 20, 0, TAU); c.fill();
      /* the shadow on the ground */
      c.fillStyle = 'rgba(40,52,60,0.55)';
      c.beginPath(); c.moveTo(SX, GY - 1); c.lineTo(tipX, GY + 1); c.lineTo(tipX, GY + 5); c.lineTo(SX, GY + 8); c.closePath(); c.fill();
      /* the tape: every 10 cm, bigger every 50 cm, numbered every metre */
      var tY = GY + 14;
      c.fillStyle = '#f4d64a'; c.fillRect(SX - 6, tY, TAPE * PXM + 12, 26);
      c.strokeStyle = '#c9a830'; c.lineWidth = 1; c.strokeRect(SX - 6, tY, TAPE * PXM + 12, 26);
      c.fillStyle = '#3a2e14'; c.font = '800 13px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      for (var i = 0; i <= TAPE * 10; i++) {
        var x = this.xOf(i / 10);
        c.fillRect(x - 0.6, tY, 1.2, i % 10 === 0 ? 14 : (i % 5 === 0 ? 10 : 6));
        if (i % 10 === 0) c.fillText(i / 10 + ' m', x, tY + 25);
        else if (i % 5 === 0) c.fillText((i / 10).toFixed(1), x, tY + 25);
      }
      /* the stick, 1 metre tall */
      c.fillStyle = '#8a5a32'; c.fillRect(SX - 4, top, 8, PXM);
      c.fillStyle = '#b07a46'; c.fillRect(SX - 4, top, 3, PXM);
      c.fillStyle = '#d23a32'; c.beginPath(); c.arc(SX, top, 6, 0, TAU); c.fill();
      c.fillStyle = '#3a2e14'; c.textAlign = 'left'; c.font = '800 13px system-ui, sans-serif';
      c.fillText('1 m', SX + 10, top + PXM / 2);
      /* south and north */
      c.font = '900 14px system-ui, sans-serif'; c.fillStyle = 'rgba(40,40,40,0.7)';
      c.textAlign = 'left'; c.fillText('\u2190 south', 8, GY - 8);
      c.textAlign = 'right'; c.fillText(v.stage === 'mark' || v.stage === 'dir' ? '? \u2192' : 'north \u2192', CW - 8, GY - 8);
      /* her pin */
      var px = this.xOf(v.stage === 'mark' ? v.pin : T.L);
      c.strokeStyle = '#7a1a14'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(px, tY + 6); c.lineTo(px, GY - 34); c.stroke();
      c.fillStyle = '#e8483f';
      c.beginPath(); c.moveTo(px, GY - 34); c.lineTo(px + 22, GY - 28); c.lineTo(px, GY - 22); c.closePath(); c.fill();
      if (v.stage !== 'mark') {
        c.fillStyle = '#1f6b45'; c.font = '900 16px system-ui, sans-serif'; c.textAlign = 'center';
        c.fillText(metres(T.L), px, GY - 42);
        /* the Sun's height, where its light meets the ground */
        c.strokeStyle = 'rgba(200,120,20,0.9)'; c.lineWidth = 2;
        c.beginPath(); c.arc(tipX, GY, 64, Math.PI + 0.02, Math.PI + alt, false); c.stroke();
        c.fillStyle = '#a0560e'; c.font = '800 13px system-ui, sans-serif'; c.textAlign = 'right';
        c.fillText(Math.round(T.alt) + "\u00b0", tipX - 68, GY - 8);
      }
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    },
    /* the notebook: one bar for each day she measured */
    drawBook: function (c) {
      var D = this.peek() || this.data(), L = D.log.slice(-12), W = 600, H = 200;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H);
      c.fillStyle = '#3a2e14'; c.font = '800 15px system-ui, sans-serif'; c.textAlign = 'left';
      c.fillText('My noon shadows', 14, 22);
      var base = H - 30, top = 40, mx = 3, bw = Math.min(40, (W - 60) / Math.max(1, L.length) - 8);
      c.strokeStyle = 'rgba(60,50,30,0.25)'; c.lineWidth = 1;
      for (var m = 0; m <= mx; m++) {
        var gy = base - (base - top) * m / mx;
        c.beginPath(); c.moveTo(40, gy); c.lineTo(W - 10, gy); c.stroke();
        c.fillStyle = 'rgba(60,50,30,0.7)'; c.font = '700 12px system-ui, sans-serif'; c.textAlign = 'right';
        c.fillText(m + ' m', 34, gy + 4);
      }
      L.forEach(function (r, i) {
        var x = 52 + i * (bw + 8), h = (base - top) * Math.min(mx, r.cm / 100) / mx;
        c.fillStyle = '#6b7d8c'; c.fillRect(x, base - h, bw, h);
        c.fillStyle = '#3a2e14'; c.font = '700 11px system-ui, sans-serif'; c.textAlign = 'center';
        var p = String(r.k).split('-');
        c.fillText((+p[2]) + '/' + (+p[1]), x + bw / 2, base + 14);
        c.fillText(metres(r.cm / 100), x + bw / 2, base - h - 4);
      });
    },
    bind: function () {
      if (this._bound) return;
      this._bound = true;
      var self = this, $ = GG.$;
      if ($('sh-left')) $('sh-left').addEventListener('click', function () { self.nudge(-0.1); });
      if ($('sh-right')) $('sh-right').addEventListener('click', function () { self.nudge(0.1); });
      if ($('sh-write')) $('sh-write').addEventListener('click', function () { self.write(); });
      ['north', 'east', 'south', 'west'].forEach(function (d) {
        var b = $('sh-' + d);
        if (b) b.addEventListener('click', function () { self.dir(d); });
      });
      var cv = $('sh-stage');
      if (cv) cv.addEventListener('pointerdown', function (e) {
        var r = cv.getBoundingClientRect();
        if (!r.width) return;
        var x = (e.clientX - r.left) * CW / r.width;
        self.setPin((x - SX) / PXM);
      });
      document.querySelectorAll('[data-close="screen-shadow"]').forEach(function (e) {
        e.addEventListener('click', function () { self.close(); });
      });
    },
    init: function () { this.bind(); }
  };
})(window.GG = window.GG || {});
