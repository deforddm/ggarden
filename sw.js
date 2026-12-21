/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.155.0';
const ASSETS = [
  /* v1.20: every script the page loads, so the whole game works offline
     from the first visit (the list had not been updated since v1.1) */
  './', './index.html', './manifest.json', './css/style.css', './src/core/util.js',
  './src/core/save.js', './src/core/input.js', './src/core/audio.js', './src/core/music.js',
  './src/core/ambience.js', './src/data/changelog.js', './src/data/bugs.js', './src/data/buggroups.js', './src/data/fish.js',
  './src/data/animals.js', './src/data/foodchain.js', './src/data/fruit.js',
  './src/data/pickables.js', './src/data/beds.js', './src/data/lifecycle.js', './src/data/beehotel.js', './src/data/dipping.js', './src/data/tracks.js', './src/data/rocks.js', './src/data/leaves.js', './src/data/snowflakes.js', './src/data/looks.js', './src/data/homedecor.js', './src/data/stars.js', './src/data/sky.js',
  './src/render/bugart.js', './src/render/pondart.js', './src/render/trackart.js', './src/render/rockart.js', './src/render/leafart.js', './src/render/fishart.js', './src/render/animalart.js',
  './src/render/playerart.js', './src/render/propart.js', './src/render/decorart.js',
  './src/render/homeart.js', './src/render/fruitart.js', './src/render/flowerart.js',
  './src/render/plantart.js', './src/render/pickdecor.js', './src/render/dogparkart.js',
  './src/render/fx.js', './src/render/yardart.js', './src/render/polish.js', './src/game/time.js', './src/game/world.js',
  './src/game/player.js', './src/game/critters.js', './src/game/fishing.js',
  './src/game/friends.js', './src/game/fetch.js', './src/game/orchard.js', './src/game/yard.js',
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"8a40fa9faa4cd5d7","./index.html":"8a40fa9faa4cd5d7","./manifest.json":"0d6ef7d776efb047","./css/style.css":"710cf24384c07343","./src/core/util.js":"60631ae540fa5066","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"866dcade0d6d1fcc","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"167eb2eee1d586b0","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"e64ecd5ca0d9fa36","./src/render/pondart.js":"984e89ec61b26ddc","./src/render/trackart.js":"d8a5aac83bb83b77","./src/render/rockart.js":"e09cec4ecbe860d6","./src/render/leafart.js":"b08e143c2c5f1f25","./src/render/fishart.js":"244a4ec729e2d3af","./src/render/animalart.js":"b8cddf4ae1106e17","./src/render/playerart.js":"232f9af4cc9863aa","./src/render/propart.js":"2f733fd14bd49783","./src/render/decorart.js":"b98372d7ef7a6557","./src/render/homeart.js":"bc6a47c90330e415","./src/render/fruitart.js":"40c131c6883c6b90","./src/render/flowerart.js":"d95c1fb209e24a4b","./src/render/plantart.js":"cef3d7ab3e0a724c","./src/render/pickdecor.js":"37ea74f410470fb2","./src/render/dogparkart.js":"6e83c13a30ac6cd8","./src/render/fx.js":"1c70955fce2f2227","./src/render/yardart.js":"f633beb9be383ff4","./src/render/polish.js":"4507126ece29b3a2","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"116ade97ade89573","./src/game/player.js":"ea636fcc3f5c6953","./src/game/critters.js":"ff5ccf355fa649a8","./src/game/fishing.js":"6696b9385dc8c7ae","./src/game/friends.js":"7ba4c4bc04f1585f","./src/game/fetch.js":"113a724d709e966a","./src/game/orchard.js":"f35f69949a169f21","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"96a9525ec7935f30","./src/game/cave.js":"712e9d570aec4ac4","./src/game/beds.js":"ffd4c683cc1964a2","./src/game/lifecycle.js":"889a8b1b9b4e2811","./src/game/mothsheet.js":"112a92e6fa05bb70","./src/game/underlogs.js":"a366f7c5fc1c8985","./src/game/beehotel.js":"98d67eeb3810f19c","./src/game/dipping.js":"13219bc2a4de74ab","./src/game/tracks.js":"6b1bd789ef181991","./src/game/rocks.js":"e582874fd65c895f","./src/game/leaves.js":"c0d45e7d2cd4a2e5","./src/game/twigs.js":"e647bca3dbaf1377","./src/game/feederwatch.js":"42fb67798e4fef2c","./src/game/icepond.js":"07fb358af038e15d","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"3ba2bf77c4710b94","./src/game/owlprowl.js":"2b88fd847ddad5ab","./src/game/sledge.js":"b78f340462ed5dfb","./src/game/winterbath.js":"71a31f40dcd8f58f","./src/game/snowdepth.js":"c00e43eb99eeaaf1","./src/game/undersnow.js":"f0acf7827602ac90","./src/game/shadowstick.js":"73d57dbc3322e4f9","./src/game/nests.js":"750294993d8f0d8f","./src/game/seedtower.js":"ddb0345f201873c8","./src/game/treerings.js":"0135a4c5adaa6d2b","./src/game/winterplans.js":"29a1082f6dafa0dc","./src/game/trailcam.js":"ae3ba86078961099","./src/game/pellets.js":"8665fa2db7be9769","./src/game/lichens.js":"6aeb414e16994359","./src/game/evergreens.js":"c91bbfa6a69c81f9","./src/game/clouds.js":"237808a3051bf655","./src/game/galls.js":"c708bf0d8d41c5a9","./src/game/feathers.js":"5bc650f0a7132e5d","./src/game/iceart.js":"ddf50512a47d91c3","./src/game/stash.js":"9cd66c78b21df3e9","./src/game/compost.js":"269b59de8e8bc755","./src/game/beaks.js":"0d4d93d13df5746a","./src/game/bark.js":"210e3228eb69d719","./src/game/socks.js":"6a75ca9e9bed0f90","./src/game/wind.js":"57fcd1d256836490","./src/game/moss.js":"cffc901d68d5487a","./src/game/bean.js":"00f0dd54aa15cf69","./src/game/bottle.js":"ed5c7372039f8056","./src/game/prism.js":"8a9fa437bd170134","./src/game/compass.js":"bc84e4b641df6782","./src/game/band.js":"90c412b49b16cbe3","./src/game/choice.js":"4ed17898296dbe6f","./src/game/spores.js":"d4e4b09cecb6efe8","./src/game/soil.js":"d79f938230ea29fd","./src/game/melt.js":"abd00c1cdbf4b4ef","./src/game/blubber.js":"016d7c83257a38e0","./src/game/cabbage.js":"712e61c19d11e401","./src/game/layers.js":"d30c3bd5e72d92b0","./src/game/balloon.js":"0b48b4e98affdc33","./src/game/pendulum.js":"8b78f1937f4c782c","./src/game/heli.js":"257eecc3b007686a","./src/game/tele.js":"fa088e695ddcc252","./src/game/tub.js":"c36e0833e889eee4","./src/game/pepper.js":"31c0c5f721f9467b","./src/game/chroma.js":"5a9de817536c4918","./src/game/ramp.js":"b9abf98fed4f4ddf","./src/game/bulb.js":"6381ff1fc666c7ab","./src/game/dissolve.js":"5801748b814c4c48","./src/game/magnet.js":"584d3be19df9d190","./src/game/soak.js":"18fd92c172a8288b","./src/game/torch.js":"5f29831c1952141e","./src/game/mirror.js":"08860830f8c77ab6","./src/game/parts.js":"0c9c6808b740ef17","./src/game/bugkey.js":"db34eab75b73f709","./src/game/shaperace.js":"f78e801db2d987e4","./src/game/states.js":"90b7330c5ce6fb87","./src/game/circuits.js":"278bbf29ac5f80bc","./src/game/lever.js":"2c971447d7744280","./src/game/gears.js":"ec309f129e0c682c","./src/game/pulley.js":"f9e249c3bff1268c","./src/game/changes.js":"fd634939f1481441","./src/game/animalgroups.js":"b96897fd5c253d53","./src/game/planets.js":"41dc9848beff3429","./src/game/puppet.js":"cc2d40ff1cf17a73","./src/game/washing.js":"1dd4ece2eae2d875","./src/game/symbols.js":"171b9451354fefe4","./src/game/loudness.js":"f6e4f88a14f6afab","./src/game/separate.js":"abb84fd70c9fcc3d","./src/game/watercycle.js":"34a51f1a8ffff4e0","./src/game/skeleton.js":"2f23e2bd55bcdb77","./src/game/fossil.js":"24aa97aa7d679a9b","./src/game/plantneeds.js":"c916123845ea432a","./src/game/wherelive.js":"72a67a8fbefc0a85","./src/game/living.js":"e5a650ccbe7e59d0","./src/game/scales.js":"32be32312eb1a5a9","./src/game/nature.js":"1a33da414377e1b6","./src/game/daynight.js":"a37c5e664e044944","./src/game/materials.js":"3f674de3728e2721","./src/game/brightness.js":"7ea3f6fcdd8414a3","./src/game/heartrate.js":"b1ad904e563da7e4","./src/game/lifewheel.js":"75e5a40dc0b186a3","./src/game/seedtravel.js":"1415089180e07de1","./src/game/pushpull.js":"9c397d0612534ed4","./src/game/inherit.js":"66e057e734313ad2","./src/game/newplants.js":"0886c991417f3297","./src/game/rocktypes.js":"52c0c1de064dbbef","./src/game/bloodtrip.js":"25b36442add7dd80","./src/game/lightsrc.js":"1b486b0551fdc086","./src/game/forcekind.js":"30b03fd079386789","./src/game/flowerdye.js":"170b4b9f059e11bc","./src/game/shapechange.js":"262369e89fc4a7ae","./src/game/cycles.js":"44b3311c165cf386","./src/game/appliances.js":"6520ce8be8c50250","./src/game/seasonsigns.js":"3484b9a0eb045b1e","./src/game/muscles.js":"ace20881a062693d","./src/game/adapt.js":"e3927ade030de020","./src/game/erosion.js":"a8454d644a8de59e","./src/game/gauges.js":"ba42d715d9af673d","./src/game/plantgroups.js":"ee531f2cb9cd5e88","./src/game/volcano.js":"f5d65793c562c832","./src/game/senses.js":"babd0daaa6d044ab","./src/game/snow.js":"55951a1ff0bd0132","./src/render/flakeart.js":"65b9bce3a6da7daf","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"aee4231ac0044139","./src/ui/fx-ui.js":"5f0f2165897d965b","./src/ui/book.js":"b6d3efae0792c355","./src/ui/terrarium.js":"e4641a6405019e31","./src/ui/shop.js":"e35306f082080800","./src/ui/charselect.js":"6bbdb142c337773f","./src/ui/homedecor.js":"08ac50b5951b303f","./src/ui/sky.js":"86504b380349fb36","./src/ui/moondiary.js":"91c2fa5791386119","./src/ui/today.js":"56708832cdc224e7","./src/ui/notebook.js":"580765c26da6a86c","./src/ui/quiz.js":"3e49f19573acf172","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"61190a28726a490c","./src/main.js":"6a9a7eb11594a05f","./fonts/fredoka-latin.woff2":"99d6c78e043710d4","./fonts/nunito-latin.woff2":"ba344451eab25b21","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
/* the note, kept in the cache with the files, of which files were checked
   against HASHES when they were stored */
const MANIFEST = './__hashes.json';

function hashOf(res) {
  return res.clone().arrayBuffer().then(b => crypto.subtle.digest('SHA-256', b)).then(d =>
    Array.from(new Uint8Array(d).slice(0, 8)).map(x => (x < 16 ? '0' : '') + x.toString(16)).join(''));
}
/* The newest older cache that has its note, and the note itself */
function lastChecked() {
  return caches.keys().then(keys => {
    const olds = keys.filter(k => k !== CACHE && k.indexOf('guins-garden-') === 0).reverse();
    const next = i => i >= olds.length ? Promise.resolve({ cache: null, had: {} }) :
      caches.open(olds[i]).then(o => o.match(MANIFEST).then(m => m ? m.json().then(had => ({ cache: o, had: had || {} })) : next(i + 1)))
        .catch(() => next(i + 1));
    return next(0);
  });
}
/* v1.92.1: a file that has not changed since the last version (the same
   hash, and that version checked the file it stored against its hash) is
   copied across from the last version's cache. Every other file is fetched
   from the site and its hash checked: only a file that matches goes in the
   note, so a file that came back different (an old copy from somewhere on
   the way) is stored as before but fetched again next time. If any file
   cannot be fetched at all, the update stops and the game carries on with
   the version it has.
   v1.95.1: the first fetch asks the site whether the browser's own copy is
   still the newest (cache: 'no-cache'), so a file the page has only just
   downloaded (on the very first visit, every one of them) is not downloaded
   a second time; the site still has the last word, so an older copy is
   never kept by mistake. If the file that comes back does not match its
   hash, it is fetched once more with nothing kept along the way (cache:
   'reload', as since v1.36). */
function install() {
  return Promise.all([caches.open(CACHE), lastChecked()]).then(([c, last]) => {
    const sure = {};
    const one = u => {
      const want = HASHES[u];
      const copy = last.cache && want && last.had[u] === want ? last.cache.match(u) : Promise.resolve(null);
      return copy.then(hit => {
        if (hit) return c.put(u, hit).then(() => { sure[u] = want; });
        const can = want && self.crypto && crypto.subtle;
        const get = mode => fetch(new Request(u, { cache: mode })).then(res => {
          if (!res.ok) throw new Error('could not fetch ' + u);
          return (can ? hashOf(res).then(h => h === want, () => false) : Promise.resolve(false)).then(good => ({ res, good }));
        });
        return get('no-cache').then(r => r.good || !can ? r : get('reload')).then(r => {
          if (r.good) sure[u] = want;
          return c.put(u, r.res);
        });
      });
    };
    return Promise.all(ASSETS.map(one)).then(() =>
      c.put(MANIFEST, new Response(JSON.stringify(sure), { headers: { 'Content-Type': 'application/json' } })));
  });
}

self.addEventListener('install', e => {
  /* v1.97.2: a new version no longer takes over by itself the moment it is
     stored. The browser looks for a new version while the page is still
     starting, and since v1.92.1 an update can be stored in under a second:
     taking over then gave the rest of the page's files from the new
     version, after the first ones came from the old one, and the title
     could come up broken. Now it waits until the Update button asks
     (SKIP_WAITING, below) or the game is closed and opened again. The very
     first install has nothing to wait for. */
  e.waitUntil(install());
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  /* v1.25.3: only the page itself falls back to the saved page when there
     is no internet. A script or picture that cannot be fetched now simply
     fails, instead of being handed the page by mistake (which stopped the
     buttons working). Only good answers for plain addresses are kept. */
  const page = e.request.mode === 'navigate';
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && !new URL(e.request.url).search) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() => page ? caches.match('./index.html') : Response.error()))
  );
});

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});
