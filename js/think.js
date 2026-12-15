// "Think it through" thought processes, one per concept in window.CONCEPTS.
// Each step's rubric = 1-based index into that concept's `must` list (0 = setup step).
window.THINK = {
  energy: {
    start: "What's coming in, and what's going out?",
    steps: [
      { q: "Where does Earth's energy come from?", a: "Sunlight. Earth absorbs it, and that's the tap filling the bathtub.", rubric: 1 },
      { q: "How does Earth get rid of energy?", a: "Everything glows with invisible infrared heat light (blackbody radiation), so Earth glows heat out to space. That's the drain.", rubric: 2 },
      { q: "What happens to that glow when Earth gets hotter?", a: "It gets much, much bigger, because blackbody glow goes with temperature to the 4th power (T⁴). A hotter Earth loses heat way faster.", rubric: 3 },
      { q: "So if Earth keeps warming, what happens to the drain?", a: "It keeps growing until energy out equals energy in. Then nothing is left over to warm Earth, so the temperature stops changing: a steady state.", rubric: 4 }
    ],
    chain: "sunlight in → Earth warms → glows more infrared (T⁴) → out catches up with in → steady temperature",
    trap: "Thinking Earth stops warming because the Sun 'runs out' or because heat just builds up forever. The Sun keeps shining; Earth stops warming because its own infrared glow grows (T⁴) until it matches what comes in.",
    check: "Did I say WHY it stops warming (out grows with T⁴ until out = in)?"
  },

  albedo: {
    start: "What did the simple math forget about how Earth handles sunlight and heat?",
    steps: [
      { q: "What does the simple calculation give, and what's the real temperature?", a: "With no albedo it predicts about 5 °C, but Earth is really about 15 °C. So something is missing.", rubric: 0 },
      { q: "Does Earth really soak up ALL the sunlight?", a: "No. Earth bounces back about 30% (albedo 0.3), so less sunlight is absorbed.", rubric: 1 },
      { q: "So does adding albedo fix the answer?", a: "No, it makes it worse: with less sunlight absorbed, the prediction drops to about −18 °C, frozen.", rubric: 2 },
      { q: "What else did the math leave out?", a: "The greenhouse effect. The calculation pretended the atmosphere does nothing to outgoing heat.", rubric: 3 },
      { q: "How does the greenhouse effect fix it?", a: "Greenhouse gases like CO₂ and water vapor absorb outgoing infrared and send part back down, warming the surface about 33 °C, from −18 to about 15 °C.", rubric: 4 }
    ],
    chain: "no albedo → ~5 °C → add albedo 0.3 (less absorbed) → ~−18 °C → add greenhouse (infrared trapped, part sent back down) → +33 °C → ~15 °C",
    trap: "Thinking albedo explains why Earth is warmer. Albedo makes the prediction COLDER; only the greenhouse effect makes up the gap.",
    check: "Did I name BOTH fixes and say albedo makes it colder while greenhouse makes it warmer?"
  },

  greenhouse: {
    start: "What kind of light comes in, and what kind goes out?",
    steps: [
      { q: "What kind of light does the Sun send us?", a: "Mostly visible light, because the Sun is very hot. It passes right through the air and warms the ground.", rubric: 1 },
      { q: "What kind of light does Earth send back out?", a: "Infrared, because Earth is much cooler than the Sun.", rubric: 2 },
      { q: "What do CO₂, water vapor and methane do to that infrared?", a: "They absorb it at certain wavelengths, even though they let visible sunlight through.", rubric: 3 },
      { q: "Then where does that absorbed energy go?", a: "The gas re-sends it in all directions, so part goes back down to the surface and warms it, like a blanket.", rubric: 4 },
      { q: "Why doesn't every gas do this?", a: "A gas only makes a greenhouse effect if it lets the incoming light IN but absorbs the outgoing infrared so it can't get OUT. Gases that don't absorb infrared do nothing.", rubric: 5 }
    ],
    chain: "visible sunlight passes in → ground warms → ground glows infrared → greenhouse gases absorb infrared → re-emit in all directions → part goes back down → surface warms",
    trap: "Saying greenhouse gases 'trap sunlight' or 'block the Sun.' They let sunlight through; they catch the outgoing infrared.",
    check: "Did I say incoming = visible passes through, outgoing = infrared absorbed and re-emitted partly downward?"
  },

  venus: {
    start: "Where did all the CO₂ go on each planet?",
    steps: [
      { q: "How did both planets start out?", a: "Both got thick CO₂ atmospheres from volcanoes burping gas out (volcanic outgassing).", rubric: 1 },
      { q: "What did Earth have that pulled CO₂ out of the air?", a: "Liquid water and plate tectonics. Rain weathered rock and the carbon got locked into limestone, so only a trace of CO₂ was left in the air.", rubric: 2 },
      { q: "Why didn't that happen on Venus?", a: "Venus had no liquid water cycle and no plate tectonics, so nothing pulled the CO₂ out. It just stayed in the air.", rubric: 3 },
      { q: "What does all that CO₂ do to Venus?", a: "CO₂ traps outgoing infrared, so the blanket kept getting thicker: a runaway greenhouse, about 480 °C.", rubric: 4 }
    ],
    chain: "both start CO₂-rich (volcanoes) → Earth: water + plate tectonics → weathering → CO₂ locked in limestone → trace CO₂ → ~15 °C; Venus: no water/tectonics → CO₂ stays → traps infrared → runaway greenhouse → ~480 °C",
    trap: "Saying Venus is hot just because it's closer to the Sun. The answer the exam wants is the CO₂: Earth locked it in rock, Venus kept it in the air.",
    check: "Did I say where Earth's CO₂ went (limestone, via water + plate tectonics) and why Venus couldn't do it?"
  },

  feedback: {
    start: "Does the response fight the change or help it along?",
    steps: [
      { q: "What does a negative feedback do?", a: "It pushes back, damping the change and returning things toward where they started, like a thermostat.", rubric: 1 },
      { q: "What does a positive feedback do?", a: "It pushes along, amplifying the change, like a microphone squealing next to a speaker.", rubric: 2 },
      { q: "Does 'negative' mean bad?", a: "No. The names are not value judgments; they only describe whether the change gets damped or amplified.", rubric: 3 },
      { q: "What's a good negative example?", a: "The plate tectonic carbon cycle: more CO₂ warms the climate, which speeds up weathering that removes CO₂, pushing it back down.", rubric: 4 },
      { q: "What's a good positive example?", a: "Ice–albedo: warming melts reflective ice, so more sunlight is absorbed, causing more warming.", rubric: 5 }
    ],
    chain: "change happens → response pushes back (negative, damps) OR pushes along (positive, amplifies); carbon cycle = negative, ice–albedo = positive",
    trap: "Thinking negative = bad and positive = good. The carbon cycle keeps Earth livable and it's a NEGATIVE feedback.",
    check: "Did I give one example of each, label it, and say WHY it damps or amplifies?"
  },

  carboncycle: {
    start: "Follow one bit of carbon: where does it go next?",
    steps: [
      { q: "Where does the carbon start?", a: "Volcanoes at subduction zones release CO₂ into the air.", rubric: 1 },
      { q: "How does CO₂ get out of the air?", a: "It dissolves in rain, making it a bit acidic, and that rain chemically weathers silicate rock (CaSiO₃ + CO₂ → CaCO₃ + SiO₂).", rubric: 2 },
      { q: "Where do the weathered pieces end up?", a: "Rivers carry them to the ocean, where sea creatures build CaCO₃ shells that pile up as limestone.", rubric: 3 },
      { q: "How does the carbon get back to the air?", a: "Limestone gets subducted, heat cooks off the CO₂, and volcanoes release it again. Loop closed.", rubric: 4 },
      { q: "What two jobs does plate tectonics do?", a: "It builds mountains and fresh rock that weather fast, AND it makes the volcanoes that return CO₂.", rubric: 5 }
    ],
    chain: "volcano CO₂ → dissolves in rain → weathers silicate rock → rivers to ocean → shells → limestone → subducted → heated → volcano CO₂",
    trap: "Forgetting the second job of plate tectonics. It doesn't only make volcanoes; it also builds the fresh mountains that weather.",
    check: "Did I close the loop back to the volcano and name both jobs of plate tectonics?"
  },

  thermostat: {
    start: "If CO₂ gets pushed off, does the cycle push it back?",
    steps: [
      { q: "Which kind of feedback is it?", a: "Negative: it counteracts changes in CO₂, like a thermostat.", rubric: 1 },
      { q: "CO₂ goes up. What happens to the weather?", a: "Stronger greenhouse makes it warmer, so more water evaporates, there's more rain, and chemical reactions run faster.", rubric: 2 },
      { q: "And what does that do to CO₂?", a: "More weathering locks more CO₂ into rock (limestone), so CO₂ comes back down toward where it started.", rubric: 3 },
      { q: "Now CO₂ goes down. What happens?", a: "It cools, there's less rain and less weathering, but volcanoes keep outgassing, so CO₂ builds back up.", rubric: 4 },
      { q: "Can it fix today's warming?", a: "No. It works over millions to hundreds of millions of years, far too slow for today's emissions.", rubric: 5 }
    ],
    chain: "CO₂ up → warmer → more rain + faster reactions → more weathering → CO₂ locked in rock → CO₂ down; CO₂ down → cooler → less weathering, volcanoes keep going → CO₂ up",
    trap: "Only explaining the 'CO₂ up' half. The question asks both directions, and the 'down' half needs the volcanoes that never stop.",
    check: "Did I do BOTH directions and mention it takes millions of years?"
  },

  icealbedo: {
    start: "What does ice do to sunlight, and what happens if there's less (or more) of it?",
    steps: [
      { q: "Why does ice matter for sunlight?", a: "Ice and snow are white and shiny, so they have a high albedo and reflect lots of sunlight back to space.", rubric: 1 },
      { q: "What happens if Earth warms a little?", a: "Ice melts, darker land or ocean shows, more sunlight is absorbed, so it warms more and melts more. (Cooling works the same way backward: more ice, more reflection, more cooling.)", rubric: 2 },
      { q: "So is it positive or negative?", a: "Positive, because it amplifies whatever change starts it, in either direction.", rubric: 3 },
      { q: "Where did it matter?", a: "Snowball Earth: growing ice reflected more and more sunlight until ice reached the equator. (Today's Arctic ice loss works too.)", rubric: 4 }
    ],
    chain: "warm → ice melts → darker surface → more sunlight absorbed → more warming → more melting (or: cool → more ice → more reflected → cooler) → amplifies → positive",
    trap: "Calling it negative because it sounds 'bad,' or only describing one direction. It's positive because it amplifies, and it runs both ways.",
    check: "Did I say 'positive' AND explain it amplifies, plus give Snowball Earth?"
  },

  otherfb: {
    start: "For each one: does the response help the change along or push it back?",
    steps: [
      { q: "How do I tell positive from negative?", a: "Follow the loop: if the response makes the original change bigger it's positive; if it pushes it back it's negative.", rubric: 0 },
      { q: "What happens to water vapor when air warms?", a: "Warmer air holds more water vapor, and vapor is a greenhouse gas, so it warms more and evaporates more: POSITIVE.", rubric: 1 },
      { q: "What happens to the ocean's CO₂ when it warms?", a: "Cold water dissolves more CO₂ (that's why you chill water for seltzer), so warming the ocean makes it release CO₂, which warms it more: POSITIVE.", rubric: 2 },
      { q: "What do plants do with more CO₂ and warmth?", a: "A warmer, wetter, CO₂-rich world grows more plants, and plants pull CO₂ out of the air, pushing temperature back down: NEGATIVE.", rubric: 3 },
      { q: "Anything that undoes photosynthesis?", a: "Burning wood or fossil fuels puts that stored carbon right back in the air.", rubric: 0 }
    ],
    chain: "water vapor: warm → more vapor → more greenhouse → warmer (+); ocean: warm → less CO₂ dissolved → CO₂ released → warmer (+); plants: more CO₂/warmth → more plants → CO₂ removed → cooler (−)",
    trap: "Thinking warm water dissolves more gas. It's the opposite: cold water holds more CO₂, so warming releases it.",
    check: "Did I label all three (+, +, −) AND give the reason for each?"
  },

  snowball: {
    start: "What pulled CO₂ down to get in, and what stopped that to get out?",
    steps: [
      { q: "Where were the continents?", a: "The supercontinent Rodinia sat at the equator, where heavy rain made weathering fast, so CO₂ got pulled out and Earth cooled.", rubric: 1 },
      { q: "Why didn't the cooling stop partway?", a: "Growing ice reflected more sunlight, cooling it more: the ice–albedo POSITIVE feedback ran away until ice reached the equator.", rubric: 2 },
      { q: "Once land was iced over, what happened to weathering?", a: "It stopped, because rain couldn't reach rock. But volcanoes kept adding CO₂.", rubric: 3 },
      { q: "So how did it end?", a: "CO₂ built up until the greenhouse effect melted the ice: the plate tectonic carbon cycle acting as a NEGATIVE feedback.", rubric: 4 },
      { q: "How do we know it happened?", a: "Glacial deposits and dropstones in rocks that paleomagnetism shows were in the tropics, topped by cap carbonates from the warm recovery.", rubric: 5 }
    ],
    chain: "continents at equator → fast weathering → CO₂ down → cooling → ice–albedo (+) runs to equator → land iced, weathering stops → volcanoes keep adding CO₂ → greenhouse melts ice (carbon cycle, −)",
    trap: "Saying ice–albedo got Earth out. Ice–albedo got it IN; the carbon cycle (volcanoes with no weathering) got it OUT.",
    check: "Did I name both feedbacks with + and −, and give the tropical dropstones + cap carbonates evidence?"
  },

  iceages: {
    start: "What slowly changes about Earth's orbit, and what does that do to the seasons?",
    steps: [
      { q: "What sets the rhythm of ice ages?", a: "Milankovitch cycles: slow, regular changes in Earth's orbit.", rubric: 1 },
      { q: "What are the three cycles?", a: "Eccentricity (orbit shape, ~100,000 yr), tilt (21.5–24.5°, ~41,000 yr), precession (axis wobble, ~23,000 yr).", rubric: 2 },
      { q: "Do they change how much sunlight Earth gets in a year?", a: "Hardly. They change how strong the seasons are, and that decides whether winter snow and ice survive the summer and build ice sheets.", rubric: 3 },
      { q: "How do we know New England was under ice?", a: "Striations scratched in bedrock, till (jumbled boulders and sand), and erratic boulders like Judges Cave on West Rock.", rubric: 4 }
    ],
    chain: "orbit wobbles (100k, 41k, 23k yr) → seasons stronger or weaker → mild summers let winter ice survive → ice sheets grow → ice age; evidence: striations, till, erratics",
    trap: "Saying the cycles change the total sunlight a lot. They barely change the yearly total; they change the seasonal contrast.",
    check: "Did I name the orbital cycles (no periods needed), the 'seasons, not total sunlight' idea, and the New Haven evidence?"
  },

  humans: {
    start: "What do we actually measure, where is it coming from, and could nature do this so fast?",
    steps: [
      { q: "What does the Keeling Curve show?", a: "CO₂ measured on Mauna Loa since 1958, rising every year, now about 426 ppm.", rubric: 1 },
      { q: "Where is that CO₂ coming from?", a: "Burning fossil fuels, which supply about 82% of our energy. CO₂ is a greenhouse gas, so more of it warms Earth.", rubric: 2 },
      { q: "Could a natural cycle be doing it?", a: "Natural causes explain only about 0.2 °C of 20th-century warming, and orbital changes would actually cause slight cooling.", rubric: 3 },
      { q: "How does today compare with the PETM?", a: "The PETM warmed about 6 °C over 10,000–100,000 years. Today's change is happening in decades, an unprecedented rate.", rubric: 4 }
    ],
    chain: "burn fossil fuels (~82% of energy) → CO₂ rises (Keeling Curve, ~426 ppm) → more greenhouse → warming; nature (orbit, Sun) explains little, orbit says cooling; PETM took millennia, we take decades",
    trap: "Saying 'climate has always changed, so this is natural.' The orbit should be cooling us, and natural changes like the PETM were far slower.",
    check: "Did I mention the measurement, the source, why nature can't explain it, and the speed vs the PETM?"
  },

  poleward: {
    start: "How does the same flashlight beam land on the equator vs the poles?",
    steps: [
      { q: "How does sunlight hit the equator?", a: "Nearly head-on, so its energy is concentrated on a small area. That makes it hot.", rubric: 1 },
      { q: "How does it hit near the poles?", a: "At a slant, so the same light is spread over a bigger area and each patch gets less. That makes it cold.", rubric: 2 },
      { q: "What does that temperature difference cause?", a: "Nature evens out differences, so the hot-cold difference drives convection in the atmosphere (and ocean).", rubric: 3 },
      { q: "Which way does the heat go?", a: "From the equator toward the poles: poleward heat transport.", rubric: 4 }
    ],
    chain: "Earth is a sphere → sun head-on at equator (concentrated) vs slanted at poles (spread out) → equator hotter → convection → heat carried poleward",
    trap: "Saying the equator is hotter because it's closer to the Sun. It's the angle (concentrated vs spread out), not distance.",
    check: "Did I explain the angle/area idea AND what the atmosphere does about it?"
  },

  latent: {
    start: "Does this heat change the temperature, or change the phase?",
    steps: [
      { q: "What's sensible heat?", a: "Heat you can feel: it changes the temperature.", rubric: 1 },
      { q: "What's latent heat?", a: "Hidden heat absorbed or released when water changes phase (ice↔water↔vapor), with no temperature change. Boiling water stays at 100 °C while you keep heating.", rubric: 2 },
      { q: "What happens when water evaporates?", a: "It absorbs a huge amount of heat (~2.5 million J/kg), which is why sweating cools you.", rubric: 3 },
      { q: "So when vapor condenses into a cloud?", a: "That same big latent heat is RELEASED into the air.", rubric: 4 },
      { q: "Why does that matter for storms?", a: "The released heat warms the rising air and keeps it buoyant, fueling thunderstorms and hurricanes.", rubric: 5 }
    ],
    chain: "evaporate water → absorbs latent heat (sweat cools you) → vapor rises → condenses into cloud → releases latent heat → warms air → buoyant → fuels storms",
    trap: "Thinking condensation absorbs heat or cools the air. Condensation RELEASES heat; evaporation is the one that absorbs it.",
    check: "Did I say 'released' for condensation and connect it to fueling storms?"
  },

  vapor: {
    start: "What happens to water sitting under air with no vapor in it?",
    steps: [
      { q: "Water sits in a jar with the air sucked out. What happens?", a: "With near-zero pressure above it, the water is in the vapor part of the phase diagram, so it evaporates.", rubric: 1 },
      { q: "Does it evaporate forever?", a: "No. Vapor builds up and its pressure rises until it hits the liquid–vapor line, where evaporation and condensation balance. That pressure is the vapor pressure.", rubric: 2 },
      { q: "So why is there vapor in my cool room?", a: "Air always holds water vapor at that partial pressure, even far below boiling.", rubric: 3 },
      { q: "Why can warm air hold more?", a: "Vapor pressure rises with temperature (about 6 mbar at 0 °C, 20 at 17 °C, 36 at 27 °C), so warm air holds much more water. Hot and humid summers, dry winters.", rubric: 4 }
    ],
    chain: "low vapor above water → evaporates → vapor pressure builds → reaches liquid–vapor boundary → balance → air holds vapor even below boiling; warmer → higher vapor pressure → holds more water",
    trap: "Thinking water only turns to vapor at 100 °C. Boiling is special, but evaporation happens at any temperature until the vapor pressure is reached.",
    check: "Did I explain the balance point (vapor pressure) AND that it goes up with temperature?"
  },

  adiabatic: {
    start: "What happens to the pressure around a bubble as it goes up?",
    steps: [
      { q: "What's the pressure like higher up?", a: "Lower, because there's less air piled on top. So a rising bubble puffs up (expands).", rubric: 1 },
      { q: "What does puffing up take?", a: "Pushing the surrounding air out of the way, which is work.", rubric: 2 },
      { q: "Where does the energy for that work come from?", a: "The bubble's own heat, so it cools, about 10 °C per km for dry air.", rubric: 3 },
      { q: "What does 'adiabatic' mean?", a: "No heat traded with the surroundings: the bubble moves too fast to swap heat, so it can only use its own.", rubric: 4 },
      { q: "And sinking air?", a: "The reverse: it gets squeezed (compressed) and warms up.", rubric: 5 }
    ],
    chain: "rise → lower pressure → expand → push surrounding air (work) → paid with own heat (no exchange = adiabatic) → cools ~10 °C/km; sink → compressed → warms",
    trap: "Saying it cools because it's colder up high and touches cold air. Nothing touches it; it cools from doing work as it expands.",
    check: "Did I say WHERE the energy comes from (its own heat, doing work) and define adiabatic?"
  },

  boost: {
    start: "What happens to the water in rising humid air, and what does that do to the rising?",
    steps: [
      { q: "Warm, humid air rises. What happens to its temperature?", a: "It cools adiabatically as it expands.", rubric: 1 },
      { q: "What does cooling do to the water vapor?", a: "Cooler air holds less water, so vapor condenses into cloud droplets.", rubric: 2 },
      { q: "What does condensing release?", a: "Latent heat, which keeps the air warmer and less dense than the air around it. That's why humid air cools only ~5 °C/km instead of 10.", rubric: 3 },
      { q: "What does warmer, lighter air do?", a: "Rises faster, pulling more warm, moist air in at the bottom, which condenses and releases more heat: a positive feedback.", rubric: 4 },
      { q: "Why does it matter?", a: "This engine powers every thunderstorm and hurricane.", rubric: 5 }
    ],
    chain: "humid air rises → cools adiabatically → vapor condenses → latent heat released → air stays warmer/lighter → rises faster → pulls in more moist air → more condensation (positive feedback) → storms",
    trap: "Stopping at 'it cools and makes clouds.' The points are in the latent heat keeping it buoyant and the loop speeding up.",
    check: "Did I say it's a POSITIVE feedback and name thunderstorms/hurricanes?"
  },

  coriolis: {
    start: "Who is watching: someone in space, or someone standing on the spinning Earth?",
    steps: [
      { q: "From space, how does the moving air or ball travel?", a: "In a straight line. Nothing pushes it sideways.", rubric: 1 },
      { q: "Then why does it look curved to us?", a: "Earth turns underneath it while it travels, so from our spinning frame its path appears to bend. It's a reference-frame effect, like the merry-go-round.", rubric: 2 },
      { q: "Which way does it bend in each hemisphere?", a: "Seen from the North Pole Earth spins counterclockwise, so air bends RIGHT in the NH; seen from the South Pole it spins clockwise, so it bends LEFT in the SH.", rubric: 3 },
      { q: "Why don't you aim off for it with a football?", a: "It only matters over huge distances and long times (hurricanes, oceans). A football flies so short and fast that Earth barely turns; and it's zero at the equator.", rubric: 4 }
    ],
    chain: "object moves straight (space view) → Earth rotates under it → looks curved to us → right in NH, left in SH → only big over long distance/time",
    trap: "Calling it a real force that pushes things, or saying it makes toilets swirl. It's an apparent effect of the rotating frame, too tiny for small, quick things.",
    check: "Did I explain the straight path vs. turning observer, both hemispheres, and why the football doesn't care?"
  },

  spin: {
    start: "Which way does the air flow, and which way does Coriolis bend each stream?",
    steps: [
      { q: "What's at the middle of a hurricane?", a: "A pressure low.", rubric: 1 },
      { q: "Which way does air flow toward it?", a: "Air flows from high to low pressure, so it rushes inward from every side.", rubric: 2 },
      { q: "What does Coriolis do to each incoming stream in the NH?", a: "Bends it to its own right: from the north it veers west, from the east north, from the south east, from the west south.", rubric: 3 },
      { q: "Put those together?", a: "The whole thing swirls counterclockwise (cyclonic). In the SH air bends left, so it swirls clockwise.", rubric: 4 },
      { q: "And a high in the NH?", a: "Air flows OUT from a high, bends right, so it spins clockwise.", rubric: 5 }
    ],
    chain: "low in the middle → air flows in from all sides → each stream bent right (NH) → combined counterclockwise; SH bent left → clockwise; high: air flows out, bent right → clockwise",
    trap: "On a diagram the arrows seem to turn left around the center. Each stream is turning to ITS OWN right as it heads in.",
    check: "Did I answer all three: NH low, SH low, NH high?"
  },

  hadley: {
    start: "Hot air wants to go to the pole... does it make it there on a spinning planet?",
    steps: [
      { q: "Why does the air move at all?", a: "The equator gets more sunlight, so convection carries heat toward the poles.", rubric: 1 },
      { q: "If Earth didn't spin, what would it look like?", a: "One big loop per hemisphere: rise at the equator, flow to the pole, sink, come back.", rubric: 2 },
      { q: "What does spinning change?", a: "Coriolis bends the poleward air to the right (east); it cools and sinks at about 30° before reaching the pole. That's the Hadley cell, 0–30°.", rubric: 3 },
      { q: "What about the rest?", a: "At the pole cold air sinks, flows toward the equator and rises at ~60°: the Polar cell, 60–90°. In between, the Ferrel cell (30–60°) is turned like a gear by the other two. Rising at 0° and 60°, sinking at 30° and 90°.", rubric: 4 },
      { q: "Would a faster planet look the same?", a: "No. Spin faster and you get more, narrower cells, like Jupiter.", rubric: 5 }
    ],
    chain: "equator hotter → convection poleward → no spin = 1 cell → spin: Coriolis bends air east, it sinks at 30° (Hadley) → pole air rises at 60° (Polar) → Ferrel geared between → faster spin = more cells",
    trap: "Saying the Ferrel cell is driven by heating like the others. It's indirect, turned like a gear between Hadley and Polar.",
    check: "Did I give all three cells with latitudes, where air rises (0°, 60°) and sinks (30°, 90°)?"
  },

  deserts: {
    start: "Where does air rise, where does it sink, and what happens to its water each time?",
    steps: [
      { q: "What happens to air at the equator?", a: "Warm, humid air from both hemispheres converges and rises: the ITCZ.", rubric: 1 },
      { q: "Why does that make rain?", a: "Rising air cools adiabatically, its vapor condenses, and it rains heavily. Rainforests.", rubric: 2 },
      { q: "What's left in that air afterward?", a: "Not much water: it already rained out. It flows poleward high up, dry.", rubric: 3 },
      { q: "What happens at 30°?", a: "The dry air sinks, gets compressed and warms adiabatically, so it reaches the ground hot, dry and cloudless: deserts like the Sahara, Kalahari, Atacama and Australian.", rubric: 4 }
    ],
    chain: "equator: humid air converges and rises (ITCZ) → cools → condenses → heavy rain → dry air flows poleward aloft → sinks at 30° → compressed, warms → hot, dry → deserts",
    trap: "Saying deserts are at 30° just because it's hot there. It's the sinking, warming, already-dried air of the Hadley cell.",
    check: "Did I say the air is dry because it already rained AND that sinking warms it?"
  },

  winds: {
    start: "Which cell is New Haven in, and which way does the bottom of that cell move?",
    steps: [
      { q: "What are the steady surface winds?", a: "The bottom arrow of each cell, bent by Coriolis. Winds are named for where they come FROM.", rubric: 0 },
      { q: "Which cell is New Haven in?", a: "About 41° N, so the Ferrel cell, 30–60°.", rubric: 1 },
      { q: "Which way does surface air move there, and how does it bend?", a: "Poleward (south to north), and Coriolis bends it right, toward the east: the westerlies.", rubric: 2 },
      { q: "So what does that do to storms?", a: "The westerlies carry weather from west to east: Chicago today, New Haven tomorrow.", rubric: 3 },
      { q: "What about the trade winds?", a: "In the Hadley cell (0–30°) surface air flows toward the equator and bends right, toward the west: easterlies, from the northeast in the NH.", rubric: 4 }
    ],
    chain: "New Haven ~41° N → Ferrel cell → surface air flows poleward → Coriolis bends right → toward east → westerlies → storms move west to east; Hadley: surface air to equator → bends right → westward → trade winds (easterlies)",
    trap: "Mixing up the naming. A westerly comes FROM the west and blows east.",
    check: "Did I name the cell, the poleward surface flow, the right-turn, and the trade winds?"
  },

  jets: {
    start: "Up high, which side has higher pressure, and which way does Coriolis bend the flow?",
    steps: [
      { q: "What and where are jet streams?", a: "Very fast winds near the top of the atmosphere at the borders between cells: polar jet ~60°, subtropical jet ~30°.", rubric: 1 },
      { q: "Up high, which side has more pressure?", a: "The warm side, because aloft pressure depends on temperature.", rubric: 2 },
      { q: "So which way does air get pushed?", a: "From the warm, high-pressure side toward the cold, low-pressure side: toward the pole.", rubric: 3 },
      { q: "Then why do they blow east?", a: "Coriolis bends that poleward flow to the right, toward the east, so every jet is a westerly.", rubric: 4 },
      { q: "Do they go straight?", a: "No, they meander: a dip toward the equator (trough) goes with a low; a bulge toward the pole (ridge) goes with a high.", rubric: 5 }
    ],
    chain: "cell borders (30°, 60°) → warm side higher pressure aloft → air pushed poleward → Coriolis bends right → eastward → all jets westerlies → meander (troughs = lows, ridges = highs)",
    trap: "Thinking jets blow toward the pole. The push is poleward, but Coriolis turns them so they flow west to east.",
    check: "Did I explain WHY they're westerlies (warm high P aloft → poleward → bent east)?"
  },

  fronts: {
    start: "Which air is heavier, and how steep is the edge where they meet?",
    steps: [
      { q: "What does cold air do as it moves in?", a: "It's dense, so it hugs the ground with a steep, almost vertical edge.", rubric: 1 },
      { q: "What does that steep edge do to the warm air?", a: "It wedges under the warm, humid air and shoves it sharply upward: strong upwelling.", rubric: 2 },
      { q: "What does strong upwelling make?", a: "The air cools adiabatically, its vapor condenses, and you get thunderstorms. Then it turns cool.", rubric: 3 },
      { q: "What's different at a warm front?", a: "Warm air is less dense, so it slides up over the cold air on a gentle slope. Lifting is gradual, so clouds and rain are gentler and spread out.", rubric: 4 }
    ],
    chain: "cold front: dense air hugs ground → steep edge → warm humid air shoved up fast → cools, condenses → thunderstorms; warm front: light air slides up a gentle slope → slow lift → gentle, spread-out rain",
    trap: "Saying cold fronts make storms because cold air is 'stormy.' It's the steep edge forcing warm humid air up fast.",
    check: "Did I compare the SLOPE of the two fronts and connect steep = strong upwelling = thunderstorms?"
  },

  thunder: {
    start: "What gets the air rising, and what keeps it rising?",
    steps: [
      { q: "What ingredients do you need?", a: "Warm, humid, unstable air plus a trigger to start it rising: the steep edge of a cold front, mountains, or strong afternoon sun.", rubric: 1 },
      { q: "What happens to the rising air?", a: "It cools adiabatically, so its water vapor condenses into cloud.", rubric: 2 },
      { q: "What keeps it going?", a: "Condensing releases latent heat, which keeps the air warmer and lighter, so it rises faster and pulls in more moist air: a positive feedback.", rubric: 3 },
      { q: "How does the storm grow up and die?", a: "Cumulus: only an updraft. Mature: updraft plus a rain-driven downdraft, with heavy rain, hail, lightning, microbursts. Dissipating: the downdraft takes over and kills the updraft.", rubric: 4 }
    ],
    chain: "warm humid air + trigger → rises → cools adiabatically → condenses → latent heat → buoyant, rises faster → cumulus (updraft) → mature (updraft + rain downdraft) → dissipating (downdraft cuts off updraft)",
    trap: "Forgetting the trigger, or saying the storm dies from 'running out of energy.' It dies because its own rain downdraft cuts off the updraft.",
    check: "Did I name a trigger, the latent-heat boost, and all three stages?"
  },

  flash: {
    start: "Where does all that water come from, where does it go, and why didn't anyone see it coming?",
    steps: [
      { q: "Where does the water come from?", a: "A thunderstorm dumps a huge amount of rain in a very short time.", rubric: 1 },
      { q: "Why does it turn into a wall of water?", a: "Canyons and valleys funnel it into a fast, deep surge, like the 20-foot wall at Big Thompson in 1976.", rubric: 2 },
      { q: "Why is there so little warning?", a: "Models can't predict exactly where the heaviest rain will fall.", rubric: 3 },
      { q: "Where do most people die?", a: "About half of flood deaths are in cars: 1 ft of moving water pushes a car sideways, 2 ft can float it.", rubric: 4 },
      { q: "So what's the rule?", a: "Never drive into flood water. If trapped, get out of the car and climb to high ground, because the car can be swept away.", rubric: 5 }
    ],
    chain: "thunderstorm → lots of rain fast → canyons funnel it → sudden deep surge; can't predict where → little warning; shallow moving water floats cars → never drive in, get out and climb high",
    trap: "Thinking a car is a safe place to wait it out. Cars float in 2 ft of water; at Big Thompson the people who left their cars survived.",
    check: "Did I explain both 'deadly' (cars) and 'hard to predict' (where the rain falls), plus the rule WITH its reason?"
  },

  tornado: {
    start: "Is a tornado big and slow enough for Coriolis? If not, where does the spin come from?",
    steps: [
      { q: "Is it Coriolis?", a: "No. Coriolis only matters over huge distances and long times; a tornado is far too small and quick.", rubric: 1 },
      { q: "Where does the spin start?", a: "Wind shear: wind near the ground is slower or from a different direction than wind above, so the air between rolls into a horizontal spinning tube, like a rolling pin.", rubric: 2 },
      { q: "How does it get upright?", a: "The thunderstorm's updraft lifts and tilts that tube vertical.", rubric: 3 },
      { q: "Why does it spin so fast?", a: "Air is pulled into the low pressure at its base and the column narrows, so it spins faster, like a figure skater pulling in her arms (angular momentum).", rubric: 4 },
      { q: "Where on the storm does it form?", a: "Shear (warm humid air below, cool dry air above) also tilts the storm, so tornadoes form on its back side, away from the rain downdraft.", rubric: 5 }
    ],
    chain: "wind shear → horizontal rolling tube → updraft tilts it upright → column narrows → spins faster (figure skater) → on back side of tilted storm; not Coriolis (too small/quick)",
    trap: "Saying Coriolis makes tornadoes spin. Too small and too fast; the spin comes from wind shear.",
    check: "Did I say 'No, not Coriolis' first, then shear → tilt → narrow → faster?"
  },

  power: {
    start: "Where does each one get its energy, and how big an area does it spread over?",
    steps: [
      { q: "What is power?", a: "Energy per second, measured in watts.", rubric: 0 },
      { q: "Where does a thunderstorm get its energy?", a: "Latent heat released as huge amounts of water vapor condense and fall as rain.", rubric: 1 },
      { q: "Where does a tornado get its energy?", a: "The kinetic energy of its very fast wind. No water involved.", rubric: 2 },
      { q: "So which is bigger?", a: "Thunderstorm about 9 × 10¹² W vs tornado about 3 × 10⁹ W: the thunderstorm is roughly 1,000× more powerful.", rubric: 3 },
      { q: "Then why does a tornado seem worse?", a: "It squeezes its power into a tiny area, so its power per square meter is far higher, and wind's destructive power grows steeply with speed (speed³).", rubric: 4 }
    ],
    chain: "thunderstorm: condensation → latent heat → ~9 × 10¹² W; tornado: fast wind → kinetic energy → ~3 × 10⁹ W → storm ~1000× bigger, but tornado concentrated on tiny area → higher power per m²",
    trap: "Saying the tornado is more powerful because it does more damage. Total power is the thunderstorm's; the tornado wins only per square meter.",
    check: "Did I name both energy sources, give the ~1000× comparison, and say 'per area'?"
  },

  hurricane: {
    start: "What's the fuel, and what happens when the fuel is cut off?",
    steps: [
      { q: "Where do hurricanes form?", a: "Over warm tropical ocean, warmer than ~80 °F, but never right at the equator, because there's no Coriolis there to start the spin.", rubric: 1 },
      { q: "What powers them?", a: "Warm sea water evaporates; as the humid air rises and condenses it releases huge latent heat, which strengthens the updraft, lowers the central pressure, and pulls in more warm, moist air (~600 TW).", rubric: 2 },
      { q: "Why do they weaken over land?", a: "Land or cold water cuts off the supply of warm moisture, so the fuel runs out.", rubric: 3 },
      { q: "What are the stages?", a: "Disturbance (low, no name) → depression (gets a number) → tropical storm (39–73 mph, gets a name) → hurricane (≥74 mph, with an eye).", rubric: 4 }
    ],
    chain: "warm ocean (>80 °F, off equator) → evaporation → humid air rises → condenses → latent heat → stronger updraft, lower pressure → more inflow → grows (disturbance → depression → storm → hurricane); land/cold water → no fuel → dies",
    trap: "Saying hurricanes are powered by wind or by the Sun directly. The fuel is latent heat from evaporated warm ocean water.",
    check: "Did I say why NOT at the equator, and give the stages with mph numbers?"
  },

  saffir: {
    start: "What does the number actually measure, and what kills people?",
    steps: [
      { q: "What does the scale measure?", a: "Only maximum sustained wind speed: Category 1 (from 74 mph) to Category 5 (≥157 mph).", rubric: 1 },
      { q: "Does it care how big the storm is?", a: "No. A huge storm and a small one with the same winds get the same number.", rubric: 2 },
      { q: "What about water?", a: "It ignores storm surge (which depends on the coast's shape and the tide) and rain flooding, and those cause most deaths.", rubric: 3 },
      { q: "So what goes wrong with warnings?", a: "A 'just a Cat 2' can still kill many people, but the low number makes people under-react.", rubric: 4 }
    ],
    chain: "scale = wind speed only → ignores size, surge, rain flooding → those cause most deaths → low category can still be deadly → public under-reacts",
    trap: "Thinking a higher category always means more deaths. Water (surge, flooding), size and coastline matter more than wind number.",
    check: "Did I list what it ignores (size, surge, rain) AND why that misleads people?"
  },

  eye: {
    start: "How low is the pressure in the middle, and where does the air come from to fill it?",
    steps: [
      { q: "What's the pressure in the center?", a: "Extremely low.", rubric: 1 },
      { q: "Can it fill up from the sides?", a: "Not enough, so air gets pulled DOWN from above in the center (downwelling).", rubric: 2 },
      { q: "What happens to sinking air?", a: "It gets squeezed and warms adiabatically.", rubric: 3 },
      { q: "What does warming do to clouds?", a: "Cloud droplets evaporate, so the eye is clear and calm.", rubric: 4 },
      { q: "Where are the strongest winds?", a: "In the eyewall, the ring of towering clouds right around the eye, with the strongest updrafts too.", rubric: 5 }
    ],
    chain: "super-low center → can't fill from sides → air pulled down from above → compressed → warms → droplets evaporate → clear calm eye; strongest winds in eyewall",
    trap: "Saying the eye is calm because the storm 'runs out' in the middle. It's sinking, warming air that evaporates the clouds.",
    check: "Did I say sinking air WARMS by compression and that's what clears it?"
  },

  paths: {
    start: "Which winds carry the storm at each latitude, and which way does Coriolis bend it?",
    steps: [
      { q: "Which way does a new Atlantic hurricane go?", a: "West, carried across the ocean by the trade winds (easterlies) of the Hadley cell.", rubric: 1 },
      { q: "Why does it curve north?", a: "Coriolis bends it to the right in the NH, curving it toward the pole.", rubric: 2 },
      { q: "What happens around 30°?", a: "It reaches the westerlies (Ferrel cell) and recurves east/northeast, often up the US East Coast; the Bermuda High helps steer it.", rubric: 3 },
      { q: "Why almost none in the SE Pacific or South Atlantic?", a: "SE Pacific water is too cold (cold upwelling); the South Atlantic has too much wind shear, which tears storms apart.", rubric: 4 }
    ],
    chain: "forms off Africa → trade winds push west → Coriolis curves poleward (right) → reaches westerlies ~30° → recurves northeast up the coast; SE Pacific too cold, S Atlantic too much shear",
    trap: "Saying Coriolis alone steers the whole path. The trades and westerlies do the carrying; Coriolis does the poleward bending.",
    check: "Did I use trades → Coriolis → westerlies in order, and give BOTH reasons for no storms (cold, shear)?"
  },

  surge: {
    start: "The storm spins AND moves. Where do those two speeds add up?",
    steps: [
      { q: "Which side is worst in the NH?", a: "The right-front (northeast) quadrant.", rubric: 1 },
      { q: "Why there?", a: "The counterclockwise spin blows the same way the storm is moving, so speeds add (100 + 20 = 120 mph); on the other side they subtract (80 mph).", rubric: 2 },
      { q: "What is storm surge, and what mainly causes it?", a: "A dome of seawater pushed onto land, mainly by the wind. The low pressure lifting the sea helps only a little.", rubric: 3 },
      { q: "Where and when is surge worst?", a: "In that same right-front quadrant, worse at high tide on low, flat coasts. Surge causes most hurricane deaths.", rubric: 4 }
    ],
    chain: "spin + forward motion → speeds add on right-front (120) and subtract on left (80) → strongest wind there → wind piles seawater onshore → surge biggest there, worst at high tide on low coasts → most deaths",
    trap: "Saying surge is mainly caused by the low pressure sucking the sea up. That's minor; wind pushing water is the main cause.",
    check: "Did I give the add/subtract numbers and say WIND (not low pressure) mainly causes surge?"
  },

  season: {
    start: "What does a hurricane need, and when does the ocean actually get that warm?",
    steps: [
      { q: "What do hurricanes need?", a: "Ocean water warmer than about 80 °F.", rubric: 1 },
      { q: "Why isn't that at the June solstice?", a: "Water has a huge heat capacity, so the ocean warms slowly all summer and peaks in late summer. So the season peaks Aug–Oct.", rubric: 2 },
      { q: "Will climate change make more hurricanes?", a: "Not much change in how many form or where.", rubric: 3 },
      { q: "So what changes?", a: "Stronger ones: more Cat 4–5s, winds up ~10% (damage ∝ speed³, so ~30% more damage), 10–15% more rain, and worse surge from sea level rise.", rubric: 4 }
    ],
    chain: "need >80 °F water → water heats slowly (big heat capacity) → ocean warmest late summer → peak Aug–Oct; warming → not more storms but stronger (+10% wind → +30% damage), wetter, bigger surge",
    trap: "Saying climate change means MORE hurricanes. The prediction is about the same number, but stronger, wetter, with bigger surge.",
    check: "Did I explain the lag with heat capacity and say 'stronger, not more'?"
  },

  katrina: {
    start: "Besides the wind number, what about the place and the people decided who died?",
    steps: [
      { q: "What was special about New Orleans?", a: "It's a bowl below sea level with levees. Katrina's surge broke the levees and about 80% of the city flooded, up to 25 ft.", rubric: 1 },
      { q: "What happened to the people?", a: "About 1,800 died; many couldn't afford to evacuate, and the response was slow.", rubric: 2 },
      { q: "Why are Bangladesh's cyclones the deadliest?", a: "The Bay of Bengal funnels storms onto a low, flat, crowded coast with weaker infrastructure, so surge runs far inland (~400,000 dead in 1970).", rubric: 3 },
      { q: "So what's the lesson?", a: "Death tolls depend on storm surge, geography, population and infrastructure, not just the wind category.", rubric: 4 }
    ],
    chain: "Katrina: below-sea-level bowl + levees → surge breaks levees → 80% flooded → ~1,800 dead (poor couldn't leave, slow response); Bangladesh: bay funnels surge onto low crowded coast → huge tolls → geography + people > category",
    trap: "Blaming the deaths on Katrina's wind. It was Cat 4 at landfall; the levee breach and who couldn't leave caused the deaths.",
    check: "Did I use BOTH examples and end with 'surge + geography + people, not category'?"
  },

  ensonormal: {
    start: "Which way do the trade winds push the warm water, and what happens when they ease off?",
    steps: [
      { q: "Normally, what do the trade winds do?", a: "Easterly trades blow warm surface water west, piling up a warm pool near Indonesia/Australia with rising moist air, low pressure and rain.", rubric: 1 },
      { q: "What fills in on the east side?", a: "Cold, nutrient-rich deep water upwells off Peru, so fishing is great there.", rubric: 2 },
      { q: "What changes during El Niño?", a: "The rising air shifts to the central Pacific, the trade winds weaken, and the warm water sloshes back east.", rubric: 3 },
      { q: "How is it defined and how often?", a: "At least 0.5 °C warming of the east-central Pacific, every 2–7 years.", rubric: 4 },
      { q: "How does the tub demo show it?", a: "Red oil = warm surface water, blue water = deep cold water, the line between = thermocline, hair dryers = trade winds. Turn the dryers off and the red sloshes back.", rubric: 5 }
    ],
    chain: "normal: trades push warm water west → warm pool + rain near Indonesia, cold upwelling off Peru; El Niño: trades weaken → warm water sloshes east → east-central Pacific ≥0.5 °C warmer (every 2–7 yr)",
    trap: "Thinking El Niño means the winds get stronger. That's La Niña; El Niño is WEAKER trades letting warm water flow back east.",
    check: "Did I describe normal first (both sides), then what weakens and moves during El Niño?"
  },

  ensoeffects: {
    start: "Where did the warm water and the rain move, and who lost them or gained them?",
    steps: [
      { q: "What happens to Peru's fish?", a: "Fisheries collapse because the warm surface layer cuts off the cold, nutrient-rich upwelling.", rubric: 1 },
      { q: "What about rain in Peru, California and the southern US?", a: "More rain and floods: Peru from extra evaporation over warm water, California/southern US because the subtropical jet steers Pacific storms across.", rubric: 2 },
      { q: "What about Australia and Indonesia?", a: "Drought, so flooding is LESS likely there, because the warm pool and its rising moist air moved east.", rubric: 3 },
      { q: "What about hurricanes?", a: "Quiet Atlantic, because more wind shear tears storms apart; active east Pacific because the water there is warm.", rubric: 4 }
    ],
    chain: "warm water moves east → Peru: upwelling cut off → fish collapse, + rain/floods; Australia: warm pool gone → drought; California: jet steers storms → floods; Atlantic: more shear → quiet",
    trap: "Forgetting WHY the fish die. It's not the heat itself; the warm layer blocks the nutrient upwelling.",
    check: "Did I give three places, each with its reason, and answer Australia (less) vs California (more)?"
  },

  floods: {
    start: "Is '100-year' a schedule or a chance?",
    steps: [
      { q: "What does '100-year flood' mean?", a: "A flood big enough that it has a 1% chance of happening in any given year.", rubric: 1 },
      { q: "So after one hits, are we safe for 100 years?", a: "No. It's a probability, not a schedule. Each year is independent, so two can happen back-to-back.", rubric: 2 },
      { q: "Why might floods get worse with warming?", a: "Warmer air holds more water vapor, so storms can dump heavier downpours.", rubric: 3 },
      { q: "Anything people do that makes it worse?", a: "Pavement makes water run off faster, and levees protect one spot but push water higher elsewhere (and can fail).", rubric: 0 }
    ],
    chain: "100-year flood = 1% chance each year → years independent → back-to-back possible; warmer air → more vapor → heavier downpours → worse floods",
    trap: "Thinking it happens once every 100 years like clockwork. It's a 1% yearly chance, every year.",
    check: "Did I say '1% each year' and 'independent, so yes, back-to-back'?"
  }
};
