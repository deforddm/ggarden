/* Guin's Garden - v1.280: Mixing light or mixing paint?

   A colour mixing board: on the left of the card, a picture of colours
   being mixed, like red and green making yellow, cyan and yellow making
   green, a TV screen or a colour printer; on the right, a dark board. Each
   day three cards come up, one at a time, out of twelve, and she says
   whether it is about mixing light (whose primary colours are red, green
   and blue, and which add up to white) or mixing paint and ink (whose
   primary colours are cyan, magenta and yellow, and which add up to nearly
   black). Then the board mixes them: coloured spotlights slide together on
   black and grow brighter where they overlap, or blobs of paint slide
   together on white paper and grow darker.
   It goes with the rainbow maker (v1.76), which splits white light into
   its colours but does not mix colours back together.
   Every fact was checked (December 2026):
   - Science Learning Hub (University of Waikato), "Colours of light": the
     primary colours of light are red, green and blue; mixing coloured
     lights is called additive mixing; red and green lights make our brain
     see yellow; all three shone on a screen at once look white; mixing
     them in different amounts makes all the colours we see, which is how
     TV and computer screens work; mixing paints is different: the primary
     colours for paints or dyes, such as for a computer printer, are
     yellow, magenta and cyan, and mixing all of them absorbs all the light
     so you see black.
   - UNSW School of Physics, Physclips, "Colour mixing and colour vision":
     red and green light make yellow, blue and green make cyan, blue and red
     make magenta, and all three make white; mixing paints subtracts light
     rather than adding it: yellow and cyan make green, yellow and magenta
     make red, magenta and cyan make blue, and all three make black; a
     printer starts with white paper and prints cyan, yellow, magenta and
     black, as cyan, magenta and yellow alone give only a dark grey; the
     colour-sensing cells in the retina come in just three kinds, called
     red, green and blue after the light they answer to most.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.colourmix = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q, qDay,
   qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(28,28,40,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  /* a filled shape from a list of [x, y] corners */
  var poly = function (c, P) { GG.dr.poly(c, [].concat.apply([], P)); };
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 6255;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'light', name: 'Light', short: 'Light', secret: 'Red, green and blue' },
    { id: 'paint', name: 'Paint', short: 'Paint', secret: 'Magenta, cyan, yellow' }
  ];
  /* mix: the primary colours that go into it (r g b for light, c m y for
     paint); is: what they make, for the board */
  var CARDS = [
    { id: 'yellow', k: 'light', mix: 'rg', is: 'red + green = yellow', name: 'Yellow from two', ask: 'Red and green mixed together make yellow.',
      says: 'Light! Red and green light shining on the same spot make yellow.' },
    { id: 'cyan', k: 'light', mix: 'gb', is: 'green + blue = cyan', name: 'A sky-blue mix', ask: 'Green and blue mixed together make cyan, a bright sky blue.',
      says: 'Light! Green and blue light shining together make cyan.' },
    { id: 'magenta', k: 'light', mix: 'rb', is: 'red + blue = magenta', name: 'A pinky purple', ask: 'Red and blue mixed together make magenta, a bright pinky purple.',
      says: 'Light! Red and blue light shining together make magenta.' },
    { id: 'white', k: 'light', mix: 'rgb', is: 'all three make white', name: 'Three make white', ask: 'Red, green and blue all mixed together make white.',
      says: 'Light! Shine all three primary colours of light on one spot and you see white.' },
    { id: 'tv', k: 'light', mix: 'rgb', is: 'all three make white', name: 'A big TV', ask: 'A TV screen that makes every colour from tiny dots of just three colours.',
      says: 'Light! A TV mixes red, green and blue light in different amounts to make every colour.' },
    { id: 'phone', k: 'light', mix: 'rgb', is: 'all three make white', name: 'Under a magnifier', ask: 'A phone screen seen through a magnifying glass: rows of tiny red, green and blue dots.',
      says: 'Light! Phone and computer screens mix red, green and blue light to make all their colours.' },
    { id: 'green', k: 'paint', mix: 'cy', is: 'cyan + yellow = green', name: 'Green from two', ask: 'Cyan and yellow mixed together make green.',
      says: 'Paint! Cyan and yellow paint mixed together make green.' },
    { id: 'red', k: 'paint', mix: 'my', is: 'yellow + magenta = red', name: 'Fire-engine red', ask: 'Yellow and magenta mixed together make red.',
      says: 'Paint! Yellow and magenta paint mixed together make red.' },
    { id: 'blue', k: 'paint', mix: 'cm', is: 'cyan + magenta = blue', name: 'Deep blue', ask: 'Cyan and magenta mixed together make blue.',
      says: 'Paint! Cyan and magenta paint mixed together make blue.' },
    { id: 'black', k: 'paint', mix: 'cmy', is: 'all three: nearly black', name: 'Nearly black', ask: 'Cyan, magenta and yellow all mixed together make a colour that is nearly black.',
      says: 'Paint! Each paint soaks up some of the light, so all three together soak up nearly all of it.' },
    { id: 'printer', k: 'paint', mix: 'cmy', is: 'all three: nearly black', name: 'A colour printer', ask: 'A colour printer with four inks: cyan, magenta, yellow and black.',
      says: 'Paint! A printer mixes cyan, magenta and yellow on white paper, with black ink for the darkest parts.' },
    { id: 'darker', k: 'paint', mix: 'cmy', is: 'all three: nearly black', name: 'Darker and darker', ask: 'A mix that gets darker with every new colour added to it.',
      says: 'Paint! Each paint takes away more of the light, so the mix gets darker. Mixing light gets brighter instead.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'prim', q: 'What are the three primary colours of light?',
      opts: ['Red, green and blue', 'Red, yellow and blue', 'Cyan, magenta and yellow'], right: 0,
      why: 'The primary colours of light are red, green and blue. Mixed in different amounts, they make every colour we see.' },
    { id: 'white', q: 'What do red, green and blue light make, all shining on one spot?',
      opts: ['White', 'Black', 'Brown'], right: 0,
      why: 'All three primary colours of light together make white.' },
    { id: 'printer', q: 'Which three colours of ink does a colour printer mix?',
      opts: ['Cyan, magenta and yellow', 'Red, green and blue', 'Orange, purple and green'], right: 0,
      why: 'The primary colours for paints and inks are cyan, magenta and yellow.' },
    { id: 'screen', q: 'How does a TV screen make all its colours?',
      opts: ['By mixing red, green and blue light', 'With paints behind the glass', 'With tiny drops of ink'], right: 0,
      why: 'TV and computer screens mix red, green and blue light in different amounts.' },
    { id: 'sub', q: 'Why is mixing paint called subtractive?',
      opts: ['Each paint takes away some light', 'It makes the paint lighter', 'It adds light to the mix'], right: 0,
      why: 'Each paint soaks up some of the light, so mixing paints takes light away.' },
    { id: 'yellow', q: 'Which two colours of light make yellow?',
      opts: ['Red and green', 'Blue and white', 'Cyan and pink'], right: 0,
      why: 'Red and green light shining on the same spot make yellow.' },
    { id: 'grey', q: 'Why do colour printers have black ink as well?',
      opts: ['Cyan, magenta and yellow give only dark grey', 'Black ink makes the paper whiter', 'Printers cannot make blue'], right: 0,
      why: 'Cyan, magenta and yellow on their own give only a dark grey, so printers add black for the darkest parts.' },
    { id: 'eye', q: 'How many kinds of colour-seeing cell does your eye have?',
      opts: ['Three', 'Seven', 'One'], right: 0,
      why: 'Your eye has three kinds of colour-seeing cell, called red, green and blue after the light each answers to best.' }
  ];
  GG.COLOUR_MIX_FACTS = [
    'The primary colours of light are red, green and blue.',
    'Mixing coloured lights is called additive mixing. Red and green make yellow, green and blue make cyan, and red and blue make magenta.',
    'Red, green and blue light shining on the same spot make white.',
    'TV and computer screens make all their colours by mixing red, green and blue light in different amounts.',
    'Mixing paints is called subtractive mixing, because each paint takes away some of the light.',
    'The primary colours for paints and inks, like a printer\u2019s, are cyan, magenta and yellow.',
    'Cyan and yellow paint make green, yellow and magenta make red, and cyan and magenta make blue.',
    'Cyan, magenta and yellow mixed together soak up nearly all the light, so you see a colour close to black.',
    'Colour printers use black ink as well, because cyan, magenta and yellow on their own give only a dark grey.',
    'Your eye has just three kinds of colour-seeing cell, called red, green and blue after the light each answers to best.'
  ];

  /* ---------- the colours ---------- */
  var TAU = Math.PI * 2, INK = '#2a3040', WHITE = '#ffffff';
  var COL = { r: '#ff2a1e', g: '#2aff3a', b: '#2a4aff', c: '#00d8f0', m: '#f020c8', y: '#ffe81a' };
  /* the brighter colours of the swatches in the pictures */
  var SW = { r: '#e8382a', g: '#3ab84a', b: '#3a5ae8', c: '#2ad0e8', m: '#e03ac8', y: '#ffe23a',
    yellow: '#ffe23a', cyan: '#2ad0e8', magenta: '#e03ac8', white: '#ffffff', green: '#3ab84a', red: '#e8382a', blue: '#3a5ae8', black: '#222428' };

  /* ---------- the pictures on the left, painted once ---------- */
  function swatch(c, x, y, r, col) {
    c.fillStyle = 'rgba(0,0,0,0.18)'; circ(c, x + 2, y + 3, r);
    c.fillStyle = col; circ(c, x, y, r);
    nib(c, 'rgba(40,40,50,0.55)', 2); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  function sign(c, t, x, y) { GG.dr.cfont(c, '800 24px Nunito, sans-serif'); c.fillStyle = INK; c.fillText(t, x, y); }
  /* a little sum of colours: two or three swatches, an equals sign and
     what they make */
  function sum(c, mix, out) {
    var i, n = mix.length, x0 = n === 2 ? 66 : 48, step = n === 2 ? 88 : 62;
    for (i = 0; i < n; i++) {
      swatch(c, x0 + i * step, 150, n === 2 ? 24 : 19, SW[mix[i]]);
      if (i < n - 1) sign(c, '+', x0 + i * step + step / 2, 151);
    }
    sign(c, '=', 110, 196);
    swatch(c, 110, 242, 30, SW[out]);
  }
  function screen(c, x, y, w, h) {
    rect(c, '#2a2c34', x - 6, y - 6, w + 12, h + 12);
    var g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7ac8f0'); g.addColorStop(1, '#bfe6f8');
    c.fillStyle = g; c.fillRect(x, y, w, h);
    c.fillStyle = '#5aa84a'; poly(c, [[x, y + h], [x, y + h * 0.62], [x + w * 0.4, y + h * 0.48], [x + w, y + h * 0.66], [x + w, y + h]]);
    c.fillStyle = '#ffd84a'; circ(c, x + w * 0.78, y + h * 0.28, h * 0.12);
  }
  /* a round close-up of a screen's dots: stripes of red, green and blue */
  function dots(c, x, y, r) {
    c.save(); c.beginPath(); c.arc(x, y, r, 0, TAU); c.clip();
    rect(c, '#101014', x - r, y - r, 2 * r, 2 * r);
    for (var row = -3; row <= 3; row++) for (var col = -4; col <= 4; col++) {
      var px = x + col * 9 - (row % 2 ? 4 : 0), py = y + row * 11;
      rect(c, '#e8382a', px - 4, py - 4, 2, 8); rect(c, '#3ac84a', px - 1, py - 4, 2, 8); rect(c, '#3a6ae8', px + 2, py - 4, 2, 8);
    }
    c.restore();
    nib(c, '#5a5e6a', 5); c.beginPath(); c.arc(x, y, r, 0, TAU); c.stroke();
  }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    rect(c, '#e8e2d6', 18, 54, 184, 248);
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var C = cardOf(id), i;
    if ({ yellow: 1, cyan: 1, magenta: 1, white: 1, green: 1, red: 1, blue: 1, black: 1 }[id]) {
      rect(c, '#f4f0e8', 28, 108, 164, 184);
      sum(c, C.mix, id);
    } else if (id === 'tv') {
      screen(c, 34, 92, 152, 96);
      rect(c, '#2a2c34', 100, 194, 20, 14); rect(c, '#2a2c34', 74, 206, 72, 6);
      dots(c, 140, 248, 36);
      nib(c, '#5a5e6a', 3); sline(c, 124, 214, 132, 214);
    } else if (id === 'phone') {
      rect(c, '#2a2c34', 52, 84, 76, 150); screen(c, 58, 94, 64, 124);
      dots(c, 140, 230, 40);
      nib(c, '#8a5a3a', 9); sline(c, 168, 260, 192, 290);
    } else if (id === 'printer') {
      rect(c, WHITE, 64, 76, 92, 58); nib(c, '#c8c8d0', 1.5); for (i = 0; i < 4; i++) sline(c, 74, 90 + i * 10, 146, 90 + i * 10);
      c.fillStyle = '#e03ac8'; circ(c, 124, 108, 8); c.fillStyle = '#2ad0e8'; circ(c, 132, 112, 6);
      rect(c, '#5a5e6a', 36, 128, 148, 64); rect(c, '#3a3e48', 46, 140, 128, 10);
      var INKS = ['#2ad0e8', '#e03ac8', '#ffe23a', '#222428'];
      for (i = 0; i < 4; i++) { rect(c, '#e8e8ee', 50 + i * 32, 210, 26, 56); rect(c, INKS[i], 53 + i * 32, 228, 20, 34); }
    } else if (id === 'darker') {
      c.fillStyle = '#c8a070'; ell(c, 110, 190, 84, 70);
      c.fillStyle = '#e8e2d6'; circ(c, 162, 232, 13);
      var B = ['#ffe23a', '#6ac850', '#3a7a6a', '#3a3a4a'];
      for (i = 0; i < 4; i++) { c.fillStyle = B[i]; ell(c, 62 + i * 30, 168 + (i % 2) * 22, 13, 11); }
      nib(c, '#5a3a22', 6); sline(c, 150, 120, 190, 70); c.fillStyle = '#3a3a4a'; ell(c, 147, 124, 5, 8, -0.7);
    }
    c.restore();
  }

  /* ---------- the board on the right ---------- */
  var BG = '#1c1c28';
  var IX = { light: 280, paint: 336 }, IY = 86;
  var MX = 308, MY = 204;
  /* the sign for each kind: three little overlapping circles, of light on
     black or of paint on white */
  function sign3(c, k, x, y) {
    var light = k === 'light';
    c.fillStyle = light ? '#08080c' : WHITE; circ(c, x, y, 13);
    c.save(); c.beginPath(); c.arc(x, y, 13, 0, TAU); c.clip();
    c.globalCompositeOperation = light ? 'lighter' : 'multiply';
    var P = light ? 'rgb' : 'cmy';
    for (var i = 0; i < 3; i++) { var a = -Math.PI / 2 + i * TAU / 3; c.fillStyle = COL[P[i]]; circ(c, x + Math.cos(a) * 4, y + Math.sin(a) * 4, 6.5); }
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-colourmix', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign3(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      e2.fillStyle = '#12121a'; e2.fillRect(218, 136, 180, 136);
    });
    if (e <= 0) return;
    var k = C.k, light = k === 'light', g = ease(clamp((e - 0.1) / 0.6, 0, 1)), d = clamp((e - 0.55) / 0.3, 0, 1), i;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, '#ffd84a', 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = 1;
    /* black for light, white paper for paint */
    rect(c, light ? '#000000' : '#f8f6f0', 226, 142, 164, 124);
    c.save(); c.beginPath(); c.rect(226, 142, 164, 124); c.clip();
    c.globalCompositeOperation = light ? 'lighter' : 'multiply';
    var n = C.mix.length, R = 34, far = n === 2 ? 56 : 48, near = n === 2 ? 20 : 20, s = far + (near - far) * g;
    for (i = 0; i < n; i++) {
      var x, y;
      if (n === 2) { x = MX + (i ? s : -s); y = MY; }
      else { var a = -Math.PI / 2 + i * TAU / 3; x = MX + Math.cos(a) * s; y = MY + 6 + Math.sin(a) * s; }
      c.fillStyle = COL[C.mix[i]]; circ(c, x, y, R);
    }
    c.restore();
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#ffd84a'; c.fillText(C.is, 308, 288);
    c.fillStyle = '#eef0ff'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  /* under the picture: what the mix adds up to */
  var SAY = { light: 'adds up to white', paint: 'adds up to nearly black' };

  /* the key at the side: the two signs */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign3(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which mixing?', KINDS, icon);

  /* ------------------------------------------------------------------ */
  var SET = GG.ColourMix = GG.dr.kit('colourmix', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'colourmix', pre: 'cm', per: PER_DAY, order: order, qs: QS, facts: GG.COLOUR_MIX_FACTS, next: 'nextCard',
    intro: 'Light and paint mix in opposite ways. The primary colours of light are red, green and blue, and together they make white. For paint and ink they are cyan, magenta and yellow, and together they make nearly black.',
    q: 'Is it mixing light or mixing paint?',
    run: 'Watch them mix\u2026', more: 'And a question about colours:',
    at: 'the colour mixing board'
  });
  GG.tableBase(SET, { label: ['COLOUR MIXING', 'colour mixing board'], prompt: ['Tap to find out how colours mix', 'Tap to look at today\u2019s colour mixing cards'], spot: [207, 1180, 300, 11, true, 2], key: 'colourmix', pre: 'cm', hint: 'Near here there is a colour mixing board. Is each card about mixing light or mixing paint?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with three overlapping colours on it.
       Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1c1c28'; c.fillRect(-18, -46, 36, 30);
      sign3(c, 'light', 0, -31);
    }], draw: ['cm-stage', GG.dr.scene(SET, 'screen-colourmix', BG, '#eef0ff', '#f6f8ff', '#eef0ff', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
