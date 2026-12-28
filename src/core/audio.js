/* Tiny synthesised sounds - no audio files, so the game stays small and works offline.
   Three buses hang off the master: effects, music and ambience, each with its own
   volume in Settings. Everything below is generated; nothing is downloaded. */
(function (GG) {
  'use strict';
  var ctx = null;
  var master = null, busSfx = null, busMusic = null, busAmb = null;

  function vol(which) {
    var s = (GG.Save && GG.Save.data && GG.Save.data.settings) || {};
    if (GG.Save && GG.Save.data && GG.Save.data.muted) return 0;
    var v = s[which];
    return (v == null ? (which === 'music' ? 0.5 : 0.7) : v);
  }
  /* v1.89.1: with all sound off (or every slider at nothing), and while the
     game is out of sight, the sound is stopped altogether: the phone's sound
     maker is put to sleep instead of working away at sounds turned down to
     nothing. */
  var away = false;
  function silent() { return vol('music') <= 0 && vol('ambience') <= 0 && vol('sfx') <= 0; }
  function sleepWanted() { return away || silent(); }

  /* Everything between a sound and the speaker, built on whichever
     context is given - the real one, or (for the tests) an offline one
     that renders to a buffer so the result can be measured. */
  var LIM_TRIM = 0.634;   // measured: this limiter lifts quiet sound by 1.577
  var HP_HZ = 90;         // v1.34.1: the rumble filter (see wire)
  function wire(c) {
    master = c.createGain(); master.gain.value = 1;
    /* v1.25: a gentle limiter last of all. A catch jingle on top of the
       music and the surf could add up past full scale, and a clipped peak
       is heard as a crackle. */
    /* v1.34.1: before the limiter, the deep rumble goes. A phone's little
       speaker cannot play anything much under 100 Hz, and most of the night
       music and the wind, surf and hearth noise used to live down there: the
       speaker strains at what it cannot play and buzzes, which is heard as a
       scratchy sound. Nothing she could actually hear is taken away. */
    var into = c.destination;
    try {
      var lim = c.createDynamicsCompressor();
      /* the attack is slower than it was (4 ms): fast enough to catch a
         peak, but no longer quick enough to follow the shape of a low note
         and bend it, which is a buzz of its own */
      lim.threshold.value = -9; lim.knee.value = 10; lim.ratio.value = 8; lim.attack.value = 0.012; lim.release.value = 0.25;
      var trim = c.createGain(); trim.gain.value = LIM_TRIM;   // a compressor adds make-up gain of its own; take it back off
      lim.connect(trim); trim.connect(c.destination);
      into = lim;
    } catch (e) { into = c.destination; }
    try {
      var hp = c.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = HP_HZ; hp.Q.value = 0.707;
      master.connect(hp); hp.connect(into);
    } catch (e2) { master.connect(into); }
    busSfx = c.createGain(); busSfx.connect(master);
    busMusic = c.createGain(); busMusic.connect(master);
    busAmb = c.createGain(); busAmb.connect(master);
    /* set straight to their levels: easing up from full volume at the very
       start made the first second too loud */
    busSfx.gain.value = vol('sfx'); busMusic.gain.value = vol('music') * 0.8; busAmb.gain.value = vol('ambience') * 0.75;
    /* v1.23: a little room. The music, and only a breath of the effects,
       also go through one soft echo, so the notes ring on instead of
       stopping dead. Its own gains only - nothing here is a volume control.
       (v1.25: the effects' share cut from 0.4 to 0.12 - a footstep that
       echoes is a tick that repeats.) */
    try {
      var echoIn = c.createGain(), dl = c.createDelay(1), fb = c.createGain(), lp = c.createBiquadFilter(), wet = c.createGain(), sfxSend = c.createGain();
      dl.delayTime.value = 0.27; fb.gain.value = 0.3; lp.type = 'lowpass'; lp.frequency.value = 2300; wet.gain.value = 0.26; sfxSend.gain.value = 0.12;
      busMusic.connect(echoIn); busSfx.connect(sfxSend); sfxSend.connect(echoIn);
      echoIn.connect(dl); dl.connect(lp); lp.connect(wet); wet.connect(master); lp.connect(fb); fb.connect(dl);
    } catch (e) {}
  }

  function ac() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      /* v1.34.1: ask for the steady kind of sound, not the quickest. On a
         phone the quickest means a tiny buffer, and when the game is busy
         drawing the sound runs dry for a moment: a crackle. A few
         hundredths of a second later is not something she will notice. */
      try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { ctx = new AC(); }
      wire(ctx);
    }
    if (ctx.state === 'suspended' && ctx.resume && !ctx.startRendering && !sleepWanted()) ctx.resume();   // not an offline one
    return ctx;
  }

  /* A shared strip of noise, so we are not allocating buffers all day. */
  var noiseBuf = null;
  function noiseBuffer(a) {
    if (!noiseBuf) {
      /* v1.25: the strip is played round and round by every ambience bed,
         and its last sample used to have nothing to do with its first - a
         small step in the sound once every three seconds, heard as a soft
         tick under the wind and the water. Now the tail is cross-faded into
         the head, so the join cannot be found. */
      var n = a.sampleRate * 3, fade = Math.floor(a.sampleRate * 0.3), raw = new Float32Array(n + fade);
      var last = 0, i;
      for (i = 0; i < n + fade; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;   // brown-ish, easier on the ears
        raw[i] = last * 3.2;
      }
      noiseBuf = a.createBuffer(1, n, a.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (i = 0; i < n; i++) d[i] = raw[i];
      for (i = 0; i < fade; i++) {
        var k = i / fade, up = Math.sin(k * Math.PI / 2), down = Math.cos(k * Math.PI / 2);
        d[i] = raw[i] * up + raw[n + i] * down;   // what came after the end, fading out under the start
      }
    }
    return noiseBuf;
  }

  GG.Audio = {
    ctx: function () { return ctx; },
    /* For the tests: play whatever fn plays into an offline context and
       hand back the rendered samples, so clicks can be measured instead of
       listened for. The real context and buses are put back afterwards. */
    _lead: function () { return LEAD; },
    _render: function (fn, seconds, rate) {
      var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OC) return Promise.resolve(null);
      var keep = [ctx, master, busSfx, busMusic, busAmb, noiseBuf];
      var off = new OC(1, Math.ceil((seconds || 1) * (rate || 44100)), rate || 44100);
      ctx = off; noiseBuf = null; wire(off);
      try { fn(off); } finally {
        ctx = keep[0]; master = keep[1]; busSfx = keep[2]; busMusic = keep[3]; busAmb = keep[4]; noiseBuf = keep[5];
      }
      return off.startRendering().then(function (buf) { return buf.getChannelData(0); });
    },
    ready: function () { return !!ctx; },
    bus: function (which) {
      ac();
      return which === 'music' ? busMusic : (which === 'ambience' ? busAmb : busSfx);
    },
    noiseBuffer: function () { var a = ac(); return a ? noiseBuffer(a) : null; },
    applyVolumes: function () {
      if (!ctx) return;
      var t = ctx.currentTime;
      busSfx.gain.setTargetAtTime(vol('sfx'), t, 0.05);
      busMusic.gain.setTargetAtTime(vol('music') * 0.8, t, 0.3);
      busAmb.gain.setTargetAtTime(vol('ambience') * 0.75, t, 0.3);
      this.sync();
    },
    /* v1.89.1: how loud each part is set to (0 when all sound is off) */
    level: function (which) { return vol(which); },
    /* v1.89.1: asleep when nothing could be heard, awake otherwise */
    sync: function () {
      if (!ctx || ctx.startRendering) return null;
      if (GG.Music && GG.Music.hold) GG.Music.hold(sleepWanted());
      try {
        if (sleepWanted()) { if (ctx.state === 'running' && ctx.suspend) return ctx.suspend(); }
        else if (ctx.state !== 'running' && ctx.resume) return ctx.resume();
      } catch (e) { /* not allowed yet */ }
      return null;
    },
    /* v1.34.1: hush everything while the game is out of sight, and wake it
       when she comes back (a tap wakes it too, if the phone says no) */
    pause: function (on) {
      away = !!on;
      return this.sync();
    },
    _hp: function () { return HP_HZ; },
    /* Ducked while a panel is open, so menus are quiet. */
    duck: function (on) {
      if (!ctx) return;
      master.gain.setTargetAtTime(on ? 0.45 : 1, ctx.currentTime, 0.12);
    }
  };

  /* v1.25: WHY THE SOUNDS CLICKED.
     Every one-shot used to be scheduled at exactly "now" with a 12 ms
     fade-in. By the time the audio thread picks it up, "now" is already in
     the past - on a phone by more than those 12 ms - so the fade-in was
     skipped and the note began at full volume: a click on the front of
     every sound. The noise bursts (footsteps, the net, splashes) had no
     fade-in at all. Now everything is scheduled a moment ahead (LEAD), fades
     in on a straight line, and is brought all the way down to nothing
     before it stops. */
  var LEAD = 0.03;
  function tone(freq, dur, type, vol, slideTo, delay, wobble) {
    if (sfxOff()) return;
    var a = ac(); if (!a) return;
    var t0 = a.currentTime + LEAD + (delay || 0);
    var peak = vol == null ? 0.12 : vol;
    var att = Math.min(0.02, Math.max(freq < 260 ? 0.012 : 0.006, dur * 0.2));
    if (dur < att + 0.03) dur = att + 0.03;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.value = 0;
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + att);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * 0.01), t0 + dur - 0.012);
    g.gain.linearRampToValueAtTime(0, t0 + dur);
    if (wobble) {
      var lfo = a.createOscillator(), dep = a.createGain();
      lfo.frequency.value = wobble; dep.gain.value = freq * 0.06;
      lfo.connect(dep); dep.connect(o.frequency);
      lfo.start(t0); lfo.stop(t0 + dur + 0.03);
    }
    o.connect(g); g.connect(busSfx);
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
  /* v1.89.1: no sound effects are made at all while they are turned down to nothing */
  function sfxOff() { return vol('sfx') <= 0; }
  /* v1.89.1: a short burst of noise is made once and kept (three of each
     length, picked at random, so footsteps do not all sound the same),
     instead of a new one being worked out sample by sample for every single
     footstep, swish and splash */
  var bursts = {}, burstsOf = null;
  function burst(a, dur) {
    if (dur > 0.25) return makeBurst(a, dur);   // the long ones are rare: made each time, not kept
    if (burstsOf !== a) { bursts = {}; burstsOf = a; }
    var key = Math.round(dur * 1000), L = bursts[key] || (bursts[key] = []), k = Math.floor(Math.random() * 3);
    return L[k] || (L[k] = makeBurst(a, dur));
  }
  function makeBurst(a, dur) {
    var n = Math.floor(a.sampleRate * dur), up = Math.max(8, Math.floor(a.sampleRate * Math.min(0.006, dur * 0.2)));
    var buf = a.createBuffer(1, n, a.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < n; i++) {
      /* in over a few milliseconds, then away to exactly nothing */
      var env = (i < up ? 0.5 - 0.5 * Math.cos(Math.PI * i / up) : 1) * Math.pow(1 - i / n, 1.4);
      d[i] = (Math.random() * 2 - 1) * env;
    }
    return buf;
  }
  function noise(dur, vol, freq, delay) {
    if (sfxOff()) return;
    var a = ac(); if (!a) return;
    if (dur < 0.03) dur = 0.03;
    var s = a.createBufferSource(); s.buffer = burst(a, dur);
    var f = a.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq || 1400;
    /* A plain gain, with nothing else connected to it - an AudioParam adds up
       everything wired into it, so a volume control must never have a
       modulator on the end of it. */
    var g = a.createGain(); g.gain.value = vol == null ? 0.12 : vol;
    s.connect(f); f.connect(g); g.connect(busSfx);
    s.start(a.currentTime + LEAD + (delay || 0));
  }

  GG.Sfx = {
    unlock: function () { ac(); GG.Audio.applyVolumes(); },
    swing: function () { noise(0.14, 0.06, 2200); tone(980, 0.13, 'sine', 0.022, 320); },
    /* v1.23: a footstep sounds like what she is walking on, and the left
       foot is not quite the same as the right */
    step: function (surface) {
      var f = (this._foot = !this._foot) ? 1 : 0.86, j = 0.92 + Math.random() * 0.16;
      if (surface === 'wood') { tone(150 * f * j, 0.07, 'triangle', 0.06, 96); noise(0.03, 0.012, 1000); }
      else if (surface === 'stone') { noise(0.05, 0.026, 1500 * f * j); noise(0.03, 0.008, 3000, 0.012); }   // a scuff, not a tick
      else if (surface === 'sand') { noise(0.1, 0.022, 1500 * f * j); }
      else if (surface === 'snow') { noise(0.11, 0.034, 380 * f * j); noise(0.05, 0.012, 2600, 0.03); }
      else if (surface === 'water') { noise(0.15, 0.036, 820 * f * j); tone(360 * f, 0.1, 'sine', 0.03, 640); }
      else noise(0.06, 0.022, 600 * f * j);
    },
    catchSmall: function () { tone(660, 0.10, 'triangle', 0.13); tone(880, 0.14, 'triangle', 0.11, null, 0.08); },
    catchNew: function () {
      [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.20, 'triangle', 0.12, null, i * 0.075); });
    },
    escape: function () { tone(520, 0.18, 'sine', 0.08, 260); },
    click: function () { tone(880, 0.05, 'triangle', 0.06); tone(1320, 0.06, 'sine', 0.028, null, 0.022); },
    door: function () { tone(300, 0.16, 'sine', 0.08, 200); },
    place: function () { tone(880, 0.07, 'triangle', 0.08); },
    warn: function () {
      /* two low, careful notes - a "mind yourself", not an alarm */
      tone(392, 0.20, 'sine', 0.08, 330);
      tone(294, 0.30, 'sine', 0.07, 247, 0.16);
    },
    pick: function () {
      /* a little woody snap, then the fruit dropping into her hand */
      noise(0.06, 0.05, 1800);
      tone(660, 0.07, 'triangle', 0.07);
      tone(990, 0.11, 'triangle', 0.06, null, 0.06);
    },
    unlocked: function () {
      [659, 880, 1047, 1319].forEach(function (f, i) {
        tone(f, 0.22, 'triangle', 0.09, null, i * 0.08);
      });
    },
    coin: function () { tone(1046, 0.06, 'square', 0.05); tone(1318, 0.09, 'square', 0.05, null, 0.05); },
    night: function () { tone(392, 0.6, 'sine', 0.05, 330); },
    angryBuzz: function () {
      tone(180, 0.55, 'sawtooth', 0.055, 128);
      tone(252, 0.5, 'square', 0.03, 166, 0.05);
      tone(196, 0.45, 'sawtooth', 0.04, 140, 0.14);
    },
    cast: function () { noise(0.22, 0.05, 2600); tone(700, 0.12, 'sine', 0.04, 1200); },
    plop: function () { tone(420, 0.1, 'sine', 0.09, 180); noise(0.09, 0.04, 600); },
    /* v1.25: the watering can - a soft shower, then a few drips */
    water: function () {
      noise(0.5, 0.045, 3400);
      [0.18, 0.31, 0.47].forEach(function (d, i) { tone(780 - i * 90, 0.06, 'sine', 0.035, 520, d); });
    },
    /* v1.25: something in her garden beds has come up or opened */
    sprout: function () {
      [523, 659, 784].forEach(function (f, i) { tone(f, 0.16, 'sine', 0.06, null, i * 0.07); });
    },
    nibble: function () { tone(880, 0.05, 'sine', 0.05); },
    bite: function () { tone(300, 0.16, 'sine', 0.12, 640); noise(0.2, 0.08, 500); },
    reel: function () { for (var i = 0; i < 5; i++) tone(520 + i * 40, 0.04, 'square', 0.035, null, i * 0.045); },
    befriendStart: function () { tone(520, 0.10, 'sine', 0.05, 700); },
    befriended: function () {
      [523, 659, 784, 1047, 1319].forEach(function (f, i) {
        tone(f, 0.24, 'sine', 0.10, null, i * 0.07);
      });
    },
    /* A squirrel telling a dog off: fast, dry, repeated "kuks", and it goes
       on for as long as the squirrel thinks it needs to. */
    squirrelScold: function () {
      for (var i = 0; i < 7; i++) {
        tone(1500 + (i % 2) * 260, 0.035, 'square', 0.035, 1180, i * 0.075);
        noise(0.03, 0.02, 2600, i * 0.075);
      }
    },

    /* The dog play pant: a soft breathy huh-huh-huh. It is not a laugh and
       the game does not call it one - but dogs really do make it, and only
       while they are playing. */
    playPant: function () {
      for (var i = 0; i < 4; i++) noise(0.08, 0.030, 900 + i * 60, i * 0.11);
    },

    /* v1.46: a great horned owl's deep hoo-h'HOO-hoo-hoo. The female of a
       pair hoots first and higher; the smaller male answers lower (he has
       the bigger voice box). */
    hoot: function (high, delay, vol) {
      var f = high ? 300 : 236, d = delay || 0, v = vol == null ? 1 : vol;
      tone(f, 0.26, 'sine', 0.07 * v, f * 0.94, d);
      tone(f * 1.04, 0.16, 'sine', 0.06 * v, f, d + 0.42);
      tone(f * 1.08, 0.38, 'sine', 0.075 * v, f * 1.02, d + 0.62);
      tone(f * 0.98, 0.3, 'sine', 0.06 * v, f * 0.92, d + 1.12);
      tone(f * 0.96, 0.32, 'sine', 0.055 * v, f * 0.9, d + 1.56);
    },

    /* A fish going. One flick and it is gone. */
    fishDart: function () { noise(0.07, 0.045, 380); tone(220, 0.07, 'sine', 0.04, 150); },

    /* each family says hello in its own voice. Two of them say nothing at
       all, on purpose: a turtle and an axolotl have no voice to say it with. */
    animalCall: function (family, id) {
      var i;
      if (id === 'giant_panda') {
        /* a panda does not roar. It bleats, like a goat. */
        tone(430, 0.34, 'sawtooth', 0.05, 380, 0, 13);
        tone(410, 0.22, 'sawtooth', 0.035, 360, 0.3, 15);
        return;
      }
      if (family === 'hummingbird') { noise(0.5, 0.03, 2600); tone(240, 0.5, 'sawtooth', 0.03, 260); }
      else if (family === 'frog') { tone(180, 0.24, 'sawtooth', 0.09, 150); tone(165, 0.2, 'sawtooth', 0.06, 140, 0.26); }
      else if (family === 'bat') { tone(5200, 0.05, 'sine', 0.03, 3800); tone(5000, 0.04, 'sine', 0.025, 3600, 0.09); }
      else if (family === 'dog') { tone(340, 0.11, 'sawtooth', 0.10, 210); tone(300, 0.13, 'sawtooth', 0.08, 190, 0.16); }
      else if (family === 'cat') { tone(700, 0.30, 'sine', 0.08, 460, 0, 6); }
      else if (family === 'parrot') { tone(900, 0.14, 'square', 0.06, 1400); tone(1200, 0.12, 'square', 0.05, 800, 0.15); }

      /* --- a dry rattle and a hiss. A rattlesnake's rattle is not a musical
         note at all: it is dry keratin knocking together very fast, so it is
         made here out of noise, not out of a tone. --- */
      else if (family === 'snake') {
        for (i = 0; i < 9; i++) noise(0.035, 0.028, 3400 + (i % 3) * 400, i * 0.042);
        noise(0.34, 0.022, 5200, 0.38);
      }

      /* --- two bright notes, the second one lower: the shape of half the
         songbirds in the garden --- */
      else if (family === 'songbird') {
        tone(3300, 0.13, 'sine', 0.045, 3500);
        tone(2650, 0.17, 'sine', 0.042, 2500, 0.15);
      }

      /* --- the rest of the new families --- */
      else if (family === 'squirrel') { this.squirrelScold(); }
      else if (family === 'horse') {
        /* a whinny: it starts high and comes down, shaking all the way */
        tone(760, 0.46, 'sawtooth', 0.05, 300, 0, 24);
        tone(240, 0.30, 'sawtooth', 0.035, 200, 0.4, 9);
      }
      else if (family === 'cow') { tone(196, 0.78, 'sawtooth', 0.055, 162, 0, 5); }
      else if (family === 'sheep') { tone(440, 0.42, 'sawtooth', 0.05, 392, 0, 16); }
      else if (family === 'chicken') {
        tone(620, 0.06, 'square', 0.05, 520);
        tone(660, 0.06, 'square', 0.045, 540, 0.11);
        tone(900, 0.18, 'sawtooth', 0.05, 640, 0.22);
      }
      else if (family === 'duck') {
        tone(760, 0.11, 'sawtooth', 0.06, 430);
        tone(720, 0.11, 'sawtooth', 0.05, 410, 0.17);
      }
      else if (family === 'owl') {
        /* a burrowing owl's two-note coo-coooo */
        tone(490, 0.17, 'sine', 0.055, 470);
        tone(400, 0.32, 'sine', 0.05, 386, 0.2);
      }
      else if (family === 'fox') { tone(920, 0.20, 'sawtooth', 0.055, 610); tone(840, 0.14, 'sawtooth', 0.04, 560, 0.26); }
      else if (family === 'bear') { noise(0.2, 0.05, 240); noise(0.16, 0.038, 300, 0.26); }
      else if (family === 'deer') { tone(150, 0.30, 'sawtooth', 0.055, 118); noise(0.12, 0.03, 420, 0.04); }
      /* a rabbit has almost no voice. What it has is a thump. */
      else if (family === 'rabbit') { noise(0.10, 0.07, 120); noise(0.08, 0.05, 110, 0.22); }
      else if (family === 'raccoon') {
        for (i = 0; i < 5; i++) tone(680 + (i % 2) * 120, 0.07, 'triangle', 0.035, 560, i * 0.09, 18);
      }
      else if (family === 'otter') { tone(1750, 0.09, 'sine', 0.045, 2150); tone(1850, 0.08, 'sine', 0.04, 2250, 0.13); }
      /* a koala sounds far bigger than it is - a low grinding bellow */
      else if (family === 'koala') { tone(92, 0.60, 'sawtooth', 0.06, 74, 0, 7); noise(0.5, 0.025, 180, 0.05); }
      else if (family === 'redpanda') { tone(520, 0.08, 'square', 0.035, 470); tone(500, 0.08, 'square', 0.03, 450, 0.12); }
      /* turtle and salamander: nothing. They have no voice, and pretending
         otherwise would be the only untrue sound in the game. */
    },
    /* v1.20: a tiny bright "ding" for each step of the sparkle count - it
       climbs as the number climbs. k runs 0..1. */
    ding: function (k) {
      var f = 1320 + (k || 0) * 660;
      tone(f, 0.07, 'triangle', 0.035);
      tone(f * 1.5, 0.05, 'sine', 0.018, null, 0.015);
    },
    /* v1.20: a soft party-popper puff under the NEW! confetti */
    popper: function () {
      noise(0.09, 0.05, 2400);
      tone(1568, 0.12, 'triangle', 0.035, null, 0.06);
      tone(2093, 0.14, 'triangle', 0.03, null, 0.12);
    },
    /* v1.21, the night sky: every star she joins up rings one note higher
       up a pentatonic scale, so any order makes a tune */
    starNote: function (i) {
      var scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760];
      var f = scale[(i || 0) % scale.length] * ((i || 0) >= scale.length ? 2 : 1);
      tone(f, 0.55, 'sine', 0.07);
      tone(f * 2, 0.3, 'triangle', 0.018, null, 0.01);
    },
    starFound: function () {
      [523.25, 659.25, 783.99, 1046.5, 1318.5, 1568].forEach(function (f, k) {
        tone(f, 0.7, 'sine', 0.06, null, k * 0.11);
        tone(f * 2, 0.4, 'triangle', 0.015, null, k * 0.11);
      });
    },
    /* v1.78, the bottle band: a tapped glass bottle rings and dies away; a
       bottle blown across hums, with the breath in it */
    bottleTap: function (f, delay) {
      tone(f, 0.9, 'sine', 0.08, null, delay);
      tone(f * 2.7, 0.22, 'sine', 0.016, null, delay);
      noise(0.04, 0.03, 3200, delay);
    },
    bottleBlow: function (f, delay) {
      tone(f, 0.8, 'sine', 0.075, null, delay);
      tone(f * 2, 0.6, 'sine', 0.012, null, delay);
      noise(0.7, 0.02, f * 3, delay);
    },
    /* v1.341.1: a roll of thunder: low brown noise, swelling and dying
       away over a few seconds; near: louder, with a crack at the front */
    thunder: function (near) {
      if (sfxOff()) return;
      var a = ac(); if (!a) return;
      var t0 = a.currentTime + LEAD, dur = near ? 2.8 : 3.6, peak = near ? 0.34 : 0.2;
      var s = a.createBufferSource(); s.buffer = noiseBuffer(a);
      var f = a.createBiquadFilter(); f.type = 'lowpass';
      f.frequency.setValueAtTime(near ? 420 : 240, t0); f.frequency.exponentialRampToValueAtTime(110, t0 + dur);
      var g = a.createGain(); g.gain.value = 0;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(peak, t0 + 0.14);
      g.gain.exponentialRampToValueAtTime(peak * 0.4, t0 + 0.9);
      g.gain.exponentialRampToValueAtTime(0.0003, t0 + dur - 0.02); g.gain.linearRampToValueAtTime(0, t0 + dur);
      s.connect(f); f.connect(g); g.connect(busSfx);
      s.start(t0, Math.random() * 1.5); s.stop(t0 + dur + 0.05);
      if (near) noise(0.22, 0.09, 700);
    },
    shootingStar: function () { tone(2400, 0.5, 'sine', 0.03, 700); noise(0.35, 0.012, 5200); },
    ouch: function () {
      tone(560, 0.13, 'square', 0.11, 170);
      noise(0.16, 0.07, 900);
      tone(300, 0.28, 'sine', 0.06, 190, 0.1);
    }
  };
})(window.GG = window.GG || {});
