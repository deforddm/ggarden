/* Guin's Garden - v1.398: Hair, nail, eyelash or eyebrow?

   A hair and nails board, four things that grow from your skin: on the
   left of the card, a picture of something about one of them: the hair
   on your head (about 90,000 to 150,000 grow on a head; while it is
   growing, each gets about 1 centimetre longer a month, for three to five
   years; two pigments colour it), a nail (fingernails grow up to four
   times faster than toenails; at its base is a whitish crescent, the
   lunula, from the Latin for little moon; it is flatter than a claw), an
   eyelash (90 to 160 on an upper eyelid; they grow to about a third of
   the width of the eye; the edge of the eyelid is so sensitive that a
   touch on a lash makes you blink) or an eyebrow (they help keep sweat
   and rain from running into the eyes; a quick lift of both, for about a
   fifth of a second, says hello to someone you know; lifted high, they
   show surprise); on the right, four little windows, where the card's one
   lights up in gold and comes to life: hair grows longer, a nail grows
   out from its base, an eye blinks when a speck of dust touches its
   lashes, and a face flashes its eyebrows hello. Each day three cards
   come up, one at a time, out of twelve, and she says which it is. The
   body boards have bones, muscles, the skin's layers and the senses, but
   none on hair and nails.
   Checked (December 2026):
   - Wikipedia, Human hair growth: hair grows from a follicle in the skin;
     in its growing phase, which can last three to five years, it grows
     about 1 cm a month; the resting phase lasts about three months; the
     number of hairs on the head depends on the hair's colour: about
     150,000 for blond, 110,000 for brown, 100,000 for black and 90,000
     for red; a scalp sheds 50 to 100 hairs a day.
   - Wikipedia, Hair: all natural hair colours come from two pigments,
     eumelanin, the main one in brown and black hair, and pheomelanin,
     the main one in red hair; the only living part of a hair is in the
     follicle, and the hair shaft you can see has no life activity; head
     hair keeps the head warm and cool and protects it from the sun's
     ultraviolet light; each hair has a cuticle, a cortex and sometimes a
     medulla; human hairs are 0.017 to 0.18 millimetres across.
   - Wikipedia, Nail (anatomy): fingernails and toenails are made of a
     tough protein called alpha-keratin; fingernails grow about 3.5 mm a
     month, and toenails about half as fast; fingernails grow up to four
     times faster than toenails; the index finger's nail grows faster than
     the little finger's; claws, hooves and talons are its cousins, but a
     nail is flatter and less curved than a claw, and does not reach far
     past the tip; it protects the fingertip and pushes back when the
     fingertip touches something.
   - Wikipedia, Lunula (anatomy): the crescent-shaped whitish area at the
     base of a nail, from the Latin for little moon; most noticeable on
     the thumb.
   - Wikipedia, Eyelash: eyelashes protect the eye from dust and small
     bits; the edge of the eyelid is among the most sensitive parts of the
     body, so a touch on a lash makes you blink; 90 to 160 grow on an
     upper eyelid and 75 to 80 on a lower one; upper lashes are usually 7
     to 8 mm long and lower ones 5 to 6 mm, about a third of the width of
     the eye, and longer or shorter ones work less well; camels, horses
     and cows have eyelashes too.
   - Wikipedia, Eyebrow: one idea is that its main job is to keep
     moisture, mostly sweat and rain, from running into the eyes; another
     is that eyebrows are mostly for showing feelings, such as surprise.
   - Wikipedia, Eyebrow flash: a quick raise of the eyebrows, for about a
     fifth of a second, that says you know someone and want to greet them;
     people usually flash back unless they do not know the sender.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.hairnails = { days, right (days with all three
   right), best, day, got (that day's answers: card id -> kind id), gotDay,
   q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(92,58,62,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ;
  var WAIT = 9795;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'hr', name: 'Hair', short: 'Hair', secret: 'On top of your head' },
    { id: 'nl', name: 'Nail', short: 'Nail', secret: 'Hard, on a fingertip' },
    { id: 'ls', name: 'Eyelash', short: 'Eyelash', secret: 'Lines your eyelids' },
    { id: 'br', name: 'Eyebrow', short: 'Eyebrow', secret: 'Above your eyes' }
  ];
  var CARDS = [
    { id: 'hundred', k: 'hr', name: 'About 100,000', ask: 'About 90,000 to 150,000 of them grow on a person\u2019s head.',
      says: 'Hair! Blond heads have the most, about 150,000, and red heads the fewest, about 90,000.' },
    { id: 'cmonth', k: 'hr', name: 'A centimetre a month', ask: 'While it is growing, each one gets about 1 centimetre longer every month, for three to five years.',
      says: 'Hair! Then it rests for about three months, and a new one grows in its place.' },
    { id: 'pigments', k: 'hr', name: 'Two pigments', ask: 'Two pigments colour them: one makes them brown or black, and the other makes them red.',
      says: 'Hair! The two pigments are called eumelanin and pheomelanin.' },
    { id: 'fourtimes', k: 'nl', name: 'Four times faster', ask: 'The ones on your fingers grow up to four times faster than the ones on your toes.',
      says: 'Nail! A fingernail grows about 3.5 millimetres a month.' },
    { id: 'halfmoon', k: 'nl', name: 'A white half-moon', ask: 'At its base is a whitish crescent called the lunula, from the Latin for little moon.',
      says: 'Nail! The lunula is easiest to see on your thumb.' },
    { id: 'flatclaw', k: 'nl', name: 'Flatter than a claw', ask: 'It is a hard plate on the end of a finger or toe, much flatter than a claw.',
      says: 'Nail! Claws and hooves are its cousins, made of the same tough keratin.' },
    { id: 'upto160', k: 'ls', name: 'Up to 160 on top', ask: 'About 90 to 160 grow along each upper eyelid, and about 75 to 80 along each lower one.',
      says: 'Eyelash! They keep dust and other little bits out of your eyes.' },
    { id: 'third', k: 'ls', name: 'A third of the eye', ask: 'They grow to about a third of the width of your eye, which is just right for keeping dust out.',
      says: 'Eyelash! Longer or shorter ones work less well.' },
    { id: 'blink', k: 'ls', name: 'A touch, a blink', ask: 'If something touches one, you blink, as the edge of your eyelid is one of the most sensitive parts of you.',
      says: 'Eyelash! Camels, horses and cows have them too.' },
    { id: 'rain', k: 'br', name: 'Rain runs round', ask: 'They help keep sweat and rain from running down into your eyes.',
      says: 'Eyebrow! That is one of the main ideas about what they are for.' },
    { id: 'flash', k: 'br', name: 'A quick flash', ask: 'Lifting them quickly, for about a fifth of a second, says you know someone and want to say hello.',
      says: 'Eyebrow! It is called an eyebrow flash, and people usually flash back.' },
    { id: 'surprise', k: 'br', name: 'Raised in surprise', ask: 'Lifted up high, they show that you are surprised.',
      says: 'Eyebrow! They help faces show all kinds of feelings.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'growq', q: 'While it is growing, about how fast does the hair on your head grow?',
      opts: ['About 1 centimetre a month', 'About 1 centimetre a year', 'About 1 centimetre a day'], right: 0,
      why: 'While it is growing, the hair on your head gets about 1 centimetre longer each month.' },
    { id: 'redq', q: 'Which pigment gives red hair its colour?',
      opts: ['Pheomelanin', 'Chlorophyll', 'Keratin'], right: 0,
      why: 'Pheomelanin is the main pigment in red hair. Eumelanin makes hair brown or black.' },
    { id: 'fasterq', q: 'Which grow faster, fingernails or toenails?',
      opts: ['Fingernails', 'Toenails', 'Both the same'], right: 0,
      why: 'Fingernails grow up to four times faster than toenails.' },
    { id: 'lunulaq', q: 'What is the whitish half-moon at the base of a fingernail called?',
      opts: ['The lunula', 'The cuticle', 'The pupil'], right: 0,
      why: 'It is the lunula, from the Latin for little moon. The cuticle is the thin layer of skin around the base of the nail.' },
    { id: 'howmanyq', q: 'About how many eyelashes grow along one upper eyelid?',
      opts: ['90 to 160', '5 to 10', '2,000 to 3,000'], right: 0,
      why: 'About 90 to 160 eyelashes grow along an upper eyelid, and 75 to 80 along a lower one.' },
    { id: 'touchq', q: 'What do you do when something touches your eyelashes?',
      opts: ['Blink', 'Sneeze', 'Yawn'], right: 0,
      why: 'The edge of the eyelid is very sensitive, so a touch on your eyelashes makes you blink.' },
    { id: 'jobq', q: 'What is one job your eyebrows do?',
      opts: ['Keep sweat and rain out of your eyes', 'Help you hear', 'Keep your nose warm'], right: 0,
      why: 'Eyebrows help keep sweat and rain from running down into your eyes.' },
    { id: 'flashq', q: 'What does a quick eyebrow flash usually say?',
      opts: ['Hello, I know you', 'Please be quiet', 'Time to go'], right: 0,
      why: 'A quick eyebrow flash says you know someone and want to say hello.' }
  ];
  GG.HAIRNAILS_FACTS = [
    'A head of black hair has about 100,000 hairs, a brown one about 110,000, a blond one about 150,000 and a red one about 90,000.',
    'Each hair on your head grows for three to five years, about 1 centimetre a month. Then it rests for about three months, and a new hair grows in its place.',
    'A hair grows from a tiny pocket in the skin called a follicle. The part you can see is called the shaft, and only the part in the follicle is living.',
    'Two pigments give hair its colour: eumelanin makes it brown or black, and pheomelanin makes it red.',
    'The hair on your head helps keep it warm, lets it cool down, and shades it from the sun.',
    'Fingernails and toenails are made of a tough protein called keratin. Hair is made of keratin too.',
    'Fingernails grow about 3.5 millimetres a month, and toenails about half as fast.',
    'The nail on your index finger grows faster than the nail on your little finger.',
    'The whitish half-moon at the base of a nail is called the lunula. It is easiest to see on the thumb.',
    'About 90 to 160 eyelashes grow along an upper eyelid, and 75 to 80 along a lower one. Upper ones are usually 7 to 8 millimetres long.',
    'Lower eyelashes are shorter than upper ones, usually 5 to 6 millimetres long.',
    'A quick lift of the eyebrows, for about a fifth of a second, is called an eyebrow flash. It says hello to someone you know, and people usually flash back.'
  ];

  /* ---------- drawing helpers ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a', INK = '#2e3440';
  var SKIN = '#f2c8a4', SKIND = '#d89c78', NAIL = '#f6d4cc', NAILD = '#e0aaa0', LUNA = '#fbf0ea', HAIR = '#6a4428', HAIRD = '#4a2e1a', BROW = '#5a3a22';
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
  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function words(c, txt, x, y, size, col) {
    c.font = '800 ' + (size || 18) + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = col || INK; c.fillText(txt, x, y);
  }
  function box(c, txt, x, y, w) { c.fillStyle = '#ffffff'; c.fillRect(x - w / 2, y - 15, w, 30); words(c, txt, x, y, 18, INK); }
  /* an eye, s wide, its middle at (x,y): o.shut 0 open to 1 closed; o.up and o.down how many lashes; o.len lash length (in eye widths); o.look the iris colour */
  function eye(c, x, y, s, o) {
    o = o || {};
    var w = s / 2, h = s * 0.3, shut = clamp(o.shut || 0, 0, 1), cu = y - 2 * h + shut * 3.8 * h, cl = y + 1.8 * h;
    c.save();
    /* the white of the eye, between the lids; as it shuts, the upper lid comes down to the lower one */
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, cu, x + w, y); c.quadraticCurveTo(x, cl, x - w, y); c.closePath();
    c.fillStyle = '#ffffff'; c.fill();
    c.save(); c.clip();
    c.fillStyle = o.look || '#5a8ac8'; circ(c, x, y + h * 0.1, h * 0.95); c.fillStyle = '#1e2026'; circ(c, x, y + h * 0.1, h * 0.45);
    c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, x + h * 0.3, y - h * 0.25, h * 0.2);
    c.restore();
    /* the lids */
    nib(c, '#3a2a22', Math.max(1, s * 0.035));
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, cu, x + w, y); c.stroke();
    nib(c, 'rgba(90,60,50,0.5)', Math.max(0.8, s * 0.02));
    c.beginPath(); c.moveTo(x - w, y); c.quadraticCurveTo(x, cl, x + w, y); c.stroke();
    /* the lashes: along the upper lid, curling up, and pointing down once it shuts; fewer and shorter along the lower one */
    var up = o.up == null ? 9 : o.up, dn = o.down == null ? 5 : o.down, L = s * (o.len || 0.32), flip = 1 - 1.7 * shut, i;
    nib(c, '#2a1e18', Math.max(1, s * 0.022));
    for (i = 0; i < up; i++) {
      var u = (i + 0.5) / up, px = x - w + u * 2 * w, py = y + 2 * u * (1 - u) * (cu - y), ang = -Math.PI / 2 + (u - 0.5) * 1.6, k = L * (0.75 + 0.5 * Math.sin(u * Math.PI)) * 0.55;
      var lx = Math.cos(ang) * k, ly = Math.sin(ang) * k * flip;
      c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + lx * 0.5, py + ly * 1.1, px + lx * 1.2, py + ly * 0.9); c.stroke();
    }
    for (i = 0; i < dn; i++) {
      var v = 0.1 + 0.8 * (i + 0.5) / dn, qx = x - w + v * 2 * w, qy = y + 2 * v * (1 - v) * (cl - y), a2 = Math.PI / 2 + (v - 0.5) * 1.2;
      c.beginPath(); c.moveTo(qx, qy); c.lineTo(qx + Math.cos(a2) * L * 0.28, qy + Math.sin(a2) * L * 0.28); c.stroke();
    }
    c.restore();
  }
  /* an eyebrow over an eye whose middle is at (x,y), s wide, lifted by lift (in pixels) */
  function brow(c, x, y, s, lift, col) {
    nib(c, col || BROW, Math.max(2, s * 0.13));
    c.beginPath(); c.moveTo(x - s * 0.5, y - s * 0.38 - lift * 0.7); c.quadraticCurveTo(x - s * 0.05, y - s * 0.62 - lift * 1.1, x + s * 0.55, y - s * 0.44 - lift); c.stroke();
  }
  /* a face, its middle at (x,y), r its half-width: o.hair (length below the ears, in r), o.hairCol, o.lift (eyebrows up, 0 to 1), o.shut (eyes, 0 to 1), o.mouth ('smile' or 'o'), o.face (skin) */
  function face(c, x, y, r, o) {
    o = o || {};
    var hc = o.hairCol || HAIR, len = o.hair == null ? 0.6 : o.hair;
    /* hair behind the face */
    c.fillStyle = hc;
    c.beginPath(); c.moveTo(x - r * 1.12, y - r * 0.2); c.lineTo(x - r * 1.1, y + r * (0.3 + len)); c.quadraticCurveTo(x, y + r * (0.45 + len), x + r * 1.1, y + r * (0.3 + len)); c.lineTo(x + r * 1.12, y - r * 0.2); c.closePath(); c.fill();
    /* the face */
    c.fillStyle = o.face || SKIN; ell(c, x, y + r * 0.08, r * 0.92, r * 1.05);
    c.fillStyle = 'rgba(232,120,120,0.28)'; circ(c, x - r * 0.52, y + r * 0.42, r * 0.17); circ(c, x + r * 0.52, y + r * 0.42, r * 0.17);
    /* hair on top, with a fringe */
    c.fillStyle = hc;
    c.beginPath(); c.moveTo(x - r * 1.12, y - r * 0.05); c.quadraticCurveTo(x - r * 1.15, y - r * 1.25, x, y - r * 1.2); c.quadraticCurveTo(x + r * 1.15, y - r * 1.25, x + r * 1.12, y - r * 0.05);
    c.quadraticCurveTo(x + r * 0.9, y - r * 0.55, x + r * 0.35, y - r * 0.58); c.quadraticCurveTo(x - r * 0.4, y - r * 0.5, x - r * 0.95, y - r * 0.4); c.closePath(); c.fill();
    var lift = (o.lift || 0) * r * 0.22, es = r * 0.5;
    eye(c, x - r * 0.4, y + r * 0.08, es, { shut: o.shut, up: 7, down: 0, len: 0.4 });
    eye(c, x + r * 0.4, y + r * 0.08, es, { shut: o.shut, up: 7, down: 0, len: 0.4 });
    c.save(); c.translate(x - r * 0.4, 0); c.scale(-1, 1); brow(c, 0, y + r * 0.08, es, lift, o.browCol); c.restore();
    brow(c, x + r * 0.4, y + r * 0.08, es, lift, o.browCol);
    nib(c, '#a8584a', Math.max(1.5, r * 0.07));
    if (o.mouth === 'o') { c.fillStyle = '#a8584a'; ell(c, x, y + r * 0.65, r * 0.1, r * 0.14); }
    else { c.beginPath(); c.arc(x, y + r * 0.5, r * 0.24, 0.25 * Math.PI, 0.75 * Math.PI); c.stroke(); }
  }
  /* a fingertip pointing up, w wide, its nail's base at (x,y): o.grow how far the white tip reaches past the end (0 to 1), o.moon shows the lunula, o.toe a shorter, rounder toe */
  function finger(c, x, y, w, o) {
    o = o || {};
    var h = w * (o.toe ? 1.1 : 2.2), nw = w * 0.36, nh = w * (o.toe ? 0.5 : 0.62), top = y - nh, g = o.grow || 0;
    c.fillStyle = o.skin || SKIN;
    c.beginPath(); c.moveTo(x - w / 2, y + h); c.lineTo(x - w / 2, top + w * 0.25); c.quadraticCurveTo(x - w / 2, top - w * 0.2, x, top - w * 0.22); c.quadraticCurveTo(x + w / 2, top - w * 0.2, x + w / 2, top + w * 0.25); c.lineTo(x + w / 2, y + h); c.closePath(); c.fill();
    nib(c, SKIND, Math.max(1, w * 0.03)); c.stroke();
    /* the nail plate, with its free white edge at the top */
    var tip = top - w * 0.12 - g * w * 0.4;
    c.fillStyle = LUNA;
    c.beginPath(); c.moveTo(x - nw, top + nh * 0.2); c.quadraticCurveTo(x - nw, tip - w * 0.04, x, tip - w * 0.06); c.quadraticCurveTo(x + nw, tip - w * 0.04, x + nw, top + nh * 0.2); c.closePath(); c.fill();
    c.fillStyle = NAIL;
    c.beginPath(); c.moveTo(x - nw, y); c.lineTo(x - nw, top + nh * 0.15); c.quadraticCurveTo(x, top - w * 0.06, x + nw, top + nh * 0.15); c.lineTo(x + nw, y); c.quadraticCurveTo(x, y + w * 0.08, x - nw, y); c.closePath(); c.fill();
    nib(c, NAILD, Math.max(1, w * 0.025)); c.stroke();
    if (o.moon !== false) { c.fillStyle = LUNA; c.beginPath(); c.ellipse(x, y + w * 0.02, nw * 0.62, nh * 0.32, 0, Math.PI, TAU); c.closePath(); c.fill(); }
    c.fillStyle = 'rgba(255,255,255,0.45)'; ell(c, x - nw * 0.45, top + nh * 0.45, nw * 0.15, nh * 0.25);
  }
  /* a lock of hair, from (x,y) down to len below, n strands, swaying by sw */
  function lock(c, x, y, len, n, col, sw, wide) {
    nib(c, col || HAIR, wide || 3);
    for (var i = 0; i < n; i++) {
      var dx = (i - (n - 1) / 2) * (wide || 3) * 1.1;
      c.beginPath(); c.moveTo(x + dx, y); c.bezierCurveTo(x + dx + (sw || 0) * 0.5 + 6, y + len * 0.33, x + dx + (sw || 0) - 6, y + len * 0.66, x + dx + (sw || 0), y + len); c.stroke();
    }
  }
  /* ---------- the pictures on the left, painted once ---------- */
  function table(c) { backdrop(c, 18, 54, 184, 248, '#f6ece4', '#ecdcd0'); }
  function sky(c) { backdrop(c, 18, 54, 184, 248, '#bcdcf2', '#e8f2f8'); }
  /* a ruler standing up, its 0 at (x,y0), going down by cm pixels a centimetre */
  function ruler(c, x, y0, cm, n) {
    c.fillStyle = '#f4d878'; c.fillRect(x, y0 - 6, 26, cm * n + 12);
    nib(c, '#8a6a2a', 1.5); c.strokeRect(x, y0 - 6, 26, cm * n + 12);
    for (var i = 0; i <= n; i++) { nib(c, '#5a4418', 2); sline(c, x, y0 + i * cm, x + 14, y0 + i * cm); if (i < n) { nib(c, '#5a4418', 1); sline(c, x, y0 + (i + 0.5) * cm, x + 8, y0 + (i + 0.5) * cm); } }
  }
  function drop(c, x, y, s) { c.fillStyle = '#5aa8e0'; c.beginPath(); c.moveTo(x, y - s * 1.6); c.quadraticCurveTo(x + s, y - s * 0.2, x, y + s * 0.9); c.quadraticCurveTo(x - s, y - s * 0.2, x, y - s * 1.6); c.fill(); }
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    if (id === 'hundred') {
      table(c);
      face(c, 110, 160, 50, { hair: 1.1 });
      /* lots of strands drawn over the hair */
      c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.ellipse(110, 164, 47, 53, 0, 0, TAU); c.clip('evenodd');
      nib(c, HAIRD, 1.2);
      for (var s = 0; s < 40; s++) { var sx = 58 + s * 2.6; c.beginPath(); c.moveTo(sx, 110 + Math.abs(s - 20) * 0.6); c.quadraticCurveTo(sx - 6 + (s % 3) * 4, 160, s < 20 ? sx - 8 : sx + 8, 228); c.stroke(); }
      c.restore();
      box(c, '100,000', 110, 76, 90);
      tag(c, 'about 100,000', 110, 282);
    } else if (id === 'cmonth') {
      table(c);
      ruler(c, 128, 82, 34, 5);
      lock(c, 104, 68, 176, 4, HAIR, 4, 3.5);
      nib(c, '#c8642a', 3); sline(c, 162, 82 + 4 * 34, 172, 82 + 4 * 34); sline(c, 162, 82 + 5 * 34, 172, 82 + 5 * 34); sline(c, 172, 82 + 4 * 34, 172, 82 + 5 * 34);
      /* a calendar page */
      c.fillStyle = '#ffffff'; c.fillRect(30, 70, 50, 46); c.fillStyle = '#d86a5a'; c.fillRect(30, 70, 50, 12);
      nib(c, '#b8b0a8', 1); for (var gi = 0; gi < 4; gi++) for (var gj = 0; gj < 3; gj++) c.strokeRect(34 + gi * 11, 86 + gj * 9.5, 9, 7);
      box(c, '1 cm', 172, 76, 56);
      tag(c, 'a centimetre a month', 110, 282);
    } else if (id === 'pigments') {
      table(c);
      nib(c, '#8a7a68', 4); sline(c, 34, 82, 186, 82);
      lock(c, 56, 84, 110, 5, '#2a2220', 3, 3.2); lock(c, 110, 84, 110, 5, '#7a4a28', -4, 3.2); lock(c, 164, 84, 110, 5, '#c8582a', 3, 3.2);
      /* the two pigments, as two pots */
      c.fillStyle = '#3a2418'; ell(c, 74, 234, 26, 10); c.fillRect(48, 214, 52, 20); c.fillStyle = '#5a3a28'; ell(c, 74, 214, 26, 9);
      c.fillStyle = '#b84a22'; ell(c, 146, 234, 26, 10); c.fillRect(120, 214, 52, 20); c.fillStyle = '#e0723a'; ell(c, 146, 214, 26, 9);
      tag(c, 'two pigments', 110, 282);
    } else if (id === 'fourtimes') {
      table(c);
      finger(c, 70, 150, 50, { grow: 1 });
      finger(c, 152, 214, 50, { toe: true, grow: 0.2 });
      box(c, 'fingers', 70, 252, 80); box(c, 'toes', 152, 252, 60);
      words(c, '4', 112, 110, 30, '#c8642a');
      tag(c, 'four times faster', 110, 282);
    } else if (id === 'halfmoon') {
      sky(c);
      c.fillStyle = '#fff4c8'; circ(c, 168, 84, 18); c.fillStyle = '#d6e8f4'; circ(c, 176, 78, 16);
      finger(c, 100, 196, 92, { grow: 0.3 });
      nib(c, GOLD, 3); c.beginPath(); c.ellipse(100, 198, 26, 14, 0, 0, TAU); c.stroke();
      tag(c, 'a white half-moon', 110, 282);
    } else if (id === 'flatclaw') {
      table(c);
      finger(c, 56, 150, 50, { grow: 0.3 });
      /* a cat's toe with its curved claw */
      /* a ginger cat's striped leg and paw, its claw out */
      c.fillStyle = '#d8d0c0'; c.beginPath(); c.moveTo(130, 206); c.quadraticCurveTo(104, 210, 100, 248); c.quadraticCurveTo(114, 226, 134, 226); c.closePath(); c.fill();
      nib(c, '#8a7a68', 2); c.stroke();
      c.fillStyle = '#e8a050'; c.fillRect(132, 54, 44, 160); ell(c, 152, 214, 30, 20);
      nib(c, '#b8662a', 6); for (var st = 0; st < 5; st++) sline(c, 134, 72 + st * 28, 174, 80 + st * 28);
      nib(c, '#b8662a', 2); sline(c, 140, 222, 142, 232); sline(c, 152, 224, 152, 234); sline(c, 164, 222, 162, 232);
      tag(c, 'flatter than a claw', 110, 282);
    } else if (id === 'upto160') {
      table(c);
      c.fillStyle = SKIN; c.fillRect(18, 100, 184, 140);
      eye(c, 110, 180, 150, { up: 26, down: 12, len: 0.26 });
      box(c, '90 to 160', 110, 76, 110);
      tag(c, 'up to 160 on top', 110, 282);
    } else if (id === 'third') {
      table(c);
      c.fillStyle = SKIN; c.fillRect(18, 96, 184, 150);
      eye(c, 110, 190, 150, { up: 12, down: 6, len: 0.33 });
      /* the eye's width in three, and one lash as long as a third */
      nib(c, '#3a3a5e', 2); sline(c, 35, 238, 185, 238); for (var t = 0; t <= 3; t++) sline(c, 35 + t * 50, 232, 35 + t * 50, 244);
      nib(c, '#c8642a', 3); sline(c, 85, 238, 135, 238);
      sline(c, 36, 120, 36, 170); sline(c, 30, 120, 42, 120); sline(c, 30, 170, 42, 170);
      box(c, '1/3', 60, 76, 50);
      tag(c, 'a third of the eye', 110, 282);
    } else if (id === 'blink') {
      sky(c);
      c.fillStyle = SKIN; c.fillRect(18, 120, 184, 130);
      eye(c, 106, 196, 140, { up: 12, down: 6, shut: 0.75 });
      /* a fluffy seed touching a lash */
      nib(c, '#ffffff', 1.5); for (var f = 0; f < 10; f++) { var a = f / 10 * TAU; sline(c, 166, 196, 166 + Math.cos(a) * 12, 196 + Math.sin(a) * 12); }
      c.fillStyle = '#b89870'; circ(c, 166, 196, 2.5);
      tag(c, 'a touch, a blink', 110, 282);
    } else if (id === 'rain') {
      backdrop(c, 18, 54, 184, 248, '#a8b8c8', '#d0dae2');
      c.fillStyle = SKIN; c.fillRect(18, 96, 184, 170);
      eye(c, 70, 200, 66, { up: 8, down: 0 }); eye(c, 150, 200, 66, { up: 8, down: 0 });
      c.save(); c.translate(70, 0); c.scale(-1, 1); brow(c, 0, 200, 66, 0); c.restore(); brow(c, 150, 200, 66, 0);
      var D = [[50, 140], [92, 130], [134, 138], [170, 128], [72, 108], [148, 104], [30, 170], [190, 166], [110, 100]];
      D.forEach(function (q) { drop(c, q[0], q[1], 6); });
      tag(c, 'rain runs round', 110, 282);
    } else if (id === 'flash') {
      table(c);
      face(c, 66, 182, 38, { lift: 1, hair: 0.4 });
      face(c, 156, 182, 38, { lift: 0.2, hair: 0.8, hairCol: '#c8782a', browCol: '#a85a22' });
      c.fillStyle = '#ffffff'; c.fillRect(34, 72, 76, 34); c.beginPath(); c.moveTo(60, 106); c.lineTo(66, 118); c.lineTo(74, 106); c.fill();
      words(c, 'Hello!', 72, 89, 18, INK);
      tag(c, 'a quick flash', 110, 282);
    } else if (id === 'surprise') {
      table(c);
      face(c, 110, 176, 58, { lift: 1.4, mouth: 'o', hair: 0.5 });
      nib(c, '#e8a83a', 3); sline(c, 40, 92, 52, 104); sline(c, 180, 92, 168, 104); sline(c, 110, 78, 110, 92);
      tag(c, 'raised in surprise', 110, 282);
    }
    c.restore();
  }

  /* ---------- the board on the right: four windows, one for each ---------- */
  var BG = '#5c3a3e';
  var IX = { hr: 238, nl: 284, ls: 330, br: 376 }, IY = 86;
  var WX = { hr: 222, nl: 310, ls: 222, br: 310 }, WY = { hr: 140, nl: 140, ls: 206, br: 206 }, WW = 84, WH = 62;
  /* each window's go lasts 3 seconds; how far through it is, from 0 to 1 */
  function beat(t) { return (((+t || 0) % 3) + 3) % 3 / 3; }
  /* how far along it is: 0, up to 1, held, then back to 0 */
  function swell(t) { var s = beat(t); return s < 0.4 ? ease(s / 0.4) : s < 0.75 ? 1 : ease(clamp((1 - s) / 0.25, 0, 1)); }
  function windowArt(c, k, x, y, t, lit) {
    c.save(); c.beginPath(); c.rect(x, y, WW, WH); c.clip();
    c.fillStyle = '#f6ece4'; c.fillRect(x, y, WW, WH);
    var b = lit ? beat(t) : 0;
    if (k === 'hr') {
      /* the hair grows longer */
      var g = lit ? swell(t) : 0.3;
      face(c, x + 42, y + 26, 15, { hair: 0.3 + g * 1.4 });
    } else if (k === 'nl') {
      /* the nail grows up from its base */
      var gr = lit ? ease(clamp(b / 0.8, 0, 1)) : 0.2;
      finger(c, x + 42, y + 40, 30, { grow: gr });
    } else if (k === 'ls') {
      /* a speck of dust drifts in; it touches the lashes, and the eye blinks */
      var sh = lit ? (b > 0.45 && b < 0.62 ? Math.sin((b - 0.45) / 0.17 * Math.PI) : 0) : 0;
      c.fillStyle = SKIN; c.fillRect(x, y + 14, WW, WH);
      eye(c, x + 40, y + 40, 50, { up: 9, down: 5, shut: sh });
      if (lit) {
        var px = b < 0.45 ? x + 82 - b / 0.45 * 32 : x + 50 + (b - 0.45) * 60, py = b < 0.45 ? y + 2 + b / 0.45 * 11 : y + 13 - (b - 0.45) * 26;
        c.fillStyle = '#9a8a70'; circ(c, px, py, 2.2); c.fillStyle = 'rgba(154,138,112,0.4)'; circ(c, px, py, 4);
      }
    } else {
      /* an eyebrow flash: up for a fifth of a second, then down */
      var tt = lit ? (((+t || 0) % 3) + 3) % 3 : 2, up = tt > 0.6 && tt < 0.8 ? 1 : tt > 0.5 && tt < 0.6 ? (tt - 0.5) / 0.1 : tt > 0.8 && tt < 0.9 ? (0.9 - tt) / 0.1 : 0;
      face(c, x + 42, y + 30, 18, { lift: up * 1.4, hair: 0.4, hairCol: '#c8782a', browCol: '#a85a22' });
    }
    c.restore();
  }
  var SAY = { hr: 'growing a little longer', nl: 'growing from its base', ls: 'blinking the dust away', br: 'flashing hello' };
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-hairnails', BG, 0.6, function (e2) {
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

  /* the key at the side: a little drawing of each */
  function sign(c, k, x, y) {
    c.save(); c.beginPath(); c.arc(x, y, 15, 0, TAU); c.clip();
    c.fillStyle = '#f6ece4'; c.fillRect(x - 15, y - 15, 30, 30);
    if (k === 'hr') { c.fillStyle = HAIR; ell(c, x, y - 2, 13, 11); c.fillStyle = SKIN; ell(c, x, y + 8, 9, 9); c.fillStyle = HAIR; ell(c, x, y - 4, 11, 6); }
    else if (k === 'nl') finger(c, x, y + 4, 18, { grow: 0.4 });
    else if (k === 'ls') { c.fillStyle = SKIN; c.fillRect(x - 15, y - 15, 30, 30); eye(c, x, y + 3, 24, { up: 7, down: 4, len: 0.5 }); }
    else { c.fillStyle = SKIN; c.fillRect(x - 15, y - 15, 30, 30); c.globalAlpha = 0.5; eye(c, x, y + 6, 18, { up: 0, down: 0 }); c.globalAlpha = 1; brow(c, x, y + 6, 26, 2); }
    c.restore();
  }
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which is it?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.HairNails = GG.dr.kit('hairnails', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  SET.beat = beat; SET.swell = swell;
  GG.pickTable(SET, {
    key: 'hairnails', pre: 'vc', per: PER_DAY, order: order, qs: QS, facts: GG.HAIRNAILS_FACTS, next: 'nextCard',
    intro: 'Hair, nails, eyelashes and eyebrows all grow from your skin, and all four are made of a tough protein called keratin.',
    q: 'Which is it?',
    run: 'Off to find out\u2026', more: 'And a question about hair and nails:',
    at: 'the hair and nails board'
  });
  GG.tableBase(SET, { label: ['HAIR AND NAILS', 'hair and nails board'], prompt: ['Tap to look at hair and nails', 'Tap to look at today\u2019s hair and nails cards'], spot: [325, 1180, -300, 14, true, 2], key: 'hairnails', pre: 'vc', hint: 'Near here there is a hair and nails board. Is each card about hair, a nail, an eyelash or an eyebrow?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little board on a stand, with a smiling face. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = BG; c.fillRect(-18, -50, 36, 34);
      c.fillStyle = '#f6ece4'; c.fillRect(-15, -47, 30, 28);
      face(c, 0, -34, 9, { hair: 0.4 });
    }], draw: ['vc-stage', GG.dr.scene(SET, 'screen-hairnails', BG, '#f6f4ea', '#faf8f0', '#f6f4ea', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
