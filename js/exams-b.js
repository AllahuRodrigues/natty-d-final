window.EXAMS = window.EXAMS || [];

/* ===================== PRACTICE EXAM 6 ===================== */
window.EXAMS.push({
  id: "e6", title: "Practice Exam 6",
  focus: "Thermostats and reference frames: steady state, the rock thermostat, Snowball Earth, Coriolis, tornado spin and the hurricane's worst side",
  questions: [
    { title: "1. Earth's thermostat, from steady state to Snowball Earth", area: "climate", parts: [
      { label: "a", pts: 8,
        prompt: "A classmate balances the sunlight Earth absorbs against the blackbody radiation it emits and gets an average temperature of about −18 °C, but Earth's real average is about 15 °C. (i) Explain why Earth's temperature settles at a steady value instead of warming forever, and (ii) explain what the simple calculation leaves out. (~2-4 sentences or bullet points; a sketch of energy in vs. energy out is helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Energy in = sunlight absorbed by Earth (incoming minus the ~30% reflected because of albedo)", kw: ["sunlight","absorb","albedo","reflect"]},
          {pts: 2, text: "Energy out = infrared blackbody radiation to space, which rises very steeply with temperature (∝ T⁴)", kw: ["blackbody","infrared","t4","fourth","radiat"]},
          {pts: 2, text: "Steady state: Earth warms until energy out equals energy absorbed; a warmer Earth loses heat faster, pulling T back", kw: ["steady","balance","equal","equilibr"]},
          {pts: 2, text: "Missing piece = greenhouse effect: gases absorb outgoing infrared and re-radiate some back down, adding ~33 °C", kw: ["greenhouse","co2","trap","re-radiat","33"]}
        ],
        model: "Earth's temperature is a steady state set by an energy balance. (1) Energy comes in as sunlight; about 30% is reflected (albedo 0.3) and the rest is absorbed. (2) Energy leaves as infrared blackbody radiation, which grows steeply with temperature (as T⁴), so a warmer Earth loses heat much faster. (3) Therefore Earth warms only until outgoing radiation equals absorbed sunlight; any extra warming increases the loss and pulls it back, so T stays constant. The simple calculation gives about −18 °C (255 K) because it treats Earth as a bare rock: it leaves out the greenhouse effect, in which gases like CO₂ and H₂O absorb outgoing infrared and re-radiate part of it back to the surface, adding about 33 °C to reach ~15 °C. [Sketch: sunlight arrow in, reflected arrow, infrared arrows out, some bent back by the atmosphere.]",
        simple: "Earth is like a bathtub with the tap on: it fills until the drain lets out as much as comes in. The math forgets the blanket of greenhouse gases, which keeps Earth about 33 degrees warmer." },
      { label: "b", pts: 9,
        prompt: "Trace one carbon atom through the plate tectonic carbon cycle, starting as CO₂ in the atmosphere and ending as CO₂ in the atmosphere again. Then explain the TWO distinct jobs plate tectonics does to keep this cycle running. (~3-5 bullet points; a sketch of a subduction zone is likely to be helpful) [9 points]",
        rubric: [
          {pts: 2, text: "CO₂ dissolves in rain → carbonic acid that chemically weathers silicate rock", kw: ["rain","carbonic","weather","acid"]},
          {pts: 2, text: "Weathering products carried by rivers to the ocean; organisms build CaCO₃ shells → limestone on the seafloor", kw: ["river","ocean","shell","limestone","carbonate"]},
          {pts: 2, text: "Subduction carries the limestone down; heat 'cooks out' the CO₂, which arc volcanoes return to the air", kw: ["subduct","volcan","cook","arc"]},
          {pts: 3, text: "Two roles: (1) builds mountains/uplifts fresh rock that weathers fast (the drawdown); (2) makes volcanoes that return CO₂ (the source)", kw: ["mountain","uplift","fresh","volcan","both"]}
        ],
        model: "The cycle runs as a loop. (1) CO₂ dissolves in rain to make weak carbonic acid, which chemically weathers silicate rock on land. (2) Rivers carry the dissolved products to the ocean, where organisms build calcium carbonate shells; these accumulate as limestone on the seafloor, locking the carbon in rock (~80% of surface carbon is limestone). (3) The seafloor plate subducts; heat at depth 'cooks out' the CO₂, which arc volcanoes return to the atmosphere. Plate tectonics does two separate jobs: it builds mountains and exposes fresh rock, which weathers fastest and so drives the drawdown, and it creates subduction-zone volcanoes, which return the CO₂. Without plate tectonics (and a water cycle), the loop would stop. [Sketch: rain on mountains → river → shells on seafloor → subducting plate → volcano.]",
        simple: "Rain grabs CO₂ and eats rocks; the leftovers become seashells and limestone; the seafloor slides into Earth, gets cooked, and volcanoes burp the CO₂ back out. Plates make both the fresh mountains to eat and the volcanoes to burp." },
      { label: "c", pts: 8,
        prompt: "Rocks about 700–600 million years old contain glacial deposits that formed near the equator. Explain how Earth could freeze over completely and how it escaped. For each step, name the feedback and say whether it is positive or negative, and give one piece of rock evidence for the freeze and one for the escape. (~3-5 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Into: supercontinent Rodinia near the equator → heavy tropical rain → fast weathering kept drawing down CO₂ even as it cooled", kw: ["rodinia","equator","weather","rain"]},
          {pts: 2, text: "Ice–albedo POSITIVE feedback: more ice reflects more sunlight → more cooling → ice runs away to the equator", kw: ["albedo","positive","reflect","runaway"]},
          {pts: 2, text: "Out: ice covers land → weathering stops, but volcanoes keep adding CO₂ → greenhouse melts the ice (carbon cycle, NEGATIVE feedback)", kw: ["volcan","stop","co2","negative"]},
          {pts: 2, text: "Evidence: tropical glacial deposits/dropstones (latitude from paleomagnetism); cap carbonates record the warm recovery", kw: ["dropstone","paleomag","cap","carbonate"]}
        ],
        model: "Getting in: (1) the supercontinent Rodinia sat near the equator, where it rains year-round, so silicate weathering kept pulling CO₂ out of the air even as the climate cooled; no high-latitude land iced over to slow it. (2) Growing ice reflected more sunlight, causing more cooling and more ice: the ice–albedo positive feedback ran away until ice reached the equator. Getting out: (3) once ice covered the land, rain could no longer weather rock, but volcanoes kept outgassing CO₂; over millions of years CO₂ built up until the greenhouse effect melted the ice. That is the plate tectonic carbon cycle acting as a negative feedback. Evidence: glacial deposits and dropstones in rocks that paleomagnetism places in the tropics, capped by thick 'cap carbonates' formed when the excess CO₂ was weathered back into limestone.",
        simple: "Land at the equator ate up CO₂, Earth cooled, and shiny ice made it colder and colder until everything froze. Volcanoes kept burping CO₂ under the ice until the blanket got thick enough to melt it all." }
    ]},
    { title: "2. A spinning planet and its winds", area: "circulation", parts: [
      { label: "a", pts: 9,
        prompt: "Your roommate insists that the Coriolis force makes toilets flush the opposite way in Australia. (i) Explain what the Coriolis effect actually is, using the idea of reference frames, (ii) state which way it deflects moving air in each hemisphere, and (iii) explain why it does not control your toilet. (~3-4 sentences; a merry-go-round sketch is likely to be helpful) [9 points]",
        rubric: [
          {pts: 3, text: "Reference-frame effect, not a real force: from a fixed outside frame the object moves straight; the Earth rotates beneath it, so from the ground it appears to curve", kw: ["frame","straight","rotat","appear","merry"]},
          {pts: 2, text: "Deflection to the right in the Northern Hemisphere, left in the Southern; zero at the equator", kw: ["right","left","equator"]},
          {pts: 2, text: "Only significant over large distances and long times (ocean basins, Hadley cells, hurricanes)", kw: ["large","distance","long","scale","hurricane"]},
          {pts: 2, text: "Toilets, sinks (and tornadoes) are far too small and brief for Coriolis to matter; it is negligible there", kw: ["small","toilet","brief","negligib"]}
        ],
        model: "The Coriolis effect is a reference-frame effect, not a true force. (1) Seen from a fixed frame outside Earth (like the ceiling camera over the MIT rotating table), a moving parcel of air travels in a straight line. (2) But the ground under it rotates while it travels, so to an observer standing on Earth the path appears to curve. (3) Looking down on the North Pole Earth spins counterclockwise, so motion is deflected to the right in the Northern Hemisphere and to the left in the Southern; the effect is zero at the equator. Because the deflection builds up only over large distances and long times, it shapes Hadley cells, ocean basins and hurricanes (~1000 km), but for a toilet bowl, a football or even a tornado the effect is negligible. [Sketch: ball rolled across a spinning merry-go-round, straight from above, curved to the riders.]",
        simple: "If you roll a ball across a spinning merry-go-round, it really goes straight, but you turned, so it looks like it curved. Earth is a giant slow merry-go-round, so this only matters for giant things like hurricanes, not your toilet." },
      { label: "b", pts: 8,
        prompt: "Satellite images show a band of towering thunderclouds circling the globe near the equator, while many of the world's great deserts (Sahara, Atacama, Australian) lie near 30° N and S. Explain both observations with the Hadley cell. (~2-4 sentences; sketch the Hadley cell) [8 points]",
        rubric: [
          {pts: 2, text: "Equator heated most; warm humid air from both hemispheres converges and rises (ITCZ)", kw: ["itcz","converg","rise","equator"]},
          {pts: 2, text: "Rising air cools adiabatically → vapor condenses → clouds and heavy rain", kw: ["cool","adiabat","condens","rain"]},
          {pts: 2, text: "The dried-out air flows poleward aloft and sinks at about 30°", kw: ["sink","30","descend","dry"]},
          {pts: 2, text: "Sinking air is compressed and warms adiabatically (high pressure) → no condensation → deserts", kw: ["compress","warm","high pressure","desert"]}
        ],
        model: "Both come from the Hadley cell. (1) The equator receives the most direct sunlight, so warm, humid air from both hemispheres converges there and rises: the Intertropical Convergence Zone (ITCZ). (2) As it rises it expands and cools adiabatically; cooler air holds less vapor, so water condenses into clouds and falls as heavy rain, which is why the tropics are wet. (3) Having rained out its moisture, the air flows poleward aloft, is deflected by Coriolis, and sinks at about 30° N and S. (4) Sinking air is compressed and warms adiabatically, so its relative humidity drops and nothing condenses; the surface there is under high pressure and dry, which is why the Sahara, Atacama and Australian deserts sit near 30°. [Sketch: rising arrow at 0° with clouds, arrows aloft to 30°, sinking arrow over a desert.]",
        simple: "At the equator hot wet air goes up, cools off and rains. That air, now dry, comes down around 30 degrees and gets squished warm, so it never rains there: deserts." },
      { label: "c", pts: 8,
        prompt: "Explain what the polar jet stream is, where it is located, and why it (like every jet stream) blows from west to east. Then explain how a southward dip (trough) in the jet changes the weather in New Haven. (~3-4 sentences; a sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Very fast winds high in the atmosphere (polar jet up to ~370 mph) at the boundaries between cells: polar ~60°, subtropical ~30°", kw: ["boundar","60","high","cell","fast"]},
          {pts: 2, text: "Aloft, the warmer cell has higher pressure than the colder one, so air is pushed poleward", kw: ["warm","pressure","pole","cold"]},
          {pts: 2, text: "Coriolis deflects the poleward flow to the right → eastward, so jets are westerlies", kw: ["coriolis","right","east","westerl"]},
          {pts: 2, text: "Jet meanders: a trough brings cold polar air and low pressure/storms; a ridge goes with highs and warm air", kw: ["trough","low","cold","ridge"]}
        ],
        model: "The polar jet stream is a band of very fast wind (up to ~600 km/h, 370 mph) near the top of the troposphere at the boundary between the Ferrel and polar cells, around 60°; the subtropical jet sits near 30°. (1) High in the atmosphere pressure depends on temperature, so the warmer cell on the equator side has higher pressure aloft than the colder cell on the pole side. (2) Air is therefore pushed poleward from warm to cold. (3) The Coriolis effect deflects that flow to the right in the Northern Hemisphere, turning it eastward, so all jets are westerlies. The jet meanders: where it dips south in a trough, cold polar air reaches New Haven and low-pressure storms (like nor'easters) form under it; a ridge to the north brings warm air and high pressure. [Sketch: wavy jet over North America with L under the trough, H under the ridge.]",
        simple: "Jet streams are super-fast rivers of wind way up high. They always blow toward the east because Earth's spin bends them, and when one dips down toward us it drags cold air and storms with it." }
    ]},
    { title: "3. Thunderstorms and the tornadoes they spawn", area: "storms", parts: [
      { label: "a", pts: 7,
        prompt: "A pilot asks you why airports pay so much attention to mature thunderstorms. Describe the three stages in a thunderstorm's life, explain what finally kills the storm, and explain what a microburst is. (~3 bullet points; a sketch of each stage is helpful) [7 points]",
        rubric: [
          {pts: 2, text: "Cumulus/early stage: updraft only; latent heat from condensation drives a towering cloud", kw: ["updraft","cumulus","tower","latent"]},
          {pts: 2, text: "Mature stage: updraft and rain-driven downdraft side by side; heavy rain, hail, lightning", kw: ["mature","downdraft","rain","hail","lightning"]},
          {pts: 2, text: "Dissipating: falling rain drags cool air down; the downdraft takes over and cuts off the warm, moist updraft", kw: ["dissipat","cut","kill","takes over"]},
          {pts: 1, text: "Microburst = violent, concentrated downdraft that spreads out at the ground; dangerous to aircraft", kw: ["microburst","aircraft","plane","violent"]}
        ],
        model: "A thunderstorm lives in three stages. (1) Cumulus stage: warm, humid air rises in an updraft; as it cools, vapor condenses and releases latent heat, which keeps the air buoyant, so the cloud towers upward. (2) Mature stage: rain and hail grow heavy enough to fall, dragging cool air down, so an updraft and a downdraft exist side by side; this is when rain, hail and lightning peak. (3) Dissipating stage: the rain-cooled downdraft spreads and takes over, cutting off the supply of warm, moist air feeding the updraft, so the storm dies because it chokes off its own fuel. Airports care about the mature stage because it can produce microbursts: violent, concentrated downdrafts that hit the ground and spread out, giving a landing plane a sudden tailwind and downward push. [Sketch: three clouds with up arrows, up+down arrows, and down arrows only.]",
        simple: "A thunderstorm starts as a warm bubble shooting up, then rains, and the falling rain drags cold air down until it smothers the warm air feeding it. Sometimes that falling air slams down really hard, which is scary for airplanes." },
      { label: "b", pts: 10,
        prompt: "Tornado winds can reach ~300 mph. A friend says, 'Of course they spin, that's the Coriolis effect.' Explain why your friend is wrong, and then describe step by step how a tornado actually gets its rotation and why it spins so fast. (~4 bullet points; sketches are likely to be helpful) [10 points]",
        rubric: [
          {pts: 2, text: "Not Coriolis: a tornado is far too small and short-lived for Coriolis to matter (it is negligible at that scale)", kw: ["coriolis","small","brief","short","scale"]},
          {pts: 3, text: "Wind shear: winds near the ground slower or in a different direction than winds aloft → air rolls into a horizontal spinning tube", kw: ["shear","horizontal","tube","roll"]},
          {pts: 2, text: "A strong thunderstorm updraft lifts and tilts the tube upright into a vertical spinning column", kw: ["updraft","tilt","vertical","upright"]},
          {pts: 3, text: "Air drawn into the low at the base narrows the column → spins faster by conservation of angular momentum (figure skater pulling in arms)", kw: ["skater","angular","narrow","faster","momentum"]}
        ],
        model: "Coriolis cannot explain a tornado: it only matters over hundreds to thousands of kilometers and many hours, while a tornado is tens to hundreds of meters wide and lasts minutes, so the Coriolis effect is negligible there. Instead: (1) wind shear, where winds near the ground are slower or blow in a different direction than winds higher up, rolls the air between them into a horizontal spinning tube, like a rolling pin. (2) The powerful updraft of a strong thunderstorm lifts and tilts that tube upright, making a vertical spinning column. (3) Air is pulled into the low pressure at the column's base and the column narrows; by conservation of angular momentum it spins much faster, like a figure skater pulling in her arms. That is how modest shear becomes ~300 mph winds. [Sketch: horizontal tube between slow surface wind and fast wind aloft → updraft bending it vertical → narrow funnel.]",
        simple: "Wind blowing faster up high than down low rolls the air like a rolling pin. A thunderstorm's updraft stands the rolling pin up, and as it squeezes skinny it spins faster, like an ice skater pulling in her arms." },
      { label: "c", pts: 8,
        prompt: "Explain what ingredients a tornado needs and why the central US ('Tornado Alley') gets so many. Where within its parent thunderstorm does a tornado usually form, and why there? Finally, how is a tornado's Fujita rating assigned? (~3-4 sentences) [8 points]",
        rubric: [
          {pts: 3, text: "Ingredients: a strong thunderstorm (warm, humid, unstable air, e.g. from the Gulf) plus strong wind shear", kw: ["thunderstorm","humid","shear","unstable","gulf"]},
          {pts: 1, text: "Tornado Alley = Oklahoma, Kansas, Nebraska, northern Texas, though tornadoes occur everywhere (F4 in Hamden, 1989)", kw: ["oklahoma","kansas","nebraska","alley","hamden"]},
          {pts: 2, text: "Forms on the back side of the storm: shear tilts the storm, separating the updraft from the rain downdraft", kw: ["back","rear","tilt","downdraft"]},
          {pts: 2, text: "Fujita scale (F0–F5) rates winds estimated from the damage, i.e. assigned after the fact", kw: ["damage","fujita","after","f5"]}
        ],
        model: "A tornado needs two ingredients: (1) a strong thunderstorm, which requires warm, humid, unstable air that rises vigorously, and (2) strong wind shear to supply the rotation. The central US, especially Oklahoma, Kansas, Nebraska and northern Texas, has both often, especially in spring, so it is the bull's-eye of 'Tornado Alley', although tornadoes happen everywhere (an F4 hit Hamden, CT, in 1989). (3) Tornadoes usually form on the back side of the storm, because the shear tilts the storm so that the rotating updraft is separated from the rain-cooled downdraft that would otherwise choke it. (4) The Fujita scale (F0 to F5) is assigned after the tornado, by estimating wind speed from the damage it left: F5 winds near 300 mph level well-built houses. [Sketch: tilted thunderstorm with rain on the front side and funnel at the back.]",
        simple: "Tornadoes need a big thunderstorm plus winds that blow differently up high and down low, and the middle of the US has lots of both. Scientists grade a tornado by looking at how much stuff it wrecked." }
    ]},
    { title: "4. Hurricanes and the Pacific", area: "hurricanes", parts: [
      { label: "a", pts: 10,
        prompt: "A Northern Hemisphere hurricane with 100-mph rotating winds is moving due north at 20 mph toward the Gulf Coast. Which part of the coast faces the worst winds, and why? What is storm surge, what mainly causes it, and why is it the biggest killer? (~3-5 sentences; sketch the storm and its track) [10 points]",
        rubric: [
          {pts: 3, text: "Worst = right-front (northeast) quadrant, i.e. the coast east of the eye for a northward storm", kw: ["right","northeast","east","front"]},
          {pts: 2, text: "There the counterclockwise rotation is in the same direction as storm motion, so speeds add (≈120 mph vs ≈80 mph on the left)", kw: ["add","120","forward","motion","same direction"]},
          {pts: 3, text: "Storm surge = dome of seawater pushed onshore mostly by the wind; the low pressure only lifts the sea a little", kw: ["wind","push","dome","mound","minor"]},
          {pts: 2, text: "Surge causes most US hurricane deaths; worst on the right side, at high tide, on low flat coasts", kw: ["death","tide","low","flat","deadl"]}
        ],
        model: "The worst winds hit the right-front (northeast) quadrant, which for a storm moving north is the coast just east of the eye. (1) A Northern Hemisphere hurricane rotates counterclockwise, so on its east side the rotating winds blow northward, the same direction the storm is moving. (2) The two speeds add: ~100 + 20 = 120 mph on the east side, versus ~100 − 20 = 80 mph on the west side. (3) Storm surge is a mound of seawater, up to 6–10 m high, shoved onto land mainly by the wind; the low central pressure lifts the sea only slightly. Because the right side has the strongest onshore winds, surge is also worst there, and it is deadliest at high tide on low, flat coasts. Surge causes most US hurricane deaths: Katrina's surge breached the New Orleans levees and flooded ~80% of the city. [Sketch: CCW circle with northward arrow, '120' on the right, '80' on the left.]",
        simple: "On the right side of a hurricane the spinning wind and the storm's movement push the same way, so they add up. That extra-strong wind shoves a huge hill of ocean onto the land, and that water is what drowns people." },
      { label: "b", pts: 8,
        prompt: "A news anchor calls a landfalling storm 'only a Category 1, nothing to worry about.' Describe the stages a tropical disturbance passes through to become a hurricane (with wind thresholds), explain what the Saffir–Simpson scale measures, and explain why the anchor's reasoning is dangerous, using an example from class or the readings. (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Stages: disturbance → depression (number) → tropical storm 39–74 mph (name) → hurricane >74 mph with an eye", kw: ["depression","39","74","name","eye"]},
          {pts: 2, text: "Saffir–Simpson categories 1–5 are based only on sustained wind speed", kw: ["wind","sustain","categor","only"]},
          {pts: 2, text: "It ignores size, rainfall/flooding, storm surge (coast shape, tide) and how many people are exposed", kw: ["size","rain","surge","flood","people"]},
          {pts: 2, text: "Example: Helene's inland rain floods in the NC mountains, or Katrina (Cat 3–4 at landfall) whose surge broke levees", kw: ["helene","katrina","levee","inland","mountain"]}
        ],
        model: "A hurricane develops in stages: (1) a tropical disturbance (a cluster of thunderstorms), (2) a tropical depression with organized circulation (it gets a number), (3) a tropical storm with sustained winds of 39–74 mph (it gets a name), and (4) a hurricane above 74 mph, when an eye forms. The Saffir–Simpson scale ranks hurricanes from Category 1 to 5 based only on sustained wind speed. That is dangerous to rely on, because it says nothing about the storm's size, its rainfall and flooding, its storm surge (which depends on coastline shape and tide) or how many people are in the way. Hurricane Helene (2024) did its worst damage hundreds of miles inland, where rainfall floods and landslides killed more than 230 people in western North Carolina, far from any wind damage near the coast.",
        simple: "A storm grows from a bunch of thunderstorms to a named storm to a hurricane as its winds get faster. The category only counts wind, so a 'weak' storm can still drown towns with rain and seawater." },
      { label: "c", pts: 7,
        prompt: "In class, a tub with a layer of red oil floating on blue water was blown on by hair dryers. Using that demo, describe the normal state of the tropical Pacific ocean and atmosphere, and what changes during an El Niño. (~3-4 sentences; sketch both states) [7 points]",
        rubric: [
          {pts: 2, text: "Normal: easterly trade winds push warm surface water west → warm pool, rising air and rain near Indonesia/Australia; high pressure in the east (Walker circulation)", kw: ["trade","west","warm","walker","indonesia"]},
          {pts: 2, text: "Normal: cold, nutrient-rich water upwells off Peru/South America (rich fisheries)", kw: ["upwell","cold","peru","nutrient"]},
          {pts: 2, text: "El Niño: trade winds weaken, warm water sloshes back east; east-central Pacific ≥0.5 °C above average, every 2–7 yr", kw: ["weaken","east","0.5","slosh","back"]},
          {pts: 1, text: "Demo mapping: oil = warm surface layer, water = cold deep water, dryers = trade winds; turning dryers off lets the oil flow back", kw: ["oil","dryer","tub","off"]}
        ],
        model: "Normally, (1) the easterly trade winds blow warm surface water westward across the Pacific, piling up a warm pool near Indonesia and Australia, where warm, moist air rises (low pressure, heavy rain) while air sinks over the eastern Pacific (high pressure): the Walker circulation. (2) Off Peru and Ecuador, cold, nutrient-rich deep water upwells to replace the water blown away, feeding rich fisheries. (3) During El Niño, every 2–7 years, the trade winds weaken, so the warm water sloshes back east, and the east-central Pacific warms by at least 0.5 °C, shutting off the upwelling. In the tub demo the red oil was the warm surface layer, the blue water the cold deep ocean, and the hair dryers the trade winds: with the dryers on, the oil piled up at one end; turning them off let it flow back across. [Sketch: two cross-sections of the Pacific, tilted warm layer vs flattened warm layer.]",
        simple: "Normally the wind blows the warm top water to the Australia side, and cold food-rich water comes up near Peru. In El Niño the wind gets tired, so the warm water slides back toward South America, like the oil when the hair dryers turned off." }
    ]}
  ]
});

/* ===================== PRACTICE EXAM 7 ===================== */
window.EXAMS.push({
  id: "e7", title: "Practice Exam 7",
  focus: "Water and feedbacks: what makes a greenhouse gas, how feedbacks are signed, how water vapor powers storms, and where hurricanes go",
  questions: [
    { title: "1. Greenhouse gases, feedbacks and geography", area: "climate", parts: [
      { label: "a", pts: 9,
        prompt: "Imagine a star that emits mostly X-rays, and a planet that absorbs them and re-radiates its heat as ultraviolet (UV) light instead of infrared. (i) Explain the general mechanism of a greenhouse effect. (ii) On this planet, would an atmosphere of H₂O or CO₂ produce a greenhouse effect? Would O₂/O₃? Explain the principle you used. (~3-5 sentences or bullet points; a sketch of incoming and outgoing radiation is helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Greenhouse gas is transparent to incoming (short-wavelength) light, so it reaches and heats the surface", kw: ["transparent","incoming","visible","pass","short"]},
          {pts: 2, text: "Surface re-radiates at a longer wavelength (infrared on Earth); the gas absorbs that outgoing radiation and re-emits part of it back down → warming", kw: ["absorb","outgoing","re-emit","back","infrared"]},
          {pts: 3, text: "Key principle: a gas causes a greenhouse effect only if it absorbs the wavelength the planet emits", kw: ["wavelength","absorb","emit","depend","match"]},
          {pts: 2, text: "H₂O and CO₂ absorb mainly infrared, not UV → no greenhouse; O₂/ozone absorbs UV → yes", kw: ["ozone","uv","no","yes","infrared"]}
        ],
        model: "A greenhouse effect works because (1) the gas is transparent to the incoming starlight, so the light reaches and heats the surface; (2) the warm surface re-radiates energy at a longer wavelength (infrared on Earth); and (3) the gas absorbs that outgoing radiation and re-emits part of it back down, so the surface must warm further to reach steady state. The key principle is that a gas only creates a greenhouse effect if it absorbs the wavelength the planet emits. On the UV-emitting planet, H₂O and CO₂ would not work: they absorb mostly in the infrared and very little UV, so the UV escapes to space. O₂, mostly because of ozone (O₃), absorbs UV, so it would trap the re-emitted UV and warm the planet. [Sketch: X-ray arrows passing through the atmosphere, UV arrows out, some reflected back by an O₃ layer.]",
        simple: "A greenhouse gas is like a one-way blanket: it lets sunlight in but catches the heat glow going out. It only works if the blanket can catch the exact kind of glow the planet gives off." },
      { label: "b", pts: 9,
        prompt: "For each of the following, explain the loop and classify it as a positive or negative feedback on temperature: (i) water vapor, (ii) CO₂ dissolved in the ocean, (iii) photosynthesis. Then explain what 'negative' means here and why it does not mean 'bad.' (~1 sentence each; bullet points are fine) [9 points]",
        rubric: [
          {pts: 2, text: "Water vapor: warmer air holds more vapor, a greenhouse gas → more warming → POSITIVE", kw: ["vapor","hold","greenhouse","positive"]},
          {pts: 3, text: "Ocean CO₂: warm water dissolves less CO₂, so a warming ocean releases CO₂ → more warming → POSITIVE (lags ~100 yr ocean circulation)", kw: ["dissolv","release","solub","positive","ocean"]},
          {pts: 2, text: "Photosynthesis: more CO₂ and warmth → plants flourish → draw CO₂ down → cooling → NEGATIVE", kw: ["plant","photosynth","draw","negative"]},
          {pts: 2, text: "Negative = the response opposes/damps the original change (stabilizing); positive = amplifies it. Not about good or bad", kw: ["oppos","damp","amplif","stabil"]}
        ],
        model: "(i) Water vapor is a positive feedback: warmer air can hold more water vapor, and water vapor is itself a greenhouse gas, so warming causes more warming (and cooling makes vapor rain out, causing more cooling). (ii) Ocean CO₂ solubility is positive: cold water dissolves more CO₂ than warm water, so a warming ocean (eventually, since the ocean takes ~100 years to circulate) releases CO₂, strengthening the greenhouse effect and warming further. (iii) Photosynthesis is negative: more CO₂ and warmth let plants flourish, and they pull CO₂ out of the air (H₂O + CO₂ → CH₂O + O₂), which cools the climate back down, though this storage is less permanent than limestone. 'Negative' means the response pushes back against the original change and damps it, keeping the system stable; 'positive' means the response amplifies the change. Neither word means good or bad.",
        simple: "A positive feedback is like a microphone squealing: a little change makes itself bigger. A negative feedback is like a thermostat: it pushes things back to normal." },
      { label: "c", pts: 7,
        prompt: "A friend argues that only the amount of CO₂ matters for climate and the positions of continents are irrelevant. Give two ways the arrangement of continents affects climate. Then explain why melting Arctic sea ice would barely change sea level, while melting Greenland and Antarctica would change it a lot, even though both matter for warming. (~3-4 sentences) [7 points]",
        rubric: [
          {pts: 2, text: "Continents control ocean currents: e.g. a cold current circling Antarctica isolates it from warm water, letting its ice sheet grow", kw: ["current","antarctic","isolat","circl"]},
          {pts: 2, text: "Continents near the equator get heavy rain → fast weathering → CO₂ drawn down (Snowball setup); land at the poles can ice over, shutting off weathering", kw: ["equator","weather","rain","pole"]},
          {pts: 2, text: "Floating sea ice already displaces its own weight of water, so melting it barely changes sea level; land ice (Greenland + Antarctica) would add ~65 m", kw: ["float","displac","land","65"]},
          {pts: 1, text: "Both affect the ice–albedo feedback (sea ice is the main albedo player)", kw: ["albedo","reflect","both"]}
        ],
        model: "Continent positions matter in at least two ways. (1) They steer ocean currents, which move heat: today a cold current circles Antarctica and isolates it from warm water, which let the Antarctic ice sheet grow. (2) They control weathering: continents near the equator get heavy tropical rain all year, so silicate weathering pulls CO₂ out quickly and cools the planet (the setup for Snowball Earth), whereas land near the poles can be covered by ice, which shuts weathering off and limits cooling. Sea ice already floats, displacing its own weight of water (like ice in a glass of lemonade), so melting it barely changes sea level. Greenland and Antarctica are land ice, so melting them adds new water to the ocean, about 65 m of sea-level rise. Both still matter for climate because losing either kind of bright ice lowers albedo.",
        simple: "Where the continents sit decides where warm and cold ocean rivers flow and how fast rain eats rocks. Ice cubes already floating in a glass don't make it overflow when they melt, but ice dumped in from land does." }
    ]},
    { title: "2. Water vapor, rising air and the global engine", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "In lecture we pumped the air out of the top half of a jar half-filled with water. Use this thought experiment to explain why the air in your room contains water vapor even though the room is far below boiling, and why warm air can hold more water vapor than cold air. (~3-4 sentences; a sketch of the jar or a phase diagram is helpful) [8 points]",
        rubric: [
          {pts: 2, text: "At near-zero pressure the water sits in the vapor field of the phase diagram, so it evaporates", kw: ["vapor","evaporat","phase","low pressure"]},
          {pts: 2, text: "Evaporation raises the vapor pressure until it reaches the liquid–vapor boundary; then evaporation and condensation balance (saturation)", kw: ["boundar","balance","saturat","stop"]},
          {pts: 2, text: "That balance pressure (vapor pressure) means air in contact with water always holds some vapor at any temperature", kw: ["vapor pressure","always","some","humid"]},
          {pts: 2, text: "Vapor pressure rises with temperature, so warm air holds more water (hot humid summers, dry winters)", kw: ["warm","higher","more","temperature"]}
        ],
        model: "(1) When the air is pumped out, the water surface sits at nearly zero pressure, which on the phase diagram is the vapor field, so water evaporates even at room temperature. (2) As vapor accumulates, the pressure in the top of the jar rises until it reaches the liquid–vapor phase boundary; there evaporation and condensation balance and net evaporation stops. That balance pressure is the vapor pressure, so air in contact with water always holds some vapor, which is why a cool room is still humid. (3) The phase boundary sits at a higher pressure at higher temperature, so a warmer jar evaporates more water before balancing: warm air can hold much more water vapor than cold air (at 27 °C, tropical ocean air holds roughly 2% water by mass). That is why summers are hot and humid and winters are dry, and why warm oceans feed storms. [Sketch: jar with vapor above water; phase diagram curve rising with T.]",
        simple: "Water always sneaks into the air until the air is 'full'. Warm air has a bigger cup, so it can hold more water than cold air." },
      { label: "b", pts: 9,
        prompt: "Explain to a friend why a parcel of humid air, once it starts rising, can keep accelerating upward on its own, while a parcel of dry air stalls. Connect adiabatic cooling, condensation and latent heat, and say what kind of feedback this is and which disasters it powers. (~4 bullet points; sketches are likely to be helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Rising air expands at lower pressure and cools adiabatically (dry ~10 °C/km)", kw: ["expand","adiabat","cool","10"]},
          {pts: 2, text: "Cooling humid air can hold less vapor → vapor condenses into cloud droplets", kw: ["condens","droplet","cloud","hold less"]},
          {pts: 2, text: "Condensation releases latent heat → moist air cools only ~5 °C/km, stays warmer and less dense than surroundings → rises faster", kw: ["latent","release","5","buoyan","less dense"]},
          {pts: 2, text: "Faster rise pulls in more warm, moist air at the base → more condensation: a POSITIVE feedback ('boosted upwelling')", kw: ["positive","more","pull","feedback","boost"]},
          {pts: 1, text: "This is the engine of thunderstorms and hurricanes", kw: ["thunderstorm","hurricane","engine"]}
        ],
        model: "(1) A rising parcel moves to lower pressure, expands, and pays for that work with its own heat, so it cools adiabatically, about 10 °C per km for dry air; a dry parcel soon becomes as cold as its surroundings and stops rising. (2) A humid parcel that cools can hold less water vapor, so the vapor condenses into cloud droplets. (3) Condensation releases latent heat (~2.3–2.5 million J per kg of water), so moist air cools only about 5 °C per km; it stays warmer and less dense than the air around it, so it keeps rising and rises faster. (4) The faster updraft draws more warm, moist air in at the base, which condenses and releases more heat: a positive feedback, the 'boosted upwelling.' This is the engine of every thunderstorm and hurricane. [Sketch: parcel rising with temperature labels for dry vs moist, inflow arrows at the bottom.]",
        simple: "Rising air cools, and in wet air the cooling turns water vapor into cloud, which gives off heat. That heat keeps the air warm and floaty so it shoots up faster and sucks in more wet air: a storm engine." },
      { label: "c", pts: 8,
        prompt: "Sketch the global atmospheric circulation of one hemisphere, label the three cells, where air rises and sinks, and explain why there are three cells rather than one. Then: early in Earth's history the Moon was closer and Earth spun much faster. How would the circulation have differed, and why? (~3-4 sentences plus sketch) [8 points]",
        rubric: [
          {pts: 2, text: "Equator heated most → convection carries heat poleward; a non-rotating planet would have one cell per hemisphere", kw: ["equator","heat","one cell","pole"]},
          {pts: 2, text: "Coriolis deflects poleward air eastward; it cools and sinks at ~30° (Hadley cell 0–30°)", kw: ["coriolis","30","hadley","sink"]},
          {pts: 2, text: "Polar cell 60–90° (sinks at pole, rises at ~60°); Ferrel cell 30–60° turned indirectly like a gear", kw: ["polar","ferrel","60","gear"]},
          {pts: 2, text: "Faster spin → stronger Coriolis → narrower Hadley cells (<30°) and more cells per hemisphere (like Jupiter's bands)", kw: ["faster","narrow","more","jupiter","stronger"]}
        ],
        model: "Because the equator receives more sunlight than the poles, the atmosphere convects to carry heat poleward; on a non-rotating planet that would be one big loop per hemisphere. On Earth, (1) equatorial air flows poleward aloft and Coriolis deflects it eastward, so it cools and sinks at about 30° before reaching the pole: the Hadley cell (0–30°). (2) At the pole, cold dense air sinks, flows equatorward, warms and rises at about 60°: the polar cell (60–90°). (3) In between, the Ferrel cell (30–60°) is driven indirectly, turned like a gear between the other two. So air rises at 0° and 60° and sinks at 30° and 90°. On a faster-spinning early Earth the Coriolis deflection would be stronger, so air would sink sooner: Hadley cells narrower than 30° and more cells per hemisphere, like Jupiter's many bands. [Sketch: three loops per hemisphere, arrows up at 0° and 60°, down at 30° and 90°.]",
        simple: "Hot air rises at the equator and tries to go to the pole, but Earth's spin bends it so it comes down halfway, making three loops instead of one. Spin faster and you get even more, skinnier loops, like the stripes on Jupiter." }
    ]},
    { title: "3. Storms of the middle latitudes", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "In February 2013 a nor'easter dropped about 40 inches of snow on Hamden. Explain what a mid-latitude cyclone is, how it relates to the jet stream, and why a nor'easter brings New England heavy snow or rain with winds from the northeast. (~3-4 sentences; a map sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Mid-latitude cyclone = large low-pressure storm outside the tropics, with counterclockwise inflow in the NH", kw: ["low","counterclockwise","mid-latitude","pressure"]},
          {pts: 2, text: "It forms under a trough (southward dip) in the jet stream", kw: ["trough","jet","dip"]},
          {pts: 2, text: "Counterclockwise flow pulls moist ocean air and cold polar air together → heavy snow (winter) or rain (fall)", kw: ["moist","ocean","cold","snow","atlantic"]},
          {pts: 2, text: "With the low offshore, its counterclockwise winds blow onto New England from the northeast, hence 'nor'easter'", kw: ["northeast","offshore","name","coast"]}
        ],
        model: "A mid-latitude cyclone is a large low-pressure storm that forms outside the tropics, typically along the boundary between cold polar air and warm air. (1) These lows form under troughs, southward dips in the jet stream, which pull cold air south. (2) In the Northern Hemisphere air flowing into the low is deflected right, so the storm circulates counterclockwise. (3) A nor'easter's low sits off the East Coast, so its counterclockwise flow sweeps moist air off the Atlantic and wraps cold polar air into the storm; where the two meet, the moist air is lifted, cools and condenses. In winter that gives blizzards (40 inches in Hamden in Feb 2013); in fall, heavy rain (Halloween 2011, after Irene). (4) Because the low is offshore, the winds hitting New England come from the northeast, hence the name. [Sketch: L off Cape Cod, CCW arrows, NE arrows onto Connecticut, jet trough overhead.]",
        simple: "A nor'easter is a giant spinning low-pressure storm parked off the coast. It spins counterclockwise, so it scoops wet ocean air into cold air over us and dumps snow, with the wind blowing in from the northeast." },
      { label: "b", pts: 8,
        prompt: "A tornado warning is issued for your town. Your roommate wants to (i) open all the windows so the house doesn't explode, (ii) wait it out in their mobile home, or (iii) drive away fast. Explain what is wrong with each idea and what you should do instead, explaining WHY based on how tornadoes actually do damage. (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Houses do not explode from low pressure (myth); wind rips off roofs and breaks windows, so opening windows wastes time", kw: ["myth","explode","roof","window"]},
          {pts: 2, text: "Biggest hazard = flying debris (like 'buildings kill people' in earthquakes)", kw: ["debris","flying","hazard"]},
          {pts: 2, text: "Never stay in a mobile home or car: they are easily lifted and torn apart; you can't reliably outrun a tornado", kw: ["mobile","car","lift","outrun"]},
          {pts: 2, text: "Shelter in a basement or windowless interior first-floor room, covered; ditch only as a last resort", kw: ["basement","interior","windowless","ditch","cover"]}
        ],
        model: "(i) Opening windows is a myth: houses do not explode from the tornado's low pressure; the wind itself rips off roofs and smashes windows, so time spent opening them is wasted and puts you near glass. (ii) The real killer is flying debris, much as in earthquakes, where buildings, not shaking, kill people. A mobile home is light and poorly anchored, so it can be lifted, rolled and torn apart, turning it into debris. (iii) A car can be thrown or trapped in traffic, and you cannot reliably outrun a tornado. Instead, go to a basement or a windowless interior room on the lowest floor and cover your head; if caught outside with no shelter, lie in a ditch as a last resort. Watch for warning signs: greenish-black sky, hail, a sudden quiet followed by a roar, and falling debris.",
        simple: "Tornadoes don't pop houses like balloons; they throw stuff at you really hard. So skip the windows, get out of trailers and cars, and hide low in the middle of a sturdy building." },
      { label: "c", pts: 9,
        prompt: "Which is more powerful, an ordinary large thunderstorm or a 200-mph tornado? Explain where each gets its energy, say which is more powerful overall, and explain why the tornado is nonetheless far more destructive where it touches down. (~3-4 sentences; no calculation needed) [9 points]",
        rubric: [
          {pts: 2, text: "Thunderstorm energy = latent heat released when water vapor condenses into rain", kw: ["latent","condens","rain"]},
          {pts: 2, text: "Tornado energy = kinetic energy of air drawn in and accelerated to very high speed", kw: ["kinetic","wind","speed","motion"]},
          {pts: 2, text: "The thunderstorm is far more powerful in total (thousands of times); numbers not required", kw: ["thunderstorm","more powerful","thousand","total"]},
          {pts: 3, text: "Tornado concentrates its power on a tiny footprint → far higher power per unit area (and wind power ∝ v³)", kw: ["area","concentrat","tiny","per","footprint"]}
        ],
        model: "The thunderstorm is far more powerful. (1) Its energy source is latent heat: huge amounts of water vapor condense and fall as rain, each kilogram releasing ~2.5 million J, giving tens of trillions of watts (HW7 estimate: ~40 trillion W). (2) A tornado's energy is the kinetic energy of air drawn into the vortex and accelerated to ~200 mph, roughly 3 × 10⁹ W (about a billion watts), so the thunderstorm is thousands of times more powerful. (3) But the thunderstorm spreads its power over an area tens of kilometers across, while the tornado delivers its power through a footprint only tens of meters wide. Its power per unit area of ground is therefore far higher, and because wind power grows as speed cubed, the narrowest, fastest tornadoes concentrate it most. That is why a tornado flattens houses that a thunderstorm only rains on.",
        simple: "A thunderstorm has way more total energy, from all the rain it makes. But a tornado squeezes its energy into a tiny spot, like a magnifying glass, so it wrecks everything right there." }
    ]},
    { title: "4. Hurricanes and El Niño", area: "hurricanes", parts: [
      { label: "a", pts: 9,
        prompt: "List the conditions a hurricane needs in order to form, and explain where its energy comes from. Why do hurricanes weaken quickly once they move over land or cold water? (~3-5 bullet points; a cross-section sketch is likely to be helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Warm ocean water above ~80 °F (27 °C) supplying warm, humid air", kw: ["80","27","warm","ocean","humid"]},
          {pts: 2, text: "Away from the equator so Coriolis can start rotation; low wind shear so the storm isn't torn apart", kw: ["coriolis","equator","shear"]},
          {pts: 3, text: "Energy = latent heat released as vapor condenses in the rising air (boosted upwelling) → lower surface pressure → more inflow (~600 TW)", kw: ["latent","condens","600","upwell","release"]},
          {pts: 2, text: "Over land or cold water the supply of warm, moist air (fuel) is cut off, so it weakens", kw: ["land","fuel","cut","cold water","moist"]}
        ],
        model: "A hurricane needs (1) warm ocean water above about 80 °F (27 °C), which loads the air with water vapor; (2) enough distance from the equator for the Coriolis effect to set the inflow spinning (it is zero at the equator); and (3) low wind shear, so the tall storm isn't torn apart. Its energy is latent heat: warm, moist air rises, cools adiabatically and condenses, releasing heat that keeps it buoyant and rising faster, which lowers the surface pressure and pulls in more moist air, the same positive feedback as a thunderstorm, only larger. A mature hurricane releases about 600 TW (~200× world electricity capacity). Over land or cold water the supply of warm, humid air is cut off, so the engine runs out of fuel and the storm weakens. [Sketch: cross-section with inflow at the sea surface, towering eyewall, outflow at the top.]",
        simple: "Hurricanes are giant engines that run on warm ocean water: wet air rises, turns to rain and gives off heat, which pulls in more wet air. Take away the warm water and the engine runs out of gas." },
      { label: "b", pts: 8,
        prompt: "A hurricane forms off West Africa. Using the global wind pattern and the Coriolis effect, explain the typical path it takes toward North America. Then explain why hurricanes essentially never form in the southeast Pacific or South Atlantic, and why none ever crosses the equator. (~3-4 sentences; sketch the track) [8 points]",
        rubric: [
          {pts: 2, text: "Trade winds (easterlies of the Hadley cell) carry it west across the Atlantic", kw: ["trade","west","easterl"]},
          {pts: 2, text: "Coriolis curves it poleward (right in NH); at higher latitude the westerlies recurve it northeast, up the US coast (Bermuda High steers)", kw: ["coriolis","westerl","recurv","bermuda","northeast"]},
          {pts: 2, text: "SE Pacific: water too cold (cold upwelling); South Atlantic: too much wind shear", kw: ["cold","shear","upwell","south atlantic"]},
          {pts: 2, text: "Coriolis is zero at the equator and changes sign across it, so storms can't cross", kw: ["equator","zero","sign","cross"]}
        ],
        model: "(1) A Cape Verde hurricane forms off West Africa and is carried westward across the Atlantic by the trade winds, the surface easterlies of the Hadley cell. (2) The Coriolis effect deflects it to the right, curving it poleward, and the Bermuda High steers it around its edge. (3) When it reaches the latitude of the westerlies (~30° and beyond), it recurves to the northeast, often running up the US East Coast; a weak Bermuda High lets it hit Central America instead. Almost none form in the southeast Pacific because the water there is too cold (cold upwelling), or in the South Atlantic because wind shear tears developing storms apart. None cross the equator because the Coriolis effect is zero there and reverses sign, so the rotation that organizes the storm cannot survive the crossing. [Sketch: Atlantic map, track west then curving north and northeast.]",
        simple: "The trade winds push hurricanes west, Earth's spin bends them north, and then the westerly winds push them back east up the coast. They can't cross the equator because the spinning trick switches off there." },
      { label: "c", pts: 8,
        prompt: "The 2026 super El Niño is under way. Give three consequences of El Niño in different regions of the world and explain WHY each happens. Include whether flooding is more or less likely in Australia and in California (HW7). (~3 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Peru/Ecuador: heavy rain and floods (warm water → more evaporation) and fisheries collapse because the warm layer cuts off cold nutrient upwelling", kw: ["peru","fish","upwell","nutrient","flood"]},
          {pts: 2, text: "Indonesia/Australia: drought and fires, flooding LESS likely, because the warm pool and rising moist air move east", kw: ["australia","drought","less","indonesia"]},
          {pts: 2, text: "California/western US and South America: more rain and flooding (MORE likely) as storm tracks shift", kw: ["california","more","rain","flood"]},
          {pts: 2, text: "Hurricanes: active east Pacific (warm water) and quiet Atlantic (stronger wind shear)", kw: ["pacific","atlantic","shear","quiet","hurricane"]}
        ],
        model: "El Niño shifts where warm water and rising air sit, which rearranges weather worldwide. (1) Peru and Ecuador: warm water offshore increases evaporation, bringing heavy rain and floods, and the thick warm surface layer cuts off the cold, nutrient-rich upwelling, so fisheries collapse, a negative consequence. (2) Indonesia and Australia: the warm pool and its rising moist air move east, away from them, so they get drought and wildfires; flooding in Australia is less likely. (3) California and the western US: storm tracks shift and bring more rain, so flooding is more likely. (4) Hurricanes: the warm eastern Pacific fuels more east Pacific hurricanes (Hawaii was hit twice in 2026), while increased wind shear over the Atlantic tears storms apart, making a quiet Atlantic season. New England gets a slightly warmer winter.",
        simple: "When the warm water moves to the other side of the Pacific, the rain follows it. Peru and California get floods, Australia dries out, and Peru's fish go hungry." }
    ]}
  ]
});

/* ===================== PRACTICE EXAM 8 ===================== */
window.EXAMS.push({
  id: "e8", title: "Practice Exam 8",
  focus: "Reflection, phase changes and pressure: albedo and ice ages, latent heat, which way storms spin, and when and why water turns deadly",
  questions: [
    { title: "1. Bright ice, dark oceans and ice ages", area: "climate", parts: [
      { label: "a", pts: 8,
        prompt: "Define albedo and give typical values for fresh ice and for Earth as a whole. A city proposes painting all its roofs white, and some scientists propose spraying fine particles into the high atmosphere. Explain how each idea would cool things down, and give one limitation of geoengineering as a climate solution. (~3-4 sentences) [8 points]",
        rubric: [
          {pts: 2, text: "Albedo = fraction of incoming sunlight reflected (0 to 1); ice ≈ near 1, Earth ≈ 0.3", kw: ["fraction","reflect","0.3","ice"]},
          {pts: 2, text: "Higher albedo → less sunlight absorbed → less energy in → lower steady-state temperature", kw: ["absorb","less","energy","steady","cool"]},
          {pts: 2, text: "White/cool roofs reflect sunlight locally (heat-action idea, e.g. India); particles/aerosols make high clouds that raise planetary albedo", kw: ["roof","white","aerosol","particle","cloud"]},
          {pts: 2, text: "Limitation: treats the symptom, not the cause; CO₂ keeps rising (and must be maintained)", kw: ["symptom","co2","cause","maintain"]}
        ],
        model: "Albedo is the fraction of incoming sunlight a surface reflects, from 0 (absorbs everything) to 1 (reflects everything); fresh ice and snow are near 1, while Earth averages about 0.3. (1) Energy in is sunlight × (1 − albedo), so raising albedo means less sunlight is absorbed. (2) With less energy coming in, the steady-state temperature at which outgoing infrared balances it is lower (HW5: raising Earth's albedo from 0.31 to 0.33 cools it by ~2 °C). (3) White 'cool roofs' reflect sunlight and lower local temperatures, an adaptation used in heat-action plans in India; spraying aerosols high in the atmosphere would make reflective high clouds and raise the whole planet's albedo. The limitation: geoengineering treats the symptom, not the cause. CO₂ keeps accumulating, so the cooling must be maintained indefinitely, and cutting emissions or capturing carbon is still needed.",
        simple: "Albedo is how shiny something is to sunlight. White roofs and shiny particles bounce sunlight away so less heat gets in, but they don't remove the CO₂ blanket." },
      { label: "b", pts: 9,
        prompt: "Prof. Long likes to ask about the ice–albedo feedback. Explain how it works for both warming and cooling, classify it as positive or negative, and explain why the Arctic is expected to warm faster than the global average. (~3-4 sentences; a loop diagram is likely to be helpful) [9 points]",
        rubric: [
          {pts: 3, text: "Warming → ice/snow melts → darker ocean or land (lower albedo) → more sunlight absorbed → more warming → more melting", kw: ["melt","dark","absorb","more warming"]},
          {pts: 2, text: "Cooling → more ice → higher albedo → more reflection → more cooling", kw: ["cool","more ice","reflect"]},
          {pts: 2, text: "POSITIVE feedback: it amplifies the original change in either direction", kw: ["positive","amplif"]},
          {pts: 2, text: "Arctic amplification: polar regions have the most ice/sea ice to lose, so the feedback acts strongest there", kw: ["arctic","pole","sea ice","amplif","faster"]}
        ],
        model: "The ice–albedo feedback is a positive feedback because it amplifies whatever change starts it. (1) If the climate warms, ice and snow melt, exposing darker ocean or land. (2) The darker surface has a lower albedo, so it absorbs more sunlight. (3) That extra absorbed energy warms the region further, melting more ice, and the loop repeats. It also runs in reverse: cooling grows more ice, which reflects more sunlight and causes more cooling; this is how Snowball Earth ran away to the equator. The Arctic warms faster than the global average because that is where the bright sea ice and snow are: as sea ice retreats, dark ocean replaces a surface with albedo near 1, so the feedback is strongest at high latitude. [Loop sketch: warmer → less ice → lower albedo → more absorbed sunlight → warmer.]",
        simple: "White ice bounces sunlight away, but dark water soaks it up. When ice melts, the water soaks up more heat and melts even more ice, so the change keeps feeding itself." },
      { label: "c", pts: 8,
        prompt: "About 20,000 years ago a mile of ice sat on top of New Haven. (i) What evidence can you find around New Haven that glaciers were here? (ii) What controls the timing of glacial–interglacial cycles? Explain, in general terms, how these orbital cycles they can trigger ice ages even though they barely change the total sunlight Earth receives in a year. (~3-5 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Evidence: striations (scratches in bedrock), till, erratics (e.g. Judges Cave on West Rock)", kw: ["striation","till","erratic","judges"]},
          {pts: 2, text: "Milankovitch cycles = periodic changes in Earth's orbit and spin axis", kw: ["milankovitch","orbit","cycle"]},
          {pts: 2, text: "Milankovitch cycles: periodic changes in Earth's orbit and tilt (periods not required)", kw: ["milankovitch","orbit","tilt","periodic"]},
          {pts: 2, text: "They change seasonal contrast, which decides whether winter ice survives summer; feedbacks (ice–albedo, CO₂) amplify", kw: ["season","summer","survive","amplif","feedback"]}
        ],
        model: "(i) The ice left clear evidence: striations (grooves scraped into bedrock by rocks dragged under the ice), till (unsorted jumbles of boulders, sand and clay), and erratics, boulders that don't match the local bedrock, such as Judges Cave on West Rock. (ii) The timing is set by Milankovitch cycles, periodic changes in Earth's orbit and axis: eccentricity (orbit shape, ~100,000 yr), axial tilt (between 21.5° and 24.5°, ~41,000 yr) and precession (wobble of the spin axis, ~23,000 yr). They barely change total yearly sunlight, but they change how strong the seasons are. When high-latitude summers are cool, winter snow survives the summer and ice accumulates year after year; the ice–albedo feedback (and lower CO₂) then amplifies the small orbital push into a full glaciation.",
        simple: "Glaciers left scratches and giant dropped boulders like Judges Cave. Earth's orbit slowly wobbles, and when summers get a bit cooler, winter snow stops melting and piles up into ice sheets." }
    ]},
    { title: "2. Heat, water and pressure", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "Distinguish sensible heat from latent heat. Then use these ideas to explain three things: (i) why sweating cools you, (ii) why the ocean stays warm into the fall, and (iii) why condensation matters for storms. (~3-4 sentences or bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Sensible heat changes temperature; latent heat is absorbed/released in a phase change without a temperature change", kw: ["sensible","temperature","latent","phase"]},
          {pts: 2, text: "Evaporation absorbs a large latent heat (~2.3–2.5 MJ/kg) from your skin → sweating cools you", kw: ["evaporat","absorb","sweat","skin"]},
          {pts: 2, text: "Water's high heat capacity: stores lots of heat, warms and cools slowly → oceans stay warm into autumn", kw: ["heat capacity","store","slow","ocean"]},
          {pts: 2, text: "Condensation RELEASES latent heat, warming rising air and fueling thunderstorms/hurricanes", kw: ["condens","release","fuel","storm"]}
        ],
        model: "Sensible heat is heat that changes a substance's temperature, the heat you can feel; latent heat is heat absorbed or released when a substance changes phase, with no change in temperature (boiling water stays at 100 °C while you keep heating it). (i) Evaporating water absorbs a huge latent heat, about 2.3–2.5 million J per kg, and it takes that energy from your skin, so sweating cools you. (ii) Water also has a very high heat capacity, storing far more heat per volume than rock and much more than air, so the ocean warms slowly through the summer and stays warm into the fall. (iii) When water vapor condenses into cloud droplets, the same latent heat is released into the air, keeping rising air warm and buoyant; that released heat is the fuel of thunderstorms and hurricanes.",
        simple: "Some heat changes how hot things feel, and some heat hides inside water when it turns to steam. Sweat steals that hidden heat from your skin, and storms get it back when the steam turns into rain." },
      { label: "b", pts: 9,
        prompt: "On a weather map of the Northern Hemisphere you see an 'L' over Ohio and an 'H' over Georgia. Sketch the surface winds around each and explain, using the Coriolis effect, which way each rotates. Then explain what weather you'd expect under each, and why a low-pressure system can never drift from one hemisphere to the other while keeping its spin. (~3-4 sentences; sketches are likely to be helpful) [9 points]",
        rubric: [
          {pts: 2, text: "Air flows from high to low pressure: into a low, out of a high", kw: ["into","out","high to low","flow"]},
          {pts: 2, text: "NH Coriolis deflects to the right → low turns counterclockwise, high turns clockwise", kw: ["right","counterclockwise","clockwise"]},
          {pts: 2, text: "Low: converging air rises → cools → clouds/rain; High: sinking air warms (compression) → clear, dry", kw: ["rise","rain","sink","clear","dry"]},
          {pts: 1, text: "Surface low = warm rising air; surface high = cold sinking air", kw: ["warm","cold","sinking","rising"]},
          {pts: 2, text: "Coriolis is zero at the equator and reverses (left in SH), so the spin can't carry across; SH lows spin clockwise", kw: ["equator","zero","reverse","left","southern"]}
        ],
        model: "(1) Air flows from high to low pressure, so it converges into the low over Ohio and spreads out of the high over Georgia. (2) In the Northern Hemisphere the Coriolis effect deflects moving air to the right, so the air spiraling into the low swings counterclockwise, and the air flowing out of the high swings clockwise. (3) At the low, converging air rises, cools adiabatically and condenses, giving clouds and rain; under the high, cold air sinks, is compressed and warms, so skies are clear and dry. (4) A storm can't carry its spin across the equator: the Coriolis effect is zero there and deflects to the left in the Southern Hemisphere, where lows spin clockwise, so the rotation that organizes the system disappears and reverses. [Sketch: L with inward arrows curving right into a CCW swirl; H with outward arrows curving right into a CW swirl.]",
        simple: "Air rushes into a low and Earth's spin bends it right, so it swirls counterclockwise; air rushes out of a high and swirls clockwise. Lows bring rain, highs bring sunshine, and the bending flips at the equator." },
      { label: "c", pts: 8,
        prompt: "Air masses that arrive from Canada, the Gulf of Mexico and the Atlantic bring very different weather. Explain how an air mass gets its temperature and humidity. Then explain why a passing cold front tends to bring a line of thunderstorms while a warm front brings gentler, more widespread rain. (~3-4 sentences; a cross-section of each front is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Air mass takes on properties of where it formed: north = cold, south = warm; over ocean = moist, over land = dry", kw: ["north","south","ocean","land","source"]},
          {pts: 2, text: "Cold front: dense cold air hugs the ground → steep, nearly vertical edge", kw: ["dense","steep","vertical","cold front"]},
          {pts: 2, text: "Steep edge shoves warm humid air sharply upward → strong upwelling → condensation → thunderstorms (then cooler air)", kw: ["shove","upward","upwell","thunderstorm","lift"]},
          {pts: 2, text: "Warm front: lighter warm air slides up over cold air on a gentle slope → diffuse, widespread rain", kw: ["slide","gentle","over","diffuse","slope"]}
        ],
        model: "An air mass takes on the properties of the region where it sat: air from the north (Canada) is cold, air from the south (the Gulf) is warm; air that formed over the ocean is moist, over land dry. (1) At a cold front, dense cold air advances and hugs the ground, so its leading edge is steep, almost vertical. (2) That edge wedges under the warm, humid air ahead and forces it sharply upward; the strong upwelling cools the air adiabatically, condenses its vapor and releases latent heat, building a narrow line of thunderstorms, after which cooler, drier air arrives. (3) At a warm front, the lighter warm air rides up over the retreating cold air on a gentle slope, so lifting is gradual and spread over a wide area, giving diffuse clouds and steadier, gentler rain. [Sketch: steep cold wedge with a towering cloud vs long shallow warm slope with layered clouds.]",
        simple: "Air copies the place it came from: cold or warm, wet or dry. Cold air plows in like a bulldozer and shoves warm air straight up into thunderstorms; warm air climbs slowly up a ramp and makes gentle rain." }
    ]},
    { title: "3. Thunderstorms and flash floods", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "It's a hot, muggy July afternoon. Explain what ingredients are needed to build a thunderstorm and name three different 'triggers' that can get the air rising. Then explain why, once started, the updraft can keep strengthening. (~3-4 bullet points; sketches are likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Ingredients: warm, humid, unstable air near the surface", kw: ["warm","humid","moist","unstable"]},
          {pts: 3, text: "Triggers: steep edge of a cold front, air forced up mountains (e.g. Rockies), strong afternoon surface heating", kw: ["front","mountain","heating","afternoon","rockies"]},
          {pts: 3, text: "Rising air cools adiabatically → condenses → latent heat keeps it buoyant → rises faster, pulling in more moist air (positive feedback)", kw: ["condens","latent","buoyan","faster","feedback"]}
        ],
        model: "A thunderstorm needs warm, humid, unstable air near the ground: air that, once lifted, will stay warmer than its surroundings. It also needs a trigger to start the air rising: (1) the steep leading edge of a cold front shoving warm air upward; (2) air forced up the side of mountains, such as the Rockies; or (3) strong afternoon heating of the ground, which makes bubbles of air rise on their own. Once the air rises, it expands and cools adiabatically, its vapor condenses into cloud, and the latent heat released keeps the parcel warmer and less dense than the air around it. So it rises faster, pulling more warm, moist air in at the base, which condenses and releases more heat: a positive feedback that builds the towering cumulonimbus. [Sketch: three triggers feeding a rising, condensing column.]",
        simple: "You need hot sticky air and something to give it a push up: a cold front, a mountain, or a hot afternoon. Once it starts rising, it makes clouds that give off heat, which makes it rise even faster." },
      { label: "b", pts: 7,
        prompt: "Thunderstorms are especially common in Florida, central Texas, and along the Front Range east of the Rockies. For each hotspot, explain what supplies the moisture or the lift. (~1 sentence each) [7 points]",
        rubric: [
          {pts: 3, text: "Florida/Gulf Coast: warm, humid air from the surrounding Gulf of Mexico (and Atlantic) plus strong daytime heating", kw: ["florida","gulf","humid","heating","warm"]},
          {pts: 2, text: "Central Texas: Gulf moisture lifted by the Balcones Escarpment topography", kw: ["texas","balcones","escarpment","lift"]},
          {pts: 2, text: "East of the Rockies: air forced upslope by the mountains (orographic lift)", kw: ["rockies","mountain","upslope","colorado","forced"]}
        ],
        model: "Every hotspot combines moisture with something that lifts it. (1) Florida and the Gulf Coast sit next to the warm Gulf of Mexico and Atlantic, so the air is constantly warm and humid, and strong afternoon heating of the land sends it rising almost every summer day. (2) In central Texas, humid Gulf air moving inland runs into the Balcones Escarpment, a step in the topography that forces the air upward; this is also why the region is 'Flash Flood Alley.' (3) East of the Rockies, in places like Colorado, air is pushed up the slope of the mountains, cooling adiabatically until it condenses and triggers storms. In all three, the lifting starts the condensation–latent heat feedback that builds a thunderstorm.",
        simple: "Florida has warm wet air all around it, Texas has a big step in the land that pushes air up, and Colorado has mountains that push air up. Wet air plus a push makes thunderstorms." },
      { label: "c", pts: 10,
        prompt: "Prof. Long calls flash floods her biggest fear. Using the 1976 Big Thompson flood or the July 2025 Guadalupe River flood, explain (i) what causes a flash flood, (ii) why flash floods are so deadly and so hard to predict, and (iii) the single most important safety rule and the physical reason behind it. (~4-5 bullet points) [10 points]",
        rubric: [
          {pts: 2, text: "Cause: a thunderstorm (or stalled storm) dumps a huge amount of rain in a short time, e.g. 8 in/1 hr at Big Thompson, ~1 ft in ~4 hr on the Guadalupe", kw: ["rain","short","hour","stall"]},
          {pts: 2, text: "Topography (canyons, valleys) and thin soil/limestone funnel the runoff into a fast wall of water (20 ft at Big Thompson; river rose ~30 ft in 3 hr)", kw: ["canyon","valley","funnel","wall","runoff"]},
          {pts: 2, text: "Hard to predict exactly where the heaviest rain will fall → little warning, often at night", kw: ["predict","where","warning","night"]},
          {pts: 2, text: "~Half of flash-flood deaths are in vehicles: shallow moving water pushes or floats a car (1 ft ~500 lb push; 2 ft floats it)", kw: ["vehicle","car","half","float"]},
          {pts: 2, text: "Rule: never drive into flood water; abandon the car and climb to high ground (Big Thompson survivors left their cars)", kw: ["never","drive","high ground","climb","abandon"]}
        ],
        model: "(i) A flash flood happens when a thunderstorm, or a stalled storm system, drops an enormous amount of rain in a short time: about 8 inches in one hour at Big Thompson, Colorado, in 1976. (ii) Canyons and valleys funnel the runoff into a fast, deep surge (a 20-ft wall of water there), and on the Guadalupe in 2025 thin soil over limestone absorbed little water, so the river rose about 30 ft in 3 hours, overnight. It is very hard to predict exactly where the heaviest rain will fall, so warnings come late, and people camp or drive right beside the water. (iii) About half of flash-flood deaths happen in vehicles, because 1 ft of moving water pushes a car with ~500 lb of force and 2 ft floats it. So never drive into flood water: abandon the car and climb to high ground. At Big Thompson, those who left their cars survived.",
        simple: "A flash flood is when a storm dumps a bathtub's worth of rain in minutes and the canyon squeezes it into a wall of water. Water just two feet deep can float a car, so never drive into it: get out and climb up high." }
    ]},
    { title: "4. Hurricane spin, seasons and the Pacific seesaw", area: "hurricanes", parts: [
      { label: "a", pts: 10,
        prompt: "Explain why hurricanes rotate counterclockwise in the Northern Hemisphere. Your answer should start with the pressure at the storm's center. Which way do they rotate in the Southern Hemisphere? (~3-4 sentences; a sketch with arrows is likely to be helpful) [10 points]",
        rubric: [
          {pts: 2, text: "A hurricane has very low pressure at its center", kw: ["low","pressure","center"]},
          {pts: 2, text: "Air flows from high to low pressure, so it is drawn inward from all directions", kw: ["inward","high to low","all directions","flow"]},
          {pts: 3, text: "In the NH the Coriolis effect deflects each inflowing stream to its own right (from the north → turns west, from the south → turns east, etc.)", kw: ["coriolis","right","deflect","each"]},
          {pts: 2, text: "Combined deflections produce a counterclockwise (cyclonic) swirl", kw: ["counterclockwise","combin","swirl","cyclonic"]},
          {pts: 1, text: "Southern Hemisphere: deflected left → clockwise", kw: ["southern","left","clockwise"]}
        ],
        model: "(1) A hurricane has extremely low pressure at its center. (2) Air always flows from high to low pressure, so air is drawn inward toward the center from every direction. (3) In the Northern Hemisphere the Coriolis effect deflects each moving stream of air to its own right: air coming from the north veers west, air from the east veers north, air from the south veers east, and air from the west veers south. (4) Put together, those deflections make the inflowing air swirl counterclockwise around the low (cyclonic rotation). Note the trap: on the diagram each arrow seems to curve left around the center, but each one is turning to its own right as it heads in. In the Southern Hemisphere Coriolis deflects to the left, so hurricanes (cyclones) spin clockwise. [Sketch: L with four inward arrows each bent to its right, forming a CCW swirl.]",
        simple: "Air rushes into the hurricane's low-pressure middle from all sides, and Earth's spin bends every stream to its right. All those right turns together make the whole storm spin counterclockwise up here, and the other way down south." },
      { label: "b", pts: 8,
        prompt: "The longest day of the year is in June, yet Atlantic hurricanes peak in late summer and fall. Explain why. What can forecasters predict well about a hurricane, and what is still hard? Finally, explain how the Atlantic Multidecadal Oscillation (AMO) and El Niño affect how active a season is. (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 3, text: "Hurricanes need water >~80 °F; water's high heat capacity means the ocean warms slowly and peaks late summer (Aug–Oct)", kw: ["heat capacity","80","slow","late","ocean"]},
          {pts: 2, text: "Forecasts: track predicted well; exact timing of formation and how fast it intensifies remain hard", kw: ["track","intensif","hard","formation"]},
          {pts: 2, text: "AMO warm/active phase since ~1995 → busier Atlantic seasons", kw: ["amo","1995","active","warm"]},
          {pts: 1, text: "El Niño years are quiet (more Atlantic wind shear), e.g. 1997, 2015, 2026", kw: ["el nino","shear","quiet"]}
        ],
        model: "(1) Hurricanes need ocean water warmer than about 80 °F. Water has a very high heat capacity, so the ocean absorbs heat all summer and warms slowly, reaching its peak temperature in late summer; the season therefore peaks roughly August–October, well after the June solstice. (2) Forecasters are good at predicting a hurricane's track, but it is still hard to predict exactly when one will form and how quickly it will strengthen. (3) Season strength depends on longer cycles: the Atlantic Multidecadal Oscillation has been in its warm, active phase since about 1995, making seasons busier, (4) but El Niño years break the pattern (1997, 2002, 2006, 2015) because El Niño increases wind shear over the Atlantic, which tears storms apart; the 2026 super El Niño gave a quiet Atlantic season.",
        simple: "The ocean is like a giant pot of water that takes all summer to heat up, so hurricanes come late. In El Niño years strong winds high up rip Atlantic storms apart, so there are fewer." },
      { label: "c", pts: 7,
        prompt: "Explain where the names 'El Niño' and 'La Niña' come from, how often El Niños occur and how long they last, and what La Niña is in terms of the normal Pacific pattern. Is there evidence that El Niños are getting stronger? Use the 2026 event. (~3-4 sentences) [7 points]",
        rubric: [
          {pts: 2, text: "'El Niño' = 'the boy' (Christ child): Peruvian fishermen noticed warm water around Christmas; La Niña = 'the girl', the opposite", kw: ["christ","christmas","boy","fishermen"]},
          {pts: 1, text: "Occurs every 2–7 years and lasts 6–18 months", kw: ["2-7","2–7","18","month"]},
          {pts: 2, text: "La Niña = the normal pattern made stronger: stronger trades, colder east Pacific, more upwelling", kw: ["stronger","normal","trade","colder"]},
          {pts: 2, text: "2026 'super El Niño' possibly strongest ever; the strongest events are all recent → may be strengthening with warming (Fedorov, Yale)", kw: ["2026","super","strong","warming","fedorov"]}
        ],
        model: "'El Niño' is Spanish for 'the boy', meaning the Christ child: South American fishermen named the warm water off Peru because it peaks around Christmas. La Niña ('the girl') is its opposite. El Niños occur every 2–7 years and last about 6–18 months. La Niña is not a different system but the normal pattern made stronger: the trade winds blow harder, more warm water piles up in the west, and the eastern Pacific becomes colder, with even more upwelling. The 2026 event is a 'super El Niño', possibly the strongest ever recorded, and the biggest events (1982–83, 1997–98, 2014–16, 2026) are all in the last few decades, so El Niño may be strengthening with anthropogenic warming, though the reason is still being worked out (Fedorov et al., Yale).",
        simple: "Fishermen named El Niño after baby Jesus because the warm water shows up around Christmas. La Niña is just the normal pattern turned up extra strong, and El Niños seem to be getting bigger lately." }
    ]}
  ]
});

/* ===================== PRACTICE EXAM 9 ===================== */
window.EXAMS.push({
  id: "e9", title: "Practice Exam 9",
  focus: "Planets, past climates and people: Venus vs Earth vs Mars, the slow thermostat, today's warming, moving heat around, and who dies in disasters",
  questions: [
    { title: "1. Three planets and a changing Earth", area: "climate", parts: [
      { label: "a", pts: 9,
        prompt: "Venus, Earth and Mars all started with CO₂-rich atmospheres from volcanic outgassing. Today Venus is about 480 °C, Earth about 15 °C, and Mars very cold. Explain what happened to the CO₂ on Earth and why it didn't happen on Venus, and briefly compare Mars. Then explain where Earth's oxygen came from and when it rose. (~3-5 sentences or bullet points) [9 points]",
        rubric: [
          {pts: 2, text: "All three outgassed CO₂ (and H₂O) from volcanoes into early atmospheres; early Earth was hot (~300 °C)", kw: ["volcan","outgas","co2","early"]},
          {pts: 3, text: "Earth: liquid water + plate tectonics weathered rock and locked CO₂ into limestone (~80% of surface carbon), leaving trace CO₂", kw: ["water","limestone","weather","plate","rock"]},
          {pts: 2, text: "Venus: no liquid water cycle/plate tectonics, so CO₂ stayed in the air → runaway greenhouse; Mars: thin CO₂ atmosphere, little greenhouse, cold with ice caps", kw: ["venus","runaway","mars","thin"]},
          {pts: 2, text: "O₂ came from photosynthesis (cyanobacteria, life by ~3.5 Ga); rose sharply in the Great Oxidation Event ~2 Ga, after CO₂ had dropped", kw: ["photosynth","oxidation","2","cyanobacter","life"]}
        ],
        model: "(1) All three planets outgassed CO₂ and water from volcanoes, so their early atmospheres were thick with CO₂; early Earth was hot (~300 °C). (2) On Earth, water condensed into oceans (zircons show liquid water by ~4 billion years ago), and rain plus plate tectonics weathered rock and carried the carbon into carbonate rock: today about 80% of Earth's surface carbon is limestone and the air holds only a trace of CO₂, leaving a moderate greenhouse. (3) Venus had no liquid water cycle or plate tectonics to remove CO₂, so it stayed in the atmosphere and trapped infrared in a runaway greenhouse (HW5: >500 K of greenhouse warming). Mars ended up with only a thin CO₂ atmosphere, so its greenhouse effect is almost nonexistent and it is very cold, with ice caps. (4) Oxygen came later, from photosynthetic life (cyanobacteria, life by ~3.5 Ga); O₂ rose sharply in the Great Oxidation Event about 2 billion years ago.",
        simple: "All three planets started with a thick CO₂ blanket. Earth used rain and moving plates to lock the CO₂ into rocks, Venus kept its blanket and cooked, and Mars ended up with a blanket too thin to keep warm." },
      { label: "b", pts: 8,
        prompt: "Explain why the plate tectonic carbon cycle is a NEGATIVE feedback on climate by walking through what happens if CO₂ suddenly rises AND what happens if it falls. Over what timescale does it operate, and what does that mean for fixing today's human-caused warming? (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "CO₂ up → warmer → more evaporation and rain, faster reactions → more weathering → more CO₂ locked in rock → CO₂ falls", kw: ["warm","rain","weather","faster","lock"]},
          {pts: 2, text: "CO₂ down → cooler → less rain/weathering, while volcanoes keep adding CO₂ → CO₂ rises again", kw: ["cool","less","volcan","rise"]},
          {pts: 2, text: "The response opposes the change either way → NEGATIVE feedback, a thermostat that stabilizes climate", kw: ["negative","oppos","thermostat","stabil"]},
          {pts: 2, text: "Timescale tens to hundreds of millions of years (10–100 Myr), far too slow to remove today's CO₂ on human timescales", kw: ["million","slow","10","100","myr"]}
        ],
        model: "The carbon cycle acts as Earth's thermostat. (1) If CO₂ rises, the greenhouse effect warms the climate; a warmer climate evaporates more water and brings more rain, and chemical reactions run faster, so silicate weathering speeds up and more CO₂ is locked into carbonate rock, bringing CO₂ back down. (2) If CO₂ falls, the climate cools, rainfall and weathering slow, but volcanoes keep adding CO₂, so it builds back up. (3) Either way the response opposes the original change, so it is a negative feedback that stabilizes climate (HW5: small changes 'get damped down'). (4) But it works on a timescale of roughly 10–100 million years, so it cannot clean up the CO₂ humans are adding over decades; we have to cut emissions or capture carbon ourselves (e.g. carbon capture and storage in basalts).",
        simple: "If Earth gets too warm, more rain eats rocks and pulls CO₂ out; if it gets too cold, volcanoes win and add CO₂ back. It's a great thermostat, but it takes millions of years, way too slow to save us now." },
      { label: "c", pts: 8,
        prompt: "A skeptic says: 'Fifty-five million years ago, during the PETM, palm trees and crocodiles lived in the Arctic, so today's warming is just natural.' Explain what the PETM was and what probably caused it, then give the evidence that today's warming is human-caused, including the Keeling Curve. Finally, explain why heat waves matter so much for people. (~4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "PETM ~55 Ma: ~+6 °C global warming, Arctic water ~22 °C, palms and crocodiles; likely a large methane release", kw: ["petm","methane","6","arctic"]},
          {pts: 2, text: "Keeling Curve: CO₂ measured at Mauna Loa since 1958, rising every year (seasonal wiggle) to ~421+ ppm, from fossil fuels (~82% of energy)", kw: ["keeling","mauna","1958","rising","fossil"]},
          {pts: 2, text: "Attribution: of ~0.6 °C 20th-century warming, natural causes ~0.2 °C and humans ~0.4 °C; warming since 1976 is twice the early-century rise; predicted by Arrhenius 1895", kw: ["0.4","natural","human","arrhenius","1976"]},
          {pts: 2, text: "Heat waves are the deadliest natural disaster and becoming more frequent (e.g. India 2022 made 30× more likely)", kw: ["heat wave","deadl","30","frequent"]}
        ],
        model: "(1) The Paleocene–Eocene Thermal Maximum, about 55 million years ago, warmed the globe by ~6 °C; Arctic water reached ~22 °C, with palms and crocodiles in the Arctic. The leading explanation is a massive release of methane, a greenhouse gas. It shows that big greenhouse releases cause big warming, but it unfolded over thousands of years, while today's change is happening in decades. (2) The Keeling Curve, measured at Mauna Loa since 1958, shows CO₂ rising every year (with a seasonal wiggle) to over 420 ppm, matching fossil fuel burning, which supplies ~82% of world energy. (3) Of ~0.6 °C of 20th-century warming, natural causes (a slightly brighter Sun) explain only ~0.2 °C; humans account for ~0.4 °C, and warming since 1976 is twice the early-century rise, as Arrhenius predicted in 1895. (4) This matters because heat waves are the deadliest natural disaster, and warming makes them more frequent: India's 2022 heat wave was made 30× more likely.",
        simple: "Earth got super hot once before when a lot of methane came out, but that took thousands of years. Now we can measure CO₂ climbing every year from burning fuel, and the heat waves it brings are what kill the most people." }
    ]},
    { title: "2. Moving heat and air around the planet", area: "circulation", parts: [
      { label: "a", pts: 8,
        prompt: "Explain why the equator receives more solar energy per square meter than the poles, and what the atmosphere and oceans do about it. Name the three climate zones, and explain how water vapor helps carry heat poleward. (~3-4 sentences; a sketch of sunlight hitting a curved Earth is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "At the equator sunlight hits head-on, concentrated on a small area; at the poles the same beam is spread over a larger, slanted area", kw: ["head-on","slant","spread","angle","area"]},
          {pts: 2, text: "Uneven heating drives convection in the atmosphere and oceans, carrying heat from equator toward the poles", kw: ["convect","pole","transport","carry"]},
          {pts: 2, text: "Climate zones: torrid (tropics), temperate, frigid (polar)", kw: ["torrid","temperate","frigid"]},
          {pts: 2, text: "Water evaporates in the tropics (absorbing latent heat) and condenses at higher latitude, releasing it: latent heat transport", kw: ["latent","evaporat","condens","release"]}
        ],
        model: "(1) Because Earth is a sphere, sunlight strikes the equator nearly head-on, concentrating its energy on a small area, while near the poles the same beam hits at a low angle and spreads over a much larger area; the equator therefore receives more energy per square meter. This defines the torrid zone, temperate and frigid zones. (2) The imbalance drives convection: warm air and warm ocean water move poleward while cold air and water return toward the equator, carrying heat toward the poles. (3) Water vapor is a big part of the transport: water evaporating in the tropics absorbs latent heat (about 23% of solar input goes into evaporation), and when that vapor condenses at higher latitudes it releases the heat there. [Sketch: parallel sunbeams hitting a sphere, small spot at the equator, wide spot near the pole.]",
        simple: "A flashlight pointed straight down makes a small bright spot, but tilted it makes a big dim spot; that's the equator vs the poles. Air and oceans act like conveyor belts, carrying the extra heat toward the poles." },
      { label: "b", pts: 8,
        prompt: "Explain to a friend why air rising up a mountainside gets colder and why air sinking down the other side gets warmer, even though no heat is added or removed. What does 'adiabatic' mean, and how fast does dry air cool as it rises? (~3-4 sentences; a mountain sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Pressure decreases with height, so a rising parcel expands", kw: ["pressure","decreas","expand","height"]},
          {pts: 2, text: "Expanding does work pushing surrounding air aside, paid for with the parcel's own heat → it cools", kw: ["work","push","own heat","energy","cool"]},
          {pts: 2, text: "Adiabatic = no heat exchanged with surroundings (moves too fast); dry air cools ~10 °C per km", kw: ["adiabatic","no heat","exchange","10"]},
          {pts: 2, text: "Sinking air is compressed and warms by the same rule (e.g. the 30° deserts, the hurricane eye)", kw: ["compress","sink","warm","desert"]}
        ],
        model: "(1) Air pressure is the weight of the air above, so it decreases with height; a parcel pushed up a mountainside moves into lower pressure and expands. (2) Expanding means pushing the surrounding air aside, which is work, and the only energy the parcel can pay with is its own heat, so it cools. (3) 'Adiabatic' means the parcel moves too quickly to exchange heat with its surroundings; no heat is added or removed, yet its temperature changes. Dry air cools about 10 °C for every kilometer it rises (moist air only ~5 °C/km, because condensation releases latent heat). (4) Air descending the far side is compressed by the rising pressure; the surroundings do work on it, so it warms by the same rule. This is why sinking air at 30° makes deserts and why the eye of a hurricane is clear. [Sketch: mountain with temperatures dropping 10 °C per km up one side and rising down the other.]",
        simple: "Rising air puffs up as the pressure drops, and puffing up uses its own heat, so it gets colder. Sinking air gets squished, and squishing warms it up, like a bike pump getting hot." },
      { label: "c", pts: 9,
        prompt: "A sailing ship crosses from Europe to the Caribbean and back. Name the prevailing surface winds it would use on each leg and explain what direction they blow and why, using the three-cell circulation and the Coriolis effect. Then explain why weather in the continental US generally moves from west to east. (~3-5 sentences; a globe sketch with wind arrows is likely to be helpful) [9 points]",
        rubric: [
          {pts: 3, text: "Trade winds (0–30°): surface air returning from 30° toward the equator is deflected right → blows from the northeast/east; ships sail west on them", kw: ["trade","northeast","east","equator","right"]},
          {pts: 3, text: "Westerlies (30–60°): surface air flowing poleward from 30° is deflected right → blows from the west; ships sail home east on them", kw: ["westerl","west","poleward","30","60"]},
          {pts: 1, text: "Polar easterlies (60–90°) complete the pattern", kw: ["polar easterl","easterl"]},
          {pts: 2, text: "The US lies in the westerlies (and under the eastward jet stream), so storms and weather systems travel west → east", kw: ["us","westerl","jet","east","weather"]}
        ],
        model: "(1) Heading to the Caribbean, the ship uses the trade winds (0–30°). At the surface of the Hadley cell, air sinking at 30° flows back toward the equator; the Coriolis effect deflects it to the right, so the trades blow from the northeast (easterlies), pushing ships west. (2) Coming home, the ship rides the westerlies (30–60°). Surface air in the Ferrel cell flows poleward from 30°; deflected to the right, it blows from the west (southwest), pushing ships east toward Europe. (3) Beyond 60°, the polar easterlies blow from the east, again because equatorward surface air is deflected right. (4) The continental US lies in the band of westerlies, under the eastward-flowing jet stream, so storms, fronts and weather systems generally travel from west to east; that is why New Haven's weather is usually headed our way from the Midwest. [Sketch: hemisphere with arrows from the NE at 0–30°, from the W at 30–60°, from the E at 60–90°.]",
        simple: "Near the tropics the wind blows from the east, so ships sail west to the Caribbean; farther north it blows from the west, so they sail home. We live where the wind blows from the west, so our weather always comes from that direction." }
    ]},
    { title: "3. Tornadoes, power and weather deaths", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "Draw a labeled sequence of three sketches showing how a tornado forms from wind shear, and write one sentence explaining each step. Then explain why tornadoes in the Northern Hemisphere can spin either way. (~3 sketches + 3-4 sentences) [8 points]",
        rubric: [
          {pts: 2, text: "Sketch/step 1: wind shear (slow surface wind, faster/different wind aloft) rolls air into a horizontal spinning tube", kw: ["shear","horizontal","tube","roll"]},
          {pts: 2, text: "Step 2: thunderstorm updraft lifts and tilts the tube vertical", kw: ["updraft","tilt","vertical","lift"]},
          {pts: 2, text: "Step 3: air drawn into the low at the base narrows the column, which spins faster (angular momentum, figure skater)", kw: ["narrow","skater","angular","faster"]},
          {pts: 2, text: "Rotation comes from local shear, not Coriolis (too small and brief), so either direction is possible", kw: ["coriolis","shear","either","small"]}
        ],
        model: "[Sketch 1: ground with a short wind arrow, a long arrow aloft, a horizontal rolling tube between them.] (1) Wind shear, where winds near the ground are slower or from a different direction than winds aloft, rolls the air between them into a horizontal spinning tube. [Sketch 2: a thunderstorm updraft arrow bending the middle of the tube upward.] (2) A strong thunderstorm updraft lifts and tilts the tube so one part stands vertical, a rotating column inside the storm. [Sketch 3: narrow funnel with inward arrows at its base.] (3) Air is drawn into the low pressure at the base and the column stretches and narrows, so by conservation of angular momentum it spins much faster, like a figure skater pulling in her arms. Because the spin comes from the local wind shear rather than the Coriolis effect, which is negligible at the scale of a tornado, tornadoes can rotate either way.",
        simple: "Fast wind on top and slow wind below roll the air like a pencil between your hands. The storm stands the pencil up, and squeezing it skinny makes it spin crazy fast." },
      { label: "b", pts: 8,
        prompt: "HW7 estimated that a large thunderstorm puts out thousands of times more power than a 200-mph tornado. Without calculating, explain the physical energy source of each, and explain the apparent paradox that the weaker system is the one that flattens houses. (~3-4 sentences) [8 points]",
        rubric: [
          {pts: 2, text: "Thunderstorm power comes from latent heat released by condensing water vapor/rainfall over a large area", kw: ["latent","condens","rain"]},
          {pts: 2, text: "Tornado power = kinetic energy given to air pulled into the vortex at high speed", kw: ["kinetic","air","speed","vortex"]},
          {pts: 2, text: "Thunderstorm is thousands of times more powerful overall (numbers not required)", kw: ["thousand","more powerful","10","total"]},
          {pts: 2, text: "Tornado's power hits a tiny footprint, so power per unit area is far higher (and grows as v³)", kw: ["area","per","footprint","concentrat","cube"]}
        ],
        model: "(1) A thunderstorm's energy comes from latent heat: as huge amounts of water vapor condense and fall as rain over a storm tens of kilometers across, each kilogram releases ~2.5 million J, adding up to roughly 9 × 10¹² W. (2) A tornado's energy is the kinetic energy given to air pulled in through its narrow wall and spun up to ~200 mph, roughly 3 × 10⁹ W. (3) So the thunderstorm is thousands of times more powerful in total. (4) The paradox resolves when you divide by area: the thunderstorm spreads its power over thousands of square kilometers, while the tornado concentrates its power into a footprint only tens of meters across, so the power per unit area of ground it hits is far higher. Wind power also grows as the cube of speed, so the fastest, narrowest tornadoes are the most destructive.",
        simple: "A thunderstorm is like the sun warming a whole beach; a tornado is like a magnifying glass focusing a little sunlight on one spot. Less total energy, but way more in one place." },
      { label: "c", pts: 9,
        prompt: "Which type of weather kills the most Americans on average? Explain WHY this hazard is so deadly and so easy to underestimate, using evidence from the Khullar reading on India's 2022 heat wave. Also say which hazard was deadliest in 2025, and what type of flood causes most flood deaths. (~4 bullet points) [9 points]",
        rubric: [
          {pts: 2, text: "Heat is the deadliest weather hazard over 10- and 30-year averages, and is becoming more common with warming", kw: ["heat","deadl","average","30"]},
          {pts: 2, text: "Physiology: body cools by sweating; extreme heat plus humidity overwhelms it → heatstroke (fatal up to two-thirds); hot nights give no recovery", kw: ["sweat","humid","heatstroke","night"]},
          {pts: 2, text: "Hits the poor, elderly and outdoor workers hardest (only 8% of Indians have AC; ~half work outdoors)", kw: ["poor","outdoor","air-condition","8%","elderly"]},
          {pts: 2, text: "Underestimated: official counts miss excess deaths (Ahmedabad 2010: 76 official vs 800+ excess; India 2022 official ~100)", kw: ["undercount","excess","official","ahmedabad","invisible"]},
          {pts: 1, text: "2025: floods were deadliest (July 2025 Texas floods); most flood deaths are from flash floods", kw: ["2025","flood","flash","texas"]}
        ],
        model: "Heat is the deadliest weather hazard in the US over 10- and 30-year averages, and warming is making heat waves more frequent. (1) It is deadly because the body cools itself by sweating, and evaporation stops working when heat combines with high humidity; heatstroke follows and is fatal in up to two-thirds of cases, and nights that stay hot give the body no chance to recover. (2) It falls hardest on the poor, elderly and outdoor workers: in India only ~8% of people have air-conditioning and about half work outdoors. (3) It is easy to underestimate because it leaves no wreckage and deaths are attributed to other causes: in Ahmedabad in 2010 the official count was 76, but death records showed 800+ excess deaths; India's 2022 official toll of ~100 was surely an undercount. (4) In 2025, floods were the deadliest hazard, driven by the July 2025 Texas floods, and most flood deaths come from flash floods.",
        simple: "Heat waves kill more people than tornadoes or hurricanes, but quietly, so nobody notices. When it's hot and sticky, sweat stops cooling you, and people without AC or who work outside get hurt the most." }
    ]},
    { title: "4. Inside and around a hurricane", area: "hurricanes", parts: [
      { label: "a", pts: 8,
        prompt: "Pilots who fly into a hurricane pass through rain bands, then the most violent part of the storm, then suddenly into calm air and blue sky. Name and explain each of these zones. Why is the center clear and calm? (~3-4 sentences; a cross-section sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Spiral rain bands: alternating moist upwellings (clouds) and dry downwellings (gaps), twisted into spirals by inflow and Coriolis", kw: ["band","spiral","upwell","downwell"]},
          {pts: 2, text: "Eyewall: ring of strongest winds and strongest updrafts around the eye", kw: ["eyewall","strongest","ring","updraft"]},
          {pts: 2, text: "Eye: pressure so low it can't draw in enough air from the sides, so air is pulled down from above", kw: ["low","pulled down","above","sink"]},
          {pts: 2, text: "Sinking air compresses and warms adiabatically → droplets evaporate → clear, calm eye", kw: ["compress","warm","evaporat","clear","adiabat"]}
        ],
        model: "(1) Spiral rain bands are stripes of rising moist air (clouds and heavy rain) alternating with sinking dry air (clear gaps), twisted into spirals as air swirls inward under the Coriolis effect. (2) The eyewall is the ring of towering clouds around the center, where the updrafts and winds are strongest, the most violent part of the storm. (3) The eye is calm because the pressure at the center is so low that the storm can't pull in enough air from the sides, so air is drawn down from above instead. (4) That sinking air is compressed and warms adiabatically, which evaporates any cloud droplets, so the eye is clear and calm, often with blue sky overhead. [Sketch: cross-section showing alternating up/down arrows in the bands, tall up-arrows in the eyewall, and a down-arrow in the eye.]",
        simple: "A hurricane has rainy stripes on the outside, a wall of the worst wind around the middle, and a calm hole in the center. Air sinks into the hole and gets squished warm, so the clouds dry up." },
      { label: "b", pts: 8,
        prompt: "A town council asks whether climate change means 'more hurricanes.' Explain what models predict will and will not change about hurricanes as the oceans warm, and the physical reason for each prediction. (~3-4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Little expected change in the NUMBER or location of hurricanes", kw: ["number","not","same","few"]},
          {pts: 2, text: "More intense storms (more Cat 4–5) because warmer oceans supply more fuel; winds +1–10% per 2 °C", kw: ["intens","stronger","cat 4","fuel","warmer"]},
          {pts: 2, text: "Damage scales with v³, so a ~10% stronger wind gives up to ~30% more destructive power", kw: ["v3","cube","30%","damage"]},
          {pts: 2, text: "Rainfall +10–15% because warm air holds more water vapor; sea-level rise makes surge worse", kw: ["rain","10-15","hold more","sea level","surge"]}
        ],
        model: "Models do not predict many more hurricanes or big changes in where they form; the change is in how strong and wet they are. (1) Warmer oceans supply more heat and moisture, the hurricane's fuel, so more storms reach Category 4–5; wind speeds may rise 1–10% for 2 °C of warming. (2) Because a storm's destructive power scales with the cube of wind speed, even ~10% faster winds mean up to ~30% more destructive power. (3) Warm air holds more water vapor, so hurricanes are expected to drop 10–15% more rain, worsening inland flooding like Helene's in North Carolina. (4) Rising sea level raises the base on which storm surge sits, so the same storm pushes water farther inland. So the answer is 'not necessarily more hurricanes, but more dangerous ones.'",
        simple: "We probably won't get a lot more hurricanes, but the ones we get will be stronger and rainier, because warmer oceans are extra fuel. And higher seas let the storm push water farther onto land." },
      { label: "c", pts: 9,
        prompt: "Hurricane Katrina (2005) and the 1970 cyclone in Bangladesh both caused catastrophic loss of life. Using both, explain why a hurricane's death toll depends on much more than its wind category. (~4 bullet points) [9 points]",
        rubric: [
          {pts: 2, text: "Katrina: Cat 5 over the Gulf but weakened (Cat 3–4) at landfall, yet surge breached the levees", kw: ["katrina","levee","surge","landfall"]},
          {pts: 2, text: "New Orleans is a bowl below sea level → ~80% flooded up to 25 ft; ~1,800 dead, ~$108B", kw: ["below sea level","80","bowl","1800","25"]},
          {pts: 2, text: "Bangladesh: Bay of Bengal funnels storms and surge onto a low, flat, densely populated delta (1970: ~400,000 dead, 7 m surge)", kw: ["bangladesh","bengal","funnel","flat","400,000"]},
          {pts: 3, text: "Deaths depend on surge + geography + poverty/infrastructure/evacuation (many couldn't afford to leave; slow response), not category alone", kw: ["evacuat","poverty","geograph","infrastructure","category"]}
        ],
        model: "(1) Katrina reached Category 5 (175 mph) over the warm Gulf but made landfall as a Category 4, then 3. The killer was storm surge: it overtopped and breached the levees protecting New Orleans. (2) New Orleans sits in a bowl largely below sea level, so ~80% of the city flooded, up to 25 ft deep; about 1,800 people died and damage was ~$108 billion. Many residents lacked cars or money to evacuate, and the response was slow. (3) In Bangladesh, the funnel-shaped Bay of Bengal concentrates storm surge onto a low, flat, densely crowded delta; in 1970 a ~7 m surge killed about 400,000 people, and in 1991 another ~140,000. (4) So deaths depend on storm surge, coastline shape, elevation, population density, infrastructure and the ability to evacuate, which a wind-based category does not capture.",
        simple: "How many people die depends on where the storm hits and who lives there, not just how hard the wind blows. A low, crowded coast or a city below sea level can drown even in a 'weaker' storm." }
    ]}
  ]
});

/* ===================== PRACTICE EXAM 10 (synthesis) ===================== */
window.EXAMS.push({
  id: "e10", title: "Practice Exam 10",
  focus: "Final boss: synthesis questions that link feedbacks, latent heat, Coriolis and water across climate, storms, hurricanes and floods",
  questions: [
    { title: "1. Competing feedbacks and the long-term climate", area: "climate", parts: [
      { label: "a", pts: 10,
        prompt: "During Snowball Earth (~700–600 Myr ago), a positive feedback and a negative feedback 'fought' over the climate. Identify each feedback, explain its loop, and explain why the positive one won on the way in but the negative one won on the way out. Why didn't the same thing happen in the Pleistocene ice ages, when ice sheets reached only mid-latitudes? (~4-6 bullet points; a feedback-loop sketch is likely to be helpful) [10 points]",
        rubric: [
          {pts: 2, text: "Positive = ice–albedo: more ice → more sunlight reflected → cooler → more ice", kw: ["albedo","positive","reflect","more ice"]},
          {pts: 2, text: "Negative = plate tectonic carbon cycle: weathering removes CO₂ when warm; volcanoes add it when weathering slows", kw: ["negative","weather","volcan","carbon"]},
          {pts: 2, text: "In: Rodinia at the equator kept weathering (pulling CO₂) even as ice grew from the poles, so the thermostat didn't brake the cooling; ice–albedo ran away", kw: ["rodinia","equator","weather","runaway","pole"]},
          {pts: 2, text: "Out: ice over land stopped weathering while volcanoes kept outgassing → CO₂ built up over millions of years → greenhouse melted the ice; evidence cap carbonates", kw: ["stop","build","million","cap carbonate","melt"]},
          {pts: 2, text: "Pleistocene: continents at high latitude got iced over, shutting off their weathering and limiting cooling; Milankovitch-paced ice stayed at mid-latitudes", kw: ["high latitude","shut","limit","milankovitch","continent"]}
        ],
        model: "(1) The positive feedback was ice–albedo: more ice reflects more sunlight, cooling the planet and growing more ice. (2) The negative feedback was the plate tectonic carbon cycle: weathering removes CO₂ when it is warm and wet, while volcanoes keep returning it. Way in: (3) the supercontinent Rodinia sat at the equator, where it rains year-round, so weathering kept drawing down CO₂ even as the planet cooled; ice grew from the poles without covering that land, so the thermostat never braked and ice–albedo ran away to the equator. Way out: (4) once ice covered the land, weathering stopped, but volcanoes kept adding CO₂; over millions of years CO₂ built up until the greenhouse effect overwhelmed the high albedo and melted the ice, leaving cap carbonates. (5) In the Pleistocene the continents sat at high latitude; as ice covered them, it shut off their weathering, so CO₂ drawdown slowed and the cooling was limited.",
        simple: "Shiny ice wanted to make Earth colder and colder, and the rock thermostat wanted to keep it normal. With all the land at the equator, the thermostat kept cooling things until ice won; then volcanoes slowly piled up CO₂ until they won." },
      { label: "b", pts: 8,
        prompt: "Suppose plate tectonics suddenly stopped on Earth but the Sun stayed the same. Using the steps of the plate tectonic carbon cycle and its two separate roles, predict what would happen to atmospheric CO₂ and climate over tens of millions of years, and explain why this tells you the cycle is a negative feedback and not a positive one. (~3-5 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Cycle: rain + CO₂ → carbonic acid weathers silicate rock → rivers → shells/limestone on seafloor → subduction → volcanoes return CO₂", kw: ["carbonic","limestone","subduct","volcan","river"]},
          {pts: 2, text: "Without tectonics, no new mountains/fresh rock: weathering slows as old rock wears down, so the drawdown weakens", kw: ["mountain","fresh","slow","uplift"]},
          {pts: 2, text: "Without subduction volcanoes, CO₂ locked in limestone is never returned: CO₂ gradually lost → cooling, with no thermostat to correct it", kw: ["no volcan","never return","lost","cool","locked"]},
          {pts: 2, text: "Normally the loop opposes changes (warm → more weathering; cold → volcanoes win), a negative feedback on 10–100 Myr timescales; removing it leaves climate unregulated", kw: ["negative","oppos","thermostat","10","myr"]}
        ],
        model: "(1) Normally CO₂ dissolves in rain to form carbonic acid that weathers silicate rock; rivers carry the products to the sea, where shells become limestone; subduction carries the limestone down and arc volcanoes return the CO₂. (2) Plate tectonics plays two roles: it uplifts mountains of fresh rock that weather quickly (the sink) and it makes subduction-zone volcanoes (the source). (3) If it stopped, no new volcanic arcs would return CO₂, so carbon would steadily accumulate in limestone and never come back; at the same time weathering would slowly decline as mountains wore down. CO₂ would trend downward over tens of millions of years and the climate would drift colder, with nothing to push back. (4) That shows why the working cycle is a negative feedback: it responds to warming with more weathering and to cooling with volcanic CO₂ build-up, always opposing the change. Without it, Earth would lose its 10–100 Myr thermostat.",
        simple: "Plates are the thermostat's two hands: one makes fresh rocks to soak up CO₂, the other makes volcanoes to give it back. Stop the plates and the CO₂ gets stuck in rocks for good, so nobody is keeping Earth's temperature steady." },
      { label: "c", pts: 7,
        prompt: "The Keeling Curve shows CO₂ rising every year since 1958. Explain why a modest warming from CO₂ alone can be amplified into a much larger warming by water vapor and the ocean, and connect this to why heat waves, the deadliest natural disaster, are becoming more frequent and dangerous. (~3-4 bullet points) [7 points]",
        rubric: [
          {pts: 2, text: "Keeling Curve (Mauna Loa, 1958–): CO₂ rising each year from fossil fuels; humans caused ~0.4 of ~0.6 °C 20th-century warming", kw: ["keeling","mauna","fossil","rising","0.4"]},
          {pts: 2, text: "Water vapor feedback: warmer air holds more vapor (a greenhouse gas) → more warming (positive)", kw: ["vapor","hold","positive","greenhouse"]},
          {pts: 1, text: "Ocean CO₂ feedback: warmer water dissolves less CO₂, releasing more (positive)", kw: ["ocean","dissolv","release","solub"]},
          {pts: 2, text: "Result: more frequent, longer heat waves (50× more since 1980; India 2022 made 30× more likely); humid heat overwhelms sweating", kw: ["heat wave","frequent","30","humid","sweat"]}
        ],
        model: "(1) The Keeling Curve, measured at Mauna Loa since 1958, shows CO₂ climbing every year from fossil fuel burning; humans account for ~0.4 °C of the ~0.6 °C of 20th-century warming. (2) That warming is amplified by positive feedbacks: warmer air holds more water vapor, and water vapor is itself a greenhouse gas, so warming produces more warming. (3) Warmer ocean water dissolves less CO₂, so the ocean eventually releases CO₂, adding to the greenhouse effect (and committing us to warming for a while even if emissions stopped). (4) A warmer, more humid atmosphere makes heat waves more frequent and more dangerous: heat waves have increased ~50× since 1980 and India's 2022 heat wave was made 30× more likely. Humid heat is especially deadly because sweat can no longer evaporate to cool the body.",
        simple: "A little extra CO₂ warms the air, the warm air sucks up more water vapor, and the vapor warms things even more. That's why heat waves, which already kill the most people, keep getting worse." }
    ]},
    { title: "2. One engine, three scales", area: "circulation", parts: [
      { label: "a", pts: 10,
        prompt: "Prof. Long says the Hadley circulation diagram will show up on the midterm. Sketch the three-cell circulation for one hemisphere, label where air rises and sinks and the prevailing surface winds, and explain the physics that sets each cell. Then use your sketch to explain BOTH why hurricanes are carried west in the tropics and why the Sahara is a desert. Finally, predict how the cells would change on a faster-spinning planet. (~5-6 bullet points plus sketch) [10 points]",
        rubric: [
          {pts: 2, text: "Equator heated most → air rises (ITCZ), cools adiabatically, rains", kw: ["equator","rise","itcz","rain"]},
          {pts: 2, text: "Coriolis deflects poleward air east; it sinks at ~30° (Hadley); polar cell sinks at 90°, rises at 60°; Ferrel cell 30–60° is indirect (gear)", kw: ["coriolis","30","60","ferrel","gear"]},
          {pts: 2, text: "Surface winds: trades from the NE (0–30°), westerlies (30–60°), polar easterlies", kw: ["trade","westerl","easterl"]},
          {pts: 2, text: "Trades carry hurricanes west; sinking, adiabatically warming air at ~30° prevents rain → Sahara", kw: ["west","hurricane","sink","sahara","desert"]},
          {pts: 2, text: "Faster spin → stronger Coriolis → narrower cells, more per hemisphere (like Jupiter)", kw: ["faster","narrow","more","jupiter"]}
        ],
        model: "[Sketch: three loops; rising at 0° and 60°, sinking at 30° and 90°; surface wind arrows.] (1) The equator gets the most sunlight, so warm, humid air rises there (ITCZ), cools and rains. (2) Aloft it flows poleward, but the Coriolis effect deflects it eastward, so it cools and sinks at ~30°: the Hadley cell. The polar cell sinks at the pole and rises at ~60°. The Ferrel cell (30–60°) is turned like a gear. (3) Surface return flows, deflected right, make the northeast trades (0–30°), the westerlies (30–60°) and the polar easterlies. (4) The trades carry hurricanes westward across the Atlantic, while air sinking at ~30° is compressed and warmed adiabatically, so nothing condenses: hence the Sahara and other 30° deserts. (5) On a faster-spinning planet the stronger Coriolis deflection would make narrower Hadley cells and more cells per hemisphere.",
        simple: "Hot air rises at the equator and rains, travels toward the pole, gets bent by Earth's spin, and comes down dry around 30 degrees, making deserts. The winds along the bottom of that loop blow hurricanes west." },
      { label: "b", pts: 7,
        prompt: "A low-pressure system and a high-pressure system sit side by side over the Atlantic. Explain how the same Coriolis deflection produces opposite rotation in each, and connect this to (i) why the Bermuda High steers hurricanes the way it does and (ii) why a hurricane cannot form at the equator. (~3-4 sentences; sketches are likely to be helpful) [7 points]",
        rubric: [
          {pts: 2, text: "Into a low, air deflected right → counterclockwise; out of a high, air deflected right → clockwise", kw: ["into","out","counterclockwise","clockwise","right"]},
          {pts: 2, text: "Bermuda High's clockwise flow steers storms west along its south side and north/northeast along its west side (weak high → Central America; strong → up the US coast)", kw: ["bermuda","clockwise","steer","around","coast"]},
          {pts: 2, text: "Coriolis is zero at the equator, so inflow can't be spun up into a rotating storm (and storms can't cross it)", kw: ["equator","zero","spin","cross"]},
          {pts: 1, text: "Same right-hand deflection; only the direction of flow (in vs out) differs", kw: ["same","direction","in vs out","flow"]}
        ],
        model: "(1) In the Northern Hemisphere, the Coriolis effect always deflects moving air to the right; what differs is the direction of flow. Air flows into a low, and each inflowing stream turning right makes a counterclockwise swirl; air flows out of a high, and turning right makes a clockwise swirl. (2) The Bermuda High is a big clockwise system, so a Cape Verde hurricane is steered west along its southern edge and then curves north and northeast around its western edge; when the high is weak, storms turn early or hit Central America, and when it is strong they can track along the US East Coast. (3) At the equator the Coriolis effect is zero, so air drawn into a low just flows straight in and fills it without being spun up: no rotation, no hurricane, and storms never cross the equator. [Sketch: L with CCW arrows and H with CW arrows; hurricane track hugging the H.]",
        simple: "Earth's spin bends air to the right whether it's going in or out. Going into a low makes it spin one way, going out of a high makes it spin the other way, and at the equator there's no bending so no hurricane can start spinning." },
      { label: "c", pts: 8,
        prompt: "Latent heat links many topics in this course. Explain the 'boosted upwelling' feedback in humid air, and then show how the same mechanism (i) powers a single thunderstorm, (ii) powers a hurricane, and (iii) acts as a climate feedback through water vapor. (~4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "Rising humid air cools adiabatically → vapor condenses → releases latent heat (~2.5 MJ/kg) → air stays warmer/less dense → rises faster, drawing in more moist air (positive feedback)", kw: ["condens","latent","rise faster","positive","adiabat"]},
          {pts: 2, text: "Thunderstorm: triggered updraft builds a towering cloud until rain-driven downdraft cuts off inflow", kw: ["thunderstorm","updraft","downdraft","trigger"]},
          {pts: 2, text: "Hurricane: same engine sustained by warm ocean (>80 °F); rising air lowers surface pressure, pulls in more moist air; ~600 TW", kw: ["hurricane","ocean","80","pressure","600"]},
          {pts: 2, text: "Climate: warmer air holds more vapor (vapor pressure), a greenhouse gas → positive water vapor feedback; also storms carry latent heat poleward", kw: ["vapor","greenhouse","hold","climate","poleward"]}
        ],
        model: "(1) Boosted upwelling: humid air that rises expands and cools adiabatically; cooler air holds less vapor, so water condenses and releases latent heat (~2.5 million J/kg). The parcel stays warmer and less dense than its surroundings, rises faster and pulls more moist air in at the base: a positive feedback. (2) In a thunderstorm, a trigger (cold front, mountain, afternoon heating) starts the updraft and this feedback builds a towering cloud, until falling rain drags down a downdraft that cuts off the warm inflow. (3) A hurricane runs the same engine continuously over ocean warmer than ~80 °F: the rising air lowers the surface pressure, drawing in more moist air, releasing ~600 TW. (4) At the climate scale, warmer air holds more water vapor because vapor pressure rises with temperature, and vapor is a greenhouse gas, so the water vapor feedback amplifies warming; evaporation in the tropics and condensation elsewhere also carry heat poleward.",
        simple: "When wet air rises, it makes clouds that give off heat, which makes it rise faster. That one trick runs thunderstorms, runs hurricanes for days, and even makes global warming bigger because warm air holds more water." }
    ]},
    { title: "3. When storms turn deadly", area: "storms", parts: [
      { label: "a", pts: 8,
        prompt: "A warm, humid air mass from the Gulf sits over Oklahoma when a cold front arrives from Canada. Explain why the cold front triggers thunderstorms, what makes the resulting updrafts so strong, and what eventually shuts each storm down. (~3-4 bullet points; a cross-section sketch is likely to be helpful) [8 points]",
        rubric: [
          {pts: 2, text: "Dense cold air hugs the ground with a steep edge, shoving the warm humid air sharply upward (trigger)", kw: ["dense","steep","shove","trigger","front"]},
          {pts: 2, text: "Rising air cools adiabatically → condensation → latent heat → buoyancy boost (positive feedback)", kw: ["adiabat","condens","latent","buoyan"]},
          {pts: 2, text: "Gulf air is warm and very humid (warm air holds more vapor) → more latent heat available → strong updrafts", kw: ["gulf","humid","vapor","more"]},
          {pts: 2, text: "Shutdown: rain drags cool air down; downdraft takes over and cuts off the warm inflow (dissipating stage)", kw: ["downdraft","rain","cut","dissipat"]}
        ],
        model: "(1) The cold air behind the front is dense, so it hugs the ground and advances with a steep, nearly vertical edge that wedges under the warm Gulf air and shoves it sharply upward: the trigger. (2) As that air rises it expands and cools adiabatically; its vapor condenses and releases latent heat, keeping it warmer and lighter than its surroundings, so it accelerates upward and draws in more air: the boosted-upwelling feedback. (3) Gulf air is warm and very humid; warm air can hold much more vapor, so there is more latent heat to release. (4) Each storm dies in its dissipating stage: rain and hail fall and drag cool air down, and this downdraft eventually takes over and cuts off the supply of warm, moist air feeding the updraft. [Sketch: steep cold wedge under warm air, towering cloud above the front edge.]",
        simple: "The cold air plows under the warm wet air and shoves it up fast. The wet air turns into clouds that give off heat and zoom up even faster, until the rain falling back down chokes off the warm air." },
      { label: "b", pts: 7,
        prompt: "The storms from part (a) produce a tornado. A classmate says, 'Tornadoes spin counterclockwise for the same reason hurricanes do.' Evaluate this claim: explain what the two rotations have in common and how they differ in origin. (~3-4 sentences) [7 points]",
        rubric: [
          {pts: 2, text: "Hurricane rotation comes from Coriolis deflecting inflow into a low over ~1000 km", kw: ["hurricane","coriolis","inflow","large"]},
          {pts: 2, text: "Tornado rotation comes from wind shear rolling a horizontal tube that the updraft tilts upright (not Coriolis; too small/brief)", kw: ["shear","tube","tilt","not coriolis","small"]},
          {pts: 2, text: "Common: both spin up as air converges into a low and the radius shrinks (conservation of angular momentum / figure skater)", kw: ["angular","skater","converg","low"]},
          {pts: 1, text: "So the claim is wrong; tornadoes can spin either way", kw: ["wrong","either","claim"]}
        ],
        model: "The claim is wrong. (1) A hurricane's rotation comes from the Coriolis effect: air flowing into its low over ~1000 km for days is deflected right, producing counterclockwise flow in the Northern Hemisphere. (2) A tornado is far too small and short-lived for Coriolis to matter; its spin comes from wind shear rolling air into a horizontal tube, which a thunderstorm updraft tilts upright. Because the source is local shear, tornadoes can spin either way. (3) What the two have in common is the spin-up: in both, air converges into a low-pressure center, and as it moves to a smaller radius it spins faster by conservation of angular momentum, like a figure skater pulling in her arms. So they share the 'speeding up' step but not the origin of the rotation.",
        simple: "Hurricanes get their spin from Earth turning; tornadoes get theirs from winds rolling the air like a rolling pin. Both then spin faster as they squeeze in tight, like an ice skater." },
      { label: "c", pts: 10,
        prompt: "On July 4, 2025, the Guadalupe River in Texas rose ~30 ft in 3 hours, killing at least 135 people. Explain how warm water, latent heat and the atmosphere's moisture capacity combined with the region's geology to produce this flash flood, and compare it with the 1976 Big Thompson flood. Why do flash floods kill so many people despite modern forecasts, and what should people do? (~5 bullet points) [10 points]",
        rubric: [
          {pts: 2, text: "Moisture: remnants of TS Barry formed over ~85 °F Gulf water; warm air held extreme water vapor (≥2.5 in precipitable water)", kw: ["barry","gulf","85","precipitable","vapor"]},
          {pts: 2, text: "Storm stalled over the Hill Country; latent heat release kept convection going → ~1 ft of rain in ~4 hr", kw: ["stall","latent","1 ft","hour","convect"]},
          {pts: 2, text: "Geology: thin clay soil on limestone absorbs little ('Flash Flood Alley'); tributaries funnel runoff into the river", kw: ["limestone","soil","runoff","tributar","alley"]},
          {pts: 2, text: "Big Thompson 1976: thunderstorm dumped 8 in in 1 hr into a canyon → 20-ft wall of water, >145 dead; a 10,000-yr flood", kw: ["big thompson","8","canyon","20","10,000"]},
          {pts: 2, text: "Deadly: can't predict exactly where rain falls, at night, people beside rivers, ~half of deaths in vehicles; rule: never drive into water, climb to high ground", kw: ["predict","night","vehicle","high ground","never drive"]}
        ],
        model: "(1) Tropical Storm Barry's remnants formed over ~85 °F Gulf water; warm air holds much more vapor, so the air over Texas carried extreme moisture (≥2.5 in of precipitable water). (2) The system stalled over the Hill Country; as the humid air rose, condensation released latent heat that kept convection going in one spot, dropping ~1 ft of rain in ~4 hr. (3) The geology made it worse: thin clay soil over limestone absorbs little water ('Flash Flood Alley'), so runoff poured through tributaries into the river. (4) Big Thompson (1976) was similar: 8 in of rain in an hour funneled into a canyon as a 20-ft wall of water, killing >145, a '10,000-year' flood. (5) Flash floods kill because no one can pinpoint where the heaviest rain falls, they strike at night beside campsites, and about half of deaths are in vehicles. Never drive into flood water; abandon the car and climb to high ground.",
        simple: "Super-warm ocean air full of water got stuck over Texas and rained a foot in a few hours onto rock that can't soak it up. The water raced into the river like a tsunami, so the rule is: never drive into it, climb up high." }
    ]},
    { title: "4. Ocean, wind and water: hurricanes, El Niño and floods", area: "hurricanes", parts: [
      { label: "a", pts: 8,
        prompt: "The 2026 super El Niño produced only a handful of Atlantic named storms while Hawaii was hit twice by east Pacific hurricanes. Explain this contrast using what happens to Pacific winds and water during El Niño, and give two other consequences of El Niño elsewhere in the world, each with its cause. (~4 bullet points) [8 points]",
        rubric: [
          {pts: 2, text: "El Niño: trade winds weaken, warm water spreads east (east-central Pacific ≥0.5 °C warmer)", kw: ["trade","weaken","warm","east","0.5"]},
          {pts: 2, text: "Warm east Pacific water fuels more hurricanes there (Hawaii: Lala 2026); Atlantic gets stronger wind shear that tears storms apart", kw: ["east pacific","fuel","shear","atlantic","lala"]},
          {pts: 2, text: "Peru: floods + fisheries collapse because the warm layer cuts off cold nutrient upwelling", kw: ["peru","upwell","fish","nutrient"]},
          {pts: 2, text: "Indonesia/Australia drought (warm pool and rising air move away); California/western US more rain and floods", kw: ["australia","drought","california","flood","indonesia"]}
        ],
        model: "(1) During El Niño the trade winds weaken, so the warm surface water that normally piles up in the western Pacific sloshes back east, warming the east-central Pacific by at least 0.5 °C. (2) That warm water is hurricane fuel (it must be >~80 °F), so the east Pacific gets more and stronger hurricanes, including Hurricane Lala in August 2026, the first direct Big Island hit since 1981. Meanwhile El Niño increases wind shear over the Atlantic, which tears developing storms apart, so the Atlantic season is quiet. (3) Off Peru, the thick warm layer cuts off the cold, nutrient-rich upwelling, so fisheries collapse, and warm water offshore increases evaporation and brings floods. (4) Indonesia and Australia lose the warm pool and its rising, moist air, so they get drought and fires, while shifted storm tracks bring more rain and flooding to California and the western US.",
        simple: "When the warm water moves east, it gives hurricanes near Hawaii extra fuel, while strong winds up high chop Atlantic storms apart. Peru loses its fish, Australia dries out, and California gets soaked." },
      { label: "b", pts: 7,
        prompt: "A hurricane approaches the Gulf Coast moving north-northwest. You must choose which coastal town to evacuate first: one 30 miles west of the projected landfall or one 30 miles east. Choose, and justify using the storm's rotation, its forward motion and the main cause of storm surge. (~3 sentences; sketch the storm) [7 points]",
        rubric: [
          {pts: 2, text: "Evacuate the town to the EAST (right-front quadrant)", kw: ["east","right"]},
          {pts: 2, text: "NH counterclockwise rotation means winds on the east side blow in the storm's direction of travel, so speeds add", kw: ["counterclockwise","add","same direction","forward"]},
          {pts: 2, text: "Storm surge is pushed mainly by wind, so the strongest onshore winds produce the highest surge on the right side", kw: ["surge","wind","onshore","push"]},
          {pts: 1, text: "Surge is the leading cause of US hurricane deaths (worse at high tide)", kw: ["death","tide","most"]}
        ],
        model: "Evacuate the town 30 miles east first, because it lies in the storm's right-front quadrant. (1) A Northern Hemisphere hurricane spins counterclockwise, so on its east side the rotating winds blow northward, the same direction the storm is moving; the forward speed adds to the rotation (e.g. 100 + 15 mph), while on the west side it subtracts. (2) Storm surge is a dome of seawater pushed ashore mainly by the wind (the low pressure lifts the sea only slightly), so the strongest onshore winds on the right side drive the highest surge there. (3) Because surge causes most US hurricane deaths, especially at high tide on low coasts, the east-side town faces both the worst winds and the deadliest water. [Sketch: CCW storm with a NNW arrow; 'wind + motion' on the east side.]",
        simple: "Pick the town on the right side of the storm, because there the spinning wind and the storm's movement add together. That super-strong wind piles the most ocean water onto the land." },
      { label: "c", pts: 10,
        prompt: "After Hurricane Helene (2024), a resident of Boone, NC, says: 'They called the 1940 flood a 100-year flood, so we should be safe for decades.' (i) Explain what a 100-year flood actually means and what is wrong with the resident's reasoning. (ii) Explain how a flash flood differs from a river flood. (iii) Using Helene and the Guadalupe flood, explain why 'climate havens' and old flood statistics may both be misleading. (~4-5 bullet points) [10 points]",
        rubric: [
          {pts: 3, text: "100-year flood = 1% chance of being equaled or exceeded in any given year; a probability, not a schedule, so two can occur in consecutive years", kw: ["1%","probabil","any year","chance","not a schedule"]},
          {pts: 2, text: "Flash flood: intense rain over a short time (minutes–hours), channeled by steep terrain; river flood: prolonged rain/snowmelt over a large basin, rises over days", kw: ["flash","hours","river","days","basin"]},
          {pts: 2, text: "Helene did its damage far inland through rainfall flooding and landslides in the mountains, not surge (>230 dead; water rose 6 in above the 1940 mark); NC 'climate haven' myth", kw: ["helene","inland","rain","haven","mountain"]},
          {pts: 2, text: "Warmer air holds more water → heavier rain; floods that were 100- or 1,000-year events now recur every 5–10 years (Houston 500-yr floods back-to-back)", kw: ["warmer","hold more","frequent","500","recur"]},
          {pts: 1, text: "Few are insured (only 4% of US homeowners have flood insurance)", kw: ["insurance","4%"]}
        ],
        model: "(1) A '100-year flood' is a flood with a 1% chance of being equaled or exceeded in any given year. It is a probability, not a schedule: one in 1940 doesn't make the next decades safe, and two can come in consecutive years. (2) A flash flood is intense rain over minutes to hours, channeled by steep terrain; a river flood comes from prolonged rain or snowmelt over a large basin and rises over days. (3) Helene did its worst damage far inland, through rain floods and mountain landslides: the Watauga rose 6 inches above the 1940 high-water mark and more than 230 died, unraveling western North Carolina's 'climate haven' label. (4) Old statistics also mislead because warmer air holds more water vapor, so storms rain harder: events once expected every 100–1,000 years now recur every 5–10 (Houston: a 500-year flood in 2015, then Harvey in 2017). Only ~4% of US homeowners have flood insurance.",
        simple: "A '100-year flood' just means a 1-in-100 chance every single year, like rolling dice, so it can happen again next year. And because warmer air holds more water, those 'rare' floods are showing up much more often, even in the mountains." }
    ]}
  ]
});
