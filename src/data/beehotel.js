/* Guin's Garden - v1.29: the bee hotel.

   A little wooden house on a post at the corner of her front garden, with a
   face full of tunnels. Bees that live alone move in, fill a tunnel with
   rooms for their babies, and seal it up. Later the young chew their way out.

   Three real tenants, each with its own way of building. Every fact here was
   checked: the USDA Forest Service (blue orchard bee), NC State Extension
   (leafcutter bees, and bee hotel design and placement) and Penn State
   Extension (grass-carrying wasp). */
(function (GG) {
  'use strict';

  /* `size` is the kind of tunnel it picks. `rooms` is how many rooms it
     makes in one tunnel. `w` is how often it is the one that comes. */
  GG.HOTEL_KINDS = {
    mason_bee: {
      bug: 'mason_bee', name: 'mason bee', size: 'mid', plug: 'mud', rooms: [5, 7], w: 4, young: 'bee',
      arrive: 'A blue orchard mason bee is moving into your bee hotel! Watch her fly in and out.',
      seal: 'Your mason bee sealed her tunnel with a thick plug of mud. Behind it are little rooms, each with a ball of pollen and one egg.',
      out: 'Your mason bees are chewing out through the mud! The boys come out first. They were in the rooms nearest the door.',
      done: 'new mason bees flew off to the flowers.',
      how: 'She makes a ball of pollen and nectar, lays one egg on it and walls the room off with mud. Then she makes the next room, and the next.',
      real: 'Mason bees nest in early spring, when the fruit trees flower. The babies grow all summer, turn into bees in the fall and stay in their cocoons until the next spring.'
    },
    leafcutter_bee: {
      bug: 'leafcutter_bee', name: 'leafcutter bee', size: 'small', plug: 'leaf', rooms: [6, 8], w: 4, young: 'bee',
      arrive: 'A leafcutter bee is moving into your bee hotel! Watch for her bringing in bits of leaf.',
      seal: 'Your leafcutter bee closed her tunnel with round pieces of leaf. Inside is a row of little leaf cups, each with pollen and one egg.',
      out: 'Your leafcutter bees are chewing their way out! The boys come out first. They were in the cups nearest the door.',
      done: 'new leafcutter bees flew off to the flowers.',
      how: 'She lines each room with pieces of leaf: round ones for the bottom and oval ones for the sides. Then she fills it with pollen, lays an egg and puts a round leaf lid on top.',
      real: 'Leafcutter bees nest in summer, and there can be more than one family in a year. The last babies of the summer spend the winter in their cocoons and finish growing in the spring.'
    },
    grass_carrying_wasp: {
      bug: 'grass_carrying_wasp', name: 'grass-carrying wasp', size: 'big', plug: 'grass', rooms: [3, 5], w: 2, young: 'wasp',
      arrive: 'A grass-carrying wasp is moving into your bee hotel! She is not a bee, but she likes the same kind of tunnel.',
      seal: 'Your grass-carrying wasp stuffed the end of her tunnel with grass. Inside, her babies have tree crickets to eat.',
      out: 'Your young grass-carrying wasps are pushing their way out through the grass!',
      done: 'new grass-carrying wasps flew off. They sip nectar from flowers.',
      how: 'She is a wasp, not a bee. She packs her tunnel with tree crickets and katydids, stung so they keep still, as food for her babies. Then she plugs it with grass.',
      real: 'Grass-carrying wasps nest in summer, and there can be two families in one summer.'
    }
  };
  GG.HOTEL_ORDER = ['mason_bee', 'leafcutter_bee', 'grass_carrying_wasp'];

  /* What she sees through the side of a tunnel, by how far along it is. */
  GG.HOTEL_PEEK = {
    build: {
      mud: 'She is filling it room by room. The first rooms, right at the back, get eggs that will be girls. The rooms nearer the door get boys.',
      leaf: 'She is filling it cup by cup. The cups right at the back get eggs that will be girls. The ones nearer the door get boys.',
      grass: 'She is bringing in tree crickets she has stung, one at a time, for her babies to eat.'
    },
    egg: 'The eggs are tiny. Soon each one hatches into a little grub.',
    grub: { bee: 'Each grub is eating its own ball of pollen and growing fast.', wasp: 'The grubs are eating the crickets their mother left for them.' },
    cocoon: { bee: 'Each grub has spun a cocoon. Inside, it is turning into a bee.', wasp: 'Each grub has spun a cocoon. Inside, it is turning into a wasp.' },
    ready: 'Nearly ready! Stay close by in the daytime and they will chew their way out.',
    used: 'Empty now. Old tunnels can hide mites and a mould called chalkbrood, so it is time to swap in a fresh one.'
  };
})(window.GG = window.GG || {});
