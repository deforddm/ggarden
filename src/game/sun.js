/* Guin's Garden - v1.40: the Sun today.

   Sunrise, sunset and how long the day is, for the real date and the real
   place (GG.SKY_PLACE, eastern Washington), worked out with the same
   astronomy as the night sky (sky.js). The Star Book shows it, and on the
   day of a solstice or an equinox she is told when she arrives.

   Checked against sunrise-sunset.org's table for Pasco, Washington
   (46.24 N, 119.10 W): for 21 December 2026 it gives sunrise 7:36:22 am,
   sunset 4:12:55 pm, 8 h 36 m 33 s of daylight; this works out the same to
   within a minute.

   What is true about the solstices and equinoxes (NASA, "December
   Solstice Brings Winter, Summer Seasons", 2021): the December solstice
   "brings the shortest day and longest night of the year for locations in
   the northern half of the globe", and after it "the days will get longer
   and the nights shorter". The June solstice is the other way round. At
   an equinox day and night are close to the same length everywhere. */
(function (GG) {
  'use strict';
  var D2R = Math.PI / 180, MIN = 60000, STEP = 5 * MIN, RISE = -0.833;
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* the sun's longitude on the ecliptic at each of the four */
  var EVENTS = { 0: 'spring equinox', 90: 'summer solstice', 180: 'autumn equinox', 270: 'winter solstice' };

  function A() { return GG.Sky && GG.Sky._astro; }
  function mod(a, n) { return ((a % n) + n) % n; }
  function ymd(dt) { return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() }; }
  function addDays(D, n) { var t = new Date(Date.UTC(D.y, D.m - 1, D.d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function key(D) { return D.y + '-' + D.m + '-' + D.d; }
  /* midnight on the Pacific clock, in UTC milliseconds */
  function dayStart(D) { return Date.UTC(D.y, D.m - 1, D.d, A().pacificOffset(D.y, D.m, D.d)); }
  function altAt(ms) {
    var a = A(), JD = a.julian(ms), s = a.sunPos(JD), P = GG.SKY_PLACE;
    var H = (a.gmst(JD) + P.lon - s.ra) * D2R, lat = P.lat * D2R, dec = s.dec * D2R;
    return Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H)) / D2R;
  }
  /* sunrise and sunset: the top of the Sun on the horizon, allowing for the
     air bending its light, in five-minute steps and then in between */
  function riseSet(D) {
    var t0 = dayStart(D), prev = altAt(t0), rise = null, set = null;
    for (var t = t0 + STEP; t <= t0 + 1440 * MIN; t += STEP) {
      var al = altAt(t);
      if (rise == null && prev < RISE && al >= RISE) rise = t - STEP + STEP * (RISE - prev) / (al - prev);
      if (set == null && prev >= RISE && al < RISE) set = t - STEP + STEP * (prev - RISE) / (prev - al);
      prev = al;
    }
    return { rise: rise, set: set, len: rise != null && set != null ? set - rise : null, off: A().pacificOffset(D.y, D.m, D.d) };
  }
  /* v1.53: solar noon, when the Sun is highest: in minute steps through
     the middle of the day, then halved down to a second */
  function noonOf(D) {
    var t0 = dayStart(D), best = t0 + 9 * 60 * MIN, ba = -99;
    for (var t = t0 + 9 * 60 * MIN; t <= t0 + 15 * 60 * MIN; t += MIN) {
      var al = altAt(t);
      if (al > ba) { ba = al; best = t; }
    }
    var lo = best - MIN, hi = best + MIN;
    while (hi - lo > 1000) {
      var m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;
      if (altAt(m1) < altAt(m2)) lo = m1; else hi = m2;
    }
    var tn = (lo + hi) / 2;
    return { t: tn, alt: altAt(tn), off: A().pacificOffset(D.y, D.m, D.d) };
  }
  /* which of the four, if any, falls on this day */
  function eventOn(D) {
    var a = A(), t0 = dayStart(D);
    var l0 = a.sunPos(a.julian(t0)).lon, l1 = a.sunPos(a.julian(t0 + 1440 * MIN)).lon;
    for (var k in EVENTS) {
      var d0 = mod(+k - l0 + 180, 360) - 180, d1 = mod(+k - l1 + 180, 360) - 180;
      if (d0 > 0 && d1 <= 0) return { k: +k, name: EVENTS[k] };
    }
    return null;
  }
  function clock(ms, off) {
    var m = Math.round(mod(ms / MIN - off * 60, 1440)), h = Math.floor(m / 60), mm = m % 60;
    return (h % 12 || 12) + ':' + (mm < 10 ? '0' : '') + mm + (h < 12 ? ' am' : ' pm');
  }
  function span(ms) {
    var m = Math.round(ms / MIN), h = Math.floor(m / 60), r = m % 60;
    return h + ' hour' + (h === 1 ? '' : 's') + (r ? ' ' + r + ' minute' + (r === 1 ? '' : 's') : '');
  }
  function when(D) {
    var t = new Date(Date.UTC(D.y, D.m - 1, D.d));
    return DAYS[t.getUTCDay()] + ' ' + D.d + ' ' + MONTHS[D.m - 1];
  }

  var Sun = GG.Sun = {
    _cache: null,
    /* everything about today, worked out once a day */
    today: function (now) {
      if (!A()) return null;
      var D = ymd(now || new Date()), k = key(D);
      if (this._cache && this._cache.key === k) return this._cache;
      var r = riseSet(D), p = riseSet(addDays(D, -1)), ev = eventOn(D), next = null;
      for (var i = 1; i <= 100 && !next; i++) {
        var Dn = addDays(D, i), e = eventOn(Dn);
        if (e) next = { name: e.name, k: e.k, D: Dn, days: i };
      }
      this._cache = { key: k, D: D, rise: r.rise, set: r.set, len: r.len, prev: p.len, off: r.off, event: ev, next: next };
      return this._cache;
    },
    riseSet: function (D) { return riseSet(D); },
    /* v1.53: solar noon today (or on day D): { t, alt, off, D, key } */
    noon: function (D) {
      if (!A()) return null;
      D = D || ymd(new Date());
      var k = key(D);
      if (this._noon && this._noon.key === k) return this._noon;
      var n = noonOf(D);
      n.D = D; n.key = k;
      this._noon = n;
      return n;
    },
    dayKey: function (now) { return key(ymd(now || new Date())); },
    when: when,
    eventOn: function (D) { return eventOn(D); },
    clock: clock,
    /* how today's daylight compares with yesterday's */
    change: function (S) {
      if (S.len == null || S.prev == null) return '';
      var s = Math.round((S.len - S.prev) / 1000), a = Math.abs(s);
      if (a < 60) return a < 2 ? 'the same as yesterday' : 'only ' + a + ' seconds ' + (s < 0 ? 'shorter' : 'longer') + ' than yesterday';
      var m = Math.round(a / 60);
      return m + ' minute' + (m === 1 ? '' : 's') + ' ' + (s < 0 ? 'shorter' : 'longer') + ' than yesterday';
    },
    /* the lines for the Star Book */
    lines: function (now) {
      var S = this.today(now);
      if (!S || S.rise == null || S.set == null) return null;
      var t = (now || new Date()).getTime(), up = t >= S.rise, down = t >= S.set;
      var a = 'Today the Sun ' + (up ? 'came' : 'comes') + ' up at ' + clock(S.rise, S.off) + ' and ' + (down ? 'went' : 'goes') +
        ' down at ' + clock(S.set, S.off) + ', so it ' + (down ? 'was' : 'is') + ' up for ' + span(S.len) + '. That is ' + this.change(S) + '.';
      var b = S.event ? this.eventWords(S) : S.next ? 'The ' + S.next.name + ' is on ' + when(S.next.D) +
        (S.next.days === 1 ? ', tomorrow' : '') + '. ' + this.about(S.next.k) : '';
      return [a, b];
    },
    about: function (k) {
      return k === 270 ? 'It is the shortest day of the year here, and the longest night.'
        : k === 90 ? 'It is the longest day of the year here, and the shortest night.'
          : 'Day and night are close to the same length all over the world.';
    },
    eventWords: function (S) {
      var k = S.event.k;
      return 'Today is the ' + S.event.name + '! ' + this.about(k) +
        (k === 270 ? ' From now on the days get longer and the nights shorter.' : k === 90 ? ' From now on the days get shorter and the nights longer.' : '');
    },
    /* on the day itself, she is told once, when she gets to the garden */
    update: function () {
      var d = GG.Save && GG.Save.data;
      if (!d || this._said) return;
      var S = this.today();
      if (!S) return;
      this._said = true;
      if (!S.event || d.sunSaid === S.key || S.len == null) return;
      if (GG.UI.anyOpen() || (GG.UI.toastBusy && GG.UI.toastBusy())) { this._said = false; return; }
      d.sunSaid = S.key;
      GG.Save.save();
      GG.UI.toast(this.eventWords(S) + '\nThe Sun is up for ' + span(S.len) + ' today.', 8000);
    }
  };
})(window.GG = window.GG || {});
