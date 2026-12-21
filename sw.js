/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.153.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"ec1f99444e9a2e4d","./index.html":"ec1f99444e9a2e4d","./manifest.json":"0d6ef7d776efb047","./css/style.css":"46d9d722f6250de7","./src/core/util.js":"31cc478e9ebef049","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"8eba1e8d33f8ddd9","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"167eb2eee1d586b0","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"e64ecd5ca0d9fa36","./src/render/pondart.js":"984e89ec61b26ddc","./src/render/trackart.js":"d8a5aac83bb83b77","./src/render/rockart.js":"e09cec4ecbe860d6","./src/render/leafart.js":"b08e143c2c5f1f25","./src/render/fishart.js":"244a4ec729e2d3af","./src/render/animalart.js":"b8cddf4ae1106e17","./src/render/playerart.js":"232f9af4cc9863aa","./src/render/propart.js":"2f733fd14bd49783","./src/render/decorart.js":"b98372d7ef7a6557","./src/render/homeart.js":"bc6a47c90330e415","./src/render/fruitart.js":"40c131c6883c6b90","./src/render/flowerart.js":"d95c1fb209e24a4b","./src/render/plantart.js":"cef3d7ab3e0a724c","./src/render/pickdecor.js":"37ea74f410470fb2","./src/render/dogparkart.js":"6e83c13a30ac6cd8","./src/render/fx.js":"1c70955fce2f2227","./src/render/yardart.js":"f633beb9be383ff4","./src/render/polish.js":"4507126ece29b3a2","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"116ade97ade89573","./src/game/player.js":"ea636fcc3f5c6953","./src/game/critters.js":"ff5ccf355fa649a8","./src/game/fishing.js":"6696b9385dc8c7ae","./src/game/friends.js":"7ba4c4bc04f1585f","./src/game/fetch.js":"113a724d709e966a","./src/game/orchard.js":"f35f69949a169f21","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"96a9525ec7935f30","./src/game/cave.js":"712e9d570aec4ac4","./src/game/beds.js":"ffd4c683cc1964a2","./src/game/lifecycle.js":"889a8b1b9b4e2811","./src/game/mothsheet.js":"112a92e6fa05bb70","./src/game/underlogs.js":"a366f7c5fc1c8985","./src/game/beehotel.js":"98d67eeb3810f19c","./src/game/dipping.js":"13219bc2a4de74ab","./src/game/tracks.js":"6b1bd789ef181991","./src/game/rocks.js":"e582874fd65c895f","./src/game/leaves.js":"c0d45e7d2cd4a2e5","./src/game/twigs.js":"e647bca3dbaf1377","./src/game/feederwatch.js":"42fb67798e4fef2c","./src/game/icepond.js":"b5091222f39f9107","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"3ba2bf77c4710b94","./src/game/owlprowl.js":"2b88fd847ddad5ab","./src/game/sledge.js":"b78f340462ed5dfb","./src/game/winterbath.js":"71a31f40dcd8f58f","./src/game/snowdepth.js":"c00e43eb99eeaaf1","./src/game/undersnow.js":"f0acf7827602ac90","./src/game/shadowstick.js":"73d57dbc3322e4f9","./src/game/nests.js":"750294993d8f0d8f","./src/game/seedtower.js":"ddb0345f201873c8","./src/game/treerings.js":"0135a4c5adaa6d2b","./src/game/winterplans.js":"29a1082f6dafa0dc","./src/game/trailcam.js":"ae3ba86078961099","./src/game/pellets.js":"8665fa2db7be9769","./src/game/lichens.js":"6aeb414e16994359","./src/game/evergreens.js":"c91bbfa6a69c81f9","./src/game/clouds.js":"237808a3051bf655","./src/game/galls.js":"c708bf0d8d41c5a9","./src/game/feathers.js":"5bc650f0a7132e5d","./src/game/iceart.js":"ddf50512a47d91c3","./src/game/stash.js":"9cd66c78b21df3e9","./src/game/compost.js":"d56d5f4a47878977","./src/game/beaks.js":"e159013a240152a5","./src/game/bark.js":"9189e5584e9f92fe","./src/game/socks.js":"b43506d20ce6d99f","./src/game/wind.js":"9ea8f1af7c07a59c","./src/game/moss.js":"821619cef9d137ec","./src/game/bean.js":"5ca8ba9b3b19321b","./src/game/bottle.js":"b5e0971097c3424d","./src/game/prism.js":"758c6c36d758d839","./src/game/compass.js":"5d3de88f96f38890","./src/game/band.js":"42f4c98cc5d7b1a3","./src/game/choice.js":"c0ef2d3e5cfa676d","./src/game/spores.js":"99c803bf367c2991","./src/game/soil.js":"e4eb760bfb4985b0","./src/game/melt.js":"f20989d6f1759670","./src/game/blubber.js":"8aec1662d493902b","./src/game/cabbage.js":"75f200d0b30cafc4","./src/game/layers.js":"90aa655087e27c27","./src/game/balloon.js":"96fa13d077e85613","./src/game/pendulum.js":"d2598dea6574a556","./src/game/heli.js":"7547bbfde028590a","./src/game/tele.js":"77d2bf36a2ef6c96","./src/game/tub.js":"27ee4f132ed3438e","./src/game/pepper.js":"865decc1de40261c","./src/game/chroma.js":"6463f8e8d2586fc3","./src/game/ramp.js":"b129645a86f5a376","./src/game/bulb.js":"9a1a9754d29e1afc","./src/game/dissolve.js":"4af85dfd79bf650b","./src/game/magnet.js":"1a729f4e72d39cff","./src/game/soak.js":"9f061175f02a4d21","./src/game/torch.js":"e5f9b5b5a1f5444b","./src/game/mirror.js":"2238abf226b302c7","./src/game/parts.js":"43fd42a7d35ca5bd","./src/game/bugkey.js":"a63e1366b54483fd","./src/game/shaperace.js":"a032add39571368c","./src/game/states.js":"a02b666876a16de2","./src/game/circuits.js":"8cc18608a1a14809","./src/game/lever.js":"7622df1938cc5698","./src/game/gears.js":"9a64ed5997fc5f44","./src/game/pulley.js":"51665c040b3412f9","./src/game/changes.js":"58f59f60d2452d68","./src/game/animalgroups.js":"256d1dcdb09c5ebe","./src/game/planets.js":"38322d76a4bceac3","./src/game/puppet.js":"6876c6c942efb9e3","./src/game/washing.js":"2fa5d430322f7254","./src/game/symbols.js":"1461ab3160e159a2","./src/game/loudness.js":"50cd4bf4f9bf9f42","./src/game/separate.js":"40b81a9bf3ca7bb1","./src/game/watercycle.js":"4fa64203bdc579a5","./src/game/skeleton.js":"48a64ca7e5de318d","./src/game/fossil.js":"97cb4ce211646caa","./src/game/plantneeds.js":"b6f7d01f1629fbd0","./src/game/wherelive.js":"8439c01c5a56a863","./src/game/living.js":"f69c33eda9e0deb8","./src/game/scales.js":"590584004998e90a","./src/game/nature.js":"f411d53215fc650d","./src/game/daynight.js":"7077a372c0cb6754","./src/game/materials.js":"7b04408f8919427f","./src/game/brightness.js":"cab83d919e367966","./src/game/heartrate.js":"51bb10ff47015442","./src/game/lifewheel.js":"54d1df2861a16288","./src/game/seedtravel.js":"32af43ac855d8c62","./src/game/pushpull.js":"004f28d1607a6b83","./src/game/inherit.js":"72e0a16118cdf1c6","./src/game/newplants.js":"8b7d911e262ef6d6","./src/game/rocktypes.js":"9058ac1520a52cc7","./src/game/bloodtrip.js":"c590c7447386cce9","./src/game/lightsrc.js":"6c4840fcd863478a","./src/game/forcekind.js":"d8ebbf27b3e68cd3","./src/game/flowerdye.js":"cb44ee9338dbdf89","./src/game/shapechange.js":"a9cd6e0b8ded3467","./src/game/cycles.js":"15be0ad93b15ac7a","./src/game/appliances.js":"fef837433b775dea","./src/game/seasonsigns.js":"418842f986b03af5","./src/game/muscles.js":"7d180adc037a4845","./src/game/adapt.js":"9a465495059652bf","./src/game/erosion.js":"54cd7b3db4c394d8","./src/game/gauges.js":"4d9fa13fbeb82b25","./src/game/plantgroups.js":"c11694fd4e9eecb1","./src/game/snow.js":"84195dc83a3053c9","./src/render/flakeart.js":"65b9bce3a6da7daf","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"155863a64d502dc8","./src/ui/fx-ui.js":"5f0f2165897d965b","./src/ui/book.js":"b6d3efae0792c355","./src/ui/terrarium.js":"e4641a6405019e31","./src/ui/shop.js":"e35306f082080800","./src/ui/charselect.js":"6bbdb142c337773f","./src/ui/homedecor.js":"08ac50b5951b303f","./src/ui/sky.js":"86504b380349fb36","./src/ui/moondiary.js":"91c2fa5791386119","./src/ui/today.js":"56708832cdc224e7","./src/ui/notebook.js":"0683bad3171285c2","./src/ui/quiz.js":"3e49f19573acf172","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"61190a28726a490c","./src/main.js":"6a9a7eb11594a05f","./fonts/fredoka-latin.woff2":"99d6c78e043710d4","./fonts/nunito-latin.woff2":"ba344451eab25b21","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
