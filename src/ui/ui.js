/* Panels, prompts, toasts and the catch popup. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, shut = GG.dr.shut, rect = GG.dr.rect, nib = GG.dr.nib;
  var $ = GG.$;

  /* v1.84.1: the cards whose drawings are let go when they close (each one
     sizes and draws its drawing again whenever it opens) */
  var FREE = {};
  ['screen-band', 'screen-bark', 'screen-beaks', 'screen-bean', 'screen-blubber', 'screen-bottle', 'screen-cabbage', 'screen-layers', 'screen-balloon', 'screen-pendulum', 'screen-heli', 'screen-tele', 'screen-tub', 'screen-pepper', 'screen-chroma', 'screen-ramp', 'screen-bulb', 'screen-dissolve', 'screen-magnet', 'screen-soak', 'screen-torch', 'screen-mirror', 'screen-parts', 'screen-bugkey', 'screen-shaperace', 'screen-states', 'screen-circuits', 'screen-lever', 'screen-gears', 'screen-pulley', 'screen-changes', 'screen-animalgroups', 'screen-planets', 'screen-puppet', 'screen-washing', 'screen-symbols', 'screen-loudness', 'screen-separate', 'screen-watercycle', 'screen-skeleton', 'screen-fossil', 'screen-plantneeds', 'screen-wherelive', 'screen-livingthings', 'screen-scales', 'screen-nature', 'screen-daynight', 'screen-materials', 'screen-brightness', 'screen-heartrate', 'screen-lifewheel', 'screen-seedtravel', 'screen-pushpull', 'screen-inherit', 'screen-newplants', 'screen-rocktypes', 'screen-bloodtrip', 'screen-lightsrc', 'screen-forcekind', 'screen-flowerdye', 'screen-shapechange', 'screen-cycles', 'screen-appliances', 'screen-seasonsigns', 'screen-muscles', 'screen-adapt', 'screen-erosion', 'screen-gauges', 'screen-plantgroups', 'screen-volcano', 'screen-senses', 'screen-river', 'screen-machines', 'screen-awake', 'screen-statechange', 'screen-renew', 'screen-earthlayers', 'screen-skybodies', 'screen-bridges', 'screen-oceanzones', 'screen-orchestra', 'screen-continents', 'screen-organs', 'screen-earthwater', 'screen-energy', 'screen-skylayers', 'screen-oceans', 'screen-heatmove', 'screen-storms', 'screen-rainlayers', 'screen-wetlands', 'screen-reefs', 'screen-glaciers', 'screen-deserts', 'screen-fronts', 'screen-soillayers', 'screen-plateedges', 'screen-metamorph', 'screen-eclipses', 'screen-moonphases', 'screen-hardness', 'screen-pollinate', 'screen-tides', 'screen-galaxies', 'screen-precip', 'screen-starcolours', 'screen-mountains', 'screen-roots', 'screen-climate', 'screen-weathering', 'screen-joints', 'screen-meteors', 'screen-biomes', 'screen-quakewaves', 'screen-seamoves', 'screen-bugparts', 'screen-leverclass', 'screen-brainparts', 'screen-sunlayers', 'screen-animalcolours', 'screen-seriesparallel', 'screen-bloodcells', 'screen-leaftypes', 'screen-moonfeatures', 'screen-skinlayers', 'screen-lightpaths', 'screen-plantlives', 'screen-cellkinds', 'screen-matter', 'screen-energystores', 'screen-boneshapes', 'screen-soundmedia', 'screen-eyeparts', 'screen-earparts', 'screen-volcanotypes', 'screen-fingerprints', 'screen-mirrorkinds', 'screen-tropisms', 'screen-triangles', 'screen-symmetry', 'screen-birdfeet', 'screen-mammalbabies', 'screen-angles', 'screen-solids', 'screen-linepairs', 'screen-fractions', 'screen-measures', 'screen-transforms', 'screen-polygons', 'screen-areas', 'screen-charts', 'screen-chances', 'screen-primes', 'screen-integers', 'screen-placevalue', 'screen-spacecraft', 'screen-patterns', 'screen-telescopes', 'screen-averages', 'screen-spectrum', 'screen-decimals', 'screen-microbes', 'screen-molluscs', 'screen-circles', 'screen-starlife', 'screen-landshapes', 'screen-fishgroups', 'screen-amphibians', 'screen-reptiles', 'screen-metalkinds', 'screen-shapeparts', 'screen-planetkinds', 'screen-atomparts', 'screen-watershapes', 'screen-cometparts', 'screen-latlines', 'screen-timeunits', 'screen-trunklayers', 'screen-sealife', 'screen-giantmoons', 'screen-flowerparts', 'screen-cavedrips', 'screen-duneshapes', 'screen-innerplanets', 'screen-seafloor', 'screen-hotwater', 'screen-icecarved', 'screen-flattops', 'screen-mapparts', 'screen-romannumerals', 'screen-starends', 'screen-earthspheres', 'screen-leafcolours', 'screen-tempscales', 'screen-forcebalance', 'screen-colourmix', 'screen-waveparts', 'screen-nets', 'screen-elementfamilies', 'screen-skyoptics', 'screen-insectorders', 'screen-percents', 'screen-foursides', 'screen-lengthunits', 'screen-venn', 'screen-mushrooms', 'screen-leafparts', 'screen-lenses', 'screen-arachnids', 'screen-reflexes', 'screen-powergrid', 'screen-echinoderms', 'screen-quadrants', 'screen-elecunits', 'screen-shorezones', 'screen-mineralprops', 'screen-fourops', 'screen-primates', 'screen-karst', 'screen-flightless', 'screen-elecmachines', 'screen-dinotimes', 'screen-sandcoast', 'screen-bigrivers', 'screen-lamps', 'screen-whales', 'screen-gems', 'screen-floatice', 'screen-seahabitats', 'screen-redrocks', 'screen-crustaceans', 'screen-elecsense', 'screen-livinglight', 'screen-animalbuilders', 'screen-oldclocks', 'screen-migrations', 'screen-bignumbers', 'screen-dwarfplanets', 'screen-faults', 'screen-waterfalls', 'screen-fogfrost', 'screen-signals', 'screen-landmarks', 'screen-bears', 'screen-numerals', 'screen-elecpioneers', 'screen-earthscientists', 'screen-fourseas', 'screen-lavalands', 'screen-weatherrecords', 'screen-bodymeasures', 'screen-glands', 'screen-pinnipeds', 'screen-sequences', 'screen-sands', 'screen-seaexplorers', 'screen-lightning', 'screen-iceage', 'screen-penguins', 'screen-flightforces', 'screen-sleepstages', 'screen-breezes', 'screen-lighthouses', 'screen-baseunits', 'screen-calctools', 'screen-famouslakes', 'screen-bigcats', 'screen-meteoritekinds', 'screen-powersources', 'screen-desertforms', 'screen-animalsounds', 'screen-motions', 'screen-globalwinds', 'screen-numberbases', 'screen-riverloads', 'screen-spineparts', 'screen-naturepatterns', 'screen-electransport', 'screen-continentpeaks', 'screen-eartheons', 'screen-camelids', 'screen-namedwinds', 'screen-notevalues', 'screen-frictionkinds', 'screen-weightunits', 'screen-coastwaters', 'screen-circuitparts', 'screen-mathpioneers', 'screen-headgear', 'screen-bodyactions', 'screen-grasslands', 'screen-rockminerals', 'screen-alloys', 'screen-ores', 'screen-forcepioneers', 'screen-weatherwatch', 'screen-skycolours', 'screen-famouscanals', 'screen-animaltails', 'screen-corvids', 'screen-coneslices', 'screen-sensors', 'screen-voiceparts', 'screen-codes', 'screen-hillshapes', 'screen-starpatterns', 'screen-snowcrystals', 'screen-fibres', 'screen-lookingtools', 'screen-springkinds', 'screen-spinyanimals', 'screen-horsefamily', 'screen-puzzlekinds', 'screen-hairnails', 'screen-elecmusic', 'screen-oceancurrents', 'screen-drawtools', 'screen-astronomers', 'screen-famouscaves', 'screen-mineralpowers', 'screen-iceshapes', 'screen-plantmaterials', 'screen-worldinstruments', 'screen-spintoys', 'screen-speedunits', 'screen-worldboats', 'screen-famoustrains', 'screen-recordtrees', 'screen-famouscraft', 'screen-flyingmachines', 'screen-famoustowers', 'screen-naturalists', 'screen-knots', 'screen-famousgardens', 'screen-seaturtles', 'screen-chemists', 'screen-tunnels', 'screen-navtools', 'screen-composers', 'screen-forests', 'screen-painters', 'screen-kites', 'screen-dataunits', 'screen-waterfowl', 'screen-aircraft', 'screen-famships', 'screen-astronauts', 'screen-plantmoves', 'screen-invented', 'screen-platonic', 'screen-staticmach', 'screen-parrots', 'screen-neurons', 'screen-sedmarks', 'screen-frozenland', 'screen-oddclouds', 'screen-logicgates', 'screen-oddrocks', 'screen-keepcount', 'screen-weatherwonders', 'screen-seabirds', 'screen-batteries', 'screen-poems', 'screen-craters', 'screen-paintkinds', 'screen-saltflats', 'screen-mathsigns', 'screen-deltas', 'screen-planetrings', 'screen-printing', 'screen-papercraft', 'screen-quartzkinds', 'screen-pillbox', 'screen-cloud', 'screen-compass', 'screen-compost', 'screen-feather', 'screen-gall', 'screen-lichen', 'screen-melt', 'screen-moss', 'screen-pellet', 'screen-prism', 'screen-seeds', 'screen-snowdepth', 'screen-socks', 'screen-soil', 'screen-spores', 'screen-stash', 'screen-cam', 'screen-wind', 'screen-winter'].forEach(function (id) { FREE[id] = 1; });
  /* v1.85.1: four more cards that size and draw their drawing every time
     they open, and the ice art card's big drawing (its little pictures of
     the moulds are painted only once, so they stay) */
  ['screen-evergreen', 'screen-rings', 'screen-undersnow', 'screen-sledge'].forEach(function (id) { FREE[id] = 1; });
  FREE['screen-iceart'] = ['ic-stage'];
  /* v1.86.1: the Decoration Box (it makes all its pictures afresh every time
     it opens), and the character maker, whose tiles are drawn again on
     every open */
  ['screen-shop', 'screen-char'].forEach(function (id) { FREE[id] = 1; });
  /* v1.91.1: the map in the Garden Menu (and the picture it is painted
     from), the strip of bugs on the What's new card, and the night sky's
     big drawing. Each is sized and painted again when it opens: the map
     from colours it keeps as plain numbers, so that takes a blink. */
  FREE['screen-menu'] = ['minimap'];
  FREE['screen-news'] = ['news-art'];
  FREE['screen-sky'] = ['sky-canvas'];
  /* v1.93.1: the Critter Compendium, whose pages are made afresh every time
     it opens (a book's page holds a little drawing for every one of its
     critters, found or not), and the drawing of the habitat in the
     terrarium (sized again when it opens) */
  FREE['screen-book'] = 1;
  FREE['screen-terrarium'] = ['tank-canvas'];
  /* v1.87.1: a card whose picture is standing still is not drawn again
     sixty times a second. A card with a still() says when nothing on it is
     moving; then its loop draws it only twice a second, just in case. A
     touch, a click, a key, turning the screen or opening a card wakes every
     card for a moment, so whatever she does shows at once. */
  var _poke = 0;
  GG.pokeCards = function () { _poke = Date.now(); };
  GG.cardRests = function (card) {
    if (!card) return false;
    /* v1.94.1: on a screen that refreshes 120 times a second or more, a
       frame that comes less than 9.5 ms after the card's last one is
       skipped, as the garden does (a frame at the very same moment, as the
       tests make, is not) */
    var ft = window.performance && performance.now ? performance.now() : 0, gap = ft - (card._frameAt || -1e9);
    if (gap > 0 && gap < 9.5) return true;
    card._frameAt = ft;
    if (!card.still || !card.v) return false;
    var n = Date.now();
    if (n - _poke < 700 || !card.still(n)) return false;
    if (n - (card._restDrawn || 0) < 500) return true;
    card._restDrawn = n;
    return false;
  };
  if (typeof document !== 'undefined' && document.addEventListener) {
    ['pointerdown', 'pointermove', 'touchstart', 'touchmove', 'mousedown', 'click', 'keydown', 'wheel'].forEach(function (ev) {
      document.addEventListener(ev, GG.pokeCards, { capture: true, passive: true });
    });
    window.addEventListener('resize', GG.pokeCards);
    window.addEventListener('orientationchange', GG.pokeCards);
  }
  var UI = GG.UI = {
    openPanels: [],
    pendingCatch: null,

    init: function () {
      var self = this;
      document.querySelectorAll('[data-close]').forEach(function (b) {
        b.addEventListener('click', function () { GG.Sfx.click(); self.close(b.getAttribute('data-close')); });
      });
      /* v1.196.1: the in-game question (see ask) */
      var askIn = $('ask-input');
      function askEnd(yes) {
        var f = self._askThen; self._askThen = null;
        GG.Sfx.click(); self.close('screen-ask');
        if (f) f(yes ? (askIn.hidden ? true : askIn.value) : null);
      }
      $('ask-yes').addEventListener('click', function () { askEnd(true); });
      $('ask-no').addEventListener('click', function () { askEnd(false); });
      askIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); askEnd(true); } });
      /* v1.19: a card that has only just opened ignores taps for a moment.
         Her next tap on NET used to land on the dark background and close
         the NEW! card before she had read a word of it. */
      function settled(ms) { return performance.now() - (self._cardAt || 0) > (ms || 900); }
      $('catch-ok').addEventListener('click', function () { if (!settled(450)) return; GG.Sfx.click(); self.hideCatch(); });
      $('warn-ok').addEventListener('click', function () { if (!settled(450)) return; GG.Sfx.click(); self.hideWarning(); });
      $('warn-pop').addEventListener('click', function (e) {
        if (e.target.id === 'warn-pop' && settled()) self.hideWarning();
      });
      $('catch-pop').addEventListener('click', function (e) { if (e.target.id === 'catch-pop' && settled()) self.hideCatch(); });
      $('friend-ok').addEventListener('click', function () { if (!settled(450)) return; GG.Sfx.click(); self.hideFriend(); });
      $('friend-pop').addEventListener('click', function (e) { if (e.target.id === 'friend-pop' && settled()) self.hideFriend(); });
      $('friend-along').addEventListener('click', function () {
        GG.Sfx.click();
        var def = self._friendDef;
        if (!def) return;
        GG.Friends.setCompanion(def.id);
        self.hideFriend();
        self.toast(def.name + ' is coming along with you!', 2600);
      });
    },

    open: function (id) {
      var el = $(id); if (!el) return;
      el.classList.remove('hidden');
      if (this.openPanels.indexOf(id) < 0) this.openPanels.push(id);
      this._panelClass();
      GG.pokeCards();
    },
    /* v1.196.1: digging up a plant, renaming a tank and ending a friend's
       visit asked with the browser's own pop-up boxes, which look nothing
       like the game, and which a page shown inside another page (like the
       copy that opens in Claude) may not be allowed to show at all, so the
       answer was always no. Now the game asks in a card of its own. o: the
       card's title (title), its question (q), the words on its two buttons
       (yes, no) and, to ask for a name, the name to start from (value).
       then gets true (or the name she typed) for yes, and null for no. */
    ask: function (o, then) {
      var inp = $('ask-input');
      $('ask-title').textContent = o.title || 'Are you sure?';
      $('ask-q').textContent = o.q || '';
      inp.hidden = o.value == null;
      if (o.value != null) inp.value = o.value;
      $('ask-yes').textContent = o.yes || 'Yes';
      $('ask-no').textContent = o.no || 'Not now';
      this._askThen = then;
      this.open('screen-ask');
      if (o.value != null) setTimeout(function () { try { inp.focus(); inp.select(); } catch (e) {} }, 60);
    },
    close: function (id) {
      var el = $(id); if (!el) return;
      el.classList.add('hidden');
      var i = this.openPanels.indexOf(id);
      if (i >= 0) this.openPanels.splice(i, 1);
      this._panelClass();
      if (id === 'screen-news' && this._hold) this.releaseToasts();
      if (FREE[id]) { this.freeCanvases(el); if (this.whenFreed[id]) this.whenFreed[id](); }
    },
    /* v1.91.1: something else to let go of when a card's drawing is freed */
    whenFreed: {},
    /* v1.84.1: a card's drawing kept all its memory after the card was
       closed (about 3.7 MB for each card on a phone, more on a tablet), so
       after a few days of visiting the things to do near the house the
       closed cards held tens of megabytes between them. Now each card on
       this list lets go of its drawing when it closes. Its own code sizes
       the drawing again, and draws it afresh, every time it opens, so
       nothing looks any different. */
    freeCanvases: function (el) {
      var only = FREE[el.id], cvs = el.querySelectorAll ? el.querySelectorAll('canvas') : [];
      for (var i = 0; i < cvs.length; i++) {
        if (only !== 1 && only.indexOf(cvs[i].id) < 0) continue;
        if (cvs[i].width > 1 || cvs[i].height > 1) { cvs[i].width = 1; cvs[i].height = 1; }
      }
    },
    /* with a panel open the toast drops to the bottom, clear of the header
       and its close button */
    _panelClass: function () {
      var app = $('app');
      if (app) app.classList.toggle('panel-open', this.openPanels.some(function (p) { return p !== 'screen-title'; }));
    },
    /* v1.286.1: Esc on a computer closes the card or menu on top by
       pressing its own x (or the button that stands for it), so whatever
       that button does when tapped is done too. Not the title screen. */
    escape: function () {
      var L = this.openPanels, ESC = { 'screen-ask': 'ask-no', 'screen-homedecor': 'hd-done', 'screen-rank': 'rank-ok' };
      for (var i = L.length - 1; i >= 0; i--) {
        var p = $(L[i]);
        if (!p || p.classList.contains('hidden')) continue;
        if (L[i] === 'screen-title') return false;
        var b = p.querySelector('header .x') || p.querySelector('.x') || $(ESC[L[i]]);
        if (!b || b.disabled || b.hidden || b.closest('.hidden')) return false;
        b.click();
        return true;
      }
      return false;
    },
    anyOpen: function () {
      return this.openPanels.length > 0 ||
        !$('catch-pop').classList.contains('hidden') ||
        !$('warn-pop').classList.contains('hidden') ||
        !$('friend-pop').classList.contains('hidden');
    },

    toast: function (msg, ms) {
      /* v1.60.1: while the What's new card is on its way or open, a toast
         waits for it to close, so it is not lost behind it or shown on top
         of its button. The first one to wait is kept. */
      if (this._hold) { if (!this._held) this._held = [msg, ms]; return; }
      var t = $('toast');
      t.textContent = msg; t.classList.add('show');
      clearTimeout(this._tt);
      this._tEnd = performance.now() + (ms || 1800);
      this._tt = setTimeout(function () { t.classList.remove('show'); }, ms || 1800);
    },
    /* v1.28: is a toast still up for a while yet? (so a new one does not
       cover it before she has read it) */
    toastBusy: function () { return !!this._held || (!!this._tEnd && performance.now() < this._tEnd - 400); },
    holdToasts: function () { this._hold = true; this._holdT = 2.5; },
    releaseToasts: function () {
      this._hold = false;
      var h = this._held;
      this._held = null;
      if (h) this.toast(h[0], h[1]);
    },

    prompt: function (text) {
      /* called every frame, so only touch the page when something changes */
      if (text === this._promptText) return;
      this._promptText = text;
      var p = $('prompt');
      if (text) { p.textContent = text; p.classList.add('show'); }
      else p.classList.remove('show');
    },

    showCatch: function (def, isNew, reward) {
      var c = $('catch-art').getContext('2d');
      var cv = $('catch-art');
      cv.width = 640; cv.height = 260;
      this._catchDef = def;
      this._catchT = 0;
      $('catch-new').style.display = isNew ? 'inline-block' : 'none';
      $('catch-name').textContent = def.name;
      var count = def.isFish ? GG.Save.countOfFish(def.id) : GG.Save.countOf(def.id);
      if (def.isJunk) {
        $('catch-fact').textContent = def.line;
        $('catch-reward').innerHTML = '&#10022; ' + reward + ' sparkles for tidying up';
      } else {
        var fact = def.facts[Math.floor(Math.random() * def.facts.length)];
        $('catch-fact').textContent = isNew ? fact : ('You have caught ' + count + ' of these.');
        /* v1.108.1: a new minibeast's card says which group it is in */
        var grpA = !def.isFish && isNew && GG.bugGroupA ? GG.bugGroupA(def) : '';
        $('catch-reward').innerHTML = '&#10022; ' + reward + ' sparkles' +
          (isNew ? ' &nbsp;+&nbsp; new page in your ' + (def.isFish ? 'Fish Book' : 'Bug Book') + (grpA ? ': it is ' + grpA : '') + '!' : '');
      }
      $('catch-care').style.display = 'none';
      $('catch-ok').textContent = 'Nice!';
      this._cardAt = performance.now();
      this._catchKind = def.isFish || def.isJunk ? 'fish' : 'bug';
      $('catch-pop').classList.remove('hidden');
      this._celebrate('catch-pop', 'catch-card', isNew && !def.isJunk, this._catchKind);
      this._animCatch();
    },

    /* ---------- look, don't catch ---------- */
    showWarning: function (def, isNew) {
      var cv = $('warn-art');
      cv.width = 640; cv.height = 260;
      this._warnDef = def;
      $('warn-name').textContent = def.name;
      $('warn-danger').querySelector('span').textContent = def.danger || '';
      var n = GG.Save.countOfSeen(def.id);
      $('warn-fact').textContent = isNew
        ? def.facts[0]
        : def.facts[1 + Math.floor(Math.random() * (def.facts.length - 1))];
      this._cardAt = performance.now();
      $('warn-pop').classList.remove('hidden');
      this._animWarn();
    },

    _animWarn: function () {
      var self = this;
      cancelAnimationFrame(this._wraf);
      var cv = $('warn-art'), c = cv.getContext('2d');
      var start = performance.now();
      function frame(now) {
        if ($('warn-pop').classList.contains('hidden')) return;
        var t = (now - start) / 1000;
        c.clearRect(0, 0, cv.width, cv.height);
        var g = c.createLinearGradient(0, 0, 0, cv.height);
        g.addColorStop(0, '#3a3340'); g.addColorStop(1, '#241f28');
        c.fillStyle = g;
        GG.roundRect(c, 0, 0, cv.width, cv.height, 22); c.fill();
        /* a few faint web strands across the dark, for atmosphere */
        nib(c, 'rgba(255,255,255,0.07)', 1);
        for (var i = 0; i < 7; i++) {
          pen(c, 0, i * 44 - 20);
          c.quadraticCurveTo(cv.width / 2, i * 30 + Math.sin(t + i) * 8, cv.width, i * 48);
          c.stroke();
        }
        GG.drawAny(c, self._warnDef, cv.width / 2,
          cv.height / 2 + Math.sin(t * 1.1) * 5, 7.6, -Math.PI / 2, t);
        self._wraf = requestAnimationFrame(frame);
      }
      this._wraf = requestAnimationFrame(frame);
    },

    hideWarning: function () {
      $('warn-pop').classList.add('hidden');
      cancelAnimationFrame(this._wraf);
      if (this.onWarningClosed) this.onWarningClosed();
    },

    /* ---------- a piece of fruit ---------- */
    showFruit: function (res) {
      var def = res.def;
      var cv = $('catch-art');
      cv.width = 640; cv.height = 260;
      this._catchDef = def;
      $('catch-new').style.display = res.first ? 'inline-block' : 'none';
      $('catch-name').textContent = def.name;
      var n = GG.Save.countOfFruit(def.id);
      $('catch-fact').textContent = res.first
        ? def.facts[0]
        : ('You have picked ' + n + ' of these.');
      var care = $('catch-care');
      var eat = GG.FRUIT_EAT[def.eat] || GG.FRUIT_EAT.careful;
      care.className = eat.cls;
      care.innerHTML = '<b>' + eat.label + '</b><span>' + def.care + '</span>';
      care.style.display = 'block';
      $('catch-reward').innerHTML = res.unlocked
        ? 'New decoration for your tanks: <b>' + res.unlocked.name + '</b>'
        : (res.first ? 'New page in your Garden Book!' : '&#10022; one for the basket');
      /* "Nice!" under "Never eat this one" sends the wrong message */
      $('catch-ok').textContent = def.eat === 'never' ? 'Got it' : 'Nice!';
      this._cardAt = performance.now();
      this._catchKind = 'fruit';
      $('catch-pop').classList.remove('hidden');
      /* a poisonous plant is a lesson, not a party: no confetti for it */
      this._celebrate('catch-pop', 'catch-card', res.first && def.eat !== 'never', 'fruit');
      this._animCatch(true);
    },

    _animCatch: function (isFruit) {
      var self = this;
      cancelAnimationFrame(this._raf);
      var cv = $('catch-art'), c = cv.getContext('2d');
      var start = performance.now();
      var kind = isFruit ? 'fruit' : (this._catchKind || 'bug');
      /* v1.20: brighter little stages - a sunny meadow for a bug, a bright
         pool for a fish, warm peach for the garden - with soft turning rays */
      var SKY = { bug: ['#aee8ff', '#e9fbd8'], fish: ['#8fe0ff', '#2f9fe0'], fruit: ['#fff1c4', '#ffc98a'] }[kind];
      var RAY = kind === 'fish' ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.38)';
      var W = cv.width, H = cv.height;
      var bg = document.createElement('canvas');
      bg.width = W; bg.height = H;
      var b = bg.getContext('2d');
      var g = b.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, SKY[0]); g.addColorStop(1, SKY[1]);
      b.fillStyle = g; GG.roundRect(b, 0, 0, W, H, 26); b.fill();
      var glow = b.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, 170);
      glow.addColorStop(0, 'rgba(255,255,255,0.75)'); glow.addColorStop(1, 'rgba(255,255,255,0)');
      rect(b, glow, 0, 0, W, H);
      if (kind === 'bug') {
        /* a strip of grass and a few flowers along the bottom */
        b.fillStyle = '#8ddc6a';
        pen(b, 0, H - 34); b.quadraticCurveTo(W / 2, H - 58, W, H - 34);
        b.lineTo(W, H); b.lineTo(0, H); shut(b);
        var fc = ['#ff8fb8', '#ffd84a', '#c3a8ff', '#ffffff'];
        for (var f = 0; f < 9; f++) {
          var fx = 30 + f * 72, fy = H - 20 - (f % 2) * 8;
          b.fillStyle = fc[f % 4];
          for (var q = 0; q < 5; q++) {
            var aa = q * 1.2566;
            b.beginPath(); b.arc(fx + Math.cos(aa) * 6, fy + Math.sin(aa) * 6, 5, 0, 6.2832); b.fill();
          }
          b.fillStyle = '#ffb21f'; b.beginPath(); b.arc(fx, fy, 4, 0, 6.2832); b.fill();
        }
      } else if (kind === 'fish') {
        b.fillStyle = 'rgba(255,255,255,0.25)';
        for (var wv = 0; wv < 3; wv++) {
          b.beginPath();
          for (var x = 0; x <= W; x += 20) b.lineTo(x, 30 + wv * 16 + Math.sin(x / 40 + wv) * 5);
          b.lineTo(W, 0); b.lineTo(0, 0); shut(b);
        }
        b.fillStyle = '#f4dca0';
        pen(b, 0, H - 22); b.quadraticCurveTo(W / 2, H - 38, W, H - 22);
        b.lineTo(W, H); b.lineTo(0, H); shut(b);
      } else {
        b.fillStyle = 'rgba(255,255,255,0.4)';
        for (var dx = 0; dx < W; dx += 40) for (var dy = 12; dy < H; dy += 40) {
          b.beginPath(); b.arc(dx + ((dy / 40) % 2) * 20, dy, 4, 0, 6.2832); b.fill();
        }
      }
      function frame(now) {
        if ($('catch-pop').classList.contains('hidden')) return;
        var t = (now - start) / 1000;
        c.clearRect(0, 0, W, H);
        c.save();
        GG.roundRect(c, 0, 0, W, H, 26); c.clip();
        c.drawImage(bg, 0, 0);
        /* rays turning slowly behind the creature */
        c.fillStyle = RAY;
        c.beginPath();
        for (var r = 0; r < 12; r++) {
          var a0 = t * 0.25 + r * 0.5236;
          c.moveTo(W / 2, H / 2);
          c.arc(W / 2, H / 2, 420, a0, a0 + 0.22);
          c.closePath();
        }
        c.fill();
        if (kind === 'fish') {
          c.fillStyle = 'rgba(255,255,255,0.55)';
          for (var bb = 0; bb < 9; bb++) {
            var by = H - ((t * (30 + bb * 7) + bb * 53) % (H + 20));
            c.beginPath(); c.arc(60 + bb * 64 + Math.sin(t * 2 + bb) * 8, by, 3 + (bb % 3) * 2, 0, 6.2832); c.fill();
          }
        }
        /* twinkling sparkles */
        for (var i = 0; i < 10; i++) {
          var a = t * 0.8 + i * 0.63;
          var sx = W / 2 + Math.cos(a) * (130 + i * 10), sy = H / 2 + Math.sin(a * 1.3) * 78;
          var sr = (5 + (i % 3) * 2) * (0.6 + 0.4 * Math.sin(t * 5 + i * 1.7));
          c.fillStyle = i % 2 ? '#fffbe0' : '#ffe45c';
          pen(c, sx, sy - sr); c.quadraticCurveTo(sx, sy, sx + sr, sy);
          c.quadraticCurveTo(sx, sy, sx, sy + sr); c.quadraticCurveTo(sx, sy, sx - sr, sy);
          c.quadraticCurveTo(sx, sy, sx, sy - sr); c.fill();
        }
        c.restore();
        var bob = Math.sin(t * 2) * 6;
        /* a happy hop when it is new */
        var hop = self._isNew ? Math.max(0, Math.sin(Math.min(t, 1.2) * Math.PI * 2.5)) * 14 * Math.max(0, 1 - t / 1.2) : 0;
        GG.drawAny(c, self._catchDef, W / 2, H / 2 + bob - hop,
          isFruit ? 8.6 : 7.2, -Math.PI / 2, t);
        self._raf = requestAnimationFrame(frame);
      }
      this._raf = requestAnimationFrame(frame);
    },

    hideCatch: function () {
      $('catch-pop').classList.add('hidden');
      $('catch-pop').classList.remove('celebrate');
      cancelAnimationFrame(this._raf);
      if (this.onCatchClosed) this.onCatchClosed();
    },

    /* ---------- a new friend ---------- */
    showFriend: function (def, isNew, reward) {
      var cv = $('friend-art');
      cv.width = 640; cv.height = 260;
      this._friendDef = def;
      $('friend-new').style.display = isNew ? 'inline-block' : 'none';
      $('friend-name').textContent = def.name;
      /* the look-only friends are met, never befriended: so they are counted
         in the "seen" list, they are worth no sparkles, and there is no
         button asking them to come along */
      var look = GG.animalIsLookOnly && GG.animalIsLookOnly(def);
      var count = look ? GG.Save.countOfSeen(def.id) : GG.Save.countOfFriend(def.id);
      var fact = def.facts[Math.floor(Math.random() * def.facts.length)];
      $('friend-fact').textContent = isNew ? fact
        : ('You have said hello to ' + count + ' of these.');
      $('friend-manners').querySelector('span').textContent = def.manners;
      $('friend-reward').innerHTML = look
        ? (isNew ? 'A new page in your Friends Book &mdash; and you both walked away.'
          : 'You both walked away. That is exactly right.')
        : ('&#10022; ' + reward + ' sparkles' +
          (isNew ? ' &nbsp;+&nbsp; new page in your Friends Book!' : ''));
      var along = $('friend-along');
      along.hidden = look || (GG.Save.data.companion === def.id);
      along.textContent = 'Ask them along';
      /* a rattlesnake or a bear is not a new friend with hearts round it:
         it is somebody she met from a long way off, and kept away from */
      var tag = $('friend-new');
      tag.textContent = look ? 'MET FROM FAR AWAY' : 'NEW FRIEND!';
      tag.classList.toggle('far', !!look);
      if (look) tag.style.display = 'inline-block';
      $('friend-ok').textContent = look ? 'I\u2019ll keep my distance' : 'Lovely!';
      this._friendLook = !!look;
      this._cardAt = performance.now();
      $('friend-pop').classList.remove('hidden');
      /* a bear met from far away is not a party either */
      this._celebrate('friend-pop', 'friend-card', isNew && !look, 'friend');
      this._animFriend();
    },

    _animFriend: function () {
      var self = this;
      cancelAnimationFrame(this._fraf);
      var cv = $('friend-art'), c = cv.getContext('2d');
      var start = performance.now();
      function frame(now) {
        if ($('friend-pop').classList.contains('hidden')) return;
        var t = (now - start) / 1000;
        c.clearRect(0, 0, cv.width, cv.height);
        var g = c.createLinearGradient(0, 0, 0, cv.height);
        if (self._friendLook) { g.addColorStop(0, '#f6efe4'); g.addColorStop(1, '#e8dcc8'); }
        else { g.addColorStop(0, '#ffe3ef'); g.addColorStop(0.62, '#fff4f8'); g.addColorStop(0.63, '#bdeaa0'); g.addColorStop(1, '#8fd873'); }
        c.fillStyle = g;
        GG.roundRect(c, 0, 0, cv.width, cv.height, 26); c.fill();
        if (!self._friendLook) {
          /* soft turning rays, like the catch card */
          c.save(); GG.roundRect(c, 0, 0, cv.width, cv.height, 26); c.clip();
          c.fillStyle = 'rgba(255,255,255,0.4)';
          c.beginPath();
          for (var r = 0; r < 12; r++) {
            var a0 = t * 0.25 + r * 0.5236;
            c.moveTo(cv.width / 2, cv.height / 2); c.arc(cv.width / 2, cv.height / 2, 420, a0, a0 + 0.22); c.closePath();
          }
          c.fill(); c.restore();
        }
        for (var i = 0; i < (self._friendLook ? 0 : 9); i++) {
          var a = t * 0.7 + i * 0.7;
          c.globalAlpha = 0.45 + 0.25 * Math.sin(a * 2);
          c.fillStyle = i % 3 ? '#ff7aa8' : '#ffb3cf';
          GG.Friends.heart(c, cv.width / 2 + Math.cos(a) * (130 + i * 8),
            cv.height / 2 + Math.sin(a * 1.25) * 74, 5);
          c.globalAlpha = 1;
        }
        var def = self._friendDef;
        if (def) {
          var fs = GG.animalFit(def, 150);
          GG.AnimalArt.shadow(c, cv.width / 2, cv.height / 2 + 54, 44, 0.16);
          GG.AnimalArt.draw(c, def, cv.width / 2, cv.height / 2 + 52 + Math.sin(t * 2) * 4,
            fs, false, t, 0.8);
        }
        self._fraf = requestAnimationFrame(frame);
      }
      this._fraf = requestAnimationFrame(frame);
    },

    hideFriend: function () {
      $('friend-pop').classList.add('hidden');
      $('friend-pop').classList.remove('celebrate');
      cancelAnimationFrame(this._fraf);
      if (this.onFriendClosed) this.onFriendClosed();
    },

    /* v1.20: the NEW! moment - confetti, a bouncing card, a turning sunburst */
    _celebrate: function (popId, cardId, on, palette) {
      this._isNew = !!on;
      if (!GG.FxUI) return;
      if (on) GG.FxUI.celebrate(popId, cardId, palette);
      else GG.FxUI.calm(popId);
    },

    /* v1.20: earning sparkles makes them fly up and count; spending them
       just changes the number */
    refreshHud: function () {
      var v = GG.Save.data.sparkles;
      if (GG.FxUI && this._hudReady) GG.FxUI.setSparkles(v);
      else {
        $('chip-sparkles').innerHTML = '&#10022; ' + v;
        if (GG.FxUI) GG.FxUI._shown = v;
      }
      this._hudReady = true;
    }
  };
})(window.GG = window.GG || {});
