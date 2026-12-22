/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.214.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/awake.js', './src/game/statechange.js', './src/game/renew.js', './src/game/earthlayers.js', './src/game/skybodies.js', './src/game/bridges.js', './src/game/oceanzones.js', './src/game/orchestra.js', './src/game/continents.js', './src/game/organs.js', './src/game/earthwater.js', './src/game/energy.js', './src/game/skylayers.js', './src/game/oceans.js', './src/game/heatmove.js', './src/game/storms.js', './src/game/rainlayers.js', './src/game/wetlands.js', './src/game/reefs.js', './src/game/glaciers.js', './src/game/deserts.js', './src/game/fronts.js', './src/game/soillayers.js', './src/game/plateedges.js', './src/game/metamorph.js', './src/game/eclipses.js', './src/game/moonphases.js', './src/game/hardness.js', './src/game/pollinate.js', './src/game/tides.js', './src/game/galaxies.js', './src/game/precip.js', './src/game/starcolours.js', './src/game/mountains.js', './src/game/roots.js', './src/game/climate.js', './src/game/weathering.js', './src/game/joints.js', './src/game/meteors.js', './src/game/biomes.js', './src/game/quakewaves.js', './src/game/seamoves.js', './src/game/bugparts.js', './src/game/leverclass.js', './src/game/brainparts.js', './src/game/sunlayers.js', './src/game/animalcolours.js', './src/game/seriesparallel.js', './src/game/bloodcells.js', './src/game/leaftypes.js', './src/game/moonfeatures.js', './src/game/skinlayers.js', './src/game/lightpaths.js', './src/game/plantlives.js', './src/game/cellkinds.js', './src/game/matter.js', './src/game/energystores.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"17ac9dc823052a1b","./index.html":"17ac9dc823052a1b","./manifest.json":"0d6ef7d776efb047","./css/style.css":"370f120af16dff34","./src/core/util.js":"863039e191674420","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"fb1d2818c7339d58","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"e026df14e4914f95","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"d2d6852b17c6b46e","./src/render/pondart.js":"dfbbc28a14c52084","./src/render/trackart.js":"0fed0e497d46dcc1","./src/render/rockart.js":"16f756c46ffd02b9","./src/render/leafart.js":"9890ce6960bf0588","./src/render/fishart.js":"538b8e3fa4fba931","./src/render/animalart.js":"b9340a5fb15cc76e","./src/render/playerart.js":"76e44e6bb707f3ad","./src/render/propart.js":"16c9e85bf5f49ee3","./src/render/decorart.js":"97372fef14a85ba8","./src/render/homeart.js":"fcc4929506ce82fe","./src/render/fruitart.js":"b7d5dc16f386cd20","./src/render/flowerart.js":"df0e4c2fbebaf30b","./src/render/plantart.js":"cc8509ec25e4bd12","./src/render/pickdecor.js":"b5e49c78bb378457","./src/render/dogparkart.js":"603e7caa7c75c8b6","./src/render/fx.js":"f7c7a7e4f1436f31","./src/render/yardart.js":"6d66d00ea49c7bbf","./src/render/polish.js":"87c5140c08ecf82a","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"721b383fdb04ea91","./src/game/player.js":"e92d8b54088ac3cb","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"65d697bae080515c","./src/game/friends.js":"6b77c3eaf4c8d544","./src/game/fetch.js":"016c32f7e2b5887c","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"1bc31e71eca44647","./src/game/cave.js":"8141b94d0bcfb3fc","./src/game/beds.js":"4bfe30b656f3a53d","./src/game/lifecycle.js":"d4886c3c0791af43","./src/game/mothsheet.js":"059bc9841d463390","./src/game/underlogs.js":"b61e60657b77964f","./src/game/beehotel.js":"f7f82792af794187","./src/game/dipping.js":"1994fe446c2229dc","./src/game/tracks.js":"a1b40d3c6ad374f6","./src/game/rocks.js":"1b07a130e4a6c511","./src/game/leaves.js":"31e15430d53ae071","./src/game/twigs.js":"338cab51251f5a38","./src/game/feederwatch.js":"751478f84aac612f","./src/game/icepond.js":"7de425a070f7b859","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"07bac92f071b9972","./src/game/owlprowl.js":"d92b6f27dd9a5fc2","./src/game/sledge.js":"3a92b11c96a1cae5","./src/game/winterbath.js":"494ddde5efb63f84","./src/game/snowdepth.js":"a6a776b3ebaf6d76","./src/game/undersnow.js":"4265cd1fe70afa74","./src/game/shadowstick.js":"ce2027961b9b51c0","./src/game/nests.js":"b0b4da303a98bbc6","./src/game/seedtower.js":"107f1eeac74f5a6c","./src/game/treerings.js":"c2bf9eae9d7a9f06","./src/game/winterplans.js":"6ffc2dcbfd4cda01","./src/game/trailcam.js":"ebd70ce45a86c72c","./src/game/pellets.js":"c821d50904d166b5","./src/game/lichens.js":"935c502fd214c1e0","./src/game/evergreens.js":"deb9b3b188f13af2","./src/game/clouds.js":"302b0d322b0d4dbf","./src/game/galls.js":"cdc88e0b7958e399","./src/game/feathers.js":"9ae2659874919586","./src/game/iceart.js":"d90ea015f952e455","./src/game/stash.js":"e63b96f55ba53cf8","./src/game/compost.js":"9058ae17546c2f00","./src/game/beaks.js":"e592123960066741","./src/game/bark.js":"e596e15695e319b6","./src/game/socks.js":"b981ac6eb65e6bab","./src/game/wind.js":"274e7f908baa2703","./src/game/moss.js":"bcde9da42a9445e1","./src/game/bean.js":"9f8e9b1913255c49","./src/game/bottle.js":"2794d3e8e966da93","./src/game/prism.js":"7d67b32ffc7229a3","./src/game/compass.js":"72e6afb54ddb417c","./src/game/band.js":"4b2ed3d1a08ab987","./src/game/choice.js":"e484de9b5a642b5b","./src/game/spores.js":"2a14550f983a5f78","./src/game/soil.js":"207592213f32d0f3","./src/game/melt.js":"843fda7eff31726e","./src/game/blubber.js":"fac54d4174ff091a","./src/game/cabbage.js":"1d8b62ad378a8418","./src/game/layers.js":"1963ca8f622ef5b8","./src/game/balloon.js":"996721a33156568c","./src/game/pendulum.js":"0fcff3c6a7619e90","./src/game/heli.js":"c33a831d2f075f4c","./src/game/tele.js":"980083005a5a845b","./src/game/tub.js":"aa56c89400b72ff2","./src/game/pepper.js":"75c389674b060610","./src/game/chroma.js":"4ec26e9f555352f4","./src/game/ramp.js":"d8115d7ea154f477","./src/game/bulb.js":"3a5368dd35c625e0","./src/game/dissolve.js":"b430bed30dc0b7b9","./src/game/magnet.js":"b8857bc3a7f8094a","./src/game/soak.js":"5bb87b95868f0324","./src/game/torch.js":"5a5ed947875c4090","./src/game/mirror.js":"eace70b16e903195","./src/game/parts.js":"b316db71f52d6435","./src/game/bugkey.js":"3e70a4de47039685","./src/game/shaperace.js":"113887dece928f66","./src/game/states.js":"7a4a99fdc9ed0b4b","./src/game/circuits.js":"6f80b786ce3ebf36","./src/game/lever.js":"71620f050b95cb61","./src/game/gears.js":"a9e595c3d47bc0b9","./src/game/pulley.js":"20ef0047f9f9aebf","./src/game/changes.js":"207fed695aaa744e","./src/game/animalgroups.js":"94f3101fde5cb7bb","./src/game/planets.js":"a62bdd437f415f65","./src/game/puppet.js":"0ccef3fe7387f48d","./src/game/washing.js":"0efe98c42c46e7cd","./src/game/symbols.js":"97e30f9d078571ab","./src/game/loudness.js":"ccc4ef7b21abe837","./src/game/separate.js":"37cb7c1de320e621","./src/game/watercycle.js":"af206efb0a47bec9","./src/game/skeleton.js":"615d5c0aadfc35cb","./src/game/fossil.js":"6100a6b7441a9d60","./src/game/plantneeds.js":"e8e9f90f0726f47c","./src/game/wherelive.js":"56f476b75ad9ede8","./src/game/living.js":"3d21f37e794da6e7","./src/game/scales.js":"8a7b9cb9c78a6d0e","./src/game/nature.js":"675ae5b58c7c2c8a","./src/game/daynight.js":"0e844a3e340e06a6","./src/game/materials.js":"8b151600dc81e79a","./src/game/brightness.js":"f0ac2127a77d22cd","./src/game/heartrate.js":"9b139388167a5db8","./src/game/lifewheel.js":"4f58e5681a167bc6","./src/game/seedtravel.js":"d6f3ec9f0547e5c4","./src/game/pushpull.js":"9e53ec564fee0bf3","./src/game/inherit.js":"42601945d2f4af37","./src/game/newplants.js":"0f74af6c75c5a82c","./src/game/rocktypes.js":"9a5daeec86ca0f5d","./src/game/bloodtrip.js":"fdcb89079966d23d","./src/game/lightsrc.js":"69792b8c2839c425","./src/game/forcekind.js":"295bfdb4f1e9a112","./src/game/flowerdye.js":"559e31a5aa7a7afb","./src/game/shapechange.js":"b3efd237f25d1ebe","./src/game/cycles.js":"1b237d708c3894dc","./src/game/appliances.js":"9a3894322399aa6c","./src/game/seasonsigns.js":"738cfb998b1795d5","./src/game/muscles.js":"aa3e67c74578cfcd","./src/game/adapt.js":"d2924e6a3229db6b","./src/game/erosion.js":"1f99f4fcdcd96421","./src/game/gauges.js":"7a34060de20a64b9","./src/game/plantgroups.js":"fcc47982c3f7b651","./src/game/volcano.js":"b0089ea8bcf3386c","./src/game/senses.js":"8ecba3dbd9aadb4c","./src/game/river.js":"1e3217e2d5b77774","./src/game/machines.js":"4dc0acf97c5da364","./src/game/awake.js":"d6634dcd6a8bf01c","./src/game/statechange.js":"d8476cad8667021f","./src/game/renew.js":"38f3d916e1acdcdd","./src/game/earthlayers.js":"8f3ae7a6f790581d","./src/game/skybodies.js":"540d22c07dd9d87b","./src/game/bridges.js":"258acb3d705d1ded","./src/game/oceanzones.js":"46ddab5a6ebc09fa","./src/game/orchestra.js":"f386074a13b010c6","./src/game/continents.js":"7326c904cd6d7d37","./src/game/organs.js":"59996f874b123498","./src/game/earthwater.js":"386b8d4b54a7dc58","./src/game/energy.js":"c75b7ee177f1ff22","./src/game/skylayers.js":"1c1c8f82213e2834","./src/game/oceans.js":"646c13ae13519722","./src/game/heatmove.js":"22a1e81ba3719e5f","./src/game/storms.js":"8006fed2727953e0","./src/game/rainlayers.js":"2f965778bb802880","./src/game/wetlands.js":"9153bc120c6a46ac","./src/game/reefs.js":"48b555afc4603f77","./src/game/glaciers.js":"32ef17a3ac079da4","./src/game/deserts.js":"805d1019dec09780","./src/game/fronts.js":"3cb5b29515b79376","./src/game/soillayers.js":"6975ac8d8d969e9e","./src/game/plateedges.js":"4733cb22a5e673bc","./src/game/metamorph.js":"d746e4bce04c4148","./src/game/eclipses.js":"cea675611aa40c8e","./src/game/moonphases.js":"1c35a8bc80ee6d35","./src/game/hardness.js":"a583658b093938c1","./src/game/pollinate.js":"a6d3c168472dc381","./src/game/tides.js":"24cd60d2b0d40446","./src/game/galaxies.js":"012f3ddae90cb375","./src/game/precip.js":"fae06b2631f6233b","./src/game/starcolours.js":"c3257d0fefa0dde1","./src/game/mountains.js":"5a8e5e24d2a2e8c7","./src/game/roots.js":"e897e71fa4d26dc3","./src/game/climate.js":"910a435b51e2e0df","./src/game/weathering.js":"915e313723234d1f","./src/game/joints.js":"15b84ec62e431672","./src/game/meteors.js":"e2b3da4c982cb163","./src/game/biomes.js":"6bc4fa7c2e8d6301","./src/game/quakewaves.js":"d7dd51e75d7f4a27","./src/game/seamoves.js":"06760fbd7f4063fa","./src/game/bugparts.js":"57b0c2a737f3037a","./src/game/leverclass.js":"17f041f931737bbf","./src/game/brainparts.js":"08d58951bbb7525f","./src/game/sunlayers.js":"0763f7bf27da6d65","./src/game/animalcolours.js":"3ef6bdb30bae36fc","./src/game/seriesparallel.js":"4824a60cbebb7edd","./src/game/bloodcells.js":"6edea2bd60ff9aac","./src/game/leaftypes.js":"e55519d34e618bba","./src/game/moonfeatures.js":"12eeee81d3f5ca3a","./src/game/skinlayers.js":"5d2dc82e59159a3f","./src/game/lightpaths.js":"d48f61ca56afd8cf","./src/game/plantlives.js":"7c793dde2bcecc7a","./src/game/cellkinds.js":"7c3a4a93bf57a641","./src/game/matter.js":"53335d094d48c96e","./src/game/energystores.js":"6f1169413dba3f5a","./src/game/snow.js":"09e8ef6092a8dc34","./src/render/flakeart.js":"d04e29e003a86584","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"c9b8f342c058ce67","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"5cc82f15627bc2c5","./src/ui/terrarium.js":"31064f451bc9340a","./src/ui/shop.js":"d597684cef7bb9e2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"112c83854aa2013b","./src/ui/sky.js":"057515afaf5ae564","./src/ui/moondiary.js":"8ff7841b385031ab","./src/ui/today.js":"ef0263fefa8fc5da","./src/ui/notebook.js":"b63c9a04ff0a5600","./src/ui/quiz.js":"bf6d7e47adb7689c","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"7c6296e44800f9cd","./fonts/fredoka-latin.woff2":"266a75c0ff77896b","./fonts/nunito-latin.woff2":"c40d9b505e94c1cf","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
