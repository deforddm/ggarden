/* Guin's Garden - v1.28: from egg to butterfly, in her own garden beds.

   When a monarch visits her flowering showy milkweed, or a cabbage white
   visits her nasturtiums, it may lay an egg there. The egg hatches, the
   caterpillar eats and grows, it makes a chrysalis, and if she is there to
   watch, the butterfly comes out, dries its wings and flies off.

   The game runs it fast: about half an hour of play from egg to wings. The
   real times are given with each stage. Every fact here was checked: the
   USDA Forest Service, Monarch Watch, the University of Maryland Extension,
   Arizona State University's Ask A Biologist, the National Park Service, the
   Missouri Department of Conservation, Montreal's Espace pour la vie, the
   University of Florida (EDIS) and NC State Extension. */
(function (GG) {
  'use strict';

  /* `mins` is game minutes in that stage (a game day is 1440 minutes, twelve
     real minutes). `real` is how long it really takes. `news` is told to her
     when the stage begins. The last stage, `ready`, waits for her to come and
     watch. */
  GG.LIFE_KINDS = {
    monarch: {
      bug: 'monarch', plant: 'showy_milkweed', name: 'monarch',
      stages: [
        { id: 'egg', mins: 600, step: 0, title: 'Egg', real: 'about 4 days',
          news: 'A monarch laid a tiny egg under a leaf of your milkweed! Tap the bed to look.',
          facts: ['A monarch egg is cream-coloured and about the size of a pinhead.',
            'A mother monarch usually lays just one egg on each plant, under a leaf near the top.'] },
        { id: 'cat', mins: 1680, step: 1, title: 'Caterpillar', real: 'about 2 weeks',
          news: 'Your monarch egg hatched! The tiny caterpillar’s first meal is its own eggshell. Then it eats milkweed leaves.',
          facts: ['Monarch caterpillars are white with black and yellow bands. The long black feelers at the front and the short ones at the back are not antennae.',
            'It sheds its skin as it grows. By the end it is over 20 times longer and about 2,700 times heavier than when it hatched!'] },
        { id: 'hang', mins: 150, step: 1, title: 'Hanging in a J', real: 'about a day',
          news: 'Your caterpillar is fully grown! It spun a silk pad and is hanging upside down in a J.',
          facts: ['It hangs in a J for about a day. Then it sheds its skin one last time, and underneath is the chrysalis.'] },
        { id: 'chrys', mins: 1440, step: 2, title: 'Chrysalis', real: '8 to 15 days',
          news: 'Your caterpillar made a jade green chrysalis with gold dots!',
          facts: ['Inside, most of the caterpillar melts into mush, and little groups of special cells build the butterfly from it.',
            'The gold dots have no gold colour in them at all. They shine because light bounces off thin layers in the skin.'] },
        { id: 'ready', mins: 0, step: 2, title: 'Nearly ready', real: 'a day or two',
          news: 'You can see orange and black wings through your chrysalis! It will come out soon. Stay and watch.',
          facts: ['A day or two before it comes out, you can see the orange, black and white wings through the clear case.'] }
      ],
      out: [
        [0, 'Your monarch is coming out of its chrysalis! Watch!'],
        [4, 'Its wings start out small and crumpled. It pumps fluid from its body into them to stretch them out.'],
        [11, 'Now it hangs still while its wings dry and harden. In real life that takes an hour or more.'],
        [24, 'Your monarch is flying! You raised it from a tiny egg. Catch it, or wave goodbye.']
      ]
    },
    cabbage_white: {
      bug: 'cabbage_white', plant: 'nasturtium', name: 'cabbage white',
      stages: [
        { id: 'egg', mins: 600, step: 0, title: 'Egg', real: 'about a week',
          news: 'A cabbage white laid a tiny egg on your nasturtium! Tap the bed to look.',
          facts: ['Cabbage white eggs are pale yellow and shaped like a tiny bullet. Each one stands up on the leaf by itself.'] },
        { id: 'cat', mins: 1680, step: 1, title: 'Caterpillar', real: 'about 2 weeks',
          news: 'Your cabbage white egg hatched into a tiny, velvety green caterpillar!',
          facts: ['It has a thin yellow stripe down its back, and it grows to just over an inch long.',
            'Gardeners call it the imported cabbageworm. It eats cabbage, broccoli and kale too, and people first saw it in North America in 1860.'] },
        { id: 'hang', mins: 150, step: 1, title: 'Tying on', real: '',
          news: 'Your caterpillar is fully grown! It is tying itself on with a loop of silk.',
          facts: ['It glues its tail to a pad of silk, and a loop of silk around its chest holds it like a seat belt.'] },
        { id: 'chrys', mins: 1440, step: 2, title: 'Chrysalis', real: 'a week or two',
          news: 'Your caterpillar made a pointy chrysalis, held on by its silk loop!',
          facts: ['A cabbage white chrysalis can be green, grey or brown.',
            'Some spend the whole winter as a chrysalis and come out in the spring.'] },
        { id: 'ready', mins: 0, step: 2, title: 'Nearly ready', real: '',
          news: 'Your cabbage white chrysalis is nearly ready to open. Stay close and watch!',
          facts: ['It will come out very soon. Stay close and watch!'] }
      ],
      out: [
        [0, 'Your cabbage white is coming out of its chrysalis! Watch!'],
        [4, 'Its wings start out small and crumpled. It pumps fluid from its body into them to stretch them out.'],
        [11, 'Now it hangs still while its wings dry and harden. In real life that takes an hour or more.'],
        [24, 'Your cabbage white is flying! You raised it from a tiny egg. Catch it, or wave goodbye.']
      ]
    }
  };
  GG.LIFE_STEPS = ['Egg', 'Caterpillar', 'Chrysalis', 'Butterfly'];
  /* which kind starts on which plant */
  GG.LIFE_BY_PLANT = {};
  Object.keys(GG.LIFE_KINDS).forEach(function (k) {
    var K = GG.LIFE_KINDS[k];
    K.id = k;
    K.byId = {};
    K.stages.forEach(function (s, n) { s.n = n; K.byId[s.id] = s; });
    GG.LIFE_BY_PLANT[K.plant] = K;
  });
})(window.GG = window.GG || {});
