/* Guin's Garden - the music.

   There is no music file. A little generative music box plays a gentle
   pentatonic tune over soft chords, and the mood follows the time of day:
   bright and skippy in the morning, calm through the afternoon, warm at
   sunset, slow and starry at night. Indoors it goes soft and close.

   Notes are scheduled a second ahead of the clock so nothing stutters when
   the game is busy drawing. */
(function (GG) {
  'use strict';

  /* A four-bar chord loop per mood, as scale degrees of a pentatonic scale.
     keyHz is the root; the pentatonic steps are the safe, always-pretty ones. */
  var PENT = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

  var MOODS = {
    morning: { key: 293.66, bpm: 96, chords: [[0, 4, 7], [5, 9, 12], [7, 11, 14], [5, 9, 12]],
      lead: 0.82, pad: 0.30, bell: 0.30, wave: 'triangle' },
    day: { key: 261.63, bpm: 84, chords: [[0, 4, 7], [-3, 2, 5], [5, 9, 12], [2, 7, 11]],
      lead: 0.70, pad: 0.34, bell: 0.22, wave: 'triangle' },
    evening: { key: 233.08, bpm: 70, chords: [[0, 4, 7], [-2, 3, 7], [-5, 0, 5], [-3, 2, 7]],
      lead: 0.58, pad: 0.42, bell: 0.26, wave: 'sine' },
    night: { key: 196.00, bpm: 58, chords: [[0, 3, 7], [-4, 0, 5], [-2, 3, 7], [-5, 2, 7]],
      lead: 0.44, pad: 0.50, bell: 0.34, wave: 'sine' },
    indoors: { key: 261.63, bpm: 64, chords: [[0, 4, 7], [-3, 0, 5], [2, 5, 9], [-5, 0, 4]],
      lead: 0.50, pad: 0.44, bell: 0.30, wave: 'sine' },
    title: { key: 293.66, bpm: 88, chords: [[0, 4, 7], [5, 9, 12], [2, 7, 11], [-3, 2, 5]],
      lead: 0.78, pad: 0.34, bell: 0.30, wave: 'triangle' }
  };

  function semis(n) { return Math.pow(2, n / 12); }

  var M = GG.Music = {
    playing: false,
    mood: 'title',
    _next: 0,
    _step: 0,
    _timer: null,
    _out: null,

    /* Start (or quietly restart) the music box. */
    start: function () {
      var a = GG.Audio.ctx() || (GG.Audio.bus('music'), GG.Audio.ctx());
      if (!a) return;
      if (this.playing) return;
      this.playing = true;
      this._out = GG.Audio.bus('music');
      this._next = a.currentTime + 0.15;
      this._step = 0;
      var self = this;
      this._timer = setInterval(function () { self._schedule(); }, 120);
      this._schedule();
      if (GG.Audio.sync) GG.Audio.sync();   // v1.89.1: and straight back to sleep if all sound is off
    },

    stop: function () {
      this.playing = false;
      if (this._timer) { clearInterval(this._timer); this._timer = null; }
    },
    /* v1.89.1: while the sound sleeps (all sound off, or the game out of
       sight) the music box's own clock stops too, instead of waking eight
       times a second to find nothing to play; it starts again on waking */
    hold: function (on) {
      if (on) { if (this._timer) { clearInterval(this._timer); this._timer = null; } return; }
      if (!this.playing || this._timer) return;
      var self = this;
      this._next = 0;
      this._timer = setInterval(function () { self._schedule(); }, 120);
    },

    /* Called whenever the place or the hour changes. Takes effect at the
       start of the next bar, so it never cuts a phrase off. */
    setMood: function (m) {
      if (!MOODS[m] || this.mood === m) return;
      this.mood = m;
    },

    moodForNow: function (scene) {
      if (scene === 'title') return 'title';
      if (scene === 'house') return 'indoors';
      return GG.Time.phase();
    },

    _schedule: function () {
      var a = GG.Audio.ctx();
      if (!a || !this.playing) return;
      /* v1.89.1: with the music turned down to nothing, no notes are made at
         all; it picks up again from the start when it is turned back up */
      if (GG.Audio.level && GG.Audio.level('music') <= 0) { this._next = 0; this._step = 0; return; }
      if (!this._next) this._next = a.currentTime + 0.15;
      var mood = MOODS[this.mood] || MOODS.day;
      var spb = 60 / mood.bpm;          // one beat
      var stepLen = spb / 2;            // eighth notes
      /* v1.25: if the phone was busy, or the tab was away, the clock has run
         on past the next note. Playing the missed notes late puts them all
         on top of each other with their fade-ins already over - a burst of
         clicks. Skip them and carry on from just ahead of now. */
      if (this._next < a.currentTime + 0.04) {
        var missed = Math.ceil((a.currentTime + 0.06 - this._next) / stepLen);
        this._next += missed * stepLen;
        this._step += missed;
      }
      while (this._next < a.currentTime + 1.1) {
        this._voice(mood, this._next, this._step);
        this._next += stepLen;
        this._step++;
      }
    },

    _voice: function (mood, t, step) {
      var a = GG.Audio.ctx();
      var inBar = step % 8;
      var bar = Math.floor(step / 8) % 4;
      var phrase = Math.floor(step / 32) % 4;
      var chord = mood.chords[bar];
      var root = mood.key;

      /* the pad: one long soft chord per bar */
      if (inBar === 0) {
        /* v1.34.1: the root stays low and the other two notes of the chord
           go up an octave, where a phone can actually play them */
        for (var i = 0; i < chord.length; i++) {
          this._note(root * semis(chord[i]) * (i === 0 ? 0.5 : 1), t, spbOf(mood) * 4.1,
            'sine', mood.pad * (i === 0 ? 0.42 : 0.24), 0.5);
        }
      }

      /* the bass, on the one and the three. v1.34.1: an octave higher than
         it was (49 Hz at night, lower than a phone can play), and a triangle
         rather than a pure sine, so its overtones carry the note even on a
         small speaker */
      if (inBar === 0 || inBar === 4) {
        this._note(root * semis(chord[0]) * 0.5, t, spbOf(mood) * 1.3,
          'triangle', mood.pad * 0.34, 0.02);
      }

      /* the tune: a little pentatonic walk that changes every phrase */
      var pattern = [
        [0, null, 2, 3, null, 2, 4, null],
        [4, null, 3, null, 2, 1, null, 0],
        [2, 3, null, 4, null, 5, 4, null],
        [3, null, 2, null, 1, null, 0, null]
      ][phrase];
      var deg = pattern[inBar];
      if (deg != null) {
        var lift = (bar === 1 || bar === 3) ? 1 : 0;
        var n = PENT[GG.clamp(deg + lift + 3, 0, PENT.length - 1)];
        this._note(root * semis(n + chord[0]), t, spbOf(mood) * 0.62,
          mood.wave, mood.lead * 0.34, 0.012);
      }

      /* v1.23: a harp underneath, every other phrase - the notes of the
         chord picked out one at a time on the off-beats */
      if ((phrase === 1 || phrase === 3) && (inBar % 2 === 1)) {
        var tone = chord[((inBar - 1) / 2 + bar) % chord.length];
        this._note(root * semis(tone) * 2, t, spbOf(mood) * 0.9, 'triangle', mood.bell * 0.11, 0.008);
      }

      /* a sparkle on the off-beat, once a bar */
      if (inBar === 6 && (bar % 2 === 1)) {
        var hi = PENT[6 + (bar % 3)];
        this._note(root * semis(hi + chord[0]) * 2, t + 0.01, 0.7,
          'triangle', mood.bell * 0.16, 0.005);
      }
      void a;
    },

    _note: function (freq, t, dur, type, gain, attack) {
      var a = GG.Audio.ctx();
      if (!a || !this._out || gain <= 0) return;
      var o = a.createOscillator(), g = a.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, t);
      /* low notes need a slower start, or the first cycle is a thump; and
         every note is taken right down to nothing before it stops */
      var att = Math.max(attack || 0.01, freq < 200 ? 0.03 : 0.012);
      if (dur < att + 0.04) dur = att + 0.04;
      g.gain.value = 0;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(gain, t + att);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain * 0.01), t + dur - 0.015);
      g.gain.linearRampToValueAtTime(0, t + dur);
      o.connect(g); g.connect(this._out);
      o.start(t); o.stop(t + dur + 0.05);
    }
  };

  function spbOf(mood) { return 60 / mood.bpm; }
})(window.GG = window.GG || {});
