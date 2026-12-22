/* Guin's Garden - v1.209: Epidermis, dermis or fat layer?

   A skin model on a stand: a block of skin cut open to show its three
   layers. Each day three cards come up, one at a time, out of twelve
   things skin does: the top layer, skin colour, new skin and keeping germs
   out; sweat, hair roots, feeling touch and stretchy skin; keeping warm, a
   soft cushion, holding on to the muscles and the bottom layer. She says
   which layer does it: the epidermis, the dermis or the fat layer (the
   hypodermis). Then, in the cut-away block, that layer lights up and the
   thing happens: new cells rise, a drop of sweat climbs to a pore, a spark
   runs up a nerve, a ball presses on the skin and the fat cushions it.
   Every fact was checked (December 2026):
   - Nemours KidsHealth, "Your Skin": skin is our largest organ; the
     epidermis is the upper layer, tough and protective, thin in some
     areas and thick in others, with layers of cells that constantly flake
     off and are renewed, completely replaced about every 28 days; keratin
     in the outer layer helps make a protective barrier; the more melanin
     the body makes, the darker the skin; the dermis is where the blood
     vessels, nerve endings, sweat glands and hair follicles are, and its
     two kinds of fibre, collagen and elastin, help skin stretch and stay
     firm; the subcutaneous layer has cells that store fat, helps hold in
     body heat and helps protect the body from hits and other injuries;
     skin helps control body temperature through sweating when we are hot.
   - Cleveland Clinic, "Skin: Layers, Structure and Function": the
     epidermis is the top layer, the dermis the middle layer and the
     hypodermis the bottom or fatty layer; the epidermis keeps bacteria and
     germs from entering the body, continually makes new skin cells and
     contains melanin, the pigment that gives skin its colour; the dermis
     makes up 90% of skin's thickness; nerves in the dermis tell you when
     something is too hot to touch, itchy or super soft; the roots of hair
     follicles attach to the dermis; sweat glands in the dermis release
     sweat through skin pores; the hypodermis connects the layers of skin
     to muscles and bones, and its fat protects muscles and bones from
     injuries when you fall.
   - Cleveland Clinic, "Epidermis": melanocytes in its deepest layer make
     melanin; the epidermis is thickest on the soles of the feet and the
     palms of the hands, up to 1.5 mm, and about 0.05 mm thick on the
     eyelids.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.skinlayers = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(60,28,30,0.78)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell, poly = GG.dr.poly;
  var TAU = Math.PI * 2;
  var WAIT = 4125;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'epi', name: 'Epidermis', short: 'Epidermis', secret: 'The top layer' },
    { id: 'derm', name: 'Dermis', short: 'Dermis', secret: 'The middle layer' },
    { id: 'fat', name: 'Fat layer', short: 'Fat layer', secret: 'The bottom layer' }
  ];
  var CARDS = [
    { id: 'top', k: 'epi', name: 'The top layer', ask: 'The tough top layer of your skin, the part you can see and touch.',
      says: 'Epidermis! The epidermis is the tough top layer of your skin.' },
    { id: 'colour', k: 'epi', name: 'Skin colour', ask: 'Cells here make melanin, which gives your skin its colour.',
      says: 'Epidermis! Cells deep in the epidermis make melanin. The more melanin, the darker the skin.' },
    { id: 'newskin', k: 'epi', name: 'New skin', ask: 'Cells here keep making new skin, so the whole top layer is replaced about every 28 days.',
      says: 'Epidermis! Its old cells flake off and new ones take their place, about every 28 days.' },
    { id: 'germs', k: 'epi', name: 'Keeping germs out', ask: 'A tough wall that keeps germs and bacteria out of your body.',
      says: 'Epidermis! The epidermis keeps germs from getting into your body and blood.' },
    { id: 'sweat', k: 'derm', name: 'Sweat', ask: 'Glands here let out sweat through tiny pores when you are hot.',
      says: 'Dermis! Sweat glands in the dermis let out sweat through pores, which helps you cool down.' },
    { id: 'hair', k: 'derm', name: 'Hair roots', ask: 'The roots of your hairs are attached in this layer.',
      says: 'Dermis! The roots of your hairs are attached to the dermis.' },
    { id: 'feel', k: 'derm', name: 'Feeling touch', ask: 'Nerves here tell you when something is too hot to touch, itchy or super soft.',
      says: 'Dermis! Nerves in the dermis tell you what you are touching.' },
    { id: 'stretch', k: 'derm', name: 'Stretchy skin', ask: 'Fibres called collagen and elastin here help your skin stretch and stay firm.',
      says: 'Dermis! Collagen and elastin in the dermis help your skin stretch and stay firm.' },
    { id: 'warm', k: 'fat', name: 'Keeping warm', ask: 'This layer helps hold in your body heat.',
      says: 'Fat layer! The fat layer, the hypodermis, helps hold in your body heat.' },
    { id: 'cushion', k: 'fat', name: 'A soft cushion', ask: 'Its fat protects your muscles and bones when you fall over.',
      says: 'Fat layer! Its fat is a cushion that protects your muscles and bones when you fall.' },
    { id: 'connect', k: 'fat', name: 'Holding on', ask: 'It joins your skin to the muscles and bones underneath.',
      says: 'Fat layer! The hypodermis connects your skin to your muscles and bones.' },
    { id: 'bottom', k: 'fat', name: 'The bottom layer', ask: 'The deepest layer of your skin, with cells that store fat.',
      says: 'Fat layer! The hypodermis is the bottom layer of your skin.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'join', q: 'Which layer joins your skin to your muscles and bones?',
      opts: ['The fat layer', 'The epidermis', 'Your hair'], right: 0,
      why: 'The hypodermis, the fat layer, connects your skin to your muscles and bones.' },
    { id: 'thick', q: 'Which layer makes up most of your skin\u2019s thickness?',
      opts: ['Dermis', 'Epidermis', 'Fat layer'], right: 0,
      why: 'The dermis makes up about 90 per cent of your skin\u2019s thickness.' },
    { id: 'eyelid', q: 'Where is the top layer of skin thinnest?',
      opts: ['On your eyelids', 'On the soles of your feet', 'On your palms'], right: 0,
      why: 'The epidermis is thinnest on your eyelids, and thickest on the soles of your feet and the palms of your hands.' },
    { id: 'organ', q: 'What is the largest organ of your body?',
      opts: ['Your skin', 'Your brain', 'Your heart'], right: 0,
      why: 'Your skin is your largest organ.' },
    { id: 'colour', q: 'What gives skin its colour?',
      opts: ['Melanin', 'Sweat', 'Collagen'], right: 0,
      why: 'Melanin, made by cells in the epidermis, gives skin its colour. The more melanin, the darker the skin.' },
    { id: 'sweat', q: 'Why do you sweat when you are hot?',
      opts: ['To help cool your body down', 'To grow new skin', 'To make your hair grow'], right: 0,
      why: 'Sweating helps control your body temperature when you are hot.' },
    { id: 'firm', q: 'What helps your skin stretch and stay firm?',
      opts: ['Collagen and elastin', 'Melanin', 'Sweat'], right: 0,
      why: 'Two kinds of fibre in the dermis, collagen and elastin, help skin stretch and stay firm.' },
    { id: 'nerves', q: 'Which layer has the nerves that feel hot, itchy or soft?',
      opts: ['Dermis', 'Epidermis', 'Fat layer'], right: 0,
      why: 'Nerves in the dermis tell you when something is too hot to touch, itchy or super soft.' }
  ];
  GG.SKIN_LAYER_FACTS = [
    'Your skin is your largest organ. It has three layers: the epidermis on top, the dermis in the middle and the hypodermis, the fat layer, at the bottom.',
    'The epidermis is the tough top layer. It keeps germs out of your body.',
    'The epidermis keeps making new skin cells. Its cells are all replaced about every 28 days.',
    'Cells deep in the epidermis make melanin, which gives skin its colour. The more melanin, the darker the skin.',
    'The epidermis is thinnest on your eyelids and thickest on the palms of your hands and the soles of your feet.',
    'The dermis makes up about 90 per cent of your skin\u2019s thickness.',
    'The dermis holds blood vessels, nerve endings, sweat glands and the roots of your hairs.',
    'Nerves in the dermis tell you when something is too hot to touch, itchy or super soft.',
    'Sweat glands in the dermis let out sweat through tiny pores, which helps keep you cool when you are hot.',
    'Two kinds of fibre in the dermis, collagen and elastin, help skin stretch and stay firm.',
    'The hypodermis, the fat layer, helps hold in body heat and protects your muscles and bones when you fall.',
    'The hypodermis connects your skin to the muscles and bones underneath.'
  ];
  var cardOf = GG.dr.finder(CARDS);
  var kindOf = GG.dr.finder(KINDS, true);
  function order() { return GG.dr.dayPick('skinlayers', CARDS, PER_DAY, 'k'); }

  /* ---------- the block of skin ---------- */
  var L = 10, R = 410, TOP = 40, BOT = 336;
  var GLOW = '#ffd84a';
  var BX0 = 24, BX1 = 396;
  /* each layer's top and bottom */
  var LAY = { epi: [112, 140], derm: [140, 232], fat: [232, 300] };
  var MUS = [300, 330];
  var EPI = '#f0c4a0', DERM = '#f2a49a', FATC = '#f6dc8e', MUSC = '#a8404a';
  var HAIRX = 104, SWX = 230, NX = 318;
  /* the fat cells: x, y, r */
  var FATS = [];
  (function () { for (var row = 0; row < 3; row++) for (var i = 0; i < 12; i++) FATS.push([BX0 + 18 + i * 31 + (row % 2) * 15, 246 + row * 21, 11 + ((i + row) % 3)]); })();
  function wavy(c, x0, x1, y, a, f) {
    c.beginPath(); c.moveTo(x0, y);
    for (var x = x0; x <= x1; x += 6) c.lineTo(x, y + Math.sin(x * f) * a);
    c.stroke();
  }
  /* the still parts, painted once: the air, the block with its layers and
     everything in them */
  function paintBack(c) {
    var g = c.createLinearGradient(0, TOP, 0, 112), i;
    g.addColorStop(0, '#dceaf4'); g.addColorStop(1, '#f2f6f8');
    c.fillStyle = g; c.fillRect(L, TOP, R - L, BOT - TOP);
    rect(c, MUSC, BX0, MUS[0], BX1 - BX0, MUS[1] - MUS[0]);
    nib(c, 'rgba(255,255,255,0.18)', 2);
    for (i = 0; i < 9; i++) sline(c, BX0 + 6, MUS[0] + 4 + i * 3, BX1 - 6, MUS[0] + 4 + i * 3);
    rect(c, FATC, BX0, LAY.fat[0], BX1 - BX0, LAY.fat[1] - LAY.fat[0]);
    c.save(); c.beginPath(); c.rect(BX0, LAY.fat[0], BX1 - BX0, LAY.fat[1] - LAY.fat[0]); c.clip();
    for (i = 0; i < FATS.length; i++) { var f = FATS[i]; c.fillStyle = '#fbe9b4'; circ(c, f[0], f[1], f[2]); nib(c, '#d8b45a', 1.5); c.beginPath(); c.arc(f[0], f[1], f[2], 0, TAU); c.stroke(); }
    c.restore();
    rect(c, DERM, BX0, LAY.derm[0], BX1 - BX0, LAY.derm[1] - LAY.derm[0]);
    /* collagen fibres */
    nib(c, 'rgba(255,240,240,0.55)', 1.5);
    for (i = 0; i < 6; i++) wavy(c, BX0 + 4, BX1 - 4, 152 + i * 14, 3, 0.09 + i * 0.01);
    /* blood vessels: a red and a blue loop */
    nib(c, '#c8303a', 4); wavy(c, BX0 + 4, BX1 - 4, 214, 5, 0.05);
    nib(c, '#5a6ac8', 4); wavy(c, BX0 + 4, BX1 - 4, 224, 4, 0.06);
    rect(c, EPI, BX0, LAY.epi[0], BX1 - BX0, LAY.epi[1] - LAY.epi[0]);
    rect(c, '#e0a880', BX0, LAY.epi[1] - 5, BX1 - BX0, 5);
    c.fillStyle = '#8a5a3a';
    for (i = 0; i < 24; i++) circ(c, BX0 + 8 + i * 15.5, LAY.epi[1] - 3, 1.8);
    nib(c, 'rgba(150,90,60,0.35)', 1);
    for (i = 0; i < 3; i++) sline(c, BX0, 118 + i * 6, BX1, 118 + i * 6);
    /* the hair: its root down in the dermis, the shaft out into the air */
    c.fillStyle = '#e8b890'; poly(c, [HAIRX - 9, 112, HAIRX - 12, 214, HAIRX + 12, 214, HAIRX + 9, 112]);
    c.fillStyle = '#7a4a2a'; ell(c, HAIRX, 212, 12, 9);
    nib(c, '#5a3a22', 4); c.lineCap = 'round'; c.beginPath(); c.moveTo(HAIRX, 208); c.lineTo(HAIRX, 112); c.quadraticCurveTo(HAIRX + 4, 80, HAIRX + 24, 58); c.stroke();
    /* the sweat gland: a coil deep in the dermis and its duct up to a pore */
    nib(c, '#7a8ac8', 4); sline(c, SWX, 196, SWX, 112);
    nib(c, '#7a8ac8', 5); for (i = 0; i < 3; i++) { c.beginPath(); c.ellipse(SWX - 6 + i * 6, 204, 9, 6, 0, 0, TAU); c.stroke(); }
    c.fillStyle = '#5a6a9a'; ell(c, SWX, 112, 4, 2);
    /* a nerve, branching up near the top of the dermis */
    nib(c, '#e8c020', 3);
    sline(c, NX, 232, NX, 160); sline(c, NX, 168, NX - 14, 146); sline(c, NX, 168, NX + 14, 146); sline(c, NX, 182, NX + 22, 160);
    /* the surface line */
    nib(c, '#c88a6a', 2); sline(c, BX0, 112, BX1, 112);
  }
  var SD;
  function back(c) {
    var S = GG.cardStore('screen-skinlayers'), d = SD._dpr || 1;
    if (S.key !== d) {
      if (S.cv) { S.cv.width = S.cv.height = 1; }
      var cv = document.createElement('canvas');
      cv.width = Math.round((R - L) * d); cv.height = Math.round((BOT - TOP) * d);
      var x = cv.getContext('2d'); x.scale(d, d); x.translate(-L, -TOP); paintBack(x);
      S.cv = cv; S.key = d;
    }
    c.drawImage(S.cv, L, TOP, R - L, BOT - TOP);
  }

  /* a little picture in a bubble at the top left saying what the card is
     about, before and after she answers */
  var BBX = 52, BBY = 76;
  var BUB = {
    top: function (c) { c.fillStyle = '#fff'; ell(c, BBX, BBY, 18, 11); c.fillStyle = '#4a7ab0'; circ(c, BBX, BBY, 8); c.fillStyle = '#1a1a1a'; circ(c, BBX, BBY, 4); },
    colour: function (c) { var cs = ['#f6d6bc', '#c89068', '#7a4a2a']; for (var i = 0; i < 3; i++) { c.fillStyle = cs[i]; circ(c, BBX - 12 + i * 12, BBY, 8); } },
    newskin: function (c) { nib(c, '#5a8a4a', 3); c.beginPath(); c.arc(BBX, BBY, 12, 0.3, 5.6); c.stroke(); c.fillStyle = '#5a8a4a'; poly(c, [BBX + 12, BBY - 10, BBX + 18, BBY - 2, BBX + 6, BBY - 2]); },
    germs: function (c, t) { c.fillStyle = '#6ab04a'; circ(c, BBX + Math.sin(t * 3) * 3, BBY, 10); nib(c, '#6ab04a', 2); for (var i = 0; i < 8; i++) { var a = i * TAU / 8; sline(c, BBX + Math.cos(a) * 10, BBY + Math.sin(a) * 10, BBX + Math.cos(a) * 15, BBY + Math.sin(a) * 15); } },
    sweat: function (c) { c.fillStyle = '#f0b020'; circ(c, BBX - 6, BBY - 4, 9); c.fillStyle = '#6aa8e8'; poly(c, [BBX + 10, BBY - 6, BBX + 4, BBY + 6, BBX + 16, BBY + 6]); circ(c, BBX + 10, BBY + 7, 6); },
    hair: function (c) { nib(c, '#5a3a22', 3); c.lineCap = 'round'; c.beginPath(); c.moveTo(BBX - 10, BBY + 12); c.quadraticCurveTo(BBX, BBY - 4, BBX + 12, BBY - 12); c.stroke(); },
    feel: function (c) { nib(c, '#d0a020', 2); c.beginPath(); c.moveTo(BBX - 12, BBY + 10); c.quadraticCurveTo(BBX - 2, BBY - 14, BBX + 12, BBY - 12); c.quadraticCurveTo(BBX + 4, BBY + 4, BBX - 12, BBY + 10); c.stroke(); },
    stretch: function (c) { nib(c, '#c84a4a', 3); c.lineCap = 'round'; sline(c, BBX - 14, BBY, BBX + 14, BBY); sline(c, BBX - 14, BBY, BBX - 8, BBY - 6); sline(c, BBX - 14, BBY, BBX - 8, BBY + 6); sline(c, BBX + 14, BBY, BBX + 8, BBY - 6); sline(c, BBX + 14, BBY, BBX + 8, BBY + 6); },
    warm: function (c) { nib(c, '#6aa8e8', 2.5); for (var i = 0; i < 3; i++) { var a = i * Math.PI / 3; sline(c, BBX - Math.cos(a) * 13, BBY - Math.sin(a) * 13, BBX + Math.cos(a) * 13, BBY + Math.sin(a) * 13); } },
    cushion: function (c) { c.fillStyle = '#e86a4a'; circ(c, BBX, BBY - 2, 11); c.fillStyle = 'rgba(255,255,255,0.4)'; circ(c, BBX - 4, BBY - 6, 4); },
    connect: function (c) { nib(c, '#7a6a5a', 3); c.beginPath(); c.ellipse(BBX - 6, BBY, 9, 6, 0, 0, TAU); c.stroke(); c.beginPath(); c.ellipse(BBX + 6, BBY, 9, 6, 0, 0, TAU); c.stroke(); },
    bottom: function (c) { nib(c, '#7a6a5a', 3); c.lineCap = 'round'; sline(c, BBX, BBY - 12, BBX, BBY + 10); sline(c, BBX - 7, BBY + 3, BBX, BBY + 10); sline(c, BBX + 7, BBY + 3, BBX, BBY + 10); }
  };

  /* what happens in the block once she answers, for each card; e eases in */
  var ACT = {
    top: function (c, t, e) { c.fillStyle = 'rgba(255,255,255,' + (0.3 * e * (0.6 + 0.4 * Math.sin(t * 4))) + ')'; c.fillRect(BX0, 112, BX1 - BX0, 10); },
    colour: function (c, t, e) { c.fillStyle = 'rgba(90,50,24,' + e + ')'; for (var i = 0; i < 24; i++) circ(c, BX0 + 8 + i * 15.5, 137 - ((t * 6 + i * 3) % 18) * e, 2.6); },
    newskin: function (c, t, e) {
      for (var i = 0; i < 8; i++) { var f = (t * 0.35 + i / 8) % 1, x = BX0 + 30 + i * 44; c.fillStyle = 'rgba(232,170,130,' + e + ')'; ell(c, x, 136 - f * 26, 8, 3.5); }
      c.fillStyle = 'rgba(255,240,224,' + (0.9 * e) + ')';
      for (var j = 0; j < 4; j++) { var g = (t * 0.5 + j / 4) % 1; ell(c, BX0 + 60 + j * 90 + g * 10, 110 - g * 40, 6, 2); }
    },
    germs: function (c, t, e) {
      for (var i = 0; i < 5; i++) {
        var ph = (t * 0.8 + i * 0.2) % 1, x = BX0 + 60 + i * 64, y = 60 + Math.abs(Math.sin(ph * Math.PI)) * 46;
        c.fillStyle = 'rgba(100,170,70,' + e + ')'; circ(c, x, y, 6);
      }
    },
    sweat: function (c, t, e) {
      var f = clamp(t / 2, 0, 1);
      c.fillStyle = 'rgba(106,168,232,' + e + ')';
      if (f < 1) circ(c, SWX, 196 - 84 * f, 5);
      else { var s = clamp((t - 2) * 3, 0, 1); poly(c, [SWX, 112 - 18 * s, SWX - 7 * s, 106, SWX + 7 * s, 106]); circ(c, SWX, 106, 7 * s); }
    },
    hair: function (c, t, e) { nib(c, 'rgba(255,216,74,' + e + ')', 3); c.beginPath(); c.arc(HAIRX, 210, 18 + Math.sin(t * 4) * 2, 0, TAU); c.stroke(); },
    feel: function (c, t, e) {
      var f = (t * 0.7) % 1, y = 232 - 70 * f;
      c.fillStyle = 'rgba(255,240,120,' + e + ')'; circ(c, NX, y, 6);
      c.fillStyle = 'rgba(255,216,74,' + (0.5 * e) + ')'; circ(c, NX, 146, 10 + Math.sin(t * 6) * 3);
    },
    stretch: function (c, t, e) {
      nib(c, 'rgba(255,255,255,' + (0.8 * e) + ')', 2.5);
      for (var i = 0; i < 6; i++) wavy(c, BX0 + 4, BX1 - 4, 152 + i * 14, 3 + 3 * Math.sin(t * 2.5) * e, 0.09 + i * 0.01);
    },
    warm: function (c, t, e) {
      nib(c, 'rgba(232,80,40,' + e + ')', 3); c.lineCap = 'round';
      for (var i = 0; i < 5; i++) { var x = BX0 + 40 + i * 76, b = Math.abs(Math.sin(t * 2 + i)) * 14; sline(c, x, 294, x, 254 - b); sline(c, x - 6, 260 - b, x, 254 - b); sline(c, x + 6, 260 - b, x, 254 - b); }
    },
    cushion: function (c, t, e) {
      var p = Math.abs(Math.sin(t * 1.6)), y = 70 + 30 * p;
      c.fillStyle = 'rgba(232,106,74,' + e + ')'; circ(c, 200, y, 16);
      c.fillStyle = 'rgba(255,216,74,' + (0.35 * e * p) + ')'; c.fillRect(BX0, LAY.fat[0], BX1 - BX0, LAY.fat[1] - LAY.fat[0]);
    },
    connect: function (c, t, e) {
      nib(c, 'rgba(255,216,74,' + e + ')', 2.5);
      for (var i = 0; i < 8; i++) { var x = BX0 + 24 + i * 46; sline(c, x, 236, x + 8 * Math.sin(t * 2 + i), 314); }
    },
    bottom: function (c, t, e) { nib(c, 'rgba(255,216,74,' + e + ')', 2); for (var i = 0; i < FATS.length; i += 2) { var f = FATS[i]; c.beginPath(); c.arc(f[0], f[1], f[2] + 1.5 * Math.sin(t * 3 + i), 0, TAU); c.stroke(); } }
  };

  /* draws a card's picture; t is the time into the run (0 before) */
  function scene(c, C, t, play) {
    GG.dr.frame(c, '#3a1e22', '#e8d4d0', true);
    back(c);
    var e = play ? ease(clamp((t - 0.3) / 1.2, 0, 1)) : 0, k, y;
    c.fillStyle = 'rgba(255,255,255,0.85)'; circ(c, BBX, BBY, 26);
    nib(c, '#c8a8a0', 2); c.beginPath(); c.arc(BBX, BBY, 26, 0, TAU); c.stroke();
    BUB[C.id](c, play ? t : 0.8);
    if (play && e > 0) {
      for (k in LAY) if (k !== C.k) { y = LAY[k]; c.fillStyle = 'rgba(40,20,24,' + (0.4 * e) + ')'; c.fillRect(BX0, y[0], BX1 - BX0, y[1] - y[0]); }
      y = LAY[C.k];
      nib(c, GLOW, 3); c.globalAlpha = e; c.strokeRect(BX0 + 1.5, y[0] + 1.5, BX1 - BX0 - 3, y[1] - y[0] - 3); c.globalAlpha = 1;
      ACT[C.id](c, t, e);
      c.save(); c.globalAlpha = clamp((t - 1.4) / 0.6, 0, 1);
      label(c, kindOf(C.k).name.toLowerCase(), C.k === 'epi' ? 300 : C.k === 'derm' ? 166 : 210, C.k === 'epi' ? 92 : C.k === 'derm' ? 184 : 266);
      c.restore();
    }
    c.restore();
  }

  /* the key at the side: each layer lit in a little block */
  function icon(c, id, x, y) {
    c.save();
    rect(c, EPI, x - 16, y - 16, 32, 7); rect(c, DERM, x - 16, y - 9, 32, 14); rect(c, FATC, x - 16, y + 5, 32, 11);
    var r = id === 'epi' ? [y - 16, 7] : id === 'derm' ? [y - 9, 14] : [y + 5, 11];
    nib(c, '#c84a20', 2.5); c.strokeRect(x - 16, r[0], 32, r[1]);
    c.restore();
  }
  function effect(c, C, f) {
    GG.dr.keyPanel(c, f, 'Which layer of skin?', kindOf(C.k).secret, function (e) { GG.dr.keyRows(c, e, KINDS, C.k, icon, 428, 160, 452, 528, 110); });
  }

  /* ------------------------------------------------------------------ */
  SD = GG.SkinLayers = {
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 136, -1180, 300, 5, true, 2); },
    labelOf: function () { return ['SKIN', 'skin model']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to find each job\u2019s layer of skin' : 'Tap to look at today\u2019s skin cards';
    },

    /* ---------- in the world ---------- */
    /* a skin model on a stand: a block of skin cut open to show its
       three layers, with a hair. Painted once */
    sprite: function () {
      return GG.dr.sprite(this, 50, 54, function (c) {
        GG.dr.stand(c);
        c.fillStyle = '#f0c4a0'; c.fillRect(-16, -38, 32, 5);
        c.fillStyle = '#f2a49a'; c.fillRect(-16, -33, 32, 12);
        c.fillStyle = '#f6dc8e'; c.fillRect(-16, -21, 32, 9);
        GG.dr.nib(c, '#5a3a22', 1.5); c.beginPath(); c.moveTo(-6, -26); c.lineTo(-6, -38); c.lineTo(-2, -44); c.stroke();
        GG.dr.nib(c, '#e8c020', 1.2); c.beginPath(); c.moveTo(8, -12); c.lineTo(8, -30); c.stroke();
      });
    },
    draw: function () { GG.dr.cardDraw(this, 'sd-stage', scene, effect, cardOf, order, kindOf, RUN, HOLD, 508, true); }
  };
  GG.pickTable(SD, {
    key: 'skinlayers', pre: 'sd', per: PER_DAY, order: order, qs: QS, facts: GG.SKIN_LAYER_FACTS, next: 'nextCard',
    ask: function (n, T) {
      return (n === 1 ? 'Your skin has three layers: the epidermis on top, the dermis in the middle and the fat layer, called the hypodermis, at the bottom. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Which layer is it: the epidermis, the dermis or the fat layer?';
    },
    run: 'Watch the skin\u2026', more: 'And a question about skin:',
    at: 'the skin model'
  });
  GG.tableBase(SD, { key: 'skinlayers', pre: 'sd', hint: 'Near here there is a skin model. Which layer of skin does each job?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
