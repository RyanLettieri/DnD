export const ARTIFICER_CANTRIPS = [
  'Mending',
  'Fire Bolt',
  'Guidance',
  'Dancing Lights',
  'Light',
  'Prestidigitation',
  'Spare the Dying',
  'Thorn Whip',
  'Ray of Frost',
  'Shocking Grasp',
  'Acid Splash',
  'Message',
  'Minor Illusion',
  'Mold Earth',
  'Shape Water'
];

export const ARTIFICER_SPELLS = {
  1: [
    'Cure Wounds',
    'Detect Magic',
    'Shield',
    'Thunderwave',
    'Absorb Elements',
    'Alarm',
    'Catapult',
    'Disguise Self',
    'Expeditious Retreat',
    'Faerie Fire',
    'False Life',
    'Feather Fall',
    'Grease',
    'Identify',
    'Jump',
    'Longstrider',
    'Sanctuary',
    'Snare',
    'Tasha\'s Caustic Brew',
    'Burning Hands',
    'Charm Person',
    'Comprehend Languages',
    'Detect Poison and Disease',
    'Fog Cloud',
    'Purify Food and Drink',
    'Sleep',
    'Tenser\'s Floating Disk',
    'Unseen Servant'
  ],
  2: [
    'Heat Metal',
    'Scorching Ray',
    'Shatter',
    'Aid',
    'Alter Self',
    'Arcane Lock',
    'Blur',
    'Continual Flame',
    'Darkvision',
    'Enhance Ability',
    'Enlarge/Reduce',
    'Invisibility',
    'Lesser Restoration',
    'Levitate',
    'Magic Mouth',
    'Magic Weapon',
    'Protection from Poison',
    'Pyrotechnics',
    'Rope Trick',
    'See Invisibility',
    'Spider Climb',
    'Web',
    'Blindness/Deafness',
    'Detect Thoughts',
    'Gust of Wind',
    'Knock',
    'Locate Object',
    'Misty Step',
    'Nystul\'s Magic Aura',
    'Phantasmal Force',
    'Suggestion'
  ],
  3: [
    'Fireball',
    'Wind Wall',
    'Blink',
    'Catnap',
    'Create Food and Water',
    'Dispel Magic',
    'Elemental Weapon',
    'Flame Arrows',
    'Fly',
    'Glyph of Warding',
    'Haste',
    'Protection from Energy',
    'Revivify',
    'Water Breathing',
    'Water Walk',
    'Clairvoyance',
    'Counterspell',
    'Daylight',
    'Fear',
    'Feign Death',
    'Gaseous Form',
    'Hypnotic Pattern',
    'Leomund\'s Tiny Hut',
    'Major Image',
    'Nondetection',
    'Phantom Steed',
    'Remove Curse',
    'Sending',
    'Sleet Storm',
    'Slow',
    'Speak with Dead',
    'Speak with Plants',
    'Stinking Cloud',
    'Tongues'
  ],
  4: [
    'Fabricate',
    'Fire Shield',
    'Wall of Fire',
    'Arcane Eye',
    'Banishment',
    'Blight',
    'Confusion',
    'Conjure Minor Elementals',
    'Control Water',
    'Death Ward',
    'Dimension Door',
    'Divination',
    'Evard\'s Black Tentacles',
    'Greater Invisibility',
    'Hallucinatory Terrain',
    'Ice Storm',
    'Leomund\'s Secret Chest',
    'Locate Creature',
    'Mordenkainen\'s Faithful Hound',
    'Mordenkainen\'s Private Sanctum',
    'Otiluke\'s Resilient Sphere',
    'Phantasmal Killer',
    'Polymorph',
    'Stone Shape',
    'Stoneskin'
  ],
  5: [
    'Animate Objects',
    'Bigby\'s Hand',
    'Cone of Cold',
    'Creation',
    'Greater Restoration',
    'Passwall',
    'Planar Binding',
    'Rary\'s Telepathic Bond',
    'Scrying',
    'Seeming',
    'Swift Quiver',
    'Telekinesis',
    'Teleportation Circle',
    'Wall of Force',
    'Wall of Stone'
  ]
};

export const SPELL_DETAILS = {
  // Cantrips
  'Mending': {
    level: 0,
    castingTime: '1 minute',
    range: 'Touch',
    components: 'V, S, M (two lodestones)',
    duration: 'Instantaneous',
    description: 'This spell repairs a single break or tear in an object you touch. As long as the break or tear is no larger than 1 foot in any dimension, you mend it, leaving no trace of the former damage.'
  },
  'Fire Bolt': {
    level: 0,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '1d10 fire',
    description: 'You hurl a mote of fire at a creature or object within range. Make a ranged spell attack. On hit, the target takes 1d10 fire damage. A flammable object hit by this spell ignites if it isn\'t being worn or carried.'
  },
  'Guidance': {
    level: 0,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Concentration, up to 1 minute',
    description: 'You touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one ability check of its choice.'
  },
  'Dancing Lights': {
    level: 0,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S, M (a bit of phosphorus or wychwood, or a glowworm)',
    duration: 'Concentration, up to 1 minute',
    description: 'You create up to four torch-sized lights that hover in the air within range, shedding bright light in a 10-foot radius.'
  },
  'Light': {
    level: 0,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, M (a firefly or phosphorescent moss)',
    duration: '1 hour',
    description: 'You touch one object no larger than 10 feet in any dimension. The object sheds bright light in a 20-foot radius and dim light for an additional 20 feet.'
  },
  'Prestidigitation': {
    level: 0,
    castingTime: '1 action',
    range: '10 feet',
    components: 'V, S',
    duration: 'Up to 1 hour',
    description: 'Create an instantaneous, harmless sensory effect, clean or soil an object no larger than 1 cubic foot, chill, warm, or flavor up to 1 cubic foot of nonliving material for 1 hour.'
  },
  'Spare the Dying': {
    level: 0,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'You touch a living creature that has 0 hit points. The creature becomes stable. This spell has no effect on undead or constructs.'
  },
  'Thorn Whip': {
    level: 0,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, S, M (the stem of a plant with thorns)',
    duration: 'Instantaneous',
    damage: '1d6 piercing',
    description: 'You create a long, vine-like whip covered in thorns that lashes out at your command toward a creature in range. Make a melee spell attack. On hit, the creature takes 1d6 piercing damage, and if the creature is Large or smaller, you pull it up to 10 feet closer to you.'
  },
  'Ray of Frost': {
    level: 0,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '1d8 cold',
    description: 'A frigid beam of blue-white light streaks toward a creature within range. Make a ranged spell attack. On hit, it takes 1d8 cold damage, and its speed is reduced by 10 feet until the start of your next turn.'
  },
  'Shocking Grasp': {
    level: 0,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '1d8 lightning',
    description: 'Lightning springs from your hand to deliver a shock to a creature you try to touch. Make a melee spell attack. On hit, the target takes 1d8 lightning damage, and it can\'t take reactions until the start of its next turn.'
  },
  'Acid Splash': {
    level: 0,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '1d6 acid',
    description: 'You hurl a bubble of acid. Choose one creature within range, or choose two creatures within range that are within 5 feet of each other. A target must succeed on a Dexterity saving throw or take 1d6 acid damage.'
  },

  'Message': {
    level: 0,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S, M (a short piece of copper wire)',
    duration: '1 round',
    description: 'You point your finger toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear.'
  },
  'Minor Illusion': {
    level: 0,
    castingTime: '1 action',
    range: '30 feet',
    components: 'S, M (a bit of fleece)',
    duration: '1 minute',
    description: 'You create a sound or an image of an object within range that lasts for the duration. If a creature uses its action to examine the sound or image, it can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC.'
  },
  'Mold Earth': {
    level: 0,
    castingTime: '1 action',
    range: '30 feet',
    components: 'S',
    duration: 'Instantaneous or 1 hour (see text)',
    description: 'You choose a portion of dirt or stone that you can see within range that fits within a 5-foot cube. You can manipulate it in one of several ways: excavate it, cause shapes, colors, or both to appear on it, or cause difficult terrain. The changes last for 1 hour unless you choose an instantaneous option.'
  },
  'Shape Water': {
    level: 0,
    castingTime: '1 action',
    range: '30 feet',
    components: 'S',
    duration: 'Instantaneous or 1 hour (see text)',
    description: 'You choose an area of water that you can see within range that fits within a 5-foot cube. You can manipulate it: move or change flow, change its color or opacity, freeze it (if no creatures are in it), or form simple shapes. Non-instantaneous changes last for 1 hour.'
  },

  // Level 1 Spells
  'Cure Wounds': {
    level: 1,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Instantaneous',
    healing: '1d8 + modifier',
    description: 'A creature you touch regains a number of hit points equal to 1d8 + your spellcasting ability modifier.'
  },
  'Detect Magic': {
    level: 1,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S',
    duration: 'Concentration, up to 10 minutes',
    description: 'For the duration, you sense the presence of magic within 30 feet of you. If you sense magic in this way, you can use your action to see a faint aura around any visible creature or object in the area that bears magic.'
  },
  'Shield': {
    level: 1,
    castingTime: '1 reaction',
    range: 'Self',
    components: 'V, S',
    duration: '1 round',
    description: 'An invisible barrier of magical force appears and protects you. Until the start of your next turn, you have a +5 bonus to AC, including against the triggering attack, and you take no damage from magic missile.'
  },
  'Thunderwave': {
    level: 1,
    castingTime: '1 action',
    range: 'Self (15-foot cube)',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '2d8 thunder',
    description: 'A wave of thunderous sound sweeps out from you. Each creature in a 15-foot cube originating from you must make a Constitution saving throw. On a failed save, a creature takes 2d8 thunder damage and is pushed 10 feet away from you.'
  },
  'Absorb Elements': {
    level: 1,
    castingTime: '1 reaction',
    range: 'Self',
    components: 'S',
    duration: '1 round',
    description: 'React to elemental damage to gain resistance and add 1d6 damage of that type to your next melee hit.'
  },
  'Faerie Fire': {
    level: 1,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V',
    duration: 'Concentration, up to 1 minute',
    description: 'Each object in a 20-foot cube within range is outlined in blue, green, or violet light. Attacks against affected creatures have advantage.'
  },
  'Alarm': {
    level: 1,
    castingTime: '1 minute',
    range: '30 feet',
    components: 'V, S, M (a tiny bell and a piece of fine silver wire)',
    duration: '8 hours',
    description: 'Ward a door, window, or 20-foot cube; you are alerted when a creature enters the area.'
  },
  'Catapult': {
    level: 1,
    castingTime: '1 action',
    range: '60 feet',
    components: 'S',
    duration: 'Instantaneous',
    damage: '3d8 bludgeoning',
    description: 'Hurl a loose object (1–5 lb.) up to 90 feet; on impact, the target takes bludgeoning damage.'
  },
  'Disguise Self': {
    level: 1,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S',
    duration: '1 hour',
    description: 'Change your appearance, including clothing and gear; physical inspection can reveal the illusion.'
  },
  'Expeditious Retreat': {
    level: 1,
    castingTime: '1 bonus action',
    range: 'Self',
    components: 'V, S',
    duration: 'Concentration, up to 10 minutes',
    description: 'While concentrating, you can take the Dash action as a bonus action on each of your turns.'
  },
  'False Life': {
    level: 1,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a small amount of alcohol or distilled spirits)',
    duration: '1 hour',
    description: 'Bolster yourself with 1d4 + 4 temporary hit points for the duration.'
  },
  'Feather Fall': {
    level: 1,
    castingTime: '1 reaction',
    range: '60 feet',
    components: 'V, M (a small feather or piece of down)',
    duration: '1 minute',
    description: 'Choose up to five falling creatures; their descent slows to 60 feet per round for the duration.'
  },
  'Grease': {
    level: 1,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (a bit of pork rind or butter)',
    duration: '1 minute',
    description: 'A 10-foot square becomes slick difficult terrain; creatures there must save or fall prone.'
  },
  'Identify': {
    level: 1,
    castingTime: '1 minute',
    range: 'Touch',
    components: 'V, S, M (a pearl worth at least 100 gp and an owl feather)',
    duration: 'Instantaneous',
    description: 'Learn a magic item’s properties, usage, attunement, charges, and any spells affecting the target.'
  },
  'Jump': {
    level: 1,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (a grasshopper\'s hind leg)',
    duration: '1 minute',
    description: 'Triple the target’s jump distance for the duration.'
  },
  'Longstrider': {
    level: 1,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (a pinch of dirt)',
    duration: '1 hour',
    description: 'Increase the target’s speed by 10 feet for the duration.'
  },
  'Sanctuary': {
    level: 1,
    castingTime: '1 bonus action',
    range: '30 feet',
    components: 'V, S, M (a small silver mirror)',
    duration: '1 minute',
    description: 'Ward a creature; attackers must succeed on a Wisdom save or choose a new target.'
  },
  'Snare': {
    level: 1,
    castingTime: '1 minute',
    range: 'Touch',
    components: 'V, S, M (25 feet of rope, which the spell consumes)',
    duration: 'Until dispelled or triggered',
    description: 'Create an invisible trap that hoists and restrains the triggering creature upside down.'
  },
  'Tasha\'s Caustic Brew': {
    level: 1,
    castingTime: '1 action',
    range: 'Self (30-foot line)',
    components: 'V, S, M (a bit of rotten food)',
    duration: 'Concentration, up to 1 minute',
    damage: '2d4 acid/round on failed save',
    description: 'A 30-foot line of acid coats creatures on a failed save; they take ongoing acid damage until cleaned.'
  },
  'Burning Hands': {
    level: 1,
    castingTime: '1 action',
    range: 'Self (15-foot cone)',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '3d6 fire (half on save)',
    description: 'A cone of flame erupts from your hands; creatures in the area make a Dexterity save for half damage.'
  },
  'Charm Person': {
    level: 1,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, S',
    duration: '1 hour',
    description: 'A humanoid must succeed on a Wisdom save or is charmed by you until the spell ends.'
  },
  'Comprehend Languages': {
    level: 1,
    castingTime: '1 action (or 10 minutes as a ritual)',
    range: 'Self',
    components: 'V, S, M (a pinch of soot and salt)',
    duration: '1 hour',
    description: 'Understand the literal meaning of any spoken language you hear or written text you touch.'
  },
  'Detect Poison and Disease': {
    level: 1,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a yew leaf)',
    duration: 'Concentration, up to 10 minutes',
    description: 'Sense the presence and location of poisons, poisonous creatures, and diseases within 30 feet.'
  },
  'Fog Cloud': {
    level: 1,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S',
    duration: 'Concentration, up to 1 hour',
    description: 'Create a 20-foot-radius sphere of fog that heavily obscures the area; wind disperses it.'
  },
  'Purify Food and Drink': {
    level: 1,
    castingTime: '1 action (ritual)',
    range: '10 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'Purify nonmagical food and drink, rendering it free of poison and disease.'
  },
  'Sleep': {
    level: 1,
    castingTime: '1 action',
    range: '90 feet',
    components: 'V, S, M (a pinch of fine sand, rose petals, or a cricket)',
    duration: '1 minute',
    description: 'Creatures totaling 5d8 HP in a 20-foot radius fall unconscious, starting with the lowest HP.'
  },
  'Tenser\'s Floating Disk': {
    level: 1,
    castingTime: '1 action (ritual)',
    range: '30 feet',
    components: 'V, S, M (a drop of mercury)',
    duration: '1 hour',
    description: 'Create a 3-foot-diameter floating disk that follows you and can carry up to 500 pounds.'
  },
  'Unseen Servant': {
    level: 1,
    castingTime: '1 action (ritual)',
    range: '60 feet',
    components: 'V, S, M (a piece of string and a bit of wood)',
    duration: '1 hour',
    description: 'Conjure an invisible, mindless servant to perform simple tasks within range.'
  },
  'Heat Metal': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (a piece of iron and a flame)',
    duration: 'Concentration, up to 1 minute',
    damage: '2d8 fire',
    description: 'Heat a manufactured metal object, dealing 2d8 fire damage to anyone in contact with it.'
  },
  'Scorching Ray': {
    level: 2,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    damage: '3 rays, 2d6 fire each',
    description: 'You make three ranged spell attacks. Each ray hits a creature of your choice that you can see within range. Each ray deals 2d6 fire damage to its target.'
  },
  'Shatter': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (a chip of mica)',
    duration: 'Instantaneous',
    damage: '3d8 thunder',
    description: 'A sudden loud ringing noise, painfully intense, erupts from a point of your choice within range. Each creature in a 10-foot-radius sphere centered on that point must make a Constitution saving throw.'
  },
  'Enhance Ability': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (fur or feather from a beast)',
    duration: 'Concentration, up to 1 hour',
    description: 'Grant a creature advantage on ability checks with one ability score.'
  },
  'Invisibility': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (an eyelash encased in gum arabic)',
    duration: 'Concentration, up to 1 hour',
    description: 'A creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target\'s person.'
  },
  'Aid': {
    level: 2,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, S, M (a tiny strip of white cloth)',
    duration: '8 hours',
    description: 'Up to three creatures have their hit point maximum and current hit points increased by 5.'
  },
  'Alter Self': {
    level: 2,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S',
    duration: 'Concentration, up to 1 hour',
    description: 'Adapt your body for aquatic breathing, grow natural weapons, or change your appearance.'
  },
  'Arcane Lock': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (gold dust worth at least 25 gp, which the spell consumes)',
    duration: 'Until dispelled',
    description: 'Magically secure a door, window, chest, or portal; the DC to break or pick increases by 10.'
  },
  'Blur': {
    level: 2,
    castingTime: '1 action',
    range: 'Self',
    components: 'V',
    duration: 'Concentration, up to 1 minute',
    description: 'Your body becomes blurred; creatures have disadvantage on attack rolls against you.'
  },
  'Continual Flame': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (ruby dust worth 50 gp, which the spell consumes)',
    duration: 'Until dispelled',
    description: 'Create a permanent, heatless flame that sheds bright and dim light like a torch.'
  },
  'Darkvision': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (either a pinch of dried carrot or an agate)',
    duration: '8 hours',
    description: 'Grant a creature the ability to see in darkness (as dim light) out to 60 feet.'
  },
  'Enlarge/Reduce': {
    level: 2,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, S, M (a pinch of powdered iron)',
    duration: 'Concentration, up to 1 minute',
    description: 'Change a creature or object one size larger or smaller; adjust damage and checks accordingly.'
  },
  'Lesser Restoration': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'End one disease or one condition afflicting the creature: blinded, deafened, paralyzed, or poisoned.'
  },
  'Levitate': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (either a small leather loop or a piece of golden wire bent into a cup shape)',
    duration: 'Concentration, up to 10 minutes',
    description: 'One creature or object rises vertically up to 20 feet and can be moved vertically while you concentrate.'
  },
  'Magic Mouth': {
    level: 2,
    castingTime: '1 minute',
    range: '30 feet',
    components: 'V, S, M (a small bit of honeycomb and jade dust worth at least 10 gp, which the spell consumes)',
    duration: 'Until dispelled',
    description: 'Imbue an object with a triggered recorded message that plays when the condition is met.'
  },
  'Magic Weapon': {
    level: 2,
    castingTime: '1 bonus action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Concentration, up to 1 hour',
    description: 'A nonmagical weapon becomes a +1 magic weapon for the duration (higher bonuses at higher slots).'
  },
  'Protection from Poison': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: '1 hour',
    description: 'Neutralize one poison, grant advantage on saves against being poisoned, and resistance to poison damage.'
  },
  'Pyrotechnics': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'Transform a nonmagical flame into dazzling fireworks (blinding) or a thick smoke cloud (heavily obscured).'
  },
  'Rope Trick': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (powdered corn extract and a twisted loop of parchment)',
    duration: '1 hour',
    description: 'Create an invisible entrance to an extradimensional space at the end of a rope where creatures can hide.'
  },
  'See Invisibility': {
    level: 2,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a pinch of talc and a small sprinkling of powdered silver)',
    duration: '1 hour',
    description: 'You can see invisible creatures and objects, as well as into the Ethereal Plane.'
  },
  'Spider Climb': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (a drop of bitumen and a spider)',
    duration: 'Concentration, up to 1 hour',
    description: 'The target can climb difficult surfaces, including ceilings, without needing to make an ability check.'
  },
  'Web': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (a bit of spiderweb)',
    duration: 'Concentration, up to 1 hour',
    description: 'Fills a 20-foot cube with sticky webs that restrain creatures on a failed Dexterity save; webs can burn.'
  },
  'Blindness/Deafness': {
    level: 2,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V',
    duration: '1 minute',
    description: 'One creature is blinded or deafened (your choice); it can make a save at the end of each of its turns to end the effect.'
  },
  'Detect Thoughts': {
    level: 2,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a copper piece)',
    duration: 'Concentration, up to 1 minute',
    description: 'Read surface thoughts; probe deeper on a failed save, and sense thinking creatures behind walls with focus.'
  },
  'Gust of Wind': {
    level: 2,
    castingTime: '1 action',
    range: 'Self (60-foot line)',
    components: 'V, S',
    duration: 'Concentration, up to 1 minute',
    description: 'A line of strong wind pushes creatures, disperses gas and vapor, and can extinguish small flames.'
  },
  'Knock': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V',
    duration: 'Instantaneous',
    description: 'Choose a locked object; it becomes unlocked, unbarred, or unstuck. The spell makes a loud knock.'
  },
  'Locate Object': {
    level: 2,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a forked twig)',
    duration: 'Concentration, up to 10 minutes',
    description: 'Sense the direction of a familiar object within 1,000 feet, unless blocked by thin lead or running water.'
  },
  'Misty Step': {
    level: 2,
    castingTime: '1 bonus action',
    range: 'Self',
    components: 'V',
    duration: 'Instantaneous',
    description: 'Briefly surrounded by silvery mist, you teleport up to 30 feet to an unoccupied space you can see.'
  },
  'Nystul\'s Magic Aura': {
    level: 2,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (a small square of silk)',
    duration: '24 hours',
    description: 'Mask or alter a creature’s or object’s magical aura to mislead divination and detection magic.'
  },
  'Phantasmal Force': {
    level: 2,
    castingTime: '1 action',
    range: '60 feet',
    components: 'V, S, M (a bit of fleece)',
    duration: 'Concentration, up to 1 minute',
    description: 'Create a believable illusion in a creature’s mind; it can deal 1d6 psychic damage if interacted with.'
  },
  'Suggestion': {
    level: 2,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, M (a snake’s tongue and either a bit of honeycomb or a drop of sweet oil)',
    duration: 'Concentration, up to 8 hours',
    description: 'Magically influence a creature with a reasonable course of action; it ends if you or your allies harm it.'
  },
  'Haste': {
    level: 3,
    castingTime: '1 action',
    range: '30 feet',
    components: 'V, S, M (a shaving of licorice root)',
    duration: 'Concentration, up to 1 minute',
    description: 'Double a creature\'s speed, give +2 AC, advantage on Dex saves, and an extra action each turn.'
  },
  'Dispel Magic': {
    level: 3,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'End spells of 3rd level or lower on a target. Roll ability check for higher level spells.'
  },
  'Fireball': {
    level: 3,
    castingTime: '1 action',
    range: '150 feet',
    components: 'V, S, M (a tiny ball of bat guano and sulfur)',
    duration: 'Instantaneous',
    damage: '8d6 fire',
    description: 'A bright streak flashes from your pointing finger to a point you choose within range and then blossoms with a low roar into an explosion of flame. Each creature in a 20-foot-radius sphere centered on that point must make a Dexterity saving throw.'
  },
  'Revivify': {
    level: 3,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (diamonds worth 300 gp)',
    duration: 'Instantaneous',
    description: 'You touch a creature that has died within the last minute. That creature returns to life with 1 hit point. This spell can\'t return to life a creature that has died of old age, nor can it restore any missing body parts.'
  },
  'Elemental Weapon': {
    level: 3,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Concentration, up to 1 hour',
    damage: '+1d4 elemental',
    description: 'A nonmagical weapon you touch becomes a magic weapon. Choose one of the following damage types: acid, cold, fire, lightning, or thunder. For the duration, the weapon has a +1 bonus to attack rolls and deals an extra 1d4 damage of the chosen type when it hits.'
  },
  'Fly': {
    level: 3,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S, M (a wing feather from any bird)',
    duration: 'Concentration, up to 10 minutes',
    description: 'You touch a willing creature. The target gains a flying speed of 60 feet for the duration. When the spell ends, the target falls if it is still aloft, unless it can stop the fall.'
  },
  'Protection from Energy': {
    level: 3,
    castingTime: '1 action',
    range: 'Touch',
    components: 'V, S',
    duration: 'Concentration, up to 1 hour',
    description: 'Protective energy wreathes you, granting you resistance to one damage type of your choice: acid, cold, fire, lightning, or thunder.'
  },
  'Wind Wall': {
    level: 3,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S, M (a tiny fan and a feather of exotic origin)',
    duration: 'Concentration, up to 1 minute',
    description: 'A wall of strong wind rises from the ground at a point you choose within range. You can make the wall up to 50 feet long, 15 feet high, and 1 foot thick.'
  },
  'Fabricate': {
    level: 4,
    castingTime: '10 minutes',
    range: '120 feet',
    components: 'V, S',
    duration: 'Instantaneous',
    description: 'You convert raw materials into products of the same material. For example, you can fabricate a wooden bridge from a clump of trees, a rope from a patch of hemp, and clothes from flax or wool.'
  },
  'Fire Shield': {
    level: 4,
    castingTime: '1 action',
    range: 'Self',
    components: 'V, S, M (a bit of phosphorus or a firefly)',
    duration: '10 minutes',
    damage: '2d8 fire/cold',
    description: 'Thin and wispy flames wreathe your body for the duration, shedding bright light in a 10-foot radius and dim light for an additional 10 feet. You can end the spell early by using an action to dismiss it.'
  },
  'Wall of Fire': {
    level: 4,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S, M (a small piece of phosphorus)',
    duration: 'Concentration, up to 1 minute',
    damage: '5d8 fire',
    description: 'You create a wall of fire on a solid surface within range. You can make the wall up to 60 feet long, 20 feet high, and 1 foot thick, or a ringed wall up to 20 feet in diameter, 20 feet high, and 1 foot thick.'
  },
  'Animate Objects': {
    level: 5,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S',
    duration: 'Concentration, up to 1 minute',
    description: 'Objects come to life at your command. Choose up to ten nonmagical objects within range that are not being worn or carried. Medium targets count as two objects, Large targets count as four objects, Huge targets count as eight objects.'
  },
  'Bigby\'s Hand': {
    level: 5,
    castingTime: '1 action',
    range: '120 feet',
    components: 'V, S, M (an eggshell and a snakeskin glove)',
    duration: 'Concentration, up to 1 minute',
    description: 'You create a Large hand of shimmering, translucent force in an unoccupied space that you can see within range. The hand lasts for the spell\'s duration, and it moves at your command, mimicking the movements of your own hand.'
  },
  'Cone of Cold': {
    level: 5,
    castingTime: '1 action',
    range: 'Self (60-foot cone)',
    components: 'V, S, M (a small crystal or glass cone)',
    duration: 'Instantaneous',
    damage: '8d8 cold',
    description: 'A blast of cold air erupts from your hands. Each creature in a 60-foot cone must make a Constitution saving throw. A creature takes 8d8 cold damage on a failed save, or half as much damage on a successful one.'
  },
  "Resistance": {
    "level": 0,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (A miniature cloak.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You touch one willing creature. Once before the spell ends, the target can roll a d4 and add the number rolled to one saving throw of its choice. It can roll the die before or after making the saving throw. The spell then ends."
  },
  "Thaumaturgy": {
    "level": 0,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V",
    "duration": "1 minute",
    "description": "You manifest a minor wonder, a sign of supernatural power, within range. You create one of the following magical effects within range.\n\n- Your voice booms up to three times as loud as normal for 1 minute.\n\n- You cause flames to flicker, brighten, dim, or change color for 1 minute.\n\n- You cause harmless tremors in the ground for 1 minute.\n\n- You create an instantaneous sound that originates from a point of your choice within range, such as a rumble of thunder, the cry of a raven, or ominous whispers.\n\n- You instantaneously cause an unlocked door or window to fly open or slam shut.\n\n- You alter the appearance of your eyes for 1 minute.\n\nIf you cast this spell multiple times, you can have up to three of its 1-minute effects active at a time, and you can dismiss such an effect as an action."
  },
  "Mage Hand": {
    "level": 0,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S",
    "duration": "1 minute",
    "description": "A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration or until you dismiss it as an action. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again.\n\nYou can use your action to control the hand. You can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. You can move the hand up to 30 feet each time you use it.\n\nThe hand can't attack, activate magic items, or carry more than 10 pounds."
  },
  "Poison Spray": {
    "level": 0,
    "castingTime": "1 action",
    "range": "10 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "You extend your hand toward a creature you can see within range and project a puff of noxious gas from your palm. The creature must succeed on a constitution saving throw or take 1d12 poison damage.\n\nThis spell's damage increases by 1d12 when you reach 5th level (2d12), 11th level (3d12), and 17th level (4d12)."
  },
  "Produce Flame": {
    "level": 0,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S",
    "duration": "10 minutes",
    "description": "A flickering flame appears in your hand. The flame remains there for the duration and harms neither you nor your equipment. The flame sheds bright light in a 10-foot radius and dim light for an additional 10 feet. The spell ends if you dismiss it as an action or if you cast it again.\n\nYou can also attack with the flame, although doing so ends the spell. When you cast this spell, or as an action on a later turn, you can hurl the flame at a creature within 30 feet of you. Make a ranged spell attack. On a hit, the target takes 1d8 fire damage.\n\nThis spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8)."
  },
  "Bless": {
    "level": 1,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S, M (A sprinkling of holy water.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You bless up to three creatures of your choice within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target can roll a d4 and add the number rolled to the attack roll or saving throw.\n\nAt Higher Levels: When you cast this spell using a spell slot of 2nd level or higher, you can target one additional creature for each slot level above 1st."
  },
  "Goodberry": {
    "level": 1,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (A sprig of mistletoe.)",
    "duration": "Instantaneous",
    "description": "Up to ten berries appear in your hand and are infused with magic for the duration. A creature can use its action to eat one berry. Eating a berry restores 1 hit point, and the berry provides enough nourishment to sustain a creature for a day.\n\nThe berries lose their potency if they have not been consumed within 24 hours of the casting of this spell."
  },
  "Healing Word": {
    "level": 1,
    "castingTime": "1 bonus action",
    "range": "60 feet",
    "components": "V",
    "duration": "Instantaneous",
    "description": "A creature of your choice that you can see within range regains hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.\n\nAt Higher Levels: When you cast this spell using a spell slot of 2nd level or higher, the healing increases by 1d4 for each slot level above 1st."
  },
  "Heroism": {
    "level": 1,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "A willing creature you touch is imbued with bravery. Until the spell ends, the creature is immune to being frightened and gains temporary hit points equal to your spellcasting ability modifier at the start of each of its turns. When the spell ends, the target loses any remaining temporary hit points from this spell."
  },
  "Protection from Evil and Good": {
    "level": 1,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (Holy water or powdered silver and iron, which the spell consumes.)",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "Until the spell ends, one willing creature you touch is protected against certain types of creatures: aberrations, celestials, elementals, fey, fiends, and undead.\n\nThe protection grants several benefits. Creatures of those types have disadvantage on attack rolls against the target. The target also can't be charmed, frightened, or possessed by them. If the target is already charmed, frightened, or possessed by such a creature, the target has advantage on any new saving throw against the relevant effect."
  },
  "Tasha's Hideous Laughter": {
    "level": 1,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 1 minute",
    "description": "One creature of your choice within range must succeed on a Wisdom saving throw or fall prone, becoming incapacitated and unable to stand for the duration as it laughs uncontrollably. A creature with Intelligence 4 or lower is unaffected. The target can repeat its save when it takes damage and at the end of each of its turns."
  },
  "Calm Emotions": {
    "level": 2,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You attempt to suppress strong emotions in a group of people. Each humanoid in a 20-foot-radius sphere centered on a point you choose within range must make a charisma saving throw; a creature can choose to fail this saving throw if it wishes. If a creature fails its saving throw, choose one of the following two effects. You can suppress any effect causing a target to be charmed or frightened. When this spell ends, any suppressed effect resumes, provided that its duration has not expired in the meantime.\n\nAlternatively, you can make a target indifferent about creatures of your choice that it is hostile toward. This indifference ends if the target is attacked or harmed by a spell or if it witnesses any of its friends being harmed. When the spell ends, the creature becomes hostile again, unless the GM rules otherwise."
  },
  "Hold Person": {
    "level": 2,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S, M (A small, straight piece of iron.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "Choose a humanoid that you can see within range. The target must succeed on a wisdom saving throw or be paralyzed for the duration. At the end of each of its turns, the target can make another wisdom saving throw. On a success, the spell ends on the target.\n\nAt Higher Levels: When you cast this spell using a spell slot of 3rd level or higher, you can target one additional humanoid for each slot level above 2nd. The humanoids must be within 30 feet of each other when you target them."
  },
  "Pass without Trace": {
    "level": 2,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (Ashes from a burned leaf of mistletoe and a sprig of spruce.)",
    "duration": "Concentration, up to Up to 1 hour",
    "description": "A veil of shadows and silence radiates from you, masking you and your companions from detection. For the duration, each creature you choose within 30 feet of you (including you) has a +10 bonus to Dexterity (Stealth) checks and can't be tracked except by magical means. A creature that receives this bonus leaves behind no tracks or other traces of its passage."
  },
  "Prayer of Healing": {
    "level": 2,
    "castingTime": "10 minutes",
    "range": "30 feet",
    "components": "V",
    "duration": "Instantaneous",
    "description": "Up to six creatures of your choice that you can see within range each regain hit points equal to 2d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.\n\nAt Higher Levels: When you cast this spell using a spell slot of 3rd level or higher, the healing increases by 1d8 for each slot level above 2nd."
  },
  "Silence": {
    "level": 2,
    "castingTime": "1 action",
    "range": "120 feet",
    "components": "V, S",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "For the duration, no sound can be created within or pass through a 20-foot-radius sphere centered on a point you choose within range. Any creature or object entirely inside the sphere is immune to thunder damage, and creatures are deafened while entirely inside it.\n\nCasting a spell that includes a verbal component is impossible there."
  },
  "Spike Growth": {
    "level": 2,
    "castingTime": "1 action",
    "range": "150 feet",
    "components": "V, S, M (Seven sharp thorns or seven small twigs, each sharpened to a point.)",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "The ground in a 20-foot radius centered on a point within range twists and sprouts hard spikes and thorns. The area becomes difficult terrain for the duration. When a creature moves into or within the area, it takes 2d4 piercing damage for every 5 feet it travels.\n\nThe transformation of the ground is camouflaged to look natural. Any creature that can't see the area at the time the spell is cast can make a Wisdom (Perception) check against your spell save DC to recognize the terrain as hazardous before entering it."
  },
  "Warding Bond": {
    "level": 2,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (A pair of platinum rings worth at least 50gp each, which you and the target must wear for the duration.)",
    "duration": "1 hour",
    "description": "This spell wards a willing creature you touch and creates a mystic connection between you and the target until the spell ends. While the target is within 60 feet of you, it gains a +1 bonus to AC and saving throws, and it has resistance to all damage. Also, each time it takes damage, you take the same amount of damage.\n\nThe spell ends if you drop to 0 hit points or if you and the target become separated by more than 60 feet.\n\nIt also ends if the spell is cast again on either of the connected creatures. You can also dismiss the spell as an action."
  },
  "Dragon's Breath": {
    "level": 2,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 1 minute",
    "description": "You touch one willing creature. Until the spell ends, it can use an action to exhale energy in a 15-foot cone. Each creature in the area makes a Dexterity saving throw, taking 3d6 damage of a chosen acid, cold, fire, lightning, or poison type on a failure, or half on a success. The damage increases by 1d6 for each slot level above 2nd."
  },
  "Aura of Vitality": {
    "level": 3,
    "castingTime": "1 action",
    "range": "Self (30-foot radius)",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 10 minutes",
    "description": "You radiate a healing aura in a 30-foot radius for the duration. Until the spell ends, you can use a bonus action on each of your turns to cause one creature in the aura (including yourself) to regain 2d6 hit points."
  },
  "Beacon of Hope": {
    "level": 3,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "This spell bestows hope and vitality. Choose any number of creatures within range. For the duration, each target has advantage on wisdom saving throws and death saving throws, and regains the maximum number of hit points possible from any healing."
  },
  "Create Food and Water": {
    "level": 3,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "You create 45 pounds of food and 30 gallons of water on the ground or in containers within range, enough to sustain up to fifteen humanoids or five steeds for 24 hours. The food is bland but nourishing, and spoils if uneaten after 24 hours. The water is clean and doesn't go bad."
  },
  "Counterspell": {
    "level": 3,
    "castingTime": "1 reaction",
    "range": "60 feet",
    "components": "S",
    "duration": "Instantaneous",
    "description": "You attempt to interrupt a creature in the process of casting a spell. If the creature is casting a spell of 3rd level or lower, its spell fails and has no effect. If it is casting a spell of 4th level or higher, make an ability check using your spellcasting ability. The DC equals 10 + the spell's level. On a success, the creature's spell fails and has no effect.\n\nAt Higher Levels: When you cast this spell using a spell slot of 4th level or higher, the interrupted spell has no effect if its level is less than or equal to the level of the spell slot you used."
  },
  "Mass Healing Word": {
    "level": 3,
    "castingTime": "1 bonus action",
    "range": "60 feet",
    "components": "V",
    "duration": "Instantaneous",
    "description": "As you call out words of restoration, up to six creatures of your choice that you can see within range regain hit points equal to 1d4 + your spellcasting ability modifier. This spell has no effect on undead or constructs.\n\nAt Higher Levels: When you cast this spell using a spell slot of 4th level or higher, the healing increases by 1d4 for each slot level above 3rd."
  },
  "Plant Growth": {
    "level": 3,
    "castingTime": "1 action",
    "range": "150 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "This spell channels vitality into plants within a specific area. There are two possible uses for the spell, granting either immediate or long-term benefits.\n\nIf you cast this spell using 1 action, choose a point within range. All normal plants in a 100-foot radius centered on that point become thick and overgrown. A creature moving through the area must spend 4 feet of movement for every 1 foot it moves.\n\nYou can exclude one or more areas of any size within the spell's area from being affected.\n\nIf you cast this spell over 8 hours, you enrich the land. All plants in a half-mile radius centered on a point within range become enriched for 1 year. The plants yield twice the normal amount of food when harvested."
  },
  "Sleet Storm": {
    "level": 3,
    "castingTime": "1 action",
    "range": "150 feet",
    "components": "V, S, M (A pinch of dust and a few drops of water.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "Until the spell ends, freezing rain and sleet fall in a 20-foot-tall cylinder with a 40-foot radius centered on a point you choose within range. The area is heavily obscured, and exposed flames in the area are doused.\n\nThe ground in the area is covered with slick ice, making it difficult terrain. When a creature enters the spell's area for the first time on a turn or starts its turn there, it must make a dexterity saving throw. On a failed save, it falls prone.\n\nIf a creature is concentrating in the spell's area, the creature must make a successful constitution saving throw against your spell save DC or lose concentration."
  },
  "Slow": {
    "level": 3,
    "castingTime": "1 action",
    "range": "120 feet",
    "components": "V, S, M (A drop of molasses.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You alter time around up to six creatures of your choice in a 40-foot cube within range. Each target must succeed on a wisdom saving throw or be affected by this spell for the duration.\n\nAn affected target's speed is halved, it takes a -2 penalty to AC and dexterity saving throws, and it can't use reactions. On its turn, it can use either an action or a bonus action, not both. Regardless of the creature's abilities or magic items, it can't make more than one melee or ranged attack during its turn.\n\nIf the creature attempts to cast a spell with a casting time of 1 action, roll a d20. On an 11 or higher, the spell doesn't take effect until the creature's next turn, and the creature must use its action on that turn to complete the spell. If it can't, the spell is wasted.\n\nA creature affected by this spell makes another wisdom saving throw at the end of its turn. On a successful save, the effect ends for it."
  },
  "Speak with Plants": {
    "level": 3,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S",
    "duration": "10 minutes",
    "description": "You imbue plants within 30 feet of you with limited sentience and animation, giving them the ability to communicate with you and follow your simple commands. You can question plants about events in the spell's area within the past day, gaining information about creatures that have passed, weather, and other circumstances.\n\nYou can also turn difficult terrain caused by plant growth (such as thickets and undergrowth) into ordinary terrain that lasts for the duration. Or you can turn ordinary terrain where plants are present into difficult terrain that lasts for the duration, causing vines and branches to hinder pursuers, for example.\n\nPlants might be able to perform other tasks on your behalf, at the GM's discretion. The spell doesn't enable plants to uproot themselves and move about, but they can freely move branches, tendrils, and stalks.\n\nIf a plant creature is in the area, you can communicate with it as if you shared a common language, but you gain no magical ability to influence it.\n\nThis spell can cause the plants created by the entangle spell to release a restrained creature."
  },
  "Stinking Cloud": {
    "level": 3,
    "castingTime": "1 action",
    "range": "90 feet",
    "components": "V, S, M (A rotten egg or several skunk cabbage leaves.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You create a 20-foot-radius sphere of yellow, nauseating gas centered on a point within range. The cloud spreads around corners, and its area is heavily obscured. The cloud lingers in the air for the duration.\n\nEach creature that is completely within the cloud at the start of its turn must make a constitution saving throw against poison. On a failed save, the creature spends its action that turn retching and reeling. Creatures that don't need to breathe or are immune to poison automatically succeed on this saving throw.\n\nA moderate wind (at least 10 miles per hour) disperses the cloud after 4 rounds. A strong wind (at least 20 miles per hour) disperses it after 1 round."
  },
  "Water Breathing": {
    "level": 3,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S, M (A short piece of reed or straw.)",
    "duration": "24 hours",
    "description": "This spell gives a maximum of ten willing creatures within range and you can see, the ability to breathe underwater until the end of its term. Affected creatures also retain their normal breathing pattern."
  },
  "Aura of Life": {
    "level": 4,
    "castingTime": "1 action",
    "range": "Self (30-foot radius)",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 10 minutes",
    "description": "A 30-foot aura radiates from you for the duration. You and friendly creatures in the aura have resistance to necrotic damage, and their hit point maximum cannot be reduced. A non-hostile living creature at 0 hit points in the aura regains 1 hit point at the start of its turn."
  },
  "Aura of Purity": {
    "level": 4,
    "castingTime": "1 action",
    "range": "Self (30-foot radius)",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 10 minutes",
    "description": "A 30-foot aura radiates from you for the duration. You and friendly creatures in the aura have resistance to poison damage and advantage on saving throws against spells and other effects that cause the blinded, charmed, deafened, frightened, paralyzed, poisoned, or stunned condition."
  },
  "Blight": {
    "level": 4,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "Necromantic energy washes over a creature of your choice that you can see within range, draining moisture and vitality from it. The target must make a constitution saving throw. The target takes 8d8 necrotic damage on a failed save, or half as much damage on a successful one. The spell has no effect on undead or constructs.\n\nIf you target a plant creature or a magical plant, it makes the saving throw with disadvantage, and the spell deals maximum damage to it.\n\nIf you target a nonmagical plant that isn't a creature, such as a tree or shrub, it doesn't make a saving throw; it simply withers and dies.\n\nAt Higher Levels: When you cast this spell using a spell slot of 5th level of higher, the damage increases by 1d8 for each slot level above 4th."
  },
  "Confusion": {
    "level": 4,
    "castingTime": "1 action",
    "range": "90 feet",
    "components": "V, S, M (Three walnut shells.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "This spell assaults and twists creatures' minds, spawning delusions and provoking uncontrolled action. Each creature in a 10-foot-radius sphere centered on a point you choose within range must succeed on a Wisdom saving throw when you cast this spell or be affected by it.\n\nAn affected target can't take reactions and must roll a d10 at the start of each of its turns to determine its behavior for that turn.\n\n| d10 | Behavior |\n\n|---|---|\n\n| 1 | The creature uses all its movement to move in a random direction. To determine the direction, roll a d8 and assign a direction to each die face. The creature doesn't take an action this turn. |\n\n| 2-6 | The creature doesn't move or take actions this turn. |\n\n| 7-8 | The creature uses its action to make a melee attack against a randomly determined creature within its reach. If there is no creature within its reach, the creature does nothing this turn. |\n\n| 9-10 | The creature can act and move normally. |\n\nAt the end of each of its turns, an affected target can make a Wisdom saving throw. If it succeeds, this effect ends for that target.\n\nAt Higher Levels: When you cast this spell using a spell slot of 5th level or higher, the radius of the sphere increases by 5 feet for each slot level above 4th."
  },
  "Death Ward": {
    "level": 4,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S",
    "duration": "8 hours",
    "description": "You touch a creature and grant it a measure of protection from death.\n\nThe first time the target would drop to 0 hit points as a result of taking damage, the target instead drops to 1 hit point, and the spell ends.\n\nIf the spell is still in effect when the target is subjected to an effect that would kill it instantaneously without dealing damage, that effect is instead negated against the target, and the spell ends."
  },
  "Freedom of Movement": {
    "level": 4,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (A leather strap, bound around the arm or a similar appendage.)",
    "duration": "1 hour",
    "description": "You touch a willing creature. For the duration, the target's movement is unaffected by difficult terrain, and spells and other magical effects can neither reduce the target's speed nor cause the target to be paralyzed or restrained.\n\nThe target can also spend 5 feet of movement to automatically escape from nonmagical restraints, such as manacles or a creature that has it grappled. Finally, being underwater imposes no penalties on the target's movement or attacks."
  },
  "Grasping Vine": {
    "level": 4,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 1 minute",
    "description": "You conjure a vine in an unoccupied space you can see. As a bonus action, you can direct it to lash at a creature within 30 feet of it; the target must succeed on a Dexterity saving throw or be pulled up to 20 feet toward the vine."
  },
  "Greater Invisibility": {
    "level": 4,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You or a creature you touch becomes invisible until the spell ends. Anything the target is wearing or carrying is invisible as long as it is on the target's person."
  },
  "Hallucinatory Terrain": {
    "level": 4,
    "castingTime": "10 minutes",
    "range": "300 feet",
    "components": "V, S, M (A stone, a twig, and a bit of green plant.)",
    "duration": "24 hours",
    "description": "You make natural terrain in a 150-foot cube in range look, sound, and smell like some other sort of natural terrain. Thus, open fields or a road can be made to resemble a swamp, hill, crevasse, or some other difficult or impassable terrain. A pond can be made to seem like a grassy meadow, a precipice like a gentle slope, or a rock-strewn gully like a wide and smooth road. Manufactured structures, equipment, and creatures within the area aren't changed in appearance.\n\nThe tactile characteristics of the terrain are unchanged, so creatures entering the area are likely to see through the illusion. If the difference isn't obvious by touch, a creature carefully examining the illusion can attempt an Intelligence (Investigation) check against your spell save DC to disbelieve it. A creature who discerns the illusion for what it is, sees it as a vague image superimposed on the terrain."
  },
  "Polymorph": {
    "level": 4,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S, M (A caterpillar cocoon.)",
    "duration": "Concentration, up to Up to 1 hour",
    "description": "This spell transforms a creature that you can see within range into a new form. An unwilling creature must make a wisdom saving throw to avoid the effect. A shapechanger automatically succeeds on this saving throw.\n\nThe transformation lasts for the duration, or until the target drops to 0 hit points or dies. The new form can be any beast whose challenge rating is equal to or less than the target's (or the target's level, if it doesn't have a challenge rating). The target's game statistics, including mental ability scores, are replaced by the statistics of the chosen beast. It retains its alignment and personality.\n\nThe target assumes the hit points of its new form. When it reverts to its normal form, the creature returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn't reduce the creature's normal form to 0 hit points, it isn't knocked unconscious.\n\nThe creature is limited in the actions it can perform by the nature of its new form, and it can't speak, cast spells, or take any other action that requires hands or speech.\n\nThe target's gear melds into the new form. The creature can't activate, use, wield, or otherwise benefit from any of its equipment."
  },
  "Awaken": {
    "level": 5,
    "castingTime": "8 hours",
    "range": "Touch",
    "components": "V, S, M (An agate worth at least 1,000 gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "After spending the casting time tracing magical pathways within a precious gemstone, you touch a Huge or smaller beast or plant. The target must have either no Intelligence score or an Intelligence of 3 or less. The target gains an Intelligence of 10. The target also gains the ability to speak one language you know. If the target is a plant, it gains the ability to move its limbs, roots, vines, creepers, and so forth, and it gains senses similar to a human's. Your GM chooses statistics appropriate for the awakened plant, such as the statistics for the awakened shrub or the awakened tree.\n\nThe awakened beast or plant is charmed by you for 30 days or until you or your companions do anything harmful to it. When the charmed condition ends, the awakened creature chooses whether to remain friendly to you, based on how you treated it while it was charmed."
  },
  "Circle of Power": {
    "level": 5,
    "castingTime": "1 action",
    "range": "Self (30-foot radius)",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 10 minutes",
    "description": "A 30-foot aura radiates from you. Friendly creatures in the area have advantage on saving throws against spells and other magical effects. When an affected creature succeeds on a saving throw against a spell or magical effect that normally deals half damage on a success, it instead takes no damage."
  },
  "Contagion": {
    "level": 5,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S",
    "duration": "7 days",
    "description": "Your touch inflicts disease. Make a melee spell attack against a creature within your reach. On a hit, you afflict the creature with a disease of your choice from any of the ones described below.\n\nAt the end of each of the target's turns, it must make a constitution saving throw. After failing three of these saving throws, the disease's effects last for the duration, and the creature stops making these saves. After succeeding on three of these saving throws, the creature recovers from the disease, and the spell ends.\n\nSince this spell induces a natural disease in its target, any effect that removes a disease or otherwise ameliorates a disease's effects apply to it.\n\n***Blinding Sickness.*** Pain grips the creature's mind, and its eyes turn milky white. The creature has disadvantage on wisdom checks and wisdom saving throws and is blinded.\n\n***Filth Fever.*** A raging fever sweeps through the creature's body. The creature has disadvantage on strength checks, strength saving throws, and attack rolls that use Strength.\n\n***Flesh Rot.*** The creature's flesh decays. The creature has disadvantage on Charisma checks and vulnerability to all damage.\n\n***Mindfire.*** The creature's mind becomes feverish. The creature has disadvantage on intelligence checks and intelligence saving throws, and the creature behaves as if under the effects of the confusion spell during combat.\n\n***Seizure.*** The creature is overcome with shaking. The creature has disadvantage on dexterity checks, dexterity saving throws, and attack rolls that use Dexterity.\n\n***Slimy Doom.*** The creature begins to bleed uncontrollably. The creature has disadvantage on constitution checks and constitution saving throws. In addition, whenever the creature takes damage, it is stunned until the end of its next turn."
  },
  "Greater Restoration": {
    "level": 5,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (Diamond dust worth at least 100gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "You imbue a creature you touch with positive energy to undo a debilitating effect. You can reduce the target's exhaustion level by one, or end one of the following effects on the target:\n\n- One effect that charmed or petrified the target\n\n- One curse, including the target's attunement to a cursed magic item\n\n- Any reduction to one of the target's ability scores\n\n- One effect reducing the target's hit point maximum"
  },
  "Hold Monster": {
    "level": 5,
    "castingTime": "1 action",
    "range": "90 feet",
    "components": "V, S, M (A small piece of iron.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "Choose a creature you can see and reach. The target must make a saving throw of Wisdom or be paralyzed for the duration of the spell. This spell has no effect against the undead. At the end of each round, the target can make a new saving throw of Wisdom. If successful, the spell ends for the creature.\n\nAt Higher Levels: When you cast this spell using a level 6 or higher location, you can target an additional creature for each level of location beyond the fifth. The creatures must be within 30 feet o f each other when you target them."
  },
  "Mass Cure Wounds": {
    "level": 5,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "A wave of healing energy washes out from a point of your choice within range. Choose up to six creatures in a 30-foot-radius sphere centered on that point. Each target regains hit points equal to 3d8 + your spellcasting ability modifier. This spell has no effect on undead or constructs.\n\nAt Higher Levels: When you cast this spell using a spell slot of 6th level or higher, the healing increases by 1d8 for each slot level above 5th."
  },
  "Raise Dead": {
    "level": 5,
    "castingTime": "1 hour",
    "range": "Touch",
    "components": "V, S, M (A diamond worth at least 500gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "You return a dead creature you touch to life, provided that it has been dead no longer than 10 days. If the creature's soul is both willing and at liberty to rejoin the body, the creature returns to life with 1 hit point.\n\nThis spell also neutralizes any poisons and cures nonmagical diseases that affected the creature at the time it died. This spell doesn't, however, remove magical diseases, curses, or similar effects; if these aren't first removed prior to casting the spell, they take effect when the creature returns to life. The spell can't return an undead creature to life.\n\nThis spell closes all mortal wounds, but it doesn't restore missing body parts. If the creature is lacking body parts or organs integral for its survival--its head, for instance--the spell automatically fails.\n\nComing back from the dead is an ordeal. The target takes a -4 penalty to all attack rolls, saving throws, and ability checks. Every time the target finishes a long rest, the penalty is reduced by 1 until it disappears."
  },
  "Skill Empowerment": {
    "level": 5,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (see spell rules)",
    "duration": "Concentration, up to 1 minute",
    "description": "You touch one willing creature and choose one skill in which it is proficient. Until the spell ends, the creature doubles its proficiency bonus for ability checks using that skill."
  },
  "Wall of Stone": {
    "level": 5,
    "castingTime": "1 action",
    "range": "120 feet",
    "components": "V, S, M (A small block of granite.)",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "A nonmagical wall of solid stone springs into existence at a point you choose within range. The wall is 6 inches thick and is composed of ten 10-foot-by-10-foot panels. Each panel must be contiguous with at least one other panel. Alternatively, you can create 10-foot-by-20-foot panels that are only 3 inches thick.\n\nIf the wall cuts through a creature's space when it appears, the creature is pushed to one side of the wall (your choice). If a creature would be surrounded on all sides by the wall (or the wall and another solid surface), that creature can make a dexterity saving throw. On a success, it can use its reaction to move up to its speed so that it is no longer enclosed by the wall.\n\nThe wall can have any shape you desire, though it can't occupy the same space as a creature or object. The wall doesn't need to be vertical or rest on any firm foundation. It must, however, merge with and be solidly supported by existing stone. Thus, you can use this spell to bridge a chasm or create a ramp.\n\nIf you create a span greater than 20 feet in length, you must halve the size of each panel to create supports. You can crudely shape the wall to create crenellations, battlements, and so on.\n\nThe wall is an object made of stone that can be damaged and thus breached. Each panel has AC 15 and 30 hit points per inch of thickness. Reducing a panel to 0 hit points destroys it and might cause connected panels to collapse at the GM's discretion.\n\nIf you maintain your concentration on this spell for its whole duration, the wall becomes permanent and can't be dispelled. Otherwise, the wall disappears when the spell ends."
  },
  "Find the Path": {
    "level": 6,
    "castingTime": "1 minute",
    "range": "Self",
    "components": "V, S, M (A set of divinatory tools--such as bones, ivory sticks, cards, teeth, or carved runes--worth 100gp and an object from the location you wish to find.)",
    "duration": "Concentration, up to Up to 24 hours",
    "description": "This spell allows you to find the shortest, most direct physical route to a specific fixed location that you are familiar with on the same plane of existence. If you name a destination on another plane of existence, a destination that moves (such as a mobile fortress), or a destination that isn't specific (such as \"a green dragon's lair\"), the spell fails.\n\nFor the duration, as long as you are on the same plane of existence as the destination, you know how far it is and in what direction it lies. While you are traveling there, whenever you are presented with a choice of paths along the way, you automatically determine which path is the shortest and most direct route (but not necessarily the safest route) to the destination."
  },
  "Globe of Invulnerability": {
    "level": 6,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (A glass or crystal bead that shatters when the spell ends.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "An immobile, faintly shimmering barrier springs into existence in a 10-foot radius around you and remains for the duration.\n\nAny spell of 5th level or lower cast from outside the barrier can't affect creatures or objects within it, even if the spell is cast using a higher level spell slot. Such a spell can target creatures and objects within the barrier, but the spell has no effect on them. Similarly, the area within the barrier is excluded from the areas affected by such spells.\n\nAt Higher Levels: When you cast this spell using a spell slot of 7th level or higher, the barrier blocks spells of one level higher for each slot level above 6th."
  },
  "Heal": {
    "level": 6,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "Choose a creature that you can see within range. A surge of positive energy washes through the creature, causing it to regain 70 hit points. This spell also ends blindness, deafness, and any diseases affecting the target. This spell has no effect on constructs or undead.\n\nAt Higher Levels: When you cast this spell using a spell slot of 7th level or higher, the amount of healing increases by 10 for each slot level above 6th."
  },
  "Heroes' Feast": {
    "level": 6,
    "castingTime": "10 minutes",
    "range": "30 feet",
    "components": "V, S, M (A gem-encrusted bowl worth at least 1,000gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "You bring forth a great feast, including magnificent food and drink. The feast takes 1 hour to consume and disappears at the end of that time, and the beneficial effects don't set in until this hour is over. Up to twelve other creatures can partake of the feast.\n\nA creature that partakes of the feast gains several benefits. The creature is cured of all diseases and poison, becomes immune to poison and being frightened, and makes all wisdom saving throws with advantage. Its hit point maximum also increases by 2d10, and it gains the same number of hit points. These benefits last for 24 hours."
  },
  "Mass Suggestion": {
    "level": 6,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, M (A snake's tongue and either a bit of honeycomb or a drop of sweet oil.)",
    "duration": "24 hours",
    "description": "You suggest a course of activity (limited to a sentence or two) and magically influence up to twelve creatures of your choice that you can see within range and that can hear and understand you. Creatures that can't be charmed are immune to this effect. The suggestion must be worded in such a manner as to make the course of action sound reasonable. Asking the creature to stab itself, throw itself onto a spear, immolate itself, or do some other obviously harmful act automatically negates the effect of the spell.\n\nEach target must make a wisdom saving throw. On a failed save, it pursues the course of action you described to the best of its ability. The suggested course of action can continue for the entire duration. If the suggested activity can be completed in a shorter time, the spell ends when the subject finishes what it was asked to do.\n\nYou can also specify conditions that will trigger a special activity during the duration. For example, you might suggest that a group of soldiers give all their money to the first beggar they meet. If the condition isn't met before the spell ends, the activity isn't performed.\n\nIf you or any of your companions damage a creature affected by this spell, the spell ends for that creature.\n\nAt Higher Levels: When you cast this spell using a 7th-level spell slot, the duration is 10 days. When you use an 8th-level spell slot, the duration is 30 days. When you use a 9th-level spell slot, the duration is a year and a day."
  },
  "Sunbeam": {
    "level": 6,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (A magnifying glass.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "A beam of brilliant light flashes out from your hand in a 5-foot-wide, 60-foot-long line. Each creature in the line must make a constitution saving throw. On a failed save, a creature takes 6d8 radiant damage and is blinded until your next turn. On a successful save, it takes half as much damage and isn't blinded by this spell. Undead and oozes have disadvantage on this saving throw.\n\nYou can create a new line of radiance as your action on any turn until the spell ends.\n\nFor the duration, a mote of brilliant radiance shines in your hand. It sheds bright light in a 30-foot radius and dim light for an additional 30 feet. This light is sunlight."
  },
  "Transport via Plants": {
    "level": 6,
    "castingTime": "1 action",
    "range": "10 feet",
    "components": "V, S",
    "duration": "1 round",
    "description": "This spell creates a magical link between a Large or larger inanimate plant within range and another plant, at any distance, on the same plane of existence. You must have seen or touched the destination plant at least once before. For the duration, any creature can step into the target plant and exit from the destination plant by using 5 feet of movement."
  },
  "True Seeing": {
    "level": 6,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (An ointment for the eyes that costs 25gp; is made from mushroom powder, saffron, and fat; and is consumed by the spell.)",
    "duration": "1 hour",
    "description": "This spell gives the willing creature you touch the ability to see things as they actually are. For the duration, the creature has truesight, notices secret doors hidden by magic, and can see into the Ethereal Plane, all out to a range of 120 feet."
  },
  "Wall of Thorns": {
    "level": 6,
    "castingTime": "1 action",
    "range": "120 feet",
    "components": "V, S, M (A handful of thorns.)",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "You create a wall of tough, pliable, tangled brush bristling with needle-sharp thorns. The wall appears within range on a solid surface and lasts for the duration. You choose to make the wall up to 60 feet long, 10 feet high, and 5 feet thick or a circle that has a 20-foot diameter and is up to 20 feet high and 5 feet thick. The wall blocks line of sight.\n\nWhen the wall appears, each creature within its area must make a dexterity saving throw. On a failed save, a creature takes 7d8 piercing damage, or half as much damage on a successful save.\n\nA creature can move through the wall, albeit slowly and painfully. For every 1 foot a creature moves through the wall, it must spend 4 feet of movement. Furthermore, the first time a creature enters the wall on a turn or ends its turn there, the creature must make a dexterity saving throw. It takes 7d8 slashing damage on a failed save, or half as much damage on a successful one.\n\nAt Higher Levels: When you cast this spell using a spell slot of 7th level or higher, both types of damage increase by 1d8 for each slot level above 6th."
  },
  "Etherealness": {
    "level": 7,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S",
    "duration": "8 hours",
    "description": "You step into the border regions of the Ethereal Plane, in the area where it overlaps with your current plane. You remain in the Border Ethereal for the duration or until you use your action to dismiss the spell. During this time, you can move in any direction. If you move up or down, every foot of movement costs an extra foot. You can see and hear the plane you originated from, but everything there looks gray, and you can't see anything more than 60 feet away.\n\nWhile on the Ethereal Plane, you can only affect and be affected by other creatures on that plane. Creatures that aren't on the Ethereal Plane can't perceive you and can't interact with you, unless a special ability or magic has given them the ability to do so.\n\nYou ignore all objects and effects that aren't on the Ethereal Plane, allowing you to move through objects you perceive on the plane you originated from.\n\nWhen the spell ends, you immediately return to the plane you originated from in the spot you currently occupy. If you occupy the same spot as a solid object or creature when this happens, you are immediately shunted to the nearest unoccupied space that you can occupy and take force damage equal to twice the number of feet you are moved.\n\nThis spell has no effect if you cast it while you are on the Ethereal Plane or a plane that doesn't border it, such as one of the Outer Planes.\n\nAt Higher Levels: When you cast this spell using a spell slot of 8th level or higher, you can target up to three willing creatures (including you) for each slot level above 7th. The creatures must be within 10 feet of you when you cast the spell."
  },
  "Forcecage": {
    "level": 7,
    "castingTime": "1 action",
    "range": "100 feet",
    "components": "V, S, M (Ruby dust worth 1,500 gp.)",
    "duration": "1 hour",
    "description": "An immobile, invisible, cube-shaped prison composed of magical force springs into existence around an area you choose within range. The prison can be a cage or a solid box, as you choose.\n\nA prison in the shape of a cage can be up to 20 feet on a side and is made from 1/2-inch diameter bars spaced 1/2 inch apart.\n\nA prison in the shape of a box can be up to 10 feet on a side, creating a solid barrier that prevents any matter from passing through it and blocking any spells cast into or out from the area.\n\nWhen you cast the spell, any creature that is completely inside the cage's area is trapped. Creatures only partially within the area, or those too large to fit inside the area, are pushed away from the center of the area until they are completely outside the area.\n\nA creature inside the cage can't leave it by nonmagical means. If the creature tries to use teleportation or interplanar travel to leave the cage, it must first make a charisma saving throw. On a success, the creature can use that magic to exit the cage. On a failure, the creature can't exit the cage and wastes the use of the spell or effect. The cage also extends into the Ethereal Plane, blocking ethereal travel.\n\nThis spell can't be dispelled by dispel magic."
  },
  "Mirage Arcane": {
    "level": 7,
    "castingTime": "10 minutes",
    "range": "Sight",
    "components": "V, S",
    "duration": "10 days",
    "description": "You make terrain in an area up to 1 mile square look, sound, smell, and even feel like some other sort of terrain. The terrain's general shape remains the same, however. Open fields or a road could be made to resemble a swamp, hill, crevasse, or some other difficult or impassable terrain. A pond can be made to seem like a grassy meadow, a precipice like a gentle slope, or a rock-strewn gully like a wide and smooth road.\n\nSimilarly, you can alter the appearance of structures, or add them where none are present. The spell doesn't disguise, conceal, or add creatures.\n\nThe illusion includes audible, visual, tactile, and olfactory elements, so it can turn clear ground into difficult terrain (or vice versa) or otherwise impede movement through the area. Any piece of the illusory terrain (such as a rock or stick) that is removed from the spell's area disappears immediately.\n\nCreatures with truesight can see through the illusion to the terrain's true form; however, all other elements of the illusion remain, so while the creature is aware of the illusion's presence, the creature can still physically interact with the illusion."
  },
  "Plane Shift": {
    "level": 7,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S, M (A forked, metal rod worth at least 250 gp, attuned to a particular plane of existence.)",
    "duration": "Instantaneous",
    "description": "You and up to eight willing creatures who link hands in a circle are transported to a different plane of existence. You can specify a target destination in general terms, such as the City of Brass on the Elemental Plane of Fire or the palace of Dispater on the second level of the Nine Hells, and you appear in or near that destination. If you are trying to reach the City of Brass, for example, you might arrive in its Street of Steel, before its Gate of Ashes, or looking at the city from across the Sea of Fire, at the GM's discretion.\n\nAlternatively, if you know the sigil sequence of a teleportation circle on another plane of existence, this spell can take you to that circle. If the teleportation circle is too small to hold all the creatures you transported, they appear in the closest unoccupied spaces next to the circle.\n\nYou can use this spell to banish an unwilling creature to another plane. Choose a creature within your reach and make a melee spell attack against it. On a hit, the creature must make a charisma saving throw. If the creature fails this save, it is transported to a random location on the plane of existence you specify. A creature so transported must find its own way back to your current plane of existence."
  },
  "Regenerate": {
    "level": 7,
    "castingTime": "1 minute",
    "range": "Touch",
    "components": "V, S, M (A prayer wheel and holy water.)",
    "duration": "1 hour",
    "description": "You touch a creature and stimulate its natural healing ability. The target regains 4d8 + 15 hit points. For the duration of the spell, the target regains 1 hit point at the start of each of its turns (10 hit points each minute).\n\nThe target's severed body members (fingers, legs, tails, and so on), if any, are restored after 2 minutes. If you have the severed part and hold it to the stump, the spell instantaneously causes the limb to knit to the stump."
  },
  "Resurrection": {
    "level": 7,
    "castingTime": "1 hour",
    "range": "Touch",
    "components": "V, S, M (A diamond worth at least 1,000gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "You touch a dead creature that has been dead for no more than a century, that didn't die of old age, and that isn't undead. If its soul is free and willing, the target returns to life with all its hit points.\n\nThis spell neutralizes any poisons and cures normal diseases afflicting the creature when it died. It doesn't, however, remove magical diseases, curses, and the like; if such effects aren't removed prior to casting the spell, they afflict the target on its return to life.\n\nThis spell closes all mortal wounds and restores any missing body parts.\n\nComing back from the dead is an ordeal. The target takes a -4 penalty to all attack rolls, saving throws, and ability checks. Every time the target finishes a long rest, the penalty is reduced by 1 until it disappears.\n\nCasting this spell to restore life to a creature that has been dead for one year or longer taxes you greatly. Until you finish a long rest, you can't cast spells again, and you have disadvantage on all attack rolls, ability checks, and saving throws."
  },
  "Reverse Gravity": {
    "level": 7,
    "castingTime": "1 action",
    "range": "100 feet",
    "components": "V, S, M (A lodestone and iron filings.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "This spell reverses gravity in a 50-foot-radius, 100-foot high cylinder centered on a point within range. All creatures and objects that aren't somehow anchored to the ground in the area fall upward and reach the top of the area when you cast this spell. A creature can make a dexterity saving throw to grab onto a fixed object it can reach, thus avoiding the fall.\n\nIf some solid object (such as a ceiling) is encountered in this fall, falling objects and creatures strike it just as they would during a normal downward fall. If an object or creature reaches the top of the area without striking anything, it remains there, oscillating slightly, for the duration.\n\nAt the end of the duration, affected objects and creatures fall back down."
  },
  "Symbol": {
    "level": 7,
    "castingTime": "1 minute",
    "range": "Touch",
    "components": "V, S, M (Mercury, phosphorus, and powdered diamond and opal with a total value of at least 1,000 gp, which the spell consumes.)",
    "duration": "Until dispelled",
    "description": "When you cast this spell, you inscribe a harmful glyph either on a surface (such as a section of floor, a wall, or a table) or within an object that can be closed to conceal the glyph (such as a book, a scroll, or a treasure chest). If you choose a surface, the glyph can cover an area of the surface no larger than 10 feet in diameter. If you choose an object, that object must remain in its place; if the object is moved more than 10 feet from where you cast this spell, the glyph is broken, and the spell ends without being triggered.\n\nThe glyph is nearly invisible, requiring an Intelligence (Investigation) check against your spell save DC to find it.\n\nYou decide what triggers the glyph when you cast the spell. For glyphs inscribed on a surface, the most typical triggers include touching or stepping on the glyph, removing another object covering it, approaching within a certain distance of it, or manipulating the object that holds it. For glyphs inscribed within an object, the most common triggers are opening the object, approaching within a certain distance of it, or seeing or reading the glyph.\n\nYou can further refine the trigger so the spell is activated only under certain circumstances or according to a creature's physical characteristics (such as height or weight), or physical kind (for example, the ward could be set to affect hags or shapechangers). You can also specify creatures that don't trigger the glyph, such as those who say a certain password.\n\nWhen you inscribe the glyph, choose one of the options below for its effect. Once triggered, the glyph glows, filling a 60-foot-radius sphere with dim light for 10 minutes, after which time the spell ends. Each creature in the sphere when the glyph activates is targeted by its effect, as is a creature that enters the sphere for the first time on a turn or ends its turn there.\n\n***Death.*** Each target must make a constitution saving throw, taking 10d 10 necrotic damage on a failed save, or half as much damage on a successful save.\n\n***Discord.*** Each target must make a constitution saving throw. On a failed save, a target bickers and argues with other creatures for 1 minute. During this time, it is incapable of meaningful communication and has disadvantage on attack rolls and ability checks.\n\n***Fear.*** Each target must make a wisdom saving throw and becomes frightened for 1 minute on a failed save. While frightened, the target drops whatever it is holding and must move at least 30 feet away from the glyph on each of its turns, if able.\n\n***Hopelessness.*** Each target must make a charisma saving throw. On a failed save, the target is overwhelmed with despair for 1 minute. During this time, it can't attack or target any creature with harmful abilities, spells, or other magical effects.\n\n***Insanity.*** Each target must make an intelligence saving throw. On a failed save, the target is driven insane for 1 minute. An insane creature can't take actions, can't understand what other creatures say, can't read, and speaks only in gibberish. The GM controls its movement, which is erratic.\n\n***Pain.*** Each target must make a constitution saving throw and becomes incapacitated with excruciating pain for 1 minute on a failed save.\n\n***Sleep.*** Each target must make a wisdom saving throw and falls unconscious for 10 minutes on a failed save. A creature awakens if it takes damage or if someone uses an action to shake or slap it awake.\n\n***Stunning.*** Each target must make a wisdom saving throw and becomes stunned for 1 minute on a failed save."
  },
  "Animal Shapes": {
    "level": 8,
    "castingTime": "1 action",
    "range": "30 feet",
    "components": "V, S",
    "duration": "Concentration, up to Up to 24 hours",
    "description": "Your magic turns others into beasts. Choose any number of willing creatures that you can see within range. You transform each target into the form of a Large or smaller beast with a challenge rating of 4 or lower. On subsequent turns, you can use your action to transform affected creatures into new forms.\n\nThe transformation lasts for the duration for each target, or until the target drops to 0 hit points or dies. You can choose a different form for each target. A target's game statistics are replaced by the statistics of the chosen beast, though the target retains its alignment and Intelligence, Wisdom, and Charisma scores. The target assumes the hit points of its new form, and when it reverts to its normal form, it returns to the number of hit points it had before it transformed. If it reverts as a result of dropping to 0 hit points, any excess damage carries over to its normal form. As long as the excess damage doesn't reduce the creature's normal form to 0 hit points, it isn't knocked unconscious. The creature is limited in the actions it can perform by the nature of its new form, and it can't speak or cast spells.\n\nThe target's gear melds into the new form. The target can't activate, wield, or otherwise benefit from any of its equipment."
  },
  "Antimagic Field": {
    "level": 8,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (A pinch of powdered iron or iron filings.)",
    "duration": "Concentration, up to Up to 1 hour",
    "description": "A 10-foot-radius invisible sphere of antimagic surrounds you. This area is divorced from the magical energy that suffuses the multiverse. Within the sphere, spells can't be cast, summoned creatures disappear, and even magic items become mundane. Until the spell ends, the sphere moves with you, centered on you.\n\nSpells and other magical effects, except those created by an artifact or a deity, are suppressed in the sphere and can't protrude into it. A slot expended to cast a suppressed spell is consumed. While an effect is suppressed, it doesn't function, but the time it spends suppressed counts against its duration.\n\n***Targeted Effects.*** Spells and other magical effects, such as magic missile and charm person, that target a creature or an object in the sphere have no effect on that target.\n\n***Areas of Magic.*** The area of another spell or magical effect, such as fireball, can't extend into the sphere. If the sphere overlaps an area of magic, the part of the area that is covered by the sphere is suppressed. For example, the flames created by a wall of fire are suppressed within the sphere, creating a gap in the wall if the overlap is large enough.\n\n***Spells.*** Any active spell or other magical effect on a creature or an object in the sphere is suppressed while the creature or object is in it.\n\n***Magic Items.*** The properties and powers of magic items are suppressed in the sphere. For example, a +1 longsword in the sphere functions as a nonmagical longsword.\n\nA magic weapon's properties and powers are suppressed if it is used against a target in the sphere or wielded by an attacker in the sphere. If a magic weapon or a piece of magic ammunition fully leaves the sphere (for example, if you fire a magic arrow or throw a magic spear at a target outside the sphere), the magic of the item ceases to be suppressed as soon as it exits.\n\n***Magical Travel.*** Teleportation and planar travel fail to work in the sphere, whether the sphere is the destination or the departure point for such magical travel. A portal to another location, world, or plane of existence, as well as an opening to an extradimensional space such as that created by the rope trick spell, temporarily closes while in the sphere.\n\n***Creatures and Objects.*** A creature or object summoned or created by magic temporarily winks out of existence in the sphere. Such a creature instantly reappears once the space the creature occupied is no longer within the sphere.\n\n***Dispel Magic.*** Spells and magical effects such as dispel magic have no effect on the sphere. Likewise, the spheres created by different antimagic field spells don't nullify each other."
  },
  "Control Weather": {
    "level": 8,
    "castingTime": "10 minutes",
    "range": "Self",
    "components": "V, S, M (Burning incense and bits of earth and wood mixed in water.)",
    "duration": "Concentration, up to Up to 8 hours",
    "description": "You take control of the weather within 5 miles of you for the duration. You must be outdoors to cast this spell. Moving to a place where you don't have a clear path to the sky ends the spell early.\n\nWhen you cast the spell, you change the current weather conditions, which are determined by the GM based on the climate and season. You can change precipitation, temperature, and wind. It takes 1d4 x 10 minutes for the new conditions to take effect. Once they do so, you can change the conditions again. When the spell ends, the weather gradually returns to normal.\n\nWhen you change the weather conditions, find a current condition on the following tables and change its stage by one, up or down. When changing the wind, you can change its direction.\n\n##### Precipitation\n\n| Stage | Condition |\n\n|---|---|\n\n| 1 | Clear |\n\n| 2 | Light clouds |\n\n| 3 | Overcast or ground fog |\n\n| 4 | Rain, hail, or snow |\n\n| 5 | Torrential rain, driving hail, or blizzard |\n\n##### Temperature\n\n| Stage | Condition |\n\n|---|---|\n\n| 1 | Unbearable heat |\n\n| 2 | Hot |\n\n| 3 | Warm |\n\n| 4 | Cool |\n\n| 5 | Cold |\n\n| 6 | Arctic cold |\n\n##### Wind\n\n| Stage | Condition |\n\n|---|---|\n\n| 1 | Calm |\n\n| 2 | Moderate wind |\n\n| 3 | Strong wind |\n\n| 4 | Gale |\n\n| 5 | Storm |"
  },
  "Earthquake": {
    "level": 8,
    "castingTime": "1 action",
    "range": "500 feet",
    "components": "V, S, M (A pinch of dirt, a piece of rock, and a lump of clay.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "You create a seismic disturbance at a point on the ground that you can see within range. For the duration, an intense tremor rips through the ground in a 100-foot-radius circle centered on that point and shakes creatures and structures in contact with the ground in that area.\n\nThe ground in the area becomes difficult terrain. Each creature on the ground that is concentrating must make a constitution saving throw. On a failed save, the creature's concentration is broken.\n\nWhen you cast this spell and at the end of each turn you spend concentrating on it, each creature on the ground in the area must make a dexterity saving throw. On a failed save, the creature is knocked prone.\n\nThis spell can have additional effects depending on the terrain in the area, as determined by the GM.\n\nFissures. Fissures open throughout the spell's area at the start of your next turn after you cast the spell. A total of 1d6 such fissures open in locations chosen by the GM. Each is 1d10 x 10 feet deep, 10 feet wide, and extends from one edge of the spell's area to the opposite side. A creature standing on a spot where a fissure opens must succeed on a dexterity saving throw or fall in. A creature that successfully saves moves with the fissure's edge as it opens.\n\nA fissure that opens beneath a structure causes it to automatically collapse (see below).\n\nStructures. The tremor deals 50 bludgeoning damage to any structure in contact with the ground in the area when you cast the spell and at the start of each of your turns until the spell ends. If a structure drops to 0 hit points, it collapses and potentially damages nearby creatures. A creature within half the distance of a structure's height must make a dexterity saving throw. On a failed save, the creature takes 5d6 bludgeoning damage, is knocked prone, and is buried in the rubble, requiring a DC 20 Strength (Athletics) check as an action to escape. The GM can adjust the DC higher or lower, depending on the nature of the rubble. On a successful save, the creature takes half as much damage and doesn't fall prone or become buried."
  },
  "Feeblemind": {
    "level": 8,
    "castingTime": "1 action",
    "range": "150 feet",
    "components": "V, S, M (A handful of clay, crystal, glass, or mineral spheres.)",
    "duration": "Instantaneous",
    "description": "You blast the mind of a creature that you can see within range, attempting to shatter its intellect and personality. The target takes 4d6 psychic damage and must make an intelligence saving throw.\n\nOn a failed save, the creature's Intelligence and Charisma scores become 1. The creature can't cast spells, activate magic items, understand language, or communicate in any intelligible way. The creature can, however, identify its friends, follow them, and even protect them.\n\nAt the end of every 30 days, the creature can repeat its saving throw against this spell. If it succeeds on its saving throw, the spell ends.\n\nThe spell can also be ended by greater restoration, heal, or wish."
  },
  "Holy Aura": {
    "level": 8,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (A tiny reliquary worth at least 1,000gp containing a sacred relic, such as a scrap of cloth from a saint's robe or a piece of parchment from a religious text.)",
    "duration": "Concentration, up to Up to 1 minute",
    "description": "Divine light washes out from you and coalesces in a soft radiance in a 30-foot radius around you. Creatures of your choice in that radius when you cast this spell shed dim light in a 5-foot radius and have advantage on all saving throws, and other creatures have disadvantage on attack rolls against them until the spell ends. In addition, when a fiend or an undead hits an affected creature with a melee attack, the aura flashes with brilliant light. The attacker must succeed on a constitution saving throw or be blinded until the spell ends."
  },
  "Maze": {
    "level": 8,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "Concentration, up to Up to 10 minutes",
    "description": "You banish a creature that you can see within range into a labyrinthine demiplane. The target remains there for the duration or until it escapes the maze.\n\nThe target can use its action to attempt to escape. When it does so, it makes a DC 20 Intelligence check. If it succeeds, it escapes, and the spell ends (a minotaur or goristro demon automatically succeeds).\n\nWhen the spell ends, the target reappears in the space it left or, if that space is occupied, in the nearest unoccupied space."
  },
  "Mind Blank": {
    "level": 8,
    "castingTime": "1 action",
    "range": "Touch",
    "components": "V, S",
    "duration": "24 hours",
    "description": "Until the spell ends, one willing creature you touch is immune to psychic damage, any effect that would sense its emotions or read its thoughts, divination spells, and the charmed condition. The spell even foils wish spells and spells or effects of similar power used to affect the target's mind or to gain information about the target."
  },
  "Foresight": {
    "level": 9,
    "castingTime": "1 minute",
    "range": "Touch",
    "components": "V, S, M (A hummingbird feather.)",
    "duration": "8 hours",
    "description": "You touch a willing creature and bestow a limited ability to see into the immediate future. For the duration, the target can't be surprised and has advantage on attack rolls, ability checks, and saving throws. Additionally, other creatures have disadvantage on attack rolls against the target for the duration.\n\nThis spell immediately ends if you cast it again before its duration ends."
  },
  "Mass Heal": {
    "level": 9,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "Instantaneous",
    "description": "A flood of healing energy flows from you into injured creatures around you. You restore up to 700 hit points, divided as you choose among any number of creatures that you can see within range. Creatures healed by this spell are also cured of all diseases and any effect making them blinded or deafened. This spell has no effect on undead or constructs."
  },
  "Prismatic Wall": {
    "level": 9,
    "castingTime": "1 action",
    "range": "60 feet",
    "components": "V, S",
    "duration": "10 minutes",
    "description": "A shimmering, multicolored plane of light forms a vertical opaque wall--up to 90 feet long, 30 feet high, and 1 inch thick--centered on a point you can see within range. Alternatively, you can shape the wall into a sphere up to 30 feet in diameter centered on a point you choose within range. The wall remains in place for the duration. If you position the wall so that it passes through a space occupied by a creature, the spell fails, and your action and the spell slot are wasted.\n\nThe wall sheds bright light out to a range of 100 feet and dim light for an additional 100 feet. You and creatures you designate at the time you cast the spell can pass through and remain near the wall without harm. If another creature that can see the wall moves to within 20 feet of it or starts its turn there, the creature must succeed on a constitution saving throw or become blinded for 1 minute.\n\nThe wall consists of seven layers, each with a different color. When a creature attempts to reach into or pass through the wall, it does so one layer at a time through all the wall's layers. As it passes or reaches through each layer, the creature must make a dexterity saving throw or be affected by that layer's properties as described below.\n\nThe wall can be destroyed, also one layer at a time, in order from red to violet, by means specific to each layer. Once a layer is destroyed, it remains so for the duration of the spell. A rod of cancellation destroys a prismatic wall, but an antimagic field has no effect on it.\n\n***1. Red.*** The creature takes 10d6 fire damage on a failed save, or half as much damage on a successful one. While this layer is in place, nonmagical ranged attacks can't pass through the wall. The layer can be destroyed by dealing at least 25 cold damage to it.\n\n***2. Orange.*** The creature takes 10d6 acid damage on a failed save, or half as much damage on a successful one. While this layer is in place, magical ranged attacks can't pass through the wall. The layer is destroyed by a strong wind.\n\n***3. Yellow.*** The creature takes 10d6 lightning damage on a failed save, or half as much damage on a successful one. This layer can be destroyed by dealing at least 60 force damage to it.\n\n***4. Green.*** The creature takes 10d6 poison damage on a failed save, or half as much damage on a successful one. A passwall spell, or another spell of equal or greater level that can open a portal on a solid surface, destroys this layer.\n\n***5. Blue.*** The creature takes 10d6 cold damage on a failed save, or half as much damage on a successful one. This layer can be destroyed by dealing at least 25 fire damage to it.\n\n***6. Indigo.*** On a failed save, the creature is restrained. It must then make a constitution saving throw at the end of each of its turns. If it successfully saves three times, the spell ends. If it fails its save three times, it permanently turns to stone and is subjected to the petrified condition. The successes and failures don't need to be consecutive; keep track of both until the creature collects three of a kind.\n\nWhile this layer is in place, spells can't be cast through the wall. The layer is destroyed by bright light shed by a daylight spell or a similar spell of equal or higher level.\n\n***7. Violet.*** On a failed save, the creature is blinded. It must then make a wisdom saving throw at the start of your next turn. A successful save ends the blindness. If it fails that save, the creature is transported to another plane of the GM's choosing and is no longer blinded. (Typically, a creature that is on a plane that isn't its home plane is banished home, while other creatures are usually cast into the Astral or Ethereal planes.) This layer is destroyed by a dispel magic spell or a similar spell of equal or higher level that can end spells and magical effects."
  },
  "Shapechange": {
    "level": 9,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V, S, M (A jade circlet worth at least 1,500 gp, which you must place on your head before you cast the spell.)",
    "duration": "Concentration, up to Up to 1 hour",
    "description": "You assume the form of a different creature for the duration. The new form can be of any creature with a challenge rating equal to your level or lower. The creature can't be a construct or an undead, and you must have seen the sort of creature at least once. You transform into an average example of that creature, one without any class levels or the Spellcasting trait.\n\nYour game statistics are replaced by the statistics of the chosen creature, though you retain your alignment and Intelligence, Wisdom, and Charisma scores. You also retain all of your skill and saving throw proficiencies, in addition to gaining those of the creature. If the creature has the same proficiency as you and the bonus listed in its statistics is higher than yours, use the creature's bonus in place of yours. You can't use any legendary actions or lair actions of the new form.\n\nYou assume the hit points and Hit Dice of the new form. When you revert to your normal form, you return to the number of hit points you had before you transformed. If you revert as a result of dropping to 0 hit points, any excess damage carries over to your normal form. As long as the excess damage doesn't reduce your normal form to 0 hit points, you aren't knocked unconscious.\n\nYou retain the benefit of any features from your class, race, or other source and can use them, provided that your new form is physically capable of doing so. You can't use any special senses you have (for example, darkvision) unless your new form also has that sense. You can only speak if the creature can normally speak.\n\nWhen you transform, you choose whether your equipment falls to the ground, merges into the new form, or is worn by it. Worn equipment functions as normal. The GM determines whether it is practical for the new form to wear a piece of equipment, based on the creature's shape and size. Your equipment doesn't change shape or size to match the new form, and any equipment that the new form can't wear must either fall to the ground or merge into your new form. Equipment that merges has no effect in that state.\n\nDuring this spell's duration, you can use your action to assume a different form following the same restrictions and rules for the original form, with one exception: if your new form has more hit points than your current one, your hit points remain at their current value."
  },
  "Time Stop": {
    "level": 9,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V",
    "duration": "Instantaneous",
    "description": "You briefly stop the flow of time for everyone but yourself. No time passes for other creatures, while you take 1d4 + 1 turns in a row, during which you can use actions and move as normal.\n\nThis spell ends if one of the actions you use during this period, or any effects that you create during this period, affects a creature other than you or an object being worn or carried by someone other than you. In addition, the spell ends if you move to a place more than 1,000 feet from the location where you cast it."
  },
  "True Resurrection": {
    "level": 9,
    "castingTime": "1 hour",
    "range": "Touch",
    "components": "V, S, M (A sprinkle of holy water and diamonds worth at least 25,000gp, which the spell consumes.)",
    "duration": "Instantaneous",
    "description": "You touch a creature that has been dead for no longer than 200 years and that died for any reason except old age. If the creature's soul is free and willing, the creature is restored to life with all its hit points.\n\nThis spell closes all wounds, neutralizes any poison, cures all diseases, and lifts any curses affecting the creature when it died. The spell replaces damaged or missing organs and limbs.\n\nThe spell can even provide a new body if the original no longer exists, in which case you must speak the creature's name. The creature then appears in an unoccupied space you choose within 10 feet of you."
  },
  "Wish": {
    "level": 9,
    "castingTime": "1 action",
    "range": "Self",
    "components": "V",
    "duration": "Instantaneous",
    "description": "Wish is the mightiest spell a mortal creature can cast. By simply speaking aloud, you can alter the very foundations of reality in accord with your desires.\n\nThe basic use of this spell is to duplicate any other spell of 8th level or lower. You don't need to meet any requirements in that spell, including costly components. The spell simply takes effect.\n\nAlternatively, you can create one of the following effects of your choice:\n\n- You create one object of up to 25,000 gp in value that isn't a magic item. The object can be no more than 300 feet in any dimension, and it appears in an unoccupied space you can see on the ground.\n\n- You allow up to twenty creatures that you can see to regain all hit points, and you end all effects on them described in the greater restoration spell.\n\n- You grant up to ten creatures that you can see resistance to a damage type you choose.\n\n- You grant up to ten creatures you can see immunity to a single spell or other magical effect for 8 hours. For instance, you could make yourself and all your companions immune to a lich's life drain attack.\n\n- You undo a single recent event by forcing a reroll of any roll made within the last round (including your last turn). Reality reshapes itself to accommodate the new result. For example, a wish spell could undo an opponent's successful save, a foe's critical hit, or a friend's failed save. You can force the reroll to be made with advantage or disadvantage, and you can choose whether to use the reroll or the original roll.\n\nYou might be able to achieve something beyond the scope of the above examples. State your wish to the GM as precisely as possible. The GM has great latitude in ruling what occurs in such an instance; the greater the wish, the greater the likelihood that something goes wrong. This spell might simply fail, the effect you desire might only be partly achieved, or you might suffer some unforeseen consequence as a result of how you worded the wish. For example, wishing that a villain were dead might propel you forward in time to a period when that villain is no longer alive, effectively removing you from the game. Similarly, wishing for a legendary magic item or artifact might instantly transport you to the presence of the item's current owner.\n\nThe stress of casting this spell to produce any effect other than duplicating another spell weakens you. After enduring that stress, each time you cast a spell until you finish a long rest, you take 1d10 necrotic damage per level of that spell. This damage can't be reduced or prevented in any way. In addition, your Strength drops to 3, if it isn't 3 or lower already, for 2d4 days. For each of those days that you spend resting and doing nothing more than light activity, your remaining recovery time decreases by 2 days. Finally, there is a 33 percent chance that you are unable to cast wish ever again if you suffer this stress."
  }
};
