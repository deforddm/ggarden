/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.224.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/awake.js', './src/game/statechange.js', './src/game/renew.js', './src/game/earthlayers.js', './src/game/skybodies.js', './src/game/bridges.js', './src/game/oceanzones.js', './src/game/orchestra.js', './src/game/continents.js', './src/game/organs.js', './src/game/earthwater.js', './src/game/energy.js', './src/game/skylayers.js', './src/game/oceans.js', './src/game/heatmove.js', './src/game/storms.js', './src/game/rainlayers.js', './src/game/wetlands.js', './src/game/reefs.js', './src/game/glaciers.js', './src/game/deserts.js', './src/game/fronts.js', './src/game/soillayers.js', './src/game/plateedges.js', './src/game/metamorph.js', './src/game/eclipses.js', './src/game/moonphases.js', './src/game/hardness.js', './src/game/pollinate.js', './src/game/tides.js', './src/game/galaxies.js', './src/game/precip.js', './src/game/starcolours.js', './src/game/mountains.js', './src/game/roots.js', './src/game/climate.js', './src/game/weathering.js', './src/game/joints.js', './src/game/meteors.js', './src/game/biomes.js', './src/game/quakewaves.js', './src/game/seamoves.js', './src/game/bugparts.js', './src/game/leverclass.js', './src/game/brainparts.js', './src/game/sunlayers.js', './src/game/animalcolours.js', './src/game/seriesparallel.js', './src/game/bloodcells.js', './src/game/leaftypes.js', './src/game/moonfeatures.js', './src/game/skinlayers.js', './src/game/lightpaths.js', './src/game/plantlives.js', './src/game/cellkinds.js', './src/game/matter.js', './src/game/energystores.js', './src/game/boneshapes.js', './src/game/soundmedia.js', './src/game/eyeparts.js', './src/game/earparts.js', './src/game/volcanotypes.js', './src/game/fingerprints.js', './src/game/mirrorkinds.js', './src/game/tropisms.js', './src/game/triangles.js', './src/game/symmetry.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"184acca38431d7b4","./index.html":"184acca38431d7b4","./manifest.json":"0d6ef7d776efb047","./css/style.css":"3173b01a318b5e40","./src/core/util.js":"3ebc5e98d8e7a46e","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"6585ba23acef2f94","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"e026df14e4914f95","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"d2d6852b17c6b46e","./src/render/pondart.js":"dfbbc28a14c52084","./src/render/trackart.js":"0fed0e497d46dcc1","./src/render/rockart.js":"16f756c46ffd02b9","./src/render/leafart.js":"28bd314729013c46","./src/render/fishart.js":"538b8e3fa4fba931","./src/render/animalart.js":"b9340a5fb15cc76e","./src/render/playerart.js":"76e44e6bb707f3ad","./src/render/propart.js":"16c9e85bf5f49ee3","./src/render/decorart.js":"97372fef14a85ba8","./src/render/homeart.js":"b351a8ad1654403b","./src/render/fruitart.js":"b7d5dc16f386cd20","./src/render/flowerart.js":"df0e4c2fbebaf30b","./src/render/plantart.js":"cc8509ec25e4bd12","./src/render/pickdecor.js":"b5e49c78bb378457","./src/render/dogparkart.js":"603e7caa7c75c8b6","./src/render/fx.js":"f7c7a7e4f1436f31","./src/render/yardart.js":"6d66d00ea49c7bbf","./src/render/polish.js":"87c5140c08ecf82a","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"721b383fdb04ea91","./src/game/player.js":"e92d8b54088ac3cb","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"65d697bae080515c","./src/game/friends.js":"6b77c3eaf4c8d544","./src/game/fetch.js":"016c32f7e2b5887c","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"1bc31e71eca44647","./src/game/cave.js":"8141b94d0bcfb3fc","./src/game/beds.js":"4bfe30b656f3a53d","./src/game/lifecycle.js":"d4886c3c0791af43","./src/game/mothsheet.js":"059bc9841d463390","./src/game/underlogs.js":"b61e60657b77964f","./src/game/beehotel.js":"32be0fda96434e53","./src/game/dipping.js":"1994fe446c2229dc","./src/game/tracks.js":"79a1c0a3977884eb","./src/game/rocks.js":"0a08f95faac2992e","./src/game/leaves.js":"31e15430d53ae071","./src/game/twigs.js":"338cab51251f5a38","./src/game/feederwatch.js":"751478f84aac612f","./src/game/icepond.js":"b4d5531dd496191a","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"07bac92f071b9972","./src/game/owlprowl.js":"d92b6f27dd9a5fc2","./src/game/sledge.js":"3a92b11c96a1cae5","./src/game/winterbath.js":"494ddde5efb63f84","./src/game/snowdepth.js":"a6a776b3ebaf6d76","./src/game/undersnow.js":"4265cd1fe70afa74","./src/game/shadowstick.js":"07a7ccee2ca92bd1","./src/game/nests.js":"b0b4da303a98bbc6","./src/game/seedtower.js":"7963c51c2c3db7d4","./src/game/treerings.js":"572fc034200c2a84","./src/game/winterplans.js":"9cee89869cbcfb4b","./src/game/trailcam.js":"b753b738a9ff4880","./src/game/pellets.js":"c93b363741b0e7cc","./src/game/lichens.js":"66315588bbb0c338","./src/game/evergreens.js":"ad42f2d360dbe55a","./src/game/clouds.js":"302b0d322b0d4dbf","./src/game/galls.js":"b026dd15c1d7b624","./src/game/feathers.js":"9ae2659874919586","./src/game/iceart.js":"d90ea015f952e455","./src/game/stash.js":"e63b96f55ba53cf8","./src/game/compost.js":"9058ae17546c2f00","./src/game/beaks.js":"b3fbeb811aad2bdf","./src/game/bark.js":"e596e15695e319b6","./src/game/socks.js":"4c2c89faabaa0a07","./src/game/wind.js":"7c733de2ddcc4250","./src/game/moss.js":"c62964c2be9ab6dd","./src/game/bean.js":"13a7cbe6d59fbd6a","./src/game/bottle.js":"fa11d1df4bf1d7b4","./src/game/prism.js":"e5b7b5493a536b66","./src/game/compass.js":"c26249e4dda8b177","./src/game/band.js":"a9e78a14274e70f6","./src/game/choice.js":"bbd49403fcdcd12f","./src/game/spores.js":"24f36e05fa58c1d1","./src/game/soil.js":"0b6c5784cde1f177","./src/game/melt.js":"9e6242a866338938","./src/game/blubber.js":"96c0edd191fd8a8d","./src/game/cabbage.js":"c416d2c4e8eb7775","./src/game/layers.js":"1ef8584ec6eb86b4","./src/game/balloon.js":"ffe6947acbc9d9e5","./src/game/pendulum.js":"afe17e7932aec8a6","./src/game/heli.js":"9aafafa58da89890","./src/game/tele.js":"1b63a7ab685b298d","./src/game/tub.js":"68574da9cbcf2cad","./src/game/pepper.js":"f08c1fc9774109d6","./src/game/chroma.js":"409ce6fb043ff4ef","./src/game/ramp.js":"246dbb2089d167db","./src/game/bulb.js":"10c9e483496a380d","./src/game/dissolve.js":"628a0aa5cc1e6880","./src/game/magnet.js":"caafe351fe99bf1e","./src/game/soak.js":"251d16f7c7c5a5b6","./src/game/torch.js":"19804b06262a4e49","./src/game/mirror.js":"3064f19f8571c33d","./src/game/parts.js":"a623c003b4fbbf22","./src/game/bugkey.js":"8e74ee443c514b21","./src/game/shaperace.js":"8c00d1b096fd62df","./src/game/states.js":"300ae3bc2e05d504","./src/game/circuits.js":"977965994b2fb8f7","./src/game/lever.js":"689df5738ee94976","./src/game/gears.js":"a803b5e6c218c18b","./src/game/pulley.js":"1719970a09b2d28f","./src/game/changes.js":"a9df4814a4df2ad0","./src/game/animalgroups.js":"fdc6eabca981cb11","./src/game/planets.js":"e2e69062e3459f77","./src/game/puppet.js":"a52e1338e9394cbc","./src/game/washing.js":"8105f95522eb887c","./src/game/symbols.js":"3b8fda3902b85c5f","./src/game/loudness.js":"efdf6ed8ad4f483c","./src/game/separate.js":"8550dccce83ba0b7","./src/game/watercycle.js":"d95a894052755ba6","./src/game/skeleton.js":"a11addd6297f43ee","./src/game/fossil.js":"689c0268d60a8ea5","./src/game/plantneeds.js":"7fab46c0ada65dba","./src/game/wherelive.js":"e60a34256af6b685","./src/game/living.js":"0d9a473d1e6ef191","./src/game/scales.js":"5fea26c44313aeb2","./src/game/nature.js":"fadc1b55a1dd3ad4","./src/game/daynight.js":"2fd7643c53a6c55b","./src/game/materials.js":"a732cc99ebc36931","./src/game/brightness.js":"dee240282c27c4e0","./src/game/heartrate.js":"7fc22aa651cd3e40","./src/game/lifewheel.js":"a63bad610bb78a72","./src/game/seedtravel.js":"12f9588cd60b616e","./src/game/pushpull.js":"1ce18df8f5218fd8","./src/game/inherit.js":"9d812e7ea85519d0","./src/game/newplants.js":"506cf9fd19144ea5","./src/game/rocktypes.js":"bf09fa920729b665","./src/game/bloodtrip.js":"785aec6984df4de6","./src/game/lightsrc.js":"5a3fd28d63bbb6cf","./src/game/forcekind.js":"62a674d24c6971ba","./src/game/flowerdye.js":"e46d6b0199071316","./src/game/shapechange.js":"85ff80936a3db370","./src/game/cycles.js":"99211cbe431d4fd6","./src/game/appliances.js":"dafa080af672a785","./src/game/seasonsigns.js":"cd8f721630e13b98","./src/game/muscles.js":"7eb64a9fc382a669","./src/game/adapt.js":"1ce25612e1456d18","./src/game/erosion.js":"7eb2ce73b7e25eed","./src/game/gauges.js":"5e8b4e6ae8ebe85d","./src/game/plantgroups.js":"462cb353dee650c2","./src/game/volcano.js":"04e67f30f0f0da77","./src/game/senses.js":"ff58b1b4ace82e37","./src/game/river.js":"950c31833e4d1317","./src/game/machines.js":"2890fa949bd10e80","./src/game/awake.js":"efb4a419c472ab9b","./src/game/statechange.js":"2f2c02018247054d","./src/game/renew.js":"74b47eb8c211d93a","./src/game/earthlayers.js":"b31393507ad44f48","./src/game/skybodies.js":"6eb790c1260d66fd","./src/game/bridges.js":"3bd002eebd13b792","./src/game/oceanzones.js":"a7c3381ea789a51f","./src/game/orchestra.js":"96962db70d456c33","./src/game/continents.js":"bd567925c2f7bb82","./src/game/organs.js":"003bc3745fd9081e","./src/game/earthwater.js":"f42ca32c9a25db13","./src/game/energy.js":"635ae13abbbefb81","./src/game/skylayers.js":"92dd2e4aee912e4a","./src/game/oceans.js":"259f4811452ba6d9","./src/game/heatmove.js":"9e5de92af4c40bb7","./src/game/storms.js":"40b0350ed4291c6c","./src/game/rainlayers.js":"e52f6e58963c1837","./src/game/wetlands.js":"83f3659deaf59667","./src/game/reefs.js":"38121086d381a88e","./src/game/glaciers.js":"70750c39d37779e4","./src/game/deserts.js":"3e80d7b6add813ac","./src/game/fronts.js":"4d543a53965fb597","./src/game/soillayers.js":"42b3a93f6aa23269","./src/game/plateedges.js":"3be9aaf91ecde63c","./src/game/metamorph.js":"5456dd6dce52e3ee","./src/game/eclipses.js":"0bb56230328f3637","./src/game/moonphases.js":"6d3a9c8e5dbac534","./src/game/hardness.js":"deda766e3c9fa063","./src/game/pollinate.js":"3483bda8e30eb09d","./src/game/tides.js":"5fa76fc3169f98d3","./src/game/galaxies.js":"124bb90fd1ea8e0b","./src/game/precip.js":"b06cab3cc4724d7a","./src/game/starcolours.js":"07c2a5a4299524f9","./src/game/mountains.js":"d959a85a69f16cb0","./src/game/roots.js":"6865fc7526f284f7","./src/game/climate.js":"c1f3d2db252c4f38","./src/game/weathering.js":"bed36158baef80e6","./src/game/joints.js":"7779e1a2de57cf38","./src/game/meteors.js":"2e92d68bfe436fb5","./src/game/biomes.js":"b3b570cdba989e99","./src/game/quakewaves.js":"0b83005d49eff95a","./src/game/seamoves.js":"57d826ab820249f3","./src/game/bugparts.js":"a8d835504fcf65d6","./src/game/leverclass.js":"a6ae8c1bc8a92272","./src/game/brainparts.js":"d4106331879e05df","./src/game/sunlayers.js":"d0ff25ea7cae2f50","./src/game/animalcolours.js":"5dcac86543f3fd98","./src/game/seriesparallel.js":"888b735df6430fb8","./src/game/bloodcells.js":"bd1a042e757d4bb9","./src/game/leaftypes.js":"13b9155ffa28ad72","./src/game/moonfeatures.js":"83bbb05a6ab9b14f","./src/game/skinlayers.js":"2183c9ffc315282f","./src/game/lightpaths.js":"0526883b8b9ff576","./src/game/plantlives.js":"cb1772a93b8739a8","./src/game/cellkinds.js":"514435cb5a315fdd","./src/game/matter.js":"627ba725c491e186","./src/game/energystores.js":"a0e749e7653a9386","./src/game/boneshapes.js":"10c8d897fd9066c7","./src/game/soundmedia.js":"3f34d6bcf39ec10a","./src/game/eyeparts.js":"d5dd08b190211f77","./src/game/earparts.js":"1914a21c8930ac0f","./src/game/volcanotypes.js":"1818800569bf4360","./src/game/fingerprints.js":"6a7510846be45c1c","./src/game/mirrorkinds.js":"0edac9365f081e5f","./src/game/tropisms.js":"2b333d9aaf4dae3a","./src/game/triangles.js":"0d4cae8e1c893fc1","./src/game/symmetry.js":"3e145cd6b366712b","./src/game/snow.js":"09e8ef6092a8dc34","./src/render/flakeart.js":"d04e29e003a86584","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"69ec60284f6f0811","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"5cc82f15627bc2c5","./src/ui/terrarium.js":"31064f451bc9340a","./src/ui/shop.js":"d597684cef7bb9e2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"112c83854aa2013b","./src/ui/sky.js":"057515afaf5ae564","./src/ui/moondiary.js":"592d891aeec573e5","./src/ui/today.js":"ef0263fefa8fc5da","./src/ui/notebook.js":"febe7c20ba75ed5d","./src/ui/quiz.js":"bf6d7e47adb7689c","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"7c6296e44800f9cd","./fonts/fredoka-latin.woff2":"266a75c0ff77896b","./fonts/nunito-latin.woff2":"c40d9b505e94c1cf","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
