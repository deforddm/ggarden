/* Guin's Garden - v1.341.1: thunder and lightning.

   After the lightning board: some showers are thunderstorms. While one is
   on and she is out in the garden, now and then the sky flashes (a single
   soft flash, never a flicker; none at all for less motion), and the
   thunder follows a few seconds later, quieter the further away the
   storm. The first time, a note says how many seconds the thunder took,
   and that every 5 seconds is about a mile, so how far away the storm is,
   and ends with the weather service's own saying, When thunder roars, go
   indoors. Thunder already on its way is still heard from indoors.
   National Weather Service (Flagstaff, "Lightning"): count the seconds
   from the flash to the thunder and divide by 5 to get the distance in
   miles; light travels faster than sound, so the thunder comes after;
   "When Thunder Roars, Go Indoors". The first shower after this version
   is a thunderstorm; after that, about two in five are.
   v1.343.1: in the cottage the storm goes on: the flashes light up its
   window (and only the window), and the thunder follows as outdoors. In
   the cave, nothing flashes.
   Saved: Save.data.seenThunder. */
(function (GG) {
  'use strict';
  var FIRST = [6, 12], EVERY = [16, 34], FADE = 0.45, CHANCE = 0.4, SECS = [3, 15];
  var Th = GG.Thunder = {
    storm: false,      // is this shower a thunderstorm?
    wasRain: false,
    t: 0,              // seconds to the next flash
    flash: 0,          // 1 at the flash, fading to 0
    pending: null,     // the thunder on its way: { t, secs }
    flashes: 0, heard: 0,
    FADE: FADE,
    reduced: function () {
      try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
    },
    /* how far, for so many seconds, to the nearest half mile */
    miles: function (secs) {
      var h = Math.max(1, Math.round(secs / 5 * 2)), m = Math.floor(h / 2), half = h % 2;
      if (!m) return 'half a mile';
      if (m === 1) return half ? 'a mile and a half' : 'a mile';
      return m + (half ? ' and a half' : '') + ' miles';
    },
    update: function (dt, outdoors, windowed) {
      var T = GG.Time, raining = !!(T && T.rain), S = GG.Save && GG.Save.data;
      if (raining && !this.wasRain) {
        this.storm = !(S && S.seenThunder) || Math.random() < CHANCE;
        this.t = GG.rand(FIRST[0], FIRST[1]);
      }
      if (!raining) this.storm = false;
      this.wasRain = raining;
      if (this.flash > 0) this.flash = Math.max(0, this.flash - dt / FADE);
      if (this.pending) {
        this.pending.t -= dt;
        if (this.pending.t <= 0) { var p = this.pending; this.pending = null; this.rumble(p); }
      }
      if (!this.storm || !(outdoors || windowed) || this.pending) return;
      this.t -= dt;
      if (this.t > 0) return;
      this.strike();
      this.t = GG.rand(EVERY[0], EVERY[1]);
    },
    strike: function () {
      var secs = SECS[0] + Math.floor(Math.random() * (SECS[1] - SECS[0] + 1));
      this.flash = 1; this.flashes++;
      this.pending = { t: secs, secs: secs };
    },
    rumble: function (p) {
      this.heard++;
      if (GG.Sfx && GG.Sfx.thunder) GG.Sfx.thunder(p.secs <= 5);
      var S = GG.Save;
      if (S && S.data && !S.data.seenThunder && GG.UI && GG.UI.toast) {
        S.data.seenThunder = true; S.save();
        GG.UI.toast('Flash! And the thunder ' + p.secs + ' seconds later. Every 5 seconds is about a mile, so that storm is about ' + this.miles(p.secs) + ' away. When thunder roars, go indoors!', 7400);
      }
    },
    /* the flash, over the whole view: brighter at night */
    draw: function (c, w, h) {
      if (this.flash <= 0 || this.reduced()) return;
      var night = GG.Time && GG.Time.isDark && GG.Time.isDark();
      c.fillStyle = 'rgba(236,240,255,' + ((night ? 0.42 : 0.26) * this.flash).toFixed(3) + ')';
      c.fillRect(0, 0, w, h);
    },
    clear: function () { this.storm = false; this.wasRain = false; this.flash = 0; this.pending = null; this.t = 0; }
  };
})(window.GG = window.GG || {});
