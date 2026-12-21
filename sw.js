/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.165.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/awake.js', './src/game/statechange.js', './src/game/renew.js', './src/game/earthlayers.js', './src/game/skybodies.js', './src/game/bridges.js', './src/game/oceanzones.js', './src/game/orchestra.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"36120c73cc687a91","./index.html":"36120c73cc687a91","./manifest.json":"0d6ef7d776efb047","./css/style.css":"baf7d82a7c50bac6","./src/core/util.js":"cea387eb98f995dc","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"e79387f5510003f9","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"167eb2eee1d586b0","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"d2d6852b17c6b46e","./src/render/pondart.js":"dfbbc28a14c52084","./src/render/trackart.js":"0fed0e497d46dcc1","./src/render/rockart.js":"16f756c46ffd02b9","./src/render/leafart.js":"9890ce6960bf0588","./src/render/fishart.js":"538b8e3fa4fba931","./src/render/animalart.js":"b9340a5fb15cc76e","./src/render/playerart.js":"76e44e6bb707f3ad","./src/render/propart.js":"d83ddb6090a3a319","./src/render/decorart.js":"97372fef14a85ba8","./src/render/homeart.js":"fcc4929506ce82fe","./src/render/fruitart.js":"37f048c8d4e48dae","./src/render/flowerart.js":"df0e4c2fbebaf30b","./src/render/plantart.js":"5b4519f7909a045f","./src/render/pickdecor.js":"b5e49c78bb378457","./src/render/dogparkart.js":"603e7caa7c75c8b6","./src/render/fx.js":"f7c7a7e4f1436f31","./src/render/yardart.js":"648951ed97a72383","./src/render/polish.js":"87c5140c08ecf82a","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"721b383fdb04ea91","./src/game/player.js":"e92d8b54088ac3cb","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"e68ffd1f0ddd8de6","./src/game/friends.js":"6b77c3eaf4c8d544","./src/game/fetch.js":"016c32f7e2b5887c","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"1bc31e71eca44647","./src/game/cave.js":"8141b94d0bcfb3fc","./src/game/beds.js":"0c3c07983a837d66","./src/game/lifecycle.js":"d4886c3c0791af43","./src/game/mothsheet.js":"943a11befaac49df","./src/game/underlogs.js":"b61e60657b77964f","./src/game/beehotel.js":"00b621344e38cce2","./src/game/dipping.js":"2a444cfe90dae222","./src/game/tracks.js":"5cb4b3d90973cc22","./src/game/rocks.js":"92aab2dba4230798","./src/game/leaves.js":"9c5f2f9c5579b209","./src/game/twigs.js":"1f27da3ae99c3ece","./src/game/feederwatch.js":"848c918dc41da01d","./src/game/icepond.js":"bdce1a5f67512117","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"07bac92f071b9972","./src/game/owlprowl.js":"d92b6f27dd9a5fc2","./src/game/sledge.js":"434f6ac2a14cfeca","./src/game/winterbath.js":"494ddde5efb63f84","./src/game/snowdepth.js":"a6a776b3ebaf6d76","./src/game/undersnow.js":"4265cd1fe70afa74","./src/game/shadowstick.js":"d2833565ed139d5f","./src/game/nests.js":"afe6c3a064a3b708","./src/game/seedtower.js":"06e6b5c889bc754d","./src/game/treerings.js":"f9af6e4bbb73f0e7","./src/game/winterplans.js":"2e17207dd7964d14","./src/game/trailcam.js":"d73750a59fcf815e","./src/game/pellets.js":"ad31edb0ad231ef9","./src/game/lichens.js":"1e24da1cdf8a5c91","./src/game/evergreens.js":"54488ea0664a6dd7","./src/game/clouds.js":"266f3391b0b26768","./src/game/galls.js":"a8b938e51c24b638","./src/game/feathers.js":"41572156c8a31bbc","./src/game/iceart.js":"9d81125291d4972e","./src/game/stash.js":"2576ed91326a87db","./src/game/compost.js":"a540a8b7e5213f70","./src/game/beaks.js":"f34914c9f28bec39","./src/game/bark.js":"835df28c88b3f82a","./src/game/socks.js":"8a76aa93bf926f21","./src/game/wind.js":"90527428d7670e73","./src/game/moss.js":"ff8f0d45be39e70e","./src/game/bean.js":"c007a5dcaa863ec4","./src/game/bottle.js":"a074326c30fd2ec2","./src/game/prism.js":"f28a3181d9f13e41","./src/game/compass.js":"3e8ee096be8981cc","./src/game/band.js":"df40eff90db4fbc2","./src/game/choice.js":"3258b39df9c8da60","./src/game/spores.js":"db34e701f353002d","./src/game/soil.js":"d0dded8a948f3578","./src/game/melt.js":"53e0b2c3f06dd9dc","./src/game/blubber.js":"576657861350b2eb","./src/game/cabbage.js":"084145d8a64b66bc","./src/game/layers.js":"173a0876498d687b","./src/game/balloon.js":"c0202801abf7cabd","./src/game/pendulum.js":"e41b1909c98e87a1","./src/game/heli.js":"ff89f0fd8fdfae03","./src/game/tele.js":"965bd89ae70111c8","./src/game/tub.js":"19ac9e622e18d2c1","./src/game/pepper.js":"3e5a45d658987d14","./src/game/chroma.js":"33356655b6e5da44","./src/game/ramp.js":"1d3d36b8df8fa71c","./src/game/bulb.js":"db142efded7fecbf","./src/game/dissolve.js":"284eae4c7afa92c8","./src/game/magnet.js":"f7096853adcabc57","./src/game/soak.js":"a91b138a6b5cbf77","./src/game/torch.js":"38b193f958bbde89","./src/game/mirror.js":"4de38f1a72b1c858","./src/game/parts.js":"42da0b48e154d2f7","./src/game/bugkey.js":"bdbfca90a550518c","./src/game/shaperace.js":"024010171c64f6ff","./src/game/states.js":"771375f5ccc9d5ec","./src/game/circuits.js":"f26a4808cc3b101a","./src/game/lever.js":"6c8f3ef3b014eef2","./src/game/gears.js":"0c61adf26c31632b","./src/game/pulley.js":"f958a6db79179565","./src/game/changes.js":"95f4699e1ab1f7dd","./src/game/animalgroups.js":"93785d71474067bf","./src/game/planets.js":"d379e05355183a4e","./src/game/puppet.js":"468b6f6ab829cacd","./src/game/washing.js":"6a532b287bce8acc","./src/game/symbols.js":"21d6a4026353ee54","./src/game/loudness.js":"ec526f4be830a668","./src/game/separate.js":"44e4ecaa2c405f86","./src/game/watercycle.js":"9e23ebe44642dcfa","./src/game/skeleton.js":"9e10ccef21c7136c","./src/game/fossil.js":"aa2c736a837800fa","./src/game/plantneeds.js":"3874648179f3d7cf","./src/game/wherelive.js":"acbcde9785811eef","./src/game/living.js":"bd6c259f97943edf","./src/game/scales.js":"64aa1997607af113","./src/game/nature.js":"80ce57ceec684771","./src/game/daynight.js":"262b2a83128e06a5","./src/game/materials.js":"3fc74fefcf766588","./src/game/brightness.js":"7b42041ce43da480","./src/game/heartrate.js":"a8e15c1e31b372f0","./src/game/lifewheel.js":"3167c6244706c0e3","./src/game/seedtravel.js":"57b2bb542346fd0b","./src/game/pushpull.js":"823d69b01922efc8","./src/game/inherit.js":"296c43311037541d","./src/game/newplants.js":"cfc3012f4f8e76eb","./src/game/rocktypes.js":"f3f82812cd46ded4","./src/game/bloodtrip.js":"57bfc6b6955e19d6","./src/game/lightsrc.js":"e77152ead199ce3f","./src/game/forcekind.js":"e2a2868c9da36478","./src/game/flowerdye.js":"de5cf02d14cc6007","./src/game/shapechange.js":"5c23c58efa6d42db","./src/game/cycles.js":"02251d911b5f928e","./src/game/appliances.js":"0919c8c4d0ef67dd","./src/game/seasonsigns.js":"f91ae4bbdfd611ff","./src/game/muscles.js":"f84e5a0e797f4cba","./src/game/adapt.js":"35ec8d43838b55f3","./src/game/erosion.js":"99cc47363fa6efbe","./src/game/gauges.js":"93bdab7c1924a8ef","./src/game/plantgroups.js":"229c04ebb16fad63","./src/game/volcano.js":"c699de868db74815","./src/game/senses.js":"8d07c42e32c010a1","./src/game/river.js":"5a108de99c88f587","./src/game/machines.js":"f98f33f1a1a2e880","./src/game/awake.js":"b18e76d7d1e91ff8","./src/game/statechange.js":"7d4e92d3807220cb","./src/game/renew.js":"4ce797e9426f91ca","./src/game/earthlayers.js":"e895eed66bd1932b","./src/game/skybodies.js":"e765c9f5fbcc821e","./src/game/bridges.js":"2739030d8e4299de","./src/game/oceanzones.js":"ea2f35e44fb69360","./src/game/orchestra.js":"d0e8b63127292010","./src/game/snow.js":"09e8ef6092a8dc34","./src/render/flakeart.js":"d04e29e003a86584","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"c1816e0bab430a6d","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"5cc82f15627bc2c5","./src/ui/terrarium.js":"7a417a563085d367","./src/ui/shop.js":"634a874c0495c7a2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"112c83854aa2013b","./src/ui/sky.js":"057515afaf5ae564","./src/ui/moondiary.js":"8ff7841b385031ab","./src/ui/today.js":"56708832cdc224e7","./src/ui/notebook.js":"13a01f290bb2a70f","./src/ui/quiz.js":"3e49f19573acf172","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"ae10a105d7bc0ccd","./fonts/fredoka-latin.woff2":"99d6c78e043710d4","./fonts/nunito-latin.woff2":"ba344451eab25b21","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
