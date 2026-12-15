/* Easy versions of each lesson: a 9-year-old story, a memory trick, and the short exam answer. */
window.EASY = Object.assign(window.EASY || {}, {
  energy: {
    big: "Earth warms until the heat it glows out equals the sunlight it absorbs.",
    story: [
      "Think of Earth as a bathtub filling with water.",
      "Sunlight is the tap, pouring energy in.",
      "Earth glows invisible heat light, called infrared, out to space. That glow is the drain.",
      "When Earth gets hotter, it glows much, much more, so the drain gets bigger.",
      "Soon energy in equals energy out, and the temperature stops changing. That is a steady state."
    ],
    memory: "Tap in, drain out, level flat: a hotter Earth glows way more, so in = out sets the temperature.",
    exam: [
      "Energy in: solar radiation (mostly visible light) absorbed by Earth.",
      "Energy out: infrared blackbody radiation emitted from Earth to space.",
      "Blackbody emission rises very strongly with temperature (T⁴), so a warmer Earth loses heat much faster.",
      "Earth warms until energy out equals energy in: a steady state with constant temperature."
    ],
    trap: "Earth does not heat up forever; outgoing infrared grows with temperature until it balances incoming sunlight."
  },

  albedo: {
    big: "The simple math forgot two things: Earth reflects sunlight, and greenhouse gases trap heat.",
    story: [
      "Albedo means how much sunlight a surface bounces away.",
      "White snow bounces most light away. Dark rock soaks most of it up.",
      "Earth bounces back about 30% of sunlight, so it absorbs less and should be colder.",
      "With only that fix, the math says Earth is frozen, about −18 °C.",
      "But Earth is about 15 °C, because greenhouse gases act like a blanket holding heat in."
    ],
    memory: "Mirror makes it colder, blanket makes it warmer: albedo pushes the answer down, greenhouse adds about 33 degrees back.",
    exam: [
      "Error 1: the calculation assumed albedo 0; Earth's albedo is ~0.3 (reflects ~30% of sunlight).",
      "Including albedo lowers absorbed solar energy, making the prediction even colder (~−18 °C).",
      "Error 2: it neglected the greenhouse effect of gases in Earth's atmosphere.",
      "Greenhouse gases (CO₂, H₂O) trap outgoing infrared, warming the surface to ~15 °C, about 33 °C warmer."
    ],
    trap: "Adding albedo makes the prediction colder, not warmer; only the greenhouse effect explains Earth's real warmth."
  },

  greenhouse: {
    big: "Some gases let sunlight in but catch Earth's outgoing heat, like a blanket.",
    story: [
      "The Sun is very hot, so it shines mostly visible light, the kind we see.",
      "That light passes through the air and warms the ground.",
      "The ground is much cooler, so it sends heat back out as infrared, invisible heat light.",
      "CO₂, water vapor and methane catch infrared and toss it in every direction, some back down.",
      "That returned heat warms the ground more. Gases that cannot catch infrared do not do this."
    ],
    memory: "A greenhouse gas is a one-way door: open to incoming sunlight, closed to outgoing infrared heat.",
    exam: [
      "Incoming solar radiation is mostly visible light, which passes through the atmosphere and warms the surface.",
      "The cooler surface re-radiates energy as infrared (blackbody radiation).",
      "Greenhouse gases (CO₂, H₂O, CH₄) absorb infrared and re-emit it in all directions, partly back downward.",
      "This returned infrared warms the surface and lower atmosphere: the greenhouse effect.",
      "A gas causes greenhouse warming only if transparent to incoming visible light but absorbing outgoing infrared."
    ],
    trap: "Greenhouse gases do not block incoming sunlight; they let it in and trap the outgoing infrared."
  },

  venus: {
    big: "Earth locked its CO₂ into rocks; Venus kept it in the air and cooked.",
    story: [
      "Venus and Earth are nearly twin planets. Both started with lots of CO₂ from volcanoes.",
      "Earth had rain and moving plates. Rain washed CO₂ out of the air into rocks.",
      "That carbon got stored as limestone, so Earth's air kept only a tiny bit of CO₂.",
      "Venus had no liquid water and no moving plates, so its CO₂ stayed in the air.",
      "All that CO₂ is a super-thick blanket, so Venus is about 480 °C: a runaway greenhouse."
    ],
    memory: "Earth put its CO₂ away in the rock drawer; Venus left it on the bed as a giant blanket.",
    exam: [
      "Both planets began with CO₂-rich atmospheres from volcanic outgassing.",
      "On Earth, liquid water and plate tectonics removed CO₂ by silicate weathering, storing carbon in limestone.",
      "The rise of photosynthetic life also helped Earth shift to today's trace-CO₂ atmosphere.",
      "Venus lacked a liquid water cycle and plate tectonics, so CO₂ stayed in its atmosphere.",
      "That CO₂ traps outgoing infrared: runaway greenhouse on Venus (~480 °C) versus Earth's temperate ~15 °C."
    ],
    trap: "Earth's early CO₂ did not vanish; water and plate tectonics locked it into limestone rock."
  },

  feedback: {
    big: "Negative feedback calms a change down; positive feedback makes it bigger.",
    story: [
      "A feedback is when a change causes something that then changes the first change.",
      "Negative feedback pushes back, like a thermostat turning off the heater when the room gets warm.",
      "Positive feedback pushes along, like a microphone near a speaker squealing louder and louder.",
      "Negative does not mean bad, and positive does not mean good.",
      "Earth's rock carbon cycle is negative and keeps us livable. Melting ice is positive."
    ],
    memory: "Negative Nudges it back to Normal. Positive Pumps it up. Neither word means good or bad.",
    exam: [
      "Negative feedback: the response counteracts a perturbation, returning the system toward its original state.",
      "Positive feedback: the response amplifies the perturbation.",
      "The terms are not value judgments; the life-sustaining carbon cycle is a negative feedback.",
      "Negative example: plate tectonic carbon cycle (warming speeds weathering, drawing down CO₂); photosynthesis is also negative.",
      "Positive example: ice–albedo (warming melts reflective ice, more sunlight absorbed, more warming); also water vapor, ocean CO₂."
    ],
    trap: "Negative feedback does not mean harmful; it means stabilizing. The life-friendly carbon cycle is negative."
  },

  carboncycle: {
    big: "Volcanoes puff CO₂ out, rain packs it into rock, subduction cooks it back out.",
    story: [
      "A volcano puffs CO₂ into the air.",
      "CO₂ mixes into rain and makes it a little sour, like weak soda water.",
      "The sour rain slowly eats away mountain rock. Scientists call this weathering.",
      "Rivers carry the dissolved bits to the sea, where sea creatures build shells that pile into limestone.",
      "Moving plates drag limestone down deep; heat cooks the CO₂ out, and volcanoes puff it again."
    ],
    memory: "Volcano, Rain, Rock, River, Shells, Subduction: one loop. Plates build the mountains AND the volcanoes.",
    exam: [
      "Subduction-zone volcanoes outgas CO₂ to the atmosphere.",
      "CO₂ dissolves in rainwater; the acidic rain chemically weathers silicate rock (CaSiO₃ + CO₂ → CaCO₃ + SiO₂).",
      "Rivers carry weathering products to the ocean; organisms build CaCO₃ shells that accumulate as limestone.",
      "Limestone is subducted; heat cooks off the CO₂, which returns to the atmosphere through volcanoes.",
      "Plate tectonics does two jobs: uplifts mountains and fresh rock to weather, and creates the volcanoes."
    ],
    trap: "Weathering removes CO₂ from the air and volcanoes add it back; do not swap the sink and source."
  },

  thermostat: {
    big: "Too much CO₂ speeds up weathering; too little lets volcanoes refill it.",
    story: [
      "Add extra CO₂, and Earth gets warmer.",
      "A warmer Earth makes more rain, and the rain eats rock faster.",
      "Faster rock-eating locks more CO₂ into stone, so CO₂ drops back down.",
      "Take CO₂ away, and Earth cools, rain slows, and rock-eating slows.",
      "But volcanoes keep puffing, so CO₂ climbs back. It is a very slow thermostat: millions of years."
    ],
    memory: "Hot? Rain eats rock, CO₂ drops. Cold? Volcanoes keep puffing, CO₂ rises. Back to the middle, slowly.",
    exam: [
      "It is a negative feedback: it counteracts perturbations in atmospheric CO₂.",
      "CO₂ up → stronger greenhouse, warmer climate → more evaporation and rain, faster chemical reactions.",
      "Faster silicate weathering locks CO₂ into limestone, drawing atmospheric CO₂ back down.",
      "CO₂ down → cooler, less weathering, but volcanic outgassing continues → CO₂ builds back up.",
      "Operates over millions of years, far too slow to offset today's human emissions."
    ],
    trap: "The thermostat is real but slow (millions of years); it cannot cancel today's human emissions."
  },

  icealbedo: {
    big: "Melting ice exposes darker ground that soaks up sunlight, causing more melting.",
    story: [
      "Ice and snow are bright white, like a mirror for sunlight.",
      "Warm Earth a bit, some ice melts, and dark ocean or land shows through.",
      "Dark surfaces soak up sunlight, like a black T-shirt on a sunny day.",
      "So Earth warms more, and even more ice melts. It also works backward when Earth cools.",
      "The change keeps growing, so it is a positive feedback. It helped freeze Snowball Earth."
    ],
    memory: "Less white, more heat; more white, more cold. Ice–albedo pushes harder the way things are already going: positive.",
    exam: [
      "Ice and snow have high albedo and reflect much incoming sunlight.",
      "Warming melts ice, exposing darker surfaces → lower albedo → more absorbed sunlight → more warming.",
      "It also runs in reverse: cooling grows ice, raising albedo and causing further cooling.",
      "It amplifies the initial change, so it is a positive feedback.",
      "Example: drove Snowball Earth's runaway glaciation to the equator; also matters for today's Arctic ice loss."
    ],
    trap: "Ice–albedo is POSITIVE even when it causes cooling; positive means amplifying, not warming."
  },

  otherfb: {
    big: "Water vapor and ocean CO₂ amplify warming; plants pull CO₂ back down.",
    story: [
      "Warm air can hold more water vapor, and water vapor traps heat. So warming brings more warming: positive.",
      "Cold soda keeps its fizz; warm soda goes flat. Warm oceans let their CO₂ escape the same way.",
      "That escaping CO₂ traps more heat and warms the ocean more: positive.",
      "More CO₂ and warm, wet weather help plants grow, and plants pull CO₂ out of the air.",
      "Less CO₂ means cooling, so plants push the change back: negative."
    ],
    memory: "Steam and seltzer speed it up (positive); salad slows it down (negative).",
    exam: [
      "Water vapor: warmer air holds more H₂O vapor, a greenhouse gas, causing further warming → positive feedback.",
      "Ocean CO₂: colder water dissolves more CO₂; warming oceans release CO₂, enhancing greenhouse warming → positive feedback.",
      "Photosynthesis: more CO₂ and a warmer, wetter climate boost plant growth, drawing down CO₂ → negative feedback.",
      "Burning wood or fossil fuels returns plant-stored carbon to the air, undoing the photosynthesis drawdown."
    ],
    trap: "Ocean CO₂ feedback is positive: warm water holds LESS CO₂, so warming oceans release it."
  },

  snowball: {
    big: "Ice–albedo froze Earth to the equator; volcanic CO₂ eventually melted it free.",
    story: [
      "Long ago, a giant continent called Rodinia sat at the equator, where it rains a lot.",
      "Lots of rain ate rock fast, pulling CO₂ out of the air, so Earth cooled.",
      "Ice spread, bounced more sunlight away, and Earth cooled more until ice reached the equator.",
      "Ice covered the rock, so rain could not eat it, but volcanoes kept puffing CO₂.",
      "CO₂ piled up into a thick blanket, and the ice melted. Rocks still hold the clues."
    ],
    memory: "In by mirror, out by volcano: ice–albedo (positive) froze it; volcanic CO₂ (negative carbon cycle) thawed it.",
    exam: [
      "Into: Rodinia near the equator → heavy rain, rapid silicate weathering → CO₂ drawn down → cooling.",
      "Ice–albedo positive feedback amplified the cooling until ice reached the equator.",
      "Out: ice-covered land halted weathering, but volcanoes kept outgassing CO₂.",
      "CO₂ accumulated until greenhouse warming melted the ice: the carbon cycle acting as a negative feedback.",
      "Evidence: glacial deposits and dropstones in rocks paleomagnetism places in the tropics; overlying cap carbonates."
    ],
    trap: "Earth escaped because weathering stopped while volcanoes kept adding CO₂, not because sunlight increased."
  },

  iceages: {
    big: "Slow, repeating changes in Earth's orbit change summer sunlight and pace ice ages.",
    story: [
      "Earth's path around the Sun slowly changes, over and over, in regular cycles.",
      "The path stretches, the tilt leans more or less, and the axis wobbles like a spinning top.",
      "These changes mostly change how strong summers and winters are, not the total yearly sunlight.",
      "Cool summers cannot melt the winter snow, so it piles up into giant ice sheets.",
      "Ice once covered New Haven, leaving scratched bedrock, jumbled dirt, and huge dropped boulders."
    ],
    memory: "Stretch, Tilt, Wobble = Milankovitch. Weak summers, ice wins. Scratches, till and erratics prove it was here.",
    exam: [
      "Glacial–interglacial cycles are paced by Milankovitch cycles: periodic variations in Earth's orbit.",
      "Three components: eccentricity (orbit shape), axial tilt, and precession (wobble of the axis).",
      "They change seasonal contrast (summer sunlight), controlling whether winter snow and ice survive summer.",
      "New England evidence: glacial striations in bedrock, till, and erratic boulders (e.g., Judges Cave, West Rock)."
    ],
    trap: "Milankovitch cycles barely change total yearly sunlight; they change how strong the seasons are."
  },

  humans: {
    big: "Measured CO₂ keeps rising from burning fossil fuels, far faster than natural change.",
    story: [
      "Since 1958, scientists on a Hawaiian mountain, Mauna Loa, have measured CO₂ in the air.",
      "The line goes up every single year, with a small wiggle each season. That is the Keeling Curve.",
      "The extra CO₂ comes from burning coal, oil and gas, called fossil fuels, for energy.",
      "Natural causes like Earth's orbit cannot explain it; orbit changes alone would cool us slightly.",
      "Long ago, the PETM warming took thousands of years. Ours is happening in decades."
    ],
    memory: "Four Cs prove it is us: the Curve climbs, Coal and oil cause it, orbit says Cool, and the speed is Crazy.",
    exam: [
      "Keeling Curve: direct Mauna Loa measurements show atmospheric CO₂ rising every year since 1958 (~426 ppm).",
      "Source: burning fossil fuels, which supply ~82% of world energy; CO₂ is a greenhouse gas.",
      "Natural factors explain little of recent warming; orbital (Milankovitch) changes would cause slight cooling.",
      "Rate is unprecedented: PETM warming (~6 °C) took ~10,000–100,000 years; today's change occurs over decades."
    ],
    trap: "Today's warming is not a Milankovitch cycle; orbital changes now would cause slight cooling, not warming."
  }
});
