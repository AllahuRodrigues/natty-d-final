/* Easy versions of each lesson: a 9-year-old story, a memory trick, and the short exam answer. */
window.EASY = Object.assign(window.EASY || {}, {
  ensonormal: {
    big: "Strong trade winds push warm water west; when they weaken, warm water sloshes east.",
    story: [
      "Picture the Pacific Ocean as a long bathtub, with Indonesia on the left and Peru on the right.",
      "Steady winds called trade winds blow from east to west, like hair dryers pointed at the water.",
      "They pile the warm top water on the west side, near Indonesia, where it rains a lot.",
      "Near Peru, cold deep water full of fish food rises up to take its place.",
      "Every few years the winds get weak, and the warm water slides back east: that is El Niño."
    ],
    memory: "Dryers on: warm water piles up west. Dryers off: El Niño sloshes east. Dryers on high: La Niña.",
    exam: [
      "Normal: high pressure east, low pressure west; easterly trade winds push warm surface water west into a warm pool.",
      "Warm pool near Indonesia/Australia: rising moist air, heavy rain; off Peru, cold nutrient-rich water upwells (rich fisheries).",
      "El Niño (every 2–7 years, lasting 6–18 months): trade winds weaken and warm water spreads back east.",
      "Definition: prolonged warming of east-central Pacific sea surface temperatures, at least 0.5 °C; La Niña = stronger normal pattern.",
      "Tub demo: oil = warm surface layer, water = deep cold layer, boundary = thermocline, dryers = trade winds."
    ],
    trap: "El Niño is NOT stronger trade winds; the trades WEAKEN. Stronger-than-normal trades is La Niña."
  },

  ensoeffects: {
    big: "Warm water moves east, so rain, drought, fish and hurricanes all shift too.",
    story: [
      "When the warm water moves east toward Peru, it brings the rain with it.",
      "Peru gets floods, and its fish go hungry because the cold food-rich water stops coming up.",
      "Australia and Indonesia lose their rain, so they get droughts and fires.",
      "California and the southern U.S. get extra winter storms and floods.",
      "The east Pacific gets more hurricanes; the Atlantic gets fewer, because winds up high tear storms apart."
    ],
    memory: "Rain follows the warm water: Peru floods, fish starve, Australia dries, California soaks; Pacific storms up, Atlantic storms down.",
    exam: [
      "Peru/Ecuador: warm water increases evaporation, causing heavy rain and flooding in South America.",
      "Fisheries collapse: the warm surface layer cuts off upwelling of cold, nutrient-rich water off Peru.",
      "Western Pacific (Indonesia/Australia): drought, as the warm pool and rising moist air shift to the central Pacific.",
      "Western/southern U.S. (California): more precipitation and flooding, as the subtropical jet steers Pacific storms across.",
      "Active eastern Pacific tropical cyclone season; quiet Atlantic season because of increased wind shear."
    ],
    trap: "During El Niño Australia gets DROUGHT, not floods; Peru and California get the floods."
  },

  rivers: {
    big: "Rivers dig where water is fast, drop dirt where slow, until slopes balance.",
    story: [
      "A river is like a conveyor belt that carries sand, mud and pebbles toward the sea.",
      "The dirt it carries is called its sediment load.",
      "More water moving faster, called bigger discharge, can carry more and bigger pieces.",
      "Where the water has extra push, it digs into its bed: that is erosion.",
      "Where it slows, it drops its dirt (deposition); over time digging and dropping balance out."
    ],
    memory: "Fast water digs, slow water drops; the river trims its slope until digging and dropping balance: steep up top, gentle at the sea.",
    exam: [
      "River long profiles evolve to balance erosion and deposition.",
      "Greater discharge (more, faster water) can transport a greater sediment load.",
      "Excess energy relative to load erodes the bed; slowing water with too little energy deposits sediment.",
      "Result: equilibrium (graded) profile, steep and erosional upstream, gentle and depositional downstream toward base level (sea level)."
    ],
    trap: "Don't flip them: steep, fast mountain reaches mostly erode; gentle, slow reaches near the sea mostly deposit."
  },

  meanders: {
    big: "Rivers wiggle, build their own banks, and sometimes jump to new paths.",
    story: [
      "On flat land a river wiggles like a snake, and each loop is called a meander.",
      "On the outside of a bend, fast water chews the bank away.",
      "On the inside, slow water drops sand, so the loops slowly slide and grow.",
      "Spilled floodwater slows at once and drops sand by the river, building ridges called natural levees.",
      "In a big flood, a river can jump to a new, steeper path: that is avulsion."
    ],
    memory: "Outside eats, inside builds (cut bank vs point bar); loops pinch off into oxbows; floods build levees; avulsion = the river jumps.",
    exam: [
      "Meanders: fastest flow on outside of bend erodes cut bank; slow inside flow deposits point bar, so bends migrate.",
      "Migrating bends can be cut off, leaving oxbow lakes.",
      "Natural levees: overbank floodwater slows, dropping coarse sediment beside the channel; finer silt settles farther on the floodplain.",
      "Avulsion: river abruptly abandons its channel for a steeper, shorter path, often in a flood (Mississippi toward Atchafalaya; Yellow River).",
      "Therefore rivers and their floodplains are not static features."
    ],
    trap: "Erosion is on the OUTSIDE of the bend (cut bank); deposition is on the INSIDE (point bar)."
  },

  floods: {
    big: "Floodplains flood again, and a 100-year flood is a 1% chance every year.",
    story: [
      "A floodplain is the flat land beside a river, built by flood after flood.",
      "Its soil is rich and water is close, so people farm and build there.",
      "A 100-year flood does not come on a schedule; each year is like rolling a 100-sided die.",
      "You can roll the unlucky number two years in a row, or never in 100 years.",
      "Flash floods rise in minutes on steep land; regional river floods rise over days on flat land."
    ],
    memory: "Dice, not calendar: 1-in-100 each year, about 63% chance of at least one in 100 years.",
    exam: [
      "Floodplain: flat valley floor built by repeated floods; fertile and near water, so people live there despite danger.",
      "100-year flood: a flood with a 1-in-100 (1%) chance of occurring in any given year, not once per century.",
      "Years are independent (two can occur back-to-back); about 63% chance of at least one in 100 years.",
      "A 10,000-year flood likewise has a 1-in-10,000 chance of occurring each year.",
      "Flash flood: local, intense rain, steep terrain, minutes to hours; regional river flood: prolonged rain, flat floodplains, days to weeks."
    ],
    trap: "A 100-year flood is NOT once per century; it is a 1% chance every single year."
  },

  riverfloods: {
    big: "Long, heavy rain over flat land makes rivers rise slowly and stay high.",
    story: [
      "Imagine it rains hard for days over a huge area, often from a hurricane or big storm.",
      "The ground gets soaked like a full sponge, so new rain runs straight into streams.",
      "All the little streams pour into the big river, so the flood grows downstream.",
      "On flat land the water spreads out wide and drains very slowly, so it stays for weeks.",
      "People live there anyway because the soil is rich and the river is close."
    ],
    memory: "Big storm, flat land, full sponge: the water spreads wide and stays a long time.",
    exam: [
      "Triggered by excessive, prolonged precipitation, often from tropical cyclones (Harvey, 2017) or midlatitude cyclones (1993 Mississippi).",
      "Occurs over regions of low topography with large floodplains, where water spreads laterally and drains slowly.",
      "Once soils are saturated, rain over the whole drainage basin runs off and accumulates downstream.",
      "Result: rivers rise over days and stay high for weeks across very large areas.",
      "Floodplains are flat, fertile and near water, so many people and much property sit in harm's way."
    ],
    trap: "Regional floods are slow and widespread (days to weeks); flash floods are fast and local. Don't mix them."
  },

  levees: {
    big: "Walls and straight channels push floods higher, faster and onto the next town.",
    story: [
      "People build levees, tall dirt walls along a river, and straighten rivers to stop floods.",
      "Squeezing water into a narrow channel makes it rise higher and run faster, like pinching a hose.",
      "The floodplain can't hold extra water anymore, so the flood rushes on to the next town.",
      "People feel safe behind the wall and build there, so when it breaks, the flood is sudden.",
      "A badly built or badly kept dam can break and let a whole lake out at once."
    ],
    memory: "Squeeze a hose, the water shoots farther: levees and straight channels pass floods downstream; a breached levee or broken dam is sudden disaster.",
    exam: [
      "Levees confine flow: same discharge rises higher and flows faster; floodplain no longer stores water, so floods pass downstream.",
      "Channelization (straightening, lining) increases velocity and delivers higher, faster flood peaks downstream.",
      "Sediment stays in the channel, raising the bed, while land behind levees is starved of sediment and subsides.",
      "Levees give false security, encouraging development; overtopping or breach is sudden and catastrophic (New Orleans, 2005).",
      "Dam failures: not entirely natural, but a significant hazard where dams are poorly built or maintained (Johnstown, 1889)."
    ],
    trap: "Levees do not remove flood water; they move it downstream and make failures worse."
  }
});
