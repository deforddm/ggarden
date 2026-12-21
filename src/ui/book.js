/* The Critter Compendium (v1.15): one big book with four books inside it -
   the Bug Book, the Fish Book, the Friends Book and the Garden Book - every
   creature and fruit Guin has met, with real facts. Opening it with no book
   named shows the contents page, a shelf of the four. */
(function (GG) {
  'use strict';
  /* v1.156.1: drawing helpers shared from util.js (GG.dr) */
  var pen = GG.dr.pen, rect = GG.dr.rect;
  var $ = GG.$;

  /* v1.19: the biggest bugs (an atlas moth, a rhinoceros beetle) used to
     spill out of their cells over the count. Measure each drawing once and
     shrink the ones that do not fit. */
  var FIT = {};
  function fitFor(def, w, h) {
    var key = (def.id || def.name) + '|' + w + 'x' + h;
    if (FIT[key] != null) return FIT[key];
    var W2 = w * 2, H2 = h * 2;
    var cv = document.createElement('canvas');
    cv.width = W2; cv.height = H2;
    var c = cv.getContext('2d');
    GG.drawAny(c, def, W2 / 2, H2 / 2, Math.min(w, h) / 34 * 1.05, -Math.PI / 2, 1.1);
    var k = 1;
    try {
      var d = c.getImageData(0, 0, W2, H2).data;
      var x0 = W2, x1 = -1, y0 = H2, y1 = -1;
      for (var y = 0; y < H2; y += 2) {
        for (var x = 0; x < W2; x += 2) {
          if (d[(y * W2 + x) * 4 + 3] > 24) {
            if (x < x0) x0 = x; if (x > x1) x1 = x;
            if (y < y0) y0 = y; if (y > y1) y1 = y;
          }
        }
      }
      if (x1 > x0 && y1 > y0) {
        /* keep it centred: how far it reaches from the middle, each way */
        var rx = Math.max(W2 / 2 - x0, x1 - W2 / 2), ry = Math.max(H2 / 2 - y0, y1 - H2 / 2);
        k = Math.min(1, (w / 2 - 3) / rx, (h / 2 - 3) / ry);
      }
    } catch (e) { k = 1; }
    FIT[key] = k;
    return k;
  }

  function thumb(def, w, h, silhouette) {
    var cv = document.createElement('canvas');
    cv.width = w * 2; cv.height = h * 2;
    paintThumb(cv, def, w, h, silhouette);
    return cv;
  }
  /* v1.107.1: a book's grid of thumbnails is drawn as each one comes into
     view (or nearly), not all at once when the book opens: the Bug Book has
     190 of them and only a dozen or so show at a time. Where the browser
     cannot tell what is in view, they are all drawn at once, as before. */
  var lazyIO = null, lazyRoot = null;
  function lazyThumb(def, w, h, silhouette) {
    var IO = window.IntersectionObserver;
    if (!IO) return thumb(def, w, h, silhouette);
    var root = lazyRoot || document.querySelector('#screen-book .body');
    if (!lazyIO) {
      if (lazyIO) lazyIO.disconnect();
      lazyRoot = root;
      lazyIO = new IO(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var cv = en.target, a = cv._thumb;
          lazyIO.unobserve(cv);
          if (a) { cv._thumb = null; paintThumb(cv, a[0], a[1], a[2], a[3]); }
        });
      }, { root: root, rootMargin: '240px 0px' });
    }
    var cv = document.createElement('canvas');
    cv.width = w * 2; cv.height = h * 2;
    cv._thumb = [def, w, h, silhouette];
    lazyIO.observe(cv);
    return cv;
  }
  /* the grid is about to be filled afresh: stop watching the old thumbnails */
  function lazyReset() { if (lazyIO) lazyIO.disconnect(); }
  function paintThumb(cv, def, w, h, silhouette) {
    var c = cv.getContext('2d');
    if (!c) return;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.scale(2, 2);
    var scale = Math.min(w, h) / 34 * fitFor(def, w, h);
    GG.drawAny(c, def, w / 2, h / 2, scale * 1.05, -Math.PI / 2, 1.1);
    if (silhouette) {
      // paint the whole drawing one flat colour so it stays a mystery
      c.save();
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = 'rgba(120,132,112,0.55)';
      c.fillRect(0, 0, w, h);
      c.restore();
    }
  }

  /* The books on the shelf, in shelf order. */
  var BOOKS = [
    { id: 'bugs', name: 'Bug Book', blurb: 'bugs and mini-beasts', col: '#45b33d',
      show: function () { return GG.BUG_BY_ID.monarch || GG.BUGS[0]; },
      list: function () { return GG.BUGS; },
      found: function () { return GG.Save.totalSpecies(); } },
    { id: 'fish', name: 'Fish Book', blurb: 'fish and river creatures', col: '#2a96da',
      show: function () { return GG.FISH_BY_ID.bluegill || GG.FISH[0]; },
      list: function () { return GG.FISH; },
      found: function () { return GG.Save.totalFish(); } },
    { id: 'friends', name: 'Friends Book', blurb: 'animal friends', col: '#e8568c',
      show: function () { return GG.ANIMAL_BY_ID.cookie || GG.ANIMALS[0]; },
      list: function () { return GG.ANIMALS; },
      found: function () {
        var met = 0;
        GG.ANIMALS.forEach(function (a) { if (a.lookOnly && GG.Save.hasSeen(a.id)) met++; });
        return GG.Save.totalFriends() + met;
      } },
    { id: 'fruit', name: 'Garden Book', blurb: 'fruit, berries, vegetables and flowers', col: '#f07d1a',
      show: function () { return GG.FRUIT_BY_ID && (GG.FRUIT_BY_ID.apple || GG.FRUITS[0]); },
      list: function () { return GG.FRUITS; },
      found: function () { return GG.Save.totalFruit(); } },
    /* v1.21: the fifth book. It is not a book of creatures, so it draws its
       own cover, its own cells and its own pages (see the "stars" branches). */
    { id: 'stars', name: 'Star Book', blurb: 'constellations and sky treasures', col: '#4254b8', custom: true,
      show: function () { return null; },
      art: function (cv) { if (GG.Sky) GG.Sky.drawThumb(cv, GG.SKY_BY_ID.Ori, true); },
      list: function () { return GG.SKY_ALL || []; },
      found: function () { return GG.Sky ? GG.Sky.found() : 0; } },
    /* v1.31: the sixth book, for what she finds pond dipping. Its pages are
       the kinds of pond animal, kept in GG.Dip, so it draws its own too. */
    { id: 'pond', name: 'Pond Book', blurb: 'pond dipping finds', col: '#2a9d8f', custom: true,
      show: function () { return null; },
      art: function (cv) {
        if (!GG.Dip) return;
        var c = cv.getContext('2d');
        c.save(); c.scale(2, 2);
        GG.Dip.drawFit(c, 'tadpole', 44, 40, 46, 1.1);
        GG.Dip.drawFit(c, 'water_tiger', 98, 39, 58, 1.3);
        c.restore();
      },
      list: function () { return GG.Dip ? GG.Dip.kinds() : []; },
      found: function () { return GG.Dip ? GG.Dip.seenCount() : 0; } },
    /* v1.33: the seventh book, for the rocks she tests with her kit. Its
       pages are kept in GG.Rocks, so it draws its own too. */
    { id: 'rocks', name: 'Rock Book', blurb: 'rocks and minerals', col: '#8a6a4a', custom: true,
      show: function () { return null; },
      art: function (cv) {
        if (!GG.RockArt) return;
        var c = cv.getContext('2d');
        c.save(); c.scale(2, 2);
        GG.RockArt.draw(c, 'thunderegg', 40, 44, 40, 0.3);
        GG.RockArt.draw(c, 'quartz', 98, 40, 40, 0.6);
        c.restore();
      },
      list: function () { return GG.Rocks ? GG.Rocks.kinds() : []; },
      found: function () { return GG.Rocks ? GG.Rocks.foundCount() : 0; } },
    /* v1.34: the eighth book, for the trees she works out from a fallen
       leaf. Its pages are kept in GG.Leaves, so it draws its own too. */
    { id: 'leaves', name: 'Tree Book', blurb: 'leaves, cones and bark', col: '#4f8a3c', custom: true,
      show: function () { return null; },
      art: function (cv) {
        if (!GG.LeafArt) return;
        var c = cv.getContext('2d');
        c.save(); c.scale(2, 2);
        GG.LeafArt.leaf(c, 'bigleafMaple', 44, 40, 58, { rot: -0.25 });
        GG.LeafArt.leaf(c, 'douglasFir', 98, 40, 60, { rot: 0.5 });
        c.restore();
      },
      list: function () { return GG.Leaves ? GG.Leaves.kinds() : []; },
      found: function () { return GG.Leaves ? GG.Leaves.foundCount() : 0; } }
  ];
  var BOOK_BY_ID = {};
  BOOKS.forEach(function (b) { BOOK_BY_ID[b.id] = b; });

  var Book = GG.Book = {
    tab: 'bugs',
    BOOKS: BOOKS,
    thumb: thumb,   // v1.32: the tracks card shows the friends to choose from

    /* open() with no book named shows the contents page */
    open: function (tab) {
      this.tab = tab || 'home';
      this._group = null;   // v1.107: the Bug Book opens on all its groups
      GG.UI.open('screen-book');
      this.showGrid();
    },

    /* The contents page: a shelf of the four books, each with how far she
       has got through it. */
    showContents: function () {
      var grid = $('book-grid'), det = $('book-detail');
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = 'Critter Compendium';
      $('screen-book').setAttribute('data-book', 'home');
      $('book-kicker').classList.add('hide');
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === 'home');
      });
      grid.innerHTML = '';
      var all = 0, got = 0;
      BOOKS.forEach(function (b) { all += b.list().length; got += Math.min(b.found(), b.list().length); });
      $('progress').textContent = got + ' / ' + all;

      var note = GG.el('div', 'shelfnote');
      note.innerHTML = '<b>Your Critter Compendium.</b> Eight books in one. Everything you catch, '
        + 'meet, befriend, pick, find in the sky, find pond dipping, test with your rock kit or work out from a fallen leaf gets its own page. You have found <b>' + got + '</b> of <b>'
        + all + '</b> so far.';
      grid.appendChild(note);

      var shelf = GG.el('div', 'shelf');
      BOOKS.forEach(function (b) {
        var n = b.list().length, f = Math.min(b.found(), n);
        var card = GG.el('div', 'shelfbook');
        card.setAttribute('data-open', b.id);
        card.style.backgroundColor = b.col;   /* v1.20: keeps the CSS gloss on top */
        card.appendChild(GG.el('div', 'bk', b.name));
        var def = b.show();
        var cv = document.createElement('canvas');
        cv.width = 280; cv.height = 156;
        var c = cv.getContext('2d');
        if (b.art) b.art(cv);
        c.scale(2, 2);
        if (def) {
          if (def.isAnimal) GG.AnimalArt.draw(c, def, 70, 64, GG.animalFit(def, 58), false, 1.2);
          else GG.drawAny(c, def, 70, 39, def.isFish ? 2.2 : 2.1, def.isFish ? 0 : -Math.PI / 2, 1.1);
        }
        card.appendChild(cv);
        card.appendChild(GG.el('div', 'bn', f + ' of ' + n + ' ' + b.blurb));
        var bar = GG.el('div', 'bar'), fill = GG.el('i');
        fill.style.width = (n ? Math.round(f / n * 100) : 0) + '%';
        bar.appendChild(fill); card.appendChild(bar);
        card.addEventListener('click', function () { GG.Sfx.click(); Book.setTab(b.id); });
        shelf.appendChild(card);
      });
      grid.appendChild(shelf);
    },

    setTab: function (tab) {
      this.tab = tab; this._gridScroll = 0; this.showGrid();
      var b = document.querySelector('#screen-book .body'); if (b) b.scrollTop = 0;
    },

    showGrid: function () {
      if (!BOOK_BY_ID[this.tab]) { this.showContents(); return; }
      if (this.tab === 'stars') { this.showStars(); return; }
      if (this.tab === 'pond') { this.showPond(); return; }
      if (this.tab === 'rocks') { this.showRocks(); return; }
      if (this.tab === 'leaves') { this.showLeaves(); return; }
      var grid = $('book-grid'), det = $('book-detail');
      var tab = this.tab;
      $('book-kicker').classList.remove('hide');
      var fish = tab === 'fish', friends = tab === 'friends', fruit = tab === 'fruit';
      $('screen-book').setAttribute('data-book', tab);
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = fruit ? 'Garden Book'
        : (friends ? 'Friends Book' : (fish ? 'Fish Book' : 'Bug Book'));
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === tab);
      });
      grid.innerHTML = '';
      lazyReset();
      var list = fruit ? (GG.fruitsInBookOrder ? GG.fruitsInBookOrder() : GG.FRUITS) : (friends ? GG.ANIMALS : (fish ? GG.FISH : GG.BUGS));
      /* the look-only friends are met, never befriended - but a page she has
         opened still counts towards the book, exactly as it does for bugs */
      var metOnly = 0;
      if (friends) {
        GG.ANIMALS.forEach(function (a) {
          if (a.lookOnly && GG.Save.hasSeen(a.id)) metOnly++;
        });
      }
      var found = fruit ? GG.Save.totalFruit()
        : (friends ? GG.Save.totalFriends() + metOnly
          : (fish ? GG.Save.totalFish() : GG.Save.totalSpecies()));
      $('progress').textContent = found + ' / ' + list.length;
      if (friends) this.companionRow(grid);
      if (fruit) this.fruitRow(grid);
      /* v1.107: the Bug Book can show one group at a time */
      var bugs = !fruit && !friends && !fish, grp = bugs && GG.bugGroup && GG.BUG_GROUP_BY_ID[this._group] ? this._group : null;
      if (bugs && GG.bugGroup) this.groupRow(grid, list, grp);
      if (grp) list = list.filter(function (def) { return GG.bugGroup(def) === grp; });
      var shelf = null;
      list.forEach(function (def) {
        /* the Garden Book has four shelves: fruit, berries, vegetables, flowers */
        if (fruit && GG.FRUIT_KINDS && def.kind !== shelf) {
          shelf = def.kind;
          var kd = null;
          GG.FRUIT_KINDS.forEach(function (k) { if (k.id === shelf) kd = k; });
          var have = 0, all = 0;
          list.forEach(function (f) { if (f.kind === shelf) { all++; if (GG.Save.hasFruit(f.id)) have++; } });
          var hd = GG.el('div', 'book-shelf', (kd ? kd.name : 'More') + '  ' + have + ' / ' + all);
          hd.style.gridColumn = '1/-1';
          grid.appendChild(hd);
        }
        var got = fruit ? GG.Save.hasFruit(def.id)
          : (friends ? (def.lookOnly ? GG.Save.hasSeen(def.id) : GG.Save.hasFriend(def.id))
            : (fish ? GG.Save.hasFish(def.id) : GG.Save.found(def)));
        var cell = GG.el('div', 'bugcell' + (got ? ' got' : ''));
        var cv = lazyThumb(def, 84, 54, !got);
        cv.style.width = '100%'; cv.style.height = '54px';
        cell.appendChild(cv);
        cell.appendChild(GG.el('div', 'nm', got ? def.name : '???'));
        if (got) {
          var n0 = fruit ? GG.Save.countOfFruit(def.id)
            : (def.lookOnly ? GG.Save.countOfSeen(def.id)
              : (friends ? GG.Save.countOfFriend(def.id)
                : (fish ? GG.Save.countOfFish(def.id) : GG.Save.countOf(def.id))));
          cell.appendChild(GG.el('div', 'cnt', def.lookOnly ? '✔' : '×' + n0));
          if (!fruit) {
            var r = GG.el('div', 'rar');
            r.style.background = GG.RARITY_COLORS[def.rarity];
            cell.appendChild(r);
          } else {
            var e = GG.el('div', 'rar');
            e.style.background = def.eat === 'never' ? '#d84a4a'
              : (def.eat === 'careful' ? '#e0a13c' : '#8fb98f');
            cell.appendChild(e);
          }
        }
        cell.addEventListener('click', function () {
          GG.Sfx.click();
          if (got) Book.showDetail(def);
          else if (def.lookOnly) {
            GG.UI.toast(def.isAnimal
              ? 'You have not met this one yet. Back slowly away from her and she becomes a friend you keep your distance from.'
              : 'You have not met this one yet. She is out on the hills after dark.', 3200);
          }
          else GG.UI.toast(fruit ? 'You have not picked this one yet!'
            : (friends ? 'You have not made friends with this one yet!'
              : (fish ? 'You have not caught this one yet!' : 'You have not met this one yet!')));
        });
        grid.appendChild(cell);
      });
    },

    /* ---------- v1.21: the Star Book ---------- */
    showStars: function () {
      var grid = $('book-grid'), det = $('book-detail');
      $('book-kicker').classList.remove('hide');
      $('screen-book').setAttribute('data-book', 'stars');
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = 'Star Book';
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === 'stars');
      });
      grid.innerHTML = '';
      var all = GG.SKY_ALL || [], got = GG.Sky.found();
      $('progress').textContent = got + ' / ' + all.length;
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var txt = GG.el('div', 'grow');
      txt.innerHTML = got
        ? '<b>' + got + ' of ' + all.length + ' found.</b> The sky in this game is the real sky for tonight, '
          + 'so some of these can only be found at the right time of year.'
        : 'Walk up to the <b>telescope</b> by the cottage after dark and tap <b>STARS</b>. '
          + 'It shows the real sky for tonight.';
      row.appendChild(txt);
      grid.appendChild(row);
      /* v1.40: the Sun today */
      var sun = GG.Sun ? GG.Sun.lines() : null;
      if (sun) {
        var srow = GG.el('div', 'sun-today');
        srow.style.gridColumn = '1/-1';
        srow.appendChild(GG.el('b', null, '\u2600 The Sun today'));
        sun.forEach(function (l) { if (l) srow.appendChild(GG.el('div', 'fcline', l)); });
        grid.appendChild(srow);
      }
      var shelf = null;
      all.forEach(function (def) {
        var kind = def.treasure ? 'Sky treasures' : 'Constellations';
        if (kind !== shelf) {
          shelf = kind;
          var have = 0, n = 0;
          all.forEach(function (d) { if (!!d.treasure === !!def.treasure) { n++; if (GG.Sky.has(d.id)) have++; } });
          var hd = GG.el('div', 'book-shelf', kind + '  ' + have + ' / ' + n);
          hd.style.gridColumn = '1/-1';
          grid.appendChild(hd);
        }
        var have1 = GG.Sky.has(def.id);
        var cell = GG.el('div', 'bugcell sky' + (have1 ? ' got' : ''));
        cell.setAttribute('data-sky', def.id);
        var cv = document.createElement('canvas');
        cv.width = 168; cv.height = 108;
        cv.style.width = '100%'; cv.style.height = '54px';
        GG.Sky.drawThumb(cv, def, have1);
        cell.appendChild(cv);
        cell.appendChild(GG.el('div', 'nm', have1 ? def.name : '???'));
        cell.addEventListener('click', function () {
          GG.Sfx.click();
          if (have1) Book.showStarPage(def);
          else GG.UI.toast(def.dark
            ? 'Not found yet. This one needs a really dark sky — try the telescope up on the Mesa. Best seen: ' + def.when + '.'
            : 'Not found yet. Look through a telescope after dark. Best seen: ' + def.when + '.', 4200);
        });
        grid.appendChild(cell);
      });
    },

    showStarPage: function (def) {
      var grid = $('book-grid'), det = $('book-detail');
      var body = document.querySelector('#screen-book .body');
      if (body && grid.style.display !== 'none') this._gridScroll = body.scrollTop;
      grid.style.display = 'none'; det.style.display = 'block';
      if (body) body.scrollTop = 0;
      $('book-back').style.display = 'block';
      $('book-back').textContent = 'All the sky';
      $('book-tabs').style.display = 'none';
      $('screen-book').setAttribute('data-book', 'stars');
      det.innerHTML = '';
      var cv = GG.el('canvas', 'starpage-art'); cv.id = 'star-art';
      cv.width = 640; cv.height = 340;
      GG.Sky.drawThumb(cv, def, true);
      det.appendChild(cv);
      var h = GG.el('h2', null, def.name);
      h.style.margin = '10px 0 2px'; h.style.fontSize = '21px';
      det.appendChild(h);
      var meta = GG.el('div', 'meta');
      var rec = (GG.Save.data.stars || {})[def.id] || {};
      var rows = [[def.treasure ? 'It is' : 'Proper name', def.latin], ['Best seen', def.when]];
      if (def.star) rows.push(['Look for', def.star]);
      if (def.dark) rows.push(['Needs', 'a dark sky']);
      rows.push(['Found from', rec.site === 'mesa' ? 'the Mesa' : 'the garden']);
      rows.forEach(function (r) {
        var tg = GG.el('span', 'tag');
        tg.innerHTML = r[0] + ': <b>' + r[1] + '</b>';
        meta.appendChild(tg);
      });
      det.appendChild(meta);
      [['How to find it', def.look], ['Did you know?', def.fact], ['And', def.extra]].forEach(function (f) {
        if (!f[1]) return;
        var line = GG.el('div', 'factline');
        line.innerHTML = '<b>' + f[0] + '</b> ';
        line.appendChild(document.createTextNode(f[1]));
        det.appendChild(line);
      });
    },

    /* ---------- v1.31: the Pond Book ---------- */
    showPond: function () {
      var grid = $('book-grid'), det = $('book-detail'), D = GG.Dip;
      $('book-kicker').classList.remove('hide');
      $('screen-book').setAttribute('data-book', 'pond');
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = 'Pond Book';
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === 'pond');
      });
      grid.innerHTML = '';
      var all = D ? D.kinds() : [], got = D ? D.seenCount() : 0, dips = D ? D.dips() : 0;
      $('progress').textContent = got + ' / ' + all.length;
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var txt = GG.el('div', 'grow');
      txt.innerHTML = dips
        ? '<b>' + got + ' of ' + all.length + ' found</b> in ' + dips + (dips === 1 ? ' dip' : ' dips')
          + '. Every animal here was in your tray, and you poured every one back into the pond.'
        : 'Walk out on the <b>dipping platform</b> at the Lily Pond and tap <b>DIP</b>. '
          + 'Everyone you find in your tray gets a page here.';
      row.appendChild(txt);
      grid.appendChild(row);
      all.forEach(function (k) {
        var has = D.has(k), inf = D.info(k);
        var cell = GG.el('div', 'bugcell pond' + (has ? ' got' : ''));
        cell.setAttribute('data-pond', k);
        var cv = document.createElement('canvas');
        cv.width = 168; cv.height = 108;
        cv.style.width = '100%'; cv.style.height = '54px';
        var c = cv.getContext('2d');
        c.scale(2, 2);
        D.drawFit(c, k, 42, 27, 38, 1.1, !has);
        if (!has) {
          /* not found yet: just its shape, in the same grey as the other books */
          c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
          c.globalCompositeOperation = 'source-in';
          c.fillStyle = 'rgba(120,132,112,0.55)';
          c.fillRect(0, 0, cv.width, cv.height);
          c.restore();
        }
        cell.appendChild(cv);
        cell.appendChild(GG.el('div', 'nm', has ? inf.name : '???'));
        if (has) cell.appendChild(GG.el('div', 'cnt', '×' + D.times(k)));
        cell.addEventListener('click', function () {
          GG.Sfx.click();
          if (has) Book.showPondPage(k);
          else GG.UI.toast(inf.rare
            ? 'Not found yet. This one is hard to find, so keep dipping at the Lily Pond.'
            : 'Not found yet. Go pond dipping at the Lily Pond. It lives in there too.', 3400);
        });
        grid.appendChild(cell);
      });
    },

    showPondPage: function (k) {
      var grid = $('book-grid'), det = $('book-detail'), D = GG.Dip, inf = D.info(k);
      var body = document.querySelector('#screen-book .body');
      if (body && grid.style.display !== 'none') this._gridScroll = body.scrollTop;
      grid.style.display = 'none'; det.style.display = 'block';
      if (body) body.scrollTop = 0;
      $('book-back').style.display = 'block';
      $('book-back').textContent = 'All the pond';
      $('book-tabs').style.display = 'none';
      $('screen-book').setAttribute('data-book', 'pond');
      det.innerHTML = '';
      var cv = GG.el('canvas'); cv.id = 'pond-art';
      cv.width = 640; cv.height = 300;
      det.appendChild(cv);
      var h = GG.el('h2', null, inf.name);
      h.style.margin = '10px 0 2px'; h.style.fontSize = '21px';
      det.appendChild(h);
      var meta = GG.el('div', 'meta'), n = D.times(k);
      [['Found in', 'the Lily Pond'], ['Real size', inf.measure], ['In your tray', n + ' time' + (n === 1 ? '' : 's')]].forEach(function (r) {
        if (r[1]) meta.appendChild(GG.el('span', 'tag', r[0] + ': ' + r[1]));
      });
      if (inf.warn) meta.appendChild(GG.el('span', 'tag sting', 'Can nip: look, but do not pick it up'));
      if (inf.clean) meta.appendChild(GG.el('span', 'tag wet', 'A clean-water animal'));
      det.appendChild(meta);
      var lines = [['What it looks like', inf.look]];
      inf.facts.forEach(function (f, i) { lines.push([i ? 'And' : 'Did you know?', f]); });
      if (inf.warn) lines.push(['Be careful', inf.warn]);
      if (inf.clean) lines.push(['Good news', inf.clean]);
      if (inf.manners) lines.push(['Be kind', inf.manners]);
      lines.forEach(function (f) {
        if (!f[1]) return;
        var line = GG.el('div', 'factline');
        line.innerHTML = '<b>' + f[0] + '</b> ';
        line.appendChild(document.createTextNode(f[1]));
        det.appendChild(line);
      });

      /* the animal in a white tray of pond water, moving about a little */
      var c = cv.getContext('2d'), start = performance.now(), self = this;
      var sh = document.createElement('canvas'); sh.width = cv.width; sh.height = cv.height;
      var sg = sh.getContext('2d');
      cancelAnimationFrame(this._raf);
      function frame(now) {
        if ($('screen-book').classList.contains('hidden') || det.style.display === 'none' || !cv.isConnected) return;
        var t = (now - start) / 1000, W = cv.width, H = cv.height;
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.clearRect(0, 0, W, H);
        c.fillStyle = '#f4f7f5'; GG.roundRect(c, 0, 0, W, H, 22); c.fill();
        var g = c.createLinearGradient(0, 18, 0, H - 18);
        g.addColorStop(0, '#dcebe6'); g.addColorStop(1, '#c9ddd6');
        c.fillStyle = g; GG.roundRect(c, 18, 18, W - 36, H - 36, 16); c.fill();
        c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
        for (var i = 0; i < 4; i++) {
          c.beginPath();
          c.ellipse(W / 2 + Math.sin(t * 0.5 + i * 1.7) * 160, 70 + i * 52, 120 + i * 10, 4, 0, 0, Math.PI * 2);
          c.stroke();
        }
        /* its own shape for a shadow on the bottom of the tray, a little down and to the side */
        var y = H / 2 + Math.sin(t * 1.3) * 4;
        sg.setTransform(1, 0, 0, 1, 0, 0); sg.globalCompositeOperation = 'source-over';
        sg.clearRect(0, 0, W, H);
        D.drawFit(sg, k, W / 2, y, H * 0.62, t);
        sg.globalCompositeOperation = 'source-in'; rect(sg, '#284646', 0, 0, W, H);
        c.globalAlpha = 0.16; c.drawImage(sh, 7, 11); c.globalAlpha = 1;
        D.drawFit(c, k, W / 2, y, H * 0.62, t);
        self._raf = requestAnimationFrame(frame);
      }
      this._raf = requestAnimationFrame(frame);
    },

    /* ---------- v1.33: the Rock Book ---------- */
    showRocks: function () {
      var grid = $('book-grid'), det = $('book-detail'), R = GG.Rocks;
      cancelAnimationFrame(this._raf);
      $('book-kicker').classList.remove('hide');
      $('screen-book').setAttribute('data-book', 'rocks');
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = 'Rock Book';
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === 'rocks');
      });
      grid.innerHTML = '';
      var all = R ? R.kinds() : [], got = R ? R.foundCount() : 0, D = R ? R.peek() : null, tested = D ? D.read : 0;
      $('progress').textContent = got + ' / ' + all.length;
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var txt = GG.el('div', 'grow');
      txt.innerHTML = tested
        ? '<b>' + got + ' of ' + all.length + ' worked out</b> from ' + tested + (tested === 1 ? ' rock' : ' rocks')
          + ' tested. You put every one back where you found it.'
        : 'Look for a <b>twinkling rock</b> by the river, on the beach, in the hills and the desert, and tap <b>LOOK</b>. '
          + 'Test it with your rock kit, and every rock you work out gets a page here.';
      row.appendChild(txt);
      grid.appendChild(row);
      all.forEach(function (k) {
        var has = R.has(k), inf = R.info(k);
        var cell = GG.el('div', 'bugcell rock' + (has ? ' got' : ''));
        cell.setAttribute('data-rock', k);
        var cv = document.createElement('canvas');
        cv.width = 168; cv.height = 108;
        cv.style.width = '100%'; cv.style.height = '54px';
        if (has) GG.RockArt.draw(cv.getContext('2d'), k, 84, 50, 84, 0.5);
        else GG.RockArt.drawGrey(cv, k, 84, 50, 84);
        cell.appendChild(cv);
        cell.appendChild(GG.el('div', 'nm', has ? inf.name : '???'));
        if (has) cell.appendChild(GG.el('div', 'cnt', '×' + R.times(k)));
        cell.addEventListener('click', function () {
          GG.Sfx.click();
          if (has) Book.showRockPage(k);
          else {
            var pl = R.placesFor(k);
            GG.UI.toast('Not found yet. Look for a twinkling rock at ' +
              (pl.length > 1 ? pl.slice(0, -1).join(', ') + ' or ' + pl[pl.length - 1] : pl[0]) + '.', 3600);
          }
        });
        grid.appendChild(cell);
      });
    },

    showRockPage: function (k) {
      var grid = $('book-grid'), det = $('book-detail'), R = GG.Rocks, inf = R.info(k), D = R.peek();
      var body = document.querySelector('#screen-book .body');
      if (body && grid.style.display !== 'none') this._gridScroll = body.scrollTop;
      cancelAnimationFrame(this._raf);
      grid.style.display = 'none'; det.style.display = 'block';
      if (body) body.scrollTop = 0;
      $('book-back').style.display = 'block';
      $('book-back').textContent = 'All the rocks';
      $('book-tabs').style.display = 'none';
      $('screen-book').setAttribute('data-book', 'rocks');
      det.innerHTML = '';
      var cv = GG.el('canvas'); cv.id = 'rock-art';
      cv.width = 640; cv.height = 300;
      det.appendChild(cv);
      R.drawBig(cv, k);
      var h = GG.el('h2', null, inf.name);
      h.style.margin = '10px 0 2px'; h.style.fontSize = '21px';
      det.appendChild(h);
      var meta = GG.el('div', 'meta'), n = R.times(k);
      var where = ((D && D.where && D.where[k]) || []).map(function (pl) { return R.placeName(pl); });
      meta.appendChild(GG.el('span', 'tag', 'A ' + inf.kind));
      if (where.length) meta.appendChild(GG.el('span', 'tag', 'Found at: ' + where.join(', ')));
      meta.appendChild(GG.el('span', 'tag', 'Worked out: ' + n + ' time' + (n === 1 ? '' : 's')));
      if (inf.warn) meta.appendChild(GG.el('span', 'tag sting', 'Sharp edges: hold it carefully'));
      det.appendChild(meta);
      function line(head, text) {
        if (!text) return;
        var l = GG.el('div', 'factline');
        l.innerHTML = '<b>' + head + '</b> ';
        l.appendChild(document.createTextNode(text));
        det.appendChild(l);
      }
      line('Through the hand lens', inf.look);
      line('How to tell', inf.tell);
      var tb = GG.el('div', 'rk-booktable');
      tb.appendChild(GG.el('b', null, 'Your rock kit says'));
      var tab = GG.el('div', 'rk-table');
      R.fillTable(tab, k);
      tb.appendChild(tab);
      det.appendChild(tb);
      inf.facts.forEach(function (f, i) { line(i ? 'And' : 'Did you know?', f); });
      line('Be careful', inf.warn);
      line('Be kind', 'Put it back where you found it, so the next rockhound can find it too.');
    },

    /* ---------- v1.34: the Tree Book ---------- */
    showLeaves: function () {
      var grid = $('book-grid'), det = $('book-detail'), L = GG.Leaves;
      cancelAnimationFrame(this._raf);
      $('book-kicker').classList.remove('hide');
      $('screen-book').setAttribute('data-book', 'leaves');
      grid.style.display = 'grid'; det.style.display = 'none';
      $('book-back').style.display = 'none';
      $('book-tabs').style.display = '';
      $('book-title').textContent = 'Tree Book';
      document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
        el.classList.toggle('on', el.getAttribute('data-book') === 'leaves');
      });
      grid.innerHTML = '';
      var all = L ? L.kinds() : [], got = L ? L.foundCount() : 0, D = L ? L.peek() : null, read = D ? D.read : 0;
      $('progress').textContent = got + ' / ' + all.length;
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var txt = GG.el('div', 'grow');
      txt.innerHTML = read
        ? '<b>' + got + ' of ' + all.length + ' trees worked out</b> from ' + read + (read === 1 ? ' fallen leaf.' : ' fallen leaves.')
        : 'Look for a <b>twinkling leaf</b> under the trees in the woods, the rainforest, the orchard and up the mountain, and tap <b>LOOK</b>. '
          + 'Use your tree kit to work out which tree it fell from, and every tree gets a page here.';
      row.appendChild(txt);
      grid.appendChild(row);
      all.forEach(function (k) {
        var has = L.has(k), inf = L.info(k);
        var cell = GG.el('div', 'bugcell leaf' + (has ? ' got' : ''));
        cell.setAttribute('data-leaf', k);
        var cv = document.createElement('canvas');
        cv.width = 168; cv.height = 108;
        cv.style.width = '100%'; cv.style.height = '54px';
        GG.LeafArt.leaf(cv.getContext('2d'), k, 84, 54, 100, { grey: !has, rot: GG.LeafArt.isSprig(k) ? 1.2 : 0.5 });
        cell.appendChild(cv);
        cell.appendChild(GG.el('div', 'nm', has ? inf.name : '???'));
        if (has) cell.appendChild(GG.el('div', 'cnt', '×' + L.times(k)));
        cell.addEventListener('click', function () {
          GG.Sfx.click();
          if (has) Book.showLeafPage(k);
          else {
            var pl = L.placesFor(k);
            GG.UI.toast('Not found yet. Look under the trees at ' +
              (pl.length > 1 ? pl.slice(0, -1).join(', ') + ' or ' + pl[pl.length - 1] : pl[0]) + '.', 3600);
          }
        });
        grid.appendChild(cell);
      });
    },

    showLeafPage: function (k) {
      var grid = $('book-grid'), det = $('book-detail'), L = GG.Leaves, inf = L.info(k), D = L.peek();
      var body = document.querySelector('#screen-book .body');
      if (body && grid.style.display !== 'none') this._gridScroll = body.scrollTop;
      cancelAnimationFrame(this._raf);
      grid.style.display = 'none'; det.style.display = 'block';
      if (body) body.scrollTop = 0;
      $('book-back').style.display = 'block';
      $('book-back').textContent = 'All the trees';
      $('book-tabs').style.display = 'none';
      $('screen-book').setAttribute('data-book', 'leaves');
      det.innerHTML = '';
      var cv = GG.el('canvas'); cv.id = 'leaf-art';
      cv.width = 640; cv.height = 300;
      det.appendChild(cv);
      L.drawBig(cv, k);
      var h = GG.el('h2', null, inf.name);
      h.style.margin = '10px 0 2px'; h.style.fontSize = '21px';
      det.appendChild(h);
      var meta = GG.el('div', 'meta'), n = L.times(k);
      var where = ((D && D.where && D.where[k]) || []).map(function (pl) { return L.placeName(pl); });
      meta.appendChild(GG.el('span', 'tag', 'A ' + inf.kind));
      if (where.length) meta.appendChild(GG.el('span', 'tag', 'Found at: ' + where.join(', ')));
      meta.appendChild(GG.el('span', 'tag', 'Worked out: ' + n + ' time' + (n === 1 ? '' : 's')));
      det.appendChild(meta);
      function line(head, text) {
        if (!text) return;
        var l = GG.el('div', 'factline');
        l.innerHTML = '<b>' + head + '</b> ';
        l.appendChild(document.createTextNode(text));
        det.appendChild(l);
      }
      line('How to tell', inf.tell);
      var tb = GG.el('div', 'rk-booktable');
      tb.appendChild(GG.el('b', null, 'Your tree kit says'));
      var tab = GG.el('div', 'rk-table');
      L.fillTable(tab, k);
      tb.appendChild(tab);
      det.appendChild(tb);
      var sc = GG.el('canvas'); sc.id = 'leaf-shape';
      sc.width = 640; sc.height = 300;
      sc.style.width = '100%'; sc.style.height = 'auto'; sc.style.borderRadius = '14px'; sc.style.margin = '6px 0';
      det.appendChild(sc);
      GG.LeafArt.shape(sc.getContext('2d'), k, 0, 0, 640, 300);
      inf.facts.forEach(function (f, i) { line(i ? 'And' : 'Did you know?', f); });
      /* v1.52: its winter twig, once she has worked that out too */
      var TW = GG.Twigs;
      if (TW && TW.info(k) && TW.has(k)) {
        var tw = TW.info(k);
        var tc = GG.el('canvas'); tc.id = 'twig-art';
        tc.width = 640; tc.height = 220;
        tc.style.width = '100%'; tc.style.height = 'auto'; tc.style.borderRadius = '14px'; tc.style.margin = '8px 0 4px';
        det.appendChild(tc);
        TW.drawStage(tc, k, null, true);
        line('In winter', tw.tell);
        var tt = GG.el('div', 'rk-booktable');
        tt.appendChild(GG.el('b', null, 'Its winter twig'));
        var ttab = GG.el('div', 'rk-table');
        TW.fillTable(ttab, k);
        tt.appendChild(ttab);
        det.appendChild(tt);
        tw.facts.forEach(function (f) { line('Twig fact', f); });
      }
      line('Be kind', 'Pick up leaves that have fallen, and leave the growing ones on the tree.');
    },

    /* a little basket at the top of the Fruit tab, saying what picking is for */
    /* v1.107: a row of buttons, one for each group of minibeasts, with how
       many of each she has found; one tap shows just that group, and All
       shows them all again */
    groupRow: function (grid, list, grp) {
      var self = this, row = GG.el('div', '', null);
      row.id = 'group-row';
      row.style.gridColumn = '1/-1';
      function add(id, label) {
        var all = 0, have = 0;
        list.forEach(function (def) { if (!id || GG.bugGroup(def) === id) { all++; if (GG.Save.found(def)) have++; } });
        /* v1.108.1: a group she has found every one of is gold, with a star */
        var full = !!id && all > 0 && have === all;
        var b = GG.el('button', 'chip' + ((grp || null) === id ? ' on' : '') + (full ? ' full' : ''), (full ? '\u2605 ' : '') + label + ' ' + have + '/' + all);
        b.setAttribute('data-group', id || 'all');
        b.addEventListener('click', function () {
          GG.Sfx.click();
          self._group = id; self.showGrid();
        });
        row.appendChild(b);
      }
      add(null, 'All');
      GG.BUG_GROUPS.forEach(function (g) { add(g.id, g.name); });
      grid.appendChild(row);
      var G = grp && GG.BUG_GROUP_BY_ID[grp];
      if (G) {
        var r2 = GG.el('div', 'grouprule', G.rule);
        r2.style.gridColumn = '1/-1';
        grid.appendChild(r2);
      }
    },

    fruitRow: function (grid) {
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var kinds = GG.Orchard ? GG.Orchard.kinds() : GG.Save.totalFruit();
      var txt = GG.el('div', 'grow');
      txt.innerHTML = kinds
        ? '<b>' + kinds + ' of ' + GG.FRUITS.length + ' kinds picked.</b> Every new kind '
          + 'unlocks a decoration for your tanks.'
          + '<div class="dotkey"><i style="background:#8fb98f"></i>good to eat '
          + '<i style="background:#e0a13c"></i>careful <i style="background:#d84a4a"></i>never eat</div>'
        : 'Walk up to a fruit tree, a vegetable bed, a wild berry bush or a clump of flowers '
          + 'and tap <b>PICK</b>. Every new kind unlocks a decoration.';
      row.appendChild(txt);
      grid.appendChild(row);
    },

    /* who is tagging along today, right at the top of the Friends tab */
    companionRow: function (grid) {
      var row = GG.el('div', '', null);
      row.id = 'companion-row';
      row.style.gridColumn = '1/-1';
      var id = GG.Save.data.companion;
      var def = id && GG.ANIMAL_BY_ID[id];
      if (def) {
        var cv = GG.el('canvas'); cv.width = 104; cv.height = 88;
        var c = cv.getContext('2d'); c.scale(2, 2);
        GG.AnimalArt.draw(c, def, 26, 40, GG.animalFit(def, 34), false, 1.2);
        row.appendChild(cv);
        var txt = GG.el('div', 'grow');
        txt.innerHTML = '<b>' + def.name + '</b> is keeping you company today.';
        row.appendChild(txt);
        var off = GG.el('button', 'btn small', 'Let them go');
        off.addEventListener('click', function () {
          GG.Sfx.click();
          GG.Friends.setCompanion(null);
          Book.showGrid();
          GG.UI.toast('Off they go. Tap a friend to ask another along.', 2400);
        });
        row.appendChild(off);
      } else {
        var t2 = GG.el('div', 'grow');
        t2.innerHTML = GG.Save.totalFriends()
          ? 'Nobody is with you today. Open a friend and tap <b>Ask them along</b>.'
          : 'Make a friend out in the garden and they can keep you company.';
        row.appendChild(t2);
      }
      grid.appendChild(row);
    },

    showDetail: function (def) {
      var grid = $('book-grid'), det = $('book-detail');
      /* remember where she was in the list, and start the page at the top */
      var body = document.querySelector('#screen-book .body');
      if (body && grid.style.display !== 'none') this._gridScroll = body.scrollTop;
      grid.style.display = 'none'; det.style.display = 'block';
      if (body) body.scrollTop = 0;
      $('book-back').style.display = 'block';
      $('book-back').textContent = def.isFruit ? 'All the garden'
        : (def.isAnimal ? 'All friends'
          : (def.isFish ? 'All fish' : 'All bugs'));
      $('book-tabs').style.display = 'none';
      $('screen-book').setAttribute('data-book',
        def.isFruit ? 'fruit' : (def.isAnimal ? 'friends' : (def.isFish ? 'fish' : 'bugs')));
      det.innerHTML = '';
      var isFish = !!def.isFish;
      var isAnimal = !!def.isAnimal;
      var isFruit = !!def.isFruit;

      var cv = GG.el('canvas'); cv.id = 'detail-art';
      cv.width = 640; cv.height = 300;
      det.appendChild(cv);

      var h = GG.el('h2', null, def.name);
      h.style.margin = '10px 0 2px'; h.style.fontSize = '21px';
      det.appendChild(h);

      var meta = GG.el('div', 'meta');
      var times = isFruit ? '' : def.times.map(function (x) { return GG.TIME_NAMES[x]; }).join(', ');
      var n = isFruit ? GG.Save.countOfFruit(def.id)
        : (def.lookOnly ? GG.Save.countOfSeen(def.id)
          : (isAnimal ? GG.Save.countOfFriend(def.id)
            : (isFish ? GG.Save.countOfFish(def.id) : GG.Save.countOf(def.id))));
      var rows;
      if (isFruit) {
        var un = GG.DECOR_BY_ID[def.unlock];
        rows = [['Grows in', GG.fruitWhereName ? GG.fruitWhereName(def) : (GG.FRUITS_WHERE[def.where] || def.where)],
          ['On', GG.fruitOnName ? GG.fruitOnName(def) : (def.on === 'tree' ? 'a tree' : 'a bush')],
          [def.kind === 'flower' ? 'In bloom' : 'Ripe in', def.ripens], ['Size', def.measure],
          ['Picked', n + ' time' + (n === 1 ? '' : 's')]];
        if (un) rows.push(['Unlocked', un.name]);
      } else if (isAnimal) {
        rows = [['Found in', GG.animalPlaces(def)], ['Out and about', times],
          ['Size', def.measure], ['Rarity', GG.RARITY_NAMES[def.rarity]],
          [def.lookOnly ? 'Met' : 'Said hello', n + ' time' + (n === 1 ? '' : 's')]];
        if (GG.WINTER && GG.WINTER[def.id]) rows.splice(2, 0, ['In winter', GG.WINTER[def.id]]);   // v1.39
      } else if (isFish) {
        var waters = (def.waters || ['pond']).map(function (w) { return GG.WATER_NAMES[w]; }).join(', ');
        rows = [['Found in', waters], ['Bites', times], ['Size', def.measure],
          ['Shadow', GG.SHADOW_NAMES[def.shadow]], ['Rarity', GG.RARITY_NAMES[def.rarity]],
          ['Caught', n + ' time' + (n === 1 ? '' : 's')]];
      } else {
        var places = def.habitats.map(function (x) { return GG.HABITAT_NAMES[x]; }).join(', ');
        if (GG.Snow && GG.Snow.bookNote(def.id)) places += ', ' + GG.Snow.bookNote(def.id);   // v1.35
        rows = [['Found in', places], ['Comes out', times], ['Size', def.measure],
          ['Rarity', GG.RARITY_NAMES[def.rarity]]];
        if (GG.bugGroupName) rows.splice(1, 0, ['Group', GG.bugGroupName(def)]);   // v1.107
        if (def.season) rows.splice(2, 0, ['Season', def.season]);   // v1.51
        if (def.lookOnly) {
          var seen = GG.Save.countOfSeen(def.id);
          rows.push(['Met', seen + ' time' + (seen === 1 ? '' : 's')]);
        } else {
          rows.push(['Caught', n + ' time' + (n === 1 ? '' : 's')]);
        }
      }
      rows.forEach(function (p) {
        meta.appendChild(GG.el('span', 'tag', p[0] + ': ' + p[1]));
      });
      if (def.sting) {
        var warn = GG.el('span', 'tag sting', 'Can sting if you upset her');
        meta.appendChild(warn);
      }
      if (def.lookOnly) {
        meta.appendChild(GG.el('span', 'tag lookonly', isAnimal
          ? 'A friend you keep away from \u2014 she never comes along, and she is never touched'
          : 'Look, don\u2019t catch \u2014 your net will not take her'));
      }
      if (!isFish && !isAnimal && GG.isAquaticBug(def)) {
        meta.appendChild(GG.el('span', 'tag wet', 'Needs water: keep it in a fish tank or a hybrid tank'));
      }
      if (isAnimal) {
        var way = GG.FRIEND_WAYS[def.way];
        if (way) meta.appendChild(GG.el('span', 'tag way', 'How to say hello: ' + way.blurb));
      }
      det.appendChild(meta);

      if (def.lookOnly && def.danger) {
        var dbox = GG.el('div');
        dbox.id = 'fruit-care';
        dbox.className = 'eat-never';
        dbox.innerHTML = '<b>Keep your hands to yourself</b><span>' + def.danger + '</span>';
        det.appendChild(dbox);
      }

      if (isFruit) {
        var eatInfo = GG.FRUIT_EAT[def.eat] || GG.FRUIT_EAT.careful;
        var box = GG.el('div');
        box.id = 'fruit-care';
        box.className = eatInfo.cls;
        box.innerHTML = '<b>' + eatInfo.label + '</b><span>' + def.care + '</span>';
        det.appendChild(box);
      }

      /* who eats whom */
      var eats = GG.eatsList ? GG.eatsList(def.id) : [];
      var eatenBy = GG.eatenByList ? GG.eatenByList(def.id) : [];
      /* Some friends do not hunt at all, and that is worth a line of its own
         rather than an empty space where the hunting would have been. */
      var forage = (isAnimal && GG.animalForage) ? GG.animalForage(def.id) : null;
      if (eats.length || eatenBy.length || forage) {
        var chain = GG.el('div', 'foodchain');
        chain.appendChild(GG.el('b', null, 'In the wild'));
        if (eats.length) {
          chain.appendChild(GG.el('div', 'fcline',
            '\ud83d\udc1b It hunts: ' + GG.nameList(eats, 6)));
        } else if (forage) {
          chain.appendChild(GG.el('div', 'fcline',
            '\ud83c\udf3e It does not hunt. ' + forage.note));
        }
        if (eatenBy.length) {
          chain.appendChild(GG.el('div', 'fcline',
            '\ud83d\udc40 Watch out for: ' + GG.nameList(eatenBy, 6)));
        }
        chain.appendChild(GG.el('div', 'fcnote',
          (eats.length || eatenBy.length)
            ? 'In your garden everybody always gets away.'
            : 'It forages instead \u2014 watch it work at something with its beak.'));
        det.appendChild(chain);
      }

      def.facts.forEach(function (f) {
        var line = GG.el('div', 'factline');
        line.innerHTML = '<b>&#10022;</b> ' + f;
        det.appendChild(line);
      });

      /* What a fish feels when she steps into the water. It belongs here,
         because this is the page she opens after one has shot away from her. */
      if (isFish) {
        var lat = GG.el('div', 'foodchain');
        lat.appendChild(GG.el('b', null, 'When you step in the water'));
        var l1 = GG.el('div', 'fcline');
        l1.innerHTML = '🌊 A fish has a line of tiny sensors down each side of its body '
          + 'called a <b>lateral line</b>. It works like touching — but at a distance. When '
          + 'you step into the stream the fish <b>feels</b> your leg push the water, long before '
          + 'it ever sees you.';
        lat.appendChild(l1);
        var l2 = GG.el('div', 'fcline');
        l2.innerHTML = '⚡ A frightened fish bends into a <b>C shape</b> and shoots away. It '
          + 'takes about one hundredth of a second — faster than you can blink.';
        lat.appendChild(l2);
        var l3 = GG.el('div', 'fcnote');
        l3.innerHTML = 'Fish in a stream face <b>upstream</b>, into the water coming towards them. '
          + 'So walk <b>up</b> the stream, behind them, and go slowly — the scientists who '
          + 'count fish underwater say that if you move slowly enough you can almost touch one '
          + 'before it notices.';
        lat.appendChild(l3);
        det.appendChild(lat);
      }

      if (isAnimal) {
        var man = GG.el('div');
        man.id = 'friend-manners';
        man.style.margin = '10px 0';
        man.innerHTML = '<b>Good manners</b><span>' + def.manners + '</span>';
        det.appendChild(man);

        /* what two of these do when they meet each other */
        var sig = GG.friendSignalOf ? GG.friendSignalOf(def) : null;
        if (sig) {
          var sbox = GG.el('div', 'foodchain');
          sbox.appendChild(GG.el('b', null, 'When two friends meet: ' + sig.name));
          sbox.appendChild(GG.el('div', 'fcline', '💛 ' + sig.why));
          sbox.appendChild(GG.el('div', 'fcnote', sig.honest));
          det.appendChild(sbox);
        }

        /* and the one friend you can get up on */
        if (def.rideable) {
          var ride = GG.el('div');
          ride.id = 'friend-riding';
          ride.style.margin = '10px 0';
          ride.innerHTML = '<b>Riding her</b><span>Ask the person she belongs to. Come to her '
            + '<b>shoulder</b>, from the side, talking as you go — never straight behind '
            + 'her, where she cannot see you, and never right under her nose, which she cannot '
            + 'see either. Then the <b>helmet</b>: a proper riding one, done up, every single '
            + 'time, even for a little ride. More than half of the people badly hurt around '
            + 'horses are hurt on the head.</span>';
          det.appendChild(ride);
        }

        /* v1.32: its tracks, once she has worked them out in the mud */
        var tbox = GG.Tracks && GG.Tracks.bookBox ? GG.Tracks.bookBox(def) : null;
        if (tbox) det.appendChild(tbox);

        /* silly hats */
        var hh = GG.el('div', 'hat-head', 'Silly hats');
        det.appendChild(hh);
        var hatRow = GG.el('div'); hatRow.id = 'hat-row';
        var picked = GG.Save.hatOf(def.id);

        var none = GG.el('div', 'hatpick' + (picked ? '' : ' on'));
        none.appendChild(GG.el('div', 'hatnone', '\u2014'));
        none.appendChild(GG.el('div', 'nm', 'No hat'));
        none.addEventListener('click', function () {
          GG.Sfx.click(); GG.Save.setHat(def.id, null); Book.showDetail(def);
        });
        hatRow.appendChild(none);

        GG.HATS.forEach(function (hat) {
          var cell = GG.el('div', 'hatpick' + (picked === hat.id ? ' on' : ''));
          var hv = GG.el('canvas'); hv.width = 120; hv.height = 120;
          var hc = hv.getContext('2d'); hc.scale(2, 2);
          GG.drawHatOnly(hc, hat.id, 30, 42, 17, 0.4);
          cell.appendChild(hv);
          cell.appendChild(GG.el('div', 'nm', hat.name));
          cell.addEventListener('click', function () {
            GG.Sfx.place();
            GG.Save.setHat(def.id, hat.id);
            Book.showDetail(def);
          });
          hatRow.appendChild(cell);
        });
        det.appendChild(hatRow);

        if (def.lookOnly) {
          /* She is never asked along, and there is no button that pretends
             otherwise - the same promise the Bug Book makes about the widow. */
          var keep = GG.el('div');
          keep.id = 'friend-riding';
          keep.style.margin = '10px 0';
          keep.innerHTML = '<b>She stays where she is</b><span>This is a friend you say hello '
            + 'to from a long way off. She never comes with you, she never waits at your house, '
            + 'and nobody ever picks her up.</span>';
          det.appendChild(keep);
        } else {
          var along = GG.el('button', 'btn primary');
          along.style.width = '100%';
          var here = GG.Save.data.companion === def.id;
          along.textContent = here ? 'They are already with you' : 'Ask them along';
          along.disabled = here;
          along.addEventListener('click', function () {
            GG.Sfx.click();
            GG.Friends.setCompanion(def.id);
            GG.Sfx.animalCall(def.family, def.id);
            GG.UI.toast(def.name + ' is coming with you!', 2400);
            Book.showDetail(def);
          });
          det.appendChild(along);
          if (GG.animalIsUnique(def)) {
            /* there is only one of her, and the page says where she is */
            var w = GG.Friends.uniqueWhere(def.id), wtxt;
            if (w === 'companion') wtxt = 'She is out walking with you.';
            else if (w === 'home') wtxt = 'She is waiting for you at the cottage.';
            else if (w) wtxt = 'She is visiting ' + (w.name || 'one of your habitats') + '.';
            else wtxt = 'She is out in the garden somewhere.';
            var one = GG.el('div');
            one.id = 'friend-unique';
            one.style.margin = '10px 0';
            one.innerHTML = '<b>There is only one ' + def.name + '</b><span>She is one particular '
              + 'dog, not a kind of dog, so she can only be in one place at a time. ' + wtxt + '</span>';
            det.appendChild(one);
          }
        }
      }

      var c = cv.getContext('2d');
      var start = performance.now();
      cancelAnimationFrame(this._raf);
      var self = this;
      function frame(now) {
        if ($('screen-book').classList.contains('hidden') || det.style.display === 'none') return;
        var t = (now - start) / 1000;
        c.clearRect(0, 0, cv.width, cv.height);
        var g = c.createLinearGradient(0, 0, 0, cv.height);
        if (def.lookOnly) { g.addColorStop(0, '#3a3340'); g.addColorStop(1, '#241f28'); }
        else if (isFruit) { g.addColorStop(0, '#fff3cc'); g.addColorStop(1, '#ffc98a'); }
        else if (isAnimal) { g.addColorStop(0, '#bfeaff'); g.addColorStop(1, '#8fd873'); }
        else if (isFish) { g.addColorStop(0, '#8fe0ff'); g.addColorStop(1, '#2f9fe0'); }
        else { g.addColorStop(0, '#b8ecff'); g.addColorStop(1, '#dff7c8'); }
        c.fillStyle = g; GG.roundRect(c, 0, 0, cv.width, cv.height, 22); c.fill();
        /* soft clouds along the bottom - but the look-only page is a dark
           night scene, so they become faint web strands instead */
        if (def.lookOnly) {
          c.strokeStyle = 'rgba(255,255,255,0.07)'; c.lineWidth = 1;
          for (var w = 0; w < 6; w++) {
            pen(c, 0, w * 52 - 10);
            c.quadraticCurveTo(cv.width / 2, w * 38 + Math.sin(t + w) * 7, cv.width, w * 56);
            c.stroke();
          }
        } else {
          c.fillStyle = 'rgba(255,255,255,0.35)';
          for (var i = 0; i < 5; i++) {
            c.beginPath();
            c.ellipse(80 + i * 130, 250 + Math.sin(t + i) * 6, 60, 16, 0, 0, Math.PI * 2); c.fill();
          }
        }
        GG.drawAny(c, def, cv.width / 2, cv.height / 2 + Math.sin(t * 1.6) * 8, 8.4, -Math.PI / 2, t,
          false, def.isAnimal ? 0.8 : 0);
        self._raf = requestAnimationFrame(frame);
      }
      this._raf = requestAnimationFrame(frame);
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    $('book-back').addEventListener('click', function () {
      GG.Sfx.click(); Book.showGrid();
      var body = document.querySelector('#screen-book .body');
      if (body) body.scrollTop = Book._gridScroll || 0;
    });
    document.querySelectorAll('#book-tabs .tab').forEach(function (el) {
      el.addEventListener('click', function () { GG.Sfx.click(); Book.setTab(el.getAttribute('data-book')); });
    });
  });
})(window.GG = window.GG || {});
