/* Easy versions of each lesson: a 9-year-old story, a memory trick, and the short exam answer. */
window.EASY = Object.assign(window.EASY || {}, {
  poleward: {
    big: "The equator gets more sunshine, so air carries extra heat toward the poles.",
    story: [
      "Shine a flashlight straight down and you get a small, bright, hot spot.",
      "Tilt it, and the same light spreads into a big, dim spot.",
      "The sun hits the middle of Earth straight on, but hits the top and bottom tilted.",
      "So the equator gets hot and the poles stay cold.",
      "Moving air and ocean water carry that extra heat toward the poles to even things out."
    ],
    memory: "Flashlight trick: straight-on sun makes a hot spot, slanted sun spreads thin. Heat flows from the rich equator to the poor poles.",
    exam: [
      "Earth is a sphere: insolation strikes the equator nearly head-on, concentrated on a small area.",
      "Near the poles the same sunlight arrives at a slant, spread over a larger area.",
      "The equator is therefore heated more than the poles, creating a temperature difference.",
      "That difference drives convection in the atmosphere (and ocean), carrying heat equator-to-pole: poleward heat transport."
    ],
    trap: "Saying the equator is hotter because it is closer to the sun; it is the sun's angle."
  },

  latent: {
    big: "Evaporating water soaks up hidden heat; condensing water lets it back out.",
    story: [
      "Heat you can measure with a thermometer is called sensible heat.",
      "Latent heat means hidden heat: it goes into changing water's form, not its temperature.",
      "When sweat dries off your skin, it grabs heat from you, so sweating cools you down.",
      "When water vapor turns back into cloud droplets, that hidden heat comes back out.",
      "That released heat warms the air and gives thunderstorms and hurricanes their power."
    ],
    memory: "Sweat dries: heat goes IN, you cool. Cloud forms: heat comes OUT, the storm warms. Same heat, two directions.",
    exam: [
      "Sensible heat changes an object's temperature.",
      "Latent heat is absorbed or released during a phase change, with no change in temperature.",
      "Evaporation absorbs a large amount of latent heat (why sweating cools us); water's latent heat is very large.",
      "Condensation of vapor into cloud droplets releases that latent heat into the air.",
      "Released heat warms rising air, keeping it buoyant, which fuels thunderstorms and hurricanes."
    ],
    trap: "Saying condensation absorbs heat. Condensation RELEASES heat; evaporation absorbs it."
  },

  vapor: {
    big: "Water evaporates into air until the air is full; warm air holds more.",
    story: [
      "Put water in a jar and suck all the air out of the top.",
      "Water bits jump off the surface into the empty space: that is evaporation.",
      "Soon as many bits fall back as jump off, so the amount stops changing.",
      "That balance level is the vapor pressure, so air always has some water in it.",
      "Warm the jar and the balance level goes up, so warm air holds more water."
    ],
    memory: "Warm air is a big sponge, cold air a small sponge. Summer feels sticky, winter feels dry.",
    exam: [
      "Liquid water exposed to air with little water vapor (jar/vacuum thought experiment) evaporates.",
      "Vapor accumulates until its partial pressure reaches the liquid-vapor boundary on the phase diagram: the vapor pressure.",
      "There evaporation and condensation balance, so air holds water vapor even far below boiling.",
      "Vapor pressure increases with temperature, so warm air can hold more water vapor than cold air."
    ],
    trap: "Thinking water must boil to enter the air; it evaporates at any temperature until reaching vapor pressure."
  },

  adiabatic: {
    big: "Rising air puffs up and cools; sinking air gets squeezed and warms.",
    story: [
      "Air near the ground is squished by all the air piled on top of it.",
      "A rising bubble has less air pressing on it, so it puffs up bigger.",
      "Puffing up means shoving the air around it away, and that takes energy.",
      "It pays with its own heat, so it cools without touching anything cold: that's adiabatic.",
      "Sinking air gets squeezed, like air in a bicycle pump, so it warms up."
    ],
    memory: "Up: puff, cool. Down: squeeze, warm. A bicycle pump gets hot when you squeeze air into it.",
    exam: [
      "Pressure decreases with altitude, so a rising air parcel expands (adiabatic expansion).",
      "Expanding does work against the surrounding air; the energy comes from the parcel's own sensible heat, so it cools.",
      "Adiabatic: no heat exchanged with the surroundings, because the parcel moves too quickly.",
      "Dry air cools roughly 10 °C per km of rise (number optional).",
      "Sinking air is compressed; work is done on it, so it warms (adiabatic compression and heating)."
    ],
    trap: "Saying rising air cools because it touches colder air up high; it cools by expanding."
  },

  boost: {
    big: "Rising wet air makes clouds, clouds release heat, so the air rises faster.",
    story: [
      "Warm, wet air rises and cools as it puffs up.",
      "Cooler air can't hold as much water, so extra water turns into cloud droplets.",
      "Making droplets lets out hidden heat, which keeps the bubble warm and light.",
      "A warmer, lighter bubble rises faster, like a hot-air balloon getting more fuel.",
      "Faster rising pulls in more wet air from below, so the loop keeps going: a storm engine."
    ],
    memory: "Rise, cool, cloud, heat, rise faster. Wet air is a hot-air balloon that refuels itself.",
    exam: [
      "Warm, humid air rises and cools by adiabatic expansion.",
      "Cooler air holds less water vapor, so vapor condenses into cloud droplets.",
      "Condensation releases latent heat, keeping the parcel warmer and less dense than its surroundings.",
      "The parcel rises faster, drawing in more warm, moist air at its base: a positive feedback (boosted upwelling).",
      "This feedback is the engine of thunderstorms and hurricanes."
    ],
    trap: "Thinking the air stops cooling; it still cools, just more slowly, staying warmer than its surroundings."
  },

  coriolis: {
    big: "On a spinning Earth, air moving straight looks like it curves.",
    story: [
      "Ride a bike forward on a moving train, and someone outside sees you go extra fast.",
      "How motion looks depends on where you watch from: that is a reference frame.",
      "Now roll a ball to a friend across a spinning merry-go-round.",
      "From above, the ball goes straight, but you both turned, so to you it curves and misses.",
      "Earth spins too, so moving air seems to bend right up north and left down south."
    ],
    memory: "The ball goes straight; the floor turns. North bends Right, South bends Left. Big and slow feel it; footballs don't.",
    exam: [
      "Coriolis is a reference-frame effect, not a true force.",
      "In a fixed outside frame, a moving air parcel travels in a straight line.",
      "Earth rotates beneath it, so to observers on Earth its path appears deflected.",
      "Deflected right in the Northern Hemisphere (counterclockwise rotation seen from N. Pole), left in the Southern.",
      "Significant only over large distances and long times (hurricanes); negligible for a football; zero at the equator."
    ],
    trap: "Calling Coriolis a real force, or thinking it makes toilets or tornadoes spin."
  },

  spin: {
    big: "Air rushing into a low bends right, so the storm swirls counterclockwise.",
    story: [
      "The middle of a hurricane has low pressure, like a drain the air wants to reach.",
      "Air always moves from high pressure to low, so it rushes in from every side.",
      "In the north, each stream of air gets bent to its own right as it comes in.",
      "All those right-bending streams miss the center and swirl around it counterclockwise.",
      "South of the equator the streams bend left, so hurricanes there spin clockwise."
    ],
    memory: "Low: air IN, turns right, spins counterclockwise. High: air OUT, turns right, spins clockwise. Flip both in the south.",
    exam: [
      "A hurricane has a pressure low at its center; air flows from high to low, inward from all sides.",
      "In the NH, Coriolis deflects each inflowing stream to its right (from north turns west, from south turns east).",
      "Combined, these deflections produce counterclockwise (cyclonic) rotation in the NH.",
      "In the SH air is deflected left, so hurricanes rotate clockwise.",
      "Around a NH high, air flows outward and is deflected right, so it rotates clockwise."
    ],
    trap: "On the diagram the swirl looks like a left turn; each arrow actually turns to its own right."
  },

  hadley: {
    big: "Earth's spin breaks one big air loop into three loops per hemisphere.",
    story: [
      "Hot air rises at the equator and heads toward the pole high in the sky.",
      "Without spin, it would go all the way to the pole, sink, and come back: one loop.",
      "But Earth's spin bends it east, so it cools and sinks at about 30 degrees: the Hadley cell.",
      "At the pole, cold air sinks, slides toward the equator, and rises near 60 degrees: the Polar cell.",
      "The middle Ferrel cell gets turned by its neighbors, like a gear between two gears."
    ],
    memory: "Equator to pole: Hadley, Ferrel, Polar ('Hot Food Please'). Ferrel is the middle gear, turned by its neighbors.",
    exam: [
      "Equator heated more than poles, so convection carries heat poleward; without rotation, one cell per hemisphere.",
      "Coriolis deflects poleward-flowing air east; it cools and sinks near 30° before the pole: Hadley cell (0–30°).",
      "Polar cell (60–90°): cold air sinks at the pole, flows equatorward, rises near 60°.",
      "Ferrel cell (30–60°): driven indirectly by the other two cells, like a gear.",
      "Air rises at 0° and 60°, sinks at 30° and 90°; faster rotation gives more, narrower cells."
    ],
    trap: "Mixing up rise and sink: air RISES at 0° and 60°, SINKS at 30° and 90°."
  },

  deserts: {
    big: "Air rains out its water at the equator, then sinks dry at 30°.",
    story: [
      "At the equator, warm, wet air from both sides meets and rises.",
      "Rising air cools, its water turns into clouds, and it pours rain: rainforests.",
      "Now the air high up is dry, because it already dropped its water.",
      "It drifts toward the poles and sinks at about 30 degrees.",
      "Sinking air is squeezed and warms, making hot, dry, cloudless deserts like the Sahara."
    ],
    memory: "Equator: up, cool, rain. Thirty degrees: down, warm, dry. A wrung-out sponge sinking at 30° makes a desert.",
    exam: [
      "At the equator, warm humid air from both hemispheres converges and rises: the ITCZ.",
      "Rising air cools adiabatically and its vapor condenses, producing heavy tropical rainfall.",
      "Air flowing poleward aloft has already lost its moisture.",
      "In the Hadley cell this dry air sinks near 30°, is compressed and warms adiabatically.",
      "Hot, dry, cloudless descending air produces deserts near 30° (Sahara, Kalahari, Atacama, Australian)."
    ],
    trap: "Saying air rises at 30°; it SINKS there, compressing and warming, which is why it is dry."
  },

  winds: {
    big: "Surface winds are the bottom of each cell, bent by Earth's spin.",
    story: [
      "Each giant air loop has a bottom part that slides along the ground: the wind we feel.",
      "Winds are named for where they come FROM, so a west wind blows toward the east.",
      "Near New Haven, ground air flows toward the pole and gets bent right, toward the east.",
      "So storms ride from west to east: Chicago's weather today can be ours tomorrow.",
      "Near the equator, ground air flows toward the equator, bends right, and blows west: the trade winds."
    ],
    memory: "Named for where they come FROM. Us (30–60°): westerlies push weather east. Tropics: trades blow west. Chicago today, New Haven tomorrow.",
    exam: [
      "Prevailing winds are the surface (bottom) flow of each convection cell, deflected by Coriolis.",
      "New Haven (~41° N) lies in the Ferrel cell (30–60°), where surface air flows poleward.",
      "Coriolis deflects it right, toward the east: the prevailing westerlies, which carry storms west to east.",
      "Hadley cell (0–30°): surface air flows toward the equator, deflected right, blowing westward: trade winds (easterlies)."
    ],
    trap: "Mixing up wind names: a westerly blows FROM the west TOWARD the east."
  },

  jets: {
    big: "Jet streams are fast, high winds at cell borders, always blowing west to east.",
    story: [
      "Jet streams are super-fast rivers of wind near the top of the sky.",
      "They sit where two air loops meet: one near 60 degrees, one near 30.",
      "Up high, the warm side pushes harder than the cold side, so air flows toward the pole.",
      "Earth's spin bends that air right, toward the east, so every jet blows west to east.",
      "Jets wiggle: dips toward the equator (troughs) go with lows, bulges toward the pole (ridges) with highs."
    ],
    memory: "Jets are west-to-east express trains at cell borders: subtropical 30°, polar 60°. Trough = dip = low. Ridge = hill = high.",
    exam: [
      "Jet streams are fast winds high in the atmosphere at boundaries between convection cells.",
      "Polar jet near 60° (Polar/Ferrel boundary); subtropical jet near 30° (Hadley/Ferrel boundary).",
      "Aloft, the warmer cell has higher pressure, pushing air poleward from the warm side to the cold side.",
      "Coriolis deflects this flow to the right (east), so all jets are westerlies.",
      "Jets meander: troughs are associated with pressure lows (e.g., mid-latitude cyclones), ridges with highs."
    ],
    trap: "Saying jets blow toward the pole; air is pushed poleward, but Coriolis turns it east."
  },

  fronts: {
    big: "Cold fronts shove warm air up fast, making storms; warm fronts rise gently.",
    story: [
      "Cold air is heavy, so it hugs the ground like a snowplow with a steep front edge.",
      "When it pushes in, it shoves warm, wet air straight up, fast.",
      "Fast-rising air cools, builds tall clouds, and can start thunderstorms; then it turns cooler.",
      "At a warm front, light warm air slides gently up over the cold air, like a ramp.",
      "Gentle lifting means softer, spread-out clouds and rain instead of big storms."
    ],
    memory: "Cold front = snowplow: steep, sharp, storms. Warm front = gentle ramp: diffuse, softer rain.",
    exam: [
      "Cold air is dense and hugs the ground, so a cold front has a sharp, near-vertical boundary.",
      "It wedges under warm, often humid air and forces it sharply upward: strong upwelling.",
      "Upwelling air cools adiabatically and vapor condenses, releasing latent heat: thunderstorms initiate.",
      "At a warm front, less dense warm air rides up over cold air on a gentle slope.",
      "Lifting is gradual and the boundary diffuse, so clouds and rain are gentler and more spread out."
    ],
    trap: "Thinking warm fronts make stronger storms because they are warm; the steep cold front lifts air faster."
  }
});
