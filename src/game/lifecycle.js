/* Guin's Garden - v1.28: from egg to butterfly, in her own garden beds.

   A monarch that comes to her flowering milkweed, or a cabbage white that
   comes to her nasturtiums, may lay an egg there. The egg hatches, the
   caterpillar eats and grows, it makes a chrysalis, and when it is nearly
   ready it waits for her: the butterfly only comes out while she is there to
   watch. It pumps up its crumpled wings, dries them, and flies off, and she
   can catch it or wave goodbye.

   It all lives in a bed's `life` in the save ({k, s, m, at}), plus the
   `laid` and `raised` counts beside the beds. An older save simply has none
   of these yet. The stages and their facts are in src/data/lifecycle.js. */
(function (GG) {
  'use strict';
  var $ = GG.$;
  var TAU = Math.PI * 2;
  var FLY = 24;          // seconds from the chrysalis opening to flying off
  function ell(c, x, y, rx, ry, rot) {
    c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, TAU); c.fill();
  }
  function ease(u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }

  /* where on each plant it lives, from the middle of the bed's front edge */
  var SEAT = {
    showy_milkweed: { x: -8, y: -22 },
    nasturtium: { x: -4, y: -13 }
  };
  var CHRYS_COL = { green: '#9cc265', brown: '#a98a5e', grey: '#a9aa9b' };

  /* ---------- the little pictures ---------- */
  var Art = {
    /* a milkweed leaf seen from the side, or a round nasturtium leaf */
    leaf: function (c, K) {
      if (K.id === 'monarch') {
        c.fillStyle = '#7f9a74'; ell(c, 0.5, 0.4, 6.4, 2, -0.08);
        c.fillStyle = '#a3b897'; ell(c, 0, -0.3, 6, 1.6, -0.08);
        c.strokeStyle = '#c9d6bd'; c.lineWidth = 0.4;
        c.beginPath(); c.moveTo(-5.4, 0.2); c.lineTo(5.6, -0.6); c.stroke();
      } else {
        c.fillStyle = '#4f8a35'; ell(c, 0.3, 0.5, 5, 2.2);
        c.fillStyle = '#76b04f'; ell(c, 0, 0, 4.7, 1.9);
        c.strokeStyle = '#a9d48a'; c.lineWidth = 0.35;
        for (var k = 0; k < 6; k++) {
          var a = k / 6 * TAU;
          c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 4.2, Math.sin(a) * 1.7); c.stroke();
        }
      }
    },
    egg: function (c, K) {
      if (K.id === 'monarch') {
        /* cream, under the leaf */
        c.fillStyle = '#b9a874'; ell(c, 0.1, 0.15, 0.95, 1.2);
        c.fillStyle = '#f4ecce'; ell(c, 0, 0, 0.85, 1.1);
        c.fillStyle = '#fffbe9'; ell(c, -0.3, -0.35, 0.3, 0.4);
      } else {
        /* pale yellow, standing up like a tiny bullet */
        c.fillStyle = '#c6a93a';
        c.beginPath(); c.moveTo(-0.75, 0.2); c.quadraticCurveTo(-0.8, -2.4, 0, -2.9);
        c.quadraticCurveTo(0.8, -2.4, 0.75, 0.2); c.closePath(); c.fill();
        c.fillStyle = '#f3df6f';
        c.beginPath(); c.moveTo(-0.6, 0); c.quadraticCurveTo(-0.65, -2.2, 0, -2.6);
        c.quadraticCurveTo(0.65, -2.2, 0.6, 0); c.closePath(); c.fill();
        c.fillStyle = '#fff6b8'; ell(c, -0.2, -1.6, 0.18, 0.55);
      }
    },
    /* lying along the top of a leaf, head to the left. g is 0 (just hatched)
       to 1 (fully grown) */
    caterpillar: function (c, K, g, t) {
      var mon = K.id === 'monarch';
      var L = (mon ? 13 : 9.5) * (0.22 + 0.78 * g), h = Math.max(0.55, L * (mon ? 0.15 : 0.13));
      var n = 9, k, xs = [], ys = [];
      for (k = 0; k < n; k++) {
        var u = k / (n - 1);
        xs.push(-L / 2 + u * L + Math.sin(t * 3) * 0.25 * (1 - u));
        ys.push(-h - Math.max(0, Math.sin(u * Math.PI * 2 - t * 3)) * h * 0.5);
      }
      c.fillStyle = mon ? 'rgba(30,28,26,0.55)' : '#3f6b25';
      for (k = n - 1; k >= 0; k--) ell(c, xs[k], ys[k] + 0.1, h + 0.3, h + 0.3);
      for (k = n - 1; k >= 0; k--) {
        c.fillStyle = mon ? '#f6f3e6' : (k % 2 ? '#8cc152' : '#97ca5a');
        ell(c, xs[k], ys[k], h, h);
      }
      if (mon) {
        /* black and yellow bands on white */
        for (k = 1; k < n; k++) {
          var bx = (xs[k] + xs[k - 1]) / 2, by = (ys[k] + ys[k - 1]) / 2;
          c.fillStyle = '#1e1c1a'; c.fillRect(bx - h * 0.22, by - h * 0.95, h * 0.44, h * 1.9);
          c.fillStyle = '#f2c230'; c.fillRect(bx + h * 0.22, by - h * 0.8, h * 0.26, h * 1.6);
        }
        /* the feelers: long ones at the front, short ones at the back */
        c.strokeStyle = '#141210'; c.lineWidth = Math.max(0.25, h * 0.22); c.lineCap = 'round';
        c.beginPath(); c.moveTo(xs[1], ys[1] - h * 0.6);
        c.quadraticCurveTo(xs[1] - h * 1.2, ys[1] - h * 2.6, xs[1] - h * 2.4, ys[1] - h * 2.4); c.stroke();
        c.beginPath(); c.moveTo(xs[n - 2], ys[n - 2] - h * 0.6);
        c.quadraticCurveTo(xs[n - 2] + h * 0.6, ys[n - 2] - h * 1.8, xs[n - 2] + h * 1.4, ys[n - 2] - h * 1.7); c.stroke();
        c.fillStyle = '#1e1c1a'; ell(c, xs[0] - h * 0.3, ys[0] + h * 0.05, h * 0.85, h * 0.9);
        c.fillStyle = '#f6f3e6'; ell(c, xs[0] - h * 0.55, ys[0] - h * 0.2, h * 0.3, h * 0.45);
      } else {
        /* the thin yellow stripe down its back */
        c.strokeStyle = '#e7df6a'; c.lineWidth = Math.max(0.2, h * 0.28);
        c.beginPath(); c.moveTo(xs[1], ys[1] - h * 0.75);
        for (k = 2; k < n; k++) c.lineTo(xs[k], ys[k] - h * 0.75);
        c.stroke();
        c.fillStyle = '#6aa13c'; ell(c, xs[0] - h * 0.3, ys[0] + h * 0.05, h * 0.9, h * 0.9);
      }
    },
    /* hanging in a J under the leaf (a monarch), or tied upright to the stem
       with a loop of silk (a cabbage white) */
    hang: function (c, K, t) {
      var k, r = 1.05, P = [];
      if (K.id === 'monarch') {
        for (k = 0; k <= 10; k++) {
          var u = k / 10;
          if (u < 0.65) P.push([0, 0.8 + u / 0.65 * 8]);
          else { var a = (u - 0.65) / 0.35 * Math.PI; P.push([-1.7 + Math.cos(a) * 1.7, 8.8 + Math.sin(a) * 1.7 - (u - 0.65) * 4]); }
        }
        c.fillStyle = '#e8e2d0'; ell(c, 0, 0.3, 1.2, 0.5);    // the silk pad
        for (k = 0; k < P.length; k++) {
          c.fillStyle = ['#f6f3e6', '#1e1c1a', '#f2c230'][k % 3];
          ell(c, P[k][0], P[k][1], r, r);
        }
        var H = P[P.length - 1];
        c.fillStyle = '#1e1c1a'; ell(c, H[0], H[1] - 0.3, r * 0.9, r * 0.9);
        c.strokeStyle = '#141210'; c.lineWidth = 0.3;
        c.beginPath(); c.moveTo(H[0] - 0.2, H[1] - 0.6); c.lineTo(H[0] - 1.6, H[1] - 2.2 + Math.sin(t * 2) * 0.2); c.stroke();
      } else {
        for (k = 0; k <= 8; k++) P.push([Math.sin(k * 0.5 + t) * 0.12, -k * 1.05]);
        c.fillStyle = '#3f6b25';
        for (k = 0; k < P.length; k++) ell(c, P[k][0], P[k][1], 1.3, 1.3);
        for (k = 0; k < P.length; k++) { c.fillStyle = k % 2 ? '#8cc152' : '#97ca5a'; ell(c, P[k][0], P[k][1], 1, 1); }
        c.fillStyle = '#6aa13c'; ell(c, P[8][0], P[8][1] - 0.4, 0.9, 0.9);
        c.strokeStyle = '#e7df6a'; c.lineWidth = 0.25;
        c.beginPath(); c.moveTo(0.55, -0.5); c.lineTo(0.55, -7.5); c.stroke();
        this.girdle(c, -5.4);
      }
    },
    girdle: function (c, y) {
      c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 0.3;
      c.beginPath(); c.moveTo(-1.6, y - 0.9); c.quadraticCurveTo(0, y + 0.6, 1.6, y - 0.9); c.stroke();
    },
    /* the chrysalis. `ready` shows the wings through it (a monarch's turn
       dark, with orange and white showing). `open` is the empty case. */
    chrysalis: function (c, K, col, ready, open) {
      if (K.id === 'monarch') {
        c.strokeStyle = '#151311'; c.lineWidth = 0.55;
        c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 1.3); c.stroke();
        if (open) {
          c.save(); c.globalAlpha = 0.8;
          c.fillStyle = '#dfe9dc';
          c.beginPath(); c.moveTo(-1.9, 2.2); c.quadraticCurveTo(0, 0.9, 1.9, 2.2);
          c.lineTo(2.1, 5.4); c.lineTo(1.1, 4.6); c.lineTo(0.2, 6); c.lineTo(-0.9, 4.7); c.lineTo(-2, 5.5);
          c.closePath(); c.fill();
          c.restore();
          c.fillStyle = '#e8c04a'; for (var g = -2; g <= 2; g++) ell(c, g * 0.75, 2.7, 0.22, 0.22);
          return;
        }
        c.fillStyle = ready ? '#24201f' : '#4fae7b';
        c.beginPath(); c.moveTo(-1.6, 1.6); c.quadraticCurveTo(0, 1, 1.6, 1.6);
        c.bezierCurveTo(2.9, 3.2, 2.9, 7.6, 0, 8.8); c.bezierCurveTo(-2.9, 7.6, -2.9, 3.2, -1.6, 1.6);
        c.closePath(); c.fill();
        if (ready) {
          c.fillStyle = '#e8842a';
          c.beginPath(); c.moveTo(-0.6, 3.2); c.bezierCurveTo(1.8, 3.1, 2.4, 5.6, 1.2, 7.4);
          c.bezierCurveTo(0.4, 6.4, -0.4, 4.8, -0.6, 3.2); c.fill();
          c.strokeStyle = '#24201f'; c.lineWidth = 0.25;
          c.beginPath(); c.moveTo(-0.3, 3.6); c.lineTo(1.6, 5.2); c.moveTo(-0.1, 4.6); c.lineTo(1.3, 6.6); c.stroke();
          c.fillStyle = '#f4f1e8'; ell(c, 1.95, 5.2, 0.2, 0.2); ell(c, 1.75, 6.3, 0.2, 0.2); ell(c, 1.3, 7.2, 0.18, 0.18);
        } else {
          c.fillStyle = '#8fd8ac'; ell(c, -1, 4.6, 0.7, 2.2, 0.15);
        }
        /* the gold dots: a crown near the top, and a few lower down */
        c.fillStyle = '#151311';
        c.fillRect(-1.9, 3.15, 3.8, 0.28);
        c.fillStyle = '#f3c845';
        for (var d = -2; d <= 2; d++) ell(c, d * 0.75, 2.85, 0.27, 0.27);
        ell(c, -1.1, 6.4, 0.22, 0.22); ell(c, 1.1, 6.4, 0.22, 0.22); ell(c, 0, 1.75, 0.2, 0.2);
      } else {
        var base = CHRYS_COL[col] || CHRYS_COL.green;
        c.save();
        if (open) { c.globalAlpha = 0.65; base = '#d9d6c4'; }
        c.fillStyle = GG.shade ? GG.shade(base, -0.22) : base;
        c.beginPath();
        c.moveTo(0, -9.4); c.lineTo(1.1, -6.6); c.lineTo(0.9, -5.4); c.lineTo(2.2, -3.4);
        c.lineTo(1.4, -0.4); c.lineTo(0, 0.4); c.lineTo(-1.4, -0.4); c.lineTo(-2.2, -3.4);
        c.lineTo(-0.9, -5.4); c.lineTo(-1.1, -6.6); c.closePath(); c.fill();
        c.fillStyle = base;
        c.beginPath();
        c.moveTo(0, -9); c.lineTo(0.8, -6.6); c.lineTo(0.6, -5.4); c.lineTo(1.8, -3.4);
        c.lineTo(1.1, -0.6); c.lineTo(0, -0.1); c.lineTo(-1.1, -0.6); c.lineTo(-1.8, -3.4);
        c.lineTo(-0.6, -5.4); c.lineTo(-0.8, -6.6); c.closePath(); c.fill();
        if (!open) {
          c.strokeStyle = 'rgba(255,255,230,0.55)'; c.lineWidth = 0.25;
          c.beginPath(); c.moveTo(0, -8.6); c.lineTo(0, -0.6); c.stroke();
        }
        c.restore();
        if (!open) this.girdle(c, -4.6);
      }
    },
    /* a butterfly just out, hanging head up with its wings folded together
       below it, seen from the side. w is how far its wings have pumped up,
       0 to 1; fan opens them a little while they dry. */
    newWings: function (c, K, w, fan, t) {
      var mon = K.id === 'monarch';
      var Wl = 8.5 * (0.3 + 0.7 * w), crumple = 1 - w;
      var sx = (0.75 + 0.25 * w) * (1 - fan * 0.45);
      /* body */
      c.fillStyle = mon ? '#1d1b1a' : '#4a463e';
      ell(c, 0, 3.8, 0.75, 3);
      ell(c, 0, 0.6, 0.85, 0.85);
      c.strokeStyle = mon ? '#1d1b1a' : '#4a463e'; c.lineWidth = 0.25;
      c.beginPath(); c.moveTo(-0.3, 0); c.quadraticCurveTo(-1, -1.8, -1.4, -3); c.stroke();
      c.beginPath(); c.moveTo(0.3, 0); c.quadraticCurveTo(0.9, -1.8, 1.2, -3.1); c.stroke();
      c.save();
      c.translate(0.4, 1.7);
      c.scale(sx, 1);
      var jig = crumple > 0.05 ? Math.sin(t * 9) * 0.35 * crumple : 0;
      /* hindwing, behind */
      c.fillStyle = mon ? '#f1b46a' : '#efeec4';
      c.beginPath(); c.moveTo(0, 0.8);
      c.bezierCurveTo(Wl * 0.55, Wl * 0.25 + jig, Wl * 0.55, Wl * 0.75, Wl * 0.18, Wl * 0.78);
      c.quadraticCurveTo(0, Wl * 0.6, 0, 0.8); c.closePath(); c.fill();
      /* forewing */
      c.fillStyle = mon ? '#ef8d2b' : '#f8f7ec';
      c.beginPath(); c.moveTo(0, 0);
      c.bezierCurveTo(Wl * 0.42, -0.2, Wl * 0.62 + jig, Wl * 0.55, Wl * 0.5, Wl * 0.98);
      c.quadraticCurveTo(Wl * 0.2, Wl * 0.7 - jig, 0, Wl * 0.36);
      c.closePath(); c.fill();
      if (mon) {
        c.strokeStyle = '#1d1b1a'; c.lineWidth = 0.45;
        c.stroke();
        c.lineWidth = 0.25;
        c.beginPath();
        c.moveTo(0.2, 0.4); c.lineTo(Wl * 0.44, Wl * 0.8);
        c.moveTo(0.2, 0.9); c.lineTo(Wl * 0.3, Wl * 0.74);
        c.stroke();
        c.fillStyle = '#1d1b1a';
        ell(c, Wl * 0.5, Wl * 0.9, Wl * 0.09, Wl * 0.1);
        c.fillStyle = '#f4f1e8';
        ell(c, Wl * 0.53, Wl * 0.84, 0.18, 0.18); ell(c, Wl * 0.46, Wl * 0.95, 0.16, 0.16);
      } else {
        c.fillStyle = '#9b988c'; ell(c, Wl * 0.46, Wl * 0.9, Wl * 0.08, Wl * 0.1);
        c.fillStyle = '#2f2d29'; ell(c, Wl * 0.36, Wl * 0.55, 0.35, 0.35);
      }
      if (crumple > 0.1) {
        c.strokeStyle = 'rgba(40,30,20,' + (0.4 * crumple) + ')'; c.lineWidth = 0.25;
        c.beginPath();
        c.moveTo(Wl * 0.1, Wl * 0.3); c.lineTo(Wl * 0.35, Wl * 0.45); c.lineTo(Wl * 0.2, Wl * 0.62);
        c.stroke();
      }
      c.restore();
    }
  };

  var Life = GG.Life = {
    Art: Art,
    SEAT: SEAT,
    anims: [],    // butterflies coming out right now (not saved: if the game is
                  // closed partway, it has flown by the time she comes back)
    flown: [],    // ones that just flew off, staying near the bed for a little

    stats: function () {
      var D = GG.Beds.data();
      if (!D.raised || typeof D.raised !== 'object') D.raised = {};
      if (!D.laid || typeof D.laid !== 'object') D.laid = {};
      return D;
    },
    kind: function (b) {
      var L = b && b.life, K = L && GG.LIFE_KINDS[L.k];
      if (!K || b.p !== K.plant) return null;
      if (L.s !== 'out' && !K.byId[L.s]) return null;
      return K;
    },
    stage: function (b) { var K = this.kind(b); return K ? (K.byId[b.life.s] || null) : null; },
    has: function (i) { return !!this.kind(GG.Beds.bed(i)); },
    animOf: function (i) {
      for (var k = 0; k < this.anims.length; k++) if (this.anims[k].i === i) return this.anims[k];
      return null;
    },
    /* what she sees on the button, and the line above it */
    word: function (i) {
      var b = GG.Beds.bed(i), K = this.kind(b);
      if (!K) return null;
      var s = b.life.s;
      return s === 'egg' ? 'egg' : (s === 'cat' || s === 'hang') ? 'caterpillar' : s === 'out' ? 'butterfly' : 'chrysalis';
    },
    prompt: function (i) {
      var b = GG.Beds.bed(i), K = this.kind(b);
      if (!K) return null;
      var pd = GG.FRUIT_BY_ID[b.p], pn = pd ? pd.name.toLowerCase() : 'plant';
      var s = b.life.s, who = 'A ' + K.name + ' ';
      if (s === 'egg') return who + 'egg is on your ' + pn + '. Tap to look';
      if (s === 'cat') return who + 'caterpillar is eating your ' + pn + '. Tap to look';
      if (s === 'hang') return 'Your ' + K.name + ' caterpillar is getting ready. Tap to look';
      if (s === 'out') return 'Your ' + K.name + ' is coming out! Watch';
      if (s === 'ready') return 'Your ' + K.name + ' will come out soon. Stay and watch';
      return who + 'chrysalis is on your ' + pn + '. Tap to look';
    },
    digWarn: function (i) {
      var b = GG.Beds.bed(i), K = this.kind(b);
      if (!K) return '';
      return ' The ' + K.name + ' ' + this.word(i) + ' on it would be lost.';
    },

    /* ---------- an egg is laid ---------- */
    maybeLay: function (i, v, dt) {
      var B = GG.Beds, b = B.bed(i), K = GG.LIFE_BY_PLANT[b.p];
      if (!K || !v || !v.def || K.bug !== v.def.id || b.life || v.laid || !v.bedHome) return;
      if (v.flee > 0 || GG.dist(v.x, v.y, v.bedHome.x, v.bedHome.y) > 30) return;
      v.dwell = (v.dwell || 0) + dt;
      if (v.dwell < 8) return;
      v.laid = true;   // one chance each visit
      var D = this.stats();
      if (D.laid[K.id] && Math.random() > 0.6) return;   // the very first time, it always does
      b.life = { k: K.id, s: 'egg', m: 0, at: B.now(), news: true };
      D.laid[K.id] = (D.laid[K.id] || 0) + 1;
      GG.Save.save();
      if (B.openAt === i) B.render();
    },
    /* she dug the plant up */
    clear: function (i) {
      var b = GG.Beds.bed(i);
      if (b) delete b.life;
      for (var k = this.anims.length - 1; k >= 0; k--) if (this.anims[k].i === i) this.anims.splice(k, 1);
    },

    /* ---------- every frame ---------- */
    update: function (dt, P) {
      var B = GG.Beds, D = B.data(), now = B.now(), busy = GG.UI.anyOpen(), i, k;
      for (i = 0; i < B.SPOTS.length && i < D.list.length; i++) {
        var b = D.list[i];
        if (!b || !b.life) continue;
        var K = this.kind(b), L = b.life;
        if (!K) { delete b.life; continue; }
        if (L.s === 'out') {
          if (!this.animOf(i)) { delete b.life; GG.Save.save(); }
          continue;
        }
        if (L.at == null || !(L.at <= now) || now - L.at > 1440 * 60) L.at = now;
        var dm = now - L.at;
        L.at = now;
        var st = K.byId[L.s];
        if (st.mins > 0) {
          L.m = (L.m || 0) + dm;
          while (st.mins > 0 && L.m >= st.mins && K.stages[st.n + 1]) {
            L.m -= st.mins;
            st = K.stages[st.n + 1];
            L.s = st.id; L.news = true;
            if (st.id === 'chrys' && K.id === 'cabbage_white') {
              var cols = Object.keys(CHRYS_COL);
              L.col = cols[Math.floor(Math.random() * cols.length)];
            }
            if (B.openAt === i) B.render();
          }
          if (!(st.mins > 0)) L.m = 0;
        }
        var S = B.SPOTS[i], far = GG.dist(P.x, P.y, S.x, S.y);
        if (L.news && far < 520 && !busy && !GG.UI.toastBusy()) {
          L.news = false;
          GG.Sfx.sprout();
          GG.UI.toast(st.news, 6000);
          B.sparkle(i, 8);
          GG.Save.save();
        }
        /* it only comes out while she is there to watch */
        if (L.s === 'ready' && !L.news && far < 300 && !busy && !GG.UI.toastBusy()) this.emerge(i, K);
      }
      for (k = this.anims.length - 1; k >= 0; k--) {
        var A = this.anims[k], bb = B.bed(A.i), KA = GG.LIFE_KINDS[A.k];
        if (!bb || !bb.life || bb.life.s !== 'out') { this.anims.splice(k, 1); continue; }
        if (busy) continue;   // she has a card open; it waits for her
        A.t += dt;
        while (A.said < KA.out.length && A.t >= KA.out[A.said][0]) {
          GG.UI.toast(KA.out[A.said][1], 6500);
          if (A.said === 0) GG.Sfx.unlocked();
          A.said++;
        }
        if (A.t >= FLY) { this.anims.splice(k, 1); this.flyOff(A); }
      }
      for (k = this.flown.length - 1; k >= 0; k--) {
        var v = this.flown[k];
        v.homeFor -= dt;
        if (v.homeFor <= 0 || GG.Critters.list.indexOf(v) < 0) { v.bedHome = null; this.flown.splice(k, 1); }
      }
    },
    emerge: function (i, K) {
      var b = GG.Beds.bed(i), D = this.stats();
      b.life.s = 'out'; b.life.news = false;
      D.raised[K.id] = (D.raised[K.id] || 0) + 1;
      GG.Save.save();
      this.anims.push({ i: i, k: K.id, t: 0, said: 0 });
      if (GG.Beds.openAt === i) GG.Beds.render();
    },
    flyOff: function (A) {
      var B = GG.Beds, b = B.bed(A.i), S = B.SPOTS[A.i], K = GG.LIFE_KINDS[A.k];
      var seat = SEAT[K.plant];
      if (b && b.life) delete b.life;
      GG.Save.save();
      B.sparkle(A.i, 12);
      if (B.openAt === A.i) B.render();
      var def = GG.BUG_BY_ID && GG.BUG_BY_ID[K.bug];
      if (!def || !GG.Critters) return;
      GG.Critters.add(def, S.x + seat.x, S.y + seat.y + 10);
      var v = GG.Critters.list[GG.Critters.list.length - 1];
      v.raised = true;
      v.bedHome = { x: S.x + GG.rand(-6, 6), y: S.y - 14 };
      v.homeFor = 25;     // it flutters round her flowers for a little, then goes its own way
      this.flown.push(v);
    },

    /* ---------- drawing, on the plant in the bed ---------- */
    draw: function (c, i, x, y, t, world) {
      var b = GG.Beds.bed(i), K = this.kind(b);
      if (!K) return;
      var L = b.life, seat = SEAT[K.plant] || { x: 0, y: -20 };
      var sx = x + seat.x, sy = y + seat.y, mon = K.id === 'monarch';
      c.save();
      c.translate(sx, sy);
      Art.leaf(c, K);
      var s = L.s;
      if (s === 'egg') {
        if (mon) { c.translate(-1.5, 2.6); Art.egg(c, K); }
        else { c.translate(-1.2, 0.2); Art.egg(c, K); }
        /* a soft glint, so she can find something so small */
        if (world) {
          var gl = 0.5 + 0.5 * Math.sin(t * 2.4 + i);
          c.fillStyle = 'rgba(255,250,215,' + (0.35 * gl) + ')';
          ell(c, 0, mon ? 0 : -1.4, 3.2, 3.2);
        }
      } else if (s === 'cat') {
        var st = K.byId.cat, g = Math.max(0, Math.min(1, (L.m || 0) / st.mins));
        c.translate(0.5, -0.6);
        Art.caterpillar(c, K, g, world ? t : 0.6);
      } else if (s === 'hang') {
        if (mon) { c.translate(1.5, 1.4); Art.hang(c, K, t); }
        else { c.translate(3.6, 0); this.stem(c); Art.hang(c, K, t); }
      } else {
        var A = this.animOf(i), at = A ? A.t : (s === 'out' ? FLY - 1 : 0);
        if (mon) c.translate(1.5, 1.4); else { c.translate(3.6, 0); this.stem(c); }
        Art.chrysalis(c, K, L.col, s === 'ready', s === 'out');
        if (s === 'out') {
          var p = Math.min(1, at / 2.5);
          var w = at < 2.5 ? 0 : ease((at - 2.5) / 6.5);
          var fan = at > 10 ? Math.max(0, Math.sin((at - 10) * 0.9)) * 0.8 : 0;
          if (mon) c.translate(0, 2.6 - (1 - p) * 2.4);
          else c.translate(1.9, -6 + (1 - p) * 3);
          c.save();
          if (p < 1) c.globalAlpha = 0.4 + 0.6 * p;
          Art.newWings(c, K, w, fan, world ? t : 0.3);
          c.restore();
        }
      }
      c.restore();
    },
    stem: function (c) {
      c.strokeStyle = '#5d8f3a'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(0.2, 2); c.lineTo(0, -12); c.stroke();
    },

    /* ---------- the bed's card ---------- */
    render: function (i) {
      var box = $('bed-life');
      if (!box) return;
      var B = GG.Beds, b = B.bed(i), K = this.kind(b), D = this.stats();
      var KP = GG.LIFE_BY_PLANT[b.p];
      var head = $('life-head'), strip = $('life-strip'), stage = $('life-stage'), line = $('life-line'),
        facts = $('life-facts'), raised = $('life-raised');
      /* how many she has raised */
      var parts = [];
      Object.keys(GG.LIFE_KINDS).forEach(function (k) {
        var n = D.raised[k] || 0;
        if (n) parts.push(n + ' ' + GG.LIFE_KINDS[k].name + (n === 1 ? '' : 's'));
      });
      raised.textContent = parts.length ? 'Raised in your garden: ' + parts.join(' and ') + '.' : '';
      raised.style.display = parts.length ? '' : 'none';
      strip.style.display = K ? '' : 'none';
      stage.style.display = K ? '' : 'none';
      facts.innerHTML = '';
      if (!K) {
        head.textContent = 'From egg to butterfly';
        var st0 = B.state(i);
        if (KP && (st0 === 'pick' || st0 === 'picked'))
          line.textContent = 'When a ' + KP.name + ' visits your ' + GG.FRUIT_BY_ID[KP.plant].name.toLowerCase() +
            ', it may lay an egg on it. Then you can watch it grow, from a tiny egg to a butterfly.';
        else if (KP) line.textContent = 'When your ' + GG.FRUIT_BY_ID[KP.plant].name.toLowerCase() + ' flowers, watch for a ' +
          KP.name + '. It may lay an egg on it.';
        else line.textContent = 'Grow showy milkweed or nasturtiums, and a butterfly may lay an egg on them.';
        return;
      }
      var L = b.life, st = K.byId[L.s], A = this.animOf(i);
      head.textContent = 'Your ' + K.name + ', from egg to butterfly';
      this.drawStrip(strip, K, L.s === 'out' ? 3 : (st ? st.step : 2), A ? A.t : 0, L.col);
      if (L.s === 'out') {
        stage.textContent = 'Butterfly';
        line.textContent = 'It is coming out right now! Close this card and watch.';
      } else {
        stage.textContent = st.title + (st.real ? '  ·  in real life ' + st.real : '');
        if (st.mins > 0) {
          var left = Math.max(1, Math.ceil((st.mins - (L.m || 0)) / GG.Time.RATE / 60));
          line.textContent = 'Here it takes about ' + left + ' more minute' + (left === 1 ? '' : 's') + '.';
        } else line.textContent = 'Stay close to this bed, and the butterfly will come out while you watch.';
      }
      var list = L.s === 'out' ? [] : st.facts;
      list.forEach(function (f) { facts.appendChild(GG.el('div', 'lifefact', f)); });
    },
    drawStrip: function (cv, K, cur, t, col) {
      var c = cv.getContext('2d');
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.clearRect(0, 0, cv.width, cv.height);
      c.setTransform(2, 0, 0, 2, 0, 0);
      var cw = cv.width / 2 / 4, mid = 25, mon = K.id === 'monarch';
      for (var k = 0; k < 4; k++) {
        var cx = cw * k + cw / 2;
        if (k < 3) {
          c.strokeStyle = k < cur ? '#7cc35e' : '#e3d3b2'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(cx + 22, mid); c.lineTo(cx + cw - 22, mid); c.stroke();
        }
        c.fillStyle = k === cur ? '#fff1c4' : (k < cur ? '#eaf6dc' : '#f5efe2');
        ell(c, cx, mid, 21, 21);
        if (k === cur) { c.strokeStyle = '#f5a623'; c.lineWidth = 2; c.beginPath(); c.arc(cx, mid, 21, 0, TAU); c.stroke(); }
        c.save();
        c.globalAlpha = k > cur ? 0.35 : 1;
        c.translate(cx, mid);
        if (k === 0) { c.scale(5, 5); c.translate(0, mon ? 0.4 : 1.4); Art.egg(c, K); }
        else if (k === 1) { var cs = mon ? 1.9 : 2.3; c.scale(cs, cs); c.translate(mon ? 1 : 0.4, 1.4); Art.caterpillar(c, K, 1, 0.6); }
        else if (k === 2) {
          if (mon) { c.scale(2.6, 2.6); c.translate(0, -5); Art.chrysalis(c, K, 'green', false, false); }
          else { c.scale(2.2, 2.2); c.translate(0, 4.6); Art.chrysalis(c, K, col || 'green', false, false); }
        } else {
          var def = GG.BUG_BY_ID[K.bug];
          if (def && GG.BugArt) GG.BugArt.draw(c, def, 0, 0, 0.95, -Math.PI / 2, 0.1);
        }
        c.restore();
        c.fillStyle = k === cur ? '#b3570a' : '#8a7458';
        c.font = (k === cur ? '700 ' : '600 ') + '11px Nunito, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'alphabetic';
        c.fillText(GG.LIFE_STEPS[k], cx, 60);
        if (k < cur) {
          c.fillStyle = '#34a02f'; ell(c, cx + 15, mid - 15, 6, 6);
          c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.lineCap = 'round';
          c.beginPath(); c.moveTo(cx + 12.4, mid - 15); c.lineTo(cx + 14.4, mid - 12.8); c.lineTo(cx + 17.8, mid - 17.4); c.stroke();
        }
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
    }
  };
})(window.GG = window.GG || {});
