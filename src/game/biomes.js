/* Guin's Garden - v1.197: Tundra, taiga or grassland?

   A biome diorama on a stand: a little wooden box with three scenes side by
   side, a strip of snowy tundra, a pointy evergreen and a tuft of tall
   grass. Each day three cards come up, one at a time, out of twelve: frozen
   ground, the Sun at midnight, caribou herds, short plants, pines, spruces
   and firs, snow sliding off, a white ermine, the biggest biome, the
   prairie, pampas and steppes, grass after a fire, and bison and antelope.
   She says which biome it is: the tundra, the taiga or a grassland. Then
   the picture shows it: the frozen ground under the tundra, snow sliding
   off the conifers, the grass growing back after a fire.
   Every fact was checked (December 2026):
   - KDE Santa Barbara (Kids Do Ecology, University of California, Santa
     Barbara), "Tundra": the coldest and driest of all the biomes, around
     the Arctic, with areas in Antarctica too; summer days near the North
     Pole are 24 hours long; under the ground is permafrost, frozen for
     most of the year; the growing season lasts up to 60 days; lichens,
     mosses and small shrubs grow there, short and grouped together;
     lemmings, caribou and arctic hares live there, and its animals are
     generally migratory; many animals hibernate in the worst of winter.
   - KDE Santa Barbara, "Taiga": also called coniferous or boreal forest,
     the largest land biome on Earth, in a broad band across North America,
     Europe and Asia; long cold winters and short mild wet summers; the
     most common tree is the conifer, such as pines, spruces and firs; thin
     needles with a waxy coating limit water loss; their pointy shape lets
     winter snow slide off; some animals hibernate and others migrate; the
     ermine is dark brown in summer and turns white in winter.
   - KDE Santa Barbara, "Grassland": temperate grasslands are called
     prairies in North America, steppes in Eurasia, pampas in Argentina
     and Uruguay and veldts in South Africa; hot summers and cold winters;
     fires are often set by lightning; grasses dominate and trees and large
     shrubs are rare; with underground stems and buds, grasses are not
     easily destroyed by fire; bison and antelope live on North American
     grasslands; they have some of the darkest, richest soils in the world.
   - National Geographic Education, "Biomes": the tundra is a cold,
     treeless region; the taiga is evergreen forest in cool, northern
     latitudes, also called boreal forest.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.biomes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 3765;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'tundra', name: 'Tundra', short: 'Tundra', secret: 'Cold and treeless' },
    { id: 'taiga', name: 'Taiga', short: 'Taiga', secret: 'Evergreen forest' },
    { id: 'grassland', name: 'Grassland', short: 'Grassland', secret: 'Grass, few trees' }
  ];
  var CARDS = [
    { id: 'permafrost', k: 'tundra', name: 'Frozen ground', look: 'permafrost', ask: 'Cold, treeless land where, just under the surface, the ground stays frozen for most of the year.',
      says: 'Tundra! The frozen ground under the tundra is called permafrost.' },
    { id: 'midnight', k: 'tundra', name: 'Sun at midnight', look: 'midnight', ask: 'Cold, treeless land so near the North Pole that summer days are 24 hours long.',
      says: 'Tundra! It is so close to the North Pole that summer days last 24 hours.' },
    { id: 'caribou', k: 'tundra', name: 'Caribou herds', look: 'caribou', ask: 'Caribou, lemmings and arctic hares on the coldest, driest land of all, where many animals migrate.',
      says: 'Tundra! Many tundra animals migrate, so who lives there keeps changing.' },
    { id: 'short', k: 'tundra', name: 'Short plants', look: 'short', ask: 'Lichens, mosses and little shrubs, all short and grouped close together, with no trees anywhere.',
      says: 'Tundra! Its plants grow short and close together, and the growing season lasts up to 60 days.' },
    { id: 'conifers', k: 'taiga', name: 'Pine, spruce, fir', look: 'conifers', ask: 'A huge forest of cone-bearing trees like pines, spruces and firs.',
      says: 'Taiga! Most of its trees are conifers, evergreens that bear cones.' },
    { id: 'snow', k: 'taiga', name: 'Snow slides off', look: 'snow', ask: 'Pointy evergreen trees whose shape lets heavy winter snow slide right off their branches.',
      says: 'Taiga! The pointy shape of the conifers lets the snow slide off.' },
    { id: 'ermine', k: 'taiga', name: 'A white ermine', look: 'ermine', ask: 'An ermine that is dark brown in summer but turns white in winter, in a cold northern forest.',
      says: 'Taiga! The ermine is brown in summer and white in winter.' },
    { id: 'biggest', k: 'taiga', name: 'The biggest biome', look: 'biggest', ask: 'The largest land biome on Earth, a band of evergreen forest across North America, Europe and Asia.',
      says: 'Taiga! The taiga, also called the boreal forest, is the biggest land biome of all.' },
    { id: 'prairie', k: 'grassland', name: 'The prairie', look: 'prairie', ask: 'Wide, open land covered in grasses and wildflowers, called a prairie in North America.',
      says: 'Grassland! Temperate grasslands are called prairies in North America.' },
    { id: 'steppe', k: 'grassland', name: 'Pampas and steppes', look: 'steppe', ask: 'Grassy plains called pampas in Argentina and Uruguay, and steppes in Europe and Asia.',
      says: 'Grassland! Grasslands have different names in different parts of the world.' },
    { id: 'fire', k: 'grassland', name: 'Grass after a fire', look: 'fire', ask: 'Grass that grows back after a fire, because its stems and buds are safe under the ground.',
      says: 'Grassland! Grasses keep stems and buds underground, so fire does not easily destroy them.' },
    { id: 'bison', k: 'grassland', name: 'Bison and antelope', look: 'bison', ask: 'Bison and antelope running across open land where there are hardly any trees.',
      says: 'Grassland! Grasses cover grasslands, and trees are rare.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'coldest', q: 'Which is the coldest biome of all?',
      opts: ['The tundra', 'The taiga', 'A grassland'], right: 0,
      why: 'The tundra is the coldest and the driest of all the biomes.' },
    { id: 'permafrost', q: 'What is permafrost?',
      opts: ['Ground that stays frozen', 'A kind of tree', 'A summer wind'], right: 0,
      why: 'Permafrost is the ground under the tundra that stays frozen for most of the year.' },
    { id: 'trees', q: 'What kind of trees fill the taiga?',
      opts: ['Conifers', 'Palm trees', 'Apple trees'], right: 0,
      why: 'Most taiga trees are conifers, cone-bearing evergreens like pines, spruces and firs.' },
    { id: 'largest', q: 'Which is the biggest land biome on Earth?',
      opts: ['The taiga', 'The tundra', 'A desert'], right: 0,
      why: 'The taiga, or boreal forest, is the biggest land biome on Earth.' },
    { id: 'prairie', q: 'What is a grassland called in North America?',
      opts: ['A prairie', 'A jungle', 'A glacier'], right: 0,
      why: 'Temperate grasslands are called prairies in North America.' },
    { id: 'fire', q: 'Why can grasses grow back after a fire?',
      opts: ['Their stems and buds are underground', 'They are made of stone', 'They are always wet'], right: 0,
      why: 'Grasses keep their stems and buds underground, so fire does not easily destroy them.' },
    { id: 'days', q: 'How long are summer days in the tundra?',
      opts: ['24 hours', '2 hours', '10 minutes'], right: 0,
      why: 'The tundra is so close to the North Pole that its summer days are 24 hours long.' },
    { id: 'pointy', q: 'Why are conifers pointy?',
      opts: ['So snow slides off', 'So birds can sit on top', 'So they look nice'], right: 0,
      why: 'Their pointy shape lets heavy winter snow slide right off.' }
  ];
  GG.BIOME_FACTS = [
    'The tundra is the coldest and the driest of all the biomes. Under it lies permafrost, ground that stays frozen for most of the year.',
    'The tundra is so close to the North Pole that summer days there are 24 hours long, but its growing season lasts only up to 60 days.',
    'Lichens, mosses and small shrubs grow in the tundra, short and grouped close together.',
    'Lemmings, caribou and arctic hares live in the tundra. Many tundra animals migrate.',
    'The taiga, also called the boreal forest, is the biggest land biome on Earth. It stretches across North America, Europe and Asia.',
    'Most taiga trees are conifers, such as pines, spruces and firs. Their pointy shape lets the snow slide off.',
    'Conifer needles are thin, with a waxy coating, so they lose less water.',
    'In the taiga some animals hibernate and others migrate to warmer places. The ermine turns from brown to white in winter.',
    'Grasslands are covered in grasses and have very few trees. They are called prairies in North America, pampas in South America and steppes in Europe and Asia.',
    'Grasslands have hot summers and cold winters, and fires are often started by lightning.',
    'Grasses keep their stems and buds underground, so fire does not easily destroy them.',
    'Temperate grasslands have some of the darkest, richest soils in the world.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('biomes', CARDS, PER_DAY, 'k'); }

  /* ---------- the pieces ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336, GY = 240;
  function sky(c, a, b) {
    var g = c.createLinearGradient(0, TOP, 0, GY);
    g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.fillRect(L, TOP, R - L, GY - TOP);
  }
  /* a pointy evergreen, its foot at x, y */
  function conifer(c, x, y, h, col, snowy) {
    rect(c, '#5a3a22', x - 3, y - 10, 6, 10);
    c.fillStyle = col || '#2e5a34';
    for (var i = 0; i < 3; i++) { var w = h * (0.42 - i * 0.1), y0 = y - 8 - i * h * 0.26; poly(c, [x - w, y0, x, y0 - h * 0.42, x + w, y0]); }
    if (snowy) { c.fillStyle = 'rgba(255,255,255,' + snowy + ')'; for (i = 0; i < 3; i++) { var w2 = h * (0.3 - i * 0.07), y1 = y - 8 - i * h * 0.26 - h * 0.12; poly(c, [x - w2, y1, x, y1 - h * 0.28, x + w2, y1]); } }
  }
  function tuft(c, x, y, h, col, sway) {
    nib(c, col || '#7a9a3a', 2); c.lineCap = 'round';
    for (var i = -2; i <= 2; i++) sline(c, x + i * 2, y, x + i * 4 + (sway || 0), y - h + Math.abs(i) * 3);
  }
  function animal(c, x, y, s, col, horns) {
    c.fillStyle = col; ell(c, x, y, 16 * s, 9 * s); ell(c, x + 15 * s, y - 5 * s, 6 * s, 5 * s);
    rect(c, col, x - 11 * s, y + 4 * s, 3 * s, 10 * s); rect(c, col, x + 8 * s, y + 4 * s, 3 * s, 10 * s);
    if (horns) { nib(c, '#e8e0cc', 1.6 * s); sline(c, x + 15 * s, y - 9 * s, x + 11 * s, y - 18 * s); sline(c, x + 17 * s, y - 9 * s, x + 21 * s, y - 18 * s); }
  }
  function label(c, s, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = Math.min(c.measureText(s).width, 300) + 18;
    c.fillStyle = 'rgba(30,26,20,0.72)';
    c.beginPath(); c.roundRect ? c.roundRect(x - w / 2, y - 12, w, 24, 12) : c.rect(x - w / 2, y - 12, w, 24); c.fill();
    c.fillStyle = '#ffffff'; c.fillText(s, x, y + 1, 300);
  }
  var SAYS = { tundra: 'the tundra: cold and treeless', taiga: 'the taiga: an evergreen forest', grassland: 'a grassland: grass and few trees' };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    c.fillStyle = '#34402e'; c.fillRect(0, 0, CW, CH);
    rect(c, '#d0c8b0', 2, 32, 416, 312);
    c.save(); c.beginPath(); c.rect(L, TOP, R - L, BOT - TOP); c.clip();
    c.textAlign = 'center'; c.textBaseline = 'middle';
    var look = C.look, e = play ? ease(clamp((t - 0.3) / 1.6, 0, 1)) : 0, i, x, y, g;
    switch (look) {
      case 'permafrost':
        /* the ground cut open: the thin top that thaws in summer, and the
           frozen ground below it */
        var G2 = 150;
        g = c.createLinearGradient(0, TOP, 0, G2); g.addColorStop(0, '#a8c4dc'); g.addColorStop(1, '#e8f0f4'); c.fillStyle = g; c.fillRect(L, TOP, R - L, G2 - TOP);
        rect(c, '#8a9a6a', L, G2, R - L, 14); rect(c, '#6a5a44', L, G2 + 14, R - L, 30);
        rect(c, '#b8d4e8', L, G2 + 44, R - L, BOT - G2 - 44);
        c.fillStyle = 'rgba(255,255,255,0.85)'; for (i = 0; i < 30; i++) poly(c, [16 + (i % 15) * 27, G2 + 62 + Math.floor(i / 15) * 40 + (i % 3) * 8, 22 + (i % 15) * 27, G2 + 55 + Math.floor(i / 15) * 40 + (i % 3) * 8, 28 + (i % 15) * 27, G2 + 62 + Math.floor(i / 15) * 40 + (i % 3) * 8]);
        c.fillStyle = '#6a8a4a'; for (i = 0; i < 14; i++) ell(c, 24 + i * 28, G2 + 2, 8, 4);
        if (play) { c.save(); c.globalAlpha = e; c.fillStyle = '#1e3448'; cfont(c, '800 16px Nunito, sans-serif'); c.fillText('permafrost: frozen ground', 210, G2 + 92, 300); c.fillStyle = '#ffffff'; c.fillText('thaws in summer', 210, G2 + 29, 300); c.restore(); }
        break;
      case 'midnight':
        sky(c, '#e8a870', '#f8e0b0'); rect(c, '#9aa87a', L, GY, R - L, BOT - GY);
        /* the Sun goes round, low, and never sets */
        var a = (play ? t * 1.4 : 0) - Math.PI / 2;
        x = 210 + Math.cos(a) * 150; y = 150 + Math.sin(a) * 40;
        c.fillStyle = '#ffd040'; circ(c, x, y, 16);
        nib(c, 'rgba(255,255,255,0.6)', 2); c.setLineDash([6, 6]); c.beginPath(); c.ellipse(210, 150, 150, 40, 0, 0, TAU); c.stroke(); c.setLineDash([]);
        if (play) { c.fillStyle = '#4a3a20'; cfont(c, '800 16px Nunito, sans-serif'); c.globalAlpha = e; c.fillText('the Sun never sets', 210, 76, 300); c.globalAlpha = 1; }
        break;
      case 'caribou': case 'short':
        sky(c, '#b4cce0', '#eaf2f6'); rect(c, '#a8a880', L, GY, R - L, BOT - GY);
        c.fillStyle = '#e8eef2'; for (i = 0; i < 5; i++) ell(c, 40 + i * 90, GY + 30 + (i % 2) * 30, 30, 8);
        if (look === 'caribou') { for (i = 0; i < 5; i++) animal(c, 380 - (e * 200 + i * 52) % 440 + 30, GY + 8 + (i % 2) * 24, 0.9, '#7a5e44', true); }
        else {
          for (i = 0; i < 18; i++) { var s = play ? 0.3 + 0.7 * clamp(e * 1.4 - (i % 6) * 0.08, 0, 1) : 0.3; x = 24 + i * 22; c.fillStyle = i % 3 ? '#6a8a3a' : '#c8b45a'; ell(c, x, GY + 6 + (i % 4) * 10, 9 * s, 5 * s); }
        }
        break;
      case 'conifers': case 'snow': case 'ermine': case 'biggest':
        var winter = look === 'snow' || look === 'ermine';
        sky(c, winter ? '#b8c8d8' : '#8ec0e0', winter ? '#e8eef4' : '#e0f0f8');
        rect(c, winter ? '#eef2f6' : '#5a7a44', L, GY, R - L, BOT - GY);
        var n = look === 'biggest' ? 14 : 7;
        for (i = 0; i < n; i++) {
          var grow = look === 'conifers' ? clamp(e * 1.6 - i * 0.08, 0.35, 1) : 1;
          x = 30 + i * (380 / (n - 1)); y = GY + 4 + (i % 2) * 8;
          conifer(c, x, y, (look === 'biggest' ? 70 : 110) * grow * (0.8 + (i % 3) * 0.1), i % 2 ? '#2e5a34' : '#3a6a3e', winter ? (look === 'snow' ? 1 - e : 0.9) : 0);
        }
        if (look === 'snow' && play) { c.fillStyle = '#ffffff'; for (i = 0; i < 7; i++) { x = 30 + i * (380 / 6); ell(c, x + 30 * e, GY - 4, 10 * e, 4 * e); } }
        if (look === 'ermine') {
          /* brown in summer, white in winter */
          c.fillStyle = 'rgba(70,80,90,0.55)'; ell(c, 210, GY + 22, 28.5, 11.5); ell(c, 236, GY + 15, 11.5, 10.5);
          var w = e; c.fillStyle = 'rgb(' + Math.round(120 + 130 * w) + ',' + Math.round(80 + 165 * w) + ',' + Math.round(50 + 195 * w) + ')';
          ell(c, 210, GY + 22, 26, 9); ell(c, 236, GY + 15, 9, 8); c.fillStyle = '#2a2a2a'; ell(c, 186, GY + 22, 6, 4.5); circ(c, 240, GY + 13, 1.8);
          if (play) { cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#2a3a4a'; c.fillText(e < 0.5 ? 'summer: brown' : 'winter: white', 210, GY + 48, 260); }
        }
        if (look === 'biggest' && play) { c.fillStyle = '#ffffff'; cfont(c, '800 16px Nunito, sans-serif'); c.globalAlpha = e; c.fillText('North America, Europe, Asia', 210, 70, 360); c.globalAlpha = 1; }
        break;
      case 'prairie': case 'steppe': case 'fire': case 'bison':
        sky(c, '#88c0e8', '#e4f2fa'); rect(c, '#b8a858', L, GY, R - L, BOT - GY);
        var burnt = look === 'fire' ? 1 - e : 0, gh = look === 'fire' ? 4 + 26 * e : 28;
        if (look === 'fire') { rect(c, 'rgba(60,40,30,' + (0.7 * burnt) + ')', L, GY, R - L, BOT - GY); }
        for (i = 0; i < 64; i++) tuft(c, 12 + ((i * 37) % 64) * 6.2, GY + 6 + ((i * 23) % 9) * 9, gh * (0.75 + ((i * 7) % 5) * 0.1), look === 'fire' && e < 0.3 ? '#5a5a3a' : (i % 3 ? '#8aaa3a' : '#a0b448'), play ? Math.sin(t * 2 + i) * 3 : 0);
        if (look === 'prairie') { for (i = 0; i < 8; i++) { c.fillStyle = ['#e85a8a', '#f0c030', '#9a6ad8'][i % 3]; circ(c, 30 + i * 50, GY + 10 + (i % 3) * 24 - 20 * e, 4); } }
        if (look === 'steppe' && play) { cfont(c, '800 16px Nunito, sans-serif'); c.fillStyle = '#2a3a1a'; c.globalAlpha = e; c.fillText('prairie', 80, 90, 120); c.fillText('pampas', 210, 120, 120); c.fillText('steppe', 340, 90, 120); c.globalAlpha = 1; }
        if (look === 'fire' && play && e < 0.5) {
          /* flames sweep over, then the grass grows back from below */
          var fa = 1 - 2 * e;
          for (i = 0; i < 10; i++) {
            x = 30 + i * 40; y = GY + 24; var fh = 34 + (i % 3) * 12 + Math.sin(t * 9 + i) * 5;
            c.fillStyle = 'rgba(232,96,32,' + (0.85 * fa) + ')'; c.beginPath(); c.moveTo(x - 12, y); c.quadraticCurveTo(x - 14, y - fh * 0.6, x, y - fh); c.quadraticCurveTo(x + 14, y - fh * 0.6, x + 12, y); c.closePath(); c.fill();
            c.fillStyle = 'rgba(255,210,80,' + (0.9 * fa) + ')'; c.beginPath(); c.moveTo(x - 6, y); c.quadraticCurveTo(x - 7, y - fh * 0.35, x, y - fh * 0.55); c.quadraticCurveTo(x + 7, y - fh * 0.35, x + 6, y); c.closePath(); c.fill();
          }
        }
        if (look === 'bison') {
          x = 330 - 160 * e; c.fillStyle = '#4a3222'; ell(c, x + 8, GY + 4, 20, 16);   /* the bison's hump */
          animal(c, x, GY + 14, 1.7, '#5a3e2a', false);
          animal(c, 230 - 120 * e, GY + 50, 1.2, '#b8844a', true);
        }
        break;
    }
    if (play) {
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, SAYS[C.k], 210, 318);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side */
  function icon(c, id, x, y) {
    c.save();
    if (id === 'tundra') { rect(c, '#b8cce0', x - 16, y - 16, 32, 20); rect(c, '#a8a880', x - 16, y + 4, 32, 12); c.fillStyle = '#ffffff'; ell(c, x - 6, y + 8, 7, 2.5); c.fillStyle = '#6a8a3a'; ell(c, x + 7, y + 6, 4, 2); }
    else if (id === 'taiga') { rect(c, '#e0eef6', x - 16, y - 16, 32, 32); conifer(c, x - 6, y + 14, 30, '#2e5a34'); conifer(c, x + 8, y + 14, 24, '#3a6a3e'); }
    else { rect(c, '#cfe6f4', x - 16, y - 16, 32, 22); rect(c, '#b8a858', x - 16, y + 6, 32, 10); tuft(c, x - 6, y + 12, 16, '#7a9a3a'); tuft(c, x + 7, y + 12, 14, '#8aaa3a'); }
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which biome?', kindOf(C.k).secret, function (e) {
      for (var i = 0; i < KINDS.length; i++) {
        var K = KINDS[i], y = 150 + i * 62, on = K.id === C.k;
        if (on) GG.dr.keyLit(c, e, 428, y - 24, 160, 48);
        icon(c, K.id, 452, y);
        c.fillStyle = on ? '#3a2a10' : '#6a6458'; cfont(c, (on ? '800' : '700') + ' 16px Nunito, sans-serif'); c.fillText(K.short, 528, y, 110);
      }
    });
  }

  /* ------------------------------------------------------------------ */
  var BI = GG.Biomes = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 124, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['BIOMES', 'biome diorama']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find out which biome each card is' : 'Tap to look at today\u2019s biome cards';
    },

    /* ---------- in the world ---------- */
    /* a little open wooden box on a stand with three scenes in it: snowy
       tundra, a pointy evergreen and tall grass. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#7a5434'; c.fillRect(-19, -40, 38, 26);
        c.fillStyle = '#e6eef4'; c.fillRect(-17, -38, 11, 22); c.fillStyle = '#d8ecf6'; c.fillRect(-6, -38, 12, 22); c.fillStyle = '#dceff8'; c.fillRect(6, -38, 11, 22);
        c.fillStyle = '#b8b48a'; c.fillRect(-17, -21, 11, 5); c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(-12, -22, 4, 1.4, 0, 0, TAU); c.fill();
        c.fillStyle = '#5a7a44'; c.fillRect(-6, -19, 12, 3); c.fillStyle = '#2e5a34'; c.beginPath(); c.moveTo(-4, -19); c.lineTo(0, -34); c.lineTo(4, -19); c.closePath(); c.fill();
        c.fillStyle = '#b8a858'; c.fillRect(6, -19, 11, 3); GG.dr.nib(c, '#7a9a3a', 1.2); for (var i = 0; i < 4; i++) GG.dr.sline(c, 8 + i * 2.6, -19, 9 + i * 2.6, -28 + (i % 2) * 2);
        GG.dr.nib(c, '#5a3a22', 1.4); c.strokeRect(-19, -40, 38, 26); GG.dr.sline(c, -6, -40, -6, -14); GG.dr.sline(c, 6, -40, 6, -14);
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'bi-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(BI, {
    key: 'biomes', pre: 'bi', per: PER_DAY, order: order, qs: QS, facts: GG.BIOME_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'A biome is a big area of the world with its own kind of weather, plants and animals. The tundra is cold and treeless, the taiga is an evergreen forest, and grasslands are covered in grass. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it the tundra, the taiga or a grassland?';
    },
    run: 'Watch the biome\u2026', more: 'And a question about biomes:',
    at: 'the biome diorama'
  });
  GG.tableBase(BI, { key: 'biomes', pre: 'bi', hint: 'Near here there is a biome diorama. Is each card the tundra, the taiga or a grassland?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
