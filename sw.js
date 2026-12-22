/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.216.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/awake.js', './src/game/statechange.js', './src/game/renew.js', './src/game/earthlayers.js', './src/game/skybodies.js', './src/game/bridges.js', './src/game/oceanzones.js', './src/game/orchestra.js', './src/game/continents.js', './src/game/organs.js', './src/game/earthwater.js', './src/game/energy.js', './src/game/skylayers.js', './src/game/oceans.js', './src/game/heatmove.js', './src/game/storms.js', './src/game/rainlayers.js', './src/game/wetlands.js', './src/game/reefs.js', './src/game/glaciers.js', './src/game/deserts.js', './src/game/fronts.js', './src/game/soillayers.js', './src/game/plateedges.js', './src/game/metamorph.js', './src/game/eclipses.js', './src/game/moonphases.js', './src/game/hardness.js', './src/game/pollinate.js', './src/game/tides.js', './src/game/galaxies.js', './src/game/precip.js', './src/game/starcolours.js', './src/game/mountains.js', './src/game/roots.js', './src/game/climate.js', './src/game/weathering.js', './src/game/joints.js', './src/game/meteors.js', './src/game/biomes.js', './src/game/quakewaves.js', './src/game/seamoves.js', './src/game/bugparts.js', './src/game/leverclass.js', './src/game/brainparts.js', './src/game/sunlayers.js', './src/game/animalcolours.js', './src/game/seriesparallel.js', './src/game/bloodcells.js', './src/game/leaftypes.js', './src/game/moonfeatures.js', './src/game/skinlayers.js', './src/game/lightpaths.js', './src/game/plantlives.js', './src/game/cellkinds.js', './src/game/matter.js', './src/game/energystores.js', './src/game/boneshapes.js', './src/game/soundmedia.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"b46576b0d152a497","./index.html":"b46576b0d152a497","./manifest.json":"0d6ef7d776efb047","./css/style.css":"a029de3207d58604","./src/core/util.js":"fbdd04df4d10605b","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"dce343ce58180463","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"e026df14e4914f95","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"d2d6852b17c6b46e","./src/render/pondart.js":"dfbbc28a14c52084","./src/render/trackart.js":"0fed0e497d46dcc1","./src/render/rockart.js":"16f756c46ffd02b9","./src/render/leafart.js":"9890ce6960bf0588","./src/render/fishart.js":"538b8e3fa4fba931","./src/render/animalart.js":"b9340a5fb15cc76e","./src/render/playerart.js":"76e44e6bb707f3ad","./src/render/propart.js":"16c9e85bf5f49ee3","./src/render/decorart.js":"97372fef14a85ba8","./src/render/homeart.js":"fcc4929506ce82fe","./src/render/fruitart.js":"b7d5dc16f386cd20","./src/render/flowerart.js":"df0e4c2fbebaf30b","./src/render/plantart.js":"cc8509ec25e4bd12","./src/render/pickdecor.js":"b5e49c78bb378457","./src/render/dogparkart.js":"603e7caa7c75c8b6","./src/render/fx.js":"f7c7a7e4f1436f31","./src/render/yardart.js":"6d66d00ea49c7bbf","./src/render/polish.js":"87c5140c08ecf82a","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"721b383fdb04ea91","./src/game/player.js":"e92d8b54088ac3cb","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"65d697bae080515c","./src/game/friends.js":"6b77c3eaf4c8d544","./src/game/fetch.js":"016c32f7e2b5887c","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"1bc31e71eca44647","./src/game/cave.js":"8141b94d0bcfb3fc","./src/game/beds.js":"4bfe30b656f3a53d","./src/game/lifecycle.js":"d4886c3c0791af43","./src/game/mothsheet.js":"059bc9841d463390","./src/game/underlogs.js":"b61e60657b77964f","./src/game/beehotel.js":"f7f82792af794187","./src/game/dipping.js":"1994fe446c2229dc","./src/game/tracks.js":"a1b40d3c6ad374f6","./src/game/rocks.js":"1b07a130e4a6c511","./src/game/leaves.js":"31e15430d53ae071","./src/game/twigs.js":"338cab51251f5a38","./src/game/feederwatch.js":"751478f84aac612f","./src/game/icepond.js":"7de425a070f7b859","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"07bac92f071b9972","./src/game/owlprowl.js":"d92b6f27dd9a5fc2","./src/game/sledge.js":"3a92b11c96a1cae5","./src/game/winterbath.js":"494ddde5efb63f84","./src/game/snowdepth.js":"a6a776b3ebaf6d76","./src/game/undersnow.js":"4265cd1fe70afa74","./src/game/shadowstick.js":"ce2027961b9b51c0","./src/game/nests.js":"b0b4da303a98bbc6","./src/game/seedtower.js":"107f1eeac74f5a6c","./src/game/treerings.js":"c2bf9eae9d7a9f06","./src/game/winterplans.js":"6ffc2dcbfd4cda01","./src/game/trailcam.js":"ebd70ce45a86c72c","./src/game/pellets.js":"c821d50904d166b5","./src/game/lichens.js":"935c502fd214c1e0","./src/game/evergreens.js":"deb9b3b188f13af2","./src/game/clouds.js":"302b0d322b0d4dbf","./src/game/galls.js":"cdc88e0b7958e399","./src/game/feathers.js":"9ae2659874919586","./src/game/iceart.js":"d90ea015f952e455","./src/game/stash.js":"e63b96f55ba53cf8","./src/game/compost.js":"9058ae17546c2f00","./src/game/beaks.js":"e592123960066741","./src/game/bark.js":"e596e15695e319b6","./src/game/socks.js":"b981ac6eb65e6bab","./src/game/wind.js":"274e7f908baa2703","./src/game/moss.js":"bcde9da42a9445e1","./src/game/bean.js":"9f8e9b1913255c49","./src/game/bottle.js":"2794d3e8e966da93","./src/game/prism.js":"7d67b32ffc7229a3","./src/game/compass.js":"5a1c170b28563976","./src/game/band.js":"4b2ed3d1a08ab987","./src/game/choice.js":"e484de9b5a642b5b","./src/game/spores.js":"2a14550f983a5f78","./src/game/soil.js":"207592213f32d0f3","./src/game/melt.js":"843fda7eff31726e","./src/game/blubber.js":"fac54d4174ff091a","./src/game/cabbage.js":"ee3bffcb565c012d","./src/game/layers.js":"f9aa7ba8cf59c396","./src/game/balloon.js":"7105f78afe01b2e7","./src/game/pendulum.js":"171cb9003ca6ce0d","./src/game/heli.js":"6997c5b188337966","./src/game/tele.js":"11c0a7b42d737809","./src/game/tub.js":"211030b0d1443315","./src/game/pepper.js":"abd1ea3b9e1ee476","./src/game/chroma.js":"be64aafaa37aee83","./src/game/ramp.js":"d280725caee2c1c0","./src/game/bulb.js":"436b8b67a8c02c5a","./src/game/dissolve.js":"6b03890b0961b252","./src/game/magnet.js":"2a8221d60d1b0ab0","./src/game/soak.js":"d0e28de1f98f65fe","./src/game/torch.js":"308f5813cc5db4e2","./src/game/mirror.js":"78b7388b550f4651","./src/game/parts.js":"44898e69dd8b0f37","./src/game/bugkey.js":"5acbfceb65508271","./src/game/shaperace.js":"60e039693a2845c5","./src/game/states.js":"f8b7863a9f06cd14","./src/game/circuits.js":"d8938477fcf0fb4f","./src/game/lever.js":"7f1b595e7b2c4ae1","./src/game/gears.js":"05f65d1e47f1b0e8","./src/game/pulley.js":"37c10d5779f38828","./src/game/changes.js":"35de8f06fc000dde","./src/game/animalgroups.js":"682cc5c82a72cd99","./src/game/planets.js":"1912409903143c97","./src/game/puppet.js":"b8db5cd35d337c3d","./src/game/washing.js":"8105f95522eb887c","./src/game/symbols.js":"ae6d9e2aa0ab22c0","./src/game/loudness.js":"8c1cd6b3dabd2e2b","./src/game/separate.js":"0c04e2e819ce9e26","./src/game/watercycle.js":"5733fb78933207a1","./src/game/skeleton.js":"3969ba92eaf071e5","./src/game/fossil.js":"17417faf503213ab","./src/game/plantneeds.js":"ef0313f7bf80d6df","./src/game/wherelive.js":"4bbdc4599647b6e5","./src/game/living.js":"ded15061df12d179","./src/game/scales.js":"70d22dceb4639149","./src/game/nature.js":"d4edb30c325b01bd","./src/game/daynight.js":"3e3eebafce5f8766","./src/game/materials.js":"6f6c55dd6ac48ba2","./src/game/brightness.js":"28e9b50ce81873c7","./src/game/heartrate.js":"1a925993b82cfbf9","./src/game/lifewheel.js":"c1c0744b9d9ec690","./src/game/seedtravel.js":"fa9afbeb16d7b0d3","./src/game/pushpull.js":"b84a83db285e9140","./src/game/inherit.js":"f9319f57b398bdd8","./src/game/newplants.js":"e0d96817c774a18e","./src/game/rocktypes.js":"738a2d1ae2956f8f","./src/game/bloodtrip.js":"d6849d17136576e2","./src/game/lightsrc.js":"6374a082edcce4a0","./src/game/forcekind.js":"d16c4f154d4ad570","./src/game/flowerdye.js":"77d0624836753b1c","./src/game/shapechange.js":"31b06d4436a22991","./src/game/cycles.js":"c15b6cd43caec6ef","./src/game/appliances.js":"fff4d771e93b75d0","./src/game/seasonsigns.js":"829d6ddd392bac0d","./src/game/muscles.js":"066e14d04c5674e0","./src/game/adapt.js":"f9718a3d2071bc46","./src/game/erosion.js":"948de6027faece16","./src/game/gauges.js":"759d94e7bcdced93","./src/game/plantgroups.js":"990fef500464cbe7","./src/game/volcano.js":"7d62973b14fdd40f","./src/game/senses.js":"89cd28fe4b66228f","./src/game/river.js":"81a7940bbccdf0e5","./src/game/machines.js":"ae46bd3007a9fc44","./src/game/awake.js":"d0311fabb346413f","./src/game/statechange.js":"f1d7eac7cf90713a","./src/game/renew.js":"4025a9de0a8dca60","./src/game/earthlayers.js":"ce42bfd45af3d9cc","./src/game/skybodies.js":"5ba3c890e5775145","./src/game/bridges.js":"2ef7172844cbdeb6","./src/game/oceanzones.js":"6c6b20ffa5f05197","./src/game/orchestra.js":"dfcba9a4c7603897","./src/game/continents.js":"e6f02fa36ce23f9b","./src/game/organs.js":"461b0e4406c15c96","./src/game/earthwater.js":"e49f1cd25918e471","./src/game/energy.js":"afb31c8a9087d431","./src/game/skylayers.js":"552fa517b5f446d3","./src/game/oceans.js":"c9f566c96e2f4c85","./src/game/heatmove.js":"47a932b2bcb1563e","./src/game/storms.js":"63166ef266322205","./src/game/rainlayers.js":"b8e9c283c286c182","./src/game/wetlands.js":"904a0a6543571f5c","./src/game/reefs.js":"2ee3b02b9edacac6","./src/game/glaciers.js":"3700e13bcbcd61fd","./src/game/deserts.js":"e9b02cf711a75353","./src/game/fronts.js":"dc2e4100029ebc8f","./src/game/soillayers.js":"c31f61f2fea23c34","./src/game/plateedges.js":"50565f73a21cc258","./src/game/metamorph.js":"4c994afe6ccc2e45","./src/game/eclipses.js":"f93fc528e62f910d","./src/game/moonphases.js":"52f4f644042e69ad","./src/game/hardness.js":"b0fec698e6055fa0","./src/game/pollinate.js":"20c04c71aad3ab9a","./src/game/tides.js":"5566e414abf47cf2","./src/game/galaxies.js":"d27aea6e3010c990","./src/game/precip.js":"6f39bd21740443e9","./src/game/starcolours.js":"695749291ff7280b","./src/game/mountains.js":"722884a440a41be2","./src/game/roots.js":"67c0443b19ef20e8","./src/game/climate.js":"2dedc062fb8267bc","./src/game/weathering.js":"2df6d4631a240d46","./src/game/joints.js":"799ff5c8ea6376db","./src/game/meteors.js":"722549bd559d74b2","./src/game/biomes.js":"1930e767024de3d3","./src/game/quakewaves.js":"1936fc0e06792be1","./src/game/seamoves.js":"1605f4f6d2cc0e71","./src/game/bugparts.js":"22a9451591cc3282","./src/game/leverclass.js":"2e194da4b7c3e93f","./src/game/brainparts.js":"151e0ff530861d79","./src/game/sunlayers.js":"c5969a07d40eef2f","./src/game/animalcolours.js":"1854c405bda00261","./src/game/seriesparallel.js":"237e7c1ff8045057","./src/game/bloodcells.js":"7e6fb108a23539d0","./src/game/leaftypes.js":"e2f423ee7fdf3665","./src/game/moonfeatures.js":"658f0abff3ba907c","./src/game/skinlayers.js":"d5d88685b17b0a30","./src/game/lightpaths.js":"47f056a847f1676b","./src/game/plantlives.js":"4aa14fbc2be98a44","./src/game/cellkinds.js":"51d4931efa9368b4","./src/game/matter.js":"627be2e0db783f92","./src/game/energystores.js":"729aed7f40b11bf2","./src/game/boneshapes.js":"28fcdc947bb157d7","./src/game/soundmedia.js":"59f025c34e080135","./src/game/snow.js":"09e8ef6092a8dc34","./src/render/flakeart.js":"d04e29e003a86584","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"50407af87db3ec14","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"5cc82f15627bc2c5","./src/ui/terrarium.js":"31064f451bc9340a","./src/ui/shop.js":"d597684cef7bb9e2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"112c83854aa2013b","./src/ui/sky.js":"057515afaf5ae564","./src/ui/moondiary.js":"8ff7841b385031ab","./src/ui/today.js":"ef0263fefa8fc5da","./src/ui/notebook.js":"8ac8fb692c4f84e8","./src/ui/quiz.js":"bf6d7e47adb7689c","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"7c6296e44800f9cd","./fonts/fredoka-latin.woff2":"266a75c0ff77896b","./fonts/nunito-latin.woff2":"c40d9b505e94c1cf","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
