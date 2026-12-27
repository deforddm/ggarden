/* Guin's Garden - v1.306: Permian, Triassic, Jurassic or Cretaceous?

   A dinosaur timeline: on the left of the card, a picture from one of four
   periods of deep time, like Dimetrodon with the sail on its back, the
   first little dinosaurs on two legs, Stegosaurus with its
   plates or Triceratops with its three horns; on the right, a dark board
   with a timeline from 299 million years ago to 66 million years ago, in
   four bands, one for each period, with an animal of that time over each
   band. Each day three cards come up, one at a time, out of twelve, and
   she says which period the card is about: the Permian, the Triassic, the
   Jurassic or the Cretaceous. Then that band lights up in gold, and its
   animal grows above it. The fossil table has dinosaur footprints and
   bones, but no table says when the dinosaurs lived.
   Every fact was checked (December 2026):
   - Natural History Museum, London, "When did dinosaurs live?": the
     Mesozoic Era is divided into the Triassic, Jurassic and Cretaceous;
     "The Triassic Period: the rise of the dinosaurs": the Triassic lasted
     from 252 to 201 million years ago, beginning after the Great Dying,
     which by some estimations made up to 90% of all species extinct; the
     continents formed one giant landmass, Pangaea; the first dinosaurs
     appear in the fossil record about 240 million years ago, small
     creatures that walked on two legs; by 228 million years ago the
     first pterosaurs, the earliest vertebrates to evolve powered flight;
     by 225 million years ago the mammaliaformes, likely small and
     nocturnal; "The Jurassic Period": from 201.4 to 145 million years
     ago; Pangaea started splitting into Laurasia and Gondwana; a much
     warmer planet, with no ice caps at either pole; Stegosaurus,
     Brachiosaurus and Diplodocus; Archaeopteryx, sometimes known as the
     first bird, a Late Jurassic dinosaur; "The Cretaceous Period": from 145
     to 66 million years ago; Tyrannosaurus and Triceratops only lived at
     the end, around 68 to 66 million years ago; by its end flowering
     plants were a much more prominent part of the planet's plants, and the
     continents had moved almost to where they are today; it ended with a
     large asteroid crash-landing off the coast of Mexico, 66 million years
     ago.
   - NHM Dino Directory: Stegosaurus, Late Jurassic, 152 to 145 million
     years ago, 9 m, bony plates along its back, a spiked tail, a brain
     around the size of a plum; Archaeopteryx, 'ancient wing', Late
     Jurassic, broad feathered wings, roughly the size of a magpie;
     Tyrannosaurus, 'tyrant lizard', 12 m, surprisingly small arms, some
     skulls over 1.5 m long, longer than people are tall; Triceratops,
     'three-horned face', 9 m, a frill nearly one metre across.
   - University of California Museum of Paleontology, "The Permian": it
     began 299 million years ago, the last period of the Paleozoic; modern
     conifers first appear in its fossil record; it ended with the largest
     mass extinction recorded in the history of life on Earth.
   - Harvard Museum of Natural History, "What's in a name: Dimetrodon":
     neither a reptile nor a dinosaur; it lived at the beginning of the
     Permian and appeared 60 million years before the first dinosaurs; a
     large sail on its back; one of the predecessors to mammals.
   Sparkles: 1 for each day's three, 1 more when all three were right, and
   1 for each of eight questions answered (one a day, after the three).
   Saved: Save.data.dinotimes = { days, right (days with all three right),
   best, day, got (that day's answers: card id -> kind id), gotDay, q,
   qDay, qId, hinted }. */
(function (GG) {
  'use strict';
  var label = GG.dr.pillFn('rgba(30,24,20,0.84)');
  var rect = GG.dr.rect, nib = GG.dr.nib, sline = GG.dr.sline;
  var clamp = GG.dr.clamp, ease = GG.dr.ease, circ = GG.dr.circ, ell = GG.dr.ell;
  var WAIT = 7035;
  var CW = 600, CH = 400;
  var PER_DAY = 3;
  var KINDS = [
    { id: 'perm', name: 'Permian', short: 'Permian', secret: 'Before the dinosaurs' },
    { id: 'tri', name: 'Triassic', short: 'Triassic', secret: 'Dinosaurs begin' },
    { id: 'jur', name: 'Jurassic', short: 'Jurassic', secret: 'The middle period' },
    { id: 'cret', name: 'Cretaceous', short: 'Cretaceous', secret: 'Dinosaurs\u2019 last days' }
  ];
  var CARDS = [
    { id: 'sail', k: 'perm', name: 'A sail on its back', ask: 'It had a tall sail on its back, and lived 60 million years before the first dinosaurs.',
      says: 'Permian! Dimetrodon, with the sail on its back, lived early in the Permian. It was not a dinosaur.' },
    { id: 'cones', k: 'perm', name: 'The first conifers', ask: 'Trees like today\u2019s pines and other conifers first appear in the fossil record from this time.',
      says: 'Permian! Modern conifers first appear in the fossil record of the Permian.' },
    { id: 'dying', k: 'perm', name: 'The Great Dying', ask: 'It ended with the largest mass extinction ever, when up to 9 in 10 kinds of living thing died out.',
      says: 'Permian! The Permian ended with the Great Dying, the largest mass extinction in the history of life on Earth.' },
    { id: 'mammals', k: 'tri', name: 'Early mammal kin', ask: 'The first close relatives of mammals appeared, small and probably busy at night.',
      says: 'Triassic! By 225 million years ago, close relatives of mammals had appeared, small and probably out at night.' },
    { id: 'firstdino', k: 'tri', name: 'Small, on two legs', ask: 'The very first dinosaurs appeared: small creatures that walked on two legs.',
      says: 'Triassic! The first dinosaurs appear in the fossil record about 240 million years ago.' },
    { id: 'flyer', k: 'tri', name: 'The first pterosaurs', ask: 'The first pterosaurs appeared, the earliest animals with backbones to fly by flapping.',
      says: 'Triassic! By 228 million years ago the first pterosaurs had appeared, the earliest vertebrates to fly.' },
    { id: 'plates', k: 'jur', name: 'Plates and spikes', ask: 'A dinosaur 9 m long, with bony plates along its back, a spiked tail and a brain the size of a plum.',
      says: 'Jurassic! Stegosaurus lived in the Late Jurassic, 152 to 145 million years ago.' },
    { id: 'wing', k: 'jur', name: 'Ancient wing', ask: 'A dinosaur the size of a magpie, with broad feathered wings, sometimes called the first bird.',
      says: 'Jurassic! Archaeopteryx, whose name means ancient wing, lived in the Late Jurassic.' },
    { id: 'split', k: 'jur', name: 'Splitting in two', ask: 'The giant landmass Pangaea started splitting into two, Laurasia and Gondwana.',
      says: 'Jurassic! During the Jurassic, Pangaea started splitting into Laurasia and Gondwana.' },
    { id: 'trex', k: 'cret', name: 'Tiny arms, big skull', ask: 'A tyrant lizard 12 m long, with surprisingly small arms and a skull that could be longer than a person is tall.',
      says: 'Cretaceous! Tyrannosaurus rex lived at the very end of the Cretaceous, 68 to 66 million years ago.' },
    { id: 'horns', k: 'cret', name: 'Three-horned face', ask: 'Its name means three-horned face, and its frill could reach nearly 1 m across.',
      says: 'Cretaceous! Triceratops lived at the end of the Cretaceous, 68 to 66 million years ago.' },
    { id: 'rock', k: 'cret', name: 'A crash off Mexico', ask: 'It ended 66 million years ago, when a large asteroid crash-landed in the sea off Mexico.',
      says: 'Cretaceous! The Cretaceous ended 66 million years ago, after a large asteroid crash-landed off the coast of Mexico.' }
  ];
  var RUN = 3.6, HOLD = 2.4;
  var QS = [
    { id: 'dimetro', q: 'Was Dimetrodon a dinosaur?',
      opts: ['No', 'Yes, the biggest one', 'Yes, the first one'], right: 0,
      why: 'Dimetrodon was not a dinosaur. It lived 60 million years before the first dinosaurs.' },
    { id: 'first', q: 'In which period did the first dinosaurs appear?',
      opts: ['The Triassic', 'The Cretaceous', 'Last century'], right: 0,
      why: 'The first dinosaurs appear in the fossil record about 240 million years ago, in the Triassic.' },
    { id: 'name', q: 'What does the name Triceratops mean?',
      opts: ['Three-horned face', 'Fast runner', 'Long neck'], right: 0,
      why: 'Triceratops means three-horned face.' },
    { id: 'end', q: 'What ended the Cretaceous, 66 million years ago?',
      opts: ['A large asteroid crash', 'A very long, snowy winter', 'A huge flood'], right: 0,
      why: 'A large asteroid crash-landed off the coast of Mexico, 66 million years ago.' },
    { id: 'order', q: 'Which of these periods came first?',
      opts: ['The Permian', 'The Jurassic', 'The Cretaceous'], right: 0,
      why: 'The Permian came first, then the Triassic, the Jurassic and the Cretaceous.' },
    { id: 'pangaea', q: 'Which giant landmass started splitting apart in the Jurassic?',
      opts: ['Pangaea', 'Atlantis', 'Antarctica'], right: 0,
      why: 'Pangaea started splitting into two, Laurasia and Gondwana, during the Jurassic.' },
    { id: 'brain', q: 'How big was a Stegosaurus\u2019s brain?',
      opts: ['About the size of a plum', 'As big as a car', 'Bigger than a whale\u2019s'], right: 0,
      why: 'A Stegosaurus\u2019s brain was around the size of a plum, though it was 9 m long.' },
    { id: 'fly', q: 'What were the first pterosaurs the first backboned animals to do?',
      opts: ['Fly by flapping', 'Swim', 'Dig'], right: 0,
      why: 'Pterosaurs were the earliest vertebrates to fly by flapping, by 228 million years ago.' }
  ];
  GG.DINOTIME_FACTS = [
    'Scientists divide the time of the dinosaurs, the Mesozoic Era, into three periods: the Triassic, the Jurassic and the Cretaceous. The Permian came just before.',
    'The Permian began about 299 million years ago. Modern conifers first appear in its fossil record.',
    'Dimetrodon, with the sail on its back, lived early in the Permian. It was neither a reptile nor a dinosaur, but a distant forerunner of mammals.',
    'The Permian ended with the Great Dying, the largest mass extinction in the history of life on Earth, when up to 9 in 10 of all species died out.',
    'The Triassic lasted from 252 to 201 million years ago. All the continents were joined in one giant landmass, Pangaea.',
    'The first dinosaurs appeared about 240 million years ago: small creatures that walked on two legs. By 228 million years ago the first pterosaurs had appeared.',
    'The Jurassic lasted from 201 to 145 million years ago. Pangaea started splitting into two, and there was no ice at either pole.',
    'Stegosaurus, Brachiosaurus and Diplodocus lived in the Late Jurassic, and so did Archaeopteryx, sometimes called the first bird.',
    'The Cretaceous lasted from 145 to 66 million years ago. By its end, flowering plants were much more common, and the continents were almost where they are today.',
    'Tyrannosaurus rex and Triceratops lived at the very end of the Cretaceous, 68 to 66 million years ago, before a large asteroid crash-landed off the coast of Mexico.'
  ];

  /* ---------- small drawings: each animal side on, facing right, standing on y ---------- */
  var TAU = Math.PI * 2, GOLD = '#ffd84a';
  function legs(c, col, w, pts) { nib(c, col, w); for (var i = 0; i < pts.length; i += 4) sline(c, pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); }
  function dimetro(c, x, y, s, col, sail) {
    var u = s * 10, i, cx = x - 0.1 * u, rx = 3.3 * u, ry = 4.6 * u, by = y - 2.6 * u;
    legs(c, col, 0.8 * u, [x - 2.6 * u, y - 1.6 * u, x - 3.4 * u, y, x + 2.2 * u, y - 1.6 * u, x + 3 * u, y]);
    c.fillStyle = sail || col; c.beginPath(); c.ellipse(cx, by, rx, ry, 0, Math.PI, TAU); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.32)', Math.max(1, 0.28 * u));
    for (i = -3; i <= 3; i++) { var px = cx + i * rx / 3.6, top = by - ry * Math.sqrt(1 - Math.pow((px - cx) / rx, 2)) * 0.94; sline(c, px, by, px, top); }
    c.fillStyle = col; ell(c, x, y - 2.2 * u, 4.2 * u, 1.2 * u);
    c.beginPath(); c.moveTo(x - 4 * u, y - 2.6 * u); c.quadraticCurveTo(x - 7 * u, y - 1.8 * u, x - 9 * u, y - 0.6 * u); c.lineTo(x - 4 * u, y - 1.6 * u); c.fill();
    ell(c, x + 4.9 * u, y - 2.5 * u, 1.9 * u, 0.95 * u);
    c.fillStyle = '#100c08'; circ(c, x + 5.3 * u, y - 2.8 * u, 0.22 * u);
  }
  function biped(c, x, y, s, col) {
    var u = s * 10;
    nib(c, col, 0.6 * u); c.beginPath(); c.moveTo(x - 0.3 * u, y - 3.2 * u); c.lineTo(x + 0.7 * u, y - 1.6 * u); c.lineTo(x + 0.3 * u, y); c.stroke();
    c.beginPath(); c.moveTo(x - 0.3 * u, y - 3.2 * u); c.lineTo(x - 1.3 * u, y - 1.5 * u); c.lineTo(x - 2.1 * u, y - 0.5 * u); c.stroke();
    c.fillStyle = col; ell(c, x, y - 3.6 * u, 1.9 * u, 1.05 * u);
    c.beginPath(); c.moveTo(x - 1.6 * u, y - 4.1 * u); c.quadraticCurveTo(x - 4 * u, y - 4.4 * u, x - 6 * u, y - 4.9 * u); c.lineTo(x - 1.6 * u, y - 3.1 * u); c.fill();
    nib(c, col, 0.75 * u); sline(c, x + 1.5 * u, y - 4 * u, x + 2.5 * u, y - 5 * u);
    c.fillStyle = col; ell(c, x + 3.2 * u, y - 5.3 * u, 1.2 * u, 0.62 * u);
    nib(c, col, 0.35 * u); sline(c, x + 1.4 * u, y - 3.5 * u, x + 2.2 * u, y - 2.8 * u);
    c.fillStyle = '#100c08'; circ(c, x + 3.4 * u, y - 5.5 * u, 0.18 * u);
  }
  function stego(c, x, y, s, col, plate) {
    var u = s * 10, i;
    legs(c, col, 1.3 * u, [x - 3 * u, y - 2 * u, x - 3.2 * u, y, x - 1.4 * u, y - 2 * u, x - 1.4 * u, y, x + 2 * u, y - 2 * u, x + 2.2 * u, y, x + 3.2 * u, y - 2 * u, x + 3.4 * u, y]);
    c.fillStyle = plate || '#c06040';
    for (i = 0; i < 6; i++) { var px = x - 4 * u + i * 1.5 * u, h = (i === 0 || i === 5 ? 1.6 : 2.6) * u, py = y - 3.4 * u - Math.sin((i + 0.5) / 6 * Math.PI) * 1.4 * u; c.beginPath(); c.moveTo(px - 0.7 * u, py + 0.6 * u); c.lineTo(px, py - h); c.lineTo(px + 0.7 * u, py + 0.6 * u); c.fill(); }
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y - 2.8 * u, 4.6 * u, 1.9 * u, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(x - 4 * u, y - 3 * u); c.quadraticCurveTo(x - 7 * u, y - 3 * u, x - 8.4 * u, y - 4 * u); c.lineTo(x - 4 * u, y - 2 * u); c.fill();
    nib(c, plate || '#c06040', 0.4 * u); sline(c, x - 8 * u, y - 4 * u, x - 8.8 * u, y - 5.4 * u); sline(c, x - 7.4 * u, y - 3.8 * u, x - 7.8 * u, y - 5.2 * u);
    c.fillStyle = col; ell(c, x + 5 * u, y - 1.9 * u, 1.1 * u, 0.7 * u);
    nib(c, col, 1 * u); sline(c, x + 4 * u, y - 2.4 * u, x + 4.6 * u, y - 2 * u);
  }
  function trex(c, x, y, s, col, arm) {
    var u = s * 10;
    legs(c, col, 1.3 * u, [x - 1 * u, y - 4 * u, x - 1.8 * u, y, x + 0.8 * u, y - 4 * u, x + 1.5 * u, y]);
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y - 5 * u, 3 * u, 1.9 * u, -0.25, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(x - 2.6 * u, y - 5.6 * u); c.lineTo(x - 9 * u, y - 4.4 * u); c.lineTo(x - 2.6 * u, y - 3.8 * u); c.fill();
    c.beginPath(); c.moveTo(x + 1.8 * u, y - 7.2 * u); c.lineTo(x + 4.4 * u, y - 7.5 * u); c.lineTo(x + 4.5 * u, y - 6.1 * u); c.lineTo(x + 2.2 * u, y - 5.4 * u); c.closePath(); c.fill();
    nib(c, arm || col, 0.38 * u); sline(c, x + 2.2 * u, y - 4.7 * u, x + 2.9 * u, y - 4.1 * u);
    c.fillStyle = '#100c08'; circ(c, x + 3.5 * u, y - 7 * u, 0.24 * u);
  }
  function trike(c, x, y, s, col, horn, frill) {
    var u = s * 10;
    legs(c, col, 1.4 * u, [x - 2.6 * u, y - 2 * u, x - 2.8 * u, y, x - 1 * u, y - 2 * u, x - 1 * u, y, x + 1.8 * u, y - 2 * u, x + 2 * u, y, x + 3 * u, y - 2 * u, x + 3.2 * u, y]);
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y - 2.8 * u, 4 * u, 1.8 * u, 0, 0, TAU); c.fill();
    c.beginPath(); c.moveTo(x - 3.6 * u, y - 3 * u); c.lineTo(x - 7 * u, y - 2.4 * u); c.lineTo(x - 3.6 * u, y - 2 * u); c.fill();
    c.fillStyle = frill || col; c.beginPath(); c.arc(x + 4.2 * u, y - 3.6 * u, 2.4 * u, Math.PI * 1.05, Math.PI * 1.95); c.closePath(); c.fill();
    c.fillStyle = col; ell(c, x + 5.4 * u, y - 2.6 * u, 1.6 * u, 1 * u);
    nib(c, horn || '#f0e8d0', 0.45 * u); sline(c, x + 5 * u, y - 3.4 * u, x + 6.8 * u, y - 5.2 * u); sline(c, x + 5.6 * u, y - 3.2 * u, x + 7.4 * u, y - 4.6 * u); sline(c, x + 6.6 * u, y - 2.6 * u, x + 7.4 * u, y - 3.2 * u);
  }
  function ptero(c, x, y, s, col) {
    var u = s * 10;
    c.fillStyle = col;
    c.beginPath(); c.moveTo(x - 0.8 * u, y - 0.2 * u); c.lineTo(x - 3.4 * u, y - 4.6 * u); c.lineTo(x - 7.2 * u, y - 3.4 * u); c.quadraticCurveTo(x - 3.6 * u, y - 1.6 * u, x - 0.6 * u, y + 0.6 * u); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x + 0.8 * u, y - 0.2 * u); c.lineTo(x + 3.4 * u, y - 4.6 * u); c.lineTo(x + 7.2 * u, y - 3.4 * u); c.quadraticCurveTo(x + 3.6 * u, y - 1.6 * u, x + 0.6 * u, y + 0.6 * u); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.35)', Math.max(1, 0.3 * u)); sline(c, x - 0.8 * u, y - 0.2 * u, x - 3.4 * u, y - 4.6 * u); sline(c, x - 3.4 * u, y - 4.6 * u, x - 7.2 * u, y - 3.4 * u); sline(c, x + 0.8 * u, y - 0.2 * u, x + 3.4 * u, y - 4.6 * u); sline(c, x + 3.4 * u, y - 4.6 * u, x + 7.2 * u, y - 3.4 * u);
    c.fillStyle = col; ell(c, x, y + 0.2 * u, 1 * u, 1.5 * u);
    circ(c, x, y - 1.6 * u, 0.8 * u);
    c.beginPath(); c.moveTo(x + 0.5 * u, y - 1.9 * u); c.lineTo(x + 3.4 * u, y - 1.1 * u); c.lineTo(x + 0.6 * u, y - 1.1 * u); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - 0.3 * u, y - 2.2 * u); c.lineTo(x - 2 * u, y - 3 * u); c.lineTo(x - 0.6 * u, y - 1.6 * u); c.closePath(); c.fill();
    c.fillStyle = '#100c08'; circ(c, x + 0.3 * u, y - 1.8 * u, 0.18 * u);
  }
  function archaeo(c, x, y, s, col) {
    var u = s * 10, i;
    nib(c, col, 0.4 * u); sline(c, x - 0.4 * u, y - 2 * u, x - 0.8 * u, y); sline(c, x + 0.4 * u, y - 2 * u, x + 0.6 * u, y);
    nib(c, col, 0.45 * u); sline(c, x - 1 * u, y - 2.8 * u, x - 7 * u, y - 2.8 * u);
    c.fillStyle = col; ell(c, x, y - 2.8 * u, 1.6 * u, 1 * u);
    for (i = 0; i < 6; i++) { c.fillStyle = i % 2 ? col : 'rgba(255,255,255,0.25)'; ell(c, x - 2.6 * u - i * 0.8 * u, y - 2.8 * u, 0.9 * u, 0.35 * u); }
    c.fillStyle = col; c.beginPath(); c.moveTo(x - 0.4 * u, y - 3.4 * u); c.lineTo(x - 3 * u, y - 6.4 * u); c.lineTo(x - 1 * u, y - 6.2 * u); c.lineTo(x + 1.6 * u, y - 3.2 * u); c.closePath(); c.fill();
    nib(c, 'rgba(0,0,0,0.25)', Math.max(1, 0.2 * u)); for (i = 0; i < 4; i++) sline(c, x - 0.6 * u - i * 0.5 * u, y - 3.6 * u - i * 0.6 * u, x - 2 * u - i * 0.3 * u, y - 4.4 * u - i * 0.6 * u);
    c.fillStyle = col; circ(c, x + 1.8 * u, y - 3.8 * u, 0.7 * u);
    c.beginPath(); c.moveTo(x + 2.4 * u, y - 4 * u); c.lineTo(x + 3.4 * u, y - 3.7 * u); c.lineTo(x + 2.4 * u, y - 3.5 * u); c.fill();
  }
  function conifer(c, x, y, h, col) {
    nib(c, '#6a4a2a', Math.max(1.5, h * 0.06)); sline(c, x, y, x, y - h * 0.25);
    c.fillStyle = col;
    for (var i = 0; i < 3; i++) { var w = h * (0.32 - i * 0.07), yy = y - h * (0.2 + i * 0.25); c.beginPath(); c.moveTo(x - w, yy); c.lineTo(x, yy - h * 0.38); c.lineTo(x + w, yy); c.closePath(); c.fill(); }
  }
  var LOOK = {
    sail: '#f0d8a0', cones: '#c8e0c0', dying: '#5a7a90', mammals: '#1e2a3a', firstdino: '#e8d8a8', flyer: '#a8cce8',
    plates: '#b8dca0', wing: '#d0e4c0', split: '#4a88c8', trex: '#d8c8a0', horns: '#c8d8a0', rock: '#203048'
  };

  /* ---------- the pictures on the left, painted once ---------- */
  function paintThing(c, id) {
    c.lineCap = 'round'; c.lineJoin = 'round';
    c.save(); c.beginPath(); c.rect(18, 54, 184, 248); c.clip();
    c.fillStyle = LOOK[id]; c.fillRect(18, 54, 184, 248);
    var i, x, y;
    if (id === 'sail') {
      c.fillStyle = '#c8a060'; c.fillRect(18, 250, 184, 52);
      dimetro(c, 122, 262, 1.15, '#6a5a48', '#c87850');
    } else if (id === 'cones') {
      c.fillStyle = '#7a9a5a'; c.fillRect(18, 272, 184, 30);
      conifer(c, 56, 280, 170, '#2e6a3a'); conifer(c, 150, 284, 130, '#3a7a44');
      c.fillStyle = '#8a5a2a'; ell(c, 104, 270, 8, 12); ell(c, 120, 276, 7, 10);
      nib(c, '#5a3a1a', 1.5); for (i = 0; i < 4; i++) { sline(c, 98, 262 + i * 5, 110, 262 + i * 5); }
    } else if (id === 'dying') {
      /* ten kinds of sea life, and nine of them gone */
      for (i = 0; i < 10; i++) {
        x = 48 + (i % 3) * 62; y = 90 + Math.floor(i / 3) * 52; if (i === 9) { x = 110; }
        var alive = i === 4;
        c.fillStyle = alive ? '#f0c060' : 'rgba(255,255,255,0.18)';
        c.beginPath(); c.arc(x, y, 18, Math.PI, 0); c.lineTo(x + 18, y + 6); c.lineTo(x - 18, y + 6); c.closePath(); c.fill();
        nib(c, alive ? '#a07020' : 'rgba(255,255,255,0.22)', 2); for (var j = -2; j <= 2; j++) sline(c, x, y + 4, x + j * 7, y - 14);
      }
    } else if (id === 'mammals') {
      /* a small, furry mammal cousin out at night */
      c.fillStyle = '#f4ecc8'; circ(c, 164, 92, 16); c.fillStyle = LOOK.mammals; circ(c, 172, 86, 14);
      c.fillStyle = 'rgba(255,255,240,0.8)'; for (i = 0; i < 12; i++) circ(c, 26 + (i * 53) % 170, 66 + (i * 31) % 120, 1.4);
      c.fillStyle = '#2a3a2a'; c.fillRect(18, 262, 184, 40);
      c.fillStyle = '#8a6a4a'; ell(c, 106, 240, 34, 20); circ(c, 140, 230, 14);
      c.beginPath(); c.moveTo(150, 226); c.lineTo(164, 232); c.lineTo(150, 238); c.fill();
      ell(c, 136, 216, 5, 7); nib(c, '#8a6a4a', 5); c.beginPath(); c.moveTo(74, 240); c.quadraticCurveTo(46, 236, 40, 252); c.stroke();
      nib(c, '#8a6a4a', 5); sline(c, 92, 254, 88, 264); sline(c, 120, 254, 124, 264);
      c.fillStyle = '#f0e0a0'; circ(c, 144, 226, 3); c.fillStyle = '#100c08'; circ(c, 145, 226, 1.5);
    } else if (id === 'firstdino') {
      c.fillStyle = '#b89a60'; c.fillRect(18, 262, 184, 40);
      nib(c, 'rgba(90,70,40,0.5)', 3); for (i = 0; i < 3; i++) sline(c, 30 + i * 4, 196 + i * 14, 56 + i * 4, 196 + i * 14);
      biped(c, 118, 264, 1.6, '#5a7a4a');
      c.fillStyle = '#4a7a3a'; for (i = 0; i < 5; i++) { c.beginPath(); c.moveTo(150 + i * 10, 262); c.lineTo(156 + i * 10, 236 - (i % 2) * 8); c.lineTo(160 + i * 10, 262); c.fill(); }
    } else if (id === 'flyer') {
      c.fillStyle = 'rgba(255,255,255,0.8)'; ell(c, 60, 100, 26, 10); ell(c, 150, 130, 22, 8);
      ptero(c, 110, 180, 1.25, '#7a5a4a');
      c.fillStyle = '#c8b080'; c.fillRect(18, 272, 184, 30);
    } else if (id === 'plates') {
      c.fillStyle = '#6a9a4a'; c.fillRect(18, 262, 184, 40);
      stego(c, 126, 266, 1.15, '#6a7a50', '#c86a40');
    } else if (id === 'wing') {
      nib(c, '#6a4a2a', 8); sline(c, 18, 222, 202, 210);
      archaeo(c, 144, 214, 1.6, '#4a5a6a');
      c.fillStyle = '#4a8a3a'; circ(c, 40, 196, 16); circ(c, 186, 186, 18);
    } else if (id === 'split') {
      /* one great landmass, coming apart into two, with arrows */
      c.fillStyle = '#c8b070';
      c.beginPath(); c.moveTo(40, 80); c.quadraticCurveTo(110, 66, 176, 86); c.quadraticCurveTo(190, 120, 160, 150); c.lineTo(60, 156); c.quadraticCurveTo(30, 130, 40, 80); c.fill();
      c.beginPath(); c.moveTo(50, 176); c.lineTo(166, 170); c.quadraticCurveTo(186, 210, 150, 262); c.quadraticCurveTo(100, 288, 66, 256); c.quadraticCurveTo(36, 220, 50, 176); c.fill();
      c.fillStyle = '#7aa858'; ell(c, 100, 110, 40, 18); ell(c, 108, 220, 34, 22);
      nib(c, '#f4f4f0', 3); sline(c, 186, 150, 186, 120); sline(c, 186, 176, 186, 206);
      c.fillStyle = '#f4f4f0'; c.beginPath(); c.moveTo(186, 112); c.lineTo(180, 124); c.lineTo(192, 124); c.fill(); c.beginPath(); c.moveTo(186, 214); c.lineTo(180, 202); c.lineTo(192, 202); c.fill();
    } else if (id === 'trex') {
      c.fillStyle = '#a08a60'; c.fillRect(18, 270, 184, 32);
      trex(c, 128, 274, 1.4, '#5a4a3a', '#a89478');
      /* a person, 1.7 m tall, beside it for size: the T. rex is drawn about 12 m long */
      nib(c, '#304060', 3); sline(c, 178, 274, 178, 256); sline(c, 178, 266, 173, 274); sline(c, 178, 266, 183, 274);
      sline(c, 178, 258, 172, 264); sline(c, 178, 258, 184, 264); c.fillStyle = '#304060'; circ(c, 178, 251, 4);
    } else if (id === 'horns') {
      c.fillStyle = '#7a9a50'; c.fillRect(18, 262, 184, 40);
      trike(c, 108, 266, 1.2, '#7a6a50', '#f4ecd8', '#a8946e');
    } else if (id === 'rock') {
      /* an asteroid streaking down towards the sea */
      c.fillStyle = 'rgba(255,255,240,0.8)'; for (i = 0; i < 16; i++) circ(c, 24 + (i * 47) % 174, 60 + (i * 29) % 120, 1.3);
      c.fillStyle = '#3a78b8'; c.fillRect(18, 250, 184, 52);
      c.fillStyle = '#c8b070'; c.beginPath(); c.moveTo(18, 250); c.lineTo(80, 250); c.quadraticCurveTo(60, 270, 18, 276); c.fill();
      c.fillStyle = 'rgba(255,160,60,0.55)'; c.beginPath(); c.moveTo(178, 70); c.lineTo(126, 170); c.lineTo(146, 176); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,220,120,0.8)'; c.beginPath(); c.moveTo(180, 64); c.lineTo(132, 166); c.lineTo(140, 170); c.closePath(); c.fill();
      c.fillStyle = '#6a5a4a'; circ(c, 130, 178, 14); c.fillStyle = '#8a7a6a'; circ(c, 126, 174, 5); circ(c, 136, 182, 3);
    }
    c.restore();
  }

  /* ---------- the board on the right: the timeline ---------- */
  var BG = '#1c1814';
  var IX = { perm: 238, tri: 284, jur: 330, cret: 376 }, IY = 86;
  /* 299 to 66 million years ago, left to right, 180 px; each band's left and right edge */
  var MA = [299, 252, 201, 145, 66], X0 = 218, XS = 180 / (299 - 66);
  function xOf(m) { return X0 + (299 - m) * XS; }
  var BAND = { perm: [0, 1], tri: [1, 2], jur: [2, 3], cret: [3, 4] }, BCOL = { perm: '#8a4a68', tri: '#8a6a2a', jur: '#3a7a3a', cret: '#3a5a8a' };
  var SCOL = { perm: '#d080a8', tri: '#d0a850', jur: '#78b868', cret: '#78a0d8' };
  /* how far each animal reaches left and right of where it stands, and how tall, in its own units */
  var REACH = { perm: [9, 6.8, 7.2], tri: [6, 4.4, 5.9], jur: [8.8, 6.1, 7.4], cret: [9, 4.5, 7.6] };
  var BY = 236, BH = 12;
  function beast(c, k, x, y, s, col) {
    if (k === 'perm') dimetro(c, x, y, s, col, col);
    else if (k === 'tri') biped(c, x, y, s, col);
    else if (k === 'jur') stego(c, x, y, s, col, col);
    else trex(c, x, y, s, col, col);
  }
  function sign(c, k, x, y, gold) {
    c.fillStyle = '#0c0a08'; circ(c, x, y, 15);
    c.save(); c.beginPath(); c.arc(x, y, 14, 0, TAU); c.clip();
    var col = gold ? GOLD : SCOL[k];
    if (k === 'perm') dimetro(c, x - 1, y + 8, 0.42, col, col);
    else if (k === 'tri') biped(c, x - 1, y + 10, 0.42, col);
    else if (k === 'jur') stego(c, x - 1, y + 8, 0.36, col, col);
    else trex(c, x - 3, y + 10, 0.36, col);
    c.restore();
  }
  function board(c, C, e, t) {
    GG.dr.signs(c, SET, 'screen-dinotimes', BG, 0.6, function (e2) {
      KINDS.forEach(function (K) { sign(e2, K.id, IX[K.id], IY); });
      e2.globalAlpha = 1;
      KINDS.forEach(function (K) {
        var b = BAND[K.id], x1 = xOf(MA[b[0]]), x2 = xOf(MA[b[1]]);
        rect(e2, BCOL[K.id], x1, BY, x2 - x1 - 1, BH);
        beast(e2, K.id, (x1 + x2) / 2 + 3, BY - 4, 0.3, '#8a8070');
      });
      e2.font = '700 15px Nunito, sans-serif'; e2.textAlign = 'center'; e2.textBaseline = 'middle'; e2.fillStyle = '#c8c0a8';
      MA.forEach(function (m, i) { if (!i) return; var x = xOf(m); nib(e2, '#c8c0a8', 1.5); sline(e2, x, BY + BH, x, BY + BH + 4); e2.fillText(String(m), Math.min(384, x), BY + BH + 14); });
      e2.fillStyle = '#a89c84'; e2.fillText('million years ago', 308, 148);
      e2.fillStyle = 'rgba(28,24,20,0.35)'; e2.fillRect(218, 136, 180, BY - 136 - 2);
    });
    if (e <= 0) return;
    var k = C.k, g = ease(clamp((e - 0.05) / 0.4, 0, 1)), d = clamp((e - 0.5) / 0.3, 0, 1), b = BAND[k], x1 = xOf(MA[b[0]]), x2 = xOf(MA[b[1]]), mx = (x1 + x2) / 2;
    c.globalAlpha = clamp(e * 3, 0, 1); nib(c, GOLD, 3); c.beginPath(); c.arc(IX[k], IY, 17, 0, TAU); c.stroke();
    c.globalAlpha = g;
    /* the card's band in gold, and its animal, bigger, above it */
    rect(c, GOLD, x1, BY, x2 - x1 - 1, BH);
    var R = REACH[k], U = 6, bx = clamp(mx, 222 + R[0] * U, 394 - R[1] * U);
    c.fillStyle = 'rgba(255,216,74,0.14)'; circ(c, bx, 204 - R[2] * U / 2, 30 + 2 * Math.sin(t * 3));
    nib(c, GOLD, 2); c.setLineDash([3, 4]); sline(c, bx, 206, mx, BY - 26); c.setLineDash([]);
    beast(c, k, bx, 204, U / 10, GOLD);
    c.globalAlpha = d;
    c.font = '800 15px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = GOLD; c.fillText(SAY[k], 308, 288);
    c.fillStyle = '#f4efe6'; c.fillText(kindOf(k).name, 308, 122);
    c.globalAlpha = 1;
  }
  var SAY = { perm: 'Dimetrodon\u2019s time', tri: 'dinosaurs begin', jur: 'Stegosaurus\u2019s time', cret: 'T. rex\u2019s time' };

  /* the key at the side: the four periods */
  function icon(c, id, x, y) {
    rect(c, BG, x - 16, y - 16, 32, 32);
    sign(c, id, x, y);
  }
  var effect = GG.dr.keyFx('Which one?', KINDS, icon, [430, 156, 456, 528, 110, [140, 48, 44, 15, 'name', 1]]);

  /* ------------------------------------------------------------------ */
  var SET = GG.DinoTimes = GG.dr.kit('dinotimes', CARDS, KINDS, QS, RUN, HOLD, PER_DAY), order = SET.order, cardOf = SET.cardOf, kindOf = SET.kindOf;
  GG.pickTable(SET, {
    key: 'dinotimes', pre: 'jm', per: PER_DAY, order: order, qs: QS, facts: GG.DINOTIME_FACTS, next: 'nextCard',
    intro: 'The dinosaurs lived in three periods of deep time, the Triassic, the Jurassic and the Cretaceous, and before them came the Permian. Each lasted tens of millions of years.',
    q: 'Which period is the card about?',
    run: 'Watch the board\u2026', more: 'And a question about deep time:',
    at: 'the dinosaur timeline'
  });
  GG.tableBase(SET, { label: ['DINOSAUR TIMES', 'dinosaur timeline'], prompt: ['Tap to travel back in time', 'Tap to look at today\u2019s dinosaur cards'], spot: [233, 300, -1180, 13, true, 2], key: 'dinotimes', pre: 'jm', hint: 'Near here there is a dinosaur timeline. Is each card about the Permian, the Triassic, the Jurassic or the Cretaceous?', wait: WAIT, qs: QS, cw: CW, ch: CH,
    /* a little dark board on a stand, with a dinosaur on it. Painted once */
    sprite: [50, 54, function (c) {
      GG.dr.stand(c);
      c.fillStyle = '#1c1814'; c.fillRect(-18, -46, 36, 30);
      stego(c, 0, -20, 0.36, '#7aa05a', '#c86a40');
    }], draw: ['jm-stage', GG.dr.scene(SET, 'screen-dinotimes', BG, '#f4efe6', '#f8f4ec', '#f4efe6', paintThing, board, label, SAY), effect, cardOf, order, kindOf, RUN, HOLD, 508, true] });
})(window.GG = window.GG || {});
