/* Memorization aids for EPS 1000 Midterm 2.
   MEMORY: one entry per concept id (ten, hook, picture, link).
   MUSTKNOW: quick-recall facts grouped, each with a trick.
   TIPS: research-backed study tips. */

window.MEMORY = {
  energy: {
    ten: "Sun in, infrared out; Earth warms until they match.",
    hook: "IN = OUT, or the thermostat shouts. Sun in (visible), Heat out (infrared), Hotter glows way more (T⁴), so it settles at steady.",
    picture: "Picture Earth as a bathtub: sunlight is the faucet, infrared is the drain. The hotter Earth gets, the wider the drain opens, until the water level stops changing.",
    link: "It's like a pot on a stove: it heats up until it loses heat as fast as the burner adds it, then the temperature just sits there."
  },
  albedo: {
    ten: "Earth reflects 30%; greenhouse gases add the missing 33 degrees.",
    hook: "30-18-15-33: reflect 30%, predict minus 18, actually plus 15, gap of 33. Say it like a phone number: '30, minus 18, 15, 33'.",
    picture: "A giant mirror bounces a third of the sunlight off Earth, and the math thermometer drops to −18 °C; then a fluffy CO₂ blanket gets tossed on and the real thermometer jumps to a comfy 15 °C.",
    link: "Same reason a white T-shirt keeps you cooler than a black one on a sunny day: white has a high albedo and reflects more light."
  },
  greenhouse: {
    ten: "Visible light gets in; infrared gets caught and sent back.",
    hook: "'Light In, Heat Held': gases are a one-way door, see-through to sunlight, sticky for infrared. The three culprits: CO₂, H₂O, CH₄ = 'Car, Water, Cow'.",
    picture: "Sunbeams stroll through a glass door into a room, but when they try to leave as infrared they hit a crowd of CO₂ molecules who catch them and throw half back inside.",
    link: "A parked car on a sunny day: light comes through the windows, the seats heat up, and the heat can't get back out as easily."
  },
  venus: {
    ten: "Same CO₂ start; Earth locked it in rock, Venus didn't.",
    hook: "'Earth has Water and Plates, so CO₂ Goes to Limestone; Venus has neither, so CO₂ Stays and Bakes.'",
    picture: "Two twin sisters both get a giant bag of CO₂. Earth uses rain and moving plates to stuff hers into limestone cupboards; Venus just leaves hers piled in the air and cooks to a crisp.",
    link: "It's the carbon cycle you learned (rain weathers rock, limestone forms) but turned off: Venus shows what happens with no thermostat."
  },
  feedback: {
    ten: "Negative pushes back toward start; positive amplifies. Neither means bad.",
    hook: "'Negative Nudges back, Positive Pumps up.' Positive list = Ice, Steam, Sea (ice–albedo, water vapor, ocean CO₂). Negative list = Plants and Pebbles (photosynthesis, rock weathering).",
    picture: "Negative feedback is a ball in the bottom of a bowl: push it and it rolls back. Positive feedback is a ball on top of a hill: nudge it and it runs away.",
    link: "Your body sweating when hot is negative feedback (cools you back); a microphone squealing next to a speaker is positive feedback (gets louder and louder)."
  },
  carboncycle: {
    ten: "Volcanoes puff CO₂; rain weathers rock; sea makes limestone; subduction recycles.",
    hook: "'Volcano, Vapor-rain, Weathering, River, Reef-rock, Return': V-R-W-R-L-S = 'Very Rainy Weather Ruins Lovely Sundays' (Volcano, Rain, Weathering, Rivers, Limestone, Subduction).",
    picture: "A volcano burps CO₂ into a cloud; the cloud rains fizzy water that eats a mountain; a river carries the crumbs to the sea; a clam builds a shell; the shell rides a conveyor belt back down into the volcano.",
    link: "Plate tectonics does double duty: it builds the mountains that get weathered AND the volcanoes that refill the air."
  },
  thermostat: {
    ten: "More CO₂ means more weathering, which pulls CO₂ back down.",
    hook: "'Hot and wet, rocks eat the debt; cold and dry, volcanoes reply.' Too slow for today: it works in MILLIONS of years.",
    picture: "Rocks are a sponge that soaks up more CO₂ the hotter and rainier it gets, while a volcano sits nearby steadily puffing; if the sponge stops (cold), the volcano wins and CO₂ creeps back up.",
    link: "It works like your home thermostat, only it takes millions of years to react, so it can't save us from warming over decades."
  },
  icealbedo: {
    ten: "Melt ice, darker Earth, more sunlight absorbed, more melting.",
    hook: "'Less white, more bite': less ice means less reflection, more heat, less ice. It AMPLIFIES, so it's POSITIVE. Works backwards too: more ice, more cold.",
    picture: "A white ice rink in the sun slowly melts into a dark puddle; the puddle soaks up sunlight like a black parking lot, and the rest of the rink melts faster and faster.",
    link: "It's why walking on a dark asphalt road in summer feels much hotter than on light concrete, and it drove both Snowball Earth and today's Arctic ice loss."
  },
  otherfb: {
    ten: "Water vapor and ocean CO₂ amplify; plants pull CO₂ back.",
    hook: "'Steam and Sea say MORE (positive); Plants say NO (negative).'",
    picture: "A warming soda can: warm soda loses its fizz (ocean releases CO₂), steam rises off the top (more vapor, a greenhouse gas), while a houseplant on the table slurps up CO₂ to calm things down.",
    link: "Warm soda goes flat faster than cold soda, which is exactly why warm oceans hold less CO₂."
  },
  snowball: {
    ten: "Ice runs to equator; volcanoes build CO₂ until it melts.",
    hook: "'Rain, Freeze, Wait, Bake': equatorial continents weather CO₂ away (Rain), ice–albedo runs away (Freeze), weathering stops but volcanoes keep going (Wait), CO₂ greenhouse melts it (Bake). Evidence = 'Drop and Cap' (tropical dropstones, cap carbonates).",
    picture: "Earth as a giant snowball with a single volcano poking out, puffing CO₂ for millions of years like a stubborn chimney until the ball suddenly melts and limestone 'caps' form on top.",
    link: "It's the ice–albedo positive feedback running away, then the carbon-cycle negative feedback rescuing the planet: two concepts in one story."
  },
  iceages: {
    ten: "Orbit wobbles change summers; ice survives cool summers. Orbit shape, tilt, wobble.",
    hook: "'Every Tilted Planet': Eccentricity (orbit shape), Tilt, Precession (wobble). Periods not required. Glacier evidence = 'Scratches, Sludge, Strangers' (striations, till, erratics).",
    picture: "Earth on a merry-go-round that stretches into an egg shape (eccentricity), tips its head (tilt), and wobbles like a spinning top (precession); a giant boulder from far away (Judges Cave) sits where the ice dropped it.",
    link: "Judges Cave in New Haven is a glacial erratic, so the evidence for ice ages is literally sitting in your neighborhood."
  },
  humans: {
    ten: "Fossil fuel CO₂ rising since 1958; decades, not millennia.",
    hook: "'Keeling keeps climbing: 1958 to 426.' Fossil fuels = ~82% of energy ('8-2, it's on you'). Orbit says slight cooling, so nature can't explain it. PETM = 10,000+ years; now = decades.",
    picture: "A staircase-shaped sawtooth line (the Keeling Curve) climbing a mountain, with a tailpipe and a smokestack pushing it from behind.",
    link: "Unlike Snowball Earth or the PETM, this one has a measured cause in your lifetime: the CO₂ readings from Mauna Loa since 1958."
  },
  poleward: {
    ten: "Equator gets direct sun; poles get spread-out sun; heat flows poleward.",
    hook: "'Flashlight straight = hot spot; flashlight tilted = smear.' Hot equator + cold poles = convection = heat moves poleward.",
    picture: "Shine a flashlight straight down on a table: a small, bright circle. Tilt it: a big, dim oval. The equator gets the bright circle, the poles get the dim oval.",
    link: "Same reason noon sun feels hotter than evening sun: the light hits you head-on instead of at a slant."
  },
  latent: {
    ten: "Evaporating absorbs hidden heat; condensing releases it to fuel storms.",
    hook: "'Evaporate = Eat heat; Condense = Cough it up.' Sensible heat changes temperature; latent heat hides in a phase change.",
    picture: "Water molecules leap off your sweaty arm carrying little backpacks full of heat (you cool down); high in a storm cloud they land as droplets and dump their backpacks, warming the air.",
    link: "Sweating cools you for exactly this reason, and a hurricane is basically that sweat-heat being released all at once over the ocean."
  },
  vapor: {
    ten: "Warmer air holds more water vapor; vapor pressure rises with temperature.",
    hook: "'Warm air is a bigger sponge.' Evaporation stops when vapor hits the vapor pressure (the jar fills up and stops).",
    picture: "A sealed jar with water at the bottom: molecules jump into the air until the air is 'full'; heat the jar and the air suddenly has room for many more jumpers.",
    link: "This is why warming causes heavier downpours (the floods concept) and why summer air feels so sticky."
  },
  adiabatic: {
    ten: "Rising air expands and cools; sinking air compresses and warms.",
    hook: "'Up and out, cool it down; down and squeezed, warm the town.' About 10 °C per km. Adiabatic = 'no heat swap' (too fast).",
    picture: "A balloon floating upward puffs bigger and bigger, sweating with effort as it pushes the air aside, and gets colder from the work; a balloon pushed down gets squished and warm.",
    link: "A spray can gets cold when you spray it (gas expanding), and a bike pump gets warm when you pump (air compressing)."
  },
  boost: {
    ten: "Rising humid air condenses, releases heat, rises faster: storm engine.",
    hook: "'Rise, Cool, Condense, Heat, Rise faster' = R-C-C-H-R, 'Really Cool Clouds Have Rockets'. It's a POSITIVE feedback.",
    picture: "A hot-air balloon that refuels itself: every time it climbs, it makes a cloud that drops warm 'fuel' into its burner, so it climbs even faster.",
    link: "This connects adiabatic cooling + latent heat into one engine that you'll reuse for thunderstorms AND hurricanes."
  },
  coriolis: {
    ten: "Earth turns underneath moving things: right in north, left south.",
    hook: "'North goes Right, South goes Left' (N-R, S-L: 'Northerners are Right, Southerners Left'). Zero at the equator, tiny for small stuff.",
    picture: "You roll a ball straight across a spinning merry-go-round; from outside it goes straight, but to you on the ride it curves away to the side.",
    link: "It's why throwing a football doesn't noticeably curve: Coriolis only matters over huge distances and long times, like hurricanes."
  },
  spin: {
    ten: "Air rushes into the low, bends right, so spins counterclockwise.",
    hook: "'Low pulls in, right turn, counter-spin' (NH). Flip it for highs: 'High pushes out, right turn, clockwise.' Southern Hemisphere: everything reversed.",
    picture: "Lots of race cars all driving toward a central drain from every direction, and each one keeps swerving to its right; together they make a counterclockwise whirlpool.",
    link: "This combines Coriolis (deflect right in the NH) with the simple idea that air flows from high to low pressure."
  },
  hadley: {
    ten: "Three cells per hemisphere: rise at 0 and 60, sink 30, 90.",
    hook: "'Rain at 0 and 60, Sand at 30, Snow at 90.' Cells: Hadley (0–30), Ferrel (30–60), Polar (60–90) = 'Hot Fudge Popsicle'.",
    picture: "Three gears side by side: the Hadley gear and the Polar gear are motors, and the Ferrel gear in the middle just gets spun the other way by its neighbors.",
    link: "A faster-spinning planet would have more cells, which shows the number of cells depends on rotation rate."
  },
  deserts: {
    ten: "Equator air rises and rains; dried-out air sinks at 30°.",
    hook: "'Rise and rain, sink and drain.' Equator = ITCZ, rising, rainforests. 30° = sinking, warming, deserts (Sahara, Arizona).",
    picture: "A sponge of air gets squeezed out over the rainforest at the equator, then the dry, wrung-out sponge drifts to 30° and drops onto the Sahara.",
    link: "This uses adiabatic cooling (rising) and warming (sinking) to explain why the world's big deserts sit near 30° latitude."
  },
  winds: {
    ten: "Trades blow west near the tropics; westerlies blow east here.",
    hook: "'Trades go West, Westerlies go East' (winds are named for where they COME FROM). New Haven at 41° = Ferrel cell = westerlies.",
    picture: "Old sailing ships riding the trades westward to the Americas, then catching the westerlies back home east across the Atlantic.",
    link: "This is why New Haven's weather arrives from the west: watch tomorrow's forecast map move from Ohio toward Connecticut."
  },
  jets: {
    ten: "Fast high winds at cell boundaries; all jets blow eastward.",
    hook: "'Jets are Westerlies, always.' Two jets at the cell edges: subtropical (~30°) and polar (~60°). Warm side high pressure, push poleward, turn right, go east.",
    picture: "A high-altitude river of wind snaking like a garden hose west to east across the map, with low-pressure dips (troughs) and high-pressure bumps (ridges).",
    link: "Flights from the US to Europe are often faster than the trip back because planes ride the eastward jet stream."
  },
  fronts: {
    ten: "Cold fronts steep, violent storms; warm fronts gentle, long rain.",
    hook: "'Cold is a Bulldozer, Warm is a Blanket.' Cold front = steep shove = thunderstorms. Warm front = gentle slide = drizzly gray rain.",
    picture: "A cold front is a bulldozer shoving warm air straight up into a towering thunderhead; a warm front is a blanket sliding slowly up over a cold bed.",
    link: "The steep shove is just a strong trigger for the boosted upwelling engine, which is why cold fronts bring the summer thunderstorms."
  },
  thunder: {
    ten: "Warm humid air plus trigger; latent heat boosts; downdraft kills it.",
    hook: "Needs 'Warm, Wet, Wobbly + Trigger'. Stages: 'Up, Both, Down' (updraft only, mature with up and down drafts, dissipating with downdraft only).",
    picture: "A cloud elevator only going up (growing), then elevators going up and down with hail and lightning (mature), then only the down elevator, raining itself to death (dissipating).",
    link: "It's the boosted upwelling engine in a single storm, and it eventually chokes itself with its own falling rain."
  },
  flash: {
    ten: "Lots of rain fast, funneled by canyons, little warning.",
    hook: "'Turn Around, Don't Drown.' About half of deaths happen in cars; moving water floats or sweeps cars away.",
    picture: "A dry canyon on a sunny afternoon, a storm far upstream you can't even see, then a brown wall of water roaring around the bend and lifting a car like a toy boat.",
    link: "Thunderstorms + topography: the same storm on flat ground is a soaking, but in a canyon it's a killer surge."
  },
  tornado: {
    ten: "Not Coriolis: shear rolls air, updraft tilts it, narrowing spins faster.",
    hook: "'Shear, Roll, Tilt, Tighten' (Sheep Roll Their Tails): wind shear, horizontal rolling tube, updraft tilts it vertical, column narrows and spins faster like a figure skater.",
    picture: "A rolling pin of air spinning on its side across the field; a thunderstorm grabs one end and yanks it upright, and as it squeezes thinner it spins faster like a skater pulling in her arms.",
    link: "Coriolis only matters for big, long-lived systems, so tornadoes are the exception that tests if you really get it."
  },
  power: {
    ten: "Thunderstorm has ~1000× more power; tornado concentrates it.",
    hook: "'Storm 13, Tornado 9': thunderstorm ~9 × 10¹² W (latent heat), tornado ~3 × 10⁹ W (kinetic energy). Tornado wins on power PER AREA.",
    picture: "A thunderstorm is a whole lake of water, a tornado is a pressure washer: the lake has far more water, but the pressure washer cuts through anything in its narrow beam.",
    link: "Same as sunlight vs a magnifying glass: the total sunlight is bigger, but focusing it on a dot is what burns."
  },
  hurricane: {
    ten: "Warm ocean water evaporates, condenses, releases heat: giant self-feeding engine.",
    hook: "'80 °F to start, 39 for a name, 74 for an eye.' Stages: 'Don't Dare Tease Hurricanes' (disturbance, depression, tropical storm, hurricane). Not at the equator (no Coriolis).",
    picture: "A huge spinning vacuum cleaner sucking warm steam off a hot-tub ocean; drag it onto land or cold water and its power cord gets yanked out.",
    link: "It's the boosted upwelling engine fed nonstop by latent heat from warm ocean water."
  },
  saffir: {
    ten: "Categories 1–5 use wind only; ignores size, surge, rain.",
    hook: "'Saffir-Simpson Sees Speed Only': it misses Size, Surge and Soaking rain.",
    picture: "A judge with a wind-speed gun scoring hurricanes, wearing blinders so he can't see the giant wall of seawater and the flooding rain behind the storm.",
    link: "Like rating a flood danger only by how fast the wind blows: a slow, huge, rainy Cat 1 can still drown a city."
  },
  eye: {
    ten: "Air sinks in the eye, warms, clears clouds; eyewall strongest.",
    hook: "'Calm eye, cruel wall.' Low pressure center, air sinks, compresses, warms, droplets evaporate, clear sky.",
    picture: "A spinning donut of black clouds with a hole in the middle where you can see blue sky, and the donut itself is the most violent ring of wind.",
    link: "It's adiabatic warming in action: sinking air warms up, just like at the 30° deserts."
  },
  paths: {
    ten: "Trades push west, Coriolis bends poleward, westerlies curve east.",
    hook: "'West, then North, then East': like a backwards C up the US coast (NH). No storms in SE Pacific (too cold) or South Atlantic (too much shear).",
    picture: "A bowling ball rolling west from Africa, curving north near the Caribbean, then getting shoved east by the westerlies up the US East Coast.",
    link: "It's just the prevailing winds you learned (trades and westerlies) plus Coriolis, steering a storm like a leaf on a river."
  },
  surge: {
    ten: "Right-front quadrant worst; surge is wind-pushed water, deadliest part.",
    hook: "'Right-front = worst front' (NE quadrant in NH). Spin speed + forward speed add there. Surge = mostly WIND, not low pressure. Worst at high tide.",
    picture: "A spinning top rolling forward: on its right side the spin and the forward roll add up, slamming into you twice as hard and piling a heap of seawater onto the beach.",
    link: "Like walking on a moving walkway: your speed plus the walkway's speed add up, and on the other side they subtract."
  },
  season: {
    ten: "Peak late summer; warming means stronger, rainier storms, not more.",
    hook: "'Late to heat, late to peak': ocean warms slowly so the season peaks late summer. Climate change = 'Same Count, More Punch' (more Cat 4–5, more rain, higher surge; damage ~ v³).",
    picture: "A huge swimming pool that's still cold in June but finally bathwater-warm in late August, when the storms start lining up to drink from it.",
    link: "Water's high heat capacity is why the ocean is warmest in late summer, not on the longest day in June."
  },
  katrina: {
    ten: "Surge, not category, kills: low land, levees, poverty, population.",
    hook: "'Katrina: Below, Breach, 80, 1800': city below sea level, levees breached, ~80% flooded, ~1,800 deaths. Bangladesh = funnel + flat + crowded.",
    picture: "New Orleans as a bowl sitting below the water line, the levee walls cracking, and the bowl filling up; then the Bay of Bengal as a funnel pouring storms onto a crowded, flat coast.",
    link: "This proves the Saffir-Simpson point: geography, surge and who can evacuate matter more than the category number."
  },
  ensonormal: {
    ten: "Trades weaken, warm water sloshes east; ≥0.5 °C, every 2–7 years.",
    hook: "'Normal: wind blows warm West. El Niño: wind weakens, warm goes East.' Definition: 'Half a degree, two-to-seven' (≥0.5 °C, every 2–7 years).",
    picture: "The tub demo: hair dryers (trade winds) blow red oil (warm water) to one side; switch the dryers off and the oil sloshes back across the tub.",
    link: "This uses the trade winds you learned in the Hadley unit: weaken them and the whole Pacific rearranges."
  },
  ensoeffects: {
    ten: "Peru loses fish and floods; Australia dries; Atlantic quiets.",
    hook: "'Fish Flee, Floods Fall, Aussie Arid, Atlantic Asleep': Peru fisheries collapse, Peru/California/southern US floods, Australia/Indonesia drought, quiet Atlantic hurricanes (shear) but active East Pacific.",
    picture: "A Peruvian fisherman with an empty net standing in the rain, while a kangaroo in Australia fans itself in the dust, and an Atlantic hurricane takes a nap.",
    link: "Warm water brings rising air and rain wherever it goes, so moving the warm pool east moves the rain east too."
  },
  floods: {
    ten: "100-year flood = 1% chance every year, not once a century.",
    hook: "'100-year = 1 in 100 each year, not a calendar.' It's dice, not a schedule: you can roll it two years in a row.",
    picture: "A 100-sided die: every year you roll it, and a 1 means a flood. Rolling a 1 this year doesn't stop you from rolling a 1 again next year.",
    link: "Warm air holds more water (vapor pressure), so with warming the 'die' is being loaded toward bigger downpours."
  }
};

window.MUSTKNOW = [
  {
    group: "Numbers",
    items: [
      { k: "Earth's albedo", v: "~30% of sunlight reflected", trick: "Thirty percent bounces off, like a 'B-minus' mirror." },
      { k: "Temperature without greenhouse vs actual", v: "~−18 °C predicted vs ~15 °C actual (~33 °C warmer)", trick: "'Minus 18, plus 15, gap 33' = the missing 33." },
      { k: "Hadley cell boundaries", v: "Rise at 0° & 60°; sink at 30° & 90°", trick: "Rain at 0 and 60, Sand at 30, Snow at 90." },
      { k: "New Haven latitude", v: "~41°N, in the Ferrel cell (30–60°) → westerlies", trick: "'41 is in the fun middle Ferrel cell.'" },
      { k: "Jet stream latitudes", v: "Subtropical ~30°, polar ~60° (cell boundaries)", trick: "Jets sit on the fences between cells: 30 and 60." },
      { k: "Adiabatic cooling rate (dry)", v: "~10 °C per km of rising", trick: "'Ten per K': ten degrees per kilometer." },
      { k: "Milankovitch cycles (idea only)", v: "Periodic orbit changes (shape, tilt, wobble) shift summer sunlight and pace ice ages. Periods NOT required.", trick: "'Every Tilted Planet': orbit wobbles → cool summers → ice survives." },
      { k: "Keeling Curve", v: "Measured since 1958; ~426 ppm CO₂ and rising", trick: "'Keeling since '58, now 426 and climbing.'" },
      { k: "Fossil fuel share of energy", v: "~82%", trick: "'8-2, it's on you': about four-fifths of our energy." },
      { k: "PETM vs today rate", v: "PETM warming took ~10,000+ years; today's takes decades", trick: "'PETM walked, we sprint.'" },
      { k: "Hurricane ocean temperature", v: "Warmer than ~80 °F", trick: "'80 to party': the ocean must be bathwater warm." },
      { k: "Tropical storm vs hurricane speeds", v: "Tropical storm 39–73 mph (gets a name); hurricane ≥74 mph (eye)", trick: "'39 gets a name, 74 gets an eye.'" },
      { k: "Thunderstorm vs tornado power", v: "Thunderstorm is thousands of times more powerful in total (latent heat); tornado wins per square meter (kinetic energy). No numbers needed.", trick: "Big and wet wins in total; small and fast wins per area." },
      { k: "El Niño threshold & frequency", v: "≥0.5 °C east-central Pacific warming, every 2–7 years", trick: "'Half a degree, two to seven.'" },
      { k: "100-year flood", v: "1% chance in any given year", trick: "Flip the 100 into 1/100: one percent, every year." },
    ]
  },
  {
    group: "Lists to know cold",
    items: [
      { k: "Positive feedbacks", v: "Ice–albedo, water vapor, ocean CO₂ release", trick: "'Ice, Steam, Sea say MORE.'" },
      { k: "Negative feedbacks", v: "Carbon cycle (rock weathering) and photosynthesis", trick: "'Plants and Pebbles push back.'" },
      { k: "Three cells per hemisphere", v: "Hadley (0–30°), Ferrel (30–60°), Polar (60–90°)", trick: "'Hot Fudge Popsicle' from equator to pole." },
      { k: "Milankovitch three", v: "Eccentricity (orbit shape), tilt (obliquity), precession (wobble)", trick: "'Egg, Tip, Wobble' = ETP." },
      { k: "Main greenhouse gases", v: "CO₂, H₂O, CH₄", trick: "'Car, Water, Cow' (exhaust, steam, cow burps)." },
      { k: "Carbon cycle steps", v: "Volcanoes → rain weathers silicate rock → rivers → CaCO₃ limestone → subduction → volcanoes", trick: "'Very Rainy Weather Ruins Lovely Sundays' (Volcano, Rain, Weathering, Rivers, Limestone, Subduction)." },
      { k: "Thunderstorm stages", v: "Updraft only (cumulus) → mature (up + down drafts, hail, lightning) → dissipating (downdraft only)", trick: "'Up, Both, Down.'" },
      { k: "Hurricane stages", v: "Disturbance → depression → tropical storm (named) → hurricane (eye)", trick: "'Don't Dare Tease Hurricanes.'" },
      { k: "Tornado 4 steps", v: "Wind shear → horizontal rolling tube → updraft tilts it vertical → narrows and spins faster", trick: "'Shear, Roll, Tilt, Tighten' (Sheep Roll Their Tails)." },
      { k: "El Niño consequences", v: "Peru fisheries collapse; floods in Peru/California/southern US; drought in Australia/Indonesia; quiet Atlantic, active East Pacific hurricanes", trick: "'Fish Flee, Floods Fall, Aussie Arid, Atlantic Asleep.'" },
      { k: "Snowball Earth sequence", v: "Equatorial continents weather CO₂ away → ice–albedo runaway → weathering stops, volcanoes keep going → CO₂ melts ice", trick: "'Rain, Freeze, Wait, Bake.'" },
      { k: "Ice age evidence", v: "Striations, till, erratics (Judges Cave)", trick: "'Scratches, Sludge, Strangers.'" },
      { k: "What Saffir-Simpson misses", v: "Storm size, storm surge, rainfall flooding", trick: "'Sees Speed only; misses Size, Surge, Soaking.'" }
    ]
  },
  {
    group: "Directions & spins",
    items: [
      { k: "Coriolis deflection", v: "Right in the Northern Hemisphere, left in the Southern; zero at the equator", trick: "'North goes Right, South goes Left.'" },
      { k: "Low pressure spin (NH)", v: "Counterclockwise (cyclonic): air flows in and deflects right", trick: "'Low pulls in, right turn, counter-spin.'" },
      { k: "High pressure spin (NH)", v: "Clockwise: air flows out and deflects right", trick: "'High pushes out, clock goes round.'" },
      { k: "Southern Hemisphere hurricanes", v: "Spin clockwise (deflect left)", trick: "'Down under, turn it over.'" },
      { k: "Trade winds", v: "Blow toward the equator and westward (easterlies), 0–30°", trick: "'Trades go West' (old ships to the Americas)." },
      { k: "Westerlies", v: "Blow toward the east, 30–60°; carry weather west to east", trick: "'Westerlies come FROM the west, go East.'" },
      { k: "Jet streams", v: "All blow west → east (westerlies)", trick: "'Jets are always Westerlies.'" },
      { k: "Hurricane path (NH)", v: "West with trades, curve poleward, recurve east with westerlies", trick: "'West, then North, then East': a backwards C." },
      { k: "Worst hurricane quadrant (NH)", v: "Right-front / northeast quadrant: rotation adds to forward motion; biggest surge", trick: "'Right-front = worst front.'" },
    ]
  },
  {
    group: "Definitions that earn points",
    items: [
      { k: "Negative feedback", v: "A response that damps a change and returns the system toward its starting state", trick: "'Negative Nudges back' (ball in a bowl)." },
      { k: "Positive feedback", v: "A response that amplifies a change", trick: "'Positive Pumps up' (ball on a hill)." },
      { k: "Adiabatic", v: "Temperature change with no heat exchanged with surroundings: rising air expands and cools, sinking air compresses and warms", trick: "'A-dia-batic = no heat passes': too fast to swap heat." },
      { k: "Latent heat", v: "Heat absorbed or released in a phase change without a temperature change; condensation releases it", trick: "'Evaporate = Eat heat; Condense = Cough it up.'" },
      { k: "Albedo", v: "Fraction of sunlight reflected (Earth ~30%; ice high)", trick: "'Albedo = Albino = white = reflective.'" },
      { k: "Vapor pressure", v: "Partial pressure of water vapor at which evaporation balances condensation; rises with temperature", trick: "'Warm air is a bigger sponge.'" },
      { k: "El Niño", v: "Weakened trade winds let warm water spread east; ≥0.5 °C warming of the east-central Pacific", trick: "'The Boy brings warm water home to Peru.'" },
      { k: "100-year flood", v: "A flood with a 1% chance of happening in any given year (a probability, not a schedule)", trick: "'Dice, not a calendar.'" },
      { k: "Storm surge", v: "Seawater pushed onshore, mainly by wind (low pressure is minor)", trick: "'Surge = wind's bulldozer of seawater.'" },
    ]
  },
  {
    group: "Classic traps",
    items: [
      { k: "Do tornadoes spin from Coriolis?", v: "No: too small and short-lived; spin comes from wind shear tilted by the updraft", trick: "'Tornadoes Twist from Tilt, not Turning Earth.'" },
      { k: "What mostly drives storm surge?", v: "Wind pushing water onshore; the low pressure is minor", trick: "'Surge is Shoved, not Sucked.'" },
      { k: "Does melting sea ice raise sea level?", v: "Barely: floating ice already displaces its own weight; only land ice raises sea level (but dark ocean still adds warming)", trick: "'Ice in a glass doesn't overflow.'" },
      { k: "Does 'negative feedback' mean bad?", v: "No: it's about direction (damping vs amplifying), not a value judgment", trick: "'Negative = brakes, Positive = gas pedal.'" },
      { k: "Do toilets drain by hemisphere?", v: "No: Coriolis is negligible over meters and seconds; the bowl's shape decides", trick: "'Toilets ignore the planet.'" },
      { k: "Does Saffir-Simpson measure danger?", v: "Only sustained wind speed; ignores size, surge and rain, so low categories can be deadly", trick: "'Category ≠ casualties.'" },
      { k: "Do hurricanes form at the equator?", v: "No: Coriolis is zero there, so they form over warm water away from the equator", trick: "'No spin at zero.'" },
      { k: "Is the carbon cycle saving us now?", v: "No: the weathering thermostat works over millions of years, far too slow for decades", trick: "'Right thermostat, wrong timescale.'" },
      { k: "Will climate change bring more hurricanes?", v: "Not much change in number or location; storms get more intense, rainier, with worse surge", trick: "'Same Count, More Punch.'" },
      { k: "Can two 100-year floods hit back-to-back?", v: "Yes: 1% each year, independent of last year", trick: "'Dice have no memory.'" },
      { k: "Which is more powerful, thunderstorm or tornado?", v: "Thunderstorm (~1000× more total power); tornado has higher power per area", trick: "'Lake beats pressure washer in total; washer wins per inch.'" }
    ]
  }
];

window.TIPS = [
  { t: "Quiz yourself, don't reread", tip: "Close the notes and try to write the answer from memory first, then check. It feels harder, and that's exactly why it works.", why: "Students who practiced recalling a text remembered far more a week later than students who reread it, even though rereaders felt more confident.", src: "Roediger & Karpicke 2006, Psychological Science" },
  { t: "Space it out", tip: "Do three short sessions on different days instead of one marathon. Come back to each concept after a gap, even a single night.", why: "A large meta-analysis of hundreds of studies found that spreading practice over time beats massing it together for long-term retention.", src: "Cepeda et al. 2006, Psychological Bulletin" },
  { t: "Mix the topics", tip: "Shuffle questions from feedbacks, winds, hurricanes and El Niño instead of doing one unit at a time. You have to figure out which idea applies, just like on the exam.", why: "Interleaving different problem types felt harder during practice but produced much better test performance than blocked practice.", src: "Rohrer & Taylor 2007, Instructional Science" },
  { t: "Sleep after you study", tip: "Study in the evening, then actually sleep. An all-nighter throws away the memories you just made.", why: "Sleep actively consolidates newly learned memories, strengthening and stabilizing them.", src: "Diekelmann & Born 2010, Nature Reviews Neuroscience" },
  { t: "Explain the why out loud", tip: "For each concept, say 'this happens because...' and chain the steps (e.g., rising air, cools, condenses, releases heat). Gaps in the chain are what to restudy.", why: "Students prompted to explain material to themselves while reading understood it more deeply than those who just read it twice.", src: "Chi et al. 1994, Cognitive Science" },
  { t: "Study like you'll teach it", tip: "Pretend you have to teach a friend why hurricanes spin counterclockwise, then actually explain it to someone or a wall.", why: "People who studied expecting to teach the material organized it better and recalled more than those expecting a test.", src: "Nestojko et al. 2014, Memory & Cognition" },
  { t: "Sketch it", tip: "Draw the three cells, the tornado tilt, or the El Niño tub in 30 seconds. Rough is fine; the drawing is the memory.", why: "Drawing a concept produced better recall than writing it out, because it combines visual, motor and meaning-based memory.", src: "Wammes, Meade & Fernandes 2016, Quarterly Journal of Experimental Psychology" },
  { t: "Use keyword mnemonics", tip: "Turn lists into silly phrases (Hot Fudge Popsicle, Sheep Roll Their Tails). The sillier and more visual, the better it sticks.", why: "The keyword method, linking a new term to a familiar word and a vivid image, greatly improved learning of new vocabulary.", src: "Atkinson & Raugh 1975, Journal of Experimental Psychology: Human Learning and Memory" },
  { t: "Chunk it into small groups", tip: "Learn lists in groups of 3–4 (three cells, three Milankovitch cycles, four tornado steps) instead of one long string.", why: "Working memory holds only a few chunks at once, so grouping items into meaningful chunks lets you hold and recall more.", src: "Cowan 2001, Behavioral and Brain Sciences" },
  { t: "Pin every idea to a concrete example", tip: "For each abstract idea, attach one real case: ice–albedo means Arctic ice loss, storm surge means Katrina, erratics means Judges Cave.", why: "Concrete examples help learners understand and transfer abstract concepts, especially when several examples are used.", src: "Rawson, Thomas & Jacoby 2015, Educational Psychology Review" },
  { t: "Pretest yourself first", tip: "Before reviewing a unit, take the quiz cold. Getting it wrong first makes the right answer stick harder when you see it.", why: "Unsuccessful attempts to answer questions before studying improved later learning compared with just studying.", src: "Richland, Kornell & Kao 2009, Journal of Experimental Psychology: Applied" },
  { t: "Love your confident mistakes", tip: "When you were SURE and wrong (e.g., 'tornadoes spin from Coriolis'), stop and read the correction carefully. Those fix best.", why: "Errors made with high confidence were more likely to be corrected after feedback than low-confidence errors (the hypercorrection effect).", src: "Butterfield & Metcalfe 2001, Journal of Experimental Psychology: Learning, Memory, and Cognition" },
  { t: "Practice like it's the real exam", tip: "Do at least one timed run of short answers with no notes, handwritten, in a quiet room. Match the conditions you'll face.", why: "Memory works best when the way you practice matches the way you'll be tested (transfer-appropriate processing).", src: "Morris, Bransford & Franks 1977, Journal of Verbal Learning and Verbal Behavior" },
  { t: "Write answers by hand", tip: "Since the exam is handwritten, practice writing full answers on paper, not typing. Writing forces you to summarize in your own words.", why: "Students taking notes by hand processed and reworded the material more, and did better on conceptual questions than laptop note-takers.", src: "Mueller & Oppenheimer 2014, Psychological Science" },
  { t: "Take tiny breaks", tip: "Every 25–40 minutes, take a short real break (stand, stretch, water). Then come back to a different topic.", why: "Brief diversions from a long task prevented the decline in focus that happened with continuous work.", src: "Ariga & Lleras 2011, Cognition" },
  { t: "Move before you study", tip: "A short brisk walk or jog before a session can give your memory a small boost.", why: "A meta-analysis found that acute exercise has a small-to-moderate positive effect on memory, especially when done before learning.", src: "Roig et al. 2013, Neuroscience & Biobehavioral Reviews" },
  { t: "Beware the fluency illusion", tip: "Highlighting and rereading feel productive because the page looks familiar. Familiar is not the same as able to recall: test yourself instead.", why: "A major review rated highlighting and rereading as low-utility techniques, and practice testing and spaced practice as high-utility.", src: "Dunlosky et al. 2013, Psychological Science in the Public Interest" },
  { t: "Morning of: light review, no cramming", tip: "On exam morning, flip through the Must-Know list once and do a few quick recalls. Don't try to learn anything new.", why: "In flashcard studies, spaced practice beat cramming for most learners even though cramming felt more effective.", src: "Kornell 2009, Applied Cognitive Psychology" }
];
