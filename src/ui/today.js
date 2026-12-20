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

  function far(d) { return d < 80 ? 'right here' : (d < 400 ? 'close by' : (d < 1000 ? 'a short walk' : 'a long walk')); }
  function nameOf(k) {
    if (k === 'Compass') return 'the leaf compass';
    var L = (GG.Compass && GG.Compass.PLACES) || [];
    for (var i = 0; i < L.length; i++) if (L[i][0] === k) return L[i][1];
    return null;
  }

  GG.Today = {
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
        out.push({ k: k, name: nm, todo: todo, later: later, d: d, way: C.WAYS[Math.round(C.bearing(P.x, P.y, s.x, s.y) / 45) % 8] });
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
      if (ul) {
        while (ul.firstChild) ul.removeChild(ul.firstChild);
        R.forEach(function (r) {
          var li = GG.el('li', r.todo ? 'todo' : r.later ? 'later' : 'done');
          li.appendChild(GG.el('span', 'mark', r.todo ? '\u2726' : r.later ? '\u2026' : '\u2713'));
          var t = GG.el('span', 'what');
          t.appendChild(GG.el('b', '', r.name.charAt(0).toUpperCase() + r.name.slice(1)));
          t.appendChild(GG.el('span', 'where', r.todo ? (r.d < 80 ? 'Right here' : r.way.charAt(0).toUpperCase() + r.way.slice(1) + ' of you, ' + far(r.d)) : (r.later || 'Done for today')));
          li.appendChild(t);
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
    init: function () {
      var self = this, b = GG.$('menu-today');
      if (b) b.addEventListener('click', function () { if (GG.Sfx && GG.Sfx.click) GG.Sfx.click(); GG.UI.close('screen-menu'); self.open(); });
    }
  };
})(window.GG = window.GG || {});
