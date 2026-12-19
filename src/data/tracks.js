/* Guin's Garden - v1.32: animal tracks.

   Who walked here? Each kind of track below is a real animal from her
   Friends Book, with what really tells its tracks apart. Every fact was
   checked against tracking guides from state wildlife departments and
   universities (Missouri Dept. of Conservation, Maryland DNR, Washington
   State University, New Mexico State University, North Dakota Game and
   Fish, the National Wildlife Federation, BioKIDS at the University of
   Michigan, Audubon, the North American Bear Center).

   v1.37: winter, for the animals that sleep through it, so their tracks do
   not turn up from December to February. Sources: Washington Department of
   Fish and Wildlife (black bear handout: "All black bears hibernate in some
   form"; its spring news that bears "emerge from winter dens"; its common
   gartersnake page: at low elevations "activity starts in March and
   continues into early November", at "terrestrial overwintering sites"),
   and Carleton College's Cowling Arboretum (painted turtles spend "a long
   winter beneath the ice").

   credit: which Friends Book pages it fills in.
   tell:   what gives it away, shown when she picks the wrong animal.
   size:   how big the print really is, in words (only when a guide gave it).
   front, hind: how long each print is drawn, in inches.
   gait:   how the prints are laid out on the ground (see trackart.js).
   alike:  the animals whose tracks are most easily mixed up with it. */
(function (GG) {
  'use strict';

  GG.TRACKS = {
    raccoon: {
      name: 'Raccoon', credit: ['raccoon'], show: 'raccoon',
      size: 'Front print about 2½ to 3 inches long, back print about 3¾ to 4 inches.',
      tell: 'Five long, thin toes, like little fingers. The front print looks like a tiny hand.',
      front: 2.75, hind: 3.9, gait: 'paired', alike: ['river_otter', 'black_bear', 'cat'],
      facts: [
        'Raccoon prints usually come in pairs: each back foot lands beside the opposite front foot.',
        'About two thirds of the part of a raccoon’s brain that takes in its senses is busy with touch, so its front paws feel everything.',
        'Raccoons feel about underwater for food near the shore, which is why their little hand prints turn up in the mud by water.'
      ]
    },
    red_fox: {
      name: 'Red Fox', credit: ['red_fox'], show: 'red_fox',
      size: 'Front print about 2 to 2¼ inches long.',
      tell: 'Four toes with small claw marks, a small heel pad, and the prints in an almost straight line.',
      front: 2.1, hind: 2.0, gait: 'line', alike: ['dog', 'cat'],
      facts: [
        'A trotting fox puts each back foot down right in the print of its front foot, so its tracks make a neat, nearly straight line.',
        'The fur on the bottom of a fox’s feet often makes its prints look a little blurry.',
        'Its small heel pad has just one bump along the front edge.'
      ]
    },
    dog: {
      name: 'Dog', credit: [], family: 'dog', show: 'labrador',
      size: 'About 2¼ to 4 inches long, depending on the dog.',
      tell: 'Four toes with claw marks and a big heel pad. You can draw an X in the gap between the toes and the heel pad.',
      front: 3.1, hind: 2.8, gait: 'walk', alike: ['red_fox', 'cat'],
      facts: [
        'A dog’s claws do not pull back into its paws, so claw marks usually show in its tracks.',
        'Dog prints are oval, longer than they are wide. The heel pad has one bump along its front edge.',
        'Try drawing an X between the toes and the heel pad. In a dog’s print, the lines of the X fit in the gap.'
      ]
    },
    cat: {
      name: 'House Cat', credit: ['tabby', 'calico', 'siamese', 'maine_coon'], show: 'tabby',
      size: 'About 1⅛ inches long, and hardly ever more than 1½ inches.',
      tell: 'Four round toes, no claw marks, and a big heel pad. The print is wider than it is long.',
      front: 1.3, hind: 1.25, gait: 'line', alike: ['dog', 'red_fox'],
      facts: [
        'Cats pull their claws in as they walk, so their prints have no claw marks.',
        'A cat’s heel pad has two bumps along its front edge and three along the back.',
        'One toe leads a little ahead of the others, and the front print is usually wider than it is long.'
      ]
    },
    mule_deer: {
      name: 'Mule Deer', credit: ['mule_deer'], show: 'mule_deer',
      size: 'Front print about 2¼ to 4 inches long.',
      tell: 'A heart shape made of two halves. The pointed end shows which way it was going.',
      front: 3.0, hind: 2.8, gait: 'walk', alike: ['moose', 'horse'],
      facts: [
        'A deer has four toes on each foot but walks on just two of them. They make the two halves of the heart.',
        'The two little dots behind the heart are dewclaws. They show in soft mud, or when the deer runs.',
        'Mule deer can spring along with all four feet off the ground at once. This bouncing run is called stotting.'
      ]
    },
    moose: {
      name: 'Moose', credit: ['moose'], show: 'moose',
      size: 'Front print about 4½ to 7 inches long.',
      tell: 'The same heart shape as a deer’s, but much bigger.',
      front: 5.6, hind: 5.2, gait: 'walk', alike: ['mule_deer', 'horse'],
      facts: [
        'Moose tracks look like deer tracks, only much bigger.',
        'In soft ground the dewclaws often show too, as two marks behind the hoof.'
      ]
    },
    black_bear: {
      name: 'Black Bear', credit: ['black_bear'], show: 'black_bear',
      size: 'Back print about 7 inches long.',
      tell: 'Five toes and a wide pad, and the biggest toe is on the outside of the foot.',
      winter: 'Asleep in its den for the winter. Look for its tracks in spring.',
      front: 4.4, hind: 7.0, gait: 'over', alike: ['raccoon', 'dog', 'moose'],
      facts: [
        'A bear’s biggest toe is on the outside of its foot, and the small inside toe may not show at all. That is the other way round from your feet!',
        'The back print is longer than the front one, because the bear puts its heel down.',
        'A walking bear often puts its back foot down a little in front of its front print.',
        'All black bears hibernate in some way. They spend the winter in a den and come out again in spring.'
      ]
    },
    river_otter: {
      name: 'River Otter', credit: ['river_otter'], show: 'river_otter',
      size: 'About 2½ to 3 inches long.',
      tell: 'Five toes with a little webbing between them, and the prints in groups of four.',
      front: 2.7, hind: 2.9, gait: 'otter', alike: ['raccoon', 'dog'],
      facts: [
        'Otters have partly webbed feet, and the webbing sometimes shows in mud.',
        'When an otter bounds along, its prints often come in groups of four.',
        'Sometimes its thick tail drags a line behind it. In snow, otters often slide along on their bellies.'
      ]
    },
    mallard: {
      name: 'Mallard', credit: ['mallard'], show: 'mallard',
      size: 'About 2 to 3 inches long.',
      tell: 'Three toes pointing forward, joined by webbing.',
      front: 2.5, hind: 2.5, gait: 'bird', alike: ['chicken', 'river_otter'],
      facts: [
        'A duck’s three front toes are joined by webbing, like a little paddle.',
        'Ducks walk one foot after the other, so their prints take turns, left and right.'
      ]
    },
    chicken: {
      name: 'Chicken', credit: ['chicken'], show: 'chicken',
      size: '',
      tell: 'Three thin toes pointing forward and one pointing back, with no webbing.',
      front: 2.7, hind: 2.7, gait: 'bird', alike: ['mallard', 'cottontail'],
      facts: [
        'A chicken has three toes pointing forward and one pointing back.',
        'Chickens walk, so their prints take turns, left and right. Birds that hop leave their prints in pairs, side by side.'
      ]
    },
    fox_squirrel: {
      name: 'Fox Squirrel', credit: ['fox_squirrel'], show: 'fox_squirrel',
      size: 'Front print about 1¾ inches long, back print about 2¼ inches.',
      tell: 'Groups of four: two bigger back prints in front of two smaller front prints that sit side by side.',
      front: 1.75, hind: 2.25, gait: 'squirrel', alike: ['cottontail', 'cat'],
      facts: [
        'Squirrels have four toes on their front feet and five on their back feet.',
        'When a squirrel bounds, its back feet land in front of its front feet.',
        'Squirrel and rabbit tracks are easy to mix up. A squirrel’s front feet land side by side, but a rabbit’s land one in front of the other.'
      ]
    },
    cottontail: {
      name: 'Cottontail Rabbit', credit: ['nuttalls_cottontail'], show: 'nuttalls_cottontail',
      size: 'Front print about 1 inch long, back print about 3 to 3½ inches.',
      tell: 'Two long back prints in front, spread wide, and two small round front prints behind them, one in front of the other.',
      front: 1.0, hind: 3.25, gait: 'rabbit', alike: ['fox_squirrel', 'dog'],
      facts: [
        'When a rabbit hops, its long back feet land in front of its front feet, and further apart.',
        'A rabbit’s toes are hard to count, because its feet are covered in fur.',
        'The two small front prints usually land one in front of the other.'
      ]
    },
    horse: {
      name: 'Horse', credit: ['horse'], show: 'horse',
      size: '',
      tell: 'One big round hoof, not split in two. A horseshoe leaves a U-shaped rim.',
      front: 5.0, hind: 4.8, gait: 'walk', alike: ['mule_deer', 'moose'],
      facts: [
        'A horse stands on one big toe on each foot: its hoof. That is why its print is one round piece, not split in two like a deer’s.',
        'A horse wearing shoes leaves a U-shaped rim, open at the back.'
      ]
    },
    painted_turtle: {
      name: 'Painted Turtle', credit: ['painted_turtle'], show: 'painted_turtle',
      size: '',
      tell: 'Two lines of claw scratches, one on each side, like the tracks of a little tank.',
      winter: 'Down in its pond under the ice for the winter. Look for its tracks in spring.',
      front: 1.2, hind: 1.2, gait: 'turtle', alike: ['garter_snake', 'mallard'],
      facts: [
        'Painted turtles have big claws and five toes on every foot, though usually only four show in the back prints.',
        'A turtle takes such short steps that its prints join up into an almost unbroken line on each side, like tank treads.',
        'In winter, painted turtles stay down in their pond, even under the ice, until spring.'
      ]
    },
    garter_snake: {
      name: 'Garter Snake', credit: ['garter_snake'], show: 'garter_snake',
      size: '',
      tell: 'No footprints at all, just a wavy line.',
      winter: 'Tucked away in a winter hiding place. Look for its trail in spring.',
      front: 1, hind: 1, gait: 'snake', alike: ['painted_turtle', 'river_otter'],
      facts: [
        'A snake leaves a wavy smudge instead of footprints.',
        'You can tell which way it went: in each bend, the soil is pushed back, away from the way the snake was going.',
        'Snake trails show up best in fine, soft soil.',
        'Garter snakes spend the winter in a hiding place on land. In the low parts of Washington they come out again in March.'
      ]
    }
  };

  /* the order of the list on the card: small to big, more or less */
  GG.TRACK_ORDER = ['cat', 'fox_squirrel', 'cottontail', 'chicken', 'mallard', 'garter_snake', 'painted_turtle',
    'red_fox', 'raccoon', 'river_otter', 'dog', 'mule_deer', 'horse', 'moose', 'black_bear'];

  /* who might have walked where. The patch's place decides it, the same way
     the Friends Book says where each friend lives. */
  GG.TRACK_PLACES = {
    garden: ['raccoon', 'cat', 'dog', 'fox_squirrel', 'cottontail', 'chicken', 'garter_snake'],
    orchard: ['raccoon', 'red_fox', 'mule_deer', 'cat', 'fox_squirrel', 'chicken', 'dog'],
    meadow: ['red_fox', 'mule_deer', 'dog', 'horse', 'cottontail', 'chicken', 'garter_snake', 'cat'],
    hill: ['red_fox', 'mule_deer', 'horse', 'cottontail', 'dog'],
    desert: ['red_fox', 'mule_deer', 'cottontail'],
    forest: ['raccoon', 'mule_deer', 'moose', 'black_bear', 'fox_squirrel', 'dog', 'cat'],
    taiga: ['moose', 'black_bear'],
    mountain: ['moose', 'black_bear'],
    farmyard: ['chicken', 'horse', 'dog', 'cat'],
    dogpark: ['dog'],
    water: ['raccoon', 'river_otter', 'mallard', 'painted_turtle', 'garter_snake']
  };

  /* how to read tracks, the way the tracking guides teach it */
  GG.TRACK_RULES = [
    'Count the toes. Four or five? Or is the print split in two, or not a footprint at all?',
    'Look at the tip of each toe for claw marks.',
    'Measure it with the ruler. Size can tell a fox from a big dog.',
    'Look at the pattern: one print after another, in pairs, or in groups of four?',
    'Look, but do not step in them, so the next person can read them too.'
  ];
})(window.GG = window.GG || {});
