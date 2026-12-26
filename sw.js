/* Guin's Garden service worker - lets the game work with no internet. */
const CACHE = 'guins-garden-v1.246.0';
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
  './src/game/house.js', './src/game/cave.js', './src/game/beds.js', './src/game/lifecycle.js', './src/game/mothsheet.js', './src/game/underlogs.js', './src/game/beehotel.js', './src/game/dipping.js', './src/game/tracks.js', './src/game/rocks.js', './src/game/leaves.js', './src/game/twigs.js', './src/game/feederwatch.js', './src/game/icepond.js', './src/game/brush.js', './src/game/conefeeder.js', './src/game/owlprowl.js', './src/game/sledge.js', './src/game/winterbath.js', './src/game/snowdepth.js', './src/game/undersnow.js', './src/game/shadowstick.js', './src/game/nests.js', './src/game/seedtower.js', './src/game/treerings.js', './src/game/winterplans.js', './src/game/trailcam.js', './src/game/pellets.js', './src/game/lichens.js', './src/game/evergreens.js', './src/game/clouds.js', './src/game/galls.js', './src/game/feathers.js', './src/game/iceart.js', './src/game/stash.js', './src/game/compost.js', './src/game/beaks.js', './src/game/bark.js', './src/game/socks.js', './src/game/wind.js', './src/game/moss.js', './src/game/bean.js', './src/game/bottle.js', './src/game/prism.js', './src/game/compass.js', './src/game/band.js', './src/game/choice.js', './src/game/spores.js', './src/game/soil.js', './src/game/melt.js', './src/game/blubber.js', './src/game/cabbage.js', './src/game/layers.js', './src/game/balloon.js', './src/game/pendulum.js', './src/game/heli.js', './src/game/tele.js', './src/game/tub.js', './src/game/pepper.js', './src/game/chroma.js', './src/game/ramp.js', './src/game/bulb.js', './src/game/dissolve.js', './src/game/magnet.js', './src/game/soak.js', './src/game/torch.js', './src/game/mirror.js', './src/game/parts.js', './src/game/bugkey.js', './src/game/shaperace.js', './src/game/states.js', './src/game/circuits.js', './src/game/lever.js', './src/game/gears.js', './src/game/pulley.js', './src/game/changes.js', './src/game/animalgroups.js', './src/game/planets.js', './src/game/puppet.js', './src/game/washing.js', './src/game/symbols.js', './src/game/loudness.js', './src/game/separate.js', './src/game/watercycle.js', './src/game/skeleton.js', './src/game/fossil.js', './src/game/plantneeds.js', './src/game/wherelive.js', './src/game/living.js', './src/game/scales.js', './src/game/nature.js', './src/game/daynight.js', './src/game/materials.js', './src/game/brightness.js', './src/game/heartrate.js', './src/game/lifewheel.js', './src/game/seedtravel.js', './src/game/pushpull.js', './src/game/inherit.js', './src/game/newplants.js', './src/game/rocktypes.js', './src/game/bloodtrip.js', './src/game/lightsrc.js', './src/game/forcekind.js', './src/game/flowerdye.js', './src/game/shapechange.js', './src/game/cycles.js', './src/game/appliances.js', './src/game/seasonsigns.js', './src/game/muscles.js', './src/game/adapt.js', './src/game/erosion.js', './src/game/gauges.js', './src/game/plantgroups.js', './src/game/volcano.js', './src/game/senses.js', './src/game/river.js', './src/game/machines.js', './src/game/awake.js', './src/game/statechange.js', './src/game/renew.js', './src/game/earthlayers.js', './src/game/skybodies.js', './src/game/bridges.js', './src/game/oceanzones.js', './src/game/orchestra.js', './src/game/continents.js', './src/game/organs.js', './src/game/earthwater.js', './src/game/energy.js', './src/game/skylayers.js', './src/game/oceans.js', './src/game/heatmove.js', './src/game/storms.js', './src/game/rainlayers.js', './src/game/wetlands.js', './src/game/reefs.js', './src/game/glaciers.js', './src/game/deserts.js', './src/game/fronts.js', './src/game/soillayers.js', './src/game/plateedges.js', './src/game/metamorph.js', './src/game/eclipses.js', './src/game/moonphases.js', './src/game/hardness.js', './src/game/pollinate.js', './src/game/tides.js', './src/game/galaxies.js', './src/game/precip.js', './src/game/starcolours.js', './src/game/mountains.js', './src/game/roots.js', './src/game/climate.js', './src/game/weathering.js', './src/game/joints.js', './src/game/meteors.js', './src/game/biomes.js', './src/game/quakewaves.js', './src/game/seamoves.js', './src/game/bugparts.js', './src/game/leverclass.js', './src/game/brainparts.js', './src/game/sunlayers.js', './src/game/animalcolours.js', './src/game/seriesparallel.js', './src/game/bloodcells.js', './src/game/leaftypes.js', './src/game/moonfeatures.js', './src/game/skinlayers.js', './src/game/lightpaths.js', './src/game/plantlives.js', './src/game/cellkinds.js', './src/game/matter.js', './src/game/energystores.js', './src/game/boneshapes.js', './src/game/soundmedia.js', './src/game/eyeparts.js', './src/game/earparts.js', './src/game/volcanotypes.js', './src/game/fingerprints.js', './src/game/mirrorkinds.js', './src/game/tropisms.js', './src/game/triangles.js', './src/game/symmetry.js', './src/game/birdfeet.js', './src/game/mammalbabies.js', './src/game/angles.js', './src/game/solids.js', './src/game/linepairs.js', './src/game/fractions.js', './src/game/measures.js', './src/game/transforms.js', './src/game/polygons.js', './src/game/areas.js', './src/game/charts.js', './src/game/chances.js', './src/game/primes.js', './src/game/integers.js', './src/game/placevalue.js', './src/game/spacecraft.js', './src/game/patterns.js', './src/game/telescopes.js', './src/game/averages.js', './src/game/spectrum.js', './src/game/decimals.js', './src/game/microbes.js', './src/game/snow.js', './src/render/flakeart.js', './src/game/flakes.js', './src/ui/ui.js', './src/ui/fx-ui.js',
  './src/ui/book.js', './src/ui/terrarium.js', './src/ui/shop.js', './src/ui/charselect.js',
  './src/ui/homedecor.js', './src/ui/sky.js', './src/ui/moondiary.js', './src/ui/today.js', './src/ui/notebook.js', './src/ui/quiz.js', './src/game/sun.js', './src/game/favours.js', './src/main.js', './fonts/fredoka-latin.woff2', './fonts/nunito-latin.woff2',
  './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-512-maskable.png'
];

/* v1.92.1: what each file holds, as the first 16 hex digits of its SHA-256
   (tests/build.js writes this line), so an update only downloads the files
   that changed */
const HASHES = {"./":"8e65794d746a20ea","./index.html":"8e65794d746a20ea","./manifest.json":"0d6ef7d776efb047","./css/style.css":"f0b47a77a82fe639","./src/core/util.js":"3c0d3a14d2271bb0","./src/core/save.js":"99a90e020e728e40","./src/core/input.js":"20ef4f8132d71a35","./src/core/audio.js":"1e5295c79443d962","./src/core/music.js":"604bb076de45df20","./src/core/ambience.js":"ff13d1507452e8f8","./src/data/changelog.js":"8434344478fdb38d","./src/data/bugs.js":"057e17dce1606b57","./src/data/buggroups.js":"c8915b8c037c7fdd","./src/data/fish.js":"4f21e6a8cca0feb9","./src/data/animals.js":"f026f213f7e08f3d","./src/data/foodchain.js":"72bf22db0f68c5de","./src/data/fruit.js":"c2e4f4a8cbfee75c","./src/data/pickables.js":"fe67b2da96554a52","./src/data/beds.js":"dd3a3c0687551d8e","./src/data/lifecycle.js":"f175959cd1050cd9","./src/data/beehotel.js":"810585dfa5e0e3dc","./src/data/dipping.js":"e026df14e4914f95","./src/data/tracks.js":"3f13d5aebefff9b1","./src/data/rocks.js":"25fa88f26c4ad9a7","./src/data/leaves.js":"94aaffb530663654","./src/data/snowflakes.js":"3c01caa22d39fe56","./src/data/looks.js":"17bef4476e67926f","./src/data/homedecor.js":"923848fd11bbc188","./src/data/stars.js":"92ffa36fd06c2586","./src/data/sky.js":"e87132887bcc499f","./src/render/bugart.js":"ae947a5bd909dc51","./src/render/pondart.js":"c4d35ef62e4b7e2a","./src/render/trackart.js":"20695ef6e3e46c70","./src/render/rockart.js":"16f756c46ffd02b9","./src/render/leafart.js":"28bd314729013c46","./src/render/fishart.js":"b5a490a6a8647753","./src/render/animalart.js":"b9b688d4491d8520","./src/render/playerart.js":"76e44e6bb707f3ad","./src/render/propart.js":"f3c90118cf42912d","./src/render/decorart.js":"dd5b0bcc719962bd","./src/render/homeart.js":"9cdf6cbefc737ff1","./src/render/fruitart.js":"27dd28e97509b5d0","./src/render/flowerart.js":"d08fb305f7d65ca4","./src/render/plantart.js":"9321e6d3c30cd2d3","./src/render/pickdecor.js":"a6628cc918fb03dc","./src/render/dogparkart.js":"1130e0b119a8ca4d","./src/render/fx.js":"f7c7a7e4f1436f31","./src/render/yardart.js":"6d66d00ea49c7bbf","./src/render/polish.js":"87c5140c08ecf82a","./src/game/time.js":"ebb46fc5573f8559","./src/game/world.js":"721b383fdb04ea91","./src/game/player.js":"e92d8b54088ac3cb","./src/game/critters.js":"2d522e150cddaf90","./src/game/fishing.js":"65d697bae080515c","./src/game/friends.js":"6b77c3eaf4c8d544","./src/game/fetch.js":"016c32f7e2b5887c","./src/game/orchard.js":"6fdceb75f223e0f7","./src/game/yard.js":"f5a11d6900f1c42d","./src/game/house.js":"1bc31e71eca44647","./src/game/cave.js":"8141b94d0bcfb3fc","./src/game/beds.js":"91a28347b9d68bcc","./src/game/lifecycle.js":"1314fbf71958ff61","./src/game/mothsheet.js":"668da1287f799887","./src/game/underlogs.js":"b61e60657b77964f","./src/game/beehotel.js":"3616763eb667f9b7","./src/game/dipping.js":"da0bd1d145b46c74","./src/game/tracks.js":"a07c1f2f07daabb2","./src/game/rocks.js":"18c27bd931aa8064","./src/game/leaves.js":"4976691a54314d0a","./src/game/twigs.js":"347dd36bc83ba383","./src/game/feederwatch.js":"751478f84aac612f","./src/game/icepond.js":"b4d5531dd496191a","./src/game/brush.js":"f168eefe9383cbaf","./src/game/conefeeder.js":"07bac92f071b9972","./src/game/owlprowl.js":"d92b6f27dd9a5fc2","./src/game/sledge.js":"747c507a862a9609","./src/game/winterbath.js":"494ddde5efb63f84","./src/game/snowdepth.js":"a6a776b3ebaf6d76","./src/game/undersnow.js":"4265cd1fe70afa74","./src/game/shadowstick.js":"99a043491def2a37","./src/game/nests.js":"53f3f3474094a863","./src/game/seedtower.js":"202ba01b8167ebbb","./src/game/treerings.js":"7155421feeededdc","./src/game/winterplans.js":"b1835c95fe11fa3b","./src/game/trailcam.js":"6e76ab12f073bbdc","./src/game/pellets.js":"015ba8fdd05d51d1","./src/game/lichens.js":"ac49ceb2796eeb50","./src/game/evergreens.js":"5989e02ba2b6c344","./src/game/clouds.js":"6fdf02d1ac4ad53c","./src/game/galls.js":"c34892f7e2a22936","./src/game/feathers.js":"b3b4a38bade01120","./src/game/iceart.js":"f3f3477c9094561b","./src/game/stash.js":"c1856ea4d1d97363","./src/game/compost.js":"bbbb6d0163bfaeaf","./src/game/beaks.js":"a3b57eb141b9c4e4","./src/game/bark.js":"8aaffc1f46fe52f3","./src/game/socks.js":"89bbd94aeda9a6e8","./src/game/wind.js":"dbe0b3f93c9468a9","./src/game/moss.js":"b955dbe648ec2e93","./src/game/bean.js":"bdf2491327238414","./src/game/bottle.js":"400c5aace6cf16ef","./src/game/prism.js":"276d4f0d2e9a46ef","./src/game/compass.js":"1ec1eb05f2054c59","./src/game/band.js":"0224a6816f174696","./src/game/choice.js":"6314d5d4bf6e187c","./src/game/spores.js":"3678f13aef70169d","./src/game/soil.js":"308c4d6a75292b26","./src/game/melt.js":"60cae83d770a1e88","./src/game/blubber.js":"36a8f4f151bcf0d2","./src/game/cabbage.js":"67a6d7699dec977f","./src/game/layers.js":"5b8d20e2e96a0c3c","./src/game/balloon.js":"1d0bd6f949e13f77","./src/game/pendulum.js":"4ef0b420b945bff3","./src/game/heli.js":"175448d0304a40dd","./src/game/tele.js":"917c181a7d89e955","./src/game/tub.js":"583dec54d0836444","./src/game/pepper.js":"f08c1fc9774109d6","./src/game/chroma.js":"88fdbd7d0d4c50ea","./src/game/ramp.js":"4c8e741e229f9ef0","./src/game/bulb.js":"1436c5179b2cd812","./src/game/dissolve.js":"0fb32504fea548eb","./src/game/magnet.js":"ce03d2791db9ba7a","./src/game/soak.js":"0875a5132deec07d","./src/game/torch.js":"fa5f3a3aa5500e01","./src/game/mirror.js":"47392f2b08faf1f1","./src/game/parts.js":"7cea2b0fc679af82","./src/game/bugkey.js":"c4cc29627dbd4082","./src/game/shaperace.js":"feb0366c9e8c827b","./src/game/states.js":"988bf286f7be13e7","./src/game/circuits.js":"fe95ab54db21b797","./src/game/lever.js":"90a7dd58cdd500e4","./src/game/gears.js":"a803b5e6c218c18b","./src/game/pulley.js":"1719970a09b2d28f","./src/game/changes.js":"b78376e970a6009f","./src/game/animalgroups.js":"a55f105071fc31f8","./src/game/planets.js":"91e5b06ee5be632b","./src/game/puppet.js":"10b36fe51dad4e8e","./src/game/washing.js":"a4ded0a72e60f942","./src/game/symbols.js":"98e6cabe04188a12","./src/game/loudness.js":"8ff58f123c344afa","./src/game/separate.js":"1fe3b6b5bc8a3969","./src/game/watercycle.js":"b96ca07bddd1f5f8","./src/game/skeleton.js":"a11addd6297f43ee","./src/game/fossil.js":"689c0268d60a8ea5","./src/game/plantneeds.js":"7fab46c0ada65dba","./src/game/wherelive.js":"e60a34256af6b685","./src/game/living.js":"0d9a473d1e6ef191","./src/game/scales.js":"5fea26c44313aeb2","./src/game/nature.js":"fadc1b55a1dd3ad4","./src/game/daynight.js":"2fd7643c53a6c55b","./src/game/materials.js":"a732cc99ebc36931","./src/game/brightness.js":"dee240282c27c4e0","./src/game/heartrate.js":"7fc22aa651cd3e40","./src/game/lifewheel.js":"a63bad610bb78a72","./src/game/seedtravel.js":"12f9588cd60b616e","./src/game/pushpull.js":"1ce18df8f5218fd8","./src/game/inherit.js":"9d812e7ea85519d0","./src/game/newplants.js":"506cf9fd19144ea5","./src/game/rocktypes.js":"bf09fa920729b665","./src/game/bloodtrip.js":"785aec6984df4de6","./src/game/lightsrc.js":"5a3fd28d63bbb6cf","./src/game/forcekind.js":"62a674d24c6971ba","./src/game/flowerdye.js":"e46d6b0199071316","./src/game/shapechange.js":"85ff80936a3db370","./src/game/cycles.js":"99211cbe431d4fd6","./src/game/appliances.js":"dafa080af672a785","./src/game/seasonsigns.js":"032900afac00b8b9","./src/game/muscles.js":"7eb64a9fc382a669","./src/game/adapt.js":"b8fd71c1da12d600","./src/game/erosion.js":"d06540ac58ff2d1e","./src/game/gauges.js":"63f5b5133b388a3f","./src/game/plantgroups.js":"53b4a6d375f24881","./src/game/volcano.js":"af44b5143ffe66db","./src/game/senses.js":"68f9ebfba928c719","./src/game/river.js":"b60b19df50a71800","./src/game/machines.js":"2890fa949bd10e80","./src/game/awake.js":"398708cbfc399b35","./src/game/statechange.js":"869d0984fa56c78a","./src/game/renew.js":"2efed6a725365c7c","./src/game/earthlayers.js":"b5effb97c8759eee","./src/game/skybodies.js":"35f3619f4b6a525d","./src/game/bridges.js":"3bd002eebd13b792","./src/game/oceanzones.js":"0da90fac6a9870fd","./src/game/orchestra.js":"96962db70d456c33","./src/game/continents.js":"bd567925c2f7bb82","./src/game/organs.js":"003bc3745fd9081e","./src/game/earthwater.js":"f42ca32c9a25db13","./src/game/energy.js":"635ae13abbbefb81","./src/game/skylayers.js":"92dd2e4aee912e4a","./src/game/oceans.js":"259f4811452ba6d9","./src/game/heatmove.js":"9e5de92af4c40bb7","./src/game/storms.js":"40b0350ed4291c6c","./src/game/rainlayers.js":"e52f6e58963c1837","./src/game/wetlands.js":"83f3659deaf59667","./src/game/reefs.js":"38121086d381a88e","./src/game/glaciers.js":"70750c39d37779e4","./src/game/deserts.js":"3e80d7b6add813ac","./src/game/fronts.js":"4d543a53965fb597","./src/game/soillayers.js":"34b63114b3910021","./src/game/plateedges.js":"3be9aaf91ecde63c","./src/game/metamorph.js":"5456dd6dce52e3ee","./src/game/eclipses.js":"0bb56230328f3637","./src/game/moonphases.js":"6d3a9c8e5dbac534","./src/game/hardness.js":"deda766e3c9fa063","./src/game/pollinate.js":"3483bda8e30eb09d","./src/game/tides.js":"5fa76fc3169f98d3","./src/game/galaxies.js":"d864cc995af0f21d","./src/game/precip.js":"b06cab3cc4724d7a","./src/game/starcolours.js":"f58d2845e89e306c","./src/game/mountains.js":"778d3d9d16faf86b","./src/game/roots.js":"1fad788eaf00c9f8","./src/game/climate.js":"8be193f8f2e410e8","./src/game/weathering.js":"44db21d9efa4b549","./src/game/joints.js":"7779e1a2de57cf38","./src/game/meteors.js":"2e92d68bfe436fb5","./src/game/biomes.js":"b3b570cdba989e99","./src/game/quakewaves.js":"0b83005d49eff95a","./src/game/seamoves.js":"57d826ab820249f3","./src/game/bugparts.js":"a8d835504fcf65d6","./src/game/leverclass.js":"a6ae8c1bc8a92272","./src/game/brainparts.js":"d4106331879e05df","./src/game/sunlayers.js":"d0ff25ea7cae2f50","./src/game/animalcolours.js":"5dcac86543f3fd98","./src/game/seriesparallel.js":"888b735df6430fb8","./src/game/bloodcells.js":"bd1a042e757d4bb9","./src/game/leaftypes.js":"13b9155ffa28ad72","./src/game/moonfeatures.js":"83bbb05a6ab9b14f","./src/game/skinlayers.js":"2183c9ffc315282f","./src/game/lightpaths.js":"0526883b8b9ff576","./src/game/plantlives.js":"cb1772a93b8739a8","./src/game/cellkinds.js":"514435cb5a315fdd","./src/game/matter.js":"627ba725c491e186","./src/game/energystores.js":"a0e749e7653a9386","./src/game/boneshapes.js":"10c8d897fd9066c7","./src/game/soundmedia.js":"3f34d6bcf39ec10a","./src/game/eyeparts.js":"d5dd08b190211f77","./src/game/earparts.js":"1914a21c8930ac0f","./src/game/volcanotypes.js":"1818800569bf4360","./src/game/fingerprints.js":"6a7510846be45c1c","./src/game/mirrorkinds.js":"0edac9365f081e5f","./src/game/tropisms.js":"2b333d9aaf4dae3a","./src/game/triangles.js":"0d4cae8e1c893fc1","./src/game/symmetry.js":"01d4780034724d88","./src/game/birdfeet.js":"03496d8893c50f4f","./src/game/mammalbabies.js":"b9cc02c06c61ffb9","./src/game/angles.js":"dec37caded200a9b","./src/game/solids.js":"85f045f68ba4818b","./src/game/linepairs.js":"d8ce0fc81367947f","./src/game/fractions.js":"c7d05e8a8acaa9c2","./src/game/measures.js":"003cd4671183c239","./src/game/transforms.js":"f0eedf34790184b0","./src/game/polygons.js":"ef382640be7f6456","./src/game/areas.js":"8fb92ab04fde9b37","./src/game/charts.js":"32ee69d92e634482","./src/game/chances.js":"32ad4d346f3813c1","./src/game/primes.js":"e4559d7087ce3bdb","./src/game/integers.js":"0927984f1b7575b4","./src/game/placevalue.js":"614a9ca08104ff4c","./src/game/spacecraft.js":"ba2da4c4de71af64","./src/game/patterns.js":"f27e0dac2720e9f2","./src/game/telescopes.js":"dc98a474d9d351df","./src/game/averages.js":"7e6d2c45ff11bc51","./src/game/spectrum.js":"45bf3f6567ece2ed","./src/game/decimals.js":"4a13c1be77281333","./src/game/microbes.js":"8b98e633b3959741","./src/game/snow.js":"09e8ef6092a8dc34","./src/render/flakeart.js":"d04e29e003a86584","./src/game/flakes.js":"d2b969bdf9376ec3","./src/ui/ui.js":"4ecc663529ff40d9","./src/ui/fx-ui.js":"8b39dab2894caef7","./src/ui/book.js":"5cc82f15627bc2c5","./src/ui/terrarium.js":"31064f451bc9340a","./src/ui/shop.js":"d597684cef7bb9e2","./src/ui/charselect.js":"8ad156cc9ea036b9","./src/ui/homedecor.js":"112c83854aa2013b","./src/ui/sky.js":"057515afaf5ae564","./src/ui/moondiary.js":"7d440eff1a7e229a","./src/ui/today.js":"ef0263fefa8fc5da","./src/ui/notebook.js":"9fab765ed339d204","./src/ui/quiz.js":"21cecacb555ef915","./src/game/sun.js":"30dce639c8998737","./src/game/favours.js":"8ea3daecfbc4aa9f","./src/main.js":"3f80a940757633a1","./fonts/fredoka-latin.woff2":"266a75c0ff77896b","./fonts/nunito-latin.woff2":"c40d9b505e94c1cf","./icons/icon-192.png":"172a2d2788b490bf","./icons/icon-512.png":"ce201868ab7aacf2","./icons/icon-512-maskable.png":"91cafc7fb82a6a1f"};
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
