/* v1.34.1: the scratchy sound.
   - the deep rumble a phone speaker cannot play (and buzzes on) is filtered
     out before the speaker; a note she can hear goes through untouched
   - the night music no longer lives under 60 Hz
   - standing still, the garden sounds no longer re-set their volume every
     frame (it was seven beds x sixty frames a second)
   - a garden sound that has been silent for a few seconds is switched off,
     and comes back when it is wanted
   - the sound is hushed while the game is out of sight, and wakes again */
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true });
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
  await p.addInitScript(() => {
    /* the garden sounds set their volume with setTargetAtTime; the music
       notes and the bird calls use the other kinds, a handful a second */
    window.__params = 0;
    const f = AudioParam.prototype.setTargetAtTime;
    AudioParam.prototype.setTargetAtTime = function () { window.__params++; return f.apply(this, arguments); };
  });
  await p.goto(process.argv[2] || 'http://localhost:8899/index.html');
  await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  await p.tap('#btn-play'); await require('./charskip')(p); await p.waitForTimeout(1000);
  await p.evaluate(() => { GG.UI.openPanels.slice().forEach(id => GG.UI.close(id)); GG.Critters.spawnNear = () => false; GG.Critters.clear(); });
  const r = []; const ok = (n, v) => r.push((v ? 'PASS ' : 'FAIL ') + n);

  /* ---------- the rumble filter ---------- */
  const filt = await p.evaluate(async () => {
    function sine(f) {
      return GG.Audio._render(function (off) {
        const o = off.createOscillator(), g = off.createGain();
        o.frequency.value = f; g.gain.value = 0.1; o.connect(g); g.connect(GG.Audio.bus('sfx'));
        o.start(0.05); o.stop(1.9);
      }, 2, 44100);
    }
    function rms(x) { let s = 0, n = 0; for (let i = 44100; i < 44100 * 1.8; i++) { s += x[i] * x[i]; n++; } return Math.sqrt(s / n); }
    const lo = rms(await sine(40)), mid = rms(await sine(440));
    return { lo, mid, ratio: lo / mid, hz: GG.Audio._hp ? GG.Audio._hp() : 0 };
  });
  ok('a 40 Hz rumble is cut well down (' + filt.ratio.toFixed(3) + ' of a 440 Hz note, filter at ' + filt.hz + ' Hz)', filt.ratio < 0.25);
  ok('and a note she can hear goes through (' + filt.mid.toFixed(4) + ')', filt.mid > 0.02);

  /* ---------- the night music ---------- */
  const music = await p.evaluate(async () => {
    const MO = { key: 196.00, bpm: 58, chords: [[0, 3, 7], [-4, 0, 5], [-2, 3, 7], [-5, 2, 7]], lead: 0.44, pad: 0.50, bell: 0.34, wave: 'sine' };
    const keep = GG.Music._out;
    const x = await GG.Audio._render(function () {
      GG.Music._out = GG.Audio.bus('music');
      const step = 60 / MO.bpm / 2;
      for (let s = 0, t = 0.1; t < 7.5; s++, t += step) GG.Music._voice(MO, t, s);
    }, 8, 8000);
    GG.Music._out = keep;
    /* how much of the sound is under 60 Hz: compare with a 60 Hz lowpassed copy */
    const y = [0, 0, 0, 0]; let lo = 0, all = 0, peak = 0; const k = 1 - Math.exp(-2 * Math.PI * 60 / 8000);
    for (let i = 0; i < x.length; i++) {
      y[0] += k * (x[i] - y[0]); y[1] += k * (y[0] - y[1]); y[2] += k * (y[1] - y[2]); y[3] += k * (y[2] - y[3]);   // a steep 60 Hz lowpass
      if (i < 8000) continue;
      lo += y[3] * y[3]; all += x[i] * x[i]; peak = Math.max(peak, Math.abs(x[i]));
    }
    return { under60: lo / all, peak };
  });
  ok('the night music has almost nothing under 60 Hz (' + (music.under60 * 100).toFixed(1) + '%)', music.under60 < 0.03);
  ok('and is no louder than before (peak ' + music.peak.toFixed(3) + ')', music.peak < 0.3);

  /* ---------- the garden sounds, standing still ---------- */
  const still = await p.evaluate(async () => {
    const P = GG.Player; GG.Input.clearTarget();
    await new Promise(r => setTimeout(r, 2500));
    window.__params = 0;
    const t0 = performance.now();
    await new Promise(r => setTimeout(r, 3000));
    const secs = (performance.now() - t0) / 1000;
    return { perSec: window.__params / secs, beds: Object.keys(GG.Ambience.beds).filter(k => GG.Ambience.beds[k].nodes).length, x: P.x };
  });
  ok('standing still, the volumes are hardly touched (' + still.perSec.toFixed(1) + ' changes a second, was hundreds)', still.perSec < 15);

  const inside = await p.evaluate(async () => {
    GG.debugSetScene('house');
    await new Promise(r => setTimeout(r, 5500));
    const on = Object.keys(GG.Ambience.beds).filter(k => GG.Ambience.beds[k].nodes);
    GG.debugSetScene('world');
    GG.Player.reset(5900, 3520);   // the beach
    await new Promise(r => setTimeout(r, 2600));
    const surf = GG.Ambience.beds.surf;
    return { on, surfBack: !!surf.nodes, surfGain: surf.nodes ? surf.nodes.gain.gain.value : 0 };
  });
  ok('indoors, the outdoor sounds are switched right off after a few seconds (still on: ' + inside.on.join(',') + ')', inside.on.length <= 2 && inside.on.includes('hearth') && !inside.on.includes('surf'));
  ok('and the sea comes back at the beach (' + inside.surfGain.toFixed(4) + ')', inside.surfBack && inside.surfGain > 0.01);

  /* ---------- out of sight ---------- */
  const away = await p.evaluate(async () => {
    const a = GG.Audio.ctx();
    /* (with the page in view, the next sound would wake it straight away,
       so it is read the moment the hush has taken) */
    if (GG.Audio.pause) await GG.Audio.pause(true);
    const off = a.state;
    if (GG.Audio.pause) await GG.Audio.pause(false);
    return { off, on: a.state };
  });
  ok('out of sight the sound is hushed (' + away.off + '), and wakes again (' + away.on + ')', away.off === 'suspended' && away.on === 'running');

  ok('no page errors ' + JSON.stringify(errs.slice(0, 3)), errs.length === 0);
  r.forEach(l => console.log(l));
  const failed = r.filter(l => l.startsWith('FAIL')).length;
  console.log(failed ? failed + ' FAILED' : 'ALL ' + r.length + ' PASSED');
  await b.close();
  process.exit(failed ? 1 : 0);
})();
