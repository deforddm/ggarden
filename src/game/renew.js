/* Guin's Garden - v1.160: Renewable or not?

   A little table with a solar panel, a toy wind turbine and a lump of coal
   on it. Each day three cards come up, one at a time, out of ten energy
   sources: sunlight on solar panels, a wind turbine, a dam, hot springs,
   wood, coal, crude oil, natural gas, uranium and petrol. She says whether
   each is renewable (nature keeps making more) or non-renewable (there is
   only so much). Then a gauge at the side shows how much is left: it
   fills again for a renewable source and runs down for the others.

   Every fact was checked (December 2026), all from the U.S. Energy
   Information Administration's Energy Kids pages:
   - "Energy sources" and "Nonrenewable": renewable sources are constantly
     replenished by nature (solar, geothermal, wind, biomass, hydropower);
     nonrenewable sources cannot be replenished in a short period of time,
     their supplies limited to what can be mined or extracted (crude oil,
     natural gas, coal, uranium); coal, crude oil and natural gas formed
     from the buried remains of plants and animals that lived millions of
     years ago, so are called fossil fuels; uranium is a common metal in
     rocks, not a fossil fuel, but classified as nonrenewable.
   - "Geothermal": heat inside the earth; the name from the Greek geo
     (earth) and therme (heat); used for hot springs, heating buildings and
     making electricity.
   - "Hydropower": energy in moving water; solar energy drives the water
     cycle; water released from dams turns turbines.
   - "Wind": caused by uneven heating of the earth's surface by the sun;
     turbine blades turn a shaft and an electric generator.
   - Energy Explained, "Solar": solar photovoltaic devices, or solar
     cells, convert sunlight directly into electricity.
   - "Biomass": renewable organic material from plants and animals, such
     as wood; plants turn the sun's energy into stored chemical energy;
     biomass can be burned directly for heat.
   - "Coal": a combustible black or brownish-black sedimentary rock; the
     energy stored by plants that lived hundreds of millions of years ago
     in swampy forests; nonrenewable because it takes millions of years to
     form; mainly used to make electricity.
   - "Oil (petroleum)": crude oil formed from the remains of plants and
     animals that lived millions of years ago in the sea, before the
     dinosaurs, covered by layers of sand, silt and rock; refineries make
     petrol (motor gasoline) from it.
   - "Natural gas": mostly methane; formed from remains buried under sand,
     silt and rock; carried in pipelines; used to make electricity.
   - "Uranium (nuclear)": in fission atoms are split, which releases
     energy; the heat boils water into steam, which turns turbines.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.renew = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> 'renew' or 'non'),
   gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, cfont = GG.dr.cfont, nib = GG.dr.nib, sline = GG.dr.sline;
  var ell = GG.dr.ell0, clamp = GG.dr.clamp, ease = GG.dr.ease;

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the state changes chart */
  var WAIT = 2655;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var KINDS = [
    { id: 'renew', name: 'Renewable', secret: 'Nature keeps making more' },
    { id: 'non', name: 'Non-renewable', secret: 'There is only so much' }
  ];
  var CARDS = [
    { id: 'solar', k: 'renew', name: 'Solar panels', ask: 'Solar panels on a roof, turning sunshine into electricity.',
      says: 'Renewable! Solar cells turn sunlight straight into electricity, and the Sun shines again every day.' },
    { id: 'wind', k: 'renew', name: 'The wind turbine', ask: 'A tall wind turbine on a hill, its blades turning in the breeze.',
      says: 'Renewable! The wind turns the blades, which turn a generator that makes electricity. Wind comes from the Sun warming the Earth unevenly, so nature keeps making more.' },
    { id: 'dam', k: 'renew', name: 'The dam', ask: 'A dam across a river, with water rushing through it to make electricity.',
      says: 'Renewable! This is hydropower: moving water turns turbines. The Sun drives the water cycle, so rain keeps filling the river.' },
    { id: 'springs', k: 'renew', name: 'The hot springs', ask: 'Steaming hot springs, where heat comes up from deep under the ground.',
      says: 'Renewable! This is geothermal energy, the heat inside the Earth. Its name means earth heat.' },
    { id: 'wood', k: 'renew', name: 'The log pile', ask: 'A pile of logs to burn for heat, beside a wood of young trees.',
      says: 'Renewable! Wood is biomass: it comes from plants, which store energy from the Sun. New trees can grow to take the place of the ones cut down.' },
    { id: 'coal', k: 'non', name: 'The coal', ask: 'A cart of black, shiny lumps dug out of a mine.',
      says: 'Non-renewable! Coal is a rock made from plants that lived hundreds of millions of years ago in swampy forests. It takes millions of years to form.' },
    { id: 'oil', k: 'non', name: 'The oil pump', ask: 'An oil pump nodding up and down, bringing up thick black crude oil from under the ground.',
      says: 'Non-renewable! Crude oil formed from the remains of sea plants and animals that lived millions of years ago, before the dinosaurs.' },
    { id: 'gas', k: 'non', name: 'The gas pipeline', ask: 'A gas well and a long pipeline, carrying natural gas to a power station.',
      says: 'Non-renewable! Natural gas formed from the remains of ancient plants and animals, buried deep under sand, silt and rock.' },
    { id: 'uranium', k: 'non', name: 'Nuclear power', ask: 'A nuclear power station, which splits atoms of uranium to make heat.',
      says: 'Non-renewable! Uranium is a metal mined from rocks. It is not a fossil fuel, but there is only so much of it in the ground.' },
    { id: 'petrol', k: 'non', name: 'The petrol pump', ask: 'A petrol pump, filling up a car.',
      says: 'Non-renewable! Petrol is made from crude oil, and crude oil took millions of years to form.' }
  ];
  var RUN = 3.2, HOLD = 2.4;

  var QS = [
    { id: 'what', q: 'What does renewable mean?',
      opts: ['Nature keeps making more of it', 'It costs less than other kinds of energy', 'It is always found under the ground'], right: 0,
      why: 'A renewable energy source is one that nature keeps making more of, like sunlight, wind and flowing water.' },
    { id: 'fossil', q: 'Why are coal, oil and natural gas called fossil fuels?',
      opts: ['They formed from the remains of plants and animals that lived long ago', 'They are always found right next to dinosaur bones', 'They were first found by people looking for fossils'], right: 0,
      why: 'They formed from the buried remains of plants and animals that lived millions of years ago.' },
    { id: 'coal', q: 'How long does coal take to form?',
      opts: ['Millions of years', 'About one year', 'About a hundred years'], right: 0,
      why: 'Coal takes millions of years to form, which is why it is non-renewable.' },
    { id: 'geo', q: 'Geothermal comes from two Greek words. What do they mean?',
      opts: ['Earth and heat', 'Sun and light', 'Water and power'], right: 0,
      why: 'Geo means earth and therme means heat. Geothermal energy is heat from inside the Earth.' },
    { id: 'solar', q: 'What do solar cells turn sunlight into?',
      opts: ['Electricity', 'Wind that blows the clouds along', 'Coal'], right: 0,
      why: 'Solar cells turn sunlight straight into electricity.' },
    { id: 'wind', q: 'What causes the wind?',
      opts: ['The Sun warming the Earth unevenly', 'Trees waving their branches about very fast', 'Wind turbines spinning round'], right: 0,
      why: 'Wind is caused by the Sun heating the Earth\u2019s land and water unevenly.' },
    { id: 'uranium', q: 'Is uranium a fossil fuel?',
      opts: ['No, but it is still non-renewable', 'Yes: it is made from very old plants', 'No, and it is renewable too'], right: 0,
      why: 'Uranium is a metal mined from rocks. It is not a fossil fuel, but it is non-renewable.' },
    { id: 'water', q: 'What keeps a river flowing, so a dam can make electricity again and again?',
      opts: ['The water cycle, which the Sun drives', 'Pumps that push the water all the way along the river', 'Nothing: rivers never stop on their own'], right: 0,
      why: 'The Sun drives the water cycle: water evaporates, falls as rain and snow, and flows back down the rivers.' }
  ];

  GG.RENEW_FACTS = [
    'Renewable energy comes from sources that nature keeps making more of: sunlight, wind, flowing water, the heat inside the Earth, and plants.',
    'Non-renewable energy comes from sources that cannot be made again in a short time: coal, crude oil, natural gas and uranium.',
    'Coal, crude oil and natural gas are fossil fuels. They formed from the buried remains of plants and animals that lived millions of years ago.',
    'Coal is a black or brownish-black rock. It holds energy stored by plants that lived hundreds of millions of years ago in swampy forests.',
    'Solar cells turn sunlight straight into electricity.',
    'Wind is caused by the Sun heating the Earth unevenly. A wind turbine\u2019s blades turn a generator, which makes electricity.',
    'Hydropower is energy from moving water. The Sun drives the water cycle, which keeps rivers flowing.',
    'Geothermal energy is heat from deep inside the Earth. Its name comes from the Greek words geo (earth) and therme (heat).',
    'Uranium is a metal mined from rocks. It is not a fossil fuel, but it is non-renewable. Nuclear power stations split its atoms to make heat.',
    'Wood is biomass, which comes from plants. Plants store energy from the Sun.'
  ];

  function poly(c, P) { pen(c, P[0], P[1]); for (var i = 2; i < P.length; i += 2) c.lineTo(P[i], P[i + 1]); shut(c); }
  function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.1, r), 0, TAU); c.fill(); }
  function hz(a, b) { var x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); }
  function cardOf(id) { for (var i = 0; i < CARDS.length; i++) if (CARDS[i].id === id) return CARDS[i]; return null; }
  function kindOf(id) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].id === id) return KINDS[i]; return KINDS[0]; }
  /* today's three: never all the same answer */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('renew-order', CARDS.length) : CARDS.map(function (x, i) { return i; }), out = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var T = CARDS[o[i]];
      if (out.length === PER_DAY - 1 && out.every(function (U) { return U.k === T.k; })) continue;
      out.push(T);
    }
    return out;
  }

  /* ---------- the pieces ---------- */
  function sky(c, top, bot) { var g = c.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, top); g.addColorStop(1, bot); rect(c, g, 0, 0, CW, CH); }
  function sun(c, x, y, t) {
    c.fillStyle = 'rgba(255,236,140,0.45)'; circ(c, x, y, 40 + Math.sin(t * 2) * 3);
    c.fillStyle = '#ffe46a'; circ(c, x, y, 26);
  }
  function cloud(c, x, y, s) { c.fillStyle = 'rgba(255,255,255,0.9)'; circ(c, x, y, 18 * s); circ(c, x + 20 * s, y - 8 * s, 22 * s); circ(c, x + 42 * s, y, 18 * s); rect(c, 'rgba(255,255,255,0.9)', x, y - 2 * s, 42 * s, 18 * s); }
  function label(c, text, x, y) {
    cfont(c, '800 16px Nunito, sans-serif');
    var w = c.measureText(text).width + 16;
    rect(c, 'rgba(255,255,255,0.94)', x - w / 2, y - 13, w, 26);
    c.fillStyle = '#3a3a28'; c.fillText(text, x, y);
  }
  function steam(c, x, y, n, t, a) {
    for (var i = 0; i < n; i++) {
      var ph = (t * 0.5 + i / n) % 1, bx = x + Math.sin(ph * 6 + i) * 8 + (i - (n - 1) / 2) * 10, by = y - ph * 90;
      c.fillStyle = 'rgba(255,255,255,' + (a * (1 - ph)) + ')'; circ(c, bx, by, 10 + ph * 18);
    }
  }
  /* a cut-away of the ground, with a store of the fuel in it that shrinks as k goes 0 to 1 */
  function ground(c, top, col, k, shape) {
    rect(c, '#8a6a4a', 0, top, CW, CH - top);
    nib(c, '#7a5a3c', 2); for (var i = 1; i < 4; i++) { var y = top + i * (CH - top) / 4; pen(c, 0, y); c.quadraticCurveTo(300, y + 8 * (i % 2 ? 1 : -1), 600, y); c.stroke(); }
    var s = 1 - 0.75 * k;
    c.fillStyle = col;
    if (shape === 'seam') { rect(c, col, 30, top + 52, 360 * s, 26); }
    else if (shape === 'pool') ell(c, 210, top + 70, 150 * s, 24 * s + 2);
    else if (shape === 'bubbles') { for (i = 0; i < 18; i++) if (hz(i, 3) < s) circ(c, 80 + hz(i, 1) * 260, top + 50 + hz(i, 2) * 40, 7); }
    else { for (i = 0; i < 26; i++) if (hz(i, 4) < s) circ(c, 40 + hz(i, 5) * 340, top + 30 + hz(i, 6) * 70, 4); }
  }

  /* draws a card's scene; u goes 0 to 1 over the run, then holds */
  function scene(c, C, t, u) {
    var k = ease(u), i, x, y, a;
    if (C.id === 'solar') {
      sky(c, '#7ec0ec', '#d8eef8'); sun(c, 80, 70, t);
      rect(c, '#9ac87a', 0, 300, CW, 100);
      /* the house, with panels on the roof that glint */
      rect(c, '#f0e2c8', 150, 200, 200, 110); rect(c, '#8a5a3a', 230, 250, 40, 60);
      c.fillStyle = '#b05a3a'; poly(c, [130, 205, 250, 120, 370, 205]);
      for (i = 0; i < 4; i++) {
        x = 175 + i * 42; c.fillStyle = '#2a4a8a'; poly(c, [x, 196 - i * 0, x + 36, 196, x + 36 + 0, 160 - 0, x, 160]);
        nib(c, '#6a8ac8', 1.5); sline(c, x + 18, 160, x + 18, 196); sline(c, x, 178, x + 36, 178);
        c.fillStyle = 'rgba(255,255,255,' + (0.5 * Math.max(0, Math.sin(t * 2 - i))) + ')'; poly(c, [x + 2, 162, x + 12, 162, x + 2, 172]);
      }
      /* the light from the Sun reaching the panels, and the lamp in the window lighting up */
      nib(c, 'rgba(255,220,90,0.7)', 3); c.setLineDash([10, 10]); c.lineDashOffset = -t * 30;
      sline(c, 104, 86, 190, 158); sline(c, 100, 96, 260, 160); c.setLineDash([]);
      rect(c, '#cfe4f0', 170, 230, 40, 34);
      c.fillStyle = 'rgba(255,214,90,' + (0.3 + 0.7 * k) + ')'; circ(c, 190, 247, 8);
    } else if (C.id === 'wind') {
      sky(c, '#86c4ea', '#e0f0f8');
      cloud(c, 40 + ((t * 20) % 520) - 60, 70, 1); cloud(c, 260 + ((t * 14) % 520) - 260, 120, 0.7);
      c.fillStyle = '#8ac46a'; pen(c, 0, 320); c.quadraticCurveTo(300, 240, 600, 320); c.lineTo(600, 400); c.lineTo(0, 400); shut(c);
      c.fillStyle = '#e8ecf0'; poly(c, [204, 292, 216, 292, 213, 120, 207, 120]);
      a = t * (1.5 + 3 * k);
      c.fillStyle = '#f8fafc';
      for (i = 0; i < 3; i++) {
        var b = a + i * TAU / 3, cx = Math.cos(b), sy = Math.sin(b);
        poly(c, [210 - sy * 5, 120 + cx * 5, 210 + cx * 90 - sy * 2, 120 + sy * 90 + cx * 2, 210 + cx * 90 + sy * 2, 120 + sy * 90 - cx * 2, 210 + sy * 5, 120 - cx * 5]);
      }
      c.fillStyle = '#c8ced4'; circ(c, 210, 120, 8);
    } else if (C.id === 'dam') {
      sky(c, '#8ac4e8', '#dcecf4');
      c.fillStyle = '#6a8a5a'; poly(c, [0, 140, 120, 100, 300, 130, 450, 110, 600, 130, 600, 400, 0, 400]);
      /* the lake behind the dam, the wall, and water rushing out below */
      c.fillStyle = '#3a7ab8'; poly(c, [0, 170, 170, 170, 170, 400, 0, 400]);
      c.fillStyle = '#c8c4bc'; poly(c, [160, 150, 200, 150, 250, 400, 160, 400]);
      c.fillStyle = '#4a8ac8'; poly(c, [240, 330, 600, 316, 600, 400, 250, 400]);
      for (i = 0; i < 10; i++) { var ph = (t * 1.6 + i / 10) % 1; c.fillStyle = 'rgba(255,255,255,' + (0.8 * (1 - ph)) + ')'; circ(c, 236 + ph * 170, 340 + hz(i, 2) * 40, 4 + ph * 4); }
      /* the turbine inside, turning faster */
      c.fillStyle = '#5a5a66'; circ(c, 214, 300, 22);
      nib(c, '#e8e8f0', 4); a = t * (2 + 4 * k);
      for (i = 0; i < 4; i++) { var b2 = a + i * TAU / 4; sline(c, 214, 300, 214 + Math.cos(b2) * 18, 300 + Math.sin(b2) * 18); }
      /* rain keeps falling far up the valley */
      nib(c, 'rgba(90,140,200,0.6)', 2); for (i = 0; i < 12; i++) { x = 40 + hz(i, 4) * 120; y = 40 + ((hz(i, 5) * 100 + t * 120) % 100); sline(c, x, y, x - 3, y + 10); }
      cloud(c, 40, 40, 1.1);
    } else if (C.id === 'springs') {
      sky(c, '#9cc8e0', '#e4eef2');
      rect(c, '#b8a68a', 0, 230, CW, 170);
      for (i = 0; i < 3; i++) { x = 90 + i * 120; c.fillStyle = '#e8d8b0'; ell(c, x, 300 + (i % 2) * 30, 58, 22); c.fillStyle = '#5ac0c8'; ell(c, x, 300 + (i % 2) * 30, 48, 16); steam(c, x, 290 + (i % 2) * 30, 4, t + i * 0.3, 0.6); }
      /* the heat deep under the ground, glowing up */
      var gl = c.createLinearGradient(0, 330, 0, 400); gl.addColorStop(0, 'rgba(255,120,40,0)'); gl.addColorStop(1, 'rgba(255,120,40,' + (0.35 + 0.25 * Math.sin(t * 2)) + ')'); rect(c, gl, 0, 330, CW, 70);
    } else if (C.id === 'wood') {
      sky(c, '#a8d4ec', '#e8f4f0');
      rect(c, '#8cc070', 0, 290, CW, 110);
      /* young trees growing up behind the log pile */
      for (i = 0; i < 4; i++) {
        x = 50 + i * 100; var h = (30 + hz(i, 1) * 20) * (0.5 + 1.2 * k);
        rect(c, '#7a5a3a', x - 3, 290 - h, 6, h);
        c.fillStyle = '#3a8a3a'; circ(c, x, 290 - h - 10 * (0.5 + k), 14 + 14 * k);
      }
      for (i = 0; i < 6; i++) {
        var row = i < 3 ? 0 : 1, col = row ? i - 3 : i; x = 150 + col * 50 + row * 25; y = 350 - row * 34;
        c.fillStyle = '#9a6a3a'; ell(c, x, y, 40, 17); c.fillStyle = '#e8c890'; ell(c, x + 30, y, 8, 15); nib(c, '#b8905a', 1.5); c.beginPath(); c.arc(x + 30, y, 4, 0, TAU); c.stroke();
      }
    } else if (C.id === 'coal') {
      sky(c, '#b8c8d4', '#dce4ea');
      ground(c, 220, '#1e1e22', k, 'seam');
      /* the mine cart, piled with lumps */
      rect(c, '#6a6a72', 240, 160, 130, 50); rect(c, '#4a4a52', 236, 156, 138, 8);
      c.fillStyle = '#2a2a30'; circ(c, 265, 214, 12); circ(c, 345, 214, 12);
      c.fillStyle = '#1e1e24'; for (i = 0; i < 9; i++) circ(c, 252 + (i % 5) * 26, 152 - Math.floor(i / 5) * 12, 12);
      c.fillStyle = 'rgba(255,255,255,0.35)'; for (i = 0; i < 9; i++) circ(c, 248 + (i % 5) * 26, 148 - Math.floor(i / 5) * 12, 3);
    } else if (C.id === 'oil') {
      sky(c, '#e8c89a', '#f4e8d0');
      ground(c, 230, '#141418', k, 'pool');
      /* the nodding pump */
      a = Math.sin(t * 2.4) * 0.25;
      rect(c, '#5a5a62', 120, 200, 80, 30); c.fillStyle = '#6a6a74'; poly(c, [150, 230, 170, 120, 190, 230]);
      c.save(); c.translate(170, 120); c.rotate(a);
      rect(c, '#c04a2a', -100, -8, 170, 16); c.fillStyle = '#c04a2a'; pen(c, 70, -16); c.quadraticCurveTo(100, 0, 70, 30); c.lineTo(62, 26); c.quadraticCurveTo(84, 0, 62, -10); shut(c);
      c.restore();
      /* the rod hangs straight down from the horse's head into the well, to the oil below */
      var hx = 170 + Math.cos(a) * 74 - Math.sin(a) * 30, hy = 120 + Math.sin(a) * 74 + Math.cos(a) * 30;
      nib(c, '#3a3a40', 3); sline(c, hx, hy, hx, 300);
      rect(c, '#5a5a62', hx - 10, 222, 20, 10);
    } else if (C.id === 'gas') {
      sky(c, '#a8c8e0', '#e4eef4');
      ground(c, 240, 'rgba(220,230,240,0.85)', k, 'bubbles');
      /* the well head, the pipe and the power station */
      rect(c, '#8a8a94', 60, 190, 30, 50); rect(c, '#c04a3a', 52, 184, 46, 10);
      rect(c, '#b8b8c0', 90, 206, 200, 12);
      for (i = 0; i < 6; i++) { var gp = ((t * 0.8 + i / 6) % 1) * 190; c.fillStyle = 'rgba(255,255,255,0.8)'; circ(c, 96 + gp, 212, 3); }
      rect(c, '#c8c0b4', 290, 140, 110, 100); rect(c, '#a8a098', 350, 70, 22, 70);
      steam(c, 361, 70, 3, t, 0.5);
    } else if (C.id === 'uranium') {
      sky(c, '#a0c4e0', '#e0ecf4');
      ground(c, 290, '#c8d850', k, 'ore');
      /* two cooling towers with steam, and the reactor building */
      for (i = 0; i < 2; i++) {
        x = 110 + i * 130; c.fillStyle = '#d0ccc4';
        pen(c, x - 44, 290); c.quadraticCurveTo(x - 20, 230, x - 32, 170); c.lineTo(x + 32, 170); c.quadraticCurveTo(x + 20, 230, x + 44, 290); shut(c);
        steam(c, x, 170, 5, t + i * 0.4, 0.8);
      }
      rect(c, '#b8b4ac', 300, 220, 90, 70); c.fillStyle = '#c8c4bc'; c.beginPath(); c.arc(345, 220, 45, Math.PI, 0); c.fill();
    } else if (C.id === 'petrol') {
      rect(c, '#dcd8d0', 0, 0, CW, CH); rect(c, '#8a8a90', 0, 300, CW, 100);
      /* the roof of the filling station, the pump and its hose, and a car */
      rect(c, '#2a6a3a', 0, 40, CW, 26);
      rect(c, '#e8e4dc', 80, 150, 70, 150); rect(c, '#2a6a3a', 80, 150, 70, 26);
      rect(c, '#1a2a1a', 92, 190, 46, 26); c.fillStyle = '#6ae07a'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText((k * 40).toFixed(1), 115, 204, 42);
      nib(c, '#2a2a2a', 4); pen(c, 150, 230); c.quadraticCurveTo(200, 300, 236, 246); c.stroke();
      c.fillStyle = '#3a7ac8'; pen(c, 220, 290); c.lineTo(230, 240); c.quadraticCurveTo(260, 214, 320, 214); c.quadraticCurveTo(370, 216, 390, 250); c.lineTo(400, 290); shut(c);
      rect(c, '#cfe4f0', 266, 226, 40, 22); rect(c, '#cfe4f0', 314, 226, 40, 22);
      c.fillStyle = '#2a2a30'; circ(c, 258, 292, 16); circ(c, 366, 292, 16);
    }
  }

  /* the gauge at the side: how much of it is left */
  function effect(c, C, f, t) {
    var k = ease(f / 0.4), e = ease((f - 0.2) / 0.6);
    if (k <= 0) return;
    var re = C.k === 'renew', lv = re ? 0.8 + 0.12 * Math.sin(t * 3) : 1 - 0.8 * e;
    c.save(); c.globalAlpha = k;
    rect(c, 'rgba(255,255,255,0.92)', 420, 82, 170, 252);
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif'); c.fillText('How much is left?', 505, 102, 160);
    nib(c, '#8a8478', 3); c.strokeRect(470, 120, 70, 160);
    rect(c, re ? '#5ab04a' : (lv > 0.35 ? '#e0a020' : '#d0583a'), 474, 124 + 152 * (1 - lv), 62, 152 * lv);
    if (re) {
      /* a looping arrow: nature fills it again */
      nib(c, '#3a8a2a', 3); var a0 = t * 2; c.beginPath(); c.arc(505, 200, 22, a0, a0 + 4.6); c.stroke();
      var ax = 505 + Math.cos(a0 + 4.6) * 22, ay = 200 + Math.sin(a0 + 4.6) * 22, tx = -Math.sin(a0 + 4.6), ty = Math.cos(a0 + 4.6);
      c.fillStyle = '#3a8a2a'; poly(c, [ax + tx * 8, ay + ty * 8, ax - ty * 6, ay + tx * 6, ax + ty * 6, ay - tx * 6]);
    }
    c.fillStyle = '#3a3a28'; cfont(c, '800 15px Nunito, sans-serif');
    c.fillText(kindOf(C.k).secret, 505, 306, 160);
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var RN = GG.Renew = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, renew: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    CARDS: CARDS, KINDS: KINDS, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order,
    /* ---------- where it is ---------- */
    spot: function () { return GG.tableSpot(this, 87, 1180, 300, 5, true, 2); },
    labelOf: function () { return ['ENERGY', 'energy sources']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to sort the energy sources' : 'Tap to look at today\u2019s energy sources';
    },

    /* ---------- in the world ---------- */
    /* a little table with a solar panel, a toy wind turbine and a lump of coal on it. Painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OXs = 26, OYs = 40;
      cv.width = 52 * S; cv.height = 44 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OXs * S, OYs * S);
        GG.dr.stand(c);
        c.fillStyle = '#2a4a8a'; poly(c, [-20, -15, -9, -15, -11, -22, -18, -22]);
        nib(c, '#e8ecf0', 1.2); sline(c, 0, -15, 0, -27);
        c.fillStyle = '#f8fafc'; for (var i = 0; i < 3; i++) { var b = i * TAU / 3 - 0.3; poly(c, [0, -27, Math.cos(b) * 7 - Math.sin(b) * 0.8, -27 + Math.sin(b) * 7 + Math.cos(b) * 0.8, Math.cos(b) * 7 + Math.sin(b) * 0.8, -27 + Math.sin(b) * 7 - Math.cos(b) * 0.8]); }
        c.fillStyle = '#1e1e24'; circ(c, 14, -17.5, 3); circ(c, 17, -18.5, 2.5);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('rn-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var C = v.run || (v.stage === 'guess' ? this.nextCard() : null), t = -1;
      if (!C && v.last) C = cardOf(v.last);
      if (!C) C = order()[0];
      if (v.stage === 'run' && v.run) {
        t = GG.dr.run(this, v, now, RUN, HOLD);
        if (t === null) return;
      } else if (v.last === C.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, G = this.got(), tt = now / 1000, play = t >= 0;
      c.save();
      scene(c, C, play ? t : tt, play ? clamp(t / 2.6, 0, 1) : 0.15);
      if (play) effect(c, C, f, t);
      else { c.fillStyle = '#e09a10'; cfont(c, '800 48px Nunito, sans-serif'); c.fillText('?', 546, 96); }
      c.restore();
      if (t >= RUN) {
        var ok = G[C.id] === C.k;
        rect(c, 'rgba(255,255,255,0.94)', 380, 42, 210, 34);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; cfont(c, '800 17px Nunito, sans-serif');
        c.fillText(kindOf(C.k).name + (ok ? '  \u2713' : '  \u2717'), 485, 59, 200);
      }
      if (play && f > 0.3) label(c, C.name, 210, CH - 24);
      /* the three cards along the top, with a tick or a cross once done */
      var O = order(), running = v.stage === 'run';
      cfont(c, '800 16px Nunito, sans-serif');
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], ox = 104 + i * 196, dn = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === C ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(ox - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, dn ? ox - 12 : ox, 19, dn ? 152 : 174);
        if (dn) { var ok2 = G[o2.id] === o2.k; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', ox + 78, 19); }
      }
    }
  };
  GG.pickTable(RN, {
    key: 'renew', pre: 'rn', per: PER_DAY, order: order, qs: QS, facts: GG.RENEW_FACTS, next: 'nextCard',
    right: function (T) { return T.k; },
    choices: function () { return KINDS.map(function (A) { return { id: A.id, label: A.name, cls: 'half' }; }); },
    ask: function (n, T) {
      return (n === 1 ? 'Some energy sources are renewable: nature keeps making more of them. Others are non-renewable: there is only so much, and it takes far too long to make more. ' : '') +
        'Card ' + n + ' of 3: ' + T.ask + ' Is it renewable or non-renewable?';
    },
    run: 'Watch how much is left\u2026', more: 'And a question about energy:',
    rest: 'Those were today\u2019s three cards. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three cards for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the energy sources: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(RN, { key: 'renew', pre: 'rn', hint: 'Near here there is a table of energy sources. Which ones will nature keep making?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
