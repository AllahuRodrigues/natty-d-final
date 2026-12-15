/* EPS 1000 mock FINAL exams f1-f5. Plain data, no imports.
   Format (inferred, see each focus): 10 questions x 10 points = 100 points, 180 minutes,
   exactly one quantitative question (<=10% of points), equations given in the problem.
   Written for practice; none of these is a real past exam question. */
window.EXAMS = window.EXAMS || [];

/* ===================== MOCK FINAL 1 (diagnostic) ===================== */
window.EXAMS.push({
  id: "f1", title: "Mock Final 1", set: "final", minutes: 100,
  focus: "Diagnostic (easier): one straight key-point question per course block, start to finish. Format confirmed by Prof. Long on Ed: 10 questions x 10 points, designed for ~100 minutes (you may use the full 3.5-hour block) (Prof. Long said the quantitative question is 'no more than one question out of ten', i.e. at most 10% of points). Q10 is the one quantitative problem: tsunami speed, modeled on HW8.",
  questions: [
    { title: "1. Energy sources and the mobile Earth", area: "energy", parts: [
      { label: "a", pts: 4, cid: "srcs",
        prompt: "What are the three sources of energy for natural disasters? For each source, name one type of disaster it powers and say briefly where that energy comes from. (~1 sentence or bullet point each) [4 points]",
        rubric: [
          {pts: 1, text: "Geological disasters (earthquakes, volcanoes): heat in Earth's interior, left over from planet formation plus radioactive decay", kw: ["interior","radioactiv","geolog","formation"]},
          {pts: 1, text: "Meteorological disasters (hurricanes, floods, tornadoes): energy from the Sun (fusion of H into He)", kw: ["sun","solar","meteorolog","fusion"]},
          {pts: 1, text: "Cosmological disasters (impacts): energy in planetary orbits = kinetic + gravitational potential energy", kw: ["orbit","kinetic","potential","cosmolog","impact"]},
          {pts: 1, text: "All three trace back to the Big Bang / formation of the solar system (or: they can interact, e.g. tides)", kw: ["big bang","solar system","tide"]}
        ],
        model: "(1) Geological disasters (earthquakes, volcanoes) are powered by heat in Earth's interior: heat left over from the planet's formation plus heat from radioactive decay. (2) Meteorological disasters (hurricanes, tornadoes, floods) are powered by energy from the Sun, made by fusion of hydrogen into helium. (3) Cosmological disasters (asteroid and comet impacts) are powered by energy in planetary orbits: kinetic energy of motion plus gravitational potential energy. (4) All three ultimately trace back to the Big Bang and the formation of the solar system, and they can interact: Earth's tides are one example.",
        simple: "Earthquakes and volcanoes run on heat inside the Earth. Storms run on sunshine. Space rocks hitting us run on their own speed and height in orbit."},
      { label: "b", pts: 3, cid: "heatcap",
        prompt: "Prof. Long says that water essentially 'holds' a lot of energy. Which two material properties of water is she talking about, and why do they make Earth's abundant water such an important driver of natural disasters? (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "High heat capacity: it takes a lot of energy to raise water's temperature, so oceans store a lot of heat", kw: ["heat capacity","specific heat","store"]},
          {pts: 1, text: "High latent heat: evaporating water absorbs a lot of energy, condensing (or freezing) releases it", kw: ["latent","evaporat","condens","phase"]},
          {pts: 1, text: "So water soaks up solar energy and carries it into the atmosphere, then dumps it during condensation, powering storms and hurricanes", kw: ["storm","hurricane","release","atmospher"]}
        ],
        model: "(1) Water has a very high heat capacity: it takes a lot of energy to raise its temperature, so the oceans store huge amounts of solar heat. (2) Water also has a very high latent heat: evaporating it absorbs a large amount of energy without changing its temperature, and condensing it (or freezing it) releases that energy again. (3) So water picks up the Sun's energy at the ocean surface, carries it into the atmosphere as vapor, and releases it as latent heat when it condenses. That released heat is what powers thunderstorms and hurricanes.",
        simple: "Water is like a big battery. It soaks up lots of the Sun's heat, carries it up into the air, and lets it all out in clouds, and that energy feeds storms."},
      { label: "c", pts: 3, cid: "convect",
        prompt: "What is thermal convection, and why does it happen? Name the two 'mobile' parts of the Earth system that convection gives us, and the kind of disaster each one drives. (~2-3 sentences or bullet points; a sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "Convection: heated material becomes less dense and rises, cooler denser material sinks, setting up a circulation that carries heat from a hot place to a cold place", kw: ["dens","rise","sink","circulat","heat"]},
          {pts: 1, text: "Mantle convection gives a mobile surface: plate tectonics, which drives earthquakes and volcanoes", kw: ["mantle","plate","earthquake","volcan"]},
          {pts: 1, text: "Atmospheric (and ocean) convection gives a mobile atmosphere: atmospheric circulation, which drives storms and other weather disasters", kw: ["atmospher","circulation","storm","weather"]}
        ],
        model: "(1) Convection happens when a fluid is heated from below or cooled from above: hot material expands, becomes less dense and rises, while cold, denser material sinks, so a circulating flow carries heat from the hot region to the cold one (lava-lamp analogy). (2) In the solid but slowly flowing mantle, convection gives us a mobile surface: plate tectonics, which causes earthquakes and volcanoes. (3) In the atmosphere (and oceans), convection driven by solar heating gives us a mobile atmosphere: atmospheric circulation, which drives storms, hurricanes and floods. [Sketch: convection cell, hot rising on one side, cold sinking on the other.]",
        simple: "Hot stuff floats up and cold stuff sinks, so it goes round and round like a lava lamp. Inside the Earth that moves the plates; in the air it makes the weather."}
    ]},
    { title: "2. Plate boundaries and earthquakes", area: "earthquakes", parts: [
      { label: "a", pts: 6, cid: "bndquakes",
        prompt: "For each of the three types of plate boundaries (divergent, convergent, and transform): what type of fault is typical there, and are earthquakes typically big, medium, or small? Explain why for each. (~1-2 sentences or bullet points each) [6 points]",
        rubric: [
          {pts: 2, text: "Divergent: normal faults; small earthquakes, because the lithosphere is hot and thin and in tension (rocks are weak in tension), so it fails easily before much stress builds up", kw: ["normal","small","hot","thin","tension"]},
          {pts: 2, text: "Transform: strike-slip faults; medium (can be large) earthquakes, moderate temperature and thickness, modest frictional contact", kw: ["strike","medium","moderate","slide"]},
          {pts: 2, text: "Convergent: reverse/thrust faults; largest earthquakes (M9 at subduction zones), because cold, thick plates in compression have a huge locked frictional contact and the over-riding plate bends and stores lots of energy", kw: ["reverse","thrust","largest","cold","compress","subduct"]}
        ],
        model: "(1) Divergent (spreading centers): normal faults. Earthquakes are small, because the lithosphere there is hot and thin and is being pulled apart; rocks are weak in tension, so they fail easily before much stress can build up. (2) Transform: strike-slip faults. Earthquakes are medium (they can still be large, e.g. San Andreas), because temperature and plate thickness are moderate, giving a modest frictional contact. (3) Convergent: reverse (thrust) faults. These have the largest earthquakes, up to magnitude 9 at subduction zones, because cold, thick, stiff plates are in compression (rocks are strong in compression) with a huge frictional contact area; the over-riding plate bends and stores enormous elastic energy before it fails.",
        simple: "Where plates pull apart, the rock is hot and thin and breaks easily: small quakes. Where they slide past: medium quakes. Where they crash together: cold thick rock stores tons of energy, so the biggest quakes."},
      { label: "b", pts: 4, cid: "rebound",
        prompt: "Explain the elastic rebound theory of earthquakes. How did the slider-block (brick) demonstration in class illustrate it? (~3-4 sentences or bullet points; a sketch may help) [4 points]",
        rubric: [
          {pts: 1, text: "Plates move steadily, but friction locks the fault, so rocks on either side bend and store elastic strain energy", kw: ["lock","friction","bend","strain","store"]},
          {pts: 1, text: "When stress exceeds the frictional strength, the fault slips suddenly", kw: ["exceed","slip","sudden","rupture"]},
          {pts: 1, text: "Rocks snap back ('rebound') to new positions; the released energy travels out as seismic waves", kw: ["rebound","snap","seismic wave","release"]},
          {pts: 1, text: "Slider block: pulling steadily on a spring/rubber band attached to a brick gives stick-slip: stretch builds while the brick sticks, then it jumps", kw: ["stick","slip","spring","rubber","brick"]}
        ],
        model: "(1) Tectonic plates move steadily, but the fault between them is locked by friction, so the rocks on either side bend and store elastic strain energy. (2) Eventually the stress exceeds the frictional strength of the fault, and it slips suddenly. (3) The bent rocks snap back (rebound) toward an unstrained shape in their new positions, and that stored energy is released as seismic waves: the earthquake. (4) The slider-block demonstration shows this stick-slip behavior: pulling a brick steadily with a spring or rubber band, the band stretches while the brick sticks (strain building), then the brick lurches forward all at once (the earthquake), and the cycle repeats.",
        simple: "It's like bending a ruler until it snaps back. The plates keep pushing, the fault is stuck, the rock bends and bends, then it slips all at once and shakes everything."}
    ]},
    { title: "3. Magmas and volcanoes", area: "volcanoes", parts: [
      { label: "a", pts: 5, cid: "magmaprops",
        prompt: "Compare mafic and felsic magmas. In your answer, describe 1) how they differ in composition, 2) why that difference changes their viscosity, and 3) what that means for their volatile content and how dangerous their eruptions are. (~1-2 sentences or bullet points each) [5 points]",
        rubric: [
          {pts: 1, text: "Felsic = more silica (SiO₂, >65%); mafic = less silica (<~50-55%), more Fe and Mg", kw: ["silica","sio2","more","less"]},
          {pts: 2, text: "Silica forms silicate tetrahedra that link into chains and sheets, making felsic magma sticky (high viscosity); mafic magma is runny (low viscosity). (Temperature and crystals also matter: mafic is hotter)", kw: ["tetrahedr","chain","sheet","viscos","sticky","runny"]},
          {pts: 2, text: "Viscous felsic magma traps volatiles (H₂O, CO₂), pressure builds, explosive dangerous eruptions; gas escapes mafic magma easily, gentle eruptions", kw: ["volatile","trap","explos","escape","gas"]}
        ],
        model: "(1) Felsic magma has more silica (SiO₂, above ~65%); mafic magma has less (below ~50–55%) and more iron and magnesium. (2) Silicon and oxygen form silicate tetrahedra that link together into chains and sheets. The more silica, the more linking, so felsic magma is very viscous (sticky, like bread dough) and mafic magma has low viscosity (runny, like honey). Mafic magmas are also hotter, which lowers viscosity further. (3) Sticky felsic magma traps volatiles (H₂O and CO₂), so gas pressure builds until it erupts explosively, like a shaken soda bottle. Gas escapes easily from runny mafic magma, so its eruptions are gentle lava flows. Felsic volcanoes are therefore much more dangerous.",
        simple: "Felsic magma has lots of silica, which links up and makes it thick like dough. Thick magma traps gas, so it blows up. Mafic magma is runny like honey, the gas bubbles out, and it just flows."},
      { label: "b", pts: 5, cid: "volctypes",
        prompt: "Consider a volcano in a subduction zone such as Japan and a volcano in an oceanic hotspot setting such as Hawai'i. Which setting is likely to have a stratovolcano and which a shield volcano? Explain why, including what each volcano looks like. (~2-3 sentences or bullet points each; a sketch may help) [5 points]",
        rubric: [
          {pts: 1, text: "Japan (subduction zone): stratovolcano (composite)", kw: ["japan","strato","composite"]},
          {pts: 2, text: "Because subduction magmas are felsic and volatile-rich: viscous lava does not travel far, explosive eruptions build steep cones of alternating ash and lava layers", kw: ["felsic","volatile","steep","layer","ash","explos"]},
          {pts: 1, text: "Hawai'i (hotspot): shield volcano", kw: ["hawai","shield"]},
          {pts: 1, text: "Because hotspot magma is mafic, low-viscosity: runny lava flows travel far and build a broad, gently sloping dome (three V's: viscosity, volatiles, volume)", kw: ["mafic","runny","broad","gentle","flow","volume"]}
        ],
        model: "(1) The subduction-zone volcano (Japan) is likely a stratovolcano (composite volcano), e.g. Mount Fuji. (2) Subduction magmas are felsic and volatile-rich: the viscous lava cannot flow far before it freezes, and explosive eruptions throw out ash, so the volcano builds up as a steep, cone-shaped stack of alternating ash and lava layers. (3) The hotspot volcano (Hawai'i) is a shield volcano. (4) Hotspot magma is mafic, low-viscosity and gas-poor, so runny basalt lava flows travel long distances, and the huge volume of erupted lava builds a broad, gently sloping dome shaped like a warrior's shield. Shape is controlled by the three V's: viscosity, volatiles and volume. [Sketch: steep layered cone vs. wide low dome.]",
        simple: "Japan's thick, gassy magma piles up close to the vent into a tall steep cone. Hawai'i's runny lava spreads out far and makes a wide, flat mountain like a shield."}
    ]},
    { title: "4. Earth's climate and climate change", area: "climate", parts: [
      { label: "a", pts: 4, cid: "greenhouse",
        prompt: "Explain how the greenhouse effect works. In your answer, name the parts of the spectrum involved and two important greenhouse gases. (~3-4 sentences or bullet points; a sketch may help) [4 points]",
        rubric: [
          {pts: 1, text: "Sunlight arrives mostly as visible light and warms the surface", kw: ["visible","sunlight","solar"]},
          {pts: 1, text: "Earth re-radiates energy as infrared", kw: ["infrared","re-radiat","radiat"]},
          {pts: 1, text: "Greenhouse gases such as CO₂ and H₂O absorb and re-emit the infrared, trapping energy", kw: ["co2","h2o","water vapor","absorb","trap"]},
          {pts: 1, text: "So the atmosphere and surface are warmer than they would be from the simple power-in = power-out balance alone", kw: ["warm","balance","steady","temperature"]}
        ],
        model: "(1) Energy from the Sun arrives mostly in the visible part of the spectrum and passes through the atmosphere to warm Earth's surface. (2) The warm surface radiates energy back out as infrared radiation (blackbody radiation). (3) Greenhouse gases, mainly CO₂ and H₂O, absorb that infrared and re-radiate part of it back down, trapping energy in the lower atmosphere. (4) So the balance between energy in and energy out settles at a higher surface temperature than it would without greenhouse gases. [Sketch: yellow arrows in, red wavy arrows out, some bounced back by gas molecules.]",
        simple: "Sunlight comes in and warms the ground. The ground gives off invisible heat rays. Gases like CO₂ and water vapor catch some of those rays, like a blanket, so Earth stays warmer."},
      { label: "b", pts: 4, cid: "thermostat",
        prompt: "Describe the plate tectonic carbon cycle, and explain why it acts as a negative feedback on Earth's climate. (~3-4 sentences or bullet points; a loop diagram may help) [4 points]",
        rubric: [
          {pts: 1, text: "CO₂ dissolves in rain and weathers silicate rock; rivers carry the products to the ocean", kw: ["weather","rain","river","ocean"]},
          {pts: 1, text: "Carbon gets locked up as limestone (CaSiO₃ + CO₂ → CaCO₃ + SiO₂)", kw: ["limestone","caco3","lock"]},
          {pts: 1, text: "Limestone is subducted and CO₂ is 'cooked off' and returned through volcanoes", kw: ["subduct","volcan","cook","outgas"]},
          {pts: 1, text: "Negative feedback: warmer → more rain and weathering → more CO₂ removed → cooling (and colder → less weathering → CO₂ builds up → warming)", kw: ["negative","warmer","more weathering","cool","back"]}
        ],
        model: "(1) CO₂ in the atmosphere dissolves in rainwater, and this weak acid weathers silicate rocks; rivers carry the dissolved products to the ocean. (2) There the carbon is locked up in limestone: volcanic rock + CO₂ → limestone + sandstone (CaSiO₃ + CO₂ → CaCO₃ + SiO₂). (3) Limestone on the seafloor is carried into subduction zones, where the CO₂ is cooked off and returned to the atmosphere through volcanoes. (4) It is a negative feedback because weathering speeds up when it is warm and wet: if the climate warms, more weathering pulls more CO₂ out of the air and cools it back down; if the climate cools, weathering slows, volcanic CO₂ builds up, and it warms back up. It pushes the climate back toward its regular state.",
        simple: "Rain pulls CO₂ out of the air into rocks, and volcanoes put it back. When it gets hot, more rain pulls more CO₂ out and cools things down. It's Earth's thermostat."},
      { label: "c", pts: 2, cid: "iceages",
        prompt: "What controls the timing of glacial-interglacial cycles (ice ages) over the last few million years? Name the three cycles involved and give their approximate range of periods. (~1-2 sentences or bullet points) [2 points]",
        rubric: [
          {pts: 1, text: "Milankovitch cycles (periodic variations in Earth's orbit): eccentricity/ellipticity of the orbit, tilt of the rotation axis, precession (wobble) of the axis", kw: ["milankovitch","eccentric","ellipt","tilt","precess"]},
          {pts: 1, text: "Periods of ~10,000 to ~100,000 years (eccentricity ~100,000; tilt ~41,000; precession ~23,000)", kw: ["100,000","10,000","41,000","23,000"]}
        ],
        model: "(1) The Milankovitch cycles: periodic changes in Earth's orbit and rotation axis. They are changes in the eccentricity (ellipticity) of the orbit, the tilt of the rotation axis, and the precession (wobble) of the axis. (2) Their periods range from about 10,000 to 100,000 years (study guide: eccentricity ~100,000, tilt ~41,000, precession ~23,000 years), and together they control whether Earth is in a glacial or interglacial period.",
        simple: "Earth's path around the Sun slowly stretches, its tilt nods, and its axis wobbles. These slow wiggles, every 10,000 to 100,000 years, switch the ice ages on and off."}
    ]},
    { title: "5. Atmospheric processes and storms", area: "storms", parts: [
      { label: "a", pts: 6, cid: "boost",
        prompt: "Thunderstorms (and hurricanes) begin with a parcel of warm, humid air that starts to rise. Walk through the 'boosting' feedback that turns this upwelling into a storm. Be sure to explain why the rising air cools, why water condenses, and where the extra energy comes from. Is this a positive or negative feedback? (~4-6 sentences or bullet points; a loop diagram may help) [6 points]",
        rubric: [
          {pts: 1, text: "Warm air is less dense than its surroundings, so it rises; air is less dense higher up, so the parcel expands", kw: ["less dense","rise","expand"]},
          {pts: 1, text: "Adiabatic cooling: to expand it does work against surrounding air, the energy comes from its own sensible heat, so it cools", kw: ["adiabatic","work","sensible","cool"]},
          {pts: 1, text: "Cooler air holds less water vapor (lower vapor pressure), so vapor condenses into droplets, forming clouds and rain", kw: ["hold less","vapor","condens","cloud"]},
          {pts: 2, text: "Condensation releases latent heat, which warms the parcel, making it less dense, so it rises faster and draws in more humid air from the sides", kw: ["latent","release","warm","draw","more humid"]},
          {pts: 1, text: "Positive feedback: the perturbation (upwelling) is amplified", kw: ["positive","amplif"]}
        ],
        model: "(1) The warm parcel is less dense than the air around it, so it rises. Higher up the atmosphere is less dense, so the parcel expands. (2) To expand it must do work pushing the surrounding air aside; the only energy available is its own sensible heat, so its temperature drops: adiabatic expansion and cooling. (3) Cold air can hold less water vapor than warm air (lower vapor pressure, from the water phase diagram), so some vapor condenses into droplets, forming clouds and rain. (4) Condensation releases latent heat, which goes into heating the air parcel, making it less dense again, so it rises even faster and draws in more warm, humid air from the sides. (5) That air rises, cools, condenses and releases more latent heat, and so on. (6) This is a positive feedback: the upwelling is boosted (amplified), not damped, which is how a thunderstorm, or on a larger scale a hurricane, grows.",
        simple: "Warm wet air floats up and cools. Cool air can't hold its water, so it makes clouds. Making clouds gives off heat, which warms the air so it floats up even faster and sucks in more wet air. It keeps feeding itself."},
      { label: "b", pts: 4, cid: "spin",
        prompt: "In which direction does the Coriolis effect deflect moving air in the Northern Hemisphere? Use it to explain why a pressure low (like a hurricane) spins counterclockwise in the Northern Hemisphere and a pressure high spins clockwise. What changes in the Southern Hemisphere? (~2-4 sentences or bullet points; a sketch may help) [4 points]",
        rubric: [
          {pts: 1, text: "Northern Hemisphere: moving air is deflected to the right (left in the Southern Hemisphere), because Earth rotates beneath it", kw: ["right","rotat"]},
          {pts: 1, text: "Low: air flows from high pressure inward toward the low, each stream is deflected right → counterclockwise circulation", kw: ["inward","toward","counterclockwise","low"]},
          {pts: 1, text: "High: air flows outward, deflected right → clockwise", kw: ["outward","away","clockwise","high"]},
          {pts: 1, text: "Southern Hemisphere: deflection to the left, so lows spin clockwise and highs counterclockwise", kw: ["southern","left","opposite","clockwise"]}
        ],
        model: "(1) In the Northern Hemisphere the Coriolis effect deflects moving air to the right of its direction of motion, because the Earth rotates underneath it (a rotating reference frame). (2) Around a pressure low, air flows inward from higher pressure; each inflowing stream is deflected to the right, so it misses the center and swirls around it counterclockwise. (3) Around a pressure high, air flows outward; deflected to the right, it turns clockwise. (4) In the Southern Hemisphere the deflection is to the left, so lows (hurricanes) spin clockwise and highs counterclockwise. [Sketch: L with inward arrows bending right into a counterclockwise swirl.]",
        simple: "Up north, moving air always curves to the right. Air rushing into a low keeps curving right, so it ends up spinning counterclockwise. Down south it curves left, so everything spins the other way."}
    ]},
    { title: "6. El Niño, rivers, and floods", area: "hurricanes", parts: [
      { label: "a", pts: 5, cid: "ensonormal",
        prompt: "Sketch a cross-section of the tropical Pacific Ocean from Indonesia/Australia (west) to South America (east). (i) Describe the normal state of the winds and the ocean. (ii) Describe what changes during El Niño. (~2-3 sentences or bullet points each) [5 points]",
        rubric: [
          {pts: 1, text: "Normal: trade winds (easterlies, from the Hadley cell) blow east to west; high pressure in the east, low in the west", kw: ["trade","easterl","east to west","westward"]},
          {pts: 1, text: "Warm surface water is pushed west into a warm pool near Indonesia/Australia", kw: ["warm pool","west","indonesia","australia"]},
          {pts: 1, text: "Off South America, cold, dense, nutrient-rich water upwells", kw: ["upwell","cold","nutrient"]},
          {pts: 2, text: "El Niño: trade winds weaken or shut off; warm pool sloshes back east; east-central Pacific warms by at least 0.5°C; upwelling of cold water off South America is cut off", kw: ["weaken","shut off","east","0.5","cut off"]}
        ],
        model: "(i) (1) Normally the trade winds (easterlies, the prevailing winds of the Hadley cell) blow from east to west across the tropical Pacific, with high pressure in the east and low pressure in the west. (2) They push the warm surface water west, piling it up into a warm pool near Indonesia and Australia. (3) Off South America, cold, dense, nutrient-rich deep water upwells to replace it, supporting rich fisheries. (ii) (4) During El Niño the trade winds weaken or even shut off (in the class demo, turning off the hair dryers), so the warm pool sloshes back east across the Pacific. (5) The east-central Pacific warms by at least 0.5 °C, and the warm layer caps off the upwelling of cold, nutrient-rich water off Peru and Ecuador. [Sketch: thermocline tilted up toward South America normally, flattened in El Niño.]",
        simple: "Normally the wind blows the warm top water west toward Australia, and cold food-rich water comes up near South America. In El Niño the wind gets weak, the warm water slides back east, and the cold water stops coming up."},
      { label: "b", pts: 2, cid: "ensoeffects",
        prompt: "Give two consequences of an El Niño event, and say why each happens. (~1 sentence or bullet point each) [2 points]",
        rubric: [
          {pts: 1, text: "Any one: fisheries off Peru/Ecuador collapse (no cold nutrient-rich upwelling); rain and flooding in South America and the western US", kw: ["fisher","peru","flood","rain","california"]},
          {pts: 1, text: "Any second: drought and fires in Indonesia/Australia (warm water and moisture moved away); more East Pacific tropical cyclones; quieter Atlantic hurricane season", kw: ["drought","fire","australia","cyclone","atlantic"]}
        ],
        model: "(1) Fisheries off Peru and Ecuador collapse, because the warm water cuts off the upwelling of cold, nutrient-rich water. (2) Indonesia and Australia get droughts and fires, because the warm water and humidity have moved away to the east. (Also accepted: heavy rain and flooding in South America and the western US; a more active East Pacific tropical cyclone season and a quieter Atlantic season.)",
        simple: "Fish near Peru go hungry because the cold food-water stops coming up. Australia dries out because the warm wet water left."},
      { label: "c", pts: 3, cid: "floods",
        prompt: "A town's riverfront park was flooded by a '100-year flood' in 2025. The mayor says: 'Good news, we won't see another one until 2125.' Is the mayor right? Explain what a 100-year flood actually means. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "No, the mayor is wrong: a 100-year flood is not a flood that comes once every 100 years like clockwork", kw: ["no","wrong","not","clockwork"]},
          {pts: 1, text: "It has a 1-in-100 (1%) chance of happening in any given year, every year, independent of last year", kw: ["1%","1 in 100","1-in-100","any given year","each year"]},
          {pts: 1, text: "Over a 100-year period the chance of at least one is ~63%; it could happen again next year", kw: ["63","next year","again"]}
        ],
        model: "(1) No. A '100-year flood' is not a flood that happens once every 100 years like clockwork. (2) It is a flood big enough that it has a 1-in-100 (1%) chance of happening in any given year, and that chance is the same every year no matter what happened last year. (3) So another one could happen next year. Over any 100-year period the probability of at least one 100-year flood is about 63%, not 100%.",
        simple: "No. '100-year flood' means a 1-out-of-100 chance every single year, like rolling a 100-sided die each year. It can come up again next year."}
    ]},
    { title: "7. Waves, tsunamis, and mass wasting", area: "waves", parts: [
      { label: "a", pts: 4, cid: "tsunami",
        prompt: "What type of plate boundary, and what type of earthquake faulting, are most likely to generate a tsunami? Explain why, using the elastic rebound idea. Name one other way a tsunami can be triggered. (~3-4 sentences or bullet points; a sketch may help) [4 points]",
        rubric: [
          {pts: 1, text: "Subduction zones (convergent boundaries) under the ocean, on the shallow megathrust; large earthquakes (≳ M7.5)", kw: ["subduction","megathrust","convergent","ocean"]},
          {pts: 1, text: "Reverse/thrust faulting has a vertical component of motion", kw: ["reverse","thrust","vertical"]},
          {pts: 1, text: "Between quakes the subducting plate drags the over-riding plate down; in the quake the over-riding plate rebounds (pops up), lifting the seafloor and displacing the whole water column vertically", kw: ["drag","pop","rebound","uplift","water column","displace"]},
          {pts: 1, text: "Other triggers: landslides (incl. submarine), volcanic collapse, asteroid/comet impact", kw: ["landslide","impact","volcan","asteroid"]}
        ],
        model: "(1) Most tsunamis come from large (about magnitude 7.5 or greater) earthquakes on subduction zones, a type of convergent boundary, on the shallow megathrust interface beneath the ocean. (2) These are reverse (thrust) faults, whose motion has a vertical component. (3) Between earthquakes the subducting plate drags the edge of the over-riding plate down, bending it and storing elastic energy; during the earthquake the over-riding plate rebounds and pops up, lifting the seafloor and vertically displacing the entire column of water above it, which spreads out as a tsunami. (A strike-slip quake moves the seafloor sideways and displaces little water.) (4) Tsunamis can also be triggered by landslides, volcanic island collapse, or an asteroid or comet impact into the ocean.",
        simple: "Under the ocean, one plate dives under another and drags it down. When it snaps loose, the seafloor jumps up and lifts the whole ocean above it. That bump of water becomes the tsunami."},
      { label: "b", pts: 3, cid: "oceanwaves",
        prompt: "The Pacific Ocean is about 4-5 km deep, yet a tsunami is called a 'shallow-water wave' while a wind-driven wave is a 'deep-water wave.' Explain this terminology, and describe how the water particle motion differs between the two. (~2-3 sentences or bullet points; a sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "What matters is depth compared to wavelength: tsunami wavelength (hundreds of km) is much larger than the ocean depth, so the ocean is 'shallow' for it; wind waves have wavelengths much smaller than the depth", kw: ["wavelength","compared","hundreds","depth"]},
          {pts: 1, text: "Shallow-water wave: the particle motion reaches the seafloor, ellipses flatten to nearly back-and-forth motion at the bottom, so speed depends on depth", kw: ["seafloor","flatten","bottom","depend"]},
          {pts: 1, text: "Deep-water wave: circular/elliptical particle orbits shrink with depth and die out (by about half a wavelength) before reaching the seafloor", kw: ["die","shrink","half","circular","never"]}
        ],
        model: "(1) The names compare water depth to the wavelength, not depth alone. A tsunami's wavelength is hundreds of kilometers, much larger than a 4–5 km ocean depth, so for the tsunami the ocean is shallow. Wind-driven waves have wavelengths of meters to hundreds of meters, much smaller than the depth. (2) In a shallow-water wave the particle motion reaches all the way to the seafloor; the elliptical orbits flatten into nearly horizontal back-and-forth motion near the bottom, which is why the wave's speed depends on the water depth. (3) In a deep-water wave the water particles move in circles near the surface that shrink with depth and die out (by about half a wavelength down) before reaching the seafloor, so the wave never 'feels' the bottom.",
        simple: "It's about how long the wave is compared to how deep the water is. A tsunami is so long that even the deep ocean is shallow for it, and the water moves all the way to the bottom. Wind waves are short, so their wiggles die out before the bottom."},
      { label: "c", pts: 3, cid: "slopes",
        prompt: "What is the angle of repose of a granular material, and what controls it? A highway crew cuts a steep road cut into the base of a sandy hillside. Why might this cause a landslide? (~2-3 sentences or bullet points; a sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "Angle of repose: the steepest angle a pile of loose granular material (sand, gravel) naturally forms with the horizontal and stays stable", kw: ["steepest","angle","stable","pile","horizontal"]},
          {pts: 1, text: "Controlled by friction between the grains (particle size, shape, roughness); ~35° for sand to ~45° for angular pebbles", kw: ["friction","grain","shape","35","45"]},
          {pts: 1, text: "The road cut makes the slope steeper than the angle of repose (and removes support at its base), so gravity wins over friction and the slope can fail: mass wasting", kw: ["steeper","support","gravity","fail","mass wasting"]}
        ],
        model: "(1) The angle of repose is the steepest angle that a pile of loose granular material (sand, gravel) naturally forms with the horizontal and remains stable, like the sand poured onto the tray in class. (2) It is a material property controlled by friction between the grains (their size, shape and roughness): about 35° for fine sand up to about 45° for angular pebbles. (3) Cutting into the base of the hill makes that part of the slope steeper than the material's angle of repose and removes the support holding the slope up. Slope stability is a competition between gravity and friction; now gravity wins, so the slope can fail in a landslide. All mass wasting is driven by gravity.",
        simple: "Pour sand and it makes a cone with a certain steepest slope. Friction between grains holds that slope. Cut the hill steeper than that, and gravity wins and it slides."}
    ]},
    { title: "8. The solar system and impacts", area: "space", parts: [
      { label: "a", pts: 4, cid: "solarsys",
        prompt: "How do comets and asteroids differ? In your answer, describe what each is made of and where in the solar system each is found, including where long-period and short-period comets come from. (~3-4 sentences or bullet points; a sketch of the solar system may help) [4 points]",
        rubric: [
          {pts: 1, text: "Asteroids: rocky bodies (silicate rock and/or iron metal)", kw: ["rock","silicate","iron","metal"]},
          {pts: 1, text: "Asteroids found mainly in the main belt between Mars and Jupiter (plus Trojans in Jupiter's orbit and near-Earth asteroids)", kw: ["mars","jupiter","main belt","trojan","near-earth"]},
          {pts: 1, text: "Comets: icy 'dirty snowballs' (mostly ice plus dust), from the outer solar system", kw: ["ice","icy","snowball","dust","outer"]},
          {pts: 1, text: "Long-period comets (>200 yr) from the Oort cloud (very far out, spherical); short-period comets (<200 yr, e.g. Halley) from the Kuiper belt (just beyond Neptune)", kw: ["oort","kuiper","long","short","200"]}
        ],
        model: "(1) Asteroids are rocky bodies, made of silicate rock, iron metal, or a mix (a few are big enough to have an iron core and rocky mantle). (2) Most are in the main asteroid belt between the orbits of Mars and Jupiter; others are the Trojans in Jupiter's orbit and the near-Earth asteroids in the inner solar system. (3) Comets are icy 'dirty snowballs', mostly water ice with some dust and rock, left over from planet formation in the outer solar system. (4) Long-period comets (periods over 200 years) come from the Oort cloud, a roughly spherical cloud very far out (~50,000 AU); short-period comets (under 200 years, like Halley's comet) come from the Kuiper belt, just beyond Neptune (~30–50 AU). Their different compositions reflect where they formed.",
        simple: "Asteroids are rocks and metal, mostly in a belt between Mars and Jupiter. Comets are dirty snowballs from way out past Neptune; the ones that come back slowly live super far away in the Oort cloud."},
      { label: "b", pts: 3, cid: "craters",
        prompt: "Describe the three stages in the formation of a large impact crater. Why do large craters have terraced walls and a central peak? (~1 sentence or bullet point per stage; sketches may help) [3 points]",
        rubric: [
          {pts: 1, text: "Stage 1: impact compresses the rock; a shock wave travels out through the rock", kw: ["shock","compress"]},
          {pts: 1, text: "Stage 2: rebound/decompression blows material out of the crater (excavation, ejecta)", kw: ["rebound","decompress","blow","eject","excavat"]},
          {pts: 1, text: "Stage 3: walls are steeper than the angle of repose, so they slump inward into terraces; material flowing to the center plus rebound builds the central peak", kw: ["slump","angle of repose","terrace","central peak","collapse"]}
        ],
        model: "(1) Stage 1, contact and compression: the impactor slams into the surface and compresses the rock, sending a shock wave (a jump in rock density) racing outward. (2) Stage 2, excavation: the compressed rock rebounds (decompresses), blowing material up and out of the crater as ejecta, which leaves the radial rays you can see around Moon craters. (3) Stage 3, collapse: the walls of a big crater are steeper than the angle of repose of the broken rock, so they slump inward by mass wasting, forming terraced walls; the inward-flowing material bunches up in the middle along with rebounding rock to form a central peak. [Sketch: three panels, shock arcs, ejecta curtain, slumped walls with central peak.]",
        simple: "Bang: a shock wave squishes the rock. Whoosh: the rock springs back and throws stuff out. Slump: the hole's sides are too steep, so they slide down and push up a little bump in the middle."},
      { label: "c", pts: 3, cid: "mitigation",
        prompt: "Large impacts are extremely rare. Why does Prof. Long argue they are still an important natural disaster to plan for? Describe one way scientists find dangerous objects and one strategy for redirecting an asteroid. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Rare but devastating: so many people would be killed that the risk is comparable to other disasters (worth planning for like floods or tornadoes)", kw: ["rare","devastat","comparable","risk","many people"]},
          {pts: 1, text: "Find them: NASA Near Earth Object (NEO) survey looks for and tracks near-Earth asteroids", kw: ["neo","survey","track","nasa"]},
          {pts: 1, text: "Redirect: DART crashed a spacecraft into Dimorphos (2022) to nudge its orbit; or a gravitational tractor (spacecraft flying alongside pulls it gently with gravity)", kw: ["dart","dimorphos","tractor","nudge","redirect"]}
        ],
        model: "(1) Although large impacts are very rare, their consequences are catastrophic: one could kill orders of magnitude more people than any flood or tornado, so the averaged risk of death from an impact is comparable to other accidental and disaster-related causes, and it is worth planning for. (2) Finding them: the NASA Near Earth Object (NEO) survey searches for and tracks near-Earth asteroids so that we would have warning. (3) Redirecting: the NASA DART mission crashed a spacecraft into the small asteroid Dimorphos in 2022, proving we can nudge an asteroid's orbit; another idea is a gravitational tractor, a spacecraft that flies alongside an asteroid and slowly pulls it off course with its own gravity.",
        simple: "Big space rocks almost never hit, but if one did it would be a catastrophe, so it's worth being ready. NASA hunts for them with telescopes, and we've shown we can knock one off course by crashing a spaceship into it."}
    ]},
    { title: "9. The Earth-Moon system and mass extinctions", area: "life", parts: [
      { label: "a", pts: 5, cid: "momentum",
        prompt: "Define linear momentum and angular momentum. What does it mean that angular momentum is conserved? Use conservation of angular momentum to explain how the length of Earth's day has changed as the Moon has moved farther from Earth over geologic time. (~3-5 sentences or bullet points) [5 points]",
        rubric: [
          {pts: 1, text: "Linear momentum = mass × velocity", kw: ["mass","velocity","m×v","mv"]},
          {pts: 1, text: "Angular momentum: the same idea for a spinning or orbiting body: mass × velocity × r (distance from the center)", kw: ["spin","orbit","radius","distance","r"]},
          {pts: 1, text: "Conserved: the total for a system stays constant unless something outside acts on it; if one part changes, another part must compensate (ice skater effect)", kw: ["conserv","constant","total","skater"]},
          {pts: 2, text: "Moon formed much closer (~15×) and has moved away, so the Moon's orbit holds more angular momentum; to keep the total constant, Earth's spin has slowed: days were much shorter early on and have lengthened", kw: ["closer","away","slow","longer","shorter","day"]}
        ],
        model: "(1) Linear momentum is mass × velocity. (2) Angular momentum is the same idea for a rotating or orbiting body: mass × velocity × r, where r is the distance from the center of rotation. The faster and more massive something is, and the farther its mass is from the center, the more angular momentum it has. (3) Angular momentum is conserved: the total for a system stays constant, so if one part changes another must compensate, as in the ice-skater demonstration (arms in → spin faster). (4) The Earth-Moon system shares its angular momentum between Earth's spin and the Moon's orbit. The Moon formed much closer to Earth (once ~15× closer) and has been moving away, so r in its orbit, and thus the orbit's share of angular momentum, has grown. (5) To keep the total constant, Earth's spin must have slowed down, so Earth's day was much shorter early in its history and has gotten longer over geologic time.",
        simple: "Spin can't appear or disappear, it can only be passed around. As the Moon drifted away it took more of the spin for its orbit, so the Earth had to spin slower, and our days got longer."},
      { label: "b", pts: 5, cid: "extinctions",
        prompt: "How many major mass extinctions are recorded in the fossil record? Describe the two that Prof. Long emphasized: which was the most severe, and what was the main cause of each? (~2-3 sentences or bullet points each) [5 points]",
        rubric: [
          {pts: 1, text: "Five major mass extinctions (species also go extinct all the time at a background rate)", kw: ["five","5","background"]},
          {pts: 2, text: "End-Permian ('Great Dying', ~252 Myr ago): most severe (>80% of species); main cause volcanic: Siberian Traps flood basalts (mantle plume) → drastic warming, ocean anoxia and acidification", kw: ["permian","siberian","flood basalt","volcan","most severe","great dying"]},
          {pts: 2, text: "K-Pg / K-T (~66 Myr ago): killed the dinosaurs (~¾ of species); caused by a ~10 km asteroid impact, Chicxulub crater (Yucatán)", kw: ["k-pg","k-t","cretaceous","asteroid","chicxulub","dinosaur"]}
        ],
        model: "(1) The fossil record shows five major mass extinctions, on top of a constant background rate of species going extinct. (2) The End-Permian mass extinction (the 'Great Dying', about 252 million years ago) was the most severe, wiping out more than 80% of species. Its main cause was volcanic: a huge mantle plume event erupted the Siberian Traps flood basalts, releasing greenhouse and noxious gases that caused drastic climate warming and widespread anoxia and acidification of the oceans. (3) The End-Cretaceous (K-Pg or K-T) mass extinction, about 66 million years ago, killed about three-quarters of plant and animal species, including the dinosaurs. It was caused by the impact of a ~10 km asteroid, recorded by the Chicxulub crater in Mexico's Yucatán Peninsula.",
        simple: "There have been five huge die-offs. The worst one was caused by giant volcanic eruptions in Siberia. The one that killed the dinosaurs was a giant asteroid hitting Mexico."}
    ]},
    { title: "10. Quantitative problem: tsunami speed", area: "waves", parts: [
      { label: "a", pts: 4, cid: "tsunami",
        prompt: "A subduction-zone earthquake generates a tsunami in the open Pacific Ocean. A tsunami is a shallow-water wave, whose speed is v = √(gD), where g = 10 m/s² is the acceleration due to gravity and D is the water depth. If the ocean is D = 4 km deep, how fast does the tsunami travel? Give your answer in m/s. Show your work. [4 points]",
        rubric: [
          {pts: 1, text: "Converts depth to MKS: D = 4 km = 4,000 m", kw: ["4000","4,000"]},
          {pts: 1, text: "Sets up v = √(gD) = √(10 × 4,000)", kw: ["√","sqrt","10 ×","40,000","40000"]},
          {pts: 1, text: "gD = 40,000 m²/s²", kw: ["40,000","40000"]},
          {pts: 1, text: "v = 200 m/s (about jet-plane speed, ~450 mph)", kw: ["200"]}
        ],
        model: "D = 4 km = 4,000 m. v = √(gD) = √(10 m/s² × 4,000 m) = √(40,000 m²/s²) = 200 m/s. That is roughly 450 mph, about the speed of a jet plane.",
        simple: "Change 4 km to 4,000 m. Multiply by 10 to get 40,000. The square root of 40,000 is 200. So the tsunami goes 200 meters every second, as fast as a jet."},
      { label: "b", pts: 3, cid: "tsunami",
        prompt: "At this speed, how long would the tsunami take to cross 7,200 km of open ocean to reach a distant coastline? Give your answer in seconds and in hours. Show your work. [3 points]",
        rubric: [
          {pts: 1, text: "time = distance / speed with distance in meters: 7,200 km = 7.2 × 10⁶ m", kw: ["distance","7,200,000","7.2","speed"]},
          {pts: 1, text: "t = 7.2 × 10⁶ m / 200 m/s = 36,000 s", kw: ["36,000","36000","3.6"]},
          {pts: 1, text: "36,000 s / 3,600 s per hour = 10 hours", kw: ["10 hour","10 hr","ten hour"]}
        ],
        model: "time = distance / speed. 7,200 km = 7,200,000 m. t = 7,200,000 m ÷ 200 m/s = 36,000 s. One hour is 3,600 s, so t = 36,000 ÷ 3,600 = 10 hours.",
        simple: "Time is distance divided by speed. 7,200,000 meters divided by 200 meters per second is 36,000 seconds, which is 10 hours."},
      { label: "c", pts: 3, cid: "tsunami",
        prompt: "Near the coast the water is only D = 10 m deep. What is the tsunami's speed there? Use your answer to explain why a tsunami that was barely noticeable in the open ocean becomes so tall at the shore. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "v = √(10 × 10) = √100 = 10 m/s: the wave slows down dramatically", kw: ["10 m/s","√100","100","slow"]},
          {pts: 1, text: "The front of the wave (in shallow water) slows while the back is still in deeper water moving fast", kw: ["front","back","rear","behind","still fast"]},
          {pts: 1, text: "So the water bunches up: wavelength shortens, the wave steepens and its amplitude grows (small in open ocean, several to tens of meters at shore)", kw: ["bunch","steepen","amplitude","taller","grow"]}
        ],
        model: "(1) v = √(10 m/s² × 10 m) = √100 = 10 m/s, twenty times slower than in the open ocean. (2) Because the speed depends on depth, the front of the tsunami slows down as it reaches shallow water while the back of the wave, still in deeper water, keeps coming fast. (3) The water bunches up: the wave steepens and its amplitude grows, from around a meter in the open ocean (a boat might not even notice it) to several meters, or even ~30 m in narrow bays, at the shore.",
        simple: "In 10 m of water the wave only goes 10 m/s. The front slows down but the back is still rushing in, so the water piles up like cars in a traffic jam, and the wave gets really tall."}
    ]}
  ]
});

/* ===================== MOCK FINAL 2 (realistic) ===================== */
window.EXAMS.push({
  id: "f2", title: "Mock Final 2", set: "final", minutes: 100,
  focus: "Realistic: cumulative, with a little extra weight on the last three weeks (Q7-Q9), as Prof. Long promised. Format confirmed by Prof. Long on Ed: 10 questions x 10 points, designed for ~100 minutes (you may use the full 3.5-hour block). Q10 is the one quantitative problem: locating an earthquake from S-P times, modeled on HW3 (equation-style setup given, round numbers, no calculator needed).",
  questions: [
    { title: "1. Physics and the mobile Earth", area: "energy", parts: [
      { label: "a", pts: 3, cid: "workpower",
        prompt: "Define force, work (energy), and power, and give the MKS unit of each. (~1 sentence or bullet point each) [3 points]",
        rubric: [
          {pts: 1, text: "Force: F = ma (Newton's second law); unit newton, N = kg·m/s²", kw: ["f=ma","f = ma","newton","kg m/s2","kg·m/s²"]},
          {pts: 1, text: "Work/energy: force applied over a distance (work = force × distance); unit joule, J = N·m = kg·m²/s²", kw: ["distance","joule","n·m","n m"]},
          {pts: 1, text: "Power: rate of doing work / using energy (energy per time); unit watt, W = J/s", kw: ["rate","per second","watt","j/s"]}
        ],
        model: "(1) Force is what changes an object's motion: Newton's second law, F = ma. MKS unit: the newton, N = kg·m/s². (2) Work is force applied over a distance (work = force × distance), and energy is the capacity to do work; both are measured in joules, J = N·m = kg·m²/s². (3) Power is the rate at which work is done or energy is used, energy per unit time; unit: the watt, W = J/s.",
        simple: "Force is a push (kg·m/s², called newtons). Work or energy is a push over a distance (joules). Power is how fast you use energy (joules per second, called watts)."},
      { label: "b", pts: 3, cid: "mantleflow",
        prompt: "The Earth's mantle is solid rock, yet we say it flows and convects. Give two observations that show us the mantle can flow, and explain what each one tells us. (~1-2 sentences or bullet points each) [3 points]",
        rubric: [
          {pts: 1, text: "Mantle is solid but can flow very slowly over long timescales (viscous behavior)", kw: ["solid","slow","long time","viscous","flow"]},
          {pts: 1, text: "Isostasy: less-dense continents 'float' on the denser mantle, with deep roots beneath mountains, which requires the mantle to move aside", kw: ["isostas","float","root","less dense"]},
          {pts: 1, text: "Post-glacial rebound: land pushed down by ice-age ice sheets is still rising after the ice melted, so mantle flows back in beneath it", kw: ["post-glacial","rebound","ice","rising","uplift"]}
        ],
        model: "(1) Solid rock can behave like a very viscous fluid if it is deformed slowly enough over long times; the mantle is solid, not molten, but flows viscously, very slowly. (2) Isostasy: less-dense continents 'float' on the denser mantle like icebergs on water, sitting higher than the seafloor and with deep roots beneath mountains. That balance can only be reached if the mantle can slowly flow out of the way. (3) Post-glacial rebound: regions like Finland and Scandinavia that were pressed down by ice-age ice sheets are still rising today, thousands of years after the ice melted, because the mantle is slowly flowing back in beneath them.",
        simple: "The mantle is like super-thick putty. Continents float on it like ice cubes, and land that was squished by old ice sheets is still slowly bouncing back up. Both mean the rock underneath can flow."},
      { label: "c", pts: 4, cid: "ptevidence",
        prompt: "Name and briefly describe two different lines of evidence in support of plate tectonic theory. (~1-2 sentences or bullet points each) [4 points]",
        rubric: [
          {pts: 2, text: "First valid line of evidence, named and explained (e.g., magnetic stripes: lavas at ridges record field reversals, symmetric stripes = new seafloor spreading away from the ridge)", kw: ["magnetic","stripe","revers","symmetric","ridge"]},
          {pts: 2, text: "Second valid line, named and explained (e.g., shapes of continents fit; paleomagnetism shows past continent positions; hotspot tracks; earthquakes and volcanoes outline plate boundaries; deep earthquakes trace subducting slabs; seafloor age/depth/sediment increase away from ridges; satellite/GPS measurements of plate motion)", kw: ["continent","fit","paleomag","hotspot","earthquake","deep","age","sediment","gps","satellite"]}
        ],
        model: "(1) Magnetic stripes on the seafloor: as lava cools at mid-ocean ridges it records the direction of Earth's magnetic field, which reverses from time to time. The result is a pattern of stripes that is symmetric on both sides of the ridge, showing that new seafloor is created at the ridge and spreads away from it. (2) Deep earthquakes: earthquakes reach hundreds of kilometers deep only beneath subduction zones, along dipping planes, tracing cold slabs of old plate sinking back into the mantle. (Also accepted: fit of the continents, paleomagnetic evidence for past continent positions, hotspot tracks such as Hawai'i, the distribution of earthquakes and volcanoes along plate boundaries, seafloor age/depth/sediment increasing away from ridges, and direct satellite measurements of plate motions.)",
        simple: "The seafloor has magnetic stripes that match on both sides of the ridge, like a tape recorder of new rock being made. And the deep quakes line up along plates sliding down into the Earth."}
    ]},
    { title: "2. Earthquakes and seismology", area: "earthquakes", parts: [
      { label: "a", pts: 4, cid: "hypo",
        prompt: "Give a brief explanation of how earthquakes are located, and explain the difference between an earthquake's hypocenter and its epicenter. (~3-4 sentences or bullet points; drawing a diagram is likely to be helpful!) [4 points]",
        rubric: [
          {pts: 1, text: "P waves travel faster than S waves, so the farther the station, the larger the delay between P and S arrivals (S-P time)", kw: ["p wave","s wave","faster","delay","s-p","ts - tp"]},
          {pts: 1, text: "S-P time gives the distance from each station (a circle of possible locations around the station)", kw: ["distance","circle","radius"]},
          {pts: 1, text: "With three (or more) stations, the circles intersect at the earthquake location (triangulation)", kw: ["three","3","intersect","triangulat"]},
          {pts: 1, text: "Hypocenter = point on the fault where the rupture starts (at depth); epicenter = point on the surface directly above it", kw: ["hypocenter","epicenter","depth","above","surface"]}
        ],
        model: "(1) P waves travel faster than S waves, so both leave the earthquake together but the S wave falls farther behind the longer they travel; the delay between the P and S arrivals (the S–P time) grows with distance. (2) At each seismic station, the S–P time tells us how far away the earthquake was, but not the direction, so the earthquake lies somewhere on a circle around that station. (3) With three or more stations, the circles intersect at one point: the earthquake's location. (4) The hypocenter (focus) is the point at depth on the fault where the rupture begins; the epicenter is the point on Earth's surface directly above it. [Diagram: three stations with circles crossing at the epicenter.]",
        simple: "The fast P wave and slow S wave race to each seismometer. The bigger the gap, the farther away the quake. Draw a circle that big around three stations, and where the circles cross is the quake."},
      { label: "b", pts: 3, cid: "seismogram",
        prompt: "A seismometer 2,000 km from a large earthquake records a seismogram. In what order do the P waves, S waves, and surface waves (Love and Rayleigh) arrive, and how do they look different on the record? Why? (~2-3 sentences or bullet points; a sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "Order: P first, then S, then surface waves (Love, then Rayleigh)", kw: ["p first","then s","surface","last","order"]},
          {pts: 1, text: "P waves are fastest (compressional, push-pull); S waves slower (shear); surface waves are slowest because they travel along the surface", kw: ["fast","compress","shear","slow"]},
          {pts: 1, text: "Surface waves have the largest amplitudes and lower frequencies (longer periods); body waves are smaller, higher frequency; recorded on vertical and two horizontal components", kw: ["amplitude","largest","frequency","period","component"]}
        ],
        model: "(1) First the P waves arrive, then the S waves, then the surface waves (Love waves, then Rayleigh waves). (2) P waves are compressional (push-pull) waves and travel fastest; S waves are shear waves and travel more slowly; surface waves travel along Earth's surface and are slowest. (3) On the seismogram the body waves (P and S) appear as smaller, higher-frequency wiggles, while the surface waves arrive last with the largest amplitudes and lower frequencies (longer periods). Love waves show up on the horizontal components and Rayleigh waves on the vertical (and radial) component.",
        simple: "P waves win the race, S waves come second, and the surface waves come last but they are the biggest, slowest wiggles."},
      { label: "c", pts: 3, cid: "damage",
        prompt: "During a large subduction-zone earthquake about 350 km from Mexico City, one seismometer in the city on hard rock (UNAM) recorded small accelerations, while another (SCT) on soft, old lake-bed sediments recorded large accelerations, and buildings collapsed. Explain why, and what this means for where people should build. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Site amplification: soft, loose sediments (old lake bed) amplify shaking; seismic waves slow down and grow in amplitude", kw: ["site amplification","amplif","soft","sediment"]},
          {pts: 1, text: "Sediments shake like a bowl of Jell-O (resonance, long duration); hard bedrock shakes less", kw: ["jell","bowl","resonat","longer","bedrock"]},
          {pts: 1, text: "So build on bedrock when possible, or engineer buildings for the local site; distance from the fault is not the only factor", kw: ["bedrock","build","engineer","not only","site"]}
        ],
        model: "(1) This is site amplification. Mexico City is built on the drained bed of an ancient lake; when seismic waves pass from hard rock into soft, loose sediments they slow down and their amplitude grows. (2) The soft lake-bed fill also traps and resonates the waves, so the ground shakes harder and longer, like a bowl of Jell-O, while hard bedrock barely shakes. That is why the city suffered intense damage even 350 km from the earthquake. (3) Distance from the fault is not the only thing that matters: buildings on bedrock are safer, and buildings on soft sediment must be engineered for strong, long-period shaking.",
        simple: "Soft mud shakes way more than solid rock, like Jell-O compared with a table. Mexico City sits on an old lake, so it shook really hard even though the quake was far away."}
    ]},
    { title: "3. Melting, magmas, and eruptions", area: "volcanoes", parts: [
      { label: "a", pts: 5, cid: "melting",
        prompt: "(i) Why does a rising parcel of mantle rock beneath a mid-ocean ridge undergo melting? (ii) Why does mantle rock located above a subducting slab undergo melting? Be sure to explain your answers (~2-3 sentences or bullet points each; a sketch of a temperature-pressure phase diagram is likely to be helpful). [5 points]",
        rubric: [
          {pts: 1, text: "Melting temperature (solidus) of rock increases with pressure/depth", kw: ["pressure","depth","melting curve","solidus","increase"]},
          {pts: 2, text: "Ridge: rock rises without losing much heat, pressure drops, so its path crosses the melting curve: decompression (pressure-release) melting", kw: ["decompression","pressure release","pressure-release","rise","lower pressure"]},
          {pts: 2, text: "Subduction: hydrous minerals in the slab release water as they are heated/compressed; water lowers the melting temperature of the mantle wedge above: dehydration (hydrous) melting", kw: ["water","dehydrat","hydrous","lower","wedge","flux"]}
        ],
        model: "(i) (1) On a phase diagram, the melting temperature of mantle rock increases with pressure (depth). (2) Beneath a mid-ocean ridge, mantle rock rises as the plates pull apart. It rises fast enough that it barely cools, but its pressure drops, so its path crosses the melting curve and it partially melts. This is decompression (pressure-release) melting: not heating, just lowering the pressure. (ii) (3) A subducting slab carries hydrous (water-bearing) minerals. As the slab sinks and heats up, those minerals break down and release water into the mantle wedge above. (4) Water lowers the melting curve of the mantle rock, so rock that was solid at that temperature now melts. This is dehydration (hydrous) melting. [Sketch: T vs depth plot with a rising path crossing the solidus, and a wet solidus shifted to lower temperature.]",
        simple: "Under ridges, rock rises and gets less squeezed, so it melts even without getting hotter. Above a diving plate, water squeezed out of the plate lowers the melting point, like salt melting ice, so the rock melts."},
      { label: "b", pts: 5, cid: "eruptions",
        prompt: "Compare a typical eruption at Kīlauea (Hawai'i) with the 1980 eruption of Mount St. Helens (Cascades subduction zone). For each, describe the eruption style and the main type of ground flow it produces, and explain why they differ. (~2-3 sentences or bullet points each) [5 points]",
        rubric: [
          {pts: 1, text: "Kīlauea: non-explosive: fire fountains, basalt lava flows (strombolian also accepted)", kw: ["non-explosive","nonexplosive","fire fountain","lava flow","basalt","effusive"]},
          {pts: 1, text: "Kīlauea ground flows: mafic lava flows (pahoehoe, a'a), which move slowly enough to walk away from", kw: ["pahoehoe","a'a","aa","lava flow"]},
          {pts: 1, text: "St. Helens: explosive (Plinian / vulcanian, ash column)", kw: ["explosive","plinian","vulcanian","ash"]},
          {pts: 1, text: "St. Helens ground flows: pyroclastic flows (hot ash and gas racing downhill) and lahars (volcanic mudflows)", kw: ["pyroclastic","lahar","mudflow"]},
          {pts: 1, text: "Why: Kīlauea's mafic magma is runny and gas escapes easily; St. Helens' felsic, volatile-rich magma is viscous, traps gas until it explodes (soda bottle)", kw: ["mafic","felsic","viscos","volatile","trap","soda"]}
        ],
        model: "(1) Kīlauea erupts non-explosively: fire fountains and basalt lava flows. (2) Its ground flows are mafic lava flows, smooth ropy pahoehoe and rubbly a'a, which destroy property but usually move slowly enough for people to get out of the way. (3) Mount St. Helens erupted explosively (a Plinian-style eruption with a huge ash column). (4) Its ground flows were pyroclastic flows, avalanches of hot ash and gas racing downhill, and lahars, mudflows of volcanic ash mixed with water from melted snow and ice. (5) The difference is the magma: Hawai'i's hotspot magma is mafic, hot, runny and gas-poor, so gas bubbles escape gently; St. Helens' subduction-zone magma is felsic, viscous and volatile-rich, so it traps the gas until the pressure is released all at once, like opening a shaken soda bottle.",
        simple: "Hawai'i's runny magma leaks out as rivers of lava you can walk away from. St. Helens' thick, gassy magma blew up like a shaken soda and sent down avalanches of hot ash and mud."}
    ]},
    { title: "4. Earth's climate history", area: "climate", parts: [
      { label: "a", pts: 5, cid: "snowball",
        prompt: "About 700-600 million years ago, Earth may have frozen over almost completely ('Snowball Earth'). Explain 1) which feedback could have driven the planet into this state, and whether it is positive or negative, and 2) how Earth eventually escaped, and why that took millions of years. (~2-3 sentences or bullet points each; a feedback-loop diagram may help) [5 points]",
        rubric: [
          {pts: 1, text: "Ice-albedo feedback: ice is bright and reflects sunlight, so cooling → more ice → more reflection → more cooling", kw: ["ice-albedo","albedo","reflect","bright"]},
          {pts: 1, text: "It is a positive feedback: it amplifies the cooling", kw: ["positive","amplif"]},
          {pts: 2, text: "Volcanoes kept outgassing CO₂ (plate tectonics continued), while frozen land with little rain shut down silicate weathering, so CO₂ built up in the atmosphere", kw: ["volcan","outgas","co2","weathering","build"]},
          {pts: 1, text: "Building enough CO₂ to overcome the high albedo took millions of years, because volcanic outgassing is slow; then the greenhouse effect melted the ice", kw: ["million","slow","greenhouse","melt"]}
        ],
        model: "1) (1) The ice-albedo feedback: ice and snow have a high albedo and reflect most sunlight, so a cooler Earth grows more ice, reflects more sunlight, and cools further. (2) This is a positive feedback, because it amplifies the original cooling until ice reaches even the tropics. 2) (3) Plate tectonics did not stop: subduction-zone volcanoes kept outgassing CO₂, while the frozen continents, with little rain, almost shut down silicate weathering, the main process that removes CO₂. So CO₂ built up in the atmosphere (the plate tectonic carbon cycle acting as a negative feedback). (4) Volcanic outgassing is slow, so it took millions of years for CO₂ to reach levels high enough for the greenhouse effect to overcome the bright ice; once melting began, the ice-albedo feedback ran in reverse and the planet warmed quickly.",
        simple: "Ice reflects sunlight, so more ice made more cold made more ice, until the whole planet froze. But volcanoes kept puffing out CO₂ and nothing soaked it up, so after millions of years the greenhouse blanket got thick enough to melt it all."},
      { label: "b", pts: 3, cid: "venus",
        prompt: "Venus and Earth are similar in size and both started with CO₂-rich atmospheres. Why does Venus have a runaway greenhouse effect today while Earth has a temperate climate with only trace CO₂? (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Venus: thick CO₂ atmosphere, runaway greenhouse, extremely hot surface", kw: ["runaway","thick","hot","co2"]},
          {pts: 1, text: "Earth moved its CO₂ into rocks (limestone) via the plate tectonic carbon cycle / silicate weathering with liquid water", kw: ["limestone","rock","weather","plate tecton","water"]},
          {pts: 1, text: "Plus photosynthetic life drew down CO₂; Venus has no plate tectonics (and no liquid water/life), so its CO₂ stayed in the air", kw: ["photosynth","life","no plate","venus"]}
        ],
        model: "(1) Venus kept its CO₂ in its atmosphere, which is thick with CO₂, so its greenhouse effect ran away and its surface is extremely hot. (2) On Earth, the start of plate tectonics with liquid water allowed silicate weathering to pull CO₂ out of the air and lock it into rocks as limestone, which is where most of Earth's surface carbon is today. (3) The rise of photosynthetic life also drew down CO₂. Venus has no plate tectonics (and no liquid water or life) to run this rock thermostat, so its CO₂ never left the atmosphere.",
        simple: "Earth hid its CO₂ inside rocks using rain and moving plates, and plants helped. Venus couldn't, so all its CO₂ stayed in the air like a giant hot blanket."},
      { label: "c", pts: 2, cid: "humans",
        prompt: "What does the Keeling Curve show, and what does it tell us about the cause of modern warming? (~1-2 sentences or bullet points) [2 points]",
        rubric: [
          {pts: 1, text: "Keeling Curve: direct measurements of atmospheric CO₂ concentration, rising steadily (with a seasonal wiggle) since the 1950s", kw: ["measure","co2","concentration","rising","season"]},
          {pts: 1, text: "The rise comes from humans burning fossil fuels (anthropogenic CO₂), strengthening the greenhouse effect", kw: ["fossil","human","burn","anthropogenic","greenhouse"]}
        ],
        model: "(1) The Keeling Curve is a direct, continuous measurement of the CO₂ concentration in the atmosphere, which shows a steady rise (with a small seasonal wiggle from plant growth) year after year. (2) That rise comes from humans burning fossil fuels since the Industrial Revolution, which adds CO₂ faster than natural processes can remove it, strengthening the greenhouse effect and warming the climate.",
        simple: "Scientists have measured CO₂ in the air every year, and the line keeps going up. It's going up because people burn coal, oil and gas."}
    ]},
    { title: "5. Atmospheric circulation", area: "circulation", parts: [
      { label: "a", pts: 5, cid: "hadley",
        prompt: "Explain why the atmosphere in each hemisphere is organized into three convection cells (the Hadley, Ferrel, and polar cells). Then describe the direction of the prevailing surface winds in the Hadley cell and in the Ferrel cell in the Northern Hemisphere, and why. (~3-5 sentences or bullet points; a cross-section sketch may help) [5 points]",
        rubric: [
          {pts: 1, text: "Equator gets more solar energy per area than the poles, so the atmosphere convects to move heat poleward (poleward heat transport)", kw: ["equator","poles","poleward","heat transport","more energy"]},
          {pts: 1, text: "On a non-rotating Earth this would be one big cell per hemisphere; Earth's rotation (Coriolis) breaks it into three cells: Hadley 0-30°, Ferrel 30-60°, polar 60-90°", kw: ["rotat","coriolis","three","30","60","one cell"]},
          {pts: 1, text: "Prevailing winds are the flow at the bottom of each cell", kw: ["bottom","surface","base"]},
          {pts: 1, text: "Hadley cell: surface air flows from 30° toward the equator (north to south), deflected right → trade winds blowing east to west (easterlies)", kw: ["trade","easterl","east to west","toward the equator"]},
          {pts: 1, text: "Ferrel cell: surface air flows poleward (south to north), deflected right → westerlies (west to east), why US weather moves west to east", kw: ["westerl","west to east","ferrel","poleward"]}
        ],
        model: "(1) The equator receives more solar energy per unit area than the poles, so the atmosphere convects to carry heat poleward. (2) On a non-rotating Earth this would be a single cell in each hemisphere: hot air rising at the equator and sinking at the pole. Earth's rotation, through the Coriolis effect, breaks that up into three cells: the Hadley cell (0–30°), the Ferrel cell (30–60°), and the polar cell (60–90°). This is Hadley circulation. (3) The prevailing winds are the flow at the bottom of each cell. (4) In the Hadley cell, surface air flows from 30° back toward the equator (north to south); the Coriolis effect deflects it to the right, so it blows from east to west: the trade winds (easterlies). (5) In the Ferrel cell, surface air flows poleward (south to north) and is deflected to the right, so it blows from west to east: the westerlies, which is why weather in the continental US moves from west to east.",
        simple: "The equator is hot and the poles are cold, so air moves heat toward the poles. Because Earth spins, that turns into three loops. Near the ground, the first loop's wind blows from the east (trade winds), the second loop's from the west, which is why US weather moves west to east."},
      { label: "b", pts: 5, cid: "deserts",
        prompt: "Why does it rain so much near the equator (the Intertropical Convergence Zone), while many of the world's great deserts (e.g., the Sahara, the Australian outback, the deserts of the southwestern US and Mexico) are found near 30° latitude? (~3-5 sentences or bullet points; a sketch of the Hadley cell may help) [5 points]",
        rubric: [
          {pts: 1, text: "Equator: warm, humid air (mostly over ocean) rises in the upwelling limb of the Hadley cell", kw: ["warm","humid","rise","upwell","equator"]},
          {pts: 1, text: "Rising air expands and cools adiabatically, water condenses, boosted upwelling → heavy rain (ITCZ)", kw: ["adiabatic","cool","condens","rain","boost"]},
          {pts: 1, text: "By the time the air reaches the top of the cell it has rained out its moisture and is dry", kw: ["dry","rained out","lost","moisture"]},
          {pts: 1, text: "The dry air sinks at ~30°", kw: ["sink","30","downwell","descend"]},
          {pts: 1, text: "Sinking air is compressed and warms adiabatically (and has no water), so there is little rain → deserts", kw: ["compress","warm","no water","desert"]}
        ],
        model: "(1) At the equator, warm, humid air (most of the equator is ocean) rises in the upwelling limb of the Hadley cell. (2) As it rises it expands and cools adiabatically, its water vapor condenses, latent heat boosts the upwelling, and it rains heavily: this is the Intertropical Convergence Zone, why it always rains in the tropics. (3) By the time this air reaches the top of the cell and travels poleward, it has rained out almost all its moisture and is dry. (4) It sinks back to the surface at about 30° latitude. (5) Sinking air is compressed and warms adiabatically, so nothing condenses, and it had no water left anyway, so there is very little rain: that is why there are deserts near 30° N and 30° S.",
        simple: "At the equator, warm wet air goes up and rains out all its water. Then that dried-out air comes down around 30 degrees, gets squeezed and warm, and has no water left, so those places become deserts."}
    ]},
    { title: "6. Hurricanes", area: "hurricanes", parts: [
      { label: "a", pts: 4, cid: "hurricane",
        prompt: "Where do hurricanes get their energy? Name the stages of development of a tropical cyclone, and say what changes at the final stage. (~2-3 sentences or bullet points) [4 points]",
        rubric: [
          {pts: 1, text: "Energy from warm ocean water: evaporation stores energy as latent heat", kw: ["warm","ocean","evaporat","latent"]},
          {pts: 1, text: "Released as latent heat of condensation in the warm, moist upwelling (boosting feedback)", kw: ["condens","release","upwell","boost"]},
          {pts: 1, text: "Stages: tropical disturbance → tropical depression → tropical storm (>39 mph, gets a name) → tropical cyclone/hurricane", kw: ["disturbance","depression","storm","hurricane","cyclone"]},
          {pts: 1, text: "Hurricane: sustained winds > 74 mph and an eye develops", kw: ["74","eye"]}
        ],
        model: "(1) Hurricanes get their energy from warm tropical ocean water: evaporation stores the Sun's energy as latent heat in water vapor. (2) That energy is released as latent heat of condensation when the warm, moist air rises and forms clouds, which boosts the upwelling further, so hurricanes are enormously energetic storms. (3) Stages: tropical disturbance (a low-pressure zone with a warm, moist upwelling) → tropical depression (stronger winds, given a number) → tropical storm (sustained winds above 39 mph, given a name) → tropical cyclone, or hurricane. (4) At the hurricane stage, sustained winds exceed 74 mph and a calm eye develops at the center, surrounded by the eye wall.",
        simple: "Hurricanes eat warm ocean water. Water that evaporated carries the Sun's energy, and when it turns back into clouds it lets that energy out. They grow from a disturbance to a depression to a storm to a hurricane, when winds pass 74 mph and an eye forms."},
      { label: "b", pts: 3, cid: "surge",
        prompt: "A Northern Hemisphere hurricane is moving west toward a coastline. On which side of the storm are the winds and the storm surge strongest, and why? What mostly causes storm surge? (~2-3 sentences or bullet points; a sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "Strongest winds in the NE quadrant / right side facing along the path", kw: ["northeast","ne","right"]},
          {pts: 1, text: "Because the storm's forward motion adds to the counterclockwise rotation winds on the right side (and subtracts on the left/SW side)", kw: ["forward","add","counterclockwise","subtract"]},
          {pts: 1, text: "Storm surge is a mound of water pushed up mostly by fast winds on the right side (low pressure is only a minor cause); it is the cause of most hurricane deaths", kw: ["mound","wind","push","minor","deaths"]}
        ],
        model: "(1) The strongest winds and surge are in the northeast quadrant, the right side of the storm facing along its path. (2) The whole storm is moving, so on the right side its forward speed adds to the counterclockwise rotating winds, while on the left (southwest) side it subtracts from them. (3) Storm surge is a mound of seawater (several meters above normal sea level) pushed up and onshore mostly by those fast winds on the right side; the low pressure at the center is only a minor cause. Surge floods miles inland and is the cause of most hurricane deaths.",
        simple: "On the hurricane's right-front side, the spinning wind and the storm's own movement add together, like walking forward on a moving walkway. Those fast winds shove the sea up onto land."},
      { label: "c", pts: 3, cid: "saffir",
        prompt: "What does the Saffir-Simpson scale measure, and what are its main limitations for communicating risk to the public? (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Categories 1-5 defined by sustained wind speed (Cat 1 from 74 mph; Cat 5 above 155 mph)", kw: ["wind speed","sustained","category","1-5","155"]},
          {pts: 1, text: "Wind alone says nothing about storm size, rainfall/flooding, or storm surge (which depends on where and when, e.g. high tide), so a 'Cat 2' can still be deadly", kw: ["size","rain","surge","tide","only wind"]},
          {pts: 1, text: "The strongest storms (175-200 mph) exceed the top category; debate about a Category 6", kw: ["category 6","175","200","top"]}
        ],
        model: "(1) The Saffir-Simpson scale sorts hurricanes into categories 1–5 based on sustained wind speed (Category 1 starts at 74 mph; Category 5 is above 155 mph). (2) Its biggest limitation is that it is defined only by wind speed: it says nothing about the size of the storm (how many people it affects), how much rain and flooding it will bring, or how big the storm surge will be, which also depends on where it hits and whether it arrives at high tide. A 'Category 2' can sound safe but still be deadly. (3) Also, several recent Category 5 storms reached 175–200 mph, well beyond the top category, so there is debate about adding a Category 6.",
        simple: "It ranks hurricanes 1 to 5 by wind only. But a big, slow, rainy storm with a huge sea surge can be deadly even with a low number."}
    ]},
    { title: "7. Rivers and mass wasting", area: "waves", parts: [
      { label: "a", pts: 4, cid: "rivers",
        prompt: "Explain how the balance between erosion and deposition of sediment controls the slope of a river. Use a thought experiment: what happens if a river's slope is suddenly made steeper than its equilibrium slope? Is this a positive or negative feedback? (~3-4 sentences or bullet points) [4 points]",
        rubric: [
          {pts: 1, text: "Steeper slope → faster water; faster water can carry more sediment", kw: ["faster","steeper","carry more","sediment"]},
          {pts: 1, text: "If too steep, the fast water erodes its bed, which lowers the slope", kw: ["erod","bed","lower","less steep"]},
          {pts: 1, text: "If too gentle, slow water deposits sediment, which steepens the slope", kw: ["deposit","slow","steepen","gentle"]},
          {pts: 1, text: "Negative feedback: it returns the river to an equilibrium (steady-state) profile", kw: ["negative","equilibrium","steady","back"]}
        ],
        model: "(1) The slope of a river controls how fast its water flows, and faster water can carry more sediment. (2) If the slope is made steeper than equilibrium, the water flows faster and can hold more sediment than it is carrying, so it erodes sediment from its bed; that erosion lowers the slope back down. (3) If the slope is too gentle, the water slows, can carry less sediment, and deposits it, building the slope back up. (4) This is a negative feedback, like the plate tectonic carbon cycle: any change is pushed back toward an equilibrium river profile where erosion and deposition balance.",
        simple: "A steep river runs fast and digs out its bed until it's less steep. A flat river runs slow and drops sand until it's steeper. It always fixes itself back to the 'just right' slope."},
      { label: "b", pts: 3, cid: "meanders",
        prompt: "Explain how a bend in a river grows into a large meander, and how an oxbow lake forms. Why are meanders one way a river adjusts its slope? (~2-3 sentences or bullet points; a map-view sketch may help) [3 points]",
        rubric: [
          {pts: 1, text: "Water on the outside of a bend travels faster (like the outside lane of a track), can carry more sediment, and erodes the outer bank", kw: ["outside","faster","erod","outer"]},
          {pts: 1, text: "Water on the inside is slower and deposits sediment, so the bend grows more pronounced; eventually the river cuts off the loop, leaving an oxbow lake", kw: ["inside","slower","deposit","cut off","oxbow"]},
          {pts: 1, text: "A meandering path is longer for the same drop in elevation, so the slope is gentler", kw: ["longer","same","gentler","less steep","distance"]}
        ],
        model: "(1) As water goes around a bend, water on the outside has to travel faster to keep up, like a runner in the outside lane of a track. Faster water can carry more sediment, so it erodes the outer bank. (2) Water on the inside of the bend is slower and deposits sediment. So the outside keeps eroding and the inside keeps building, and the bend becomes more and more pronounced; eventually a loop gets so tight that the river cuts across its neck during a flood, abandoning the loop as an oxbow lake. (3) A meandering river covers a longer distance for the same drop in elevation, so meandering lowers its slope: it is one way a river adjusts toward equilibrium (avulsion, jumping to a new path, is another).",
        simple: "On a curve the outside water is fast and eats the bank, and the inside water is slow and drops sand. So the curve keeps getting curvier until the river takes a shortcut and leaves the old loop behind as a lake."},
      { label: "c", pts: 3, cid: "masswaste",
        prompt: "Mass wasting is always driven by gravity, but something usually triggers it. Name three possible triggers of slope failure, and describe a lahar and the setting where it occurs. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Slope stability = competition between gravity (downslope) and friction/resisting forces", kw: ["gravity","friction","resist","competition"]},
          {pts: 1, text: "Three triggers, e.g.: earthquake shaking; steepening the slope (river undercutting, road cuts); weakening the material by heavy rain/water, weathering, loss of vegetation (wildfire, deforestation); adding load", kw: ["earthquake","shak","rain","water","vegetation","weather","steepen","undercut","load"]},
          {pts: 1, text: "Lahar: volcanic mudflow / debris flow of ash mixed with water (heavy rain or melted snow and ice), on volcanoes, usually felsic stratovolcanoes", kw: ["lahar","volcan","ash","mud","water","melt"]}
        ],
        model: "(1) Slope stability is a competition between gravity, pulling material downslope, and friction and other resisting forces holding it in place; a trigger tips the balance. (2) Triggers include: shaking from an earthquake; steepening the slope beyond the angle of repose (a river undercutting its bank, a road cut); and weakening the material through heavy rain (water), weathering, or loss of vegetation from wildfire or deforestation. (3) A lahar is a volcanic mudflow or debris flow: volcanic ash mixed with water from heavy rain or melted snow and glacial ice, racing down a volcano's valleys. Lahars are associated with explosive felsic stratovolcanoes in subduction zones.",
        simple: "Gravity always wants to pull hills down; friction holds them up. An earthquake, a steep cut, or lots of rain can tip the balance. A lahar is a river of volcano-ash mud."}
    ]},
    { title: "8. Asteroids, comets, and impacts", area: "space", parts: [
      { label: "a", pts: 4, cid: "solarsys",
        prompt: "Why did the material in the main asteroid belt never form a planet? Explain the role of Jupiter both in the asteroid belt and in sending asteroids toward Earth. (~2-4 sentences or bullet points) [4 points]",
        rubric: [
          {pts: 1, text: "Asteroids are leftover, non-accreted debris from solar system formation, between Mars and Jupiter", kw: ["leftover","debris","accret","mars","jupiter"]},
          {pts: 1, text: "Jupiter is so massive (most of the planetary mass) that its gravity disrupted the material and prevented it from accreting into a planet", kw: ["massive","gravity","prevent","disrupt"]},
          {pts: 1, text: "Kirkwood gaps: certain distances are unstable because of resonance with Jupiter; asteroids that drift into them are kicked out", kw: ["kirkwood","gap","resonan","unstable"]},
          {pts: 1, text: "Kicked asteroids are flung into elliptical orbits that can cross Earth's orbit, so Jupiter makes asteroids a hazard", kw: ["elliptical","cross","earth","hazard","orbit"]}
        ],
        model: "(1) Asteroids are leftover debris from the formation of the solar system that never accreted into a planet; most orbit between Mars and Jupiter. (2) Jupiter contains most of the mass of all the planets, so its strong gravity kept disrupting this material and prevented it from clumping together into a planet. (3) Jupiter also creates the Kirkwood gaps: distances within the belt where an orbit is gravitationally unstable because of resonance with Jupiter, so any asteroid that drifts into a gap gets kicked out. (4) Those asteroids are thrown into new, elliptical orbits that can cross Earth's orbit, which is how Jupiter turns harmless belt asteroids into a hazard (and the main source of meteorites).",
        simple: "Jupiter is so huge that its pull kept the rocks between Mars and Jupiter from sticking together. Its pull also kicks some rocks out of the belt into paths that can cross Earth's."},
      { label: "b", pts: 3, cid: "mitigation",
        prompt: "Which population of asteroids is considered most hazardous to Earth, and why? What is NASA doing to reduce the risk? (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Near-Earth asteroids (Amors, Apollos, Atens)", kw: ["near-earth","near earth","amor","apollo","aten"]},
          {pts: 1, text: "Their orbits cross Earth's orbit (Apollos, Atens) or come close and can be nudged into crossing it by gravitational interactions", kw: ["cross","close","nudge","gravit"]},
          {pts: 1, text: "NASA NEO survey finds and tracks them; DART (2022) tested redirecting an asteroid", kw: ["neo","survey","track","dart"]}
        ],
        model: "(1) Near-Earth asteroids are the most hazardous. There are three groups: Amors (between Earth and Mars, not crossing), Apollos (cross Earth's orbit, mostly outside it) and Atens (cross Earth's orbit, mostly inside it). (2) By definition their orbits cross Earth's or come close to it, and gravitational interactions with Earth and other planets can nudge even non-crossing ones onto a collision path. Tunguska and Chelyabinsk were near-Earth objects. (3) NASA's Near Earth Object survey searches for and tracks them to give warning, and the DART mission (2022) showed that we can change an asteroid's orbit by crashing a spacecraft into it.",
        simple: "The scariest asteroids are the near-Earth ones, because their paths cross ours. NASA tracks them with telescopes and has practiced knocking one off course."},
      { label: "c", pts: 3, cid: "impacteffects",
        prompt: "Describe how a large (~10 km) asteroid impact affects Earth's atmosphere and life. Give at least three effects. (~2-3 sentences or bullet points) [3 points]",
        rubric: [
          {pts: 1, text: "Hot silicate dust/ejecta starts nearly global wildfires", kw: ["fire","hot","dust","ejecta"]},
          {pts: 1, text: "Dust blocks sunlight → darkness and temperature drop ('impact winter'), photosynthesis fails", kw: ["block","sunlight","dark","cool","temperature drop"]},
          {pts: 1, text: "Ocean impact → huge tsunami; vaporized water and limestone release greenhouse gases (H₂O, CO₂) → later warming; acid rain", kw: ["tsunami","vapor","limestone","co2","greenhouse","acid"]}
        ],
        model: "(1) Hot silicate dust and ejecta blasted into the atmosphere rain back down and start nearly global forest fires. (2) Dust in the atmosphere blocks sunlight, causing weeks of darkness and a sharp temperature drop that collapses food chains. (3) An ocean impact (most of Earth is ocean) makes a massive tsunami hundreds of meters high, and vaporizes water and marine limestone, releasing water vapor and CO₂, greenhouse gases that later warm the climate; acid rain is another effect. At Chicxulub this combination drove the K-Pg mass extinction.",
        simple: "A giant space rock starts fires everywhere, fills the sky with dust so it gets dark and cold, makes giant tsunamis, and then releases gases that make it hot later."}
    ]},
    { title: "9. The Moon and the rise of humans", area: "life", parts: [
      { label: "a", pts: 5, cid: "moonform",
        prompt: "List three key characteristics of the Earth-Moon system that any theory of the Moon's origin must explain. Describe the modern model for how the Moon formed, and explain how it accounts for these characteristics. (~3-5 sentences or bullet points) [5 points]",
        rubric: [
          {pts: 2, text: "Characteristics (any three): very high angular momentum; Moon is a large fraction of Earth's mass; Moon is low in iron (small core, looks like Earth's mantle); Moon rocks are dry; Moon's distance from Earth has increased over time", kw: ["angular momentum","fraction","iron","dry","distance","mass"]},
          {pts: 1, text: "Giant impact: a Mars-sized body ('Theia') struck the proto-Earth in a glancing/oblique collision", kw: ["mars-sized","theia","impact","glancing","oblique"]},
          {pts: 1, text: "Mostly mantle material was blasted off and vaporized, re-accreting into the Moon: explains low iron and dry (volatiles cooked off)", kw: ["mantle","vapor","low iron","dry","re-accret","cooked"]},
          {pts: 1, text: "The impactor's angular momentum spun up the Earth and launched the debris: explains the high angular momentum", kw: ["angular momentum","spin","launch"]}
        ],
        model: "(1) Key characteristics: the Earth-Moon system has very high angular momentum; the Moon is a large fraction of its planet's mass (~1%, far more than other terrestrial planets' moons); the Moon is very low in iron, looking like Earth's mantle with only a tiny core; Moon rocks are dry (low in volatiles); and the Moon has moved farther from Earth over time. (2) The modern model is a giant impact: a Mars-sized body, 'Theia', struck the proto-Earth in a glancing, oblique collision. (3) The impact blasted off mostly mantle material from both bodies, which vaporized into a silicate cloud orbiting Earth and re-accreted into the Moon. That explains the low iron (mantle, not core) and the dryness (the material was 'cooked', driving off volatiles). (4) The angular momentum of the impactor went into spinning up Earth and launching the debris into orbit, explaining the system's high angular momentum. (Older ideas fail: capture can't explain the composition, fission needs too much spin, co-formation explains neither.)",
        simple: "A planet the size of Mars smashed sideways into the young Earth. It splashed out rocky outer layers (not the iron middle), which got baked dry and clumped into the Moon. The sideways hit also set everything spinning fast."},
      { label: "b", pts: 5, cid: "risehumans",
        prompt: "(i) Put the rise of humans in the context of Earth history: roughly when did life first arise, when did complex (multicellular) life appear, when did hominids appear, and when did human 'history' start? What is the main point of this comparison? (ii) How has the human population grown, and why does that matter for natural disasters and for climate? (~2-3 sentences or bullet points each) [5 points]",
        rubric: [
          {pts: 1, text: "Earth ~4.5 billion years old; life ~3.5 billion years ago; multicellular life ~600 million years ago", kw: ["4.5","3.5","600","billion"]},
          {pts: 1, text: "Hominids ~7 million years ago; human history ~7,000 years ago", kw: ["7 million","7 myr","7,000","7000","7 kyr"]},
          {pts: 1, text: "Point: human timescales are tiny compared with the age of Earth (if Earth history were one year, recorded history is the last ~50 seconds of Dec 31)", kw: ["tiny","short","small","seconds","one year"]},
          {pts: 1, text: "Population growth has been exponential, mostly in the last ~200 years (8+ billion), though growth appears to be slowing", kw: ["exponential","200 years","billion","slowing"]},
          {pts: 1, text: "More people → more exposure/vulnerability to disasters; CO₂ emissions track population (fossil fuels >80% of energy) → climate change", kw: ["vulnerab","exposure","co2","fossil","80"]}
        ],
        model: "(i) (1) Earth is about 4.5 billion years old; life first arose about 3.5 billion years ago, but complex, multicellular life appeared only about 600 million years ago. (2) Hominids appeared about 7 million years ago, and human 'history' (civilization) started only about 7,000 years ago. (3) The point is how short human timescales are: if Earth's history were sped up into one year, hominids would appear in the last 13 hours of December 31 and recorded history would be the last ~50 seconds. (ii) (4) Human population has grown exponentially: for most of history it was a tiny fraction of today's, and only in the last ~200 years did it reach today's 8+ billion, although growth now appears to be slowing. (5) More people means more people exposed and vulnerable to natural disasters, and our CO₂ emissions track population growth: fossil fuels supply more than 80% of our energy, so a growing population drives climate change, which in turn changes disaster risk.",
        simple: "If all of Earth's history were one year, people would show up in the last few hours of New Year's Eve and writing in the last minute. Our numbers shot up super fast in just 200 years, so more people are in harm's way and we burn more fuel."}
    ]},
    { title: "10. Quantitative problem: locating an earthquake", area: "earthquakes", parts: [
      { label: "a", pts: 4, cid: "hypo",
        prompt: "P waves travel at Vp = 5 km/s and S waves at Vs = 3 km/s. An earthquake occurs a distance D from a seismic station. The P and S arrival times are tp = D/Vp and ts = D/Vs, so the delay between them is Δt = ts − tp = D(1/Vs − 1/Vp). Station A records an S-minus-P delay of Δt = 20 s. How far is the earthquake from station A? Show your work. [4 points]",
        rubric: [
          {pts: 1, text: "Rearranges: D = Δt / (1/Vs − 1/Vp)", kw: ["d =","δt /","1/vs","rearrang"]},
          {pts: 1, text: "1/Vs − 1/Vp = 1/3 − 1/5 = 5/15 − 3/15 = 2/15 s/km", kw: ["2/15","1/3","1/5"]},
          {pts: 1, text: "D = 20 s ÷ (2/15 s/km) = 20 × 15/2 km", kw: ["15/2","7.5","20 ×"]},
          {pts: 1, text: "D = 150 km", kw: ["150"]}
        ],
        model: "Rearranging Δt = D(1/Vs − 1/Vp) gives D = Δt / (1/Vs − 1/Vp). Here 1/Vs − 1/Vp = 1/3 − 1/5 = 5/15 − 3/15 = 2/15 s/km. So D = 20 s ÷ (2/15 s/km) = 20 × 15/2 km = 20 × 7.5 km = 150 km. (Check: tp = 150/5 = 30 s, ts = 150/3 = 50 s, Δt = 20 s ✓.)",
        simple: "Each kilometer adds 1/3 second for S and 1/5 second for P, so the gap grows by 2/15 of a second per km. A 20-second gap means 20 ÷ 2/15 = 150 km away."},
      { label: "b", pts: 2, cid: "hypo",
        prompt: "Station B records an S-minus-P delay of Δt = 40 s. How far is the earthquake from station B? Which station is closer to the earthquake? [2 points]",
        rubric: [
          {pts: 1, text: "D = 40 × 15/2 = 300 km", kw: ["300"]},
          {pts: 1, text: "Station A is closer (smaller S-P delay means smaller distance)", kw: ["a is closer","station a","closer","smaller delay"]}
        ],
        model: "D = 40 s × 15/2 km/s = 300 km. Station A (150 km) is closer: a shorter S–P delay always means a shorter distance, because the delay grows in proportion to distance.",
        simple: "Twice the gap means twice the distance: 300 km. Station A is closer because its gap was smaller."},
      { label: "c", pts: 4, cid: "hypo",
        prompt: "With only stations A and B, can you pinpoint the earthquake's epicenter? Explain what you would draw on a map, how many possible locations there are, and what additional information you need. (~2-3 sentences or bullet points; a sketch will help) [4 points]",
        rubric: [
          {pts: 1, text: "Draw a circle of radius 150 km around A and 300 km around B", kw: ["circle","150","300","radius"]},
          {pts: 1, text: "Two circles generally intersect at two points, so there are two possible locations (ambiguous)", kw: ["two point","two location","2 point","intersect","ambigu"]},
          {pts: 1, text: "Need a third station: its circle passes through only one of the two points", kw: ["third","three","3"]},
          {pts: 1, text: "The common point of all three circles is the epicenter (triangulation)", kw: ["epicenter","triangulat","common","all three"]}
        ],
        model: "(1) Draw a circle of radius 150 km around station A and a circle of radius 300 km around station B: the earthquake must lie on both. (2) Two circles generally cross at two points, so with only two stations there are two possible epicenters and we cannot tell which is right. (3) We need a third station: its S–P time gives a third circle, which passes through only one of those two points. (4) The single point where all three circles meet is the epicenter. [Sketch: two circles crossing at two points, a third circle picking one.]",
        simple: "Draw a 150 km circle around A and a 300 km circle around B. They cross in two spots, so you can't tell which. A third station's circle picks the right spot."}
    ]}
  ]
});
