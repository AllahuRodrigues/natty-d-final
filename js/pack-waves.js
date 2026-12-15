/* Units 15 & 16: Waves & tsunami (Lecture 28, Nov 16) and Landslides & mass wasting (Lecture 29, Nov 20).
   Self-contained pack: UNITS, CONCEPTS, THINK, MEMORY, EASY, GRILL, PRETEST, CARDS, MCQ, DIAGRAMS, GLOSSARY, MUSTKNOW.
   Sources: final exam study guide (pp. 13-14), Lect28/Lect29 slides + key points, HW8 + solutions,
   Nov 16 and Nov 20 lecture transcripts, Dec 12 final review session (transcript + handwritten notes),
   readings: Komatsu "After the Tsunami" and Jarvis "Collapse: The Oso Mudslide". */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {}; W.EASY = W.EASY || {};
  if (W.PACK_WAVES_IDS) return; // already loaded

  /* ================= UNITS ================= */
  if (!W.UNITS.some((u) => u[0] === "15")) W.UNITS.push(["15", "Waves & tsunami"]);
  if (!W.UNITS.some((u) => u[0] === "16")) W.UNITS.push(["16", "Landslides & mass wasting"]);

  /* ================= CONCEPTS ================= */
  const NEW = [
    {id:"oceanwaves",u:"15",title:"Ocean waves: how they form, move and grow",
     teach:["An ocean wave starts when water gets pushed <b>up</b>. <b>Gravity</b> pulls the mound back down, it overshoots into a dip, bounces back up, and so on. Gravity is the <b>restoring force</b>.",
      "Each falling mound shoves the water next to it up, making a new mound. That's how the wave <b>travels sideways</b>. Most waves are made by <b>wind</b>; earthquakes and landslides can also push water up.",
      "Describe any wave with its <b>height (amplitude)</b>, <b>wavelength</b> (crest to crest), <b>period</b> (seconds between crests) and <b>speed = wavelength ÷ period</b>. Same words we used for seismic waves!",
      "The water itself mostly goes <b>around in little circles</b>, not toward the beach. The circles shrink as you go down and die out about <b>half a wavelength</b> deep.",
      "<b>Deep-water wave</b>: wavelength smaller than the water depth, so the bottom never feels it (wind waves). <b>Shallow-water wave</b>: wavelength bigger than the depth, so it drags on the bottom (tsunamis). It's about depth <b>compared with wavelength</b>.",
      "Wind waves start as tiny ripples; a bigger ripple gives the wind more to push on, so it grows. Size depends on <b>wind speed, duration and fetch</b>. When wave sets overlap crest-on-crest (<b>constructive interference</b>) they can stack into a giant <b>rogue wave</b>."],
     ask:"What are ocean waves and what causes them? Describe their characteristics and particle motion, explain the difference between deep-water and shallow-water waves, and explain what controls the size of wind-driven waves and how rogue waves form.",
     must:["Surface waves with gravity as the restoring force; caused by vertical displacements of water (earthquakes, landslides) or, most commonly, by wind",
      "Described by amplitude (height), wavelength, period (frequency = 1/period) and speed = wavelength ÷ period",
      "Water particles move in nearly circular (elliptical) orbits that shrink with depth and die out at about half a wavelength",
      "Deep-water waves (e.g., wind waves): wavelength < water depth, speed depends on wavelength; shallow-water waves (e.g., tsunami): wavelength > depth, speed depends on depth, v = √(gD)",
      "Wind waves grow from small ripples (more area for the wind to push); size depends on wind speed, duration and fetch; constructive interference (crest + crest) can build rogue waves, destructive interference cancels"],
     model:"Ocean waves are surface gravity waves. Water is displaced vertically, and gravity acts as the restoring force: the raised mound is pulled back down, overshoots into a depression and rebounds, and because each falling mound pushes the neighboring water up, the wave propagates horizontally. Waves are caused by vertical displacements of water (earthquakes, landslides) or, most commonly, by wind. A wave is characterized by its amplitude (height), wavelength (distance between successive crests), period (time between successive crests; frequency = 1/period) and speed (= wavelength/period). As a wave passes, water particles move in nearly circular (elliptical) orbits, forward beneath the crest and backward beneath the trough; the orbits shrink with depth and die out at about half a wavelength. In a deep-water wave the wavelength is smaller than the water depth, so the motion never reaches the bottom and the speed depends on wavelength, v = √(gL/2π); wind-driven waves are deep-water waves. In a shallow-water wave the wavelength is larger than the depth, so the orbits flatten against the seafloor and the speed depends only on depth, v = √(gD); tsunamis are shallow-water waves. Wind waves begin as small capillary ripples that give the wind more area to push on, so they grow; their size depends on wind speed, wind duration and fetch (the area over which the wind blows). Where wave trains overlap, a crest meeting a trough cancels (destructive interference) while crest meeting crest adds (constructive interference); massive constructive interference produces rogue waves (up to ~100 ft) that are very damaging to ships."},

    {id:"tsunami",u:"15",title:"Tsunamis: triggers, growth at the shore and warnings",
     teach:["A <b>tsunami</b> (Japanese for 'harbor wave') happens when a huge amount of ocean water is <b>suddenly shoved up</b>. Usually by a <b>subduction-zone earthquake</b>; also by landslides, volcanic island collapse, or (never seen by humans) an asteroid impact.",
      "At a subduction zone the plates are stuck, so the top plate gets dragged down. In the quake it <b>springs back up</b> (elastic rebound) and lifts the water above it. That's why <b>thrust (reverse) faults</b> make tsunamis and sideways <b>strike-slip</b> faults don't.",
      "Its wavelength is hundreds of km, way longer than the ocean is deep (a few km). So a tsunami is a <b>shallow-water wave</b>: its speed depends on depth, v = √(gD), about as fast as a <b>jet plane</b> in the open ocean.",
      "Out at sea it's only about <b>1 m tall</b>; a ship wouldn't notice. Near shore the water gets shallow, so the <b>front slows down</b> while the back is still fast. The water <b>bunches up</b> like cars in a pile-up, and the wave <b>steepens and grows</b> (6–15 m, up to ~30 m in narrow bays).",
      "It doesn't look like a surfing wave. It's like a super-fast <b>rising tide</b> that floods inland, then the sea <b>pulls far back</b>, then more waves come (10–60 min apart). 'Tidal wave' is the wrong name: tides have nothing to do with it.",
      "Warnings: strong or long shaking, the sea <b>drawing back</b>, a roar → go to <b>high ground</b> or upstairs in a strong building. The Pacific has <b>warning centers</b> (Hawaii and Alaska) that detect the quake and check tide gauges and seafloor pressure sensors."],
     ask:"What triggers tsunamis, and why are subduction zones the main hazard? Is a tsunami a deep-water or shallow-water wave, and why? Why is a tsunami small in the open ocean but huge at the coast, and how does it differ from a wind-driven wave? How can loss of life be reduced?",
     must:["Triggered by sudden vertical displacement of the water column: most commonly subduction-zone (megathrust) earthquakes, typically magnitude ~7.5 or greater; also landslides, volcanic eruptions/island collapse and impacts",
      "Mechanism: thrust (reverse) faulting and elastic rebound of the overriding plate lift the seafloor and the water above it; strike-slip faults have no significant vertical motion, so they rarely make tsunamis",
      "A tsunami is a shallow-water wave: its wavelength (hundreds of km) is much larger than the ocean depth (2–5 km), so its speed is v = √(gD) (~200 m/s, jet-plane speed) and its open-ocean amplitude is small (~1 m)",
      "Approaching shore, depth decreases, so the wave front slows while the rear is still fast: water bunches up, the wave steepens and its amplitude grows (largest in narrow bays and harbors)",
      "Unlike a wind wave, it arrives as rapid flooding and recession (a fast-rising 'tide'), in several waves 10–60 min apart; warning systems (seismic detection + tide gauges/pressure sensors) and moving to high ground reduce loss of life"],
     model:"A tsunami is generated by a sudden vertical displacement of the ocean's water column. The most common trigger is a large (typically magnitude ~7.5 or greater) subduction-zone earthquake on the shallow megathrust: between earthquakes the locked fault drags the overriding plate down, and during the earthquake elastic rebound makes it spring back up along a thrust (reverse) fault, uplifting the seafloor and the water above it. Strike-slip faults move horizontally, with no significant vertical motion, so they rarely cause tsunamis. Tsunamis can also be triggered by landslides, volcanic eruptions or island and shoreline collapse, and asteroid impacts. A tsunami's wavelength (hundreds of km, ~840 km) is much greater than the ocean depth (2–5 km), so it is a shallow-water wave whose speed depends on depth, v = √(gD); for D ≈ 4–5 km, v ≈ 200–224 m/s (~450–500 mph, jet-plane speed). In the open ocean its amplitude is small, about 1 m. As it approaches shore the depth decreases, so the wave front slows down while the rear is still traveling fast; the water bunches up, the wave steepens and its amplitude grows, to 6–15 m in shallow water and up to ~30 m in narrow bays, inlets and harbors (hence 'harbor wave'). Unlike a wind-driven (deep-water) wave, a tsunami does not arrive as a giant breaking wave but as a rapidly rising 'tide' that floods inland and then recedes, exposing the seafloor, in a series of waves typically 10–60 minutes apart; the volume of water matters more than the height. Tsunami warning systems (NOAA's Pacific centers in Hawaii and Alaska) detect, locate and size large earthquakes and confirm whether a wave formed using tide gauges and seafloor pressure sensors. Together with natural warnings (strong or prolonged shaking, the sea drawing back) and immediate evacuation to high ground or upper floors of well-built buildings, they can greatly reduce loss of life."},

    {id:"slopes",u:"16",title:"Slope stability and the angle of repose",
     teach:["<b>Mass wasting</b> = rock, soil, sediment, snow or ice moving <b>downhill because of gravity</b>. A landslide is one kind of mass wasting.",
      "Every slope is a <b>tug-of-war</b>: gravity pulls material downslope, and <b>friction</b> (the material's strength) holds it in place. When the pull wins, the slope <b>fails</b>, often along a weak layer like a bedding plane.",
      "Pour sand into a pile (Prof. Long did this in class with a whole bag of sand): it always makes the <b>same slope</b>. That's the <b>angle of repose</b>. Push it steeper and it just slides back down.",
      "The angle depends on the grains' size, shape and roughness, which set the <b>friction</b>: about <b>35° for fine sand, 40° for coarse sand, 45° for angular pebbles</b>. A slope steeper than its angle of repose is ready to slide.",
      "A <b>little water</b> makes sand stickier (that's why sandcastles use wet sand), but <b>a lot of water</b> kills the friction between grains, so the angle drops. That's why <b>heavy rain</b> triggers landslides.",
      "Triggers: <b>earthquake shaking</b>, <b>steepening</b> a slope (rivers cutting down, road cuts) or cutting away its base, <b>loading</b> its top, and weakening the material by <b>weathering</b>, <b>loss of vegetation</b> (fires, logging) or <b>too much water</b>."],
     ask:"What is mass wasting and what drives it? Explain slope stability, define the angle of repose (with typical values), and describe what can trigger a slope to fail.",
     must:["Mass wasting: downslope motion of rock, soil, sediment, snow or ice, driven by gravity acting on a sloping surface",
      "Slope stability is a competition between gravity (downslope pull) and the frictional/resisting forces holding the slope in place; failure occurs when the pull exceeds the resistance, often along weak surfaces (bedding planes, joints, saturated clay layers)",
      "Angle of repose: the steepest stable slope a loose granular material naturally takes (sand-pile demo); a material property set by friction (grain size, shape, roughness), ~35° fine sand to ~45° angular pebbles; slopes steeper than it are vulnerable",
      "Triggers: earthquake shaking; changing the slope angle (river incision, excavation/road cuts) or removing support at the base; loading the top of the slope",
      "Changing material strength: weathering, loss of vegetation (deforestation, wildfire) and excess precipitation; a little water strengthens sand, but a lot removes grain friction and lowers the angle of repose"],
     model:"Mass wasting is the downslope motion of rock, soil, sediment, snow or ice driven by gravity acting on a sloping surface. Slope stability is a competition between gravity, which pulls material downslope, and the frictional (resisting) forces that hold the slope in place; slope failure occurs when the downslope pull exceeds the resistance, often along weak surfaces such as bedding planes, joints or saturated sand and clay layers. The angle of repose is the steepest angle at which a loose granular material is stable, as in the class demonstration where poured sand always formed a cone with the same slope and could not be pushed steeper. It is a material property set by the friction between grains (grain size, shape and surface roughness): about 35° for fine sand, 40° for coarse sand and 45° for angular pebbles. A slope steeper than the angle of repose of its material is vulnerable to mass wasting. Failure can be triggered by earthquake shaking; by changing the slope angle, for example river incision or excavation for roads and buildings, or by removing support at its base (undercutting); by loading the top of the slope with water or materials; and by weakening the material through weathering, loss of vegetation (deforestation, wildfire) or excess precipitation. A little water increases the angle of repose (that is why sandcastles are made of wet sand), but enough water destroys the friction between grains and lowers it, which is why heavy rain so often triggers landslides."},

    {id:"masswaste",u:"16",title:"Types of mass wasting and how to reduce the risk",
     teach:["Geologists sort mass wasting by <b>how fast</b> it moves and <b>what</b> moves. Slowest: <b>creep</b>, soil inching downhill (cm per year), seen as bent tree trunks and tilted gravestones. Next: <b>slumping</b>, blocks sliding down a curved surface.",
      "Faster: <b>mudflows</b> (water + fine mud slurry) and <b>debris flows</b> (mudflows full of big rocks); a volcanic one is a <b>lahar</b>. Fastest: <b>avalanches</b> (dry snow up to 250 km/h) and <b>rockfalls and slides</b>, where rock free-falls and piles up as talus.",
      "It happens <b>underwater</b> too, on continental shelf slopes: submarine slumps, debris flows and <b>turbidity currents</b>, a dense, muddy cloud that hugs the seafloor (like the milk poured into a tank of water in class). Underwater slides can be enormous and can even <b>trigger tsunamis</b>.",
      "We can't turn off gravity, but we can: make <b>landslide-potential maps</b> (spot old slide scars, cracked or bulging ground, GPS-measured motion), <b>monitor heavy rain and warn</b> people, and <b>engineer</b> slopes (replant vegetation, retaining walls, rock bolts, concrete).",
      "The <b>Oso, Washington mudslide</b> (2014, in our reading) came after weeks of relentless, far-above-average rain. A tree-covered hillside collapsed with no warning and buried a neighborhood; 43 people died. Heavy rain + steep slope + homes below = disaster."],
     ask:"Describe the main types of mass wasting on land and under the sea, and explain how landslide risk can be mitigated.",
     must:["Land types are distinguished by speed and character: slow creep and slumping; faster mudflows and debris flows (lahars if volcanic); fastest avalanches and rockfalls/slides",
      "Creep: gradual downhill movement of soil (~cm/yr; curved tree trunks, tilted gravestones); slumping: coherent blocks slide along a curved failure surface",
      "Submarine mass wasting moves material on continental shelves/slopes; a common type is the turbidity current (dense, turbulent cloud of sediment and water hugging the seafloor); it can be far larger than on land and can trigger tsunamis",
      "Mitigation: landslide-potential maps (geologic mapping of past failures and unstable ground, GPS), monitoring excess precipitation and providing warnings, and engineering the environment (re-vegetation, retaining walls, rock bolts)"],
     model:"Mass wasting on land is classified by its speed and the character of the moving material. The slowest is creep, the gradual downhill movement of soil (centimeters per year, driven by wetting and drying or freezing and thawing), recognized by curved tree trunks and tilted gravestones. Slumping is the slow sliding of coherent blocks along a curved failure surface (centimeters per week). Mudflows (slurries of water and fine sediment, common in rainy tropical settings), debris flows (mudflows carrying many large rocks) and lahars (volcanic mud or debris flows) move faster. Avalanches (dry snow avalanches up to ~250 km/h; wet avalanches slower) and rockfalls and rock or debris slides move fastest, and fallen blocks pile up as talus at the base of the slope. Mass wasting also occurs underwater: submarine slumps, submarine debris flows and turbidity currents move large amounts of sediment off continental shelves and slopes. A turbidity current is a dense, turbulent cloud of sediment and water that hugs the seafloor as it flows downslope; submarine slides can be much larger than those on land and can trigger tsunamis. Landslide risk can be mitigated by constructing landslide-potential maps through geologic mapping (recognizing past failures such as scarps and hummocky land, and currently unstable cracked or bulging ground, including GPS measurements of slow movement), by monitoring excess precipitation and providing warnings, and by engineering the environment (re-vegetation, retaining walls, rock bolts). The 2014 Oso, Washington mudslide, which followed weeks of far-above-average rain and buried a neighborhood without warning, illustrates how rain-triggered slides threaten communities below steep slopes."}
  ];
  NEW.forEach((c) => { if (!W.CONCEPTS.some((x) => x.id === c.id)) W.CONCEPTS.push(c); });

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    oceanwaves: {
      start: "What pulls the water back down, and how does the bump move sideways?",
      steps: [
        { q: "What makes an ocean wave, and what is the restoring force?", a: "Something pushes water up (most often wind; also earthquakes or landslides). Gravity pulls the mound back down, it overshoots into a dip and rebounds, and each falling mound shoves its neighbors up, so the wave travels.", rubric: 1 },
        { q: "Which words describe any wave?", a: "Amplitude (height), wavelength (crest to crest), period (time between crests; frequency = 1/period) and speed = wavelength ÷ period.", rubric: 2 },
        { q: "What does one bit of water do as a wave passes?", a: "It goes around a nearly circular loop: forward under the crest, backward under the trough. The loops shrink with depth and vanish about half a wavelength down.", rubric: 3 },
        { q: "Deep-water or shallow-water wave: how do you decide?", a: "Compare wavelength with water depth. Wavelength smaller than depth = deep-water wave (wind waves), speed set by wavelength. Wavelength bigger than depth = shallow-water wave (tsunami), speed = √(gD).", rubric: 4 },
        { q: "What makes wind waves big, and what is a rogue wave?", a: "Ripples give the wind more surface to push, so they grow: bigger with faster wind, longer duration and larger fetch. Overlapping wave trains that add crest-on-crest (constructive interference) build rogue waves.", rubric: 5 }
      ],
      chain: "push water up (wind, quake) → gravity pulls down → overshoot & shove neighbors → wave travels; particles circle, fade by ½ wavelength; wavelength < depth = deep-water (wind) vs wavelength > depth = shallow-water (tsunami); wind speed + duration + fetch → bigger; crest + crest → rogue wave",
      trap: "Using the ocean's absolute depth to call a wave 'deep' or 'shallow'. It is the depth compared with the wavelength that matters.",
      check: "Did I say gravity is the restoring force, list amplitude/wavelength/period/speed, describe circular particle motion, contrast deep vs shallow, and name speed-duration-fetch and constructive interference?"
    },
    tsunami: {
      start: "What lifted the water, and what happens when the ocean gets shallow?",
      steps: [
        { q: "What usually triggers a tsunami?", a: "A sudden vertical shove of the water: most often a big (about magnitude 7.5+) subduction-zone earthquake; also landslides, volcanic island collapse or an asteroid impact.", rubric: 1 },
        { q: "Why subduction zones and not strike-slip faults?", a: "The locked megathrust drags the overriding plate down; in the quake it springs back up (elastic rebound) on a thrust/reverse fault and lifts the water column. Strike-slip motion is sideways, so it doesn't lift the water.", rubric: 2 },
        { q: "Is a tsunami a deep- or shallow-water wave?", a: "Shallow-water: its wavelength (hundreds of km) is far longer than the ocean is deep (2–5 km). So v = √(gD), about 200 m/s, jet-plane speed. Offshore it's only ~1 m tall.", rubric: 3 },
        { q: "Why does it get so tall at the coast?", a: "The depth decreases, so the front slows while the back is still fast. The water bunches up, the wave steepens and its amplitude grows: 6–15 m, up to ~30 m in narrow bays.", rubric: 4 },
        { q: "How is it different from a wind wave, and how do people survive?", a: "It comes in as very fast flooding (like a rushing tide) and then recedes, in several waves 10–60 min apart. Shaking or the sea pulling back means go to high ground; warning centers use seismometers, tide gauges and pressure sensors.", rubric: 5 }
      ],
      chain: "subduction quake (thrust, ≳M7.5) → elastic rebound lifts seafloor → water column displaced → long-wavelength shallow-water wave, v = √(gD), ~1 m high, jet speed → shallower near shore → front slows, rear fast → bunches up, steepens, grows → floods inland & recedes; warnings → high ground",
      trap: "Saying a tsunami is a giant wall in the open ocean or calling it a 'tidal wave'. It is ~1 m high offshore and has nothing to do with tides.",
      check: "Did I name the trigger and the vertical-displacement mechanism, call it a shallow-water wave with the reason, explain the bunching-up near shore, and mention warnings?"
    },
    slopes: {
      start: "Who is winning the tug-of-war: gravity or friction?",
      steps: [
        { q: "What is mass wasting and what drives it?", a: "Downslope movement of rock, soil, sediment, snow or ice, driven by gravity acting on a slope.", rubric: 1 },
        { q: "What decides whether a slope stays put?", a: "A competition: gravity pulls material downslope; friction and the material's strength resist. If the pull exceeds the resistance, the slope fails, often along weak bedding planes or joints.", rubric: 2 },
        { q: "What did the sand-pile demo show?", a: "Poured sand always forms the same slope, the angle of repose; pushed steeper, it slides back. Rougher, coarser grains have more friction, so steeper angles (~35° fine sand to ~45° angular pebbles).", rubric: 3 },
        { q: "Name ways a slope can be pushed past its limit.", a: "Earthquake shaking; steepening it (river incision, road cuts); undercutting its base; loading its top with water or material.", rubric: 4 },
        { q: "How can the material itself get weaker, and what does water do?", a: "Weathering, loss of vegetation (fire, deforestation) and heavy rain. A little water makes sand stickier (sandcastles), but a lot removes the friction between grains and lowers the angle of repose.", rubric: 5 }
      ],
      chain: "gravity pulls downslope vs friction holds → angle of repose = steepest stable slope (grain friction) → steeper than repose = vulnerable → trigger (shaking, steepening, loading, rain, weathering, lost vegetation) → pull > resistance → slope failure",
      trap: "Saying water always strengthens a slope, or that earthquakes 'cause' landslides on any slope. Lots of water removes friction, and shaking only triggers slopes already close to failure.",
      check: "Did I define mass wasting, explain gravity vs friction, define the angle of repose with the sand demo and values, and list triggers including water?"
    },
    masswaste: {
      start: "How fast is it moving, and is it on land or underwater?",
      steps: [
        { q: "How do geologists sort types of mass wasting?", a: "By speed and the character of the flow: slow creep and slumping; faster mudflows and debris flows (lahars if volcanic); fastest avalanches and rockfalls/slides.", rubric: 1 },
        { q: "Creep vs slumping?", a: "Creep: soil inching downhill (~cm per year), seen in curved tree trunks and tilted gravestones. Slumping: a coherent block slides down a curved failure surface (~cm per week).", rubric: 2 },
        { q: "What happens underwater?", a: "Submarine slumps, debris flows and turbidity currents move sediment off continental shelves. A turbidity current is a dense, turbulent cloud of sediment and water that hugs the seafloor; huge underwater slides can trigger tsunamis.", rubric: 3 },
        { q: "How can we reduce landslide risk?", a: "Make landslide-potential maps (old scarps, hummocky land, cracked or bulging ground, GPS motion), monitor heavy rain and warn people, and engineer slopes (re-vegetation, retaining walls, rock bolts).", rubric: 4 },
        { q: "What does the Oso reading illustrate?", a: "Weeks of far-above-average rain preceded the collapse of a tree-covered hillside above homes in 2014; it struck without warning and 43 people died. Rain-triggered slides are why rainfall monitoring and hazard maps matter.", rubric: 4 }
      ],
      chain: "slow: creep (cm/yr) → slumping (blocks, cm/wk) → mudflows / debris flows / lahars → fastest: avalanches, rockfalls & slides; underwater: slumps, debris flows, turbidity currents (can trigger tsunamis); reduce risk: hazard maps + rain monitoring & warnings + engineering",
      trap: "Forgetting underwater mass wasting, or claiming we can simply 'prevent' landslides. We mitigate: map, monitor and warn, engineer.",
      check: "Did I list the land types slow → fast, define creep and slumping, describe turbidity currents, and give all three mitigation strategies?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    oceanwaves: {
      ten: "Gravity pulls; water circles; wind speed, duration, fetch grow waves.",
      hook: "'Deep = Doesn't touch the bottom.' And wind waves grow with S-D-F: Speed, Duration, Fetch.",
      picture: "A stadium crowd doing 'the wave': each person only stands up and sits down in place (water circling), but the wave races around the stadium.",
      link: "Same vocabulary as seismic waves (amplitude, wavelength, period, speed = wavelength ÷ period). Ocean-wave particles circle forward; Rayleigh-wave particles roll backward."
    },
    tsunami: {
      ten: "Thrust quake lifts water; front slows, water bunches up.",
      hook: "'Harbor wave': tsu = harbor, nami = wave. Small at sea, monster in the harbor.",
      picture: "A highway where the front cars hit the brakes (shallow water) while the cars behind keep speeding: they pile up into a tall jam right at the coast.",
      link: "Ties back to earthquakes: megathrust stick-slip and elastic rebound (the slider-block idea) are what pop the seafloor up."
    },
    slopes: {
      ten: "Steeper than angle of repose: gravity beats friction, slope slides.",
      hook: "'Sandcastle rule': a little water = steeper walls; a flood of water = mush.",
      picture: "Prof. Long pouring a whole bag of sand onto a tray: the cone gets bigger but keeps the exact same slope, and when she shoves it steeper it slumps right back.",
      link: "Like friction on a fault (stick-slip): the slope holds until the pull beats the friction, then it goes."
    },
    masswaste: {
      ten: "Creep, slump, mudflow, debris flow, avalanche, rockfall; map, monitor, engineer.",
      hook: "Slow → fast: 'Creepy Slugs Make Delicious Avocado Rolls' (Creep, Slump, Mudflow, Debris flow, Avalanche, Rockfall). Fix it with 'Map, Monitor, Engineer'.",
      picture: "A glass tank of water with milk released at one end: the white cloud hugs the bottom and rushes along the floor. That's a turbidity current.",
      link: "Mass wasting is the first step of sediment transport: it feeds the rivers' sediment load (rivers unit) and the weathering/erosion part of the carbon cycle."
    }
  });

  /* ================= EASY ================= */
  Object.assign(W.EASY, {
    oceanwaves: {
      big: "Waves are water pushed up and pulled back down by gravity, usually stirred up by wind.",
      story: [
        "Poke the water in a bathtub: a bump jumps up, gravity pulls it down, and it bounces.",
        "Each falling bump pushes the water next to it up, so the bumps march across the tub.",
        "Wind does this on the ocean: it makes tiny ripples, then pushes harder on bigger ones, so they grow.",
        "The water itself mostly spins in little circles; only the wave shape travels along.",
        "When two sets of waves line up top-on-top, they stack into one giant rogue wave."
      ],
      memory: "Wind waves grow with S-D-F: Speed, Duration, Fetch. Deep-water waves never touch the bottom; shallow-water waves drag on it.",
      exam: [
        "Ocean waves are surface gravity waves: gravity restores displaced water; caused by vertical displacements (earthquakes, landslides) or, most commonly, wind.",
        "Characterized by amplitude, wavelength, period (frequency = 1/period) and speed = wavelength ÷ period.",
        "Water particles follow nearly circular orbits that shrink with depth, dying out at about half a wavelength.",
        "Deep-water waves (wind waves): wavelength < depth, speed depends on wavelength. Shallow-water waves (tsunami): wavelength > depth, speed = √(gD).",
        "Wind waves grow from ripples, scaling with wind speed, duration and fetch; constructive interference of wave trains creates rogue waves."
      ],
      trap: "Thinking the water travels with the wave. It mostly circles in place; the energy and the wave shape move."
    },
    tsunami: {
      big: "A sudden push on the seafloor makes a fast, low wave that grows huge near shore.",
      story: [
        "Under the ocean, one plate slides under another and gets stuck, dragging the top plate down.",
        "In a big earthquake the top plate springs back up and lifts a giant slab of ocean.",
        "That bump spreads out as a very long wave, as fast as a jet plane, but only about 1 meter tall.",
        "Near the beach the water gets shallow, so the front slows while the back keeps rushing in, like cars piling up.",
        "The water piles into a huge flood that rushes over the land like a super-fast tide, then pulls back out."
      ],
      memory: "Slow front, fast back, water stacks: shallow water makes a tsunami tall.",
      exam: [
        "Most tsunamis come from subduction-zone megathrust earthquakes (about M7.5+); also landslides, volcanic island collapse and asteroid impacts.",
        "Thrust faulting and elastic rebound lift the seafloor and water column; strike-slip faults lack vertical motion, so rarely cause tsunamis.",
        "Shallow-water wave: wavelength (hundreds of km) far exceeds ocean depth, so v = √(gD), jet-plane speed; amplitude only ~1 m offshore.",
        "Near shore depth decreases: the front slows, the rear stays fast, water bunches up, and the wave steepens and grows (~30 m in bays).",
        "Arrives as rapid flooding and recession, several waves 10–60 min apart; warning systems plus moving to high ground save lives."
      ],
      trap: "Calling a tsunami a deep-water wave because the ocean is deep. What matters is depth compared with wavelength."
    },
    slopes: {
      big: "A slope stays put only while friction beats gravity; steeper than the angle of repose, it slides.",
      story: [
        "Pour sand into a pile and it always makes the same slope, no matter how much you pour.",
        "That slope is the angle of repose: the steepest the grains can stack before they slip.",
        "Rough, bumpy grains grip each other better, so they make steeper piles than fine, smooth sand.",
        "Damp sand makes great sandcastles, but soak it with a hose and it slumps into mush.",
        "Shaking, digging away the bottom, or soaking a hillside can tip it past its limit, and it slides."
      ],
      memory: "Tug-of-war: gravity pulls down, friction pulls back. Steeper than the angle of repose = gravity wins.",
      exam: [
        "Mass wasting is gravity-driven downslope movement of rock, soil, sediment, snow or ice.",
        "Slope stability is a competition between gravity and friction (resisting forces); failure occurs when downslope pull exceeds resistance, often along weak planes.",
        "Angle of repose: steepest stable slope of a granular material, set by grain friction (~35° fine sand to ~45° angular pebbles).",
        "Triggers: earthquake shaking, steepening (river incision, road cuts), removing support at the base, or loading the top.",
        "Weathering, vegetation loss and excess precipitation weaken material; lots of water destroys grain friction, lowering the angle of repose."
      ],
      trap: "Saying water always makes slopes stronger. A little helps (sandcastles); heavy rain saturates the slope and removes friction."
    },
    masswaste: {
      big: "Landslides range from slow creep to falling rock, happen underwater too, and maps, warnings and engineering reduce risk.",
      story: [
        "Some hills move so slowly you only notice because trees grow bent and old gravestones tilt. That's creep.",
        "Sometimes a whole chunk of hill slides down a curved crack in one piece. That's a slump.",
        "Rain can turn a hillside into a muddy milkshake that rushes downhill, sometimes full of boulders.",
        "Under the sea, mud slides off the edge of the continent as a heavy cloud that hugs the bottom: a turbidity current.",
        "Scientists map old slide scars, watch for heavy rain, and plant trees or build walls to hold slopes in place."
      ],
      memory: "Slow to fast: 'Creepy Slugs Make Delicious Avocado Rolls' = Creep, Slump, Mudflow, Debris flow, Avalanche, Rockfall.",
      exam: [
        "Land types by speed: creep and slumping (slow), mudflows and debris flows (faster; lahars are volcanic), avalanches and rockfalls (fastest).",
        "Creep: gradual downhill movement of soil (~cm/yr). Slumping: coherent blocks slide along a curved failure surface.",
        "Submarine mass wasting moves sediment off continental shelves; turbidity currents are dense sediment clouds hugging the seafloor and can trigger tsunamis.",
        "Mitigation: landslide-potential maps (past failures, cracked or bulging ground, GPS), monitoring heavy rainfall with warnings, and engineering (re-vegetation, retaining walls, bolts)."
      ],
      trap: "Thinking all landslides are sudden. Creep and slumping are slow, and submarine slides happen out of sight."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    oceanwaves: [
      {q:"Why is even a long 20-second wind wave still a deep-water wave in the open ocean?",a:"Its wavelength (roughly 600 m) is much smaller than the ocean depth (several km), so its particle motion dies out at about half a wavelength, long before it reaches the seafloor."},
      {q:"In HW8, why did the 5-second storm waves reach the beach a day before the 1-second waves?",a:"Deep-water wave speed depends on wavelength, v = √(gL/2π), which with v = L/T becomes v = gT/2π. Longer-period, longer-wavelength waves travel faster, so they outran the short ones (the storm was ~172 km away)."},
      {q:"Why don't waves on a small pond grow as big as ocean waves in the same wind?",a:"Wind-wave size depends on wind speed, duration and fetch. A pond has a tiny fetch, so the wind has very little area over which to keep pushing the waves up."}
    ],
    tsunami: [
      {q:"Why can a ship in the open ocean barely notice a tsunami passing underneath it?",a:"Offshore its amplitude is only about 1 m, spread over a wavelength of hundreds of kilometers, so the sea surface just rises and falls very gently."},
      {q:"Would you expect a big strike-slip earthquake under the ocean to make a tsunami? Why?",a:"Generally no: strike-slip faults move the plates sideways with no significant vertical motion, so they don't displace the water column. (Class poll; the movie San Andreas got this wrong.)"},
      {q:"You feel long, strong shaking on a beach and then the sea drains far out. What do you do, and why?",a:"Go to high ground, or upstairs in a well-built concrete building, immediately. The drawdown is part of the tsunami; the flood can arrive within minutes, and more waves follow 10–60 minutes apart."}
    ],
    slopes: [
      {q:"Why does heavy rain trigger landslides, even though damp sand makes better sandcastles?",a:"A little water helps grains stick, raising the angle of repose. Saturating the slope with water removes the friction between grains (and adds weight), lowering the angle of repose until gravity wins."},
      {q:"Why are road cuts and river valleys common sites of landslides?",a:"Cutting into a slope (excavation or river incision) steepens it beyond the angle of repose of its material and removes support at the base, so the downslope pull exceeds the resisting friction."},
      {q:"Why could a wildfire make a hillside more dangerous in the next rainy season?",a:"Burning removes the vegetation whose roots help hold the soil, weakening the slope; when heavy rain arrives, the weakened, saturated slope fails (as after wildfires near Santa Barbara)."}
    ],
    masswaste: [
      {q:"Why do creep and slumping count as mass wasting if they are so slow?",a:"Mass wasting is any gravity-driven downslope movement. Creep (cm/yr) and slumping (cm/week) are simply the slow end of a spectrum that ends with rockfalls."},
      {q:"Why does a turbidity current flow along the seafloor instead of mixing into the water above?",a:"The sediment-water mixture is denser than the surrounding seawater, so gravity drives it down and along the slope as a bottom-hugging current, like the milk released into the tank of water in class."},
      {q:"Why can't we simply engineer away all landslide risk?",a:"We are fighting gravity and can only partly change slope materials, and engineering can have unintended consequences. So we combine hazard mapping, rainfall monitoring and warnings, and targeted engineering."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    oceanwaves: {q:"As an ocean wave passes, the water itself mostly…",o:["Travels along with the wave to the beach","Moves in small circles and stays roughly in place","Stays perfectly still"],a:1,why:"Particles circle in place (forward under the crest, back under the trough); only the wave shape and energy travel."},
    tsunami: {q:"In the middle of the ocean, a tsunami is usually…",o:["About 1 m tall and very fast","About 30 m tall and slow","Invisible because it travels underground"],a:0,why:"Small amplitude offshore, but it moves at jet-plane speed; it grows tall only as the water gets shallow."},
    slopes: {q:"If you keep pouring sand onto a pile, its sides…",o:["Get steeper and steeper","Keep the same slope angle","Become flat"],a:1,why:"That fixed slope is the angle of repose, set by friction between the grains."},
    masswaste: {q:"Which kind of mass wasting is the slowest?",o:["Rockfall","Debris flow","Creep"],a:2,why:"Creep moves soil only about centimeters per year; rockfalls are the fastest."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["oceanwaves","What is the restoring force for ocean waves?","Gravity: raised water is pulled back down, overshoots into a dip and rebounds, and pushes neighboring water up, so the wave travels."],
    ["oceanwaves","What causes ocean waves?","Vertical displacements of water (earthquakes, landslides, storm surges) or, most commonly, wind."],
    ["oceanwaves","Four characteristics of a wave?","Amplitude (height), wavelength (crest to crest), period (time between crests; frequency = 1/period), and speed = wavelength ÷ period."],
    ["oceanwaves","Particle motion in an ocean wave?","Nearly circular orbits: forward under the crest, backward under the trough. Orbits shrink with depth and die out at ~½ wavelength."],
    ["oceanwaves","What is a deep-water wave?","Wavelength smaller than the water depth; motion never reaches the bottom; speed depends on wavelength, v = √(gL/2π). Wind waves are deep-water waves."],
    ["oceanwaves","What is a shallow-water wave?","Wavelength larger than the water depth; orbits flatten against the seafloor; speed depends on depth, v = √(gD). Tsunamis are shallow-water waves."],
    ["oceanwaves","What controls the size of wind waves?","Wind speed, wind duration, and fetch (the area over which the wind blows)."],
    ["oceanwaves","How do wind waves grow?","Wind raises tiny capillary ripples (wavelengths < 2 cm, surface tension matters); bigger ripples give the wind more area to push, so they keep growing into open-ocean swell."],
    ["oceanwaves","What is whitecapping?","Wind so strong it blows spray off the wave tops; energy goes into lofting spray instead of building the wave, which keeps wave heights down."],
    ["oceanwaves","Constructive vs destructive interference?","Constructive: crest meets crest (or trough meets trough), amplitudes add. Destructive: crest meets trough, they cancel."],
    ["oceanwaves","What is a rogue wave?","A huge wave (up to ~100 ft) from massive constructive interference of several wave trains; very damaging to long ships."],
    ["oceanwaves","HW8: 5-s storm waves arrive; 1-s waves arrive 24 h later. How far away is the storm?","Deep-water v = gT/(2π), so longer-period waves are faster. X = (g/2π)(t2 − t1)/(1/T2 − 1/T1) = (10/2π)(86,400 s)/(1 − 0.2) ≈ 172 km."],
    ["tsunami","What does 'tsunami' mean?","Japanese: tsu = harbor, nami = wave. Tsunamis are hard to see at sea and get biggest in harbors and narrow inlets."],
    ["tsunami","Most common trigger of tsunamis?","Subduction-zone (megathrust) earthquakes, typically magnitude ~7.5 or greater."],
    ["tsunami","Other tsunami triggers?","Landslides and island or shoreline collapse, volcanic eruptions, and asteroid or comet impacts (the largest possible tsunamis, never witnessed by humans)."],
    ["tsunami","How does a subduction earthquake lift the water?","The locked megathrust drags the overriding plate down; in the quake it springs back up (elastic rebound) on a thrust/reverse fault, vertically displacing the water column."],
    ["tsunami","Why don't strike-slip earthquakes usually cause tsunamis?","The plates slide past each other horizontally, with no significant vertical motion of the seafloor."],
    ["tsunami","Is a tsunami a shallow- or deep-water wave? Why?","Shallow-water: its wavelength (hundreds of km) is much larger than the ocean depth (~2–5 km). Depth compared with wavelength is what matters."],
    ["tsunami","HW8: tsunami speed if the ocean is 5 km deep?","v = √(gD) = √(10 m/s² × 5000 m) ≈ 224 m/s (≈ 500 mph)."],
    ["tsunami","Why does a tsunami steepen and grow near shore?","Depth decreases, so the wave front slows while the rear is still fast; the water bunches up, the wave steepens and its amplitude grows."],
    ["tsunami","Tsunami heights: open ocean vs coast?","~1 m in the open ocean; 6–15 m in shallow water; up to ~30 m in narrow bays and inlets."],
    ["tsunami","What does a tsunami look like on shore?","Not a giant breaking wave: a rapidly rising 'tide' that floods inland, then rapid recession that can expose the seafloor; several waves 10–60 min apart."],
    ["tsunami","Why is 'tidal wave' a misnomer?","Tsunamis have nothing to do with tides; they just look like a very fast rising tide."],
    ["tsunami","Natural tsunami warnings, and what to do?","Strong or prolonged shaking, the sea drawing back, a roar → go to high ground immediately or upstairs in a well-built (concrete) building."],
    ["tsunami","How does the Pacific tsunami warning system work?","NOAA centers in Hawaii and Alaska (since 1949) detect, locate and size earthquakes, model wave paths, and check tide gauges and seafloor pressure sensors; warnings are canceled if no wave formed."],
    ["tsunami","Where is the biggest U.S. tsunami hazard?","The Pacific Northwest: the Cascadia subduction zone (evidence of a great earthquake and tsunami in 1700)."],
    ["tsunami","Komatsu reading (Japan, 2011): what did the tsunami do?","The seabed rose and lifted the ocean; the waves reached Kesennuma about 45 minutes later, and the water kept rising for about 20 minutes, flooding second floors."],
    ["slopes","Define mass wasting.","Downslope motion of rock, soil, sediment, snow or ice, driven by gravity acting on a sloping surface."],
    ["slopes","What controls slope stability?","A competition between gravity (downslope pull) and the frictional/resisting forces holding the slope in place."],
    ["slopes","When does slope failure occur?","When the downslope pull exceeds the resisting force, often along weak surfaces: bedding planes, joints, saturated sand/clay layers, shale."],
    ["slopes","Define angle of repose.","The slope angle a loose granular material naturally takes when poured (the steepest stable slope), like the sides of the sand pile in class."],
    ["slopes","What sets the angle of repose?","Friction between grains: particle size, shape and surface roughness."],
    ["slopes","Typical angles of repose?","Fine sand ~35°, coarse sand ~40°, angular pebbles ~45°."],
    ["slopes","Effect of water on the angle of repose?","A little water increases it (steep sandcastle walls); a lot of water removes grain friction and decreases it, which is why heavy rain triggers landslides."],
    ["slopes","Triggers for slope failure (key points)?","Earthquake shaking, changes in slope angle, and weakening the material via weathering, loss of vegetation or excess precipitation."],
    ["slopes","How can a slope's angle or support change?","Naturally by river incision or waves undercutting the base; by people through excavation for roads and buildings (road cuts)."],
    ["slopes","What is 'loading' a slope?","Adding weight to its top: water (rain, watered lawns or golf courses) or materials (buildings, fill, mine waste, as in Aberfan, Wales, 1966)."],
    ["slopes","Do earthquakes cause landslides?","They trigger them: shaking tips slopes that are already near failure (e.g., Nepal 2015 triggered many landslides in the steep Himalaya)."],
    ["masswaste","Land mass-wasting types, slow → fast?","Creep and slumping (slow); mudflows/lahars and debris flows (faster); avalanches and rockfalls/slides (fastest)."],
    ["masswaste","What is creep?","Gradual downhill movement of soil (~cm/year), from wetting-drying and freezing-thawing; shown by curved tree trunks and tilted gravestones."],
    ["masswaste","What is slumping?","Land sliding slowly as coherent blocks along a curved failure surface (~cm/week)."],
    ["masswaste","Mudflow vs debris flow vs lahar?","Mudflow: slurry of water + fine sediment. Debris flow: mudflow with many large rocks. Lahar: volcanic mud/debris flow (ash + rain or melted ice)."],
    ["masswaste","Dry vs wet avalanches?","Dry: cold powdery snow gliding on pressurized air, up to ~250 km/h. Wet: a viscous slurry hugging the slope, ~30 km/h. Both recur in avalanche chutes."],
    ["masswaste","Rockfall and talus?","Rockfall: bedrock or regolith in free fall; blocks shatter and pile up at the base of the slope as talus."],
    ["masswaste","Three types of submarine mass wasting?","Submarine slumps (semi-coherent blocks), submarine debris flows (slurry), turbidity currents (turbulent sediment cloud)."],
    ["masswaste","What is a turbidity current?","A dense, turbulent cloud of sediment and water that hugs the seafloor as it flows downslope (like milk released into a tank of water)."],
    ["masswaste","Why does submarine mass wasting matter?","It moves material off continental shelves, can be far larger than slides on land, can cut undersea communication cables, and can trigger tsunamis."],
    ["masswaste","Three ways to mitigate landslide risk?","Landslide-potential maps; monitoring excess precipitation and issuing warnings; engineering the environment (re-vegetation, retaining walls, rock bolts)."],
    ["masswaste","What does geologic mapping look for?","Past failures (scarps, hummocky land) and current instability (cracked or bulging ground, movement measured by surveying or GPS)."],
    ["masswaste","Oso reading: what happened?","March 22, 2014, Oso, Washington: after relentless, far-above-average rain, a tree-covered hillside collapsed without warning and buried nearly 50 houses; 43 people died."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "wvk" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["oceanwaves","The restoring force for ocean waves is…",["Friction with the seafloor","Gravity","The Coriolis effect","Earth's magnetic field"],1,"Gravity pulls raised water back down; the overshoot and rebound make the wave."],
    ["oceanwaves","A wind wave in the open ocean is a deep-water wave because…",["Its wavelength is much larger than the water depth","It was made by an earthquake","Its wavelength is much smaller than the water depth","The ocean is salty"],2,"Deep vs shallow compares depth with wavelength; wind-wave wavelengths (tens to hundreds of m) are tiny next to km-deep oceans."],
    ["oceanwaves","Which of these does NOT make wind waves bigger?",["Faster wind","Wind blowing for longer","A larger fetch","Whitecapping"],3,"Whitecapping wastes wind energy on lofting spray, which keeps waves smaller."],
    ["oceanwaves","Rogue waves form by…",["Constructive interference of several wave trains","Destructive interference","The tides","Earthquakes only"],0,"Crests from different wave sets stack up into one huge wave."],
    ["oceanwaves","As a wave passes, water particles move…",["Straight toward shore with the wave","Only up and down, equally at every depth","Backward only","In nearly circular orbits that shrink with depth"],3,"Forward under the crest, back under the trough; motion fades out by ~½ wavelength."],
    ["oceanwaves","Wave speed equals…",["Wavelength × period","Amplitude ÷ period","Wavelength ÷ period","Period ÷ wavelength"],2,"One wavelength passes in one period."],
    ["tsunami","Most tsunamis are triggered by…",["Strong winds","Subduction-zone earthquakes","Strike-slip earthquakes","The tides"],1,"Large megathrust quakes (about M7.5+) lift the seafloor under the ocean."],
    ["tsunami","Why are subduction-zone thrust (reverse) faults good at making tsunamis?",["They are always on land","They move only horizontally","Their motion has a vertical component that lifts the water column","They create strong winds"],2,"Elastic rebound pops the overriding plate up, displacing the water above it."],
    ["tsunami","A tsunami is a shallow-water wave because…",["Its wavelength is much greater than the ocean depth","It only happens near beaches","The ocean is shallow everywhere","Its amplitude is small"],0,"Hundreds of km of wavelength vs a few km of depth: the ocean is 'shallow' compared with the wave."],
    ["tsunami","As a tsunami approaches shore…",["It speeds up and shrinks","Its front slows, the water bunches up, and its amplitude grows","It becomes a deep-water wave and disappears","It stops completely"],1,"Speed depends on depth, so the front slows while the rear is still fast."],
    ["tsunami","Using v = √(gD) with g = 10 m/s² and D = 5 km, a tsunami's open-ocean speed is about…",["22 m/s","2,240 m/s","5 m/s","224 m/s"],3,"√(10 × 5000) = √50,000 ≈ 224 m/s (≈ 500 mph)."],
    ["tsunami","You feel long, strong shaking at the beach and the sea pulls far out. You should…",["Walk out to look at the exposed seafloor","Go to high ground or upstairs in a strong building immediately","Wait for an official warning first","Swim out past the breakers"],1,"The drawdown is part of the tsunami; the flood can arrive within minutes."],
    ["slopes","The angle of repose is…",["The angle of the Sun at noon","The dip of a subduction zone","The steepest stable slope angle of a loose granular material","The tilt of Earth's axis"],2,"Shown by the poured sand pile in class."],
    ["slopes","A typical angle of repose for sand (HW8) is about…",["5–10°","35–45°","70–80°","Exactly 90°"],1,"Fine sand ~35°, coarse angular pebbles ~45°."],
    ["slopes","Slope stability is a competition between…",["Gravity and friction (resisting forces)","Wind and rain","Heat and pressure","Magnetism and gravity"],0,"Failure occurs when the downslope pull exceeds the resistance."],
    ["slopes","Adding a LOT of water to a sand pile…",["Raises its angle of repose","Has no effect","Turns it into rock","Lowers its angle of repose by removing friction between grains"],3,"A little water helps (sandcastles); a lot destroys grain friction, which is why heavy rain triggers slides."],
    ["slopes","Which is NOT a common trigger for slope failure?",["Earthquake shaking","Loss of vegetation","A drop in air pressure","Excess precipitation"],2,"Key-point triggers: shaking, changing slope angle, weathering, loss of vegetation, excess precipitation."],
    ["masswaste","Which list goes from slowest to fastest?",["Rockfall, debris flow, slump, creep","Slump, rockfall, creep, mudflow","Debris flow, creep, rockfall, slump","Creep, slump, debris flow, rockfall"],3,"Creep (cm/yr) → slumping (cm/week) → flows → rockfalls (free fall)."],
    ["masswaste","Tilted gravestones and curved tree trunks are evidence of…",["Creep","Rockfall","Turbidity currents","Avalanches"],0,"Slow downslope creep of soil."],
    ["masswaste","A turbidity current is…",["A fast wind over the ocean","A tide-driven current","A dense, turbulent cloud of sediment and water flowing down the seafloor","A lava flow under the sea"],2,"A common type of submarine mass wasting (like milk released into water)."],
    ["masswaste","Which is a key way to mitigate landslide risk?",["Building more homes at the base of steep slopes","Landslide-potential maps, rainfall monitoring with warnings, and engineering","Removing vegetation from slopes","Steepening road cuts"],1,"Map, monitor and warn, engineer."],
    ["masswaste","A lahar is…",["A dry snow avalanche","A volcanic mudflow of ash mixed with water","An undersea slump","Slow creep of soil"],1,"Volcanic ash + rain or meltwater."],
    ["masswaste","In the Oso reading, the 2014 mudslide followed…",["A magnitude 9 earthquake","A volcanic eruption","Weeks of far-above-average rain","A long drought"],2,"Relentless February–March rain; the slide struck without warning."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "wvm" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /* ================= DIAGRAMS ================= */
  const T = (x, y, s, opt) => {
    const o = opt || {};
    return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}"${o.c ? ` style="fill:var(--${o.c})"` : ""}>${s}</text>`;
  };
  const mk = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${color})"/></marker>`;
  const house = (x, y) => `<rect x="${x - 8}" y="${y - 14}" width="16" height="14" rx="1" fill="var(--bg2)" stroke="var(--label)" stroke-width="1.5"/><polygon points="${x - 11},${y - 13} ${x},${y - 23} ${x + 11},${y - 13}" fill="var(--red)" stroke="none"/>`;
  const sine = (x0, x1, y0, A, L, crestX) => {
    let d = "";
    for (let x = x0; x <= x1; x += 4) d += (d ? " L" : "M") + x + "," + (y0 - A * Math.cos(2 * Math.PI * (x - crestX) / L)).toFixed(1);
    return d;
  };

  /* --- ocean waves --- */
  const wSurf = sine(30, 530, 105, 22, 200, 80);
  const svgOceanwaves = `<svg viewBox="0 0 560 430" role="img" aria-label="An ocean wave labeled with crest, trough, wavelength and height; water particles move in circles that shrink with depth and die out about half a wavelength down. Below, a deep-water wave whose circles never reach the seafloor and a shallow-water wave whose flattened ellipses drag on the seafloor">`
    + `<defs>${mk("wv-ah-label", "label")}${mk("wv-ah-red", "red")}${mk("wv-ah-blue", "blue")}</defs>`
    + T(280, 24, "Ocean waves: shape and particle motion", { fs: 16 })
    + `<path d="${wSurf} L530,226 L30,226 Z" fill="var(--blue)" fill-opacity="0.15" stroke="none"/>`
    + `<line x1="30" y1="105" x2="530" y2="105" fill="none" stroke="var(--label2)" stroke-width="1" stroke-dasharray="5 4"/>`
    + `<path d="${wSurf}" fill="none" stroke="var(--blue)" stroke-width="3"/>`
    /* wavelength */
    + `<line x1="80" y1="83" x2="80" y2="58" fill="none" stroke="var(--label2)" stroke-width="1" stroke-dasharray="3 3"/>`
    + `<line x1="280" y1="83" x2="280" y2="58" fill="none" stroke="var(--label2)" stroke-width="1" stroke-dasharray="3 3"/>`
    + `<line x1="86" y1="62" x2="274" y2="62" fill="none" stroke="var(--label)" stroke-width="1.5" marker-start="url(#wv-ah-label)" marker-end="url(#wv-ah-label)"/>`
    + T(180, 54, "wavelength (L)", { fs: 13 })
    + T(280, 77, "crest", { fs: 12, c: "blue" })
    /* height */
    + `<line x1="480" y1="103" x2="480" y2="86" fill="none" stroke="var(--red)" stroke-width="1.5" marker-start="url(#wv-ah-red)" marker-end="url(#wv-ah-red)"/>`
    + T(468, 78, "height (amplitude)", { a: "end", fs: 12, c: "red" })
    + T(180, 145, "trough", { fs: 12, c: "blue" })
    /* particle circles: under crest (x=280) and under trough (x=180) */
    + `<circle cx="280" cy="150" r="16" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="280" cy="184" r="9" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="280" cy="206" r="4" fill="none" stroke="var(--label)" stroke-width="1.5"/>`
    + `<circle cx="180" cy="168" r="16" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="180" cy="198" r="9" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="180" cy="216" r="4" fill="none" stroke="var(--label)" stroke-width="1.5"/>`
    + `<circle cx="280" cy="134" r="3.5" fill="var(--red)"/><line x1="284" y1="134" x2="304" y2="134" fill="none" stroke="var(--red)" stroke-width="2" marker-end="url(#wv-ah-red)"/>`
    + `<circle cx="180" cy="184" r="3.5" fill="var(--red)"/><line x1="176" y1="184" x2="156" y2="184" fill="none" stroke="var(--red)" stroke-width="2" marker-end="url(#wv-ah-red)"/>`
    + T(316, 150, "water goes in circles:", { a: "start", fs: 12 })
    + T(316, 167, "→ under crest, ← under trough", { a: "start", fs: 12, fw: 600 })
    + T(316, 184, "circles shrink with depth", { a: "start", fs: 12, fw: 600 })
    + `<line x1="30" y1="226" x2="530" y2="226" fill="none" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="6 4"/>`
    + T(30, 243, "motion dies out about ½ wavelength down", { a: "start", fs: 12, fw: 600, c: "label2" })
    + `<line x1="20" y1="254" x2="540" y2="254" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* deep vs shallow */
    + `<rect x="20" y="262" width="250" height="160" rx="10" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + `<rect x="290" y="262" width="250" height="160" rx="10" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(145, 282, "DEEP-WATER wave", { c: "blue" })
    + T(145, 299, "wavelength < depth (wind waves)", { fs: 12, fw: 600 })
    + `<line x1="40" y1="312" x2="250" y2="312" fill="none" stroke="var(--blue)" stroke-width="2"/>`
    + `<circle cx="145" cy="328" r="13" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="145" cy="352" r="7" fill="none" stroke="var(--label)" stroke-width="1.5"/><circle cx="145" cy="368" r="3" fill="none" stroke="var(--label)" stroke-width="1.5"/>`
    + `<line x1="40" y1="388" x2="250" y2="388" fill="none" stroke="var(--label)" stroke-width="3"/>`
    + T(145, 384, "seafloor (never felt)", { fs: 12, fw: 600, c: "label2" })
    + T(145, 408, "speed √(gL/2π): set by wavelength", { fs: 12, fw: 600 })
    + T(415, 282, "SHALLOW-WATER wave", { c: "red" })
    + T(415, 299, "wavelength > depth (tsunami)", { fs: 12, fw: 600 })
    + `<line x1="310" y1="312" x2="520" y2="312" fill="none" stroke="var(--blue)" stroke-width="2"/>`
    + `<ellipse cx="415" cy="326" rx="15" ry="10" fill="none" stroke="var(--label)" stroke-width="1.5"/><ellipse cx="415" cy="347" rx="15" ry="6" fill="none" stroke="var(--label)" stroke-width="1.5"/><ellipse cx="415" cy="362" rx="15" ry="2" fill="none" stroke="var(--label)" stroke-width="1.5"/>`
    + `<line x1="310" y1="366" x2="520" y2="366" fill="none" stroke="var(--label)" stroke-width="3"/>`
    + T(415, 386, "bottom drags: ellipses flatten", { fs: 12, fw: 600, c: "label2" })
    + T(415, 408, "speed √(gD): set by depth", { fs: 12, fw: 600 })
    + `</svg>`;

  /* --- tsunami --- */
  const svgTsunami = `<svg viewBox="0 0 560 420" role="img" aria-label="Top: at a subduction zone the locked megathrust releases, the overriding plate springs up and lifts the water above it. Bottom: the tsunami crosses the deep ocean only about 1 meter tall at jet speed; as the seafloor shallows near shore its front slows, the water bunches up and the wave grows tall and floods the coast">`
    + `<defs>${mk("wvt-ah-red", "red")}${mk("wvt-ah-blue", "blue")}</defs>`
    + T(280, 22, "Tsunami: from the seafloor to the shore", { fs: 16 })
    + T(20, 44, "1. TRIGGER: subduction-zone earthquake", { a: "start", fs: 13, c: "orange" })
    /* water */
    + `<path d="M20,82 L210,82 Q270,52 330,82 L350,82 L268,140 L20,126 Z" fill="var(--blue)" fill-opacity="0.22" stroke="none"/>`
    + `<path d="M20,82 L210,82 Q270,52 330,82 L350,82" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`
    /* plates */
    + `<polygon points="268,140 350,82 540,74 540,216 420,216 420,198" fill="var(--bg2)" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<polygon points="20,126 268,140 420,198 420,216 262,158 20,144" fill="var(--fill)" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<polygon points="445,75 468,50 491,75" fill="var(--orange)" fill-opacity="0.6" stroke="var(--label)" stroke-width="1.2"/>`
    + `<line x1="268" y1="140" x2="350" y2="171" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`
    + T(372, 136, "megathrust", { a: "start", fs: 12, c: "red" })
    + T(372, 152, "(thrust fault)", { a: "start", fs: 12, fw: 600, c: "red" })
    + `<line x1="318" y1="124" x2="318" y2="96" fill="none" stroke="var(--red)" stroke-width="3" marker-end="url(#wvt-ah-red)"/>`
    + T(20, 108, "plate springs up (elastic rebound),", { a: "start", fs: 12, fw: 600 })
    + T(20, 122, "lifting the water above it", { a: "start", fs: 12, fw: 600 })
    + `<line x1="200" y1="70" x2="150" y2="70" fill="none" stroke="var(--blue)" stroke-width="2" marker-end="url(#wvt-ah-blue)"/>`
    + T(144, 74, "spreads out", { a: "end", fs: 12, c: "blue" })
    + `<line x1="40" y1="138" x2="120" y2="141" fill="none" stroke="var(--label2)" stroke-width="2" marker-end="url(#wvt-ah-blue)"/>`
    + T(150, 176, "subducting plate sinks", { fs: 12, fw: 600, c: "label2" })
    + T(480, 200, "overriding plate", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="20" y1="226" x2="540" y2="226" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(20, 246, "2. OPEN OCEAN → SHORE: it bunches up and grows", { a: "start", fs: 13, c: "orange" })
    /* bottom cross-section */
    + `<path d="M20,300 L60,300 Q120,290 180,300 L270,300 Q315,278 360,300 L412,300 C428,296 444,252 462,250 C474,252 482,282 492,300 L500,300 L500,300 C460,330 400,372 300,384 L20,384 Z" fill="var(--blue)" fill-opacity="0.22" stroke="none"/>`
    + `<path d="M20,300 L60,300 Q120,290 180,300 L270,300 Q315,278 360,300 L412,300 C428,296 444,252 462,250 C474,252 482,282 492,300 L500,300" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`
    + `<path d="M20,384 L300,384 C400,372 460,330 500,300 L540,290 L540,410 L20,410 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + house(516, 296) + house(534, 292)
    + T(120, 282, "~1 m tall", { fs: 12, c: "blue" })
    + T(120, 324, "deep: FAST (jet speed)", { fs: 12, fw: 600 })
    + T(315, 268, "slows, bunches up", { fs: 12, c: "blue" })
    + T(315, 324, "shallower: slower", { fs: 12, fw: 600 })
    + T(462, 240, "6–15 m (up to ~30 m)", { fs: 12, c: "red" })
    + `<line x1="40" y1="350" x2="170" y2="350" fill="none" stroke="var(--blue)" stroke-width="2" marker-end="url(#wvt-ah-blue)"/>`
    + T(105, 368, "toward shore", { fs: 12, fw: 600, c: "label2" })
    + T(280, 402, "v = √(gD): depth shrinks → front slows, back still fast → water piles up", { fs: 12, fw: 600 })
    + `</svg>`;

  /* --- slopes --- */
  const svgSlopes = `<svg viewBox="0 0 560 405" role="img" aria-label="Left: poured sand forms a cone whose sides sit at the angle of repose. Right: a block on a slope with gravity pulling it downslope and friction holding it back. Below: triggers that tip the balance, and typical angles of repose">`
    + `<defs>${mk("wvs-ah-red", "red")}${mk("wvs-ah-green", "green")}</defs>`
    + T(280, 22, "Slope stability: gravity vs friction", { fs: 16 })
    + T(140, 52, "Angle of repose (sand demo)", { fs: 13 })
    + T(415, 52, "Every slope is a tug-of-war", { fs: 13 })
    /* sand cone: base 40..240 at y=190, apex (140,120) => 35 degrees */
    + `<line x1="20" y1="190" x2="260" y2="190" fill="none" stroke="var(--label)" stroke-width="2"/>`
    + `<polygon points="40,190 140,120 240,190" fill="var(--orange)" fill-opacity="0.45" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M200,190 A40,40 0 0 0 207.2,167.1" fill="none" stroke="var(--red)" stroke-width="2"/>`
    + T(176, 184, "θ", { fs: 14, c: "red" })
    + `<line x1="140" y1="96" x2="140" y2="112" fill="none" stroke="var(--label2)" stroke-width="2"/>`
    + T(140, 88, "pour more: same slope", { fs: 12, fw: 600 })
    + T(140, 210, "θ = angle of repose", { fs: 12, c: "red" })
    + T(140, 226, "steeper than θ → slides back", { fs: 12, fw: 600 })
    /* tug-of-war slope */
    + `<polygon points="300,90 530,200 300,200" fill="var(--fill)" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<rect x="395.6" y="118.9" width="44" height="26" rx="2" fill="var(--orange)" fill-opacity="0.7" stroke="var(--label)" stroke-width="1.5" transform="rotate(25.6 417.6 131.9)"/>`
    + `<line x1="442" y1="146" x2="486" y2="167" fill="none" stroke="var(--red)" stroke-width="3" marker-end="url(#wvs-ah-red)"/>`
    + `<line x1="394" y1="120" x2="356" y2="102" fill="none" stroke="var(--green)" stroke-width="3" marker-end="url(#wvs-ah-green)"/>`
    + T(458, 124, "gravity pulls", { a: "start", fs: 12, c: "red" })
    + T(458, 140, "downslope", { a: "start", fs: 12, c: "red" })
    + T(366, 84, "friction holds", { fs: 12, c: "green" })
    + T(415, 226, "fails when pull > friction", { fs: 12, fw: 600 })
    + `<line x1="20" y1="240" x2="540" y2="240" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(280, 262, "Triggers that tip the balance", { fs: 14 })
    + [["earthquake shaking", 20, 274], ["steepening (road cuts)", 197, 274], ["heavy rain (water)", 374, 274], ["weathering", 20, 314], ["loss of vegetation", 197, 314], ["loading the top", 374, 314]]
      .map((b) => `<rect x="${b[1]}" y="${b[2]}" width="166" height="30" rx="8" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>` + T(b[1] + 83, b[2] + 20, b[0], { fs: 12, fw: 600 })).join("")
    + T(280, 370, "fine sand ≈35° · coarse sand ≈40° · angular pebbles ≈45°", { fs: 13, c: "blue" })
    + T(280, 392, "a little water steepens it (sandcastle); lots of water flattens it", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* --- types of mass wasting --- */
  const rows = [
    ["Creep", 14, "soil, ~cm per year", "teal"],
    ["Slumping", 45, "blocks, ~cm per week", "teal"],
    ["Mudflow", 95, "water + fine mud", "orange"],
    ["Debris flow", 130, "mudflow + big rocks", "orange"],
    ["Avalanche", 180, "dry snow ≤250 km/h", "red"],
    ["Rockfall / slide", 200, "free fall → talus", "red"]
  ];
  const svgMasswaste = `<svg viewBox="0 0 560 430" role="img" aria-label="Mass wasting types from slowest to fastest: creep, slumping, mudflow, debris flow, avalanche, rockfall. Lower left: a turbidity current, a dense cloud of sediment hugging the continental slope under the sea. Lower right: ways to reduce landslide risk">`
    + `<defs>${mk("wvm-ah-label", "label")}</defs>`
    + T(280, 22, "Types of mass wasting: slow → fast", { fs: 16 })
    + `<line x1="150" y1="44" x2="380" y2="44" fill="none" stroke="var(--label)" stroke-width="2" marker-end="url(#wvm-ah-label)"/>`
    + T(144, 48, "SLOW", { a: "end", fs: 12 }) + T(388, 48, "FAST", { a: "start", fs: 12 })
    + rows.map((r, i) => {
        const y = 70 + i * 26;
        return T(24, y + 5, r[0], { a: "start", fs: 13 })
          + `<rect x="150" y="${y - 7}" width="${r[1]}" height="14" rx="4" fill="var(--${r[3]})" fill-opacity="0.75" stroke="none"/>`
          + T(548, y + 5, r[2], { a: "end", fs: 12, fw: 600, c: "label2" });
      }).join("")
    + `<line x1="20" y1="228" x2="540" y2="228" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* submarine */
    + T(20, 248, "Underwater: turbidity current", { a: "start", fs: 13, c: "blue" })
    + `<rect x="20" y="262" width="300" height="118" fill="var(--blue)" fill-opacity="0.18" stroke="none"/>`
    + `<line x1="20" y1="262" x2="320" y2="262" fill="none" stroke="var(--blue)" stroke-width="2"/>`
    + `<path d="M20,286 L110,286 C150,290 220,350 260,368 L320,374 L320,384 L20,384 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="1.5" stroke-linejoin="round"/>`
    + `<path d="M118,284 C150,284 205,330 250,352 C270,360 300,364 318,366 C300,372 270,370 252,364 C210,348 160,300 118,292 Z" fill="var(--orange)" fill-opacity="0.65" stroke="none"/>`
    + T(60, 278, "shelf", { fs: 12, fw: 600, c: "label2" })
    + T(205, 300, "dense muddy cloud", { a: "start", fs: 12, c: "orange" })
    + T(205, 316, "hugs the seafloor", { a: "start", fs: 12, c: "orange" })
    + T(20, 402, "like milk poured into a tank of water;", { a: "start", fs: 12, fw: 600 })
    + T(20, 418, "big submarine slides can trigger tsunamis", { a: "start", fs: 12, fw: 600 })
    /* mitigation */
    + `<rect x="334" y="238" width="206" height="150" rx="10" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(437, 258, "Reduce the risk", { fs: 13, c: "green" })
    + T(344, 282, "• landslide-potential maps", { a: "start", fs: 12, fw: 600 })
    + T(344, 298, "  (old scars, cracks, GPS)", { a: "start", fs: 12, fw: 600, c: "label2" })
    + T(344, 322, "• monitor heavy rain,", { a: "start", fs: 12, fw: 600 })
    + T(344, 338, "  issue warnings", { a: "start", fs: 12, fw: 600 })
    + T(344, 362, "• engineering: replant,", { a: "start", fs: 12, fw: 600 })
    + T(344, 378, "  retaining walls, bolts", { a: "start", fs: 12, fw: 600 })
    + `</svg>`;

  Object.assign(W.DIAGRAMS, {
    oceanwaves: { svg: svgOceanwaves, cap: "Gravity pulls raised water back down, so the wave travels while the water itself circles (forward under the crest, back under the trough), with motion fading out about half a wavelength down. Deep-water waves (wind waves) never feel the bottom; shallow-water waves (tsunamis) drag on it, so their speed depends on depth." },
    tsunami: { svg: svgTsunami, cap: "A subduction-zone earthquake lets the overriding plate spring up (elastic rebound) and lift the water. The long, low wave races across the deep ocean (~1 m tall, jet speed); near shore the depth shrinks, so the front slows, the water bunches up, and the wave grows tall and floods inland." },
    slopes: { svg: svgSlopes, cap: "Poured sand always forms the same slope, the angle of repose, set by friction between grains. Any slope is a tug-of-war between gravity pulling downslope and friction holding it; shaking, steepening, water, weathering, lost vegetation or loading can tip it into failure." },
    masswaste: { svg: svgMasswaste, cap: "Mass wasting ranges from slow creep and slumping through mudflows and debris flows to avalanches and rockfalls. Under the sea, turbidity currents carry dense clouds of sediment down continental slopes. Risk is reduced by landslide-potential maps, rainfall monitoring and warnings, and engineering." }
  });

  /* ================= GLOSSARY ================= */
  const WV = "Waves & tsunami", LS = "Landslides & mass wasting";
  const G = [
    { term: "Restoring force", aka: ["restoring forces"], cat: WV,
      kid: "A restoring force is whatever pulls something back to where it started. For ocean waves it's gravity pulling raised water back down.",
      exam: "The force that returns a displaced medium toward equilibrium; for surface water waves it is gravity (plus surface tension for tiny capillary ripples).",
      example: "A raised water mound falls under gravity, overshoots into a depression, and rebounds, so the wave keeps going.",
      remember: "Restore = put back. Gravity puts the water back.",
      related: ["oceanwaves"] },
    { term: "Amplitude", aka: ["wave height", "wave amplitude"], cat: WV,
      kid: "Amplitude is how tall a wave is: how far the water rises above (or sinks below) its calm level.",
      exam: "The maximum displacement of a wave from its rest position (wave height); for tsunamis ~1 m in the open ocean but up to ~30 m in narrow bays.",
      example: "A tsunami's amplitude grows as it reaches shallow water near shore.",
      remember: "Amplitude = 'amp it up' = how big.",
      related: ["oceanwaves", "tsunami"] },
    { term: "Wave period", aka: ["period", "frequency"], cat: WV,
      kid: "The period is how many seconds pass between one wave top and the next arriving. Frequency is the flip of it: how many waves per second.",
      exam: "The time between successive crests (or troughs) passing a point; frequency = 1/period; wave speed = wavelength/period.",
      example: "Wind waves have periods of ~5–20 s; tsunami waves have periods up to about an hour.",
      remember: "Period = a pause between waves, measured in seconds.",
      related: ["oceanwaves"] },
    { term: "Crest and trough", aka: ["crest", "crests", "wave crest", "wave trough"], cat: WV,
      kid: "The crest is the top of a wave; the trough is the low dip between two waves.",
      exam: "The highest and lowest points of a wave; wavelength is the distance between successive crests (or troughs).",
      example: "Under the crest, water moves forward with the wave; under the trough, it moves backward.",
      remember: "Crest = crown on top; trough = like a feeding trough, low.",
      related: ["oceanwaves"] },
    { term: "Particle motion (water waves)", aka: ["orbital motion", "wave base"], cat: WV,
      kid: "As a wave passes, each bit of water goes around in a little circle and ends up about where it started. The circles get smaller deeper down.",
      exam: "Water particles follow nearly circular (elliptical) forward orbits that shrink with depth and become negligible at about half a wavelength (the wave base).",
      example: "A tsunami with an 840 km wavelength would have a wave base ~420 km deep, far deeper than any ocean, so it always feels the bottom.",
      remember: "Stadium wave: people circle in place; the wave travels.",
      related: ["oceanwaves", "tsunami"] },
    { term: "Deep-water wave", aka: ["deep water wave", "deep-water waves", "short-wavelength wave"], cat: WV,
      kid: "A deep-water wave is one whose wavelength is shorter than the water is deep, so the wave never 'feels' the bottom. Normal wind waves are like this.",
      exam: "A wave with wavelength less than the water depth; particle motion dies out before the bottom and speed depends on wavelength, v = √(gL/2π).",
      example: "Wind waves (wavelengths ~40–600 m) in the km-deep open ocean; a 5-s wave travels ~17 mph, a 20-s wave ~70 mph.",
      remember: "Deep = Doesn't touch the bottom.",
      related: ["oceanwaves"] },
    { term: "Shallow-water wave", aka: ["shallow water wave", "shallow-water waves", "long-wavelength wave"], cat: WV,
      kid: "A shallow-water wave is so long that the ocean is shallow compared with it, so the wave drags on the bottom. Tsunamis are shallow-water waves even in the deep ocean.",
      exam: "A wave with wavelength greater than the water depth; orbits flatten against the seafloor and speed depends only on depth, v = √(gD).",
      example: "HW8: with D = 5 km, v = √(10 × 5000) ≈ 224 m/s (~500 mph).",
      remember: "Shallow compared with the wave, not compared with you.",
      related: ["oceanwaves", "tsunami"] },
    { term: "Capillary wave", aka: ["capillary waves", "ripples"], cat: WV,
      kid: "Capillary waves are the tiny ripples wind first makes on water, smaller than your fingertip.",
      exam: "Very small ripples (wavelengths < ~2 cm) for which surface tension, as well as gravity, acts as a restoring force; the first stage of wind-wave growth.",
      example: "Wind ruffling a pond makes capillary ripples; on the ocean they grow into swell.",
      remember: "Capillary = tiny, like capillary blood vessels.",
      related: ["oceanwaves"] },
    { term: "Fetch", aka: [], cat: WV,
      kid: "Fetch is how much open water the wind gets to blow across. More fetch means bigger waves.",
      exam: "The area (distance) over which wind blows in a uniform direction; with wind speed and duration, it controls the size of wind-driven waves.",
      example: "The open ocean has a huge fetch, so its waves are much larger than waves on a small pond.",
      remember: "The wind has to 'fetch' the waves from far away.",
      related: ["oceanwaves"] },
    { term: "Swell", aka: ["open ocean swell", "ocean swell"], cat: WV,
      kid: "Swell is the long, smooth, rolling waves in the open ocean after the wind has built them up.",
      exam: "Well-developed, longer-wavelength, longer-period wind waves (periods ~5–20 s) that roll across the open ocean.",
      example: "On a research ship in the open ocean, Prof. Long rode swell of about 3–4 m.",
      remember: "Swell = the waves have swelled up.",
      related: ["oceanwaves"] },
    { term: "Whitecapping", aka: ["whitecaps", "whitecap"], cat: WV,
      kid: "Whitecaps are the white foamy tops when strong wind blows spray off waves. That spray wastes the wind's energy.",
      exam: "Wind blowing spray off wave crests; a cause of energy loss that limits wave growth because the wind lofts spray instead of pushing up the wave.",
      example: "On very windy days whitecaps help keep wave amplitudes down.",
      remember: "White tops = wasted wind.",
      related: ["oceanwaves"] },
    { term: "Wave interference", aka: ["constructive interference", "destructive interference", "interference", "superposition"], cat: WV,
      kid: "When two sets of waves meet, they add up. Top + top makes a bigger wave; top + bottom cancels out.",
      exam: "Superposition of wave trains: constructive interference (crest + crest, trough + trough) adds amplitudes; destructive interference (crest + trough) cancels them.",
      example: "Waves from two storms can add constructively into a rogue wave.",
      remember: "Construct = build up; destroy = cancel.",
      related: ["oceanwaves"] },
    { term: "Rogue wave", aka: ["rogue waves"], cat: WV,
      kid: "A rogue wave is a surprise giant wave in the open ocean, made when several wave sets stack up at the same spot.",
      exam: "An unusually large wave (heights up to ~100 ft) produced by massive constructive interference of multiple wave trains; very damaging to ships, especially long ones.",
      example: "Cruise ships and long cargo ships have been damaged by rogue waves.",
      remember: "Rogue = goes off on its own, way bigger than the rest.",
      related: ["oceanwaves"] },
    { term: "Tsunami", aka: ["tsunamis", "tidal wave", "harbor wave"], cat: WV,
      kid: "A tsunami is a giant, super-long ocean wave made when the seafloor or a big chunk of land suddenly shoves the water. It's small at sea and huge at the coast.",
      exam: "A long-wavelength shallow-water wave caused by rapid vertical displacement of water (mostly subduction-zone earthquakes; also landslides, eruptions, impacts); amplitude grows as depth decreases near shore.",
      example: "2004 Indian Ocean (Sumatra-Andaman) and 2011 Japan (Tohoku) tsunamis.",
      remember: "Tsu = harbor, nami = wave. Not a 'tidal wave': tides aren't involved.",
      related: ["tsunami", "oceanwaves"] },
    { term: "Megathrust", aka: ["megathrust earthquake", "subduction megathrust"], cat: WV,
      kid: "The megathrust is the giant sloping crack where one plate dives under another. Earth's biggest earthquakes happen on it.",
      exam: "The shallow interface between the subducting and overriding plates at a subduction zone; a thrust fault that hosts the largest earthquakes and generates most tsunamis.",
      example: "Megathrust earthquakes caused the 2004 Sumatra and 2011 Tohoku tsunamis.",
      remember: "Mega + thrust = the biggest thrust fault.",
      related: ["tsunami"] },
    { term: "Elastic rebound", aka: ["elastic rebound theory"], cat: WV,
      kid: "Elastic rebound is when rock that was slowly bent by stuck plates suddenly snaps back, like a bent ruler you let go of.",
      exam: "Sudden release of elastic strain accumulated across a locked fault; at a subduction zone the overriding plate springs back up, displacing the water column and triggering a tsunami.",
      example: "The animation in class: the locked plate is dragged down, then pops up in the earthquake.",
      remember: "Rebound = bounce back.",
      related: ["tsunami"] },
    { term: "Thrust fault", aka: ["reverse fault", "thrust faulting", "reverse faulting"], cat: WV,
      kid: "A thrust (reverse) fault pushes one block of rock up and over another, so the ground moves partly up-and-down.",
      exam: "A fault in which the hanging wall moves up relative to the footwall under compression; its vertical component of motion can displace water and trigger tsunamis.",
      example: "HW8: subduction-zone megathrust earthquakes are reverse/thrust faulting, which is why they cause tsunamis.",
      remember: "Thrust = shove up.",
      related: ["tsunami"] },
    { term: "Strike-slip fault", aka: ["strike slip fault", "strike-slip", "transform fault"], cat: WV,
      kid: "A strike-slip fault is where two blocks slide sideways past each other, so there's almost no up-and-down motion.",
      exam: "A fault with horizontal motion parallel to the fault; with no significant vertical displacement of the seafloor, it generally does not generate tsunamis.",
      example: "Class poll: the San Andreas (strike-slip) would not make the tsunami shown in the movie San Andreas.",
      remember: "Strike-slip = slide sideways.",
      related: ["tsunami"] },
    { term: "Bunching up near shore", aka: ["shoaling", "wave steepening"], cat: WV,
      kid: "As a tsunami reaches shallow water its front slows down but the back keeps coming fast, so the water piles up into a tall wave.",
      exam: "As seafloor depth decreases, a shallow-water wave's front slows (v = √(gD)) while the rear is still fast, so water bunches up, the wave steepens and its amplitude grows.",
      example: "Tsunamis go from ~1 m in the open ocean to 6–15 m near shore and up to ~30 m in narrow bays.",
      remember: "Highway pile-up: front brakes, back keeps coming.",
      related: ["tsunami"] },
    { term: "Tide gauge", aka: ["tide gauges", "seafloor pressure sensor", "pressure sensors"], cat: WV,
      kid: "Tide gauges measure the height of the sea at the coast; seafloor pressure sensors feel how much water is above them. Both can tell if a tsunami really formed.",
      exam: "Instruments measuring sea level (tide gauges) or the water column above the seafloor (pressure sensors, first activated 2003); used to confirm whether an earthquake generated a tsunami.",
      example: "Most M7.5+ earthquakes do not make tsunamis, so warning centers check tide gauges and cancel warnings if no wave appears.",
      remember: "Gauge = measure the sea.",
      related: ["tsunami"] },
    { term: "Tsunami warning system", aka: ["tsunami warning center", "tsunami warning centers", "tsunami warning"], cat: WV,
      kid: "A tsunami warning system spots big undersea earthquakes, checks whether a wave formed, and warns coasts in time to escape.",
      exam: "NOAA's Pacific tsunami warning centers (Hawaii and Alaska, established 1949) detect, locate and size earthquakes, model wave paths, and monitor tide gauges and seafloor pressure sensors.",
      example: "Created after the 1946 Aleutian tsunami killed 159 people in Hilo, Hawaii; the Indian Ocean had no system in 2004.",
      remember: "Detect the quake, check the sea, warn the coast.",
      related: ["tsunami"] },
    { term: "Cascadia subduction zone", aka: ["Cascadia"], cat: WV,
      kid: "Cascadia is a subduction zone off the coast of the U.S. Pacific Northwest that can make a giant earthquake and tsunami.",
      exam: "The subduction zone off the U.S. Pacific Northwest, similar to Sumatra; it could generate a great earthquake and a tsunami along the whole West Coast (last one in 1700).",
      example: "The 1700 Cascadia tsunami was recorded in Japan.",
      remember: "Cascadia = Cascade mountains' coast.",
      related: ["tsunami"] },
    { term: "Mass wasting", aka: ["mass movement", "mass movements"], cat: LS,
      kid: "Mass wasting is any time rock, dirt, mud, snow or ice moves downhill because gravity pulls it. Landslides are one kind.",
      exam: "Downslope motion of rock, soil, sediment, snow or ice driven by gravity acting on a sloping surface; the initial step in sediment transport.",
      example: "Creep, slumping, mudflows, debris flows, avalanches, rockfalls, and submarine turbidity currents.",
      remember: "The mass 'wastes away' downhill.",
      related: ["slopes", "masswaste"] },
    { term: "Angle of repose", aka: ["angle of rest"], cat: LS,
      kid: "The angle of repose is the steepest slope a pile of loose grains (like sand) can have before it slides. Pour sand and it always makes that slope.",
      exam: "The steepest stable slope angle of a loose granular material, a material property set by grain friction (size, shape, roughness): ~35° fine sand, ~40° coarse sand, ~45° angular pebbles.",
      example: "Prof. Long's sand-pile demo; slopes steeper than the angle of repose are vulnerable to mass wasting.",
      remember: "Repose = rest: the angle at which the grains can rest.",
      related: ["slopes"] },
    { term: "Granular material", aka: ["granular materials", "loose granular material"], cat: LS,
      kid: "A granular material is made of lots of separate grains, like sand, gravel or a pile of rocks.",
      exam: "Material composed of discrete particles (sand, gravel, pebbles) whose stability on a slope is controlled by friction between grains.",
      example: "The 'brown decorative stone granules' poured in class.",
      remember: "Granular = grains.",
      related: ["slopes"] },
    { term: "Slope failure", aka: ["slope stability", "slope instability"], cat: LS,
      kid: "Slope failure is the moment a hillside gives up and slides because gravity's pull is stronger than what's holding it.",
      exam: "Failure that occurs when the downslope pull of gravity exceeds the resisting (frictional) force, often along weak bedding planes, joints or saturated layers.",
      example: "Triggers: shaking, steepening, loading, weathering, loss of vegetation, excess water.",
      remember: "Pull > grip = fail.",
      related: ["slopes"] },
    { term: "Friction", aka: ["frictional force", "resisting force"], cat: LS,
      kid: "Friction is the grip between surfaces that stops them from sliding. Rough grains grip better than smooth ones.",
      exam: "The force resisting sliding between surfaces or grains; in slope stability it opposes gravity's downslope pull and sets the angle of repose.",
      example: "Too much water reduces friction between sand grains, so slopes fail.",
      remember: "Friction = grip.",
      related: ["slopes"] },
    { term: "Bedding plane", aka: ["bedding planes", "joints", "failure surface"], cat: LS,
      kid: "A bedding plane is the boundary between two layers of sedimentary rock, a weak spot where a hillside can slide.",
      exam: "The surface separating layers of sedimentary rock; with joints, saturated clay/sand layers, shale and foliation, a common weak failure surface for landslides.",
      example: "Photo from Taiwan: a hillside slid along a tilted bedding plane.",
      remember: "Layers like a stack of pancakes: the top one slides off.",
      related: ["slopes"] },
    { term: "Regolith", aka: [], cat: LS,
      kid: "Regolith is the loose layer of broken rock, soil and dirt covering solid bedrock.",
      exam: "Loose, non-cemented rock particles and soil covering Earth's surface; slides often fail at the regolith-bedrock contact.",
      example: "Debris slides are made mostly of regolith.",
      remember: "Rego-'lith' = loose rock blanket.",
      related: ["slopes", "masswaste"] },
    { term: "Creep", aka: ["soil creep"], cat: LS,
      kid: "Creep is soil sliding downhill so slowly (about centimeters a year) that you only notice from bent trees and tilted gravestones.",
      exam: "The slowest mass wasting: gradual downhill movement of soil (~cm/yr), driven by seasonal wetting/drying and freezing/thawing.",
      example: "Curved tree trunks and tilted gravestones in old New England cemeteries.",
      remember: "Creep = creepy slow.",
      related: ["masswaste"] },
    { term: "Slump", aka: ["slumping", "slumps"], cat: LS,
      kid: "A slump is a chunk of hillside that slides down in one piece along a curved crack.",
      exam: "Slow mass wasting in which coherent blocks slide along a curved failure surface (~cm/week); crater walls steeper than the angle of repose also slump.",
      example: "Slow-moving slumps in California landslide areas.",
      remember: "Slump = sit down in a heap, all in one piece.",
      related: ["masswaste"] },
    { term: "Mudflow", aka: ["mudflows", "mudslide", "mudslides"], cat: LS,
      kid: "A mudflow is a river of mud: water mixed with fine dirt rushing downhill.",
      exam: "A fast-moving slurry of water and fine sediment, common in tropical settings with abundant rainfall.",
      example: "The Oso, Washington mudslide (2014) followed weeks of heavy rain.",
      remember: "Mud + flow.",
      related: ["masswaste"] },
    { term: "Debris flow", aka: ["debris flows"], cat: LS,
      kid: "A debris flow is a mudflow full of rocks and boulders, even more dangerous.",
      exam: "A mudflow carrying many large rocks; faster than slumping and creep.",
      example: "The 2026 Nepal-Tibet floods included flash floods and debris flows after a rock-ice avalanche.",
      remember: "Debris = junk: mud plus all the junk.",
      related: ["masswaste"] },
    { term: "Lahar", aka: ["lahars"], cat: LS,
      kid: "A lahar is a volcanic mudflow: volcano ash mixed with rain or melted ice, rushing down a valley.",
      exam: "A volcanic mud or debris flow formed when volcanic ash mixes with water from heavy rain or melted glacial ice.",
      example: "Covered in the volcano unit and again as a type of mass wasting.",
      remember: "Lahar = volcano ash + water = mud.",
      related: ["masswaste"] },
    { term: "Avalanche", aka: ["avalanches", "dry avalanche", "wet avalanche"], cat: LS,
      kid: "An avalanche is snow (or rock) suddenly rushing down a mountain. Dry powdery ones are super fast; wet heavy ones are slower but still deadly.",
      exam: "Rapid mass wasting: dry snow avalanches glide on pressurized air (up to ~250 km/h); wet avalanches move as a viscous slurry (~30 km/h); both recur in avalanche chutes.",
      example: "The skier video in class triggering a dry avalanche behind him.",
      remember: "Dry = flies; wet = like wet concrete.",
      related: ["masswaste"] },
    { term: "Rockfall", aka: ["rockfalls", "rock slide", "rock slides", "debris slide", "debris avalanche"], cat: LS,
      kid: "A rockfall is rock breaking off a cliff and falling straight down. A rock slide is rock sliding fast down a slope.",
      exam: "The fastest mass wasting: free fall of bedrock or regolith (rockfall) or sudden sliding along a failure surface (rock/debris slides, up to ~300 km/h on a cushion of air).",
      example: "Undercut sea cliffs, like the collapsed Azure Window in Malta.",
      remember: "Rock + fall = gravity's express elevator.",
      related: ["masswaste"] },
    { term: "Talus", aka: ["talus slope", "talus pile"], cat: LS,
      kid: "Talus is the pile of broken rocks at the bottom of a cliff, left by rockfalls.",
      exam: "Accumulation of rock blocks at the base of a slope from rockfalls and slides.",
      example: "Piles of angular rock below mountain cliffs.",
      remember: "Talus sits at the toes of the slope.",
      related: ["masswaste"] },
    { term: "Submarine mass wasting", aka: ["submarine landslide", "submarine slump", "submarine debris flow", "underwater landslide"], cat: LS,
      kid: "Submarine mass wasting is landslides under the sea, usually off the edge of a continent.",
      exam: "Gravity-driven movement of sediment on underwater slopes (submarine slumps, debris flows, turbidity currents); can be much larger than slides on land and can trigger tsunamis.",
      example: "Mapped giant submarine slides around Hawaii stretch for hundreds of km.",
      remember: "Same gravity, just underwater.",
      related: ["masswaste", "tsunami"] },
    { term: "Turbidity current", aka: ["turbidity currents"], cat: LS,
      kid: "A turbidity current is a heavy, muddy cloud of water and sediment that races down the seafloor, hugging the bottom.",
      exam: "A dense, turbulent sediment-water flow that moves downslope along the seafloor (often ~10 mph or more); a common type of submarine mass wasting.",
      example: "Lab demo: milk released into a tank of water flows along the bottom as a 'base surge'.",
      remember: "Turbid = cloudy, murky water.",
      related: ["masswaste"] },
    { term: "Continental shelf", aka: ["continental slope", "continental shelves"], cat: LS,
      kid: "The continental shelf is the shallow underwater edge of a continent; past it, the seafloor slopes steeply down to the deep ocean.",
      exam: "The shallow, submerged margin of a continent; its seaward slope is where submarine mass wasting and turbidity currents commonly occur.",
      example: "Submarine mass wasting moves material around on continental shelves.",
      remember: "A shelf the continent sits on, with a steep drop at the edge.",
      related: ["masswaste"] },
    { term: "Landslide-potential map", aka: ["landslide hazard map", "landslide-potential maps", "hazard map"], cat: LS,
      kid: "A landslide-potential map shows which places are most likely to have landslides, so people know where not to build.",
      exam: "A map built from geologic mapping of past failures (scarps, hummocky land) and current instability (cracked or bulging ground, survey/GPS movement) to identify at-risk areas.",
      example: "USGS landslide hazard mapping; detailed risk maps of Portuguese Bend near Los Angeles.",
      remember: "Where it slid before, it will slide again.",
      related: ["masswaste"] },
    { term: "Slope engineering", aka: ["retaining wall", "retaining walls", "rock bolts", "re-vegetation", "revegetation"], cat: LS,
      kid: "Slope engineering means fixing a slope so it won't slide: planting trees whose roots hold the soil, building walls, bolting rocks or covering road cuts in concrete.",
      exam: "Engineering the environment to stabilize slopes: re-vegetation, retaining walls, rock bolts, concrete facing; useful but can have unintended consequences.",
      example: "Japan covers most road cuts in concrete.",
      remember: "Roots, walls, bolts.",
      related: ["masswaste"] },
    { term: "Oso mudslide", aka: ["Oso", "Oso landslide"], cat: LS,
      kid: "In March 2014 a hillside near Oso, Washington collapsed after weeks of heavy rain and buried a neighborhood. 43 people died.",
      exam: "March 22, 2014 mudslide near Oso, Washington: after relentless, far-above-average rain, a tree-covered hillside failed without warning, burying nearly 50 houses; 43 deaths (Jarvis reading).",
      example: "Illustrates rain-triggered slope failure and why monitoring precipitation and mapping hazards matter.",
      remember: "Oso: rain, then no warning.",
      related: ["masswaste", "slopes"] }
  ];
  const taken = new Set();
  W.GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => taken.add(String(n).toLowerCase())));
  G.forEach((g) => {
    if (taken.has(g.term.toLowerCase())) return;
    const aka = (g.aka || []).filter((n) => !taken.has(n.toLowerCase()));
    W.GLOSSARY.push(Object.assign({}, g, { aka, first: false }));
    [g.term].concat(aka).forEach((n) => taken.add(n.toLowerCase()));
  });

  /* ================= MUSTKNOW ================= */
  W.MUSTKNOW.push({
    group: "Waves & tsunami",
    items: [
      { k: "Ocean waves: restoring force and causes", v: "Gravity is the restoring force; waves are caused by vertical displacements (earthquakes, landslides) or, most commonly, wind", trick: "'Up, down, pass it on.'" },
      { k: "Wave characteristics", v: "Amplitude (height), wavelength, period (frequency = 1/period), speed = wavelength ÷ period", trick: "'Same words as seismic waves.'" },
      { k: "Particle motion", v: "Nearly circular orbits (forward under crest, back under trough) that shrink with depth and die out at ~½ wavelength", trick: "'Stadium wave: people circle, the wave travels.'" },
      { k: "Deep- vs shallow-water waves", v: "Deep: wavelength < depth (wind waves), speed set by wavelength, √(gL/2π). Shallow: wavelength > depth (tsunami), speed √(gD)", trick: "'Depth compared with wavelength.'" },
      { k: "Wind-wave size", v: "Grows from small ripples (more area to push); depends on wind speed, duration and fetch", trick: "'S-D-F.'" },
      { k: "Interference and rogue waves", v: "Constructive (crest + crest) adds, destructive (crest + trough) cancels; constructive interference → rogue waves (~100 ft), dangerous to ships", trick: "'Stack the crests, sink the ship.'" },
      { k: "Tsunami triggers", v: "Mostly subduction-zone earthquakes (≳M7.5; thrust faulting + elastic rebound lift the water); also landslides, volcanic/island collapse, impacts; strike-slip rarely", trick: "'Shove the water up.'" },
      { k: "Tsunami = shallow-water wave", v: "Wavelength hundreds of km ≫ ocean depth 2–5 km; v = √(gD) ≈ 224 m/s for D = 5 km (jet-plane speed); ~1 m tall offshore", trick: "'Jet-plane wave.'" },
      { k: "Why tsunamis grow at the shore", v: "Depth decreases → front slows, rear still fast → water bunches up, steepens, amplitude grows (6–15 m; ~30 m in narrow bays)", trick: "'Highway pile-up.'" },
      { k: "Tsunami vs wind wave; warnings", v: "Arrives as rapid flooding and recession, waves 10–60 min apart; warning signs: shaking, sea drawing back → high ground; NOAA Pacific centers + tide gauges and pressure sensors", trick: "'Shake, drain, run uphill.'" }
    ]
  });
  W.MUSTKNOW.push({
    group: "Landslides & mass wasting",
    items: [
      { k: "Mass wasting", v: "Downslope motion of rock, soil, sediment, snow or ice, driven by gravity acting on a slope", trick: "'Gravity always wins eventually.'" },
      { k: "Slope stability", v: "Competition between gravity (downslope pull) and friction/resisting forces; fails when pull > resistance, often on weak planes", trick: "'Tug-of-war.'" },
      { k: "Angle of repose", v: "Steepest stable slope of a granular material, set by grain friction: fine sand ~35°, coarse sand ~40°, angular pebbles ~45°; steeper = vulnerable", trick: "'Pour sand: same slope every time.'" },
      { k: "Water and slopes", v: "A little water raises the angle of repose (sandcastle); lots of water removes grain friction and lowers it, so heavy rain triggers slides", trick: "'Sandcastle vs mush.'" },
      { k: "Triggers for slope failure", v: "Earthquake shaking, changing the slope angle (river incision, road cuts), loading, weathering, loss of vegetation, excess precipitation", trick: "'Shake, steepen, soak, strip.'" },
      { k: "Types on land, slow → fast", v: "Creep (cm/yr) → slumping (cm/week) → mudflows, debris flows, lahars → avalanches, rockfalls/slides", trick: "'Creepy Slugs Make Delicious Avocado Rolls.'" },
      { k: "Submarine mass wasting", v: "Slumps, debris flows and turbidity currents move material on continental shelves; turbidity current = dense sediment cloud hugging the seafloor; can trigger tsunamis", trick: "'Milk in the tank.'" },
      { k: "Mitigating landslide risk", v: "Landslide-potential maps, monitoring excess precipitation and warnings, engineering (re-vegetation, retaining walls, rock bolts)", trick: "'Map, monitor, engineer.'" },
      { k: "Oso mudslide (reading)", v: "2014, Washington: weeks of far-above-average rain, collapse without warning, 43 deaths", trick: "'Rain, then no warning.'" }
    ]
  });

  /* ================= PLAN HOOK ================= */
  W.PACK_WAVES_IDS = ["oceanwaves", "tsunami", "slopes", "masswaste"];
})();
