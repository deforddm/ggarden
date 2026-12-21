/* Guin's Garden - v1.127: Where does it live?

   A table with a picture board. Each day three animal puzzles come up, one
   at a time, from two kinds. In most, an animal comes up, a camel, a polar
   bear, a clownfish, a squirrel, an iguana or a crab, and she says which
   habitat it lives in; then the board fills in round it, the desert, the
   Arctic ice, a coral reef, a woodland, a rainforest or a sea shore. In the
   others, a hedgehog, a turtle, a stick insect or a bee, she says how it
   keeps itself safe, and the board shows it.

   Every fact was checked (December 2026):
   - Oak National Academy, KS1 science, "Animal habitats": a habitat is the
     place where a plant or animal lives, and it provides what it needs to
     survive; living things live in habitats that meet their basic needs;
     clownfish: coral reef, squirrel: woodland, polar bear: the Arctic,
     iguana: rainforest; a desert is not a suitable habitat for a hippo,
     because hippos spend most of their time in water to keep their skin
     wet; misconception: a habitat is not the same as a home.
   - Oak, KS2 science, "Animal adaptations": adaptations are special
     features that help animals survive in their habitats, passed on from
     generation to generation, over many years; camel: desert, polar bear:
     the Arctic, crab: oceans and sea shores; thick fur and a layer of fat
     under the skin help an animal survive somewhere very cold; to stay
     safe, a bee has its stinger, a hedgehog its spikes, a stick insect its
     camouflage in trees and a turtle its shell.
   - Oak, KS1 geography, "Arctic wildlife": polar bears have white fur,
     thick fur and big paws.
   - San Diego Zoo Wildlife Alliance, "Camel": the hump is "filled with fat,
     not water", and camels can go for very long times without food or
     water.
   - Two Oceans Aquarium, "Western clownfish": anemones have stinging barbs
     in their tentacles; the clownfish is coated with protective mucus,
     which lets it swim freely in and around the anemone.

   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of seven questions answered (one a day, after the three).
   Saved: Save.data.wherelive = { days, right (days with all three right),
   best, day, got (that day's answers: animal id -> a habitat's or a
   defence's id), gotDay, q, qDay, qId, hinted }. */
(function (GG) {
  'use strict';

  var TAU = Math.PI * 2;
  /* garden frames before it works out where it stands, one slot after the plant test */
  var WAIT = 1665;
  var CW = 600, CH = 400;
  var PER_DAY = 3;

  var HOMES = {
    desert: 'The desert', arctic: 'The Arctic', reef: 'A coral reef',
    wood: 'A woodland', rain: 'A rainforest', shore: 'The sea shore'
  };
  var SAFE = { spikes: 'Spikes', shell: 'A hard shell', hide: 'Camouflage', sting: 'A sting' };
  var ANIMALS = [
    { id: 'camel', kind: 'home', name: 'A camel', ans: 'desert', opts: ['arctic', 'desert', 'reef'],
      ask: 'A camel, with a big hump on its back and long legs. Which habitat does it live in?',
      says: 'The desert! A camel\u2019s hump is filled with fat, not water, and camels can go for a very long time without food or water.' },
    { id: 'bear', kind: 'home', name: 'A polar bear', ans: 'arctic', opts: ['arctic', 'rain', 'desert'],
      ask: 'A polar bear, with thick white fur and big paws. Which habitat does it live in?',
      says: 'The Arctic! Thick white fur, a layer of fat under its skin and big paws suit the cold Arctic.' },
    { id: 'clown', kind: 'home', name: 'A clownfish', ans: 'reef', opts: ['wood', 'shore', 'reef'],
      ask: 'A little orange and white fish, a clownfish. Which habitat does it live in?',
      says: 'A coral reef! It lives among the stinging tentacles of a sea anemone. A coat of slime lets it swim there without being stung.' },
    { id: 'squirrel', kind: 'home', name: 'A squirrel', ans: 'wood', opts: ['wood', 'arctic', 'reef'],
      ask: 'A squirrel, with a bushy tail, that climbs up and down tree trunks. Which habitat does it live in?',
      says: 'A woodland! A habitat gives an animal what it needs to stay alive, and a squirrel finds what it needs among the trees.' },
    { id: 'iguana', kind: 'home', name: 'An iguana', ans: 'rain', opts: ['desert', 'rain', 'arctic'],
      ask: 'A green iguana, a lizard with a spiky crest down its back. Which habitat does it live in?',
      says: 'A rainforest! Most living things live in a habitat that suits them, and the green iguana\u2019s is the rainforest.' },
    { id: 'crab', kind: 'home', name: 'A crab', ans: 'shore', opts: ['rain', 'wood', 'shore'],
      ask: 'A crab, with a hard shell and two big claws, walking sideways. Which habitat does it live in?',
      says: 'The sea shore! Crabs live in the oceans and on sea shores.' },
    { id: 'hedgehog', kind: 'safe', name: 'A hedgehog', ans: 'spikes', opts: ['spikes', 'hide', 'sting'],
      ask: 'A hedgehog snuffles about at night. How does it keep itself safe?',
      says: 'Spikes! A hedgehog\u2019s spikes help keep it safe from animals that might hunt it.' },
    { id: 'turtle', kind: 'safe', name: 'A turtle', ans: 'shell', opts: ['sting', 'shell', 'spikes'],
      ask: 'A turtle moves slowly. How does it keep itself safe?',
      says: 'A hard shell! A turtle\u2019s shell protects its soft body.' },
    { id: 'stick', kind: 'safe', name: 'A stick insect', ans: 'hide', opts: ['shell', 'spikes', 'hide'],
      ask: 'A stick insect is long, thin and brown. How does it keep itself safe?',
      says: 'Camouflage! A stick insect looks just like a twig, so in the trees it is very hard to spot.' },
    { id: 'bee', kind: 'safe', name: 'A bee', ans: 'sting', opts: ['hide', 'sting', 'shell'],
      ask: 'A bee buzzes from flower to flower. How does it keep itself safe?',
      says: 'A sting! A bee has a stinger to protect itself, which is why it is best to leave bees in peace.' }
  ];
  /* the board fills in for this long, then the picture holds */
  var RUN = 3.0, HOLD = 2.4;

  var QS = [
    { id: 'habitat', q: 'What is a habitat?',
      opts: ['The place where a plant or animal lives', 'A nest or burrow that an animal builds for itself', 'A kind of food'], right: 0,
      why: 'A habitat is the place where a plant or animal lives, and it gives it what it needs to survive.' },
    { id: 'needs', q: 'Why do different animals live in different habitats?',
      opts: ['Each lives where its needs are met', 'They like a change, so they move every few weeks', 'They got lost'], right: 0,
      why: 'Living things need to live in a habitat that meets their basic needs, and different animals need different things.' },
    { id: 'adapt', q: 'What do we call the special features that help an animal survive in its habitat?',
      opts: ['Adaptations', 'Habitats', 'Life cycles'], right: 0,
      why: 'Adaptations: like a polar bear\u2019s thick fur, or a hedgehog\u2019s spikes.' },
    { id: 'cold', q: 'Which of these helps an animal survive somewhere very cold?',
      opts: ['Thick fur and a layer of fat', 'Big ears to let lots of heat out', 'Short legs'], right: 0,
      why: 'Thick fur and a layer of fat under the skin help keep an animal warm, like a polar bear in the Arctic.' },
    { id: 'hump', q: 'What is inside a camel\u2019s hump?',
      opts: ['Fat', 'Water', 'Sand'], right: 0,
      why: 'Fat, not water! Camels can go for a very long time without food or water.' },
    { id: 'passed', q: 'How do animals get their adaptations?',
      opts: ['Passed on over many generations', 'They choose them', 'They change their bodies in a week or two'], right: 0,
      why: 'Adaptations are passed on from parents to young, and they change slowly, over many years and generations.' },
    { id: 'hippo', q: 'Would a desert be a good habitat for a hippo?',
      opts: ['No: it spends most of its time in water', 'Yes, it is nice and warm', 'Only in summer'], right: 0,
      why: 'No: a hippo spends most of its time in water, to keep its skin wet.' }
  ];

  GG.WHERELIVE_FACTS = [
    'A habitat is the place where a plant or animal lives. It gives it what it needs to survive.',
    'Different animals live in different habitats, because they need different things.',
    'Adaptations are special features that help an animal survive in its habitat. They are passed on from generation to generation, over many years.',
    'Thick fur and a layer of fat under the skin help an animal survive somewhere very cold, like a polar bear in the Arctic.',
    'A camel\u2019s hump is filled with fat, not water.',
    'A clownfish lives among a sea anemone\u2019s stinging tentacles. A coat of slime keeps it from being stung.',
    'Hedgehogs have spikes, turtles have shells, bees have stingers, and stick insects are camouflaged, all to stay safe.',
    'A hippo spends most of its time in water, to keep its skin wet, so a desert would not suit it.'
  ];

  function ell(c, x, y, rx, ry, a) { c.beginPath(); c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), a || 0, 0, TAU); c.fill(); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(f) { f = clamp(f, 0, 1); return f * f * (3 - 2 * f); }
  function animalOf(id) { for (var i = 0; i < ANIMALS.length; i++) if (ANIMALS[i].id === id) return ANIMALS[i]; return null; }
  function namesOf(A) { return A.kind === 'home' ? HOMES : SAFE; }
  function choicesOf(A) { var N = namesOf(A); return A.opts.map(function (id) { return { id: id, label: N[id] }; }); }
  /* today's three, in the day's own order: two habitats and one way of staying safe */
  function order() {
    var o = GG.answerOrder ? GG.answerOrder('wherelive-order', ANIMALS.length) : ANIMALS.map(function (x, i) { return i; }), out = [], skip = [], i;
    for (i = 0; i < o.length && out.length < PER_DAY; i++) {
      var A = ANIMALS[o[i]];
      var safes = out.filter(function (U) { return U.kind === 'safe'; }).length, homes = out.length - safes;
      if ((A.kind === 'safe' && safes >= 1) || (A.kind === 'home' && homes >= PER_DAY - 1)) { skip.push(A); continue; }
      out.push(A);
    }
    for (i = 0; out.length < PER_DAY && i < skip.length; i++) out.push(skip[i]);
    return out;
  }
  function label(c, s, x, y, col, mw) {
    c.fillStyle = col || '#3a3020'; c.font = '700 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(s, x, y, mw || 200);
  }

  /* the habitat round the animal, faded in by a */
  function drawHome(c, id, a) {
    var i;
    c.save(); c.globalAlpha = clamp(a, 0, 1);
    if (id === 'desert') {
      c.fillStyle = '#f8d88a'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#ffe24a'; ell(c, 500, 90, 34, 34);
      c.fillStyle = '#e8b860';
      c.beginPath(); c.moveTo(0, 260); c.quadraticCurveTo(150, 190, 300, 250); c.quadraticCurveTo(450, 300, 600, 230); c.lineTo(600, 400); c.lineTo(0, 400); c.fill();
      c.fillStyle = '#d8a050'; c.beginPath(); c.moveTo(0, 320); c.quadraticCurveTo(200, 280, 380, 330); c.quadraticCurveTo(500, 360, 600, 320); c.lineTo(600, 400); c.lineTo(0, 400); c.fill();
    } else if (id === 'arctic') {
      c.fillStyle = '#d8ecf8'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#6aa0c8'; c.fillRect(0, 230, CW, 170);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(40, 250); c.lineTo(560, 240); c.lineTo(580, 330); c.lineTo(20, 340); c.closePath(); c.fill();
      c.fillStyle = '#e4f0f8'; c.beginPath(); c.moveTo(80, 250); c.lineTo(150, 170); c.lineTo(230, 248); c.fill();
      c.beginPath(); c.moveTo(400, 244); c.lineTo(470, 150); c.lineTo(540, 242); c.fill();
    } else if (id === 'reef' || id === 'shore') {
      if (id === 'reef') {
        c.fillStyle = '#2a8ac8'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = 'rgba(255,255,255,0.12)'; for (i = 0; i < 6; i++) c.fillRect(i * 110 + 20, 0, 30, 400);
        c.fillStyle = '#e8d8a0'; c.fillRect(0, 340, CW, 60);
        var cols = ['#f06a8a', '#f0a040', '#b070e0', '#f05a40'];
        for (i = 0; i < 7; i++) {
          c.fillStyle = cols[i % 4]; var bx = 40 + i * 86, bh = 60 + (i % 3) * 30;
          c.fillRect(bx, 340 - bh, 14, bh); ell(c, bx + 7, 340 - bh, 16, 12); ell(c, bx - 10, 340 - bh * 0.6, 10, 8); ell(c, bx + 24, 340 - bh * 0.7, 10, 8);
        }
        /* the anemone */
        c.strokeStyle = '#c8e070'; c.lineWidth = 6; c.lineCap = 'round';
        for (i = 0; i < 11; i++) { c.beginPath(); c.moveTo(300 + (i - 5) * 8, 340); c.quadraticCurveTo(300 + (i - 5) * 16, 300, 300 + (i - 5) * 22 + Math.sin(i) * 10, 250); c.stroke(); }
      } else {
        c.fillStyle = '#a8d8f8'; c.fillRect(0, 0, CW, CH);
        c.fillStyle = '#3a8ac0'; c.fillRect(0, 150, CW, 110);
        c.fillStyle = '#f0dca0'; c.beginPath(); c.moveTo(0, 250); c.quadraticCurveTo(300, 230, 600, 260); c.lineTo(600, 400); c.lineTo(0, 400); c.fill();
        c.fillStyle = '#8a8478'; ell(c, 110, 330, 60, 30); ell(c, 500, 340, 70, 34);
        c.fillStyle = '#5aa0c8'; ell(c, 500, 336, 36, 12);
      }
    } else if (id === 'wood') {
      c.fillStyle = '#cde8b0'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#7ab05a'; c.fillRect(0, 320, CW, 80);
      for (i = 0; i < 5; i++) {
        var tx = 40 + i * 130;
        c.fillStyle = '#7a5434'; c.fillRect(tx - 14, 120, 28, 210);
        c.fillStyle = i % 2 ? '#4a9a3a' : '#3a8a32'; ell(c, tx, 110, 66, 74);
      }
    } else if (id === 'rain') {
      c.fillStyle = '#2a6a3a'; c.fillRect(0, 0, CW, CH);
      c.fillStyle = '#1a4a28'; c.fillRect(0, 330, CW, 70);
      for (i = 0; i < 9; i++) {
        c.fillStyle = ['#3a9a4a', '#2a8a3a', '#4aaa50'][i % 3];
        ell(c, 30 + i * 70, 40 + (i % 3) * 30, 70, 50);
        c.save(); c.translate(20 + i * 70, 300); c.rotate(-0.6 + (i % 4) * 0.4); ell(c, 0, -40, 18, 50); c.restore();
      }
      c.strokeStyle = '#5a8a2a'; c.lineWidth = 4;
      for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(80 + i * 140, 0); c.quadraticCurveTo(100 + i * 140, 120, 70 + i * 140, 200); c.stroke(); }
    }
    c.restore();
  }
  /* the animal at (x, y); glow (0 to 1) lights up the part that keeps it safe */
  function drawAnimal(c, id, x, y, glow) {
    var i;
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    var lit = 'rgba(255,214,90,' + clamp(glow, 0, 1).toFixed(3) + ')';
    if (id === 'camel') {
      c.fillStyle = '#c8945a';
      ell(c, x, y, 80, 40); ell(c, x - 6, y - 40, 34, 30);
      c.fillRect(x - 60, y + 20, 12, 80); c.fillRect(x - 30, y + 20, 12, 80); c.fillRect(x + 30, y + 20, 12, 80); c.fillRect(x + 56, y + 20, 12, 80);
      c.beginPath(); c.moveTo(x + 66, y - 10); c.quadraticCurveTo(x + 96, y - 40, x + 96, y - 80); c.lineTo(x + 114, y - 82); c.quadraticCurveTo(x + 112, y - 30, x + 74, y + 10); c.fill();
      ell(c, x + 112, y - 86, 22, 13);
      c.fillStyle = '#222'; ell(c, x + 116, y - 92, 3, 3);
    } else if (id === 'bear') {
      c.fillStyle = '#f6f2e8'; c.strokeStyle = '#c8c0b0'; c.lineWidth = 2;
      ell(c, x, y, 86, 50); ell(c, x + 86, y - 22, 34, 28);
      c.fillRect(x - 70, y + 20, 26, 60); c.fillRect(x - 30, y + 26, 26, 56); c.fillRect(x + 30, y + 26, 26, 56); c.fillRect(x + 60, y + 20, 26, 60);
      ell(c, x - 57, y + 82, 18, 8); ell(c, x + 73, y + 82, 18, 8);
      c.beginPath(); c.ellipse(x, y, 86, 50, 0, 0, TAU); c.stroke();
      c.beginPath(); c.ellipse(x + 86, y - 22, 34, 28, 0, 0, TAU); c.stroke();
      ell(c, x, y, 84, 48); ell(c, x + 86, y - 22, 32, 26);
      ell(c, x + 76, y - 46, 9, 8);
      c.fillStyle = '#222'; ell(c, x + 118, y - 20, 5, 4); ell(c, x + 96, y - 30, 3, 3);
    } else if (id === 'clown') {
      c.fillStyle = '#f07a20'; ell(c, x, y, 54, 30);
      c.beginPath(); c.moveTo(x - 46, y); c.lineTo(x - 82, y - 26); c.lineTo(x - 82, y + 26); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; c.fillRect(x + 18, y - 28, 12, 56); c.fillRect(x - 14, y - 30, 12, 60); c.fillRect(x - 46, y - 18, 10, 36);
      c.strokeStyle = '#222'; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, 54, 30, 0, 0, TAU); c.stroke();
      c.fillStyle = '#222'; ell(c, x + 38, y - 8, 4, 4);
    } else if (id === 'squirrel') {
      c.fillStyle = '#b8582a';
      c.beginPath(); c.moveTo(x - 30, y + 30); c.bezierCurveTo(x - 130, y + 10, x - 120, y - 110, x - 50, y - 90); c.bezierCurveTo(x - 80, y - 60, x - 70, y, x - 20, y + 10); c.fill();
      ell(c, x, y + 10, 36, 44); ell(c, x + 26, y - 40, 24, 22);
      c.beginPath(); c.moveTo(x + 20, y - 58); c.lineTo(x + 26, y - 78); c.lineTo(x + 34, y - 58); c.fill();
      c.fillStyle = '#f0d0a0'; ell(c, x + 6, y + 18, 18, 26);
      c.fillStyle = '#222'; ell(c, x + 34, y - 44, 3.5, 3.5);
    } else if (id === 'iguana') {
      c.fillStyle = '#5aa04a';
      ell(c, x, y, 70, 24);
      c.beginPath(); c.moveTo(x - 60, y - 4); c.quadraticCurveTo(x - 160, y + 10, x - 200, y + 60); c.lineTo(x - 192, y + 64); c.quadraticCurveTo(x - 150, y + 24, x - 60, y + 10); c.fill();
      ell(c, x + 80, y - 10, 30, 18);
      c.fillRect(x - 40, y + 14, 10, 34); c.fillRect(x + 30, y + 14, 10, 34);
      c.fillStyle = '#3a8030';
      for (i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x - 50 + i * 14, y - 20); c.lineTo(x - 44 + i * 14, y - 36); c.lineTo(x - 38 + i * 14, y - 20); c.fill(); }
      c.fillStyle = '#222'; ell(c, x + 92, y - 16, 3.5, 3.5);
    } else if (id === 'crab') {
      c.strokeStyle = '#c04a1a'; c.lineWidth = 6;
      for (i = 0; i < 4; i++) {
        c.beginPath(); c.moveTo(x - 30, y + 4 + i * 6); c.lineTo(x - 64, y + 10 + i * 12); c.lineTo(x - 76, y + 34 + i * 10); c.stroke();
        c.beginPath(); c.moveTo(x + 30, y + 4 + i * 6); c.lineTo(x + 64, y + 10 + i * 12); c.lineTo(x + 76, y + 34 + i * 10); c.stroke();
      }
      c.beginPath(); c.moveTo(x - 30, y - 10); c.lineTo(x - 52, y - 40); c.moveTo(x + 30, y - 10); c.lineTo(x + 52, y - 40); c.stroke();
      c.fillStyle = '#e0602a'; ell(c, x, y, 48, 32);
      ell(c, x - 58, y - 52, 16, 12, -0.6); ell(c, x + 58, y - 52, 16, 12, 0.6);
      c.fillStyle = '#222'; ell(c, x - 12, y - 30, 4, 4); ell(c, x + 12, y - 30, 4, 4);
    } else if (id === 'hedgehog') {
      c.strokeStyle = glow > 0 ? lit : '#5a4030'; c.lineWidth = 3;
      for (i = 0; i < 40; i++) { var a = Math.PI * (1.05 + i / 40 * 0.95); c.beginPath(); c.moveTo(x - 10 + Math.cos(a) * 50, y + Math.sin(a) * 36); c.lineTo(x - 10 + Math.cos(a) * 76, y + Math.sin(a) * 56); c.stroke(); }
      c.fillStyle = '#7a5a40'; ell(c, x - 10, y, 70, 44);
      c.fillStyle = '#d8b890'; ell(c, x + 58, y + 14, 28, 20);
      c.fillStyle = '#222'; ell(c, x + 84, y + 14, 5, 4); ell(c, x + 62, y + 6, 3, 3);
    } else if (id === 'turtle') {
      c.fillStyle = '#7aa05a';
      ell(c, x + 90, y + 6, 24, 18); ell(c, x - 70, y + 34, 16, 12); ell(c, x + 60, y + 34, 16, 12); ell(c, x - 86, y + 10, 12, 8);
      c.fillStyle = '#6a8a3a'; c.beginPath(); c.ellipse(x, y, 84, 56, 0, Math.PI, 0); c.lineTo(x + 84, y + 14); c.lineTo(x - 84, y + 14); c.closePath(); c.fill();
      c.strokeStyle = glow > 0 ? lit : '#4a6a2a'; c.lineWidth = glow > 0 ? 6 : 3;
      c.beginPath(); c.ellipse(x, y, 84, 56, 0, Math.PI, 0); c.lineTo(x + 84, y + 14); c.lineTo(x - 84, y + 14); c.closePath(); c.stroke();
      c.lineWidth = 3; c.strokeStyle = '#4a6a2a';
      c.beginPath(); c.moveTo(x - 30, y - 50); c.lineTo(x - 40, y + 12); c.moveTo(x + 30, y - 50); c.lineTo(x + 40, y + 12); c.moveTo(x - 76, y - 20); c.lineTo(x + 76, y - 20); c.stroke();
      c.fillStyle = '#222'; ell(c, x + 100, y, 3.5, 3.5);
    } else if (id === 'stick') {
      /* twigs all round, and the stick insect among them */
      c.strokeStyle = '#7a5a34'; c.lineWidth = 6;
      [[60, 120, 260, 180], [340, 90, 560, 170], [120, 300, 300, 250], [380, 300, 540, 260]].forEach(function (t) { c.beginPath(); c.moveTo(t[0], t[1]); c.lineTo(t[2], t[3]); c.stroke(); });
      c.strokeStyle = glow > 0 ? lit : '#8a6a3c'; c.lineWidth = glow > 0 ? 9 : 7;
      c.beginPath(); c.moveTo(x - 110, y + 10); c.lineTo(x + 110, y - 10); c.stroke();
      c.lineWidth = 3; c.strokeStyle = '#8a6a3c';
      for (i = 0; i < 3; i++) { var lx = x - 30 + i * 30; c.beginPath(); c.moveTo(lx, y); c.lineTo(lx - 16, y + 40); c.moveTo(lx, y); c.lineTo(lx + 6, y - 40); c.stroke(); }
      c.beginPath(); c.moveTo(x + 110, y - 10); c.lineTo(x + 150, y - 40); c.moveTo(x + 110, y - 10); c.lineTo(x + 152, y - 20); c.stroke();
    } else if (id === 'bee') {
      c.fillStyle = 'rgba(230,240,255,0.85)'; ell(c, x - 6, y - 46, 30, 18, -0.4); ell(c, x + 22, y - 46, 30, 18, 0.4);
      c.fillStyle = '#f0c020'; ell(c, x, y, 60, 38);
      c.fillStyle = '#2a2218'; c.fillRect(x - 24, y - 36, 14, 72); c.fillRect(x + 4, y - 38, 14, 76);
      ell(c, x + 64, y - 4, 24, 22);
      c.fillStyle = glow > 0 ? lit : '#2a2218';
      c.beginPath(); c.moveTo(x - 58, y - 8); c.lineTo(x - 92 - glow * 6, y); c.lineTo(x - 58, y + 8); c.closePath(); c.fill();
      c.fillStyle = '#ffffff'; ell(c, x + 72, y - 10, 5, 5);
    }
    c.restore();
  }

  /* ------------------------------------------------------------------ */
  var HW = GG.WhereLive = {
    v: null, open_: false, _ticks: 0, _hintT: 0, _entry: { y: 0, wherelive: true }, _bound: false, _spot: undefined, _spotProps: null, _spotKey: '', _spotStamp: -1, _spr: null, _raf: 0,
    ANIMALS: ANIMALS, HOMES: HOMES, SAFE: SAFE, QS: QS, RUN: RUN, HOLD: HOLD, PER_DAY: PER_DAY,
    order: order, choicesOf: choicesOf,
    /* ---------- where it is ---------- */
    spotReady: function () { return this._ticks >= WAIT; },
    spot: function () { return GG.tableSpot(this, 54, 300, -1180, 4, true, 2); },
    labelOf: function () { return ['WHERE', 'habitat table']; },
    promptOf: function () {
      return this.canStart() ? 'Tap to try the habitat table' : 'Tap to look at today\u2019s habitat table';
    },

    /* ---------- in the world ---------- */
    /* a table with a picture board on a little easel, painted once */
    sprite: function () {
      if (this._spr) return this._spr;
      var cv = document.createElement('canvas'), S = 3, OX = 26, OY = 46;
      cv.width = 52 * S; cv.height = 50 * S;
      var c = cv.getContext('2d');
      if (c) {
        c.setTransform(S, 0, 0, S, OX * S, OY * S);
        c.fillStyle = 'rgba(30,40,20,0.2)'; ell(c, 0, 3, 24, 4.5);
        c.fillStyle = '#8a6440'; c.fillRect(-19, -10, 3, 12); c.fillRect(16, -10, 3, 12);
        c.fillStyle = '#c49a68'; c.fillRect(-22, -14, 44, 5);
        c.fillStyle = '#a87c50'; c.fillRect(-22, -10, 44, 1.5);
        c.fillStyle = '#fffaf0'; c.fillRect(-15, -36, 30, 22);
        c.fillStyle = '#f8d88a'; c.fillRect(-13, -34, 13, 9);
        c.fillStyle = '#d8ecf8'; c.fillRect(0, -34, 13, 9);
        c.fillStyle = '#2a8ac8'; c.fillRect(-13, -25, 13, 9);
        c.fillStyle = '#4a9a3a'; c.fillRect(0, -25, 13, 9);
      }
      this._spr = cv;
      return cv;
    },
    draw: function () {
      var v = this.v, cv = GG.$('hw-stage');
      if (!v || !cv) return;
      var c = cv.getContext('2d'), dpr = this._dpr || 1, now = Date.now(), i;
      if (!c) return;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      var Tm = GG.Time || {}, night = Tm.minutes < 7 * 60 || Tm.minutes >= 19 * 60;
      /* which animal is on show: the one running, else the next, else the last one done */
      var A = v.run || (v.stage === 'guess' ? this.nextAnimal() : null), t = -1;
      if (!A && v.last) A = animalOf(v.last);
      if (!A) A = order()[0];
      if (v.stage === 'run' && v.run) {
        var el = (now - v.runT0) / 1000;
        t = Math.min(el, RUN);
        if (el >= RUN) this.tell();
        if (el >= RUN + HOLD) { this.finished(); if (v.stage === 'guess') { this.draw(); return; } }
      } else if (v.last === A.id) t = RUN;
      var f = t < 0 ? 0 : t / RUN, k = ease(f / 0.7);
      /* a plain board, then the habitat fills in round the animal */
      c.fillStyle = '#fffaf0'; c.fillRect(0, 0, CW, CH);
      c.strokeStyle = '#e8dcc0'; c.lineWidth = 2;
      for (i = 0; i < 12; i++) { c.beginPath(); c.moveTo(0, 40 + i * 32); c.lineTo(CW, 40 + i * 32); c.stroke(); }
      var ay = A.id === 'clown' ? 220 : A.id === 'bee' ? 200 : 250;
      if (A.kind === 'home' && t >= 0) drawHome(c, A.ans, k);
      if (A.id === 'clown' && !(t >= 0)) { c.fillStyle = '#d8ecf8'; c.fillRect(0, 0, CW, CH); }
      drawAnimal(c, A.id, 300, ay, A.kind === 'safe' && t >= 0 ? k : 0);
      if (A.kind === 'safe' && t >= 0 && k > 0.9) label(c, SAFE[A.ans].replace(/^An? /, '').toLowerCase() + (A.ans === 'hide' ? ': it looks like a twig' : ''), 300, 336, '#3a3020', 320);
      if (A.kind === 'home' && t >= 0 && k > 0.9) {
        c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(200, 40, 200, 28);
        var hn = HOMES[A.ans].replace(/^(The|An?) /, '');
        label(c, hn === 'Arctic' ? hn : hn.toLowerCase(), 300, 54, '#3a3020', 180);
      }
      if (t >= 0 && f >= 1) {
        var said = this.got()[A.id], ok = said === A.ans;
        c.fillStyle = 'rgba(255,255,255,0.92)'; c.fillRect(160, 362, 280, 30);
        c.fillStyle = ok ? '#3e7a2a' : '#b0583a'; c.font = '800 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(namesOf(A)[A.ans] + (ok ? '  \u2713' : '  \u2717'), 300, 378, 260);
      }
      /* the three animals along the top, with a tick or a cross once done */
      var G = this.got(), O = order(), running = v.stage === 'run';
      c.font = '800 16px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      for (i = 0; i < O.length; i++) {
        var o2 = O[i], tx = 104 + i * 196, done = o2.id in G && !(running && o2 === v.run);
        c.fillStyle = o2 === A ? 'rgba(240,176,48,0.9)' : 'rgba(255,255,255,0.88)';
        c.fillRect(tx - 92, 6, 184, 26);
        c.fillStyle = '#3a3a28'; c.fillText(o2.name, done ? tx - 10 : tx, 19, done ? 160 : 174);
        if (done) { var ok2 = G[o2.id] === o2.ans; c.fillStyle = ok2 ? '#3a8a2a' : '#b0482a'; c.fillText(ok2 ? '\u2713' : '\u2717', tx + 78, 19); }
      }
      if (night) { c.fillStyle = 'rgba(20,24,60,0.2)'; c.fillRect(0, 0, CW, CH); }
    }
  };
  GG.pickTable(HW, {
    key: 'wherelive', pre: 'hw', per: PER_DAY, order: order, qs: QS, facts: GG.WHERELIVE_FACTS, next: 'nextAnimal',
    right: function (A) { return A.ans; },
    choices: function (A) { return choicesOf(A); },
    ask: function (n, A) {
      return (n === 1 ? 'A habitat is the place where an animal lives, and it gives the animal what it needs to survive. ' : '') +
        'Animal ' + n + ' of 3: ' + A.ask;
    },
    run: 'The board fills in\u2026', more: 'And a question about habitats:',
    rest: 'Those were today\u2019s three animals. Come back tomorrow for three more.',
    done: function (n, pay) { return 'That is all three animals for today. You said ' + n + ' of 3 right. \u2726 +' + pay + '.'; },
    note: function (D, qn) { return 'Days at the habitat table: ' + D.days + '. Days with all three right: ' + D.right + '. Best: ' + D.best + ' of 3. Questions answered: ' + qn + ' of ' + QS.length + '.'; }
  });
  GG.tableBase(HW, { key: 'wherelive', pre: 'hw', hint: 'Near here there is a table with a picture board of habitats. Where does each animal live?', wait: WAIT, qs: QS, cw: CW, ch: CH });
})(window.GG = window.GG || {});
