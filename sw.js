/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.157.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"ff4a8a969fe0373d","./index.html":"ff4a8a969fe0373d","./manifest.json":"0d6ef7d776efb047","./css/style.css":"a30f8fce60aefbde","./src/core/util.js":"9136449211e7c678","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"ccc44276b4a0a1f6","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"167eb2eee1d586b0","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"579a821923b4a203","./src/render/pondart.js":"03c96cdfff62fd9c","./src/render/trackart.js":"a2e37caf72e40f9f","./src/render/rockart.js":"26cf2085139a2d70","./src/render/leafart.js":"3b8fd7b0dc499ef6","./src/render/fishart.js":"cd336a26377424e2","./src/render/animalart.js":"43d4aad43de175b2","./src/render/playerart.js":"9c92f1d2e2673307","./src/render/propart.js":"d7f398f73cc57f17","./src/render/decorart.js":"b91653961c6a50d2","./src/render/homeart.js":"7e164b1a594f8a3b","./src/render/fruitart.js":"38d17cd2ee7ac285","./src/render/flowerart.js":"170cf4ba3a4bad87","./src/render/plantart.js":"41aac5cf5a2bf3a8","./src/render/pickdecor.js":"1ba82e293ef26339","./src/render/dogparkart.js":"7e3d00076eb8883f","./src/render/fx.js":"a91a0d181a7263cb","./src/render/yardart.js":"cfe10bd5b9a22bbd","./src/render/polish.js":"e9a3cacf52f8014f","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"0a00fd32d27b7a0d","./src/game/player.js":"0ced173ba8a2e01b","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"60ae67fe1693e337","./src/game/friends.js":"dee40d03d29f017e","./src/game/fetch.js":"113a724d709e966a","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"8b89686ead6849d9","./src/game/cave.js":"c1cda6b92848a201","./src/game/beds.js":"4f4409fdb97071bf","./src/game/lifecycle.js":"acad20e15bb4e863","./src/game/mothsheet.js":"dd33f13ed9cee0aa","./src/game/underlogs.js":"536cd480254cfed6","./src/game/beehotel.js":"9fb4e09712070e2c","./src/game/dipping.js":"b744554fcc9096f6","./src/game/tracks.js":"2c0befcf1bae82c1","./src/game/rocks.js":"8d2f47124a42a473","./src/game/leaves.js":"efeec4c004d1227f","./src/game/twigs.js":"fe16851b1aaffbea","./src/game/feederwatch.js":"626a94a3f3ae4f96","./src/game/icepond.js":"2030af5cb27292bd","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"e06415d5a703776a","./src/game/owlprowl.js":"29f64c0bb1c2024d","./src/game/sledge.js":"a656387d4ec49799","./src/game/winterbath.js":"ef75aba129deacdd","./src/game/snowdepth.js":"0425842e1cd54731","./src/game/undersnow.js":"ed74024376c86fa1","./src/game/shadowstick.js":"3a591a39a61998ce","./src/game/nests.js":"5de3507c6e908115","./src/game/seedtower.js":"d325874ea9a65dfc","./src/game/treerings.js":"3fb85a60c3a43697","./src/game/winterplans.js":"773c730ed39d22ab","./src/game/trailcam.js":"d73750a59fcf815e","./src/game/pellets.js":"ccf09241ed90045b","./src/game/lichens.js":"53df8d8e15f835a0","./src/game/evergreens.js":"38a1b94a32eeee44","./src/game/clouds.js":"08d5fc5c503a8065","./src/game/galls.js":"f8bb24ed01a08767","./src/game/feathers.js":"a434e3911d533a98","./src/game/iceart.js":"58c5b17f097a0d0b","./src/game/stash.js":"0297050c77ffec80","./src/game/compost.js":"96fedad3828b63be","./src/game/beaks.js":"bf895497d10832c3","./src/game/bark.js":"42a1dae34df3615f","./src/game/socks.js":"a9c9c9ac4480d023","./src/game/wind.js":"9227400bd1675e93","./src/game/moss.js":"98ee0e2e04cb0cfe","./src/game/bean.js":"709a07900afef308","./src/game/bottle.js":"fec0163eea746bcc","./src/game/prism.js":"5c407696e95ff0c7","./src/game/compass.js":"f6bf520ca254523c","./src/game/band.js":"31ebb774545c0702","./src/game/choice.js":"6efcea731ecc1185","./src/game/spores.js":"7112ea56eaba7ef5","./src/game/soil.js":"0042bb55de28c664","./src/game/melt.js":"ffcb33e595979cac","./src/game/blubber.js":"eafe67bbc7eeff4d","./src/game/cabbage.js":"575ada54af6fc762","./src/game/layers.js":"b48d625424441c8f","./src/game/balloon.js":"15b5936838a278cf","./src/game/pendulum.js":"4a70372ff2baf5b1","./src/game/heli.js":"c55e9610db69ba3a","./src/game/tele.js":"a34eced9c959644a","./src/game/tub.js":"a9cff84039bc565a","./src/game/pepper.js":"05ac681d3a8fcd49","./src/game/chroma.js":"efac7ea0ff68b850","./src/game/ramp.js":"15234aadd25ca3e5","./src/game/bulb.js":"472eafb422257baf","./src/game/dissolve.js":"8d81aa9e343eff7a","./src/game/magnet.js":"a89c0563e817c17d","./src/game/soak.js":"8902fd952224cad8","./src/game/torch.js":"cc9063e7b74cd6a0","./src/game/mirror.js":"823e260bccbf66ac","./src/game/parts.js":"fdfe6d84ba45b8ce","./src/game/bugkey.js":"0baabd5e7e771749","./src/game/shaperace.js":"44ad937617c94105","./src/game/states.js":"410380ad61fee056","./src/game/circuits.js":"297f6046b0e666ca","./src/game/lever.js":"60d231a815a00fe3","./src/game/gears.js":"d50ed0daad06976d","./src/game/pulley.js":"216fc9604cf92f1f","./src/game/changes.js":"4cb849513f9d350f","./src/game/animalgroups.js":"000fdf21d84803e9","./src/game/planets.js":"35d335afa80c2ce5","./src/game/puppet.js":"8e8649dc1cd57cfb","./src/game/washing.js":"97bc7b11cabccd53","./src/game/symbols.js":"55b99ea4d2b8ae0b","./src/game/loudness.js":"90732f75afde6f5e","./src/game/separate.js":"2a7b4d70547e0ed2","./src/game/watercycle.js":"b329ddfb30a9f22b","./src/game/skeleton.js":"a689d313c09833c9","./src/game/fossil.js":"7208561aeb93c919","./src/game/plantneeds.js":"3a9ca00086fb17a0","./src/game/wherelive.js":"c896f09351e26d45","./src/game/living.js":"59bce9d5ac055d1b","./src/game/scales.js":"3862cd4370421a8e","./src/game/nature.js":"ae94f1b5038a23ce","./src/game/daynight.js":"2c1cc3dd0a825f30","./src/game/materials.js":"8c5b2b01e040fd2d","./src/game/brightness.js":"ed882b44ac47a37a","./src/game/heartrate.js":"5aaaf57f39ccf39a","./src/game/lifewheel.js":"1259577221fe1c38","./src/game/seedtravel.js":"bc2d082d2c2ff82d","./src/game/pushpull.js":"3f20f3dc2a10dff2","./src/game/inherit.js":"778c4877db587329","./src/game/newplants.js":"1dc4f9b2ebb58b71","./src/game/rocktypes.js":"446eee902a29f66b","./src/game/bloodtrip.js":"003ecfb9b4a20f2b","./src/game/lightsrc.js":"4bff13a9744999f6","./src/game/forcekind.js":"526622bbff934aa5","./src/game/flowerdye.js":"3de1fac359307b45","./src/game/shapechange.js":"9ac00cb1d28d045e","./src/game/cycles.js":"cd8b329cfa63efab","./src/game/appliances.js":"7aba4646714f1ece","./src/game/seasonsigns.js":"8c916ee0d7a30964","./src/game/muscles.js":"6211f08cd27993e8","./src/game/adapt.js":"24e148b26cab31af","./src/game/erosion.js":"58105a5f5c4d3db7","./src/game/gauges.js":"9e5c88c6237eea0a","./src/game/plantgroups.js":"396b2736e23ba96f","./src/game/volcano.js":"8a13d394eba0b709","./src/game/senses.js":"8544a05900fd9783","./src/game/river.js":"a9db1380d25360b5","./src/game/machines.js":"4920b9b665aff3f9","./src/game/snow.js":"4cdc2e6dbd3033d0","./src/render/flakeart.js":"69f31e489d7608f9","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"2bf668c5df606760","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"a034dcdce65e9a83","./src/ui/terrarium.js":"db4d6ffeeae2467c","./src/ui/shop.js":"634a874c0495c7a2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"08ac50b5951b303f","./src/ui/sky.js":"ffd075e3fe96898c","./src/ui/moondiary.js":"93fc48bf7fec5b48","./src/ui/today.js":"56708832cdc224e7","./src/ui/notebook.js":"8f020a88fbaff2fe","./src/ui/quiz.js":"3e49f19573acf172","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"909c718fbfb8f579","./fonts/fredoka-latin.woff2":"99d6c78e043710d4","./fonts/nunito-latin.woff2":"ba344451eab25b21","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
