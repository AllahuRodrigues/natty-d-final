/* EPS 1000 Midterm 2 practice exams 1-5. Plain data, no imports. */
window.EXAMS = window.EXAMS || [];

window.EXAMS.push({
  id: "e1", title: "Practice Exam 1",
  focus: "Steady states and spin: Earth's energy balance and slow thermostat, adiabatic air and Hadley cells, how storms and tornadoes start, and why hurricanes turn counterclockwise.",
  questions: [
    { title: "1. Earth's climate and feedbacks", area: "climate", parts: [
      { label: "a", pts: 10,
        prompt: "A classmate balances the sunlight Earth absorbs against the energy Earth radiates and gets a surface temperature of about −18 °C (255 K). (i) Explain what 'steady state' means here and why Earth's temperature settles at one value instead of climbing forever. (ii) Earth's real average is about 15 °C. What did the calculation leave out, and how does that missing piece warm the surface? (~2-3 sentences or bullet points each; a sketch of energy in and energy out is likely to be helpful) [10 points]",
        rubric: [
          {pts: 2, text: "Energy in = sunlight absorbed: solar constant × Earth's disk (πR²) × (1 − albedo)", kw: ["sunlight","disk","absorb","albedo"]},
          {pts: 2, text: "Energy out = blackbody (infrared) radiation from the whole sphere (4πR²), which rises steeply with temperature (T⁴)", kw: ["blackbody","infrared","radiat","sphere"]},
          {pts: 2, text: "Steady state: Earth warms until energy out equals energy in; if it got hotter it would radiate more and cool back, so T stays constant", kw: ["steady","equal","balanc","constant"]},
          {pts: 2, text: "The calculation left out the greenhouse effect, which makes up the ~33 °C gap", kw: ["greenhouse","33","gap"]},
          {pts: 2, text: "Mechanism: greenhouse gases (CO₂, H₂O) let incoming visible light through but absorb outgoing infrared and re-radiate part of it back down", kw: ["absorb","back down","re-radiat","transparent"]}
        ],
        model: "Earth's temperature is a steady state between energy in and energy out. (1) Energy in is the sunlight Earth absorbs: solar constant × its disk area πR² × (1 − albedo). (2) Energy out is blackbody infrared radiation from the whole sphere, 4πR² × σT⁴, which climbs steeply as T rises. (3) If Earth is too cold it radiates less than it absorbs and warms; too hot and it radiates more and cools, so it settles where out = in. With albedo 0.3 that gives about −18 °C. The calculation ignored the greenhouse effect: (4) CO₂ and water vapor are transparent to incoming visible sunlight but absorb the outgoing infrared and re-radiate part of it back down, warming the surface by about 33 °C to ~15 °C. [Sketch: Sun's arrows hitting a disk, IR arrows leaving the whole globe, some bounced back by a gas layer.]",
        simple: "Earth is like a bathtub with the tap on and the drain open: it warms up until heat leaving equals heat arriving. Greenhouse gases are a blanket that catches some of the leaving heat, so the water level sits higher." },
      { label: "b", pts: 8,
        prompt: "In a class poll, many students called the plate tectonic carbon cycle a 'positive' feedback because it keeps Earth habitable. (i) Explain why it is actually a negative feedback, tracing what happens after a burst of volcanic CO₂. (ii) Why can't we count on this thermostat to undo the warming humans are causing today? (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Negative = the response damps or pushes back against a change; it has nothing to do with good or bad", kw: ["damp","counter","oppos","stabil"]},
          {pts: 2, text: "More CO₂ → greenhouse warming → more evaporation and rain and faster reactions → more silicate weathering", kw: ["rain","weather","evapor","faster"]},
          {pts: 2, text: "Weathering products wash to the ocean and become limestone, removing CO₂ back toward its start; if CO₂ falls, weathering slows but volcanoes keep outgassing", kw: ["limestone","carbonate","ocean","volcan"]},
          {pts: 2, text: "Timescale: tens to hundreds of millions of years (10-100 Myr), far too slow for decades of human emissions", kw: ["million","slow","timescale","myr"]}
        ],
        model: "It is a negative feedback because it counteracts any change in CO₂; 'negative' means damping, not bad. (1) Extra volcanic CO₂ strengthens the greenhouse effect and warms the climate. (2) A warmer climate evaporates more water, so there is more rain, and chemical reactions run faster. (3) Rain carrying dissolved CO₂ (carbonic acid) weathers more silicate rock; rivers carry the products to the sea, where organisms build shells that become limestone, locking the CO₂ away. (4) CO₂ falls back toward where it started. If CO₂ drops instead, weathering slows while volcanoes keep outgassing, so CO₂ climbs back. But this thermostat works over tens of millions of years (10-100 Myr), so it cannot keep up with the decades-scale CO₂ rise from burning fossil fuels.",
        simple: "Earth has a rock thermostat: when it gets too warm, more rain eats rocks and pulls carbon out of the air. It works, but it takes millions of years, way too slow for us." },
      { label: "c", pts: 7,
        prompt: "A geologist finds glacial deposits with dropstones in rock about 650 million years old that paleomagnetism places at the equator. (i) What does this tell us, and how did Earth get into that state? (ii) How did Earth get out of it, and what rock records the recovery? (bullet points) [7 points]",
        rubric: [
          {pts: 2, text: "Glaciers reached the tropics: evidence for Snowball Earth (tropical glacial deposits, dropstones)", kw: ["tropic","dropstone","snowball","equator"]},
          {pts: 2, text: "In: supercontinent Rodinia near the equator → heavy rain → fast weathering → CO₂ drawdown → cooling; no high-latitude land for ice to shut weathering off", kw: ["rodinia","equator","weather","rain"]},
          {pts: 1, text: "The ice–albedo positive feedback ran away as bright ice spread toward the equator", kw: ["albedo","positive","runaway","reflect"]},
          {pts: 2, text: "Out: ice covered the land so weathering stopped, but volcanoes kept adding CO₂ until the greenhouse melted the ice; cap carbonates record the recovery", kw: ["volcan","cap carbonate","stop","co2"]}
        ],
        model: "Glacial deposits and dropstones in rock that formed at the equator mean glaciers reached the tropics: Snowball Earth (~700-600 Ma). Getting in: (1) the supercontinent Rodinia sat near the equator, where heavy tropical rain weathered rock fast and pulled CO₂ out of the air, cooling the planet; (2) with no continents at high latitude, growing polar ice did not cover land and shut weathering off, so the cooling continued; (3) spreading ice raised the albedo, the ice–albedo positive feedback, until ice reached the equator. Getting out: (4) once ice covered the land, weathering stopped, but plates kept moving and volcanoes kept outgassing CO₂; (5) CO₂ built up for millions of years until greenhouse warming melted the ice. Thick cap carbonates on top of the glacial deposits record that CO₂ being weathered back into limestone.",
        simple: "Long ago Earth froze into a snowball because rain sucked the carbon out of the air and ice reflected the sunlight. Volcanoes kept puffing carbon dioxide until the blanket got thick enough to melt it all." }
    ]},
    { title: "2. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "A hiker notices it is much colder at the top of a mountain, and later feels warm, dry wind blowing down the other side. Explain, without equations, why air cools when it rises and warms when it sinks. Why is this process called 'adiabatic'? (~2-4 sentences) [8 points]",
        rubric: [
          {pts: 2, text: "Air pressure drops with height because there is less air above (less weight)", kw: ["pressure","height","less air","weight"]},
          {pts: 2, text: "A rising parcel expands, doing work by pushing the surrounding air aside", kw: ["expand","work","push"]},
          {pts: 2, text: "It pays for that work with its own heat, so it cools (~10 °C per km for dry air)", kw: ["own heat","cool","10","lapse"]},
          {pts: 1, text: "Adiabatic: it moves too fast to exchange heat with its surroundings", kw: ["adiabatic","exchange","too fast","surround"]},
          {pts: 1, text: "Sinking air is compressed and warms by the same rule", kw: ["compress","sink","warm"]}
        ],
        model: "Rising air cools because it expands adiabatically. (1) Pressure decreases with height, because there is less air above pushing down. (2) A rising parcel moves into lower pressure, so it expands, and expanding means pushing the surrounding air aside, which is work. (3) The only energy it has to pay for that work is its own heat, so its temperature drops, about 10 °C per km for dry air. 'Adiabatic' means the parcel moves too fast to trade heat with the air around it. (4) The reverse happens on the way down: sinking air is compressed by the higher pressure, work is done on it, and it warms at the same rate, which is why air descending the far side of the mountain arrives warm and dry. [Sketch: parcel growing as it rises, shrinking as it sinks.]",
        simple: "Air going up gets more room, puffs out, and uses up its own warmth doing it, so it gets cold. Air coming down gets squished, and squishing warms it up." },
      { label: "b", pts: 10,
        prompt: "(i) Sketch the Northern Hemisphere atmospheric circulation from the equator to the pole. Label the three cells, where air rises and sinks, and the surface winds, and explain why air rising at the equator sinks at about 30°. (ii) Early in Earth's history the Moon was closer and Earth spun much faster (Homework 6). How would the circulation have been different, and why? (sketch required) [10 points]",
        rubric: [
          {pts: 2, text: "Sketch: Hadley 0-30°, Ferrel 30-60°, Polar 60-90°; air rises at 0° and 60°, sinks at 30° and 90°, with arrows", kw: ["hadley","ferrel","polar","30","60"]},
          {pts: 2, text: "Hadley: warm air rises at the equator, flows poleward aloft, is deflected right (east) by Coriolis, cools and sinks near 30°", kw: ["rise","coriolis","right","sink"]},
          {pts: 1, text: "Polar cell is thermally direct: cold dense air sinks at the pole, flows equatorward, rises near 60°", kw: ["pole","dense","60","direct"]},
          {pts: 1, text: "Ferrel cell is indirect, turned like a gear between the other two", kw: ["gear","indirect","driven"]},
          {pts: 2, text: "Faster spin → stronger Coriolis → poleward flow deflected sooner → Hadley cells narrower than 30°", kw: ["faster","stronger","narrow","sooner"]},
          {pts: 2, text: "So more, narrower cells per hemisphere (like Jupiter's many bands)", kw: ["more cells","jupiter","band","narrow"]}
        ],
        model: "Earth has three cells per hemisphere. (1) Hadley cell (0-30°): the equator is hottest, so warm buoyant air rises there and flows poleward aloft. Coriolis deflects that flow to the right (east), so it curves so far that it cools and loses buoyancy before reaching the pole, and sinks near 30°. It returns toward the equator at the surface as the trade winds. (2) Polar cell (60-90°): cold dense air sinks at the pole, flows equatorward, warms and rises near 60°. (3) Ferrel cell (30-60°): not driven by its own buoyancy; it turns like a gear between the other two, with surface westerlies. On a faster-spinning early Earth, Coriolis would be stronger, so poleward air would be turned aside sooner: Hadley cells narrower than 30°, and more, narrower cells per hemisphere, like Jupiter's many bands. [Sketch: three loops, arrows up at 0° and 60°, down at 30° and 90°.]",
        simple: "Hot air goes up at the equator and heads for the pole, but Earth's spin bends it so much that it comes down at 30°, making three loops like gears. Spin Earth faster and the air bends sooner, so you get more, skinnier loops." },
      { label: "c", pts: 7,
        prompt: "A travel guide notes that the Congo rainforest gets rain almost every afternoon, while the Sahara, not far to the north, almost never does. Use the Hadley circulation to explain both. (~2-3 sentences each) [7 points]",
        rubric: [
          {pts: 2, text: "At the equator (ITCZ) the trade winds converge and warm, humid air rises", kw: ["itcz","converge","rise","humid"]},
          {pts: 2, text: "Rising air cools adiabatically, water condenses and rains out, so the air leaving aloft is dry", kw: ["cool","condens","rain","dry"]},
          {pts: 2, text: "That dry air sinks near 30°, is compressed and warms adiabatically, so no clouds form", kw: ["sink","30","compress","warm"]},
          {pts: 1, text: "Example: Sahara, Kalahari, Atacama, Australian deserts all lie near 30°", kw: ["sahara","kalahari","atacama","australia"]}
        ],
        model: "Both come from the Hadley cell. Equator: (1) trade winds from both hemispheres converge at the ITCZ and warm, humid air rises; (2) as it rises it expands and cools adiabatically, its water vapor condenses, and the latent heat keeps it rising, so the tropics get towering clouds and almost daily rain. That is why the Congo is a rainforest. 30°: (3) the air that flows poleward aloft has already dropped its water, and it sinks near 30°; (4) sinking air is compressed and warms adiabatically, so it can hold even more water and no clouds form. The surface under it is hot and dry, which is why the Sahara, Kalahari, Atacama and Australian deserts all sit near 30° N or S. [Sketch: Hadley loop with rain cloud at 0° and sun over desert at 30°.]",
        simple: "At the equator, wet air goes up, cools, and rains everything out. That dried-out air comes back down around 30°, gets squeezed warm, and makes deserts." }
    ]},
    { title: "3. Storms and tornadoes", area: "storms", parts: [
      { label: "a", pts: 9,
        prompt: "On a hot, humid July day in Florida, the sky is clear at 10 a.m., but a towering thunderstorm has formed by 3 p.m. Explain the chain of events: what starts the air rising, the role of adiabatic cooling, and why latent heat lets the cloud grow so tall. Name one other trigger that can start a thunderstorm. (bullet points; a sketch of a rising parcel is helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Ingredients: warm, humid, unstable air (Florida sits in warm Gulf/ocean moisture)", kw: ["warm","humid","moist","unstable"]},
          {pts: 2, text: "Trigger: strong afternoon surface heating; others: steep cold front or air forced up mountains", kw: ["heating","front","mountain","trigger"]},
          {pts: 2, text: "Rising air expands and cools adiabatically, so water vapor condenses into cloud", kw: ["expand","adiabatic","cool","condens"]},
          {pts: 2, text: "Condensation releases latent heat, keeping the parcel warmer and less dense than its surroundings, so it rises faster", kw: ["latent","release","buoyan","less dense"]},
          {pts: 1, text: "Positive feedback (boosted upwelling): faster rise draws in more warm moist air below", kw: ["feedback","draw","boost","more"]}
        ],
        model: "A thunderstorm is boosted upwelling of warm, humid air. (1) Florida's air is warm and full of moisture from the surrounding Gulf and ocean. (2) Morning sun heats the ground, which heats the air above it until it becomes buoyant and starts to rise; that is the trigger. Other triggers: the steep edge of a cold front or air forced up a mountain range. (3) The rising air moves into lower pressure, expands and cools adiabatically, so its water vapor condenses into cloud. (4) Condensation releases latent heat (~2.5 million J/kg), which offsets part of the cooling and keeps the parcel warmer and less dense than its surroundings, so it rises even faster. (5) Faster rising pulls more warm, moist air in at the base, a positive feedback that builds a cloud many kilometers tall by afternoon. [Sketch: parcel rising, cloud base where condensation starts, arrows feeding in at bottom.]",
        simple: "Sunshine warms wet air until it floats up like a hot-air balloon. As it rises it makes cloud drops, and making drops gives off heat, which pushes it up even faster." },
      { label: "b", pts: 9,
        prompt: "Your friend says tornadoes in Oklahoma spin because of the Coriolis effect, just like hurricanes. (i) Explain why that is wrong. (ii) Explain how a tornado actually gets its rotation and why it spins so fast. (bullet points; a sketch is likely to be helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Not Coriolis: tornadoes are too small and short-lived; Coriolis only matters over large distances and long times", kw: ["too small","short","coriolis","scale"]},
          {pts: 2, text: "Wind shear (wind speed/direction changing with height) rolls air near the ground into a horizontal spinning tube", kw: ["shear","horizontal","tube","roll"]},
          {pts: 2, text: "The thunderstorm's updraft tilts the tube vertical", kw: ["updraft","tilt","vertical"]},
          {pts: 2, text: "The column narrows and spins faster, like a figure skater pulling in her arms (conservation of angular momentum)", kw: ["skater","angular momentum","narrow","faster"]},
          {pts: 1, text: "Tornadoes form on the back side of the tilted storm, away from the rain and downdraft", kw: ["back side","tilt","downdraft"]}
        ],
        model: "Tornadoes do not spin because of Coriolis: they are only tens to hundreds of meters across and last minutes, and Coriolis only matters over large distances and long times, like hurricanes ~1000 km wide. Instead: (1) wind shear, where wind near the ground is slower or blows a different direction than wind higher up, rolls the air into a horizontal spinning tube; (2) a strong thunderstorm updraft lifts the middle of that tube and tilts it upright into a vertical rotating column; (3) the column draws air into the low pressure at its base and narrows; (4) as it narrows it spins faster, like a figure skater pulling in her arms (conservation of angular momentum). Shear also tilts the storm so the rain and downdraft fall to one side, and tornadoes form on the back side where the updraft stays strong. [Sketch: horizontal tube → bent up by updraft → narrow funnel.]",
        simple: "Wind blowing faster up high than down low rolls the air like a rolling pin. The storm lifts one end so it stands up, and as it gets skinny it spins faster, like a skater pulling her arms in." },
      { label: "c", pts: 7,
        prompt: "On July 31, 1976, about 8 inches of rain fell in an hour over Colorado's Big Thompson Canyon. (i) Explain why a flash flood like this is so deadly and why it is hard to predict exactly where one will strike. (ii) What did Big Thompson survivors do differently from many who died? (~2-3 sentences or bullets) [7 points]",
        rubric: [
          {pts: 2, text: "Cause: an intense, often stalled thunderstorm dumps huge rain in a short time", kw: ["thunderstorm","intense","short","stall"]},
          {pts: 2, text: "Steep topography (canyons) funnels the runoff into a sudden wall of water (~20 ft at Big Thompson) with little warning", kw: ["canyon","funnel","wall","topograph"]},
          {pts: 1, text: "Hard to predict: depends on exactly where a small storm drops its rain", kw: ["predict","where","exact","local"]},
          {pts: 2, text: "About half of flash-flood deaths are in vehicles; Big Thompson survivors abandoned their cars and climbed to high ground (~145 died)", kw: ["car","vehicle","high ground","abandon"]}
        ],
        model: "A flash flood is deadly because huge rain is concentrated in a small area and channeled into a wall of water with almost no warning. (1) A stalled thunderstorm dumped ~8 inches of rain in an hour. (2) The steep, narrow canyon funneled the runoff into the river, which rose as a ~20-ft wall of water within minutes. (3) It is hard to predict because forecasters can say storms are likely, but not exactly which valley a single storm will drench. (4) People are caught in the canyon bottom, often in cars on the road beside the river; about half of flash-flood deaths are vehicle-related, since a couple of feet of moving water floats most cars. More than 145 people died at Big Thompson; those who left their cars and climbed up the canyon walls survived. Rule: never drive into flood water; get to high ground.",
        simple: "A big storm dumps a bathtub of rain on a skinny canyon, and it rushes down as a giant wave. Cars float away easily, so the people who got out and climbed up the hill were the ones who lived." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 10,
        prompt: "Satellite loops always show Atlantic hurricanes spinning counterclockwise, but cyclones near Australia spin clockwise. Using a diagram of air flowing toward a low-pressure center, explain why. (sketch required; ~3-4 bullet points) [10 points]",
        rubric: [
          {pts: 2, text: "A hurricane's center is a pressure low; air flows from high to low, so it is drawn inward from all sides", kw: ["low pressure","inward","high to low","toward"]},
          {pts: 2, text: "Coriolis: a reference-frame effect of Earth's rotation; moving air is deflected to the right in the Northern Hemisphere", kw: ["coriolis","right","rotat","frame"]},
          {pts: 3, text: "Each inflowing stream turns to its own right and misses the center (from N → west, from E → north, from S → east, from W → south), together making a counterclockwise swirl", kw: ["counterclockwise","each","deflect","miss"]},
          {pts: 2, text: "Southern Hemisphere: deflection is to the left, so cyclones spin clockwise", kw: ["left","clockwise","southern"]},
          {pts: 1, text: "Coriolis is zero at the equator, so cyclones do not form on it or cross it", kw: ["equator","zero","cross"]}
        ],
        model: "Hurricanes spin counterclockwise in the Northern Hemisphere because Coriolis deflects the air flowing into the low. (1) A hurricane has very low pressure at its center, and air always flows from high to low pressure, so air is pulled inward from every side. (2) Earth rotates counterclockwise seen from above the North Pole, so from our rotating frame all moving air is deflected to its right. (3) Air coming from the north is turned west, from the east turned north, from the south turned east, from the west turned south; each stream misses the center, and together they circle it counterclockwise. (4) In the Southern Hemisphere air is deflected to the left, so the same inflow makes a clockwise cyclone near Australia. Coriolis is zero at the equator, so cyclones never cross it. [Sketch: L in center, four arrows heading in, each bending right, curved CCW arrows around L.]",
        simple: "Air rushes toward the storm's low-pressure middle from every side, but Earth's spin makes every gust curve to its right, so they miss the middle and go around it counterclockwise. Down south they curve left, so storms spin the other way." },
      { label: "b", pts: 8,
        prompt: "A hurricane with 100 mph rotating winds is moving due north at 20 mph toward a coastal city. (i) Would the city rather have the eye make landfall to its east or to its west? Explain using the wind speeds on each side. (ii) What mainly causes storm surge, and why is it worst on that same side? [8 points]",
        rubric: [
          {pts: 2, text: "On the right (east) side the counterclockwise winds blow the same way the storm moves, so speeds add: ~120 mph", kw: ["right","east","add","120"]},
          {pts: 1, text: "On the left (west) side they subtract: ~80 mph", kw: ["left","west","subtract","80"]},
          {pts: 1, text: "The city would prefer landfall to its east, so it sits on the weaker left/west side", kw: ["east of","weaker","left side"]},
          {pts: 2, text: "Storm surge is a dome of seawater pushed onshore mostly by wind; the low pressure lifting the sea is a minor effect", kw: ["wind","push","dome","minor"]},
          {pts: 2, text: "The strongest onshore winds in the right-front (NE) quadrant make the biggest surge, which causes most hurricane deaths", kw: ["right-front","quadrant","death","most"]}
        ],
        model: "The city wants the eye to come ashore to its east, so it sits on the weaker west side. (1) The winds circle counterclockwise and the whole storm moves north. (2) On the east (right) side the circulating winds blow north too, so the speeds add: 100 + 20 = 120 mph. (3) On the west (left) side they blow south against the motion and subtract: 100 − 20 = 80 mph. Storm surge is a dome of seawater pushed onto land, mainly by the wind; the low pressure lifting the sea surface is only a minor contributor. (4) So the right-front (northeast) quadrant, with the fastest onshore winds, also piles up the highest surge, and surge causes most hurricane deaths. It is worse at high tide and on shallow, low-lying coasts. [Sketch: CCW circle, northward arrow, 120 on east side, 80 on west.]",
        simple: "On one side of the storm the spinning wind and the storm's own movement add together, like running on a moving walkway. That side has the strongest wind and pushes the most ocean water onto land." },
      { label: "c", pts: 7,
        prompt: "In the tub demonstration, Prof. Long used a tub of blue water, a layer of red mineral oil, and hair dryers. (i) What did each part represent, and what pattern formed while the hair dryers were on? (ii) What happened when they were switched off, and what real event does that model? (bullets or a labeled sketch) [7 points]",
        rubric: [
          {pts: 2, text: "Red oil = warm, less dense surface water; blue = deep cold water; boundary = thermocline; hair dryers = easterly trade winds", kw: ["oil","warm","thermocline","trade"]},
          {pts: 2, text: "Dryers on: warm layer piles up in the west (warm pool near Indonesia/Australia) and thins in the east, where cold water upwells off Peru", kw: ["west","pile","upwell","pool"]},
          {pts: 1, text: "Atmosphere: rising moist air, low pressure and rain over the warm pool; sinking air and high pressure in the east (Walker circulation)", kw: ["walker","low pressure","rain","sink"]},
          {pts: 2, text: "Dryers off: warm water sloshes back east = El Niño (trade winds weaken every 2-7 years; east-central Pacific warms ≥0.5 °C)", kw: ["slosh","weaken","east","niño"]}
        ],
        model: "The tub is the tropical Pacific. (1) The red mineral oil is the warm, less dense surface water; the blue water is the deep cold ocean; the boundary between them is the thermocline; the hair dryers are the easterly trade winds. (2) With the dryers on, the wind piles the warm layer up at the western end (the warm pool near Indonesia and Australia), where the thermocline is deep, and thins it in the east, where cold, nutrient-rich water upwells off Peru. In the real atmosphere, warm moist air rises over the warm pool (low pressure, heavy rain) and sinks in the east (high pressure): the Walker circulation. (3) When the dryers are switched off, the warm layer sloshes back east. That is El Niño: every 2-7 years the trades weaken and the east-central Pacific warms by at least 0.5 °C for 6-18 months. [Sketch: tub, oil thick on left, arrows of wind, then oil spread flat.]",
        simple: "The wind blows the warm top water to one end of the Pacific like blowing on soup. When the wind gets tired, the warm water sloshes back toward South America, and that's El Niño." }
    ]}
  ]
});

window.EXAMS.push({
  id: "e2", title: "Practice Exam 2",
  focus: "Mechanisms and classifications: which gases trap heat, how rocks and ice feed back, how winds and jets get their direction, and where storm energy comes from.",
  questions: [
    { title: "1. Earth's climate and feedbacks", area: "climate", parts: [
      { label: "a", pts: 9,
        prompt: "(i) Explain how greenhouse gases warm Earth's surface, being specific about which radiation passes through them and which they absorb. (ii) In Homework 5 you imagined a Sun that emitted mostly X-rays and an Earth that re-radiated in the ultraviolet. Would CO₂ and H₂O still cause a greenhouse effect? Would O₂/ozone? State the general rule that decides. (~3-4 sentences or bullets) [9 points]",
        rubric: [
          {pts: 2, text: "The hot Sun emits mostly visible light; cooler Earth emits infrared (blackbody radiation)", kw: ["visible","infrared","hot","cool"]},
          {pts: 2, text: "Greenhouse gases (CO₂, H₂O, CH₄) are transparent to incoming visible light but absorb outgoing infrared", kw: ["transparent","absorb","outgoing","co2"]},
          {pts: 1, text: "They re-emit in all directions, so part goes back down and warms the surface (~33 °C)", kw: ["re-emit","back down","direction","33"]},
          {pts: 2, text: "Rule: a gas causes a greenhouse effect only if it lets incoming energy in and absorbs the outgoing wavelength", kw: ["incoming","outgoing","wavelength","let"]},
          {pts: 2, text: "Thought experiment: CO₂ and H₂O no (they absorb infrared, not UV); O₂/ozone yes (absorbs UV)", kw: ["ozone","uv","ultraviolet","no"]}
        ],
        model: "Greenhouse gases warm the surface by trapping outgoing radiation while letting incoming sunlight through. (1) Hot objects glow at short wavelengths: the Sun emits mostly visible light, while the much cooler Earth emits infrared. (2) CO₂, H₂O and CH₄ are nearly transparent to visible light but absorb infrared at specific wavelengths. (3) They re-emit that energy in all directions, so part goes back down, warming the surface by ~33 °C. The general rule: a gas causes a greenhouse effect only if it is transparent to the incoming energy and absorbs the outgoing energy. (4) In the HW5 world, Earth re-radiates in the UV. CO₂ and H₂O absorb mostly infrared and very little UV, so the UV escapes: no greenhouse effect. O₂, mostly through ozone, absorbs UV, so it would trap the outgoing UV: yes.",
        simple: "A greenhouse gas is a one-way door: sunlight comes in, but Earth's heat glow can't get back out. Which gas works as the door depends on what kind of light is trying to get out." },
      { label: "b", pts: 8,
        prompt: "Describe the plate tectonic carbon cycle as a loop, starting with CO₂ coming out of a subduction-zone volcano and ending back at the volcano. Then explain the two separate jobs plate tectonics does to keep that loop running. (bullet points or a labeled sketch) [8 points]",
        rubric: [
          {pts: 1, text: "Subduction-zone volcanoes release CO₂ into the atmosphere", kw: ["volcan","release","outgas"]},
          {pts: 2, text: "CO₂ dissolves in rain making carbonic acid, which weathers silicate rock (CaSiO₃ + CO₂ → CaCO₃ + SiO₂)", kw: ["rain","acid","weather","silicate"]},
          {pts: 2, text: "Rivers carry the products to the ocean, where organisms build CaCO₃ shells that pile up as limestone", kw: ["river","ocean","shell","limestone"]},
          {pts: 1, text: "Limestone is subducted; heat cooks the CO₂ off and it returns through volcanoes", kw: ["subduct","cook","return"]},
          {pts: 2, text: "Two jobs: plate tectonics makes the volcanoes (return path) and builds mountains/fresh rock that weathers fastest (drawdown path)", kw: ["mountain","fresh rock","two","build"]}
        ],
        model: "The cycle moves carbon from the air into rocks and back. (1) Subduction-zone volcanoes release CO₂ dissolved in their magma into the atmosphere. (2) CO₂ dissolves in rainwater, making it slightly acidic (carbonic acid). (3) The acidic rain weathers silicate rock, simplified as CaSiO₃ + CO₂ → CaCO₃ + SiO₂. (4) Rivers carry dissolved calcium and carbonate to the ocean, where forams and shellfish build calcium carbonate shells that pile up as limestone. (5) Seafloor limestone is subducted, heat cooks the CO₂ off, and it comes back out of volcanoes, closing the loop. Plate tectonics does two jobs: it creates the volcanoes that return CO₂, and it builds mountains and fresh volcanic rock, which weather fastest and pull CO₂ down. [Sketch: volcano → cloud/rain → mountain → river → ocean shells → subducting slab → volcano.]",
        simple: "Volcanoes puff out carbon, rain grabs it and eats rocks, rivers carry it to the sea where shells lock it up, and the seafloor slides back underground to the volcano. Moving plates both build the volcano and push up fresh mountains for the rain to eat." },
      { label: "c", pts: 8,
        prompt: "Prof. Long said she likes to ask about the ice–albedo feedback on tests. Explain it, say whether it is positive or negative and why, and explain why melting Arctic sea ice matters for this feedback even though it barely changes sea level. (~3-4 sentences; a sketch of the loop helps) [8 points]",
        rubric: [
          {pts: 2, text: "Albedo = fraction of sunlight reflected; ice and snow near 1 (bright), Earth average ~0.3, open ocean and land darker", kw: ["albedo","reflect","bright","dark"]},
          {pts: 2, text: "Warming → ice melts → lower albedo → more sunlight absorbed → more warming", kw: ["melt","absorb","more warming","lower"]},
          {pts: 2, text: "Positive because it amplifies the change; works in the cooling direction too (more ice → more reflection → more cooling)", kw: ["positive","amplif","cooling","both"]},
          {pts: 2, text: "Floating sea ice already displaces its own weight, so melting it adds no sea level, but it turns bright ice into dark ocean and drives the feedback; land ice is what raises sea level (~65 m)", kw: ["float","displace","sea ice","65"]}
        ],
        model: "The ice–albedo feedback is a positive feedback because it amplifies a temperature change. (1) Albedo is the fraction of sunlight a surface reflects: ice and snow are near 1, Earth averages about 0.3, and open ocean is dark. (2) If the climate warms, ice melts and exposes darker ocean or land. (3) The darker surface absorbs more sunlight, which warms the climate further and melts more ice. (4) It runs the other way too: cooling grows ice, which reflects more sunlight and cools more, as in Snowball Earth. Arctic sea ice is floating, so it already displaces its own weight of water and melting it barely changes sea level (like ice in a glass of lemonade); only land ice like Greenland and Antarctica (~65 m) raises sea level. But sea ice still swaps a bright surface for dark ocean, so it is central to this feedback. [Sketch: loop warming → melt → darker → absorb → warming.]",
        simple: "Ice is like a white T-shirt that bounces sunlight away. Melt it and you get a dark T-shirt that soaks up heat, which melts more ice, which makes it even hotter." }
    ]},
    { title: "2. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 9,
        prompt: "A friend back from Ecuador says a guide on the equator line showed water draining clockwise on one side and counterclockwise a few feet away 'because of Coriolis.' (i) Explain what the Coriolis effect really is, using the idea of a reference frame. (ii) Explain why the guide's demonstration can't be Coriolis, and at what scales Coriolis does matter. [9 points]",
        rubric: [
          {pts: 2, text: "Reference-frame effect: seen from outside (fixed frame) the moving object goes straight; seen from the rotating Earth it appears to curve (merry-go-round, MIT table video, bike on a train)", kw: ["frame","rotat","straight","appear"]},
          {pts: 2, text: "Deflection is to the right in the Northern Hemisphere and to the left in the Southern", kw: ["right","left","northern","southern"]},
          {pts: 1, text: "Applies to motion in any direction; it is not a real push on the air", kw: ["any direction","not a force","apparent"]},
          {pts: 2, text: "Coriolis is zero at the equator and tiny over meters and seconds; drains are controlled by the basin's shape and how the water moves", kw: ["zero","equator","tiny","shape"]},
          {pts: 2, text: "It matters only over large distances and long times: Hadley cells, ocean basins, hurricanes (~1000 km); not toilets, footballs or tornadoes", kw: ["large","hurricane","long","toilet"]}
        ],
        model: "Coriolis is a reference-frame effect, so the guide's demo cannot be it. (1) Seen from outside Earth, a moving ball or air parcel travels in a straight line; but we stand on a rotating Earth, so from our frame it appears to curve, just as a ball rolled across a spinning merry-go-round looks bent to the riders (the MIT rotating-table video). (2) Because Earth spins counterclockwise seen from above the North Pole, motion in any direction appears deflected right in the Northern Hemisphere and left in the Southern. (3) The effect is zero at the equator, where it changes sign, and it is tiny over meters and seconds, so a sink or toilet drains according to its shape and how the water was poured. (4) Coriolis matters only for large distances and long times: Hadley cells, ocean currents and hurricanes ~1000 km across. It is negligible for footballs, toilets and tornadoes.",
        simple: "If you roll a ball across a spinning merry-go-round, it looks curved to you but straight to someone on the ground. Earth's spin does that to wind, but only for huge things like hurricanes, not your bathtub." },
      { label: "b", pts: 8,
        prompt: "Hurricanes form off West Africa and drift west across the Atlantic, yet in New Haven weather usually arrives from the west ('rain in Chicago today, New Haven tomorrow'). Explain both using the prevailing surface winds, including how each wind gets its direction and how winds are named. [8 points]",
        rubric: [
          {pts: 2, text: "Trade winds (0-30°): Hadley surface flow toward the equator, deflected right, so they blow from the northeast (easterlies)", kw: ["trade","equator","northeast","easter"]},
          {pts: 2, text: "Westerlies (30-60°): Ferrel surface flow toward the pole, deflected right, so they blow toward the east", kw: ["westerl","ferrel","pole","east"]},
          {pts: 2, text: "Tropical storms are carried west by the trades; New Haven (~41° N) is in the westerlies, so its weather moves west to east", kw: ["carri","new haven","chicago","west to east"]},
          {pts: 1, text: "Winds are named for the direction they come from", kw: ["named","come from","from the"]},
          {pts: 1, text: "Coriolis deflects surface flow to the right in the Northern Hemisphere", kw: ["coriolis","right","deflect"]}
        ],
        model: "Each latitude band has a prevailing surface wind set by the bottom branch of its cell, bent right by Coriolis. (1) From 0-30° the Hadley cell's surface air flows back toward the equator; deflected to the right, it blows from the northeast toward the southwest. These are the trade winds, or easterlies, and they carry hurricanes forming off West Africa westward across the Atlantic. (2) From 30-60° the Ferrel cell's surface air flows poleward; deflected to the right, it blows toward the east. These are the westerlies, named for where they come from. (3) New Haven at ~41° N sits in the westerlies, so storm systems are carried west to east: Chicago today, New Haven tomorrow. (4) Beyond 60° are the polar easterlies. [Sketch: globe with NE trades, SW-to-NE westerlies, and polar easterlies.]",
        simple: "Near the equator the steady wind blows toward the west, so hurricanes drift that way. Where we live the wind blows toward the east, so Chicago's weather shows up here a day later." },
      { label: "c", pts: 8,
        prompt: "(i) What are jet streams, and where are they relative to the three circulation cells? (ii) Why do all jet streams blow from west to east? (iii) How can a dip in the jet stream bring a big storm to New England? [8 points]",
        rubric: [
          {pts: 2, text: "Fast rivers of air near the top of the atmosphere at cell boundaries: polar jet ~60° (Ferrel/Polar), subtropical jet ~30° (Hadley/Ferrel)", kw: ["polar jet","subtropical","boundar","60"]},
          {pts: 2, text: "Aloft, pressure is set by temperature (ideal gas law): warmer cell has higher pressure aloft, colder cell lower, so air rushes poleward", kw: ["pressure","warm","aloft","ideal gas"]},
          {pts: 2, text: "Coriolis turns that poleward flow to the right (east), so jets are westerlies", kw: ["coriolis","right","east","westerl"]},
          {pts: 2, text: "Jets meander; a trough (dip toward the equator) has a surface low beneath it, bringing storms such as nor'easters; a ridge has a high", kw: ["trough","dip","low","ridge"]}
        ],
        model: "Jet streams are fast, narrow rivers of air near the top of the atmosphere at the boundaries between cells: the polar jet near 60° (between the Ferrel and Polar cells) and the subtropical jet near 30° (between the Hadley and Ferrel cells), reaching hundreds of mph. (1) High up, pressure is set by temperature (ideal gas law), so the warmer cell on the equator side has higher pressure aloft than the colder cell on the pole side. (2) Air rushes from high to low pressure, poleward across the boundary. (3) Coriolis turns it right, to the east, so every jet is a westerly. (4) Jets meander. Where the jet dips toward the equator (a trough), a low-pressure system sits beneath it; where it bulges poleward (a ridge), a high. A trough over the East Coast can spin up a mid-latitude cyclone or nor'easter and pull cold northern air into New England.",
        simple: "Way up high, warm air pushes toward cold air and Earth's spin bends it east into a super-fast wind river. When that river dips south over us, it brings storms and cold air." }
    ]},
    { title: "3. Storms and tornadoes", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "Pilots are told to steer around a mature thunderstorm, even well before it reaches an airport. Describe the three stages of a thunderstorm's life, explain what finally kills the storm, and explain why the mature stage is so dangerous for aircraft. [8 points]",
        rubric: [
          {pts: 2, text: "Cumulus (early) stage: only updraft; the cloud towers upward, boosted by latent heat", kw: ["cumulus","updraft","only","tower"]},
          {pts: 2, text: "Mature stage: updraft and a rain-driven downdraft side by side; heavy rain, hail, lightning", kw: ["mature","downdraft","rain","hail"]},
          {pts: 2, text: "Microbursts: violent downdrafts that slam into the ground and spread out, dangerous to planes", kw: ["microburst","violent","plane","aircraft"]},
          {pts: 2, text: "Dissipating: falling rain drags cool air down; the downdraft takes over and cuts off the updraft's warm moist supply", kw: ["dissipat","cut off","kill","cool air"]}
        ],
        model: "A thunderstorm lives through three stages. (1) Cumulus stage: warm, humid air rises, cools adiabatically and condenses; latent heat keeps it buoyant, so there is only updraft and the cloud towers upward. (2) Mature stage: rain and hail grow heavy enough to fall, dragging air down with them, so a downdraft forms beside the updraft. This is when there is heavy rain, hail and lightning, and microbursts, violent downdrafts that hit the ground and spread out; a plane landing or taking off can be pushed toward the ground with little warning. (3) Dissipating stage: the cool, rain-driven downdraft spreads and takes over, cutting off the updraft's supply of warm, moist air, so the engine shuts down and the storm rains itself out. [Sketch: three clouds: up arrows; up and down arrows; only down arrows.]",
        simple: "First the cloud only goes up. Then rain starts falling and drags air down while warm air still goes up, the scary part. Finally the falling cold air wins and turns the storm off." },
      { label: "b", pts: 9,
        prompt: "Oklahoma gets far more violent tornadoes than Connecticut, yet an F4 tornado hit Hamden in 1989. (i) List the atmospheric ingredients for tornadoes and explain why Tornado Alley brings them together so often. (ii) Why do tornadoes usually form on the back side of a thunderstorm? (iii) What does the Fujita scale measure, and how? [9 points]",
        rubric: [
          {pts: 2, text: "Ingredients: warm, moist, unstable air near the ground, cooler drier air aloft, strong wind shear", kw: ["warm","moist","dry","shear"]},
          {pts: 2, text: "Tornado Alley (Oklahoma, Kansas, Nebraska, north Texas): warm moist Gulf air at the surface meets cooler, drier air from the west/Rockies on flat plains", kw: ["gulf","rockies","plains","oklahoma"]},
          {pts: 2, text: "Shear tilts the storm, separating the rain/downdraft from the updraft; the updraft stays strong on the back side, where tornadoes form", kw: ["tilt","back side","separat","updraft"]},
          {pts: 2, text: "Fujita scale: wind speed estimated from damage, F0 (under ~72 mph) to F5 (~300 mph, levels well-built houses)", kw: ["damage","wind speed","f0","f5"]},
          {pts: 1, text: "Tornadoes still occur everywhere: F4 in Hamden, July 10, 1989", kw: ["hamden","1989","anywhere"]}
        ],
        model: "Tornadoes need (1) warm, moist, unstable air near the ground, (2) cooler, drier air above it, and (3) strong wind shear, wind changing speed or direction with height. Tornado Alley (Oklahoma, Kansas, Nebraska, north Texas) gets these together often because warm, humid Gulf air flows north at the surface while cooler, drier air arrives from the west over the Rockies, above flat plains. Shear also tilts the thunderstorm: (4) rain and the downdraft fall on one side, while the updraft on the back side is not choked by falling rain, so it can tilt a spinning tube upright and stretch it into a tornado there. The Fujita scale rates a tornado by wind speed estimated from the damage it leaves, from F0 (under ~72 mph) to F5 (~300 mph, well-built houses leveled). Tornadoes can strike anywhere: an F4 hit Hamden on July 10, 1989.",
        simple: "Tornadoes need warm wet air at the bottom, dry air on top, and winds blowing different ways at different heights. The middle of the US gets that recipe a lot, and we measure tornadoes by how much they smash." },
      { label: "c", pts: 8,
        prompt: "Homework 7 compared a thunderstorm with a tornado. (i) Which puts out more total power, roughly by how much, and where does each get its energy? (ii) If the thunderstorm wins, why is a tornado so much more destructive where it touches down? (no math needed; ~3-4 sentences) [8 points]",
        rubric: [
          {pts: 2, text: "Thunderstorm energy = latent heat released when water vapor condenses into rain over a large area", kw: ["latent","condens","rain"]},
          {pts: 2, text: "Tornado energy = kinetic energy of air accelerated to very high speed as it is drawn into the vortex", kw: ["kinetic","wind","speed","motion"]},
          {pts: 2, text: "The thunderstorm is thousands of times or more powerful", kw: ["trillion","billion","1000","13"]},
          {pts: 2, text: "A tornado concentrates its power on a tiny footprint (~10 m radius), so its power per unit area is far higher than a thunderstorm spread over tens of miles", kw: ["area","concentrat","tiny","per"]}
        ],
        model: "The thunderstorm is far more powerful overall, but the tornado is more destructive per square meter. (1) A thunderstorm's energy is the latent heat released as huge amounts of water vapor condense and fall as rain over an area tens of miles across, about 9 × 10¹² W (tens of trillions of watts). (2) A tornado's energy is the kinetic energy of air pulled into the vortex and accelerated to ~200 mph, about 3 × 10⁹ W (a billion watts), roughly a thousand times less. (3) But the tornado dumps its power through a tiny footprint, only ~10 m in radius at its base, while the thunderstorm's power is spread over thousands of square kilometers. (4) Power per unit area is therefore much higher under a tornado, and wind power grows steeply with speed, so a tornado shreds whatever it touches.",
        simple: "A thunderstorm is like a huge, gentle sprinkler running a whole field. A tornado is like a pressure washer: less water total, but all of it blasted on one tiny spot." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 9,
        prompt: "(i) What conditions does a tropical cyclone need in order to form? (ii) Explain the engine: where does a hurricane's energy come from, and why does it keep strengthening once it gets going? (iii) Why does it weaken quickly after landfall? (bullet points) [9 points]",
        rubric: [
          {pts: 2, text: "Warm tropical ocean above ~80 °F (~26.5-27 °C), away from the equator (needs Coriolis to spin), low wind shear", kw: ["80","warm","coriolis","shear"]},
          {pts: 2, text: "Energy = latent heat: warm sea evaporates water; condensation in rising air releases it (~600 TW, ~200× world electricity capacity)", kw: ["latent","evapor","condens","600"]},
          {pts: 1, text: "Rising air expands and cools adiabatically, which triggers condensation", kw: ["adiabatic","cool","expand"]},
          {pts: 2, text: "Positive feedback: released heat makes air rise faster → lower surface pressure → more warm moist air drawn in", kw: ["feedback","lower pressure","drawn","faster"]},
          {pts: 2, text: "Over land or cold water the fuel (evaporating warm water) is cut off, so it weakens", kw: ["land","fuel","cut off","cold water"]}
        ],
        model: "A hurricane is a giant heat engine fueled by warm ocean water. It needs (1) sea water warmer than ~80 °F, (2) a location off the equator so Coriolis can start the spin, and (3) weak wind shear so the tall storm isn't torn apart. Engine: (4) the warm sea evaporates huge amounts of water into the air; that humid air rises, expands and cools adiabatically, and the vapor condenses, releasing latent heat, about 600 TW for a large storm, ~200× world electricity capacity. (5) The released heat keeps the air warm and buoyant, so it rises faster, which lowers the surface pressure and draws in more warm, moist air: a positive feedback. (6) Over land or cold water, there is no warm water evaporating, so the fuel is cut off and the storm weakens, though it can still drop flooding rain.",
        simple: "A hurricane drinks warm ocean water as its fuel: the water turns to rain up high and gives off heat that makes the storm spin harder. Move it over land and it runs out of gas." },
      { label: "b", pts: 8,
        prompt: "A TV anchor says, 'It's only a Category 2, so people on the coast don't need to worry.' (i) Describe how a tropical disturbance grows into a hurricane, naming each stage and what marks it. (ii) What does the Saffir–Simpson scale measure, and why is the anchor's reasoning dangerous? [8 points]",
        rubric: [
          {pts: 2, text: "Stages: disturbance (low, no number) → depression (gets a number) → tropical storm 39-73 mph (gets a name) → hurricane ≥74 mph with an eye", kw: ["depression","tropical storm","39","74","name"]},
          {pts: 2, text: "Saffir–Simpson categories 1-5 are based only on sustained wind speed", kw: ["sustained","wind","only","category"]},
          {pts: 3, text: "It ignores storm size, rainfall/flooding, storm surge (depends on coastline, tide) and how many people are in the way, and surge and flooding kill most people", kw: ["surge","rain","size","flood","coast"]},
          {pts: 1, text: "Example: Helene's inland rain flooding killed 230+; some argue for a Cat 6 as storms reach 175-200 mph", kw: ["helene","inland","cat 6"]}
        ],
        model: "A hurricane grows in stages. (1) Tropical disturbance: an area of low pressure with warm, moist upwelling, no number or name. (2) Tropical depression: stronger, organized circulation; it gets a number. (3) Tropical storm: sustained winds 39-73 mph; it gets a name. (4) Hurricane: sustained winds 74 mph or more and a well-developed eye. The Saffir–Simpson scale sorts hurricanes into categories 1-5 using only sustained wind speed. That makes the anchor wrong: (5) the scale says nothing about the storm's size, its rainfall and flooding, or its storm surge, which depends on coastline shape, tide and timing, nor about how many people are in the way. Surge and flooding, not wind, cause most deaths: Helene killed 230+ people with rain far inland in North Carolina. A 'weak' storm can be deadly.",
        simple: "Storms get a number, then a name, then become hurricanes once winds pass 74 mph. The category only measures wind, but most people die from water, so a 'small' category can still be a killer." },
      { label: "c", pts: 8,
        prompt: "It is November 2026 and a 'super El Niño' is peaking. Explain what El Niño does in each of these places, and why: (i) Peru's coast and fisheries, (ii) Indonesia and Australia, (iii) the Atlantic versus the East Pacific hurricane seasons. [8 points]",
        rubric: [
          {pts: 1, text: "El Niño: trade winds weaken, warm pool sloshes east", kw: ["weaken","east","slosh"]},
          {pts: 2, text: "Peru: warm water cuts off the cold, nutrient-rich upwelling → fisheries collapse, fish die-offs; warm water → more evaporation → heavy rain and floods", kw: ["upwell","nutrient","fish","flood"]},
          {pts: 2, text: "Indonesia/Australia: warm pool and rising moist air move away → drought and fires (flooding less likely in Australia)", kw: ["drought","away","fire","rising"]},
          {pts: 2, text: "Atlantic quiet: changed circulation increases wind shear, which tears storms apart (2026: 7 named storms, 1 hurricane)", kw: ["shear","quiet","atlantic","tear"]},
          {pts: 1, text: "East Pacific active: warm water supplies energy (Hawaii hit in 2026)", kw: ["hawaii","east pacific","active","energy"]}
        ],
        model: "During El Niño the trade winds weaken and the warm pool sloshes from the western Pacific toward South America. (1) Peru: warm water now sits offshore, capping the cold, nutrient-rich upwelling, so plankton and fish die off and fisheries collapse; the warm sea also evaporates more water, so the coast gets heavy rain and floods. (2) Indonesia and Australia: the warm pool and the rising moist air that normally rain on them move to the central Pacific, so they get drought and fires, and flooding there becomes less likely. (3) Atlantic: the shifted circulation increases wind shear over the Atlantic, which tears developing storms apart; 2026 had only 7 named storms and 1 hurricane. (4) East Pacific: unusually warm water feeds storms, so the season is very active, and Hawaii was hit in 2026.",
        simple: "When the Pacific's warm water slides back toward South America, the rain goes with it: floods for Peru, droughts for Australia. It also makes winds over the Atlantic choppy, which breaks hurricanes before they can grow." }
    ]}
  ]
});

window.EXAMS.push({
  id: "e3", title: "Practice Exam 3",
  focus: "Heat and water: albedo and feedback loops, latent heat and humidity, pressure systems, and what happens on the ground when storms, floods and El Niño hit.",
  questions: [
    { title: "1. Earth's climate and feedbacks", area: "climate", parts: [
      { label: "a", pts: 8,
        prompt: "Ahmedabad, India, has promoted 'cool roofs' painted white, and some scientists propose spraying aerosols high in the atmosphere to cool the planet. (i) Define albedo and explain how each idea would cool things down. (ii) In the steady-state energy balance, what happens to Earth's temperature if albedo rises slightly, and why is geoengineering said to treat the symptoms rather than the cause? [8 points]",
        rubric: [
          {pts: 2, text: "Albedo = fraction of incoming sunlight reflected (0 to 1); Earth ~0.3, ice near 1", kw: ["fraction","reflect","0.3","albedo"]},
          {pts: 2, text: "White roofs and aerosols that seed high (cirrus) clouds raise albedo: more sunlight reflected, less absorbed", kw: ["roof","cloud","aerosol","less absorb"]},
          {pts: 2, text: "Energy in = F(1 − albedo)πR² drops, so Earth settles at a new, lower steady-state temperature (HW5: 0.31 → 0.33 is ~2 °C cooler)", kw: ["steady","energy in","lower","2"]},
          {pts: 2, text: "Symptoms only: greenhouse gases stay in the air; the cause (CO₂) is untouched, and changing albedo is a value judgment with side effects", kw: ["symptom","co2","remain","cause"]}
        ],
        model: "Albedo is the fraction of incoming sunlight a surface reflects, from 0 (absorbs all) to 1 (reflects all); Earth averages ~0.3 and ice is near 1. (1) A white roof reflects sunlight that a dark roof would absorb, so the building and street stay cooler. (2) Geoengineering would put small aerosol particles high in the atmosphere to nucleate high cirrus clouds, raising Earth's albedo so more sunlight is reflected to space. (3) In the energy balance, energy in = solar constant × πR² × (1 − albedo); raising albedo lowers energy in, so Earth radiates more than it absorbs and cools to a new steady state. In HW5, raising albedo from 0.31 to 0.33 cooled Earth ~2 °C. (4) But the greenhouse gases are still there trapping outgoing infrared, so it masks the symptom without removing the cause, and it is a value judgment with unknown side effects.",
        simple: "Albedo is how shiny something is. Painting roofs white or making extra high clouds bounces sunlight away and cools things, but the heat-trapping blanket of carbon dioxide is still there." },
      { label: "b", pts: 9,
        prompt: "Classify each as a positive or negative climate feedback and explain its loop in a sentence or two: (i) water vapor, (ii) CO₂ dissolved in the ocean, (iii) photosynthesis. Then explain why (ii) means warming would continue for a while even if all emissions stopped tomorrow. [9 points]",
        rubric: [
          {pts: 2, text: "Water vapor: positive; warmer air holds more vapor, vapor is a greenhouse gas, so more warming", kw: ["vapor","holds more","greenhouse","positive"]},
          {pts: 2, text: "Ocean CO₂: positive; warm water dissolves less CO₂, so a warming ocean releases CO₂, causing more warming", kw: ["dissolve","less","release","ocean"]},
          {pts: 2, text: "Photosynthesis: negative; more CO₂/warm, wet climate → more plant growth → CO₂ + H₂O → sugar + O₂ draws CO₂ down", kw: ["plant","sugar","draw","negative"]},
          {pts: 2, text: "Ocean takes ~100 years to circulate, so the warmed ocean keeps releasing CO₂ after emissions stop: a lag", kw: ["100","circulat","lag","continu"]},
          {pts: 1, text: "Positive feedback amplifies a change; negative damps it", kw: ["amplif","damp"]}
        ],
        model: "A positive feedback amplifies a change; a negative one damps it. (1) Water vapor is positive: warmer air holds more water vapor (higher vapor pressure), and water vapor is a greenhouse gas, so the warming causes more warming, limited by water condensing out as clouds and rain. (2) Ocean CO₂ is positive: cold water dissolves more CO₂ (that's why you chill water before carbonating it), so a warming ocean releases CO₂, strengthening the greenhouse effect and warming the ocean further. (3) Photosynthesis is negative: more CO₂ and a warmer, wetter climate let plants flourish, and photosynthesis (CO₂ + H₂O → sugar + O₂) pulls CO₂ back out, though burning wood or fuel reverses it. Because the ocean takes ~100 years to circulate, heat already absorbed keeps driving CO₂ out of the ocean for decades, so warming would continue after emissions stopped.",
        simple: "Warm air holds more water vapor and a warm ocean burps out carbon dioxide, and both make it even warmer. Plants are the opposite: more carbon dioxide makes them grow and eat it up." },
      { label: "c", pts: 8,
        prompt: "A skeptic says: 'Climate has always changed. It was 6 °C warmer during the PETM, so today's warming is natural.' (i) What was the PETM, what likely caused it, and how does it differ from today? (ii) Give two lines of evidence that current warming is caused by humans. (iii) Why are heat waves considered the deadliest consequence? [8 points]",
        rubric: [
          {pts: 2, text: "PETM ~55-56 Ma: ~+6 °C, Arctic water ~22 °C, palms and crocodiles in the Arctic; likely a large methane release", kw: ["methane","55","56","crocodile","palm"]},
          {pts: 1, text: "PETM warming took 10,000-100,000 years; today's change is happening over decades", kw: ["faster","decades","rate","years"]},
          {pts: 2, text: "Keeling Curve: CO₂ measured at Mauna Loa since 1958 rises every year (~421-426 ppm now); fossil fuels ~82% of energy", kw: ["keeling","mauna loa","1958","ppm"]},
          {pts: 1, text: "Natural causes (Sun, orbit) explain only ~0.2 °C of 20th-century warming; warming since 1976 is about twice the early-century phase", kw: ["0.2","natural","sun","1976"]},
          {pts: 2, text: "Heat waves kill more people than any other weather hazard; heat + humidity defeats sweating, hot nights give no relief, the poor and outdoor workers are hit hardest", kw: ["heat wave","humid","sweat","poor"]}
        ],
        model: "Past climate change doesn't make today's natural. (1) The PETM, ~56 million years ago, warmed Earth by ~6 °C, with ~22 °C Arctic water, palms and crocodiles in the Arctic, most likely from a huge methane release. But it unfolded over ~10,000-100,000 years; today's warming is happening over decades. (2) Evidence for humans: the Keeling Curve, measured at Mauna Loa since 1958, shows CO₂ rising every single year to ~426 ppm, matching fossil-fuel burning (~82% of world energy), as Arrhenius predicted in 1895. (3) Natural causes explain only ~0.2 °C of 20th-century warming (orbital changes actually cooled slightly), while warming since 1976 is about twice the early-century amount. (4) Heat waves are the deadliest disaster because heat plus humidity stops sweat from cooling the body, causing heatstroke; in India's 2022 heat wave, the poor (only 8% have AC, half work outdoors) suffered most.",
        simple: "Earth got hot before, but it took thousands of years; now it's happening in a lifetime, and the carbon dioxide measurements climb every year as we burn fuel. Heat waves quietly kill the most people, especially those without air conditioning." }
    ]},
    { title: "2. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "(i) Explain the difference between sensible heat and latent heat. (ii) Use water's latent heat to explain why sweating cools you, and why sweating stops working on a very hot, humid day like those in India's 2022 heat wave. (iii) Why does water's high heat capacity matter for climate and storms? [8 points]",
        rubric: [
          {pts: 2, text: "Sensible heat changes temperature (you can feel it); latent heat is absorbed or released in a phase change with no temperature change", kw: ["sensible","latent","phase","temperature"]},
          {pts: 2, text: "Evaporating sweat absorbs a huge latent heat (~2.3-2.5 million J/kg) from the skin, cooling the body", kw: ["evapor","absorb","skin","million"]},
          {pts: 2, text: "Humid air is near saturation (vapor pressure), so sweat can't evaporate, there is no cooling, and heatstroke follows", kw: ["humid","evaporate","saturat","heatstroke"]},
          {pts: 2, text: "High heat capacity: water stores huge amounts of heat, so oceans warm and cool slowly and buffer temperature; condensation returns latent heat to fuel storms", kw: ["capacity","store","slow","ocean"]}
        ],
        model: "Sensible heat changes an object's temperature, which you can feel; latent heat is absorbed or released when a substance changes phase, with no change in temperature (boiling water stays at 100 °C while you keep heating it). (1) Evaporating water absorbs a huge latent heat, ~2.3-2.5 million J per kg, so sweat evaporating from your skin carries heat away and cools you. (2) On a hot, humid day the air is already close to saturated, so sweat can't evaporate; the cooling stops, body temperature climbs and heatstroke follows, which is why heat plus humidity was so deadly in India in 2022. (3) Water also has a very high heat capacity: it stores much more heat than rock or air, so oceans warm slowly and stay warm into autumn, buffering climate. When the evaporated water later condenses, it releases its latent heat, fueling thunderstorms and hurricanes.",
        simple: "Turning water into vapor sucks up lots of heat, so drying sweat cools you. If the air is already soaked with water, the sweat can't dry, and you overheat." },
      { label: "b", pts: 9,
        prompt: "Your dorm room is at 20 °C, far below water's boiling point, yet the air is humid. (i) Use the thought experiment of a half-filled jar whose top half is pumped empty to explain why water evaporates and when it stops. (ii) Explain why warm air can hold more water vapor than cold air, and give one consequence for storms. (a sketch of the jar is helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Pumping the air out leaves the water surface at near-zero pressure, in the vapor region of the phase diagram, so it evaporates", kw: ["vacuum","pressure","phase diagram","evapor"]},
          {pts: 2, text: "Vapor fills the space and its pressure rises until it reaches the liquid-vapor boundary: the vapor pressure; evaporation stops (saturated)", kw: ["vapor pressure","boundary","stop","saturat"]},
          {pts: 1, text: "The same happens in the room: water vapor has its own partial pressure regardless of the other air", kw: ["partial","room","own"]},
          {pts: 2, text: "At higher temperature the boundary is at higher pressure, so more vapor evaporates before saturation (~6 mbar at 0 °C, ~20 at 17 °C, ~36 at 27 °C)", kw: ["higher","warm","more vapor","36"]},
          {pts: 2, text: "Consequence: warm tropical air carries much more water, so more latent heat for hurricanes and heavier downpours in a warmer climate", kw: ["latent","hurricane","downpour","rain"]}
        ],
        model: "Water evaporates until the vapor above it reaches the vapor pressure, and that pressure rises with temperature. (1) Half-fill a jar and pump the air out of the top. The water surface is now at near-zero pressure, which on the phase diagram is the vapor region, so water evaporates. (2) Vapor fills the space and its pressure rises; when it reaches the liquid-vapor boundary, evaporation stops. That pressure is the vapor pressure, and the air is saturated. (3) Your room works the same way: water vapor has its own partial pressure. (4) Warming the jar moves the boundary to a higher pressure, so more water evaporates: about 6 mbar at 0 °C, 20 mbar at 17 °C, 36 mbar at 27 °C. Warm air holds more water, so warm tropical air feeds hurricanes far more latent heat, and a warmer climate brings heavier downpours. [Sketch: jar with vapor arrows.]",
        simple: "Water keeps jumping into the air until the air is full. Warm air has a bigger 'water backpack,' so hot places are muggy and their storms have more rain to dump." },
      { label: "c", pts: 8,
        prompt: "(i) Draw a Northern Hemisphere low-pressure system and a high-pressure system as seen from above, with arrows, and explain why each rotates the way it does. (ii) What weather goes with each, and why? (iii) Why could a hurricane never be steered from Florida to Brazil? [8 points]",
        rubric: [
          {pts: 2, text: "Low: air flows inward, Coriolis deflects it right, so it circles counterclockwise (cyclonic)", kw: ["low","inward","right","counterclockwise"]},
          {pts: 2, text: "High: air flows outward, deflected right, so it circles clockwise (anticyclonic)", kw: ["high","outward","clockwise"]},
          {pts: 2, text: "Low = warm rising air → adiabatic cooling, condensation → clouds and rain; high = cold sinking air → compression warming → dry, fair weather", kw: ["rising","rain","sinking","fair"]},
          {pts: 2, text: "Coriolis is zero at the equator and reverses sign, so a cyclone cannot cross the equator", kw: ["equator","zero","revers","cross"]}
        ],
        model: "Both rotations come from Coriolis deflecting air to the right in the Northern Hemisphere. (1) Low: warm air rises at the center, so surface air flows in from all sides; each stream turns to its right and misses the center, so the low circles counterclockwise (cyclonic). (2) High: cold, dense air sinks and spreads out from the center; each outflowing stream turns to its right, so the high circles clockwise (anticyclonic). (3) Weather: rising air in a low expands and cools adiabatically, its vapor condenses, giving clouds, rain and storms; sinking air in a high is compressed and warms, drying out, so highs bring fair weather. (4) A hurricane can't cross into the Southern Hemisphere because Coriolis is zero at the equator and reverses there; with no spin source at the equator and the opposite deflection beyond it, tropical cyclones never cross. [Sketch: L with inward arrows bending right (CCW); H with outward arrows bending right (CW).]",
        simple: "Air rushing into a low and air spilling out of a high both curve right, so lows spin one way and highs spin the other. Lows bring rain, highs bring sunshine, and storms can't cross the equator because the curving stops there." }
    ]},
    { title: "3. Storms and tornadoes", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "In February 2013 a nor'easter dropped about 40 inches of snow on Hamden. (i) What is a mid-latitude cyclone, and how is it related to the jet stream? (ii) Why do a nor'easter's winds hit New England from the northeast, and why can it bring such heavy snow or rain? [8 points]",
        rubric: [
          {pts: 2, text: "Mid-latitude cyclone: large low-pressure storm outside the tropics with counterclockwise flow (NH)", kw: ["low pressure","mid-latitude","counterclockwise"]},
          {pts: 2, text: "It forms under a trough (equatorward dip) in the jet stream", kw: ["trough","jet","dip"]},
          {pts: 2, text: "The counterclockwise circulation around a low off the coast means New England, on its north/west side, gets winds from the northeast", kw: ["northeast","coast","around","off"]},
          {pts: 2, text: "The circulation pulls in moist Atlantic air and cold polar air; lifted moist air condenses → heavy snow in winter, heavy rain in fall", kw: ["moist","ocean","cold","snow"]}
        ],
        model: "A nor'easter is a mid-latitude cyclone: a large low-pressure storm that forms outside the tropics. (1) It sits beneath a trough, where the jet stream dips toward the equator, which is where lows form. (2) Air circulates counterclockwise around the low (Northern Hemisphere Coriolis). (3) When the low tracks up the coast offshore, New England lies on its northwestern side, where the counterclockwise winds blow in from the northeast, off the ocean, hence the name. (4) That flow pulls moist Atlantic air into the storm while also drawing cold polar air down from the north; the moist air is lifted, cools adiabatically and condenses, so it drops enormous amounts of precipitation: snow in winter (40 inches in Hamden, February 2013) and heavy rain in fall (Halloween 2011). [Sketch: L offshore, CCW arrows, NE arrow onto New England.]",
        simple: "A nor'easter is a big spinning low-pressure storm sitting off our coast. Its spin throws wet ocean air at us from the northeast, and when it's cold that water comes down as tons of snow." },
      { label: "b", pts: 9,
        prompt: "In the early hours of July 4, 2025, the Guadalupe River in Texas rose about 30 feet in 3 hours, killing at least 135 people. (i) How does a flash flood differ from a slow river flood? (ii) Using this event or Big Thompson (1976), explain why flash floods are so deadly and so hard to predict. (iii) What is the most important safety rule, and why? [9 points]",
        rubric: [
          {pts: 2, text: "Flash flood: one intense storm, rises in minutes to hours, small steep area; river flood: prolonged rain or snowmelt over a big basin, rises over days", kw: ["minutes","intense","days","basin"]},
          {pts: 2, text: "Terrain funnels runoff: thin soil over limestone (Flash Flood Alley) or steep canyons absorb little, so water rushes into rivers as a wall ('inland tsunami')", kw: ["limestone","canyon","runoff","wall"]},
          {pts: 2, text: "Deadly: strikes at night with little warning while people are camped or parked by the river (Camp Mystic, RVs)", kw: ["night","warning","camp","river"]},
          {pts: 1, text: "Hard to predict: depends on exactly where a stalled storm unloads (Barry's remnants, ~1 ft in ~4 hours)", kw: ["predict","stall","where","exact"]},
          {pts: 2, text: "Never drive into flood water: about half of flash-flood deaths are in vehicles and ~2 ft floats a car; abandon the car and climb to high ground", kw: ["car","drive","high ground","float"]}
        ],
        model: "A flash flood comes from one intense storm and rises in minutes to hours in small, steep drainages; a river flood comes from prolonged rain or snowmelt over a large basin and rises over days. (1) On July 3-4, 2025, the remnants of Tropical Storm Barry stalled over the Texas Hill Country and dropped ~1 ft of rain in ~4 hours. (2) Thin clay soil over limestone ('Flash Flood Alley') soaked up little, so runoff poured into the Guadalupe and its creeks, raising it ~30 ft in 3 hours, an 'inland tsunami.' (3) It hit in the middle of the night while people slept at riverside camps and RV parks; 28 died at Camp Mystic. (4) Forecasters can warn of heavy rain, but not exactly which valley a stalled storm will drench. Rule: never drive into flood water; about half of flash-flood deaths are in vehicles, since ~2 ft of moving water floats most cars. Get to high ground.",
        simple: "A flash flood is a river turning into a giant wave in minutes because way too much rain fell at once on ground that can't soak it up. Never drive into the water: cars float, so climb up high instead." },
      { label: "c", pts: 8,
        prompt: "A tornado warning is issued for your town. Your roommate wants to (1) open the windows to 'equalize the pressure,' (2) drive away from it, or (3) ride it out in a friend's mobile home. Explain what is wrong with each plan, what actually causes tornado damage and deaths, and what you should do instead. What warning signs should make you take cover? [8 points]",
        rubric: [
          {pts: 2, text: "Windows myth: houses don't explode from low pressure; wind rips off roofs and blows out windows", kw: ["myth","pressure","wind","roof"]},
          {pts: 2, text: "The main killer is flying debris: shelter in a basement or interior windowless room and cover up", kw: ["debris","basement","interior","window"]},
          {pts: 2, text: "Never stay in a car or mobile home (easily tossed and destroyed); a ditch is the last resort", kw: ["mobile","car","ditch","toss"]},
          {pts: 2, text: "Warning signs: green-black sky, hail, a sudden quiet after the storm then a roar, falling debris", kw: ["green","hail","roar","quiet"]}
        ],
        model: "All three plans are dangerous. (1) Opening windows is a myth: houses do not explode from the tornado's low pressure. Windows break and roofs come off because of the wind itself, and running around opening windows wastes time near glass. (2) What injures and kills people is flying debris driven by winds that can reach ~300 mph in an F5. So go to the basement, or to an interior, windowless room on the lowest floor, and cover your head. (3) Cars and mobile homes are easily tossed and torn apart, so never shelter in one or try to outrun a tornado by car; if you are caught outside, a ditch is the last resort. Warning signs to take cover immediately: a green-black sky, hail, a sudden quiet after the storm followed by a roar like a train, and falling debris.",
        simple: "A tornado's danger is stuff flying through the air, so get low, inside, away from windows, and cover your head. Cars and trailers get thrown around, and opening windows doesn't help." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 8,
        prompt: "Survivors sometimes step outside during a hurricane's sudden calm, only to be hit by violent winds again. Sketch a cross-section of a hurricane and explain (i) why the eye is calm and cloud-free, (ii) why the eyewall has the strongest winds and rain, and (iii) what the spiral rain bands are. [8 points]",
        rubric: [
          {pts: 3, text: "Eye: central pressure so low it can't draw enough air from the sides, so it pulls air down from above; sinking air is compressed and warms adiabatically, evaporating droplets → clear", kw: ["sink","compress","warm","evapor","clear"]},
          {pts: 2, text: "Eyewall: ring of strongest updrafts, condensation and winds around the eye", kw: ["eyewall","ring","strongest","updraft"]},
          {pts: 2, text: "Rain bands: alternating moist upwellings (cloud bands) and dry downwellings (gaps), twisted into spirals by the inflow and Coriolis", kw: ["band","spiral","alternat","upwell"]},
          {pts: 1, text: "Danger: the calm eye passes and the other side of the eyewall arrives", kw: ["pass","other side","eyewall","return"]}
        ],
        model: "A hurricane is a ring-shaped engine around a calm center. (1) Eye: the central pressure is so low that it cannot pull in enough air from the sides, so it draws air down from above. That sinking air is compressed and warms adiabatically, which evaporates any cloud droplets, so the eye is clear and calm. (2) Eyewall: around the eye is a ring where warm, moist inflow rises most strongly, condenses and releases the most latent heat, so it has the strongest updrafts, heaviest rain and fastest winds. (3) Spiral rain bands: farther out, the storm alternates between moist upwellings (cloud bands) and dry downwellings (clear gaps), twisted into spirals by the inflowing air and Coriolis. When the eye passes over, the calm is temporary: the far side of the eyewall arrives next with full-strength winds. [Sketch: cross-section with clear eye, tall eyewall towers, smaller bands outside; plan view with spirals.]",
        simple: "The eye is a calm hole where air sinks and dries out the clouds. Right around it is a wall of the worst wind and rain, so when the calm ends, the other side of the wall hits you." },
      { label: "b", pts: 9,
        prompt: "A world map of hurricane tracks shows Atlantic storms starting near Africa, moving west, curving north, then swinging back east, while the South Atlantic and southeast Pacific are nearly empty. Explain (i) the typical track, using the prevailing winds and Coriolis, (ii) why the southeast Pacific and South Atlantic have almost no hurricanes, and (iii) why no hurricane crosses the equator. [9 points]",
        rubric: [
          {pts: 2, text: "Trade winds (easterlies) push storms west across the Atlantic (Cape Verde storms off West Africa)", kw: ["trade","west","cape verde","africa"]},
          {pts: 2, text: "Coriolis curves them poleward (right in the NH); the Bermuda High helps steer them", kw: ["poleward","right","bermuda","north"]},
          {pts: 1, text: "Reaching the westerlies, they recurve east, e.g., up the US East Coast", kw: ["westerl","recurve","east coast"]},
          {pts: 2, text: "Southeast Pacific: water too cold (cold upwelling current); South Atlantic: too much wind shear", kw: ["cold","shear","upwell"]},
          {pts: 2, text: "Coriolis is zero at the equator and reverses sign, so storms can't form on it or cross it", kw: ["equator","zero","revers","spin"]}
        ],
        model: "Hurricane tracks follow the prevailing winds and Coriolis. (1) Cape Verde storms form off West Africa in the trade-wind belt, so the easterly trades push them west across the Atlantic. (2) Coriolis curves moving storms poleward, to the right in the Northern Hemisphere, and the Bermuda High steers them around its edge: a weak high lets them run into Central America, a strong one sends them up the US coast. (3) Once they reach the westerlies north of ~30°, they recurve back toward the east, up the East Coast or out to sea. (4) The southeast Pacific has almost none because the water is too cold, chilled by cold upwelling currents, and the South Atlantic has too much wind shear. (5) No hurricane crosses the equator because Coriolis is zero there and reverses sign, so a storm loses the effect that organizes its spin. [Sketch: track west, curving north, then northeast.]",
        simple: "Hurricanes ride the east-to-west trade winds, Earth's spin bends them north, and then the west-to-east winds carry them back out. Places with cold water or choppy winds hardly ever get them." },
      { label: "c", pts: 8,
        prompt: "Describe the 'normal' state of the tropical Pacific ocean and atmosphere, including the Walker circulation and where the thermocline is deep or shallow. Then describe how it changes during El Niño and during La Niña. How is El Niño defined, and how often does it occur? (a labeled sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Normal: easterly trade winds blow warm surface water west → warm pool near Indonesia/Australia, deep thermocline in the west, shallow in the east", kw: ["trade","west","warm pool","thermocline"]},
          {pts: 2, text: "Walker circulation: rising moist air, low pressure and rain in the west; sinking dry air and high pressure in the east; cold nutrient upwelling off Peru", kw: ["walker","rising","sinking","upwell"]},
          {pts: 2, text: "El Niño: trades weaken, the rising-air zone shifts to the central Pacific, and warm water sloshes east", kw: ["weaken","central","slosh","east"]},
          {pts: 1, text: "Defined as ≥0.5 °C warming of the east-central Pacific; every 2-7 years, lasting 6-18 months", kw: ["0.5","2-7","18","years"]},
          {pts: 1, text: "La Niña: the normal pattern but stronger (stronger trades, colder east Pacific)", kw: ["niña","nina","stronger","opposite"]}
        ],
        model: "Normal state: (1) easterly trade winds blow warm surface water west, piling up a warm pool near Indonesia and Australia, where the warm layer is thick and the thermocline deep; in the east the thermocline is shallow and cold, nutrient-rich water upwells off Peru. (2) Over the warm pool, evaporation feeds rising moist air, low pressure and heavy rain; over the east, dry air sinks under high pressure. This loop is the Walker circulation. El Niño: (3) every 2-7 years, for 6-18 months, the rising-air zone shifts to the central Pacific, the trades weaken, and the warm pool sloshes back east, cutting off the Peru upwelling. It is defined as a prolonged warming of east-central Pacific sea surface temperature of at least 0.5 °C. (4) La Niña is the opposite: the normal pattern, but stronger, with stronger trades and a colder east Pacific (2025 was a weak La Niña). [Sketch: Pacific cross-section with tilted thermocline, Walker loop above.]",
        simple: "Normally the wind piles warm water on Australia's side of the Pacific, where it rains a lot. El Niño is when the wind weakens and the warm water slides back east; La Niña is when the wind blows extra hard." }
    ]}
  ]
});

window.EXAMS.push({
  id: "e4", title: "Practice Exam 4",
  focus: "Earth through time and the big picture: planets and early atmospheres, ice ages, global heat transport, fronts, regional storm hotspots, and how ocean heat and climate cycles shape hurricane seasons.",
  questions: [
    { title: "1. Earth's climate and feedbacks", area: "climate", parts: [
      { label: "a", pts: 9,
        prompt: "Venus, Earth and Mars all began with similar CO₂-rich atmospheres from volcanic outgassing. Today Venus is ~480 °C, Mars is frozen, and Earth is ~15 °C with only trace CO₂ but 21% oxygen. (i) Why did Venus and Earth end up so different? (ii) Where did Earth's CO₂ go, and how do we know Earth had liquid oceans early on? (iii) Where did Earth's oxygen come from, and when? [9 points]",
        rubric: [
          {pts: 1, text: "CO₂ traps outgoing infrared (greenhouse effect), so the amount left in the air sets surface temperature", kw: ["infrared","trap","greenhouse"]},
          {pts: 2, text: "Venus: no liquid water and no plate tectonics, so CO₂ was never removed → runaway greenhouse", kw: ["venus","no water","plate","runaway"]},
          {pts: 2, text: "Earth: liquid water + plate tectonics weathered CO₂ out of the air and locked it in rocks (most surface carbon now in limestone)", kw: ["weather","limestone","rock","lock"]},
          {pts: 1, text: "Mars: thin CO₂ atmosphere, water frozen, no plate tectonics now", kw: ["mars","thin","frozen"]},
          {pts: 1, text: "Zircon crystals show cool liquid oceans by ~4 billion years ago", kw: ["zircon","4 billion","ocean"]},
          {pts: 2, text: "Oxygen came from photosynthetic life (cyanobacteria, stromatolites from ~3.5 Ga); O₂ rose in the Great Oxidation Event ~2 Ga, after CO₂ had already dropped", kw: ["photosynth","cyanobacteria","oxidation","2 billion"]}
        ],
        model: "The difference is what happened to the CO₂. (1) CO₂ is a greenhouse gas: it absorbs outgoing infrared, so the more stays in the air, the hotter the surface. (2) Venus had no liquid water and no plate tectonics, so nothing pulled CO₂ out; the greenhouse heated the planet, which outgassed more, a runaway greenhouse at ~480 °C. Mars kept only a thin CO₂ atmosphere, its water froze, and it has no plate tectonics now. (3) Earth had liquid water (zircons show oceans by ~4 billion years ago) and plate tectonics, so rain weathered silicate rock and locked CO₂ into limestone; about 80% of surface carbon is now carbonate rock, leaving only trace CO₂ in the air. (4) Oxygen came later, from photosynthetic life: cyanobacteria and stromatolites from ~3.5 Ga, with O₂ rising sharply in the Great Oxidation Event about 2 billion years ago, after the CO₂ had already dropped.",
        simple: "All three planets started with a thick carbon dioxide blanket. Earth's rain and moving plates packed the carbon into rocks, while Venus kept its blanket and baked; tiny ocean microbes later filled our air with oxygen." },
      { label: "b", pts: 8,
        prompt: "(i) Explain two ways the positions of continents, moved by plate tectonics, can change climate: one involving ocean currents around Antarctica and one involving the latitude of continents. (ii) If all of Greenland's and Antarctica's ice melted, sea level would rise ~65 m, but melting all Arctic sea ice would not raise it. Explain why, and why sea ice still matters for climate. [8 points]",
        rubric: [
          {pts: 2, text: "A cold current circling Antarctica isolates it from warm water, which let the Antarctic ice sheet grow", kw: ["current","antarctica","isolat","circl"]},
          {pts: 2, text: "Continents near the equator get heavy tropical rain → fast weathering → CO₂ drawdown → cooling; at high latitude, ice covers land and shuts weathering off, limiting cooling", kw: ["equator","weather","rain","high latitude"]},
          {pts: 2, text: "Floating sea ice already displaces its own weight of water (ice in lemonade), so melting it doesn't raise sea level; land ice adds new water to the ocean", kw: ["float","displace","land ice","lemonade"]},
          {pts: 2, text: "Sea ice still drives the ice–albedo feedback: bright ice replaced by dark ocean absorbs more sunlight", kw: ["albedo","dark","reflect","feedback"]}
        ],
        model: "Plate tectonics changes climate by moving continents. (1) Ocean currents: today a cold current circles Antarctica, isolating it from warm water from lower latitudes, which let the Antarctic ice sheet grow. (2) Latitude: continents near the equator get heavy tropical rain all year, so silicate weathering pulls CO₂ out of the air quickly and cools the climate (the setup for Snowball Earth with Rodinia). Continents at high latitude get covered by ice, which shuts off weathering there and limits further cooling. (3) Sea level: land ice sitting on Greenland and Antarctica is water added to the ocean when it melts, ~65 m worth. Arctic sea ice already floats, displacing its own weight of water, so melting it changes sea level about as much as melting ice changes the level in a glass of lemonade. (4) But sea ice still matters: replacing bright ice with dark ocean lowers albedo, strengthening the ice–albedo positive feedback.",
        simple: "Where continents sit decides where ocean currents flow and how much rain eats rocks to pull carbon out of the air. Melting ice on land raises the sea, but floating ice is already in the 'glass,' though melting it still makes Earth darker and warmer." },
      { label: "c", pts: 8,
        prompt: "About 20,000 years ago, roughly a mile of ice sat on top of New Haven. (i) What geologic evidence near campus shows this? (ii) What causes the glacial–interglacial cycles of the last ~2.6 million years? Name the orbital cycles in general terms and explain how they can grow ice sheets even though total yearly sunlight barely changes. [8 points]",
        rubric: [
          {pts: 2, text: "Evidence: glacial striations scraped in bedrock, till, and erratic boulders such as Judges Cave on West Rock", kw: ["striation","till","erratic","judges"]},
          {pts: 1, text: "Pleistocene ice ages began ~2.6 Ma; the last glacial peaked ~20,000 years ago", kw: ["pleistocene","2.6","20,000"]},
          {pts: 3, text: "Milankovitch cycles: periodic changes in Earth's orbit (orbit shape, tilt, wobble); periods not required", kw: ["eccentric","tilt","precession","milankovitch","orbit"]},
          {pts: 2, text: "They change the strength of the seasons; cool summers let winter snow survive, so ice builds, amplified by ice–albedo", kw: ["season","summer","survive","albedo"]}
        ],
        model: "New Haven was glaciated in the Pleistocene ice ages, which began ~2.6 million years ago; the last glacial peaked ~20,000 years ago. (1) Evidence: glacial striations, grooves scraped into bedrock by rocks frozen into moving ice; till, jumbled boulders, sand and clay dumped by the ice; and erratics, boulders that don't match local bedrock, like Judges Cave on West Rock. (2) The cycles are driven by Milankovitch cycles in Earth's orbit: eccentricity (orbit shape, ~100,000 yr), tilt (21.5-24.5°, ~41,000 yr) and precession (wobble of the spin axis, ~23,000 yr). (3) These hardly change total yearly sunlight; they change how strong the seasons are. When high-latitude summers are cool, the previous winter's snow survives, so ice accumulates year after year. (4) Growing ice raises albedo, the ice–albedo feedback, which amplifies the small orbital nudge into a full ice age.",
        simple: "Giant ice sheets left scratches and dropped huge boulders around New Haven. Earth's orbit slowly wobbles, and when summers get a little cooler, winter snow stops melting and piles up into ice sheets." }
    ]},
    { title: "2. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "Explain why the equator receives much more solar energy per square meter than the poles (a sketch with sunbeams is helpful). Then explain what the atmosphere and oceans do in response, and name the three climate zones and what defines each. [8 points]",
        rubric: [
          {pts: 2, text: "At the equator sunlight hits head-on, concentrated on a small area; near the poles the same beam is spread over a larger, slanted area", kw: ["head-on","angle","spread","slant"]},
          {pts: 2, text: "The equator heats more, creating a temperature difference that drives poleward heat transport by the atmosphere and oceans", kw: ["poleward","transport","difference","heat"]},
          {pts: 2, text: "Mechanism: convection; warm buoyant air rises at the equator and flows poleward aloft (Hadley cell)", kw: ["convect","rise","buoyan","hadley"]},
          {pts: 2, text: "Climate zones: torrid (Sun can be directly overhead), temperate, frigid (polar night)", kw: ["torrid","temperate","frigid"]}
        ],
        model: "The equator gets more energy per square meter because of the angle of the sunlight. (1) Near the equator the Sun's rays strike nearly head-on, so a beam's energy is concentrated on a small patch of ground. (2) Near the poles the same beam hits at a low, slanted angle and is spread over a much larger area, so each square meter gets less. (3) The resulting temperature difference drives poleward heat transport: the atmosphere and oceans convect, with warm, buoyant air rising at the equator and flowing poleward aloft in the Hadley cell, and ocean currents carrying warm water poleward. (4) This defines three climate zones: the torrid zone, where the Sun can be directly overhead; the temperate zone, where we live; and the frigid zone, which has polar night. [Sketch: globe with parallel sunbeams, narrow footprint at equator, wide footprint at pole.]",
        simple: "A flashlight pointed straight at the floor makes a small bright spot, but tilted it makes a big dim spot; that's the equator versus the poles. Air and oceans then carry the extra heat toward the poles." },
      { label: "b", pts: 9,
        prompt: "Two air parcels start rising from the ground at the same temperature: one dry desert air, one humid tropical air. (i) Explain why both cool as they rise, and roughly how fast the dry one cools. (ii) Explain why the humid parcel keeps rising after the dry one stops, and why this creates a positive feedback that powers thunderstorms and hurricanes. (Homework 6 explored this.) [9 points]",
        rubric: [
          {pts: 2, text: "Both rise into lower pressure, expand, do work on surrounding air and cool adiabatically", kw: ["expand","pressure","adiabatic","work"]},
          {pts: 1, text: "Dry air cools ~10 °C per km", kw: ["10","km","dry"]},
          {pts: 2, text: "Humid parcel: cooling lowers how much vapor it can hold, so water condenses and releases latent heat", kw: ["condens","latent","release","hold"]},
          {pts: 2, text: "Latent heat offsets cooling (moist ~5 °C/km), so it stays warmer, less dense and more buoyant than its surroundings (HW6: density drops, buoyant force grows)", kw: ["warmer","less dense","buoyan","5"]},
          {pts: 2, text: "Positive feedback: faster rise draws in more warm moist air at the base, giving more condensation (boosted upwelling)", kw: ["feedback","draw","more","boost"]}
        ],
        model: "Both parcels cool by adiabatic expansion, but only the humid one gets a heat boost. (1) As each parcel rises into lower pressure it expands, doing work on the surrounding air and paying for it with its own heat, so it cools: about 10 °C per km for dry air. Once the dry parcel is as cool and dense as its surroundings, it stops rising. (2) The humid parcel's cooling lowers the amount of vapor it can hold, so water condenses into cloud and releases latent heat (~2.5 million J/kg). (3) That heat offsets part of the cooling, so moist air cools only ~5 °C per km, staying warmer, less dense and more buoyant than its surroundings; in HW6, condensation lowered the parcel's density and raised its buoyancy. (4) Faster rising pulls more warm, moist air in at the base, which condenses and releases more heat: a positive feedback, boosted upwelling, the engine of thunderstorms and hurricanes.",
        simple: "Rising air puffs up and cools, and dry air soon gives up. Wet air makes cloud drops as it cools, which gives off heat like a little heater, so it keeps zooming up and sucks in more wet air behind it." },
      { label: "c", pts: 8,
        prompt: "On a summer afternoon in New Haven, a sudden line of thunderstorms passes through, and afterward the air feels cool and dry. (i) What kind of front passed, and why did it produce thunderstorms rather than the gentler rain of a warm front? (ii) Where do air masses get their properties? (iii) Why is surface pressure high under cold, sinking air and low under warm, rising air? [8 points]",
        rubric: [
          {pts: 2, text: "Cold front: cold dense air hugs the ground with a steep boundary, wedging under the warm air and shoving it sharply upward", kw: ["cold front","steep","wedge","dense"]},
          {pts: 2, text: "Strong, narrow upwelling → adiabatic cooling and condensation → thunderstorms; then the cool air mass arrives", kw: ["upwell","thunderstorm","condens","cool"]},
          {pts: 1, text: "Warm front: warm air slides gently up over cold air on a diffuse slope → broad, gentler clouds and rain", kw: ["warm front","gentle","slide","diffuse"]},
          {pts: 1, text: "Air masses take on the character of where they formed: north cold, south warm, land dry, ocean moist", kw: ["formed","land","ocean","north"]},
          {pts: 2, text: "Surface pressure is the weight of the air column: cold dense sinking air → high; warm rising air → low", kw: ["weight","column","dense","sinking"]}
        ],
        model: "A cold front passed. (1) Air masses take on the character of where they formed: north cold, south warm, land dry, ocean moist. (2) At a cold front, cold, dense air pushes in and hugs the ground, keeping a steep, almost vertical boundary that wedges under the warm, humid air and shoves it sharply upward. (3) That strong, narrow upwelling cools adiabatically, its vapor condenses and releases latent heat, building thunderstorms along the front; once the front passes, the cool, dry air mass is left behind. (4) At a warm front, less-dense warm air slides gently up over the cold air on a diffuse slope, giving spread-out clouds and steady, gentler rain. (5) At the surface, pressure is the weight of the air column above: cold, dense, sinking air makes high pressure, while warm, rising air makes low pressure. [Sketch: steep cold wedge lifting warm air vs. shallow warm front.]",
        simple: "Cold air is heavy and plows under warm air like a snowplow, shoving it straight up into storm clouds. After the storm, you're sitting in the cool air that did the plowing." }
    ]},
    { title: "3. Storms and tornadoes", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "A map of US thunderstorm activity shows hotspots in Florida and the Gulf Coast, in central Texas, and just east of the Rockies in Colorado. Explain why each region gets so many thunderstorms, tying each to a thunderstorm ingredient or trigger. [8 points]",
        rubric: [
          {pts: 2, text: "Thunderstorms need warm, moist, unstable air plus a trigger that starts it rising", kw: ["warm","moist","trigger","unstable"]},
          {pts: 2, text: "Florida/Gulf Coast: surrounded by warm Gulf and ocean water supplying moisture, plus strong afternoon heating", kw: ["gulf","florida","heating","moisture"]},
          {pts: 2, text: "Central Texas: the Balcones Escarpment topography forces moist Gulf air upward", kw: ["balcones","escarpment","texas","topograph"]},
          {pts: 2, text: "Colorado: the Rockies force air up the mountains, so it cools adiabatically and condenses", kw: ["rockies","mountain","forced","lift"]}
        ],
        model: "A thunderstorm needs warm, humid, unstable air and a trigger that starts it rising; once it rises, adiabatic cooling, condensation and latent heat release keep it going. (1) Florida and the Gulf Coast: they are surrounded by warm Gulf and Atlantic water that keeps the air loaded with moisture, and strong afternoon sunshine heats the ground until the air rises, so storms pop up almost daily in summer. (2) Central Texas: moist Gulf air flowing inland runs into the Balcones Escarpment, a step in the topography that forces the air upward, triggering storms (and flash floods in 'Flash Flood Alley'). (3) Colorado: air pushed against the Rocky Mountains is forced up their slopes, expanding and cooling adiabatically until its vapor condenses into towering storms, as at Big Thompson in 1976. [Sketch: US map with three hotspots and their triggers.]",
        simple: "Storms need wet, warm air and a push upward. Florida has warm sea water all around, Texas has a big step in the land, and Colorado has mountains that shove air up into the sky." },
      { label: "b", pts: 9,
        prompt: "Step by step, explain how a rotating tornado forms from a thunderstorm on a day with strong wind shear (sketches are likely to be helpful). Explain why it spins faster as it narrows, and why meteorologists rule out the Coriolis effect as the source of its spin. [9 points]",
        rubric: [
          {pts: 2, text: "Wind shear (speed/direction changing with height) rolls air near the ground into a horizontal spinning tube", kw: ["shear","horizontal","tube","roll"]},
          {pts: 2, text: "The thunderstorm's updraft tilts the tube upright into a vertical rotating column", kw: ["updraft","tilt","vertical"]},
          {pts: 2, text: "Air drawn into the low pressure at the base narrows the column, which spins faster: figure-skater effect, conservation of angular momentum", kw: ["skater","angular momentum","narrow","faster"]},
          {pts: 1, text: "Shear tilts the storm so tornadoes form on its back side, away from the rain and downdraft", kw: ["back side","tilt","downdraft"]},
          {pts: 2, text: "Not Coriolis: a tornado is far too small and short-lived; Coriolis matters only over large distances and long times", kw: ["too small","short","coriolis","scale"]}
        ],
        model: "A tornado's spin comes from wind shear, not Earth's rotation. (1) On a strongly sheared day, wind near the ground is slower or blows a different direction than wind higher up, so the air between rolls into a horizontal spinning tube. (2) A strong thunderstorm updraft lifts the middle of that tube and tilts it upright, making a vertical rotating column. (3) The column draws air into the low pressure at its base and stretches into a narrow funnel. (4) As the radius shrinks, the rotation speeds up, like a figure skater pulling in her arms: conservation of angular momentum. Shear also tilts the storm so the rain and downdraft fall ahead, leaving a strong updraft on the back side where tornadoes form. Coriolis is ruled out because a tornado is only tens to hundreds of meters wide and lasts minutes; Coriolis matters only for 1000-km systems like hurricanes. [Sketch: horizontal tube, tilted up by updraft, narrowing funnel.]",
        simple: "Different winds at different heights roll the air into a sideways tube, and a storm's updraft stands it up. As it squeezes skinny, it spins faster and faster, like a skater pulling in her arms." },
      { label: "c", pts: 8,
        prompt: "(i) Which type of weather kills the most Americans on average, and why is that surprising given how little visible damage it does? (ii) Using the reading on India's 2022 heat wave, explain how heat kills and who is most vulnerable. (iii) Which weather type was deadliest in 2025, and what kind of flood causes most flood deaths? [8 points]",
        rubric: [
          {pts: 2, text: "Heat is the deadliest over 10- and 30-year averages, despite leaving no visible destruction, and it is becoming more common with climate change", kw: ["heat","deadliest","average","increas"]},
          {pts: 2, text: "Body cools by evaporating sweat (latent heat); heat + humidity overwhelms this → heatstroke (fatal in up to two-thirds of cases); hot nights give no recovery", kw: ["sweat","humid","heatstroke","night"]},
          {pts: 2, text: "Most vulnerable: the poor, outdoor workers and people without AC (only 8% of Indians have AC; about half work outdoors)", kw: ["poor","outdoor","ac","air-condition"]},
          {pts: 2, text: "2025: floods were deadliest (Texas Guadalupe flood, July 2025); most flood deaths come from flash floods, about half in vehicles", kw: ["flood","2025","flash","texas"]}
        ],
        model: "Heat is the deadliest weather hazard in the US over 10- and 30-year averages, which surprises people because heat waves leave no wrecked buildings; it is quiet, and it is getting more common with climate change. (1) The body cools itself by sweating: evaporating sweat absorbs latent heat from the skin. (2) When heat combines with high humidity, sweat can't evaporate, body temperature climbs, and heatstroke follows, fatal in up to two-thirds of cases; hot nights are especially dangerous because the body never recovers. (3) In India's 2022 heat wave (Delhi reached 121 °F), the poor were hit hardest: only 8% of Indians have air conditioning and about half work outdoors, so they cannot escape the heat. (4) In 2025, floods were the deadliest US weather disaster because of the July 2025 Texas flood, and most flood deaths come from flash floods, about half of them in vehicles.",
        simple: "Heat waves kill the most people, even though nothing gets knocked down, because bodies can't cool off when it's hot and sticky. People who are poor or work outside get hit worst." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 8,
        prompt: "(i) Sunlight in the North Atlantic peaks at the June solstice, but the hurricane season peaks in August–October. Explain why. (ii) What can forecasters predict well about a hurricane, and what remains hard? (iii) How do the Atlantic Multidecadal Oscillation and El Niño affect how active a season is? [8 points]",
        rubric: [
          {pts: 3, text: "Water's high heat capacity means the ocean takes all summer to warm above ~80 °F (26.5-27 °C), the threshold hurricanes need, and stays warm into fall", kw: ["heat capacity","ocean","80","warm"]},
          {pts: 2, text: "Predicted well: the track and landfall once a storm exists; hard: exactly when one forms and how fast it intensifies", kw: ["track","landfall","intensif","form"]},
          {pts: 2, text: "AMO warm phase since ~1995 → mostly active Atlantic seasons", kw: ["amo","multidecadal","1995","active"]},
          {pts: 1, text: "El Niño increases wind shear → quiet Atlantic seasons (e.g., 2026; also the exceptions 1997, 2002, 2006, 2015)", kw: ["niño","nino","shear","quiet"]}
        ],
        model: "The season lags the solstice because of the ocean's heat capacity. (1) Hurricanes need sea water warmer than ~80 °F. (2) Water stores an enormous amount of heat per degree, so the ocean takes the whole summer of sunshine to warm past that threshold, and it stays warm into the fall even as days shorten; the peak comes in August-October, not June. (3) Forecasting: once a storm exists, forecasters predict its track and landfall well, but it is still hard to predict exactly when and where a storm will form and how fast it will intensify. (4) Climate cycles set the season's background: the Atlantic Multidecadal Oscillation has been in its warm phase since ~1995, giving mostly active seasons, but El Niño years increase wind shear over the Atlantic, which tears storms apart, so the exceptions (1997, 2002, 2006, 2015) and the 2026 season, with 7 named storms and 1 hurricane, were quiet.",
        simple: "The ocean is like a giant pot of water that takes all summer to heat up, so hurricanes wait until late summer. Some decades are busier than others, and El Niño years make choppy winds that break Atlantic hurricanes." },
      { label: "b", pts: 9,
        prompt: "Climate models predict little change in how many hurricanes form in a warmer world. Explain why hurricanes are nonetheless expected to become more dangerous, addressing wind intensity, damage, rainfall and storm surge, with the reason for each. Use Hurricane Helene (2024) to illustrate one of these. [9 points]",
        rubric: [
          {pts: 2, text: "Warmer ocean → more evaporation and latent heat → more intense storms: more Cat 4-5s, peak winds up ~10% for 2 °C of warming", kw: ["warmer","intens","cat 4","10%"]},
          {pts: 2, text: "Wind damage scales as speed cubed (v³), so ~10% faster winds give ~30% more damage", kw: ["cube","v3","v³","30%"]},
          {pts: 2, text: "Rainfall up ~10-15% because warmer air holds more water vapor", kw: ["rain","holds more","vapor","15"]},
          {pts: 2, text: "Sea-level rise raises the base level for storm surge, making surge worse regardless of the storm", kw: ["sea level","surge","higher"]},
          {pts: 1, text: "Helene: catastrophic rain flooding far inland in Appalachia ('climate haven' myth), 230+ dead", kw: ["helene","appalachia","inland","haven"]}
        ],
        model: "Warming may not change how many hurricanes form, but it makes the ones that do form more destructive. (1) Intensity: warmer sea water evaporates more readily and supplies more latent heat, so more storms reach Category 4-5, with peak winds up ~10% for 2 °C of warming. (2) Damage: wind damage scales with speed cubed (v³), so ~10% faster winds mean ~30% more damage. (3) Rainfall: warmer air holds more water vapor (higher vapor pressure), so hurricanes drop ~10-15% more rain. (4) Surge: rising sea level raises the starting level for every storm surge, so the same storm floods more coastline. Helene in 2024 shows the rainfall danger: it dumped ~40 trillion gallons east of the Mississippi and caused catastrophic flooding and landslides in the mountains of western North Carolina, far from any storm surge, killing 230+ and exposing the 'climate haven' myth.",
        simple: "Warmer oceans are extra fuel, so hurricanes get stronger and rainier, and higher seas let the storm push water farther onto land. Helene showed even mountains far from the beach can get wrecked by the rain." },
      { label: "c", pts: 8,
        prompt: "(i) What is La Niña, and how does it compare with the normal state and with El Niño? How often does El Niño occur and how long does it last? (ii) Where does the name 'El Niño' come from? (iii) What is notable about the 2026 'super El Niño,' and what does research at Yale suggest about El Niño in a warming climate, and on what evidence? [8 points]",
        rubric: [
          {pts: 2, text: "La Niña = the 'opposite' of El Niño: the normal pattern but stronger (stronger trades, colder east Pacific); 2025 was a weak La Niña", kw: ["niña","nina","stronger","colder"]},
          {pts: 1, text: "El Niño recurs every 2-7 years, lasts 6-18 months, ≥0.5 °C warming of the east-central Pacific", kw: ["2-7","0.5","18","years"]},
          {pts: 2, text: "Name: Spanish for 'the boy' (Christ child); South American fishermen named it because it peaks around Christmas", kw: ["christ","christmas","boy","fisherm"]},
          {pts: 2, text: "2026: fastest-developing on record and on track to be the strongest ever (quiet Atlantic, Hawaii hit)", kw: ["2026","strongest","super","fastest"]},
          {pts: 1, text: "El Niño likely strengthening with warming: models and coral records; the five strongest events all in the last ~40 years (Fedorov, Yale)", kw: ["fedorov","coral","stronger","model"]}
        ],
        model: "(1) Normally, easterly trade winds pile warm water in the western Pacific and cold water upwells off Peru. El Niño is when the trades weaken and the warm water sloshes east, every 2-7 years for 6-18 months, warming the east-central Pacific by at least 0.5 °C. La Niña is the 'opposite': the normal pattern but stronger, with stronger trades and an even colder east Pacific. (2) 'El Niño' is Spanish for 'the boy,' the Christ child; South American fishermen named it because the warm water peaks around Christmas. (3) The 2026 super El Niño is the fastest-developing on record and on track to be the strongest ever, peaking now and lasting into 2027. (4) Work by Alexey Fedorov at Yale suggests El Niño is likely getting stronger with warming: climate models agree, the five strongest events since 1900 all came in the last ~40 years, and ~1,000-year coral records show recent swings are larger.",
        simple: "La Niña is the normal Pacific pattern turned up extra strong, and El Niño is the wind getting tired. Fishermen named El Niño after baby Jesus because it shows up around Christmas, and this year's is a record-breaker." }
    ]}
  ]
});

window.EXAMS.push({
  id: "e5", title: "Practice Exam 5",
  focus: "Mixed final rehearsal: the three things Prof. Long promised to test (Hadley diagram, hurricane spin, ice–albedo), plus human vulnerability, storm power and floods.",
  questions: [
    { title: "1. Earth's climate and feedbacks", area: "climate", parts: [
      { label: "a", pts: 8,
        prompt: "Suppose, with no humans around, a long burst of volcanic activity doubled the CO₂ in Earth's atmosphere. (i) Describe how the plate tectonic carbon cycle would respond and why that makes it a negative feedback. (ii) What would happen in the opposite case, if CO₂ dropped? (iii) About how long would the recovery take? (bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "More CO₂ → greenhouse warming → more evaporation and rain, faster reactions → faster silicate weathering", kw: ["warm","rain","weather","faster"]},
          {pts: 2, text: "Weathering products carried by rivers to the ocean become limestone, drawing CO₂ down toward its starting level", kw: ["limestone","river","ocean","draw"]},
          {pts: 2, text: "If CO₂ drops: cooler, less rain, weathering slows, but volcanoes keep outgassing, so CO₂ builds back up; both directions damped = negative feedback", kw: ["volcan","slow","negative","damp"]},
          {pts: 2, text: "Timescale: millions to tens of millions of years (10-100 Myr)", kw: ["million","myr","slow"]}
        ],
        model: "The carbon cycle would push CO₂ back down, which is what makes it a negative feedback: it damps changes in either direction. (1) Doubled CO₂ strengthens the greenhouse effect and warms the climate. (2) A warmer climate evaporates more water, so it rains more, and the weathering reactions run faster. (3) Rain carrying dissolved CO₂ weathers more silicate rock; rivers carry the products to the ocean, where organisms turn them into limestone, locking the extra carbon away until CO₂ returns toward its old level. (4) If CO₂ dropped instead, the cooler, drier climate would slow weathering, but subduction-zone volcanoes keep outgassing CO₂ regardless, so CO₂ would build back up. Either way the change is pushed back, a negative feedback. But this thermostat is slow, working over millions to tens of millions of years (10-100 Myr), so it cannot offset rapid change.",
        simple: "If volcanoes add extra carbon dioxide, Earth warms, it rains more, and the rain locks the carbon into rocks until things settle back. It's a great thermostat, just a super slow one." },
      { label: "b", pts: 9,
        prompt: "Explain to a friend how the ice–albedo feedback could turn a small cooling into a planet-wide freeze, using Snowball Earth as your example. Is it positive or negative? Then explain why Earth did not stay frozen forever, and name the feedback that rescued it. (~4-5 bullets; a sketch of the loop helps) [9 points]",
        rubric: [
          {pts: 2, text: "Albedo = fraction of sunlight reflected; ice near 1, ocean and land much darker (Earth ~0.3)", kw: ["albedo","reflect","bright","dark"]},
          {pts: 2, text: "Cooling → more ice → higher albedo → less sunlight absorbed → more cooling → more ice", kw: ["more ice","cool","absorb","reflect"]},
          {pts: 1, text: "It is a positive feedback because it amplifies the original change", kw: ["positive","amplif"]},
          {pts: 2, text: "Snowball: Rodinia near the equator weathered fast and cooled the climate; the ice–albedo feedback ran away until ice reached the equator", kw: ["rodinia","equator","runaway","snowball"]},
          {pts: 2, text: "Escape: ice-covered land stopped weathering while volcanoes kept adding CO₂ until greenhouse warming melted the ice: the negative plate tectonic carbon cycle", kw: ["volcan","negative","weathering","melt"]}
        ],
        model: "The ice–albedo feedback is positive: it amplifies a change. (1) Albedo is the fraction of sunlight a surface reflects; ice is near 1, while ocean and land are much darker (Earth averages ~0.3). (2) If Earth cools a little, more ice forms; the bright ice reflects more sunlight, so less is absorbed, Earth cools more, and even more ice forms. (3) In Snowball Earth (~700-600 Ma), the supercontinent Rodinia sat near the equator, where heavy rain weathered rock fast and pulled down CO₂, starting the cooling; with no high-latitude land for ice to shut weathering off, the ice–albedo loop ran away until ice reached the equator. (4) Earth escaped because ice covering the land stopped weathering, while plates and volcanoes kept releasing CO₂. Over millions of years CO₂ built up until greenhouse warming melted the ice. The negative feedback, the plate tectonic carbon cycle, rescued it; cap carbonates record the recovery.",
        simple: "Ice is shiny, so more ice bounces away more sunshine, which makes more ice, until the whole Earth froze. Volcanoes kept puffing out carbon dioxide under the ice until the blanket got warm enough to melt it." },
      { label: "c", pts: 8,
        prompt: "(i) What is the Keeling Curve, and what does it show? (ii) Why do scientists conclude that most recent warming is human-caused rather than due to the Sun or Earth's orbit? (iii) Khullar's reading on India's 2022 heat wave argues heat is a public-health disaster and a climate-justice issue. Explain both points. [8 points]",
        rubric: [
          {pts: 2, text: "Keeling Curve: CO₂ measured at Mauna Loa since 1958, rising every year with a small seasonal wiggle (~335 ppm in 1978 to ~426 ppm now)", kw: ["keeling","mauna loa","1958","ppm"]},
          {pts: 2, text: "Natural causes explain only ~0.2 °C of 20th-century warming (orbit slightly cooling); the rise matches fossil-fuel burning (~82% of energy), predicted by Arrhenius in 1895", kw: ["0.2","fossil","orbit","arrhenius"]},
          {pts: 2, text: "Public health: heat plus humidity defeats sweating → heatstroke; deadliest disaster; warming made this heat wave ~30× more likely", kw: ["humid","heatstroke","30","deadliest"]},
          {pts: 2, text: "Justice: India has ~1 in 6 people on Earth but emitted just over 3% of greenhouse gases, and the poor (8% have AC, half work outdoors) suffer most", kw: ["1 in 6","3%","poor","justice"]}
        ],
        model: "(1) The Keeling Curve is the record of atmospheric CO₂ measured at Mauna Loa since 1958. It rises every single year, with a small seasonal wiggle, from ~335 ppm in 1978 to ~426 ppm today. (2) Natural causes explain only ~0.2 °C of 20th-century warming: the Sun brightened slightly and orbital changes actually caused slight cooling. Warming since 1976 has been about twice the early-century amount and tracks the CO₂ from fossil fuels, which supply ~82% of world energy, as Arrhenius predicted in 1895. (3) Public health: heat plus humidity stops sweat from cooling the body, causing heatstroke, and heat is the deadliest disaster; India's 2022 heat wave was made ~30× more likely by warming. (4) Climate justice: India holds about 1 in 6 people on Earth but has emitted just over 3% of greenhouse gases, yet its poor (only 8% have AC, about half work outdoors) bear the worst of the heat.",
        simple: "Scientists have measured carbon dioxide on a Hawaiian mountain since 1958, and it goes up every year as we burn fuel. The people suffering most from heat waves, like poor workers in India, are the ones who caused the least of it." }
    ]},
    { title: "2. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 10,
        prompt: "Prof. Long said the Hadley circulation diagram is 'going to show up on a midterm.' (i) Draw a cross-section of one hemisphere from the equator to the pole showing all three cells, arrows for air motion, and where air rises and sinks. (ii) Explain why the poleward-moving air in the Hadley cell sinks near 30° instead of reaching the pole, and why the Ferrel cell is called 'indirect.' (iii) Would a planet spinning much faster have more or fewer cells? Why? (sketch required) [10 points]",
        rubric: [
          {pts: 2, text: "Sketch: Hadley 0-30°, Ferrel 30-60°, Polar 60-90°, rising at 0° and 60°, sinking at 30° and 90°, arrows looping correctly", kw: ["hadley","ferrel","polar","30","60"]},
          {pts: 2, text: "Warm air rises at the equator and flows poleward aloft (poleward heat transport)", kw: ["equator","rise","poleward","aloft"]},
          {pts: 2, text: "Coriolis deflects that flow right (east), so it cools and loses buoyancy before reaching the pole and sinks near 30°", kw: ["coriolis","right","cool","sink"]},
          {pts: 2, text: "Hadley and Polar cells are thermally direct (buoyancy-driven); the Ferrel cell is indirect, turned like a gear between them", kw: ["direct","indirect","gear","buoyan"]},
          {pts: 2, text: "Faster spin → stronger Coriolis → narrower Hadley cells and more cells per hemisphere (like Jupiter)", kw: ["faster","more","narrow","jupiter"]}
        ],
        model: "Earth has three cells per hemisphere. (1) The equator is hottest, so warm, buoyant air rises there and flows poleward high in the atmosphere, carrying heat toward the pole. (2) Coriolis deflects that poleward flow to the right (east in the NH), so it curves so far that it cools and loses buoyancy long before reaching the pole, and sinks near 30°. That loop is the Hadley cell, driven directly by buoyancy. (3) At the pole, cold, dense air sinks and flows equatorward, warming and rising near 60°: the Polar cell, also direct. (4) Between them, the Ferrel cell (30-60°) is dragged around like a gear, so it is indirect. (5) A faster-spinning planet has stronger Coriolis, so air is turned aside sooner: narrower Hadley cells and more cells per hemisphere, like Jupiter's many bands. [Sketch: three loops; up at 0° and 60°, down at 30° and 90°.]",
        simple: "Hot air rises at the equator and heads for the pole, but Earth's spin bends it until it gives up and sinks at 30°. That makes three spinning loops like gears, and a faster planet would have even more loops." },
      { label: "b", pts: 8,
        prompt: "A sailing ship in the 1700s could ride one set of winds from Europe toward the Caribbean and another set back home. Using the global circulation, explain which prevailing winds it would use each way and how each wind gets its direction. How does the same pattern explain why New Haven's weather usually arrives from the west? [8 points]",
        rubric: [
          {pts: 2, text: "Outbound: trade winds (0-30°), the Hadley cell's surface flow toward the equator, deflected right, blowing from the northeast toward the west", kw: ["trade","northeast","equator","west"]},
          {pts: 2, text: "Return: westerlies (30-60°), the Ferrel cell's surface flow toward the pole, deflected right, blowing toward the east", kw: ["westerl","ferrel","east","pole"]},
          {pts: 1, text: "Coriolis deflects moving air right in the Northern Hemisphere", kw: ["coriolis","right","deflect"]},
          {pts: 1, text: "Winds are named for where they come from (a westerly blows from the west)", kw: ["named","come from","from the west"]},
          {pts: 2, text: "New Haven (~41° N) lies in the westerlies, so weather systems move west to east (Chicago today, New Haven tomorrow)", kw: ["new haven","west to east","chicago","westerl"]}
        ],
        model: "The ship rides the bottom branches of two different cells, each bent by Coriolis. (1) Outbound, it sails south to the trade-wind belt (0-30°). There the Hadley cell's surface air flows back toward the equator; Coriolis deflects it to the right, so it blows from the northeast toward the southwest, carrying the ship west toward the Caribbean. (2) Homebound, it sails north into the westerlies (30-60°). There the Ferrel cell's surface air flows toward the pole; deflected to the right, it blows from the west toward the east, carrying the ship back to Europe. Winds are named for where they come from, so a westerly blows from the west. (3) New Haven at ~41° N sits in the same westerly belt, so storms and weather systems are carried from west to east across the US: rain in Chicago today, New Haven tomorrow. [Sketch: Atlantic with NE trades low and westerlies higher.]",
        simple: "Near the equator the wind blows toward the west, so ships rode it to the Caribbean. Farther north it blows toward the east, which carried them home and also carries our weather from Chicago to here." },
      { label: "c", pts: 7,
        prompt: "Air that sinks over the Sahara arrives at the ground hot and dry, while air pushed up the slopes of the Rockies forms clouds. Using adiabatic expansion and compression, explain both. (~3-4 sentences) [7 points]",
        rubric: [
          {pts: 2, text: "Rising air moves to lower pressure, expands, does work and cools (~10 °C/km dry); 'adiabatic' = no time to exchange heat", kw: ["expand","lower pressure","cool","adiabatic"]},
          {pts: 2, text: "Over the Rockies the cooling air can hold less vapor, so it condenses into clouds (releasing latent heat)", kw: ["condens","cloud","hold less","latent"]},
          {pts: 2, text: "Sinking air over the Sahara (Hadley descent near 30°) is compressed and warms adiabatically", kw: ["sink","compress","warm","30"]},
          {pts: 1, text: "Warming air can hold more vapor, so clouds evaporate and the air is dry (and it already rained out at the ITCZ)", kw: ["dry","evaporat","holds more","itcz"]}
        ],
        model: "Both come from adiabatic temperature change: air that changes pressure faster than it can trade heat with its surroundings. (1) Air forced up the Rockies moves into lower pressure, expands and does work pushing the surrounding air aside, paying with its own heat, so it cools ~10 °C per km. (2) Cooler air can hold less water vapor, so the vapor condenses into clouds, releasing latent heat that can keep it rising into storms. (3) Over the Sahara, near 30° N, the Hadley cell's air sinks; it moves into higher pressure, is compressed, and work done on it warms it at the same rate. (4) Warming air can hold more vapor, so any droplets evaporate and no clouds form; this air also lost its water rising at the ITCZ. The ground gets hot, dry, cloudless air. [Sketch: parcel rising and cooling over a mountain; parcel sinking and warming over a desert.]",
        simple: "Air pushed up a mountain puffs out and gets cold, so its water turns into clouds. Air dropping onto the desert gets squished and hot, so any clouds dry right up." }
    ]},
    { title: "3. Storms and tornadoes", area: "storms", parts: [
      { label: "a", pts: 9,
        prompt: "A cold front sweeps east across Kansas into warm, humid air on a spring afternoon, and a line of thunderstorms erupts along it. Explain why the front triggers storms there, then trace what happens to a rising parcel of the humid air until it becomes a towering cloud. Name one other trigger that can start thunderstorms. (bullet points; a sketch is helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Ingredients: warm, humid, unstable air near the surface", kw: ["warm","humid","moist","unstable"]},
          {pts: 2, text: "Trigger: the cold front's dense air wedges under the warm air along a steep boundary and shoves it sharply upward", kw: ["cold front","wedge","steep","shove"]},
          {pts: 2, text: "The rising air expands and cools adiabatically, and its vapor condenses into cloud", kw: ["expand","adiabatic","cool","condens"]},
          {pts: 2, text: "Condensation releases latent heat, keeping the parcel warmer and less dense than its surroundings, so it rises faster and draws in more moist air (positive feedback)", kw: ["latent","less dense","feedback","faster"]},
          {pts: 1, text: "Other triggers: strong afternoon surface heating, or air forced up mountains", kw: ["heating","mountain","afternoon","rockies"]}
        ],
        model: "Thunderstorms need warm, humid, unstable air plus a trigger that forces it upward. (1) Ahead of the front the air is warm and humid. (2) The cold front's dense air hugs the ground with a steep boundary, wedging under the warm air and shoving it sharply upward, so the trigger is concentrated along a narrow line. (3) The lifted air moves into lower pressure, expands and cools adiabatically; its vapor condenses into cloud. (4) Condensation releases latent heat (~2.5 million J/kg), which offsets part of the cooling, so the parcel stays warmer and less dense than its surroundings and keeps accelerating upward. (5) Faster rising pulls in more warm, moist air at the base, a positive feedback (boosted upwelling) that builds a cloud many kilometers tall. Other triggers: strong afternoon heating of the ground (Florida) or air forced up mountains (the Rockies). [Sketch: cold wedge lifting warm air into a tall cloud.]",
        simple: "Cold, heavy air shoves warm, wet air straight up like a bulldozer. As the wet air rises it makes cloud drops that give off heat, so it rockets up even faster into a thunderstorm." },
      { label: "b", pts: 8,
        prompt: "A classmate argues: 'Tornadoes are the most destructive storms, so they must be more powerful than thunderstorms.' Evaluate this claim using the comparison from Homework 7. Explain the energy source of each, which is more powerful and by roughly how much, and what actually makes tornadoes so destructive. (no math needed) [8 points]",
        rubric: [
          {pts: 2, text: "Thunderstorm energy: latent heat released by condensation as huge amounts of vapor become rain", kw: ["latent","condens","rain"]},
          {pts: 2, text: "Tornado energy: kinetic energy of air pulled into the vortex and accelerated to ~200 mph", kw: ["kinetic","wind","speed","motion"]},
          {pts: 2, text: "Claim is wrong on total power: the thunderstorm is thousands of times more powerful (numbers not required)", kw: ["trillion","billion","1000","13"]},
          {pts: 2, text: "Tornado's destructiveness comes from concentrating its power on a tiny footprint, so power per unit area is far higher", kw: ["area","concentrat","tiny","per"]}
        ],
        model: "The claim confuses destructiveness with power. (1) A thunderstorm runs on latent heat: water vapor condenses and falls as rain over an area tens of miles across, releasing about 9 × 10¹² W (tens of trillions of watts). (2) A tornado runs on the kinetic energy of air drawn into its vortex and accelerated to ~200 mph, about 3 × 10⁹ W (a billion watts). (3) So the thunderstorm is roughly a thousand or more times more powerful in total. (4) What makes a tornado destructive is concentration: its power is delivered through a footprint only ~10 m in radius at the base, while the thunderstorm's power is spread over thousands of square kilometers. Power per unit area under a tornado is therefore far larger, enough to rip roofs off and turn debris into missiles. The thunderstorm is the bigger engine; the tornado is the sharper blade.",
        simple: "A thunderstorm has way more total energy, but it spreads it over a huge area like a big gentle rain. A tornado squeezes its smaller energy into one tiny spot, like a magnifying glass on a sunny day." },
      { label: "c", pts: 8,
        prompt: "In September 2013, a stalled front fed by Pacific moisture dropped ~20 inches of rain near Boulder, Colorado, and in 1976 the Big Thompson flood killed about 145 people. (i) Explain how mountainous terrain turns heavy rain into a flash flood. (ii) Why are flash floods hard to predict? (iii) Why do so many victims die in cars, and what is the safety rule? [8 points]",
        rubric: [
          {pts: 2, text: "A stalled or intense storm dumps huge rain over a small area in a short time", kw: ["stall","intense","short","rain"]},
          {pts: 2, text: "Steep slopes and narrow canyons funnel runoff into streams, forming a sudden wall of water (~20 ft at Big Thompson)", kw: ["canyon","steep","funnel","wall"]},
          {pts: 1, text: "Hard to predict exactly which valley a storm will drench and how much rain will fall there", kw: ["predict","where","exact","which"]},
          {pts: 2, text: "About half of flash-flood deaths are vehicle-related: ~1 ft of moving water pushes hard on a car, ~2 ft floats it; roads run along the river", kw: ["car","vehicle","float","road"]},
          {pts: 1, text: "Rule: never drive into flood water; abandon the car and climb to high ground (Big Thompson survivors did)", kw: ["high ground","abandon","never drive"]}
        ],
        model: "Mountains turn heavy rain into a flash flood by concentrating it. (1) A stalled front or thunderstorm keeps dumping rain on the same small area: ~20 inches near Boulder in 2013, ~8 inches in an hour at Big Thompson in 1976. (2) Steep slopes shed the water instead of soaking it up, and narrow canyons funnel it into one channel, so the river rises in minutes as a wall of water, ~20 ft at Big Thompson. (3) They are hard to predict because forecasters can say heavy storms are likely, but not exactly which valley a single storm will drench. (4) Roads follow the canyon bottom next to the river, so people are caught driving; about half of flash-flood deaths are in vehicles, because ~1 ft of moving water pushes ~500 lb on a car and ~2 ft floats most cars. Big Thompson survivors abandoned their cars and climbed. Rule: never drive into flood water.",
        simple: "Mountains act like a funnel, pouring all the rain from a big storm into one skinny canyon at once. Cars float in just a couple feet of water, so get out and climb up high." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 10,
        prompt: "In class, Prof. Long had students act out a 'human hurricane' because she said she would ask this on the midterm. Explain why hurricanes rotate counterclockwise in the Northern Hemisphere. Your diagram should show air flowing toward the center and how each stream is deflected. Also explain why the arrows on such a diagram can look like they are turning left, even though Coriolis deflects to the right. (sketch required) [10 points]",
        rubric: [
          {pts: 2, text: "A hurricane has a pressure low at its center; air flows from high to low pressure, inward from all sides", kw: ["low pressure","inward","high to low","center"]},
          {pts: 2, text: "Coriolis (reference-frame effect of Earth's counterclockwise rotation seen from above the N pole) deflects moving air to the right in the NH", kw: ["coriolis","right","rotat","frame"]},
          {pts: 3, text: "Each inflowing stream turns to its own right (from N → west, E → north, S → east, W → south), misses the center, and together they circle counterclockwise", kw: ["counterclockwise","each","deflect","miss"]},
          {pts: 2, text: "Each arrow turns right relative to its own direction of travel; seen from above, the resulting circulation around the center is counterclockwise, which looks like a left turn", kw: ["own","direction of travel","relative","look"]},
          {pts: 1, text: "Southern Hemisphere: deflection is left, so cyclones spin clockwise", kw: ["southern","left","clockwise"]}
        ],
        model: "Hurricanes spin counterclockwise in the Northern Hemisphere because Coriolis deflects the air flowing into the low. (1) A hurricane's center is a deep pressure low, and air flows from high to low pressure, so it is drawn inward from all sides. (2) Earth rotates counterclockwise seen from above the North Pole, so from our rotating frame every moving parcel is deflected to its own right. (3) Air coming from the north is turned west, from the east turned north, from the south turned east, from the west turned south. Each stream misses the center and swings around it, so together they circle counterclockwise. (4) The confusion: each arrow turns right relative to its own direction of travel, but the pattern they make around the center, viewed from above, is counterclockwise, which looks like circling left. In the Southern Hemisphere air is deflected left, so cyclones spin clockwise. [Sketch: L, four inward arrows each hooking right, CCW circle.]",
        simple: "Imagine kids running toward a center point from all sides, but each one keeps veering to their own right. They all miss the middle and end up running around it counterclockwise, and that's a hurricane." },
      { label: "b", pts: 8,
        prompt: "Hurricane Katrina (2005) killed ~1,800 people, while the 1970 Bhola cyclone in Bangladesh killed ~400,000. Neither death toll is explained by wind speed alone. Explain the factors that made each so deadly, emphasizing storm surge, geography, infrastructure and people's ability to evacuate. [8 points]",
        rubric: [
          {pts: 2, text: "Katrina: rapidly intensified to Cat 5 over the warm Gulf; landfall as Cat 4 just east of New Orleans, putting the city in the stronger right side", kw: ["cat 5","gulf","east of new orleans","right"]},
          {pts: 2, text: "New Orleans is a bowl below sea level ringed by levees; storm surge breached the levees and ~80% of the city flooded, up to 25 ft", kw: ["below sea level","levee","80%","surge"]},
          {pts: 1, text: "Many residents lacked the means to evacuate; government response widely criticized", kw: ["evacuat","means","response","poor"]},
          {pts: 2, text: "Bangladesh: the Bay of Bengal funnels surge (~7 m in 1970) into low-lying, densely populated land with weaker infrastructure", kw: ["bay of bengal","funnel","low-lying","dense"]},
          {pts: 1, text: "Indian Ocean cyclones are only ~11% of the total but deadliest: geography and people, not stronger physics", kw: ["11%","geograph","people","not stronger"]}
        ],
        model: "Both disasters were driven by storm surge meeting vulnerable places and people. Katrina: (1) it rapidly intensified over the very warm Gulf to Cat 5 (175 mph), then made landfall as a Cat 4 just east of New Orleans, putting the city on the stronger right side. (2) New Orleans is a bowl below sea level ringed by levees; the surge breached the levees and ~80% of the city flooded, up to 25 ft deep. (3) Many residents lacked the money or cars to evacuate, and the federal, state and local response was widely criticized: ~1,800 deaths and >$100 billion in damage. Bangladesh: (4) the funnel-shaped Bay of Bengal piles surge (~7 m in 1970) onto a low-lying delta that is densely populated, with weaker infrastructure, so the water runs far inland. Indian Ocean cyclones are only ~11% of tropical cyclones but the deadliest because of geography and people, not stronger physics.",
        simple: "Katrina's ocean surge broke the walls protecting a city that sits below sea level, and many people had no way to leave. In Bangladesh the bay acts like a funnel that pushes the sea onto flat land packed with people." },
      { label: "c", pts: 7,
        prompt: "(i) A homeowner says, 'We just had the 100-year flood, so we're safe for a century.' Explain what a 100-year flood really means and correct them. (ii) How does a flash flood differ from a river flood? (iii) Helene (2024) devastated western North Carolina, far from the coast. Explain how a hurricane can do this, and what the reading 'After the Deluge' concluded about 'climate havens.' [7 points]",
        rubric: [
          {pts: 2, text: "100-year flood = 1% chance of occurring in any given year (a probability, not a schedule); two can happen in consecutive years; a 10,000-year flood is 10⁻⁴ per year", kw: ["1%","chance","any year","probab"]},
          {pts: 2, text: "Flash flood: one intense storm, rises in minutes to hours in steep terrain; river flood: prolonged rain or snowmelt over a big basin, rises over days and can last weeks", kw: ["minutes","days","basin","intense"]},
          {pts: 2, text: "Helene: the hurricane's rain (not surge) caused catastrophic flooding and landslides in the mountains, ~40 trillion gallons, 230+ dead, no evacuations ordered", kw: ["rain","inland","landslide","mountain"]},
          {pts: 1, text: "Reading's point: there is no climate haven; floods once rare (100- or 1,000-year) now recur every 5-10 years; only ~4% of US homeowners have flood insurance", kw: ["haven","4%","insurance","5-10"]}
        ],
        model: "(1) A '100-year flood' is a flood with a 1% chance of happening in any given year. It is a probability, not a schedule: having one this year doesn't lower next year's odds, so two can happen back to back (Houston had a 500-year flood in 2015, then more extreme floods in 2016 and Harvey in 2017). (2) A flash flood comes from one intense storm and rises in minutes to hours, channeled by steep terrain; a river flood comes from prolonged rain or snowmelt over a large basin and rises over days. (3) Helene did its damage far inland through rain, not storm surge: ~40 trillion gallons fell east of the Mississippi, causing flooding and landslides in the mountains; no evacuations were ordered and 230+ died. (4) Martell and Vernon conclude there is no 'climate haven': once-in-100- or 1,000-year floods now come every 5-10 years, and only ~4% of US homeowners have flood insurance.",
        simple: "A '100-year flood' just means a 1-in-100 chance each year, like rolling dice, so it can happen two years in a row. Hurricanes can wreck mountains far from the beach just by dumping enormous rain." }
    ]}
  ]
});
