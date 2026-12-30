/* Guin's Garden - v1.441: AND, OR, NOT or XOR?

   A board of four logic gates: the AND gate, the OR gate, the NOT gate
   and the XOR gate. Each day three cards come up, each about one of
   them, and she says which it is about. On the board on the right, the
   card's one works in its little window: its switches flick on and off
   in turn, and its lamp lights up only when that gate gives a 1.

   Sources (Wikipedia, Logic gate, AND gate, OR gate, XOR gate and Adder
   (electronics)):
   - logic gates: a logic gate takes one or more binary inputs and gives a
     single binary output; using electrical switches to carry out logic
     underlies all electronic digital computers;
   - AND gates: a high output (1) only if all the inputs are high (1);
     Walther Bothe, inventor of the coincidence circuit, got part of the
     1954 Nobel Prize in physics, for the first modern electronic AND gate
     in 1924; the simplest half adder, which adds two single binary
     digits, has an XOR gate for the sum and an AND gate for the carry;
   - OR gates: the output is true if any of the inputs is true, otherwise
     false; sometimes called the inclusive OR gate, to tell it apart from
     XOR, the exclusive OR gate; the 4071 chip has four independent
     two-input OR gates;
   - NOT gates: in electronics more often called an inverter; one input,
     and the output is the opposite (0 gives 1, 1 gives 0); the circle on
     the symbol is called a bubble, used to show negation;
   - XOR gates: the output of a two-input exclusive or is true only when
     the two inputs are different; one or the other, but not both; used
     to add binary numbers in computers.
   (The number bases board has binary digits and the electronic parts
   board has transistors and chips; no board has logic gates, so this
   board keeps to them.)

   Other files: index.html (#screen-logicgates), css/style.css (#xw-stage),
   src/data/changelog.js and the notebook's topic list (Electricity, with
   static machines). */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(58,60,98,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 11085;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'and', name: 'AND gate', short: 'AND', secret: 'All inputs on' },
    { id: 'orr', name: 'OR gate', short: 'OR', secret: 'Any input on' },
    { id: 'not', name: 'NOT gate', short: 'NOT', secret: 'Flips its input' },
    { id: 'xor', name: 'XOR gate', short: 'XOR', secret: 'Inputs differ' }
  ];
  var CARDS = [
    { id: 'allon', k: 'and', name: 'All must be on', ask: 'It turns its output on only when all of its inputs are on.',
      says: 'AND gate! One input off is enough to keep it off.' },
    { id: 'made1924', k: 'and', name: 'Made in 1924', ask: 'The first modern electronic one was made in 1924, by Walther Bothe, who later shared a Nobel Prize.',
      says: 'AND gate! Bothe shared the 1954 Nobel Prize in physics.' },
    { id: 'thecarry', k: 'and', name: 'The carry', ask: 'When a computer adds two binary digits, this gate works out the carry.',
      says: 'AND gate! In binary, 1 and 1 make 10, so a 1 is carried.' },
    { id: 'anyone', k: 'orr', name: 'Any one will do', ask: 'It turns its output on if any of its inputs is on, and off only when they are all off.',
      says: 'OR gate! One input on is enough.' },
    { id: 'inclusive', k: 'orr', name: 'Inclusive', ask: 'It is sometimes called inclusive, as its output is on when one input or both are on.',
      says: 'OR gate! That tells it apart from XOR, the exclusive one.' },
    { id: 'fourchip', k: 'orr', name: 'Four on a chip', ask: 'A chip called the 4071 holds four of them, each with two inputs.',
      says: 'OR gate! Each of the four works on its own.' },
    { id: 'oneinput', k: 'not', name: 'Just one input', ask: 'It has just one input, and its output is always the opposite.',
      says: 'NOT gate! A 1 goes in and a 0 comes out.' },
    { id: 'inverter', k: 'not', name: 'Also an inverter', ask: 'In electronics, it is more often called an inverter.',
      says: 'NOT gate! It inverts, or flips, its input.' },
    { id: 'bubble', k: 'not', name: 'A little bubble', ask: 'On its symbol, a little circle called a bubble shows that it flips the signal.',
      says: 'NOT gate! Its symbol is a triangle with a bubble at the tip.' },
    { id: 'differ', k: 'xor', name: 'Only if different', ask: 'Its output is on only when its two inputs are different.',
      says: 'XOR gate! One on and one off will light it.' },
    { id: 'sumdigit', k: 'xor', name: 'The sum digit', ask: 'When a computer adds two binary digits, this gate works out the sum digit.',
      says: 'XOR gate! With an AND gate, it makes a half adder.' },
    { id: 'notboth', k: 'xor', name: 'One but not both', ask: 'Its name is short for exclusive or, which means one or the other, but not both.',
      says: 'XOR gate! If both inputs are on, its output is off.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'andq', q: 'When does an AND gate turn its output on?',
      opts: ['When all inputs are on', 'When any input is on', 'When no input is on'], right: 0,
      why: 'An AND gate turns its output on only when all of its inputs are on.' },
    { id: 'orq', q: 'What does an OR gate need, to turn its output on?',
      opts: ['One input on or more', 'Every single input on', 'No inputs on at all'], right: 0,
      why: 'An OR gate turns its output on if any of its inputs is on.' },
    { id: 'notq', q: 'How many inputs does a NOT gate have?',
      opts: ['One', 'Two', 'Four'], right: 0,
      why: 'A NOT gate has just one input, and its output is the opposite.' },
    { id: 'invq', q: 'In electronics, what is a NOT gate more often called?',
      opts: ['An inverter', 'A battery', 'A magnet'], right: 0,
      why: 'In electronics, a NOT gate is more often called an inverter.' },
    { id: 'xorq', q: 'When is the output of an XOR gate on?',
      opts: ['When the inputs differ', 'When both inputs are on', 'When both inputs are off'], right: 0,
      why: 'An XOR gate turns its output on only when its two inputs are different.' },
    { id: 'adderq', q: 'When a half adder adds two binary digits, which gate works out the sum digit?',
      opts: ['XOR', 'NOT', 'OR'], right: 0,
      why: 'In a half adder, an XOR gate works out the sum digit and an AND gate the carry.' },
    { id: 'yearq', q: 'In which year was the first modern electronic AND gate made?',
      opts: ['1924', '1854', '1999'], right: 0,
      why: 'Walther Bothe made it in 1924, and shared the 1954 Nobel Prize in physics.' },
    { id: 'bubbleq', q: 'What is the little circle on a NOT gate\u2019s symbol called?',
      opts: ['A bubble', 'A wheel', 'A button'], right: 0,
      why: 'The little circle on the symbol is called a bubble.' }
  ];
  GG.LOGICGATES_FACTS = [
    'AND, OR, NOT and XOR are four kinds of logic gate, which turn inputs that are on or off into one output.',
    'An AND gate turns its output on only when all of its inputs are on.',
    'Walther Bothe made the first modern electronic AND gate in 1924, and shared the 1954 Nobel Prize in physics.',
    'An OR gate turns its output on if any of its inputs is on, and off only when every input is off.',
    'An OR gate is sometimes called an inclusive OR gate, to tell it apart from XOR, the exclusive OR gate.',
    'A chip called the 4071 holds four separate OR gates, each with two inputs.',
    'A NOT gate has just one input, and its output is always the opposite of it.',
    'In electronics, a NOT gate is more often called an inverter.',
    'The little circle on a NOT gate\u2019s symbol is called a bubble.',
    'An XOR gate turns its output on only when its two inputs are different.',
    'XOR is short for exclusive or, which means one or the other, but not both.',
    'A half adder, which adds two binary digits, has an XOR gate for the sum and an AND gate for the carry.'
  ];
  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var PANEL0 = '#e4eaf2', PANEL1 = '#cdd6e2', WIRE = '#5a6272', LIVE = '#f2b632',
    ON = '#4cc06a', OFF = '#a4acb8', KNOB = '#ffffff', LAMP = '#ffe066', DIM = '#c3cad4', BASE = '#8a929e';
  function tag(c, txt, x, y) {
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    var w = c.measureText(txt).width + 14;
    c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(x - w / 2, y - 12, w, 24);
    c.fillStyle = INK; c.fillText(txt, x, y);
  }
  function backdrop(c, x, y, w, h, col0, col1) {
    var g = c.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, col0); g.addColorStop(1, col1);
    c.fillStyle = g; c.fillRect(x, y, w, h);
  }
  function panel(c, x, y, w, h) { backdrop(c, x, y, w, h, PANEL0, PANEL1); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  function arrow(c, x0, y0, x1, y1, col) {
    nib(c, col || GOLD, 3.4); sline(c, x0, y0, x1, y1);
    var a = Math.atan2(y1 - y0, x1 - x0);
    c.fillStyle = col || GOLD; c.beginPath(); c.moveTo(x1 + Math.cos(a) * 8, y1 + Math.sin(a) * 8); c.lineTo(x1 + Math.cos(a + 2.4) * 10, y1 + Math.sin(a + 2.4) * 10); c.lineTo(x1 + Math.cos(a - 2.4) * 10, y1 + Math.sin(a - 2.4) * 10); c.closePath(); c.fill();
  }
  function rbox(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r); c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r); c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.closePath();
  }
  /* a little slide switch, w by h from (x, y): green with its knob to the
     right when on, grey with its knob to the left when off */
  function toggle(c, x, y, w, h, on) {
    c.fillStyle = on ? ON : OFF; rbox(c, x, y, w, h, h / 2); c.fill();
    c.fillStyle = KNOB; circ(c, on ? x + w - h / 2 : x + h / 2, y + h / 2, h / 2 - 1.4);
  }
  /* a little lamp lying on its side: a screw base on the left at (x, y)
     and a round bulb, bright and glowing when on */
  function lamp(c, x, y, r, on) {
    if (on) {
      var g = c.createRadialGradient(x + r * 1.4, y, r * 0.4, x + r * 1.4, y, r * 2.6);
      g.addColorStop(0, 'rgba(255,236,140,0.85)'); g.addColorStop(1, 'rgba(255,236,140,0)');
      c.fillStyle = g; circ(c, x + r * 1.4, y, r * 2.6);
    }
    c.fillStyle = BASE; c.fillRect(x - r * 0.5, y - r * 0.6, r * 0.6, r * 1.2);
    c.fillStyle = on ? LAMP : DIM; circ(c, x + r * 1.1, y, r);
    c.fillStyle = 'rgba(255,255,255,0.55)'; circ(c, x + r * 0.8, y - r * 0.35, r * 0.28);
  }
  /* which inputs a gate has, and what it gives for them */
  function out(k, ins) {
    var a = !!ins[0], b = !!ins[1];
    if (k === 'and') return a && b;
    if (k === 'orr') return a || b;
    if (k === 'not') return !a;
    return a !== b;
  }
  var WORD = { and: 'AND', orr: 'OR', not: 'NOT', xor: 'XOR' };
  /* a whole little circuit in an 84 by 62 space from (x, y), s times as
     big: its switches on the left, wires to the gate's box in the middle
     and a wire on to its lamp on the right; live wires glow gold */
  function circuit(c, k, x, y, s, ins) {
    var one = k === 'not', o = out(k, ins), ys = one ? [31] : [17, 45];
    c.save(); c.translate(x, y); c.scale(s, s);
    c.lineCap = 'round'; c.lineJoin = 'round';
    ys.forEach(function (yy, i) {
      nib(c, ins[i] ? LIVE : WIRE, 2.4); sline(c, 20, yy, 24, yy);
      toggle(c, 3, yy - 5, 17, 10, !!ins[i]);
    });
    nib(c, o ? LIVE : WIRE, 2.4); sline(c, 64, 31, 69, 31);
    c.fillStyle = '#ffffff'; rbox(c, 24, one ? 18 : 9, 40, one ? 26 : 44, 4); c.fill();
    nib(c, INK, 1.6); rbox(c, 24, one ? 18 : 9, 40, one ? 26 : 44, 4); c.stroke();
    c.restore();
    /* the gate's word, kept at 15 pixels or more */
    words(c, WORD[k], x + 44 * s, y + 31.5 * s, Math.max(15, 15 * s * 0.92), INK);
    c.save(); c.translate(x, y); c.scale(s, s);
    lamp(c, 70, 31, 5.2, o);
    c.restore();
  }
  /* a NOT gate's own symbol: a triangle pointing right, with a little
     round bubble at its tip */
  function notSymbol(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); c.lineCap = 'round'; c.lineJoin = 'round';
    nib(c, WIRE, 2.4); sline(c, -30, 0, -14, 0); sline(c, 22, 0, 32, 0);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-14, -14); c.lineTo(12, 0); c.lineTo(-14, 14); c.closePath(); c.fill();
    nib(c, INK, 2); c.stroke();
    c.fillStyle = '#ffffff'; circ(c, 16.5, 0, 4.5); nib(c, INK, 2); c.beginPath(); c.arc(16.5, 0, 4.5, 0, TAU); c.stroke();
    c.restore();
  }
  /* a sum in binary, 1 + 1 = 10, set out in columns, with one digit of
     its answer marked: 'carry' for the 1, 'sum' for the 0 */
  function binarySum(c, x, y, mark) {
    var col = function (n) { return x + n * 30; };
    words(c, '1', col(1), y, 30); words(c, '+', col(0), y + 40, 30); words(c, '1', col(1), y + 40, 30);
    nib(c, INK, 3); sline(c, col(-0.4), y + 64, col(1.5), y + 64);
    var hx = mark === 'carry' ? col(0) : col(1);
    c.fillStyle = 'rgba(255,216,74,0.9)'; circ(c, hx, y + 90, 19);
    words(c, '1', col(0), y + 90, 30); words(c, '0', col(1), y + 90, 30);
    return hx;
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function bg(c) { panel(c, 18, 54, 184, 248); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    var hx;
    if (id === 'allon') {
      bg(c); circuit(c, 'and', 26, 104, 2, [1, 1]);
      tag(c, 'all must be on', 110, 282);
    } else if (id === 'made1924') {
      bg(c); circuit(c, 'and', 35, 66, 1.8, [1, 1]);
      box(c, '1924', 110, 222, 80);
      tag(c, 'made in 1924', 110, 282);
    } else if (id === 'thecarry') {
      bg(c); hx = binarySum(c, 100, 92, 'carry');
      c.fillStyle = '#ffffff'; rbox(c, 128, 224, 56, 30, 4); c.fill(); nib(c, INK, 2); rbox(c, 128, 224, 56, 30, 4); c.stroke();
      words(c, 'AND', 156, 239, 18);
      arrow(c, 136, 222, hx + 18, 196, '#e0a020');
      tag(c, 'the carry', 110, 282);
    } else if (id === 'anyone') {
      bg(c); circuit(c, 'orr', 26, 104, 2, [1, 0]);
      tag(c, 'any one will do', 110, 282);
    } else if (id === 'inclusive') {
      bg(c); circuit(c, 'orr', 26, 104, 2, [1, 1]);
      tag(c, 'inclusive', 110, 282);
    } else if (id === 'fourchip') {
      bg(c);
      var i, cx = 110, top = 74, w = 112, h = 170;
      c.fillStyle = '#c0c6cf';
      for (i = 0; i < 7; i++) { c.fillRect(cx - w / 2 - 12, top + 14 + i * 22, 12, 8); c.fillRect(cx + w / 2, top + 14 + i * 22, 12, 8); }
      c.fillStyle = '#30343c'; rbox(c, cx - w / 2, top, w, h, 6); c.fill();
      c.fillStyle = '#4a505c'; c.beginPath(); c.arc(cx, top, 10, 0, Math.PI); c.fill();
      [[cx - 26, top + 50], [cx + 26, top + 50], [cx - 26, top + 118], [cx + 26, top + 118]].forEach(function (p) {
        c.fillStyle = '#ffffff'; rbox(c, p[0] - 22, p[1] - 16, 44, 32, 4); c.fill();
        words(c, 'OR', p[0], p[1], 17);
      });
      tag(c, 'four on a chip', 110, 282);
    } else if (id === 'oneinput') {
      bg(c); circuit(c, 'not', 26, 104, 2, [0]);
      tag(c, 'just one input', 110, 282);
    } else if (id === 'inverter') {
      bg(c); circuit(c, 'not', 26, 120, 2, [1]);
      box(c, '1', 62, 100, 44); box(c, '0', 158, 100, 44);
      arrow(c, 92, 100, 124, 100, '#e0a020');
      tag(c, 'also an inverter', 110, 282);
    } else if (id === 'bubble') {
      bg(c); notSymbol(c, 104, 160, 2.6);
      arrow(c, 147, 228, 147, 188, '#e0a020');
      tag(c, 'a little bubble', 110, 282);
    } else if (id === 'differ') {
      bg(c); circuit(c, 'xor', 26, 104, 2, [1, 0]);
      tag(c, 'only if different', 110, 282);
    } else if (id === 'sumdigit') {
      bg(c); hx = binarySum(c, 100, 92, 'sum');
      c.fillStyle = '#ffffff'; rbox(c, 36, 224, 56, 30, 4); c.fill(); nib(c, INK, 2); rbox(c, 36, 224, 56, 30, 4); c.stroke();
      words(c, 'XOR', 64, 239, 18);
      arrow(c, 84, 222, hx - 16, 198, '#e0a020');
      tag(c, 'the sum digit', 110, 282);
    } else if (id === 'notboth') {
      bg(c); circuit(c, 'xor', 26, 104, 2, [1, 1]);
      tag(c, 'one but not both', 110, 282);
    }
    c.restore();
  }
  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#3a3c62';
  var IX = { and: 238, orr: 284, not: 330, xor: 376 }, IY = 86;
  var WX = { and: 222, orr: 310, not: 222, xor: 310 }, WY = { and: 140, orr: 140, not: 206, xor: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 4 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 4) + 4) % 4 / 4; }
  /* the switches at a point in a go: a gate with two inputs goes through
     off off, off on, on off and on on, a second each; a NOT gate's one
     switch flicks off, on, off, on */
  function inputsAt(k, f) {
    var n = Math.min(3, Math.floor(clamp(+f || 0, 0, 1) * 4));
    if (k === 'not') return [n % 2];
    return [[0, 0], [0, 1], [1, 0], [1, 1]][n];
  }
  /* what the gate gives for its inputs, 1 for on and 0 for off */
  function gateOut(k, ins) { return out(k, ins || []) ? 1 : 0; }
  /* how each window rests while it waits: a set of inputs that lights
     its lamp */
  var REST = { and: [1, 1], orr: [0, 1], not: [0], xor: [1, 0] };
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    panel(c, x, y, WW, WH);
    circuit(c, k, x, y, 1, lit ? inputsAt(k, beat(t)) : REST[k]);
    c.restore();
  }
  var SAY = { and: 'all on, then it lights', orr: 'one on is enough', not: 'it flips the input', xor: 'on when they differ' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-logicgates', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 0.6;
      KINDS.forEach(function (K) { windowArt(e2, K.id, WX[K.id], WY[K.id], 0, false); });
      e2.globalAlpha = 1;
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1);
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    windowArt(c, k, WX[k], WY[k], t, true);
    nib(c, GOLD, 3); c.strokeRect(WX[k] - 1.5, WY[k] - 1.5, WW + 3, WH + 3);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f6f4ea'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }

  /* the key at the side: a little picture of each, two switches (or one)
     and a lamp, set the way that shows what the gate does */
  var SIGN = { and: [1, 1], orr: [1, 0], not: [0], xor: [1, 1] };
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.lineCap = 'round'; c.lineJoin = 'round';
    panel(c, x - 15, y - 15, 30, 30);
    var ins = SIGN[k], ys = ins.length === 1 ? [y] : [y - 5, y + 5];
    ys.forEach(function (yy, i) { nib(c, ins[i] ? LIVE : WIRE, 1.6); sline(c, x - 4, yy, x + 1, y); toggle(c, x - 13, yy - 3, 10, 6, !!ins[i]); });
    lamp(c, x + 3, y, 4, out(k, ins));
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which gate is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'short', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.LogicGates = GG.dr.kit('logicgates', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.inputsAt = inputsAt; SET.gateOut = gateOut;
  GG.pickTable(SET, {
    key: 'logicgates', pre: 'xw', per: PER_DAY, order: order, qs: QS, facts: GG.LOGICGATES_FACTS, next: 'nextCard',
    intro: 'AND, OR, NOT and XOR are four kinds of logic gate, which turn inputs that are on or off into one output.',
    q: 'Which gate is it?',
    run: 'Off to find out\u2026', more: 'And a question about logic gates:',
    at: 'the logic gates board'
  });
  GG.tableBase(SET, { label: ['LOGIC GATES', 'logic gates board'], prompt: ['Tap to look at the logic gates', 'Tap to look at today\u2019s logic gates cards'], spot: [368, -1180, -300, 14, true, 2], key: 'logicgates', pre: 'xw', hint: 'Near here there is a logic gates board. Is each card about an AND gate, an OR gate, a NOT gate or an XOR gate?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a lit lamp on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.lineCap = 'round'; c.lineJoin = 'round';
      panel(c, -15, -47, 30, 28);
      toggle(c, -13, -39, 11, 7, true); toggle(c, -13, -29, 11, 7, true);
      nib(c, LIVE, 1.6); sline(c, -2, -35.5, 2, -33); sline(c, -2, -25.5, 2, -33);
      lamp(c, 4, -33, 4, true);
    }], draw: ['xw-stage', GG.dr.scene(SET, 'screen-logicgates', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
