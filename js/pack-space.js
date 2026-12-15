/* Unit 17: Space objects & impacts (Lectures 30-32: Nov 30, Dec 2, Dec 4). Load AFTER concepts, bank, diagrams, glossary, think, memory.
   Adds 4 concepts (solarsys, craters, impacteffects, mitigation) plus THINK / MEMORY / EASY / GRILL / PRETEST / CARDS / MCQ /
   DIAGRAMS / GLOSSARY / MUSTKNOW. Sources: final exam study guide (pp. 14-15), Lect30-32 slides + key points,
   lecture transcripts 11/30, 12/2, 12/4, final review session 12/12, Weber reading (asteroids). */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {}; W.EASY = W.EASY || {};
  if (W.SPACE_IDS) return; // already loaded

  /* ================= UNIT ================= */
  if (!W.UNITS.some((u) => u[0] === "17")) W.UNITS.push(["17", "Space objects & impacts"]);

  /* ================= CONCEPTS ================= */
  W.CONCEPTS.push(
    {id:"solarsys",u:"17",title:"Solar system structure: where asteroids, comets and meteorites come from",
     teach:["The solar system formed when a spinning cloud of gas and dust (the <b>pre-solar nebula</b>) collapsed into a disk. Almost all the mass became the <b>Sun</b>; most of the rest clumped into <b>planets</b>.",
      "Some <b>leftover (non-accreted) debris</b> never made it into a planet. That leftover stuff is today's <b>asteroids</b> (rock and metal, inner solar system) and <b>comets</b> (icy 'dirty snowballs', outer solar system).",
      "<b>Jupiter</b> is the villain. It holds most of the planets' mass, so its gravity kept the <b>main asteroid belt</b> (between <b>Mars and Jupiter</b>) from ever forming a planet, and it kicks rocks into stretched-out orbits that can <b>cross Earth's path</b>.",
      "Comets live far out. <b>Short-period</b> comets (under 200 years) come from the <b>Kuiper belt</b>, just past Neptune. <b>Long-period</b> comets (over 200 years) come from the faraway, ball-shaped <b>Oort cloud</b>.",
      "Asteroids: the <b>main belt</b> (Mars to Jupiter), <b>minor belts</b> in the inner solar system, and the <b>Trojans</b> sharing Jupiter's orbit. The most dangerous are the <b>near-Earth asteroids</b>, whose orbits come close to or cross Earth's.",
      "Names: a <b>meteoroid</b> is a space rock; if it burns up in the air it's a <b>meteor</b> (a shooting star); if it lands it's a <b>meteorite</b>. Meteorites, especially unmelted <b>chondrites</b>, are <b>windows into the early Solar System</b>."],
     ask:"Where are asteroids and comets found in the solar system, why does this leftover material exist, and why do some of these objects become hazards for Earth? Distinguish meteoroids, meteors and meteorites, and explain why meteorites are scientifically important.",
     must:["Solar system formed from a collapsing, spinning nebula; most mass went into the Sun and planets, but non-accreted debris remained as asteroids and comets",
      "Asteroids (rock/metal): main belt between Mars and Jupiter, minor belts in the inner solar system, Trojans in Jupiter's orbit. Comets (icy 'dirty snowballs'): short-period from the Kuiper belt (~30–50 AU, beyond Neptune), long-period from the Oort cloud (~50,000 AU)",
      "Jupiter's gravity (tidal disruption, orbital pumping, resonances at the Kirkwood gaps) kept the main belt from forming a planet and disturbs orbits into elongated, Earth-crossing paths, making asteroids and comets hazards",
      "Near-Earth asteroids, whose orbits approach or cross Earth's, are the most hazardous from a natural-disaster perspective",
      "Meteoroid = small body in space; meteor = burns up in the atmosphere; meteorite = reaches the ground. Meteorites (e.g., unmelted chondrites) are direct samples and windows into the early Solar System"],
     model:"The solar system formed about 4.6 billion years ago when a spinning cloud of gas and dust (the pre-solar nebula) collapsed into a disk; most of the mass went into the Sun, and most of the rest accreted into the planets within roughly the first 10–100 million years. Some material never accreted into a planet, and this non-accreted debris makes up today's asteroids and comets. Asteroids are rocky and/or metallic bodies found mainly in the main asteroid belt between Mars and Jupiter, with minor belts in the inner solar system and the Trojan asteroids clustered in Jupiter's orbit. Comets are icy, volatile-rich 'dirty snowballs' from the outer solar system: short-period comets (periods under 200 years) come from the Kuiper belt, roughly 30–50 AU, just beyond Neptune, and long-period comets (over 200 years) come from the roughly spherical Oort cloud at about 50,000 AU. Jupiter, which holds most of the planets' mass, plays the key role: its gravity (tidal disruption) prevented the main-belt material from accreting into a planet, and gravitational disturbances such as orbital pumping and resonances (the Kirkwood gaps) kick asteroids and comets into highly elliptical orbits that can cross Earth's orbit, making them hazards. The most hazardous objects are therefore the near-Earth asteroids, whose orbits approach or cross Earth's. A meteoroid is a small body in space (mostly pieces of asteroids, secondarily of comets); it is called a meteor if it burns up in the atmosphere and a meteorite if it reaches the ground. Meteorites are scientifically valuable because they are direct samples of the rest of the solar system, and unmelted, undifferentiated chondrites preserve the original building blocks of Earth and the planets, making meteorites windows into the early Solar System."},
    {id:"craters",u:"17",title:"Impact craters: lessons from the Moon and how craters form",
     teach:["The Moon is covered in <b>craters</b> because it has <b>no atmosphere, no rain or weathering, and no plate tectonics</b>. Once a crater forms, nothing erases it, so the Moon is a record of past impacts.",
      "Earth gets hit too, but <b>erosion, weathering and plate tectonics</b> (subduction) wipe most craters away. The survivors sit on <b>old, stable continental crust</b> or in <b>dry deserts</b>.",
      "Stage 1, <b>initial impact</b>: the space rock slams in and its kinetic energy <b>compresses</b> the rock, sending out a <b>shock wave</b>. Rock gets so hot it flash-melts; the melt freezes into droplets called <b>tektites</b>.",
      "Stage 2, <b>rebound from compression</b>: the squeezed rock springs back and <b>blows material out</b> of the hole. That thrown-out stuff is the <b>ejecta</b>, the bright rays around Moon craters.",
      "Stage 3, big craters only: the walls are <b>steeper than the angle of repose</b>, so they <b>collapse</b> (slump like a landslide) into terraces, and rock rushing to the middle plus rebound makes a <b>central peak</b>. The Moon's Tycho crater shows all of this.",
      "The Earth crater to remember: <b>Chicxulub</b> (Yucatán, Mexico), about <b>200 km</b> wide, made by a ~<b>10 km</b> asteroid ~<b>66 million years ago</b>. It killed the dinosaurs (the <b>K-Pg</b>, or K-T, extinction)."],
     ask:"What do the Moon's craters tell us about impacts, and why are craters rarer on Earth? Describe the stages of crater formation, and name the most important impact crater on Earth and its significance.",
     must:["The Moon preserves craters because it has no atmosphere, no hydrologic cycle/weathering and no plate tectonics; on Earth, erosion, weathering and plate tectonics erase most craters (survivors on old cratons or in deserts)",
      "Stage 1: the initial impact suddenly compresses the rock and sends a shock wave outward (flash melting, tektites)",
      "Stage 2: rebound from compression (decompression) blows material outward from the center as ejecta",
      "Stage 3 (large craters): steep walls exceed the angle of repose and collapse (slump into terraces), and inward-moving plus rebounding rock forms a central peak",
      "Chicxulub crater (Yucatán, ~200 km across), from a ~10 km asteroid ~66 Myr ago, is linked to the K-Pg (K-T) mass extinction of the dinosaurs; evidence includes a worldwide iridium-rich layer"],
     model:"Craters on the Moon are well preserved because the Moon has no atmosphere, no hydrologic cycle or weathering, and no plate tectonics, so its landscape is dominated by impact craters that record the history of large impacts. Large lunar craters such as Tycho show the classic structure: a broad depression with a raised rim, collapsed terraced walls, a central peak and rays of ejecta; the dark lunar maria are basalt lavas produced by decompression melting of the lunar mantle after very large impacts excavated the crust. On Earth, erosion, weathering and plate tectonics (subduction) erase most craters, so preserved examples are found on old, stable continental crust (cratons) or in arid regions. Crater formation proceeds in stages. First, the initial impact transfers the impactor's kinetic energy into the target, suddenly compressing the rock and sending a shock wave outward; the rock can flash-melt, producing tektites (refrozen melt droplets) and shocked quartz. Second, rebound from that compression decompresses the rock behind the shock, blowing material outward from the center as ejecta. Third, for impacts that make craters about a kilometer or more across, the excavated walls are steeper than the angle of repose, so they collapse and slump inward to form terraces, and the inward-moving material together with rebounding rock builds a central peak. The most important example on Earth is the Chicxulub crater on Mexico's Yucatán Peninsula, about 200 km across, formed about 66 million years ago by an asteroid roughly 10 km in diameter; a worldwide iridium-rich boundary layer, ejecta and tsunami deposits link it to the Cretaceous–Paleogene (K-Pg or K-T) mass extinction that killed the dinosaurs."},
    {id:"impacteffects",u:"17",title:"Impact frequency and effects: small, moderate, large, catastrophic",
     teach:["Same idea as the <b>100-year flood</b>: <b>small impacts are very common, big ones are very rare</b>. Dust hits Earth constantly, a ~1 m rock about once a year, and a ~10 km dinosaur-killer roughly once every 100 million years (an average chance, not a schedule).",
      "<b>Small</b>: dust and sand grains burn up as shooting stars, and small fireballs (<b>bolides</b>) are a light show with little or no damage. <b>Moderate</b> (<b>Tunguska-class</b>): an air blast like a large nuclear bomb, a 'city killer', about once a century on average.",
      "<b>Large</b>: a local-to-regional catastrophe that could wreck an area the size of a small country. <b>Catastrophic</b> (global): about a million megatons of TNT or more, roughly once per million years, and it could kill <b>more than 1.5 billion people</b>. It's the only natural hazard that could end civilization.",
      "A big impact wrecks the climate in stages: <b>hot dust</b> starts near-global <b>wildfires</b> (hours to days), then <b>dust blocks sunlight</b> and it gets <b>cold</b> (weeks to years), then <b>CO₂</b> from vaporized <b>limestone</b> and <b>water vapor</b> warm it (years to thousands of years). An ocean hit (about a 2/3 chance) also makes a <b>giant tsunami</b>.",
      "Near misses: <b>Tunguska</b> (Siberia, 1908) exploded ~8 km up and flattened a huge forest, leaving no crater. <b>Chelyabinsk</b> (Russia, 2013), an undetected ~20 m asteroid, exploded in the air; its shock wave broke windows and injured about 1,200 people.",
      "The energy is <b>kinetic energy</b> (KE = ½mv²): space rocks are heavy and extremely fast (Chelyabinsk: 19 km/s), so even small ones release bomb-sized energy. <b>Rare but devastating</b> means impacts deserve planning, as much as floods or tornadoes."],
     ask:"How does the frequency of impacts depend on impactor size, and what are the effects of small, moderate, large and catastrophic impacts? How would a large impact affect Earth's atmosphere and life? Use 20th/21st-century examples, and explain why impacts are worth planning for even though large ones are rare.",
     must:["Frequency vs size: small impacts are very common and large impacts very rare (a frequency–size relation like flood recurrence intervals; an average probability per year, not a schedule)",
      "Effects scale with size: small (meteors, shooting stars, bolides; little or no damage); moderate (Tunguska-class airburst, like a large nuclear bomb, city-scale, ~once per century); large (local-to-regional catastrophe, small-country scale); catastrophic (global, ~1 million megatons or more, ~once per million years, could kill >1.5 billion people)",
      "Large impacts on atmosphere and life: hot ejecta ignites widespread fires; dust blocks sunlight → cooling; vaporized limestone (CO₂) and ocean water (H₂O) → greenhouse warming; ocean impacts (~2/3 chance) → huge tsunami; rapid climate swings drive extinctions",
      "Recent examples: Tunguska 1908 (airburst ~8 km up, flattened trees, no crater) and Chelyabinsk 2013 (~20 m, undetected, airburst shock wave, ~1,200 injured by broken glass); plus many close misses",
      "Although large impacts are very rare, their consequences are so devastating that the risk is comparable to other disasters, so impacts are an important natural disaster to plan for and mitigate (as much as floods or tornadoes)"],
     model:"Impact frequency is inversely related to impactor size, just like flood recurrence intervals: small impacts are extremely common and large impacts are very rare, and a recurrence interval is an average probability per year, not a schedule. Dust-sized particles hit Earth constantly and a roughly 1 m object arrives about once a year, while a roughly 10 km impactor like Chicxulub is expected only about once every 100 million years. Small impacts (meteors, shooting stars and small bolides) burn up or explode harmlessly high in the atmosphere. Moderate, Tunguska-class impacts occur roughly once a century on average and cause damage comparable to a large nuclear bomb, enough to destroy a city. Large impacts cause local-to-regional catastrophes that can devastate an area the size of a small country, and catastrophic impacts (around a million megatons of TNT or more, roughly once per million years) cause global environmental damage that could kill more than 1.5 billion people; this is the only natural hazard capable of destroying civilization. A large impact affects the atmosphere and life in stages: hot silicate ejecta ignites nearly global forest fires within hours to days; dust in the atmosphere then blocks sunlight and cools the climate for weeks to years; and over years to thousands of years, CO₂ from vaporized marine limestone and water vapor from vaporized ocean water (both greenhouse gases) warm the climate. Because about two-thirds of Earth is ocean, an impact will most likely hit the ocean and generate a massive tsunami hundreds of meters high. These rapid climate swings are devastating for life and can cause mass extinctions, as at the K-Pg boundary. Recent events show the danger: in 1908 the Tunguska impactor exploded about 8 km above Siberia and flattened trees over a huge area without leaving a crater, and in 2013 a previously undetected ~20 m near-Earth asteroid entered the atmosphere over Chelyabinsk, Russia at 19 km/s and exploded with the energy of about 20 Hiroshima bombs, its shock wave injuring about 1,200 people, mostly from broken glass; there have also been many close misses. Because an impactor's kinetic energy (KE = ½mv²) is enormous even for small, fast objects, and because the consequences of rare large impacts are so devastating, the overall risk of death from impacts is comparable to that of other natural disasters, so impacts are an important hazard to plan for and mitigate, as much as floods or tornadoes."},
    {id:"mitigation",u:"17",title:"Mitigation: find them early, then nudge them (NEO survey, DART, gravity tractor)",
     teach:["Step one is <b>finding</b> them. NASA's <b>Near Earth Object (NEO) program</b> uses telescope surveys to find near-Earth asteroids, measure their size and orbit, and predict close approaches years ahead.",
      "We're not done: as of 2022 NASA estimated only about <b>40%</b> of near-Earth asteroids bigger than <b>140 m</b> had been found, and the Chelyabinsk rock was never spotted before it arrived.",
      "Don't blow it up like in the movie <b>Armageddon</b>: you'd turn one big rock into many pieces still headed at us. Instead, give it a small <b>nudge</b>, early, so it misses.",
      "Strategy #1, <b>DART</b> (Double Asteroid Redirection Test): in <b>2022</b> NASA crashed a spacecraft into <b>Dimorphos</b>, the little moon of the asteroid <b>Didymos</b>. It changed Dimorphos's orbit, proving the <b>kinetic impactor</b> idea works. (Didymos was never a threat; it was a test.)",
      "Strategy #2, the <b>gravitational tractor</b>: park a heavy spacecraft next to the asteroid and let <b>gravity</b> do the work. Their mutual pull slowly accelerates the asteroid (F = ma) and bends its orbit, with no landing and no crash.",
      "The <b>Weber reading</b> adds the human side: when asteroid 2024 YR4 briefly had a few-percent chance of hitting Earth, it showed that deciding <b>who</b> launches a deflection, and <b>where</b> the risk gets pushed, is political, not just physics."],
     ask:"Large impacts are rare. Why should society still invest in mitigating them, and what can humans actually do? Describe the NASA Near Earth Object survey and two asteroid-redirection strategies.",
     must:["Mitigation research: the NASA Near Earth Object (NEO) Survey uses telescopes to find near-Earth asteroids, determine their size and orbit, and predict close approaches; early detection gives lead time (only ~40% of NEAs >140 m found as of 2022)",
      "Strategy #1: the NASA DART mission (kinetic impactor) deliberately crashed a spacecraft into Dimorphos (moon of Didymos) in 2022 and measurably changed its orbit, demonstrating asteroid redirection",
      "Strategy #2: the gravitational tractor: a massive spacecraft parked near the asteroid uses mutual gravitational attraction (F = ma) to slowly change its orbit without touching it",
      "Deflect (nudge) rather than destroy: blowing an asteroid up would fragment it into many impactors; a small nudge applied early is enough to make it miss"],
     model:"Because large impacts are rare but devastating, society should invest in mitigating them, and the first step is detection. NASA's Near Earth Object (NEO) program uses telescope surveys to find near-Earth asteroids, determine their sizes and orbits, and predict which will pass close to Earth, giving the lead time needed to act; as of 2022 only about 40% of near-Earth asteroids larger than 140 m had been discovered, and small objects like the Chelyabinsk asteroid can still arrive undetected. Blowing up an incoming asteroid is not a good strategy because it would fragment it into many pieces still headed toward Earth; instead, the goal is to redirect it by nudging its orbit early enough that it misses. Mitigation strategy #1 is the kinetic impactor, demonstrated by NASA's DART (Double Asteroid Redirection Test) mission, which deliberately crashed a spacecraft into Dimorphos, the small moon of the binary asteroid Didymos, in September 2022; follow-up observations showed that the impact changed Dimorphos's orbit and left a crater, proving that we can deflect an asteroid (Didymos was never a threat; it was chosen as a test of the technology). Mitigation strategy #2 is the gravitational tractor: a massive spacecraft is parked near the asteroid without touching it, and the mutual gravitational attraction between them exerts a small, steady force (F = ma) that slowly accelerates the asteroid and shifts its orbit off a collision course. As the Weber reading emphasizes, planetary defense also requires international coordination, since deciding whether, and in which direction, to deflect an asteroid is a political as well as a technical problem."}
  );

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    solarsys: {
      start: "What was left over after the planets formed, and who keeps stirring it up?",
      steps: [
        { q: "How did the solar system form, and why is there leftover stuff?", a: "A spinning cloud of gas and dust collapsed into a disk. Most mass went into the Sun, most of the rest into planets, but some debris never got accreted. That debris is the asteroids and comets.", rubric: 1 },
        { q: "Where are the asteroids and comets, and what are they made of?", a: "Asteroids = rock and metal: main belt between Mars and Jupiter, minor inner belts, Trojans in Jupiter's orbit. Comets = ice plus dust: short-period (under 200 yr) from the Kuiper belt (~30–50 AU, past Neptune), long-period (over 200 yr) from the Oort cloud (~50,000 AU).", rubric: 2 },
        { q: "Why is Jupiter the key player?", a: "It's so massive that its gravity kept the main belt from forming a planet and knocks asteroids and comets into stretched, Earth-crossing orbits (orbital pumping, Kirkwood gaps).", rubric: 3 },
        { q: "Which objects are most dangerous to us?", a: "Near-Earth asteroids, because their orbits come near or cross Earth's orbit.", rubric: 4 },
        { q: "Meteoroid vs meteor vs meteorite, and why do scientists love meteorites?", a: "Meteoroid = in space; meteor = burns up in the air; meteorite = hits the ground. Meteorites are real samples of space; unmelted chondrites are the original building blocks, windows into the early Solar System.", rubric: 5 }
      ],
      chain: "nebula collapses → Sun + planets → leftover debris = asteroids (Mars–Jupiter belt, Trojans) + comets (Kuiper belt, Oort cloud) → Jupiter's gravity stirs orbits → Earth-crossing near-Earth asteroids = hazard; meteorites = samples of the early Solar System",
      trap: "Saying the asteroid belt is a planet that 'blew up', or that comets come from the asteroid belt. The belt never formed a planet because of Jupiter, and comets come from the Kuiper belt and Oort cloud.",
      check: "Did I place the main belt (Mars–Jupiter), Trojans, Kuiper belt and Oort cloud, credit Jupiter, single out near-Earth asteroids, and define meteor vs meteorite?"
    },
    craters: {
      start: "Why does the Moon look so beat-up while Earth doesn't?",
      steps: [
        { q: "Why are craters so well preserved on the Moon?", a: "No atmosphere, no rain or weathering, no plate tectonics, so nothing erases them. On Earth, erosion and subduction wipe most out; survivors are on old cratons or in deserts.", rubric: 1 },
        { q: "What happens in the first instant of an impact?", a: "The impactor's kinetic energy suddenly compresses the rock and sends a shock wave outward; rock flash-melts into tektites.", rubric: 2 },
        { q: "What happens next?", a: "The compressed rock rebounds (decompresses) and blows material out of the crater as ejecta, the rays you see around Moon craters.", rubric: 3 },
        { q: "Why do big craters have terraced walls and a central peak?", a: "The walls are steeper than the angle of repose, so they slump inward like landslides; the material rushing to the center plus rebounding rock piles up into a central peak.", rubric: 4 },
        { q: "Which Earth crater must you remember?", a: "Chicxulub, Yucatán, Mexico: ~200 km wide, from a ~10 km asteroid ~66 million years ago; caused the K-Pg extinction of the dinosaurs (iridium layer is the clue).", rubric: 5 }
      ],
      chain: "Moon: no air, no weathering, no tectonics → craters preserved; impact → compression + shock wave → rebound blows out ejecta → steep walls (> angle of repose) slump → terraces + central peak; Chicxulub ~10 km rock → ~200 km crater → K-Pg extinction",
      trap: "Thinking the crater is about the same size as the impactor. Craters are far bigger: Arizona's 1 km Meteor Crater came from a ~30 m rock, and Chicxulub's ~200 km crater from a ~10 km asteroid.",
      check: "Did I explain why the Moon keeps craters, give all stages (impact/shock wave, rebound/ejecta, wall collapse/central peak), and name Chicxulub with its extinction link?"
    },
    impacteffects: {
      start: "How big is it, and how often does one that big hit?",
      steps: [
        { q: "How does impact frequency depend on size?", a: "Small impacts are very common, big ones very rare, like the 100-year flood idea: an average chance per year, not a schedule.", rubric: 1 },
        { q: "What do small, moderate, large and catastrophic impacts do?", a: "Small: meteors, shooting stars, bolides, little damage. Moderate (Tunguska-class): city-killer airburst like a large nuclear bomb, ~once a century. Large: regional, a small country's worth. Catastrophic: global, ~1 million megatons+, ~once per million years, could kill over 1.5 billion.", rubric: 2 },
        { q: "How does a big impact change the atmosphere and harm life?", a: "Hot dust → near-global fires; dust blocks sunlight → cooling; CO₂ from vaporized limestone and water vapor → warming; ocean hit → huge tsunami. These climate swings cause extinctions.", rubric: 3 },
        { q: "What recent examples show the hazard?", a: "Tunguska 1908: airburst ~8 km up, flattened trees, no crater. Chelyabinsk 2013: undetected ~20 m asteroid, airburst shock wave, ~1,200 hurt by broken glass. Plus close misses.", rubric: 4 },
        { q: "So why plan for something so rare?", a: "Consequences are so huge that the risk (chance × damage) is comparable to floods or tornadoes, so impacts deserve planning and mitigation.", rubric: 5 }
      ],
      chain: "bigger impactor → rarer (frequency–size, like floods) → but far more energy (KE = ½mv²) → small: light show; moderate: city-killer airburst; large: regional; catastrophic: global fires → dark/cold → greenhouse warm + tsunami → extinctions → rare × devastating = worth planning",
      trap: "Saying impacts aren't worth worrying about because they're rare, or that a '100-million-year' impact can't happen for a while. It's a probability each year, and the consequences make the risk comparable to other disasters.",
      check: "Did I describe frequency vs size, all four size classes, the fire → cold → warm sequence plus tsunami, Tunguska and Chelyabinsk, and why rare-but-devastating deserves planning?"
    },
    mitigation: {
      start: "If we see it coming, what can we actually do?",
      steps: [
        { q: "What has to happen before any defense is possible?", a: "Detection: NASA's Near Earth Object survey uses telescopes to find near-Earth asteroids, measure size and orbit, and predict close approaches, giving lead time.", rubric: 1 },
        { q: "Why not just blow it up?", a: "You'd shatter it into many fragments still heading for Earth. Better to nudge its orbit a little, early, so it misses.", rubric: 4 },
        { q: "What did DART do?", a: "NASA crashed a spacecraft into Dimorphos, the small moon of asteroid Didymos, in 2022, and measurably changed its orbit: a kinetic impactor test that worked.", rubric: 2 },
        { q: "How would a gravitational tractor work?", a: "Park a massive spacecraft beside the asteroid; their mutual gravity pulls the asteroid (F = ma), slowly changing its orbit without touching it.", rubric: 3 },
        { q: "What's still missing?", a: "Only about 40% of near-Earth asteroids over 140 m have been found, so the survey must continue; and (Weber) countries must agree on who decides and where risk goes.", rubric: 1 }
      ],
      chain: "rare but devastating → worth mitigating → find it (NEO survey: size, orbit, lead time) → don't blow it up (fragments) → nudge it: DART kinetic impactor (2022, Dimorphos) or gravity tractor (mutual gravity, F = ma) → orbit shifts → miss",
      trap: "Saying the plan is to destroy the asteroid with a nuclear bomb (the Armageddon answer). The course strategies are redirection: kinetic impactor (DART) and gravitational tractor.",
      check: "Did I name the NEO survey and why detection/lead time matters, explain DART and the gravity tractor as redirection, and say why we nudge instead of blowing it up?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    solarsys: {
      ten: "Leftover debris: rocky asteroids inside, icy comets outside; Jupiter stirs.",
      hook: "'Rocks In, Ice Out, Jupiter Jumbles': asteroids (rock) live inside (Mars–Jupiter belt), comets (ice) live out (Kuiper Close, Oort Outermost), and Jupiter jumbles their orbits toward Earth.",
      picture: "A cosmic construction site: the Sun and planets are finished buildings, the leftover bricks (asteroids) are piled between Mars and Jupiter, the snowballs (comets) are stored way out in the yard, and Jupiter is a giant bulldozer that keeps shoving bricks into Earth's driveway.",
      link: "Same formation story as the start of the course (accretion heat powers geology); the leftovers are what power cosmological disasters."
    },
    craters: {
      ten: "Squeeze, spring out, slump in: shock wave, ejecta, central peak.",
      hook: "'Squeeze, Spring, Slump': 1) impact Squeezes rock (shock wave), 2) rock Springs back and blasts out ejecta, 3) steep walls Slump (angle of repose) and build a central peak. Remember 'Chicxulub killed the dinos'.",
      picture: "Drop a marble into a tray of wet sand in slow motion: the sand is squished, splashes out in rays, the steep sides slide down, and a little bump pops up in the middle.",
      link: "Stage 3 is just mass wasting from the landslide lecture: slopes steeper than the angle of repose fail."
    },
    impacteffects: {
      ten: "Small hits common, big rare; big ones: fire, dark, greenhouse.",
      hook: "'Fire, Freeze, Fever, Flood': a big impact brings fires (hot dust), a freeze (dust blocks sunlight), a fever (CO₂ + water vapor warming) and a flood (tsunami if it hits ocean).",
      picture: "A dartboard pelted with sand every second, a pebble every year, and once in a blue moon a bowling ball that knocks the whole board off the wall.",
      link: "Just like the 100-year flood: a 'once per 100 million years' impact means a tiny chance every year, not a countdown clock."
    },
    mitigation: {
      ten: "Find it early, then nudge it: smack or tug.",
      hook: "'Spot, Smack, or Tug': Spot it (NEO survey), Smack it (DART kinetic impactor), or Tug it (gravitational tractor). Never 'Shatter it'.",
      picture: "A bowling ball rolling toward one pin far down the lane: a tiny tap on the side right after it leaves your hand makes it miss the pin by a mile.",
      link: "F = ma from the physics unit: the gravity tractor's small force gives a small acceleration that adds up over time."
    }
  });

  /* ================= EASY ================= */
  Object.assign(W.EASY, {
    solarsys: {
      big: "Asteroids and comets are leftover planet-building scraps, and Jupiter's gravity flings some toward Earth.",
      story: [
        "Long ago a spinning cloud of dust squished into the Sun and the planets.",
        "Some scraps never got stuck into a planet. Rocky scraps are asteroids; icy, dirty-snowball scraps are comets.",
        "Most asteroids sit in a belt between Mars and Jupiter. Comets live far, far out, in the Kuiper belt and the even farther Oort cloud.",
        "Giant Jupiter pulls so hard that it kept the belt from becoming a planet, and it can fling rocks onto paths that cross Earth's.",
        "A space rock burning in the sky is a meteor; one that lands is a meteorite, and scientists love them as samples of the baby solar system."
      ],
      memory: "Rocks in, ice out, Jupiter jumbles: asteroids inside, comets outside, Jupiter tosses them at us.",
      exam: [
        "Solar system formed from a collapsing nebula; non-accreted debris remains as asteroids (rock/metal) and comets (icy 'dirty snowballs').",
        "Asteroids: main belt between Mars and Jupiter, minor inner belts, Trojans in Jupiter's orbit. Comets: Kuiper belt (short-period) and Oort cloud (long-period).",
        "Jupiter's gravity prevented the main belt from accreting into a planet and disturbs orbits into Earth-crossing paths, creating hazards.",
        "Near-Earth asteroids, whose orbits approach or cross Earth's, are the most hazardous.",
        "Meteor burns up in the atmosphere; meteorite reaches the ground; meteorites (chondrites) are windows into the early Solar System."
      ],
      trap: "Comets do not come from the asteroid belt; they come from the Kuiper belt and the Oort cloud."
    },
    craters: {
      big: "A space rock squeezes the ground, the ground springs back and splashes out, then the walls slide in.",
      story: [
        "The Moon has no wind, rain or moving plates, so every crater stays put. That's why it looks so bumpy.",
        "Earth's rain and moving plates erase most of its craters, so we only find a few.",
        "When a rock hits, it squeezes the ground super hard and a shock wave zooms out.",
        "The squeezed ground springs back and throws rock out of the hole, like a splash.",
        "In big craters the steep sides slide down and push up a bump in the middle, the central peak."
      ],
      memory: "Squeeze, Spring, Slump: shock wave, splash-out, walls slide and a peak pops up.",
      exam: [
        "The Moon preserves craters (no atmosphere, weathering or plate tectonics); Earth erases most by erosion and subduction.",
        "Stage 1: initial impact compresses rock and sends a shock wave outward (flash melting, tektites).",
        "Stage 2: rebound from compression blows material outward as ejecta.",
        "Stage 3: steep walls exceed the angle of repose, collapse into terraces, and a central peak forms.",
        "Chicxulub (Yucatán, ~200 km, ~10 km asteroid, ~66 Myr ago) caused the K-Pg extinction of the dinosaurs."
      ],
      trap: "The crater is not the size of the rock; it is many times bigger than the impactor."
    },
    impacteffects: {
      big: "Tiny space rocks hit all the time; giant ones are rare but can wreck the whole planet.",
      story: [
        "Space dust hits Earth every second, and a rock about as long as your arms hits about once a year.",
        "A dinosaur-killer rock comes only about once in 100 million years, but it is a chance each year, like the 100-year flood.",
        "A city-sized blast, like Tunguska in 1908 or Chelyabinsk in 2013, can happen in the air with no crater at all.",
        "A giant hit starts fires, then dust makes the sky dark and cold, then extra CO₂ makes it hot; an ocean hit makes a huge tsunami.",
        "Big hits are rare but so terrible that it makes sense to plan for them, like floods or tornadoes."
      ],
      memory: "Fire, Freeze, Fever, Flood: what a giant impact does to Earth.",
      exam: [
        "Impact frequency decreases with size: small impacts very common, large impacts very rare (like flood recurrence intervals).",
        "Small: meteors/bolides, little damage; moderate: Tunguska-class city-killer, ~once per century; large: regional; catastrophic: global, could kill >1.5 billion.",
        "Large impacts: hot ejecta ignites fires, dust blocks sunlight (cooling), vaporized limestone CO₂ and water vapor warm; ocean hits cause huge tsunamis.",
        "Tunguska 1908 (airburst ~8 km up, flattened trees, no crater); Chelyabinsk 2013 (~20 m, undetected, ~1,200 injured).",
        "Rare but devastating, so the risk rivals other disasters: impacts deserve planning and mitigation like floods or tornadoes."
      ],
      trap: "Rare does not mean ignorable: the huge consequences make impact risk comparable to other natural disasters."
    },
    mitigation: {
      big: "Find dangerous asteroids early with telescopes, then nudge them off course instead of blowing them up.",
      story: [
        "NASA uses telescopes to hunt for asteroids near Earth and figure out their size and path.",
        "Blowing one up is a bad idea, because then lots of pieces would still be coming at us.",
        "Instead, give it a little push early, so it misses Earth by a lot later.",
        "In 2022 NASA's DART spacecraft crashed into a small asteroid, Dimorphos, and really changed its orbit.",
        "Another idea, the gravity tractor, parks a heavy spaceship next to an asteroid so gravity slowly tugs it away."
      ],
      memory: "Spot it, Smack it, or Tug it, but never Shatter it.",
      exam: [
        "NASA Near Earth Object survey: telescopes find near-Earth asteroids, determine size and orbit, and predict close approaches, providing lead time.",
        "Only ~40% of near-Earth asteroids larger than 140 m have been found (2022), so detection continues.",
        "DART (kinetic impactor): spacecraft crashed into Dimorphos, moon of Didymos, in 2022 and changed its orbit, demonstrating redirection.",
        "Gravitational tractor: massive spacecraft parked near the asteroid; mutual gravity (F = ma) slowly shifts its orbit without contact.",
        "Nudge rather than destroy: fragmenting an asteroid creates many impactors; a small early nudge makes it miss."
      ],
      trap: "The answer is not 'nuke it' (Armageddon); it's redirection: DART's kinetic impactor or the gravitational tractor."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    solarsys: [
      {q:"Why didn't the material in the main asteroid belt form a planet?",a:"Jupiter is so massive that its gravity (tidal disruption) kept stirring the material, preventing it from clumping together by gravity into a single planet."},
      {q:"Why are long-period and short-period comets thought to come from different places?",a:"Long-period comets arrive from all angles (about half retrograde) with orbits reaching ~50,000 AU, pointing to a spherical Oort cloud; short-period comets orbit near the plane of the planets, pointing to the flat Kuiper belt just beyond Neptune."},
      {q:"Why are near-Earth asteroids more dangerous than main-belt asteroids, even though there are far fewer of them?",a:"Their orbits already approach or cross Earth's orbit, so over time a collision is likely; main-belt asteroids must first be kicked out (e.g., by Jupiter at the Kirkwood gaps) before they threaten Earth."}
    ],
    craters: [
      {q:"Why does the Moon have so many more visible craters than Earth if both have been hit?",a:"The Moon has no atmosphere, no weathering or erosion and no plate tectonics, so craters are preserved; on Earth, erosion, weathering and subduction erase most of them."},
      {q:"Why do large craters have a central peak but small ones don't?",a:"In large craters the excavated walls are steeper than the angle of repose, so they collapse inward; that inward-moving material plus rebounding rock piles up in the center. Small craters' walls stay stable."},
      {q:"How did scientists know an impact ended the Cretaceous before they found Chicxulub?",a:"The Alvarez team found a worldwide boundary layer enriched in iridium, which is rare at Earth's surface (most sank to the core) but common in meteorites, pointing to an extraterrestrial impact; the buried Chicxulub crater was later found by gravity and seismic surveys."}
    ],
    impacteffects: [
      {q:"Why does a big impact first heat the planet, then cool it, then warm it again?",a:"Hot ejecta ignites fires (heat, hours to days); then dust in the atmosphere blocks sunlight (cooling, weeks to years); then CO₂ from vaporized limestone and water vapor, both greenhouse gases, warm the climate for years to thousands of years."},
      {q:"Why did Tunguska and Chelyabinsk leave no big crater?",a:"Both impactors exploded in the atmosphere (airbursts) before reaching the ground; the damage came from the blast and shock wave, flattening trees at Tunguska and blowing out windows at Chelyabinsk."},
      {q:"If large impacts are so rare, why does the professor say they're worth as much planning as floods or tornadoes?",a:"Risk combines probability and consequence: a global impact could kill billions, so even a tiny yearly chance gives a lifetime risk of death comparable to other disasters, and it's the only natural hazard that could end civilization."}
    ],
    mitigation: [
      {q:"Why is detection the most important first step?",a:"Every deflection method needs lead time: a small nudge works only if applied years ahead. You can't deflect an asteroid you haven't found, and many (like Chelyabinsk's) are still undiscovered."},
      {q:"Why would blowing up an asteroid be a bad idea?",a:"It would fragment it into many pieces that could still hit Earth, turning one impact into many; redirecting the whole body is safer."},
      {q:"How can a spacecraft that never touches an asteroid move it?",a:"Gravity: the spacecraft and asteroid attract each other, so a massive spacecraft parked nearby exerts a small, steady force; by F = ma the asteroid accelerates slightly, and over time its orbit shifts enough to miss Earth."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    solarsys: {q:"Where is the main asteroid belt?",o:["Between Earth and Venus","Between Mars and Jupiter","Beyond Neptune"],a:1,why:"Jupiter's gravity kept that material from forming a planet. Beyond Neptune is the Kuiper belt (comets)."},
    craters: {q:"A 1 km-wide crater in Arizona was made by a rock about how big?",o:["About 1 km","About 30 m","About 1 cm"],a:1,why:"Impact craters are far larger than their impactors: Meteor Crater's impactor was only ~30 m."},
    impacteffects: {q:"What usually happens right after a giant impact's dust fills the sky?",o:["Earth gets colder because sunlight is blocked","Nothing changes","The oceans freeze solid forever"],a:0,why:"Dust blocks sunlight and cools Earth for weeks to years; later, CO₂ and water vapor warm it."},
    mitigation: {q:"What did NASA's DART spacecraft do in 2022?",o:["Blew up an asteroid with a bomb","Landed people on an asteroid","Crashed into a small asteroid and changed its orbit"],a:2,why:"A kinetic impactor test on Dimorphos: proof we can nudge an asteroid."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["solarsys","Where do asteroids and comets come from (formation)?","Non-accreted debris left over when the Sun and planets formed from the collapsing pre-solar nebula."],
    ["solarsys","Asteroid vs comet: what are they made of?","Asteroid: rock (silicate) and/or metal (iron). Comet: ice plus dust, a 'dirty snowball' rich in volatiles."],
    ["solarsys","Where is the main asteroid belt?","Between the orbits of Mars and Jupiter. Minor belts also exist in the inner solar system."],
    ["solarsys","What are Trojan asteroids?","Asteroids clustered in Jupiter's orbit, a bit ahead of or behind Jupiter."],
    ["solarsys","Where do short-period comets come from?","The Kuiper belt, roughly 30–50 AU, just outside Neptune's orbit, near the plane of the planets (periods under 200 yr; e.g., Halley's comet, ~76 yr)."],
    ["solarsys","Where do long-period comets come from?","The Oort cloud, a roughly spherical cloud at ~50,000 AU (periods over 200 yr; they arrive from all angles)."],
    ["solarsys","What role does Jupiter play?","Its huge gravity kept the main belt from forming a planet and disturbs orbits (orbital pumping, Kirkwood-gap resonances) into elliptical, Earth-crossing paths."],
    ["solarsys","What are the Kirkwood gaps?","Gaps in the asteroid belt at orbital resonances with Jupiter; asteroids drifting into them get kicked out, a source of Earth-crossing asteroids and meteorites."],
    ["solarsys","Which space objects are most hazardous to Earth?","Near-Earth asteroids, whose orbits approach or cross Earth's (subgroups Amor, Apollo, Aten; names need not be memorized)."],
    ["solarsys","Meteoroid vs meteor vs meteorite?","Meteoroid: small body in space. Meteor: burns up in the atmosphere. Meteorite: reaches the ground."],
    ["solarsys","Why are meteorites 'windows into the early Solar System'?","They're direct samples from space; chondrites were never melted or differentiated, so they preserve the original building blocks of Earth and the planets."],
    ["solarsys","Where are meteorites easiest to find, and why?","Antarctica (and deserts): dark rocks stand out on ice, flowing ice carries them against mountains, and wind erodes the ice to expose them."],
    ["solarsys","Cosmic dust vs shooting star?","Cosmic dust: micron-sized, falls slowly, lands without melting. Shooting star: ~1 mm sand grain that vaporizes ~60 km up."],
    ["solarsys","Why do meteors burn up?","Falling, they trade gravitational potential energy for kinetic energy until terminal velocity; after that, the lost potential energy turns into heat."],
    ["craters","Why does the Moon preserve craters so well?","No atmosphere, no hydrologic cycle/weathering, no plate tectonics."],
    ["craters","Why are craters rare on Earth?","Erosion, weathering and plate tectonics (subduction) erase them; survivors are on old cratons or in deserts."],
    ["craters","Stage 1 of crater formation?","Initial impact: the rock is suddenly compressed and a shock wave moves outward; rock may flash-melt (tektites)."],
    ["craters","Stage 2 of crater formation?","Rebound from compression: decompressing rock blows material outward from the center (ejecta, ejecta rays)."],
    ["craters","Stage 3 of crater formation (large craters)?","Steep walls exceed the angle of repose and collapse (slump into terraces); inward-moving and rebounding rock forms a central peak."],
    ["craters","Chicxulub crater: where, how big, what impactor, when?","Yucatán Peninsula, Mexico; ~200 km across; ~10 km asteroid; ~66 million years ago."],
    ["craters","Why is Chicxulub famous?","It is linked to the K-Pg (K-T) mass extinction that killed the dinosaurs."],
    ["craters","What clue first pointed to an impact at the K-Pg boundary?","A worldwide layer enriched in iridium (rare at Earth's surface, common in meteorites), found by Walter and Luis Alvarez."],
    ["craters","What are lunar maria?","Dark basalt plains formed by decompression melting of the Moon's mantle after huge impacts excavated the crust."],
    ["craters","How big was the impactor that made 1 km-wide Meteor Crater, Arizona?","Only about 30 m: craters are far larger than their impactors."],
    ["craters","What are tektites and shocked quartz?","Evidence of impacts: tektites are refrozen melt droplets; shocked quartz is deformed by the shock wave."],
    ["impacteffects","How does impact frequency depend on size?","Small impacts are very common, large ones very rare; like flood recurrence, it's an average chance per year, not a schedule."],
    ["impacteffects","About how often does a ~1 m object hit Earth? A ~10 km one?","~1 m: about once a year. ~10 km: roughly once every 100 million years (on average)."],
    ["impacteffects","Small impacts: effects?","Meteors, shooting stars and small bolides burn up or explode high up; little or no damage."],
    ["impacteffects","Moderate (Tunguska-class) impacts: effects and frequency?","Airburst damage like a large nuclear bomb ('city killer'); roughly once a century on average."],
    ["impacteffects","Catastrophic (global) impacts: effects and frequency?","Global environmental damage (fires, dust, climate swings); ~1 million megatons or more; ~once per million years; could kill >1.5 billion people."],
    ["impacteffects","Sequence of climate effects after a large impact?","Hours–days: fires from hot ejecta. Weeks–years: dust blocks sunlight, cooling. Years–thousands of years: CO₂ (vaporized limestone) and water vapor warm."],
    ["impacteffects","What extra hazards come from an ocean impact?","A tsunami hundreds of meters high, plus vaporized water (a greenhouse gas). About 2/3 of impacts hit ocean."],
    ["impacteffects","Tunguska event?","June 1908, Siberia: fireball exploded ~8 km up, flattened trees over a huge area, no crater; comet vs asteroid still debated."],
    ["impacteffects","Chelyabinsk event?","Feb 2013, Russia: undetected ~20 m near-Earth asteroid at 19 km/s exploded in the air (~20 Hiroshima bombs); shock wave injured ~1,200, mostly from broken glass."],
    ["impacteffects","Why plan for rare impacts?","Consequences are so devastating that the risk of dying from an impact is comparable to other disasters, so they deserve planning like floods or tornadoes."],
    ["impacteffects","Where does an impactor's destructive energy come from?","Its kinetic energy (KE = ½mv²): large mass and very high speed. Cosmological disasters are powered by orbital (kinetic + potential) energy."],
    ["mitigation","What is the NASA Near Earth Object (NEO) program/survey?","Telescope surveys that find near-Earth asteroids, determine size and orbit, and predict close approaches."],
    ["mitigation","How much of the hazard has been found?","As of 2022, only about 40% of near-Earth asteroids larger than 140 m had been discovered."],
    ["mitigation","Why not blow up an incoming asteroid?","It would fragment into many pieces still headed toward Earth."],
    ["mitigation","What was DART?","Double Asteroid Redirection Test: NASA crashed a spacecraft into Dimorphos (moon of Didymos) in Sept 2022 and changed its orbit."],
    ["mitigation","Was Didymos a threat to Earth?","No. It was chosen only as a test of deflection technology."],
    ["mitigation","What is the gravitational tractor?","A massive spacecraft parked near an asteroid; their mutual gravity slowly pulls the asteroid (F = ma) onto a new orbit, with no contact."],
    ["mitigation","Why does early detection matter for deflection?","A tiny change in velocity applied years ahead grows into a big miss distance by the time the asteroid reaches Earth."],
    ["mitigation","What does the Weber reading add?","Planetary defense is political too: alerts like asteroid 2024 YR4 raise questions of who decides to deflect and where risk is shifted."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "spacek" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["solarsys","Asteroids and comets are best described as…",["Pieces of a planet that exploded","Non-accreted debris left over from solar system formation","Chunks of the Sun thrown off in flares","Moons that escaped their planets"],1,"Most material went into the Sun and planets; the leftover debris makes up asteroids and comets."],
    ["solarsys","The main asteroid belt never formed a planet mainly because of…",["Jupiter's gravity","The solar wind","Earth's Moon","Radioactive heating"],0,"Jupiter's tidal disruption prevented accretion."],
    ["solarsys","Short-period comets (periods under 200 years) mostly come from…",["The main asteroid belt","The Oort cloud","The Kuiper belt, just beyond Neptune","Jupiter's Trojan asteroids"],2,"Long-period comets come from the much more distant Oort cloud."],
    ["solarsys","From a natural-disaster perspective, the most hazardous objects are…",["Trojan asteroids","Main-belt asteroids","Kuiper belt objects","Near-Earth asteroids"],3,"Their orbits approach or cross Earth's."],
    ["solarsys","A space rock that survives its fall and lands on the ground is a…",["Meteor","Meteorite","Comet","Meteoroid shower"],1,"Meteor = burns up in the air; meteorite = reaches the ground."],
    ["solarsys","Why are chondrite meteorites so valuable to scientists?",["They contain living organisms","They come from Mars","They are unmelted, undifferentiated building blocks of the early solar system","They are pure iron"],2,"Their composition matches the Sun's (non-volatile elements): windows into the early Solar System."],
    ["craters","Craters are better preserved on the Moon than on Earth because the Moon has…",["More impacts today","No atmosphere, no weathering and no plate tectonics","Softer rock","A magnetic field"],1,"On Earth, erosion and subduction erase craters."],
    ["craters","The first stage of crater formation is…",["Collapse of the walls","Formation of a central peak","Compression of rock and an outward-moving shock wave","Filling with lava"],2,"Then rebound blows out ejecta; then (large craters) walls collapse and a central peak forms."],
    ["craters","Large craters have terraced walls and a central peak because…",["Volcanoes erupt inside them","Steep walls exceed the angle of repose and collapse inward, and rock rebounds at the center","The impactor stays as a peak","Wind erodes the rim"],1,"Crater-wall collapse is gravity-driven mass wasting."],
    ["craters","The Chicxulub crater is…",["~1 km wide in Arizona, ~50,000 years old","~200 km wide in the Yucatán, linked to the K-Pg extinction","Chesapeake Bay, 35 million years old","The largest crater on the Moon"],1,"The one Earth crater the study guide says to remember."],
    ["craters","Evidence that an impact ended the Cretaceous first came from…",["A worldwide iridium-rich layer","Fossilized dinosaur eggs","Ice cores","Tree rings"],0,"Iridium is rare at Earth's surface but common in meteorites (Alvarez)."],
    ["impacteffects","Which statement about impact frequency is correct?",["Large impacts are more common than small ones","All sizes of impact are equally common","Small impacts are very common; large ones are very rare","Impacts happen on a fixed schedule"],2,"Same frequency–size logic as floods: a probability per year."],
    ["impacteffects","A Tunguska-class (moderate) impact is best described as…",["Harmless shooting star","A city-killer airburst, roughly once per century","A global extinction event","A daily event"],1,"Damage similar to a large nuclear bomb."],
    ["impacteffects","Shortly after a large impact, dust in the atmosphere would…",["Warm Earth by trapping heat","Block sunlight and cool Earth","Have no effect","Cause permanent ice ages"],1,"Later, CO₂ and water vapor cause warming."],
    ["impacteffects","Why would a large ocean impact cause long-term warming?",["It vaporizes water and seafloor limestone, releasing greenhouse gases (H₂O, CO₂)","It makes the oceans freeze","It adds iron to the air","It stops volcanoes"],0,"Vaporized limestone → CO₂; vaporized water → water vapor."],
    ["impacteffects","The 2013 Chelyabinsk event injured about 1,200 people mainly through…",["A crater","Lava","A shock wave from an airburst that broke windows","A tsunami"],2,"A ~20 m undetected asteroid exploded in the atmosphere."],
    ["impacteffects","Why are large impacts considered an important hazard to plan for?",["They are common","Their consequences are so devastating that the risk rivals floods or tornadoes","They happen every century","They only affect the ocean"],1,"Rare × devastating = significant risk."],
    ["mitigation","The first step in asteroid hazard mitigation is…",["Evacuating cities","Detection and tracking through the NASA Near Earth Object survey","Building bunkers","Launching nuclear weapons"],1,"You need to find it and know its orbit to get lead time."],
    ["mitigation","NASA's DART mission demonstrated…",["Landing humans on an asteroid","Mining an asteroid","Changing an asteroid's orbit by crashing a spacecraft into it","Destroying an asteroid with a bomb"],2,"Kinetic impactor test on Dimorphos (moon of Didymos), 2022."],
    ["mitigation","A gravitational tractor changes an asteroid's path by…",["Ramming it at high speed","Using mutual gravity between a massive spacecraft and the asteroid","Painting it to change its albedo","Drilling into it"],1,"Small steady force → acceleration (F = ma) → orbit shifts."],
    ["mitigation","Why is blowing up a threatening asteroid generally a bad idea?",["It is too expensive","It would fragment it into many pieces still headed for Earth","Bombs don't work in space","It would make the asteroid bigger"],1,"Redirection is preferred over destruction."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "spacem" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /* ================= DIAGRAMS ================= */
  const T = (x, y, s, opt) => {
    const o = opt || {};
    return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}"${o.c ? ` style="fill:var(--${o.c})"` : ""}>${s}</text>`;
  };
  const mk = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${color})"/></marker>`;
  const ar = (x1, y1, x2, y2, color, id, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" fill="none" stroke="var(--${color})" stroke-width="${w || 2.5}" marker-end="url(#${id})"/>`;
  const dots = (pts, color, r) => pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r || 2.5}" fill="var(--${color})"/>`).join("");
  const rock = (cx, cy, s, color) => {
    const k = s || 1;
    const P = [[-10, -4], [-4, -10], [6, -9], [11, -2], [8, 8], [-2, 10], [-10, 5]].map((p) => `${cx + p[0] * k},${cy + p[1] * k}`).join(" ");
    return `<polygon points="${P}" fill="var(--${color || "label2"})" stroke="var(--label)" stroke-width="1"/>`;
  };

  /* --- 1. Solar system map --- */
  const svgSolar = `<svg viewBox="0 0 560 500" role="img" aria-label="Not-to-scale map of the solar system: Sun, inner planets, the main asteroid belt between Mars and Jupiter, Trojan asteroids in Jupiter's orbit, a near-Earth asteroid orbit crossing Earth's orbit; comets come from the Kuiper belt and the far Oort cloud; and the names meteoroid, meteor and meteorite">`
    + `<defs>${mk("spsol-ah", "label2")}</defs>`
    + T(280, 22, "Where the space rocks live (not to scale)", { fs: 16 })
    /* orbits */
    + `<circle cx="140" cy="185" r="20" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + `<circle cx="140" cy="185" r="30" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + `<circle cx="140" cy="185" r="42" fill="none" stroke="var(--blue)" stroke-width="2.5"/>`
    + `<circle cx="140" cy="185" r="54" fill="none" stroke="var(--red)" stroke-width="1.5"/>`
    + `<circle cx="140" cy="185" r="74" fill="none" stroke="var(--label2)" stroke-width="14" stroke-dasharray="2 4" stroke-opacity="0.8"/>`
    + `<circle cx="140" cy="185" r="104" fill="none" stroke="var(--orange)" stroke-width="2"/>`
    /* near-Earth asteroid orbit */
    + `<ellipse cx="128" cy="192" rx="40" ry="20" transform="rotate(-25 128 192)" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3"/>`
    /* bodies */
    + `<circle cx="140" cy="185" r="9" fill="var(--orange)"/>`
    + `<circle cx="98" cy="185" r="4.5" fill="var(--blue)"/>`
    + `<circle cx="194" cy="185" r="3.5" fill="var(--red)"/>`
    + `<circle cx="220" cy="118" r="9" fill="var(--orange)" stroke="var(--label)" stroke-width="1"/>`
    + dots([[118, 81], [126, 85], [122, 77], [236, 223], [243, 218], [239, 229]], "green", 2.6)
    + T(220, 100, "Jupiter", { fs: 12, c: "orange" })
    + T(122, 68, "Trojans", { fs: 12, c: "green" })
    + `<text x="98" y="174" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--blue);paint-order:stroke;stroke:var(--bg2);stroke-width:3px">Earth</text>`
    /* right panel */
    + `<rect x="292" y="44" width="262" height="82" rx="10" fill="var(--bg2)" stroke="var(--teal)" stroke-width="2"/>`
    + T(423, 64, "KUIPER BELT", { fs: 14, c: "teal" })
    + T(423, 82, "~30–50 AU, just past Neptune", { fs: 12, fw: 600 })
    + T(423, 99, "short-period comets (under 200 yr)", { fs: 12, fw: 600 })
    + T(423, 116, "e.g. Halley's comet; Pluto lives here", { fs: 12, fw: 600, c: "label2" })
    + `<rect x="292" y="134" width="262" height="82" rx="10" fill="var(--bg2)" stroke="var(--blue)" stroke-width="2"/>`
    + T(423, 154, "OORT CLOUD", { fs: 14, c: "blue" })
    + T(423, 172, "~50,000 AU, a ball all around us", { fs: 12, fw: 600 })
    + T(423, 189, "long-period comets (over 200 yr)", { fs: 12, fw: 600 })
    + T(423, 206, "arrive from every angle", { fs: 12, fw: 600, c: "label2" })
    + `<rect x="292" y="224" width="262" height="76" rx="10" fill="var(--bg2)" stroke="var(--orange)" stroke-width="2"/>`
    + T(423, 244, "JUPITER'S GRAVITY", { fs: 14, c: "orange" })
    + T(423, 262, "kept the belt from becoming a planet", { fs: 12, fw: 600 })
    + T(423, 279, "and kicks rocks into orbits", { fs: 12, fw: 600 })
    + T(423, 295, "that cross Earth's path", { fs: 12, fw: 600 })
    /* legend */
    + `<line x1="20" y1="318" x2="44" y2="318" stroke="var(--blue)" stroke-width="2.5"/>` + T(52, 322, "Earth's orbit (1 AU), Sun at center", { a: "start", fs: 12, fw: 600 })
    + `<line x1="20" y1="338" x2="44" y2="338" stroke="var(--label2)" stroke-width="10" stroke-dasharray="2 4"/>` + T(52, 342, "main asteroid belt (Mars–Jupiter)", { a: "start", fs: 12, fw: 600 })
    + dots([[28, 358], [36, 358]], "green", 2.6) + T(52, 362, "Trojans (share Jupiter's orbit)", { a: "start", fs: 12, fw: 600 })
    + `<line x1="292" y1="318" x2="316" y2="318" stroke="var(--red)" stroke-width="1.5"/>` + T(324, 322, "Mars' orbit", { a: "start", fs: 12, fw: 600 })
    + `<line x1="292" y1="338" x2="316" y2="338" stroke="var(--orange)" stroke-width="2"/>` + T(324, 342, "Jupiter's orbit", { a: "start", fs: 12, fw: 600 })
    + `<line x1="292" y1="358" x2="316" y2="358" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3"/>` + T(324, 362, "near-Earth asteroid: crosses Earth!", { a: "start", fs: 12, fw: 700, c: "red" })
    /* naming strip */
    + `<line x1="16" y1="380" x2="544" y2="380" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(280, 400, "Same rock, different name depending on where it is", { fs: 14 })
    + rock(92, 428, 1, "label2")
    + `<rect x="210" y="414" width="140" height="28" rx="6" fill="var(--blue)" fill-opacity="0.15" stroke="none"/>`
    + `<line x1="240" y1="418" x2="300" y2="436" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>`
    + `<circle cx="304" cy="437" r="4" fill="var(--orange)"/>`
    + `<rect x="410" y="436" width="110" height="8" fill="var(--fill)" stroke="var(--label)" stroke-width="1"/>`
    + rock(466, 428, 0.8, "label2")
    + ar(124, 428, 196, 428, "label2", "spsol-ah", 2) + ar(362, 428, 404, 428, "label2", "spsol-ah", 2)
    + T(92, 462, "METEOROID", { fs: 13 }) + T(92, 478, "a rock in space", { fs: 12, fw: 600 })
    + T(280, 462, "METEOR", { fs: 13, c: "orange" }) + T(280, 478, "burns up in the air", { fs: 12, fw: 600 }) + T(280, 494, "(a shooting star)", { fs: 12, fw: 600, c: "label2" })
    + T(466, 462, "METEORITE", { fs: 13, c: "teal" }) + T(466, 478, "lands on the ground", { fs: 12, fw: 600 }) + T(466, 494, "= sample of early solar system", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* --- 2. Crater formation --- */
  const svgCraters = `<svg viewBox="0 0 560 430" role="img" aria-label="Three stages of impact crater formation in cross-section: initial impact compresses rock and sends a shock wave; rebound blows ejecta out of the crater; in large craters steep walls collapse into terraces and a central peak forms. A fact box on the Chicxulub crater, and a note that the Moon preserves craters">`
    + `<defs>${mk("spcra-or", "orange")}${mk("spcra-te", "teal")}${mk("spcra-re", "red")}</defs>`
    + T(280, 22, "How an impact crater forms", { fs: 16 })
    /* panel frames */
    + `<rect x="8" y="34" width="268" height="152" rx="10" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + `<rect x="284" y="34" width="268" height="152" rx="10" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + `<rect x="8" y="194" width="268" height="152" rx="10" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + `<rect x="284" y="194" width="268" height="152" rx="10" fill="var(--bg2)" stroke="var(--red)" stroke-width="2"/>`
    /* P1 initial impact */
    + T(142, 54, "1. Impact: squeeze + shock wave", { fs: 13, c: "red" })
    + `<rect x="18" y="106" width="248" height="72" fill="var(--fill)" stroke="none"/>`
    + `<line x1="18" y1="106" x2="266" y2="106" stroke="var(--label)" stroke-width="2"/>`
    + `<line x1="96" y1="66" x2="132" y2="98" stroke="var(--orange)" stroke-width="4" stroke-linecap="round" stroke-opacity="0.7"/>`
    + `<circle cx="140" cy="103" r="8" fill="var(--label2)" stroke="var(--label)" stroke-width="1"/>`
    + `<path d="M115,106 A25,25 0 0 0 165,106" fill="none" stroke="var(--red)" stroke-width="2.5"/>`
    + `<path d="M98,106 A42,42 0 0 0 182,106" fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="5 3"/>`
    + `<path d="M82,106 A58,58 0 0 0 198,106" fill="none" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="3 4"/>`
    + T(214, 82, "fast rock", { fs: 12, fw: 600, c: "label2" })
    + T(142, 174, "shock wave races out; rock flash-melts", { fs: 12, fw: 600 })
    /* P2 rebound */
    + T(418, 54, "2. Rebound: material blown out", { fs: 13, c: "orange" })
    + `<path d="M294,106 L378,106 Q418,152 458,106 L542,106 L542,178 L294,178 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + ar(398, 114, 360, 70, "orange", "spcra-or") + ar(418, 120, 418, 68, "orange", "spcra-or") + ar(438, 114, 476, 70, "orange", "spcra-or")
    + dots([[340, 80], [352, 92], [492, 80], [482, 94], [404, 64], [432, 64]], "label2", 2.5)
    + T(330, 100, "ejecta", { fs: 12, c: "orange" })
    + T(418, 170, "squeezed rock springs back", { fs: 12, fw: 600 })
    /* P3 collapse + peak */
    + T(142, 214, "3. Big craters: walls slump, peak", { fs: 13, c: "teal" })
    + `<path d="M18,268 L48,268 L60,278 L70,278 L82,292 L92,292 L106,310 Q124,316 130,304 L142,288 L154,304 Q160,316 178,310 L192,292 L202,292 L214,278 L224,278 L236,268 L266,268 L266,338 L18,338 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + ar(54, 258, 84, 284, "teal", "spcra-te") + ar(230, 258, 200, 284, "teal", "spcra-te")
    + ar(142, 330, 142, 296, "orange", "spcra-or")
    + T(142, 236, "walls too steep (above the angle", { fs: 12, fw: 600 })
    + T(142, 252, "of repose) slide in → terraces", { fs: 12, fw: 600 })
    + T(156, 330, "central peak", { fs: 12, c: "orange", a: "start" })
    /* P4 Chicxulub */
    + T(418, 216, "REMEMBER: CHICXULUB", { fs: 15, c: "red" })
    + T(418, 238, "Yucatán Peninsula, Mexico", { fs: 13, fw: 600 })
    + T(418, 258, "crater ~200 km wide", { fs: 13, fw: 600 })
    + T(418, 278, "asteroid ~10 km across", { fs: 13, fw: 600 })
    + T(418, 298, "~66 million years ago", { fs: 13, fw: 600 })
    + T(418, 318, "→ K-Pg extinction (dinosaurs)", { fs: 13, c: "red" })
    + T(418, 336, "clue: iridium-rich layer worldwide", { fs: 12, fw: 600, c: "label2" })
    /* bottom note */
    + `<rect x="8" y="358" width="544" height="64" rx="10" fill="var(--bg2)" stroke="var(--blue)" stroke-width="1.5"/>`
    + T(280, 382, "Why study the Moon? No air, no weathering, no plate tectonics", { fs: 13, c: "blue" })
    + T(280, 402, "→ craters stay preserved. On Earth, erosion and subduction erase most.", { fs: 12, fw: 600 })
    + T(280, 416, "Tiny rock, huge hole: 1 km Meteor Crater (Arizona) came from a ~30 m rock.", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* --- 3. Impact frequency and effects --- */
  const svgImpact = `<svg viewBox="0 0 560 490" role="img" aria-label="Impact frequency versus size: small impactors are very common and large ones very rare. A table of small, moderate, large and catastrophic impacts with how often they happen and their effects, and the hot, cold, then warm climate sequence after a large impact">`
    + `<defs>${mk("spimp-ah", "label2")}${mk("spimp-or", "orange")}</defs>`
    + T(280, 22, "Small hits are common, big hits are rare", { fs: 16 })
    /* axes */
    + `<line x1="60" y1="40" x2="60" y2="186" stroke="var(--label)" stroke-width="2" marker-start="url(#spimp-ah)"/>`
    + `<line x1="60" y1="186" x2="546" y2="186" stroke="var(--label)" stroke-width="2" marker-end="url(#spimp-ah)"/>`
    + `<text x="44" y="116" text-anchor="middle" font-size="12" font-weight="700" transform="rotate(-90 44 116)">how often</text>`
    + T(546, 182, "impactor size →", { fs: 12, fw: 600, c: "label2", a: "end" })
    /* line + points (both axes logarithmic) */
    + `<line x1="80" y1="52" x2="520" y2="150" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/>`
    + dots([[80, 52], [190, 76.5], [300, 101], [520, 150]], "red", 4.5)
    + `<line x1="190" y1="82" x2="190" y2="186" stroke="var(--sep-opaque)" stroke-width="1" stroke-dasharray="3 3"/>`
    + `<line x1="300" y1="107" x2="300" y2="186" stroke="var(--sep-opaque)" stroke-width="1" stroke-dasharray="3 3"/>`
    + `<line x1="520" y1="156" x2="520" y2="186" stroke="var(--sep-opaque)" stroke-width="1" stroke-dasharray="3 3"/>`
    + T(112, 56, "SMALL = very common", { fs: 13, c: "green", a: "start" })
    + T(500, 166, "HUGE = very rare", { fs: 13, c: "red", a: "end" })
    + T(80, 202, "dust", { fs: 12, fw: 600 })
    + T(190, 202, "~1 m: ~1/yr", { fs: 12, fw: 600 })
    + T(300, 202, "Tunguska: ~1/century", { fs: 12, fw: 600 })
    + T(548, 202, "~10 km: ~1 per 100 Myr", { fs: 12, fw: 600, a: "end" })
    + T(420, 70, "same idea as the", { fs: 12, fw: 600, c: "blue" })
    + T(420, 86, "100-year flood: a chance", { fs: 12, fw: 600, c: "blue" })
    + T(420, 102, "per year, not a schedule", { fs: 12, fw: 600, c: "blue" })
    /* ladder */
    + `<line x1="8" y1="216" x2="552" y2="216" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(16, 234, "size class", { fs: 12, c: "label2", a: "start" }) + T(132, 234, "how often (avg)", { fs: 12, c: "label2", a: "start" }) + T(282, 234, "what happens", { fs: 12, c: "label2", a: "start" })
    + T(16, 258, "SMALL", { fs: 13, c: "green", a: "start" }) + T(132, 258, "constant to yearly", { fs: 12, fw: 600, a: "start" })
    + T(282, 258, "meteors, shooting stars, bolides", { fs: 12, fw: 600, a: "start" }) + T(282, 273, "little or no damage", { fs: 12, fw: 600, a: "start", c: "label2" })
    + `<line x1="8" y1="282" x2="552" y2="282" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(16, 300, "MODERATE", { fs: 13, c: "orange", a: "start" }) + T(132, 300, "~once a century", { fs: 12, fw: 600, a: "start" })
    + T(282, 300, "Tunguska-class airburst: like a", { fs: 12, fw: 600, a: "start" }) + T(282, 315, "big nuclear bomb, a city killer", { fs: 12, fw: 600, a: "start", c: "label2" })
    + `<line x1="8" y1="324" x2="552" y2="324" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(16, 342, "LARGE", { fs: 13, c: "red", a: "start" }) + T(132, 342, "~once / 100,000 yr", { fs: 12, fw: 600, a: "start" })
    + T(282, 342, "local-to-regional catastrophe:", { fs: 12, fw: 600, a: "start" }) + T(282, 357, "wrecks an area like a small country", { fs: 12, fw: 600, a: "start", c: "label2" })
    + `<line x1="8" y1="366" x2="552" y2="366" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(16, 384, "CATASTROPHIC", { fs: 13, c: "red", a: "start" }) + T(132, 384, "~once / million yr", { fs: 12, fw: 600, a: "start" })
    + T(282, 384, "global: fires, dark skies, climate", { fs: 12, fw: 600, a: "start" }) + T(282, 399, "swings; could kill over 1.5 billion", { fs: 12, fw: 600, a: "start", c: "label2" })
    /* climate sequence */
    + `<line x1="8" y1="410" x2="552" y2="410" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(280, 428, "After a BIG impact the climate swings (plus a tsunami if it hits ocean, ~2/3 chance)", { fs: 12, c: "label" })
    + `<rect x="10" y="436" width="164" height="50" rx="8" fill="var(--bg2)" stroke="var(--red)" stroke-width="2"/>`
    + `<rect x="198" y="436" width="164" height="50" rx="8" fill="var(--bg2)" stroke="var(--blue)" stroke-width="2"/>`
    + `<rect x="386" y="436" width="164" height="50" rx="8" fill="var(--bg2)" stroke="var(--orange)" stroke-width="2"/>`
    + ar(176, 461, 194, 461, "orange", "spimp-or", 2) + ar(364, 461, 382, 461, "orange", "spimp-or", 2)
    + T(92, 454, "HOT (hours–days)", { fs: 12, c: "red" }) + T(92, 472, "hot dust → wildfires", { fs: 12, fw: 600 })
    + T(280, 454, "COLD (weeks–years)", { fs: 12, c: "blue" }) + T(280, 472, "dust blocks sunlight", { fs: 12, fw: 600 })
    + T(468, 454, "WARM (yrs–1000s yr)", { fs: 12, c: "orange" }) + T(468, 472, "CO₂ (limestone) + H₂O", { fs: 12, fw: 600 })
    + `</svg>`;

  /* --- 4. Mitigation --- */
  const svgMitig = `<svg viewBox="0 0 560 440" role="img" aria-label="Planetary defense in three steps: find near-Earth asteroids with the NASA NEO telescope survey; DART crashed a spacecraft into Dimorphos, the moon of Didymos, to change its orbit; a gravitational tractor hovers a heavy spacecraft beside an asteroid so gravity slowly pulls it. Below, a small early nudge turns a hit into a miss, and blowing the asteroid up is a bad idea">`
    + `<defs>${mk("spmit-re", "red")}${mk("spmit-gr", "green")}${mk("spmit-or", "orange")}${mk("spmit-te", "teal")}</defs>`
    + T(280, 22, "Planetary defense: find it, then nudge it", { fs: 16 })
    + `<rect x="8" y="34" width="176" height="196" rx="10" fill="none" stroke="var(--blue)" stroke-width="1.5"/>`
    + `<rect x="192" y="34" width="176" height="196" rx="10" fill="none" stroke="var(--red)" stroke-width="1.5"/>`
    + `<rect x="376" y="34" width="176" height="196" rx="10" fill="none" stroke="var(--teal)" stroke-width="1.5"/>`
    /* A: find it */
    + T(96, 54, "1. FIND IT", { fs: 14, c: "blue" })
    + `<rect x="34" y="104" width="54" height="14" rx="3" transform="rotate(-30 61 111)" fill="var(--label2)" stroke="var(--label)" stroke-width="1"/>`
    + `<line x1="60" y1="116" x2="46" y2="150" stroke="var(--label)" stroke-width="2"/>`
    + `<line x1="62" y1="116" x2="78" y2="150" stroke="var(--label)" stroke-width="2"/>`
    + `<line x1="86" y1="94" x2="140" y2="70" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="4 3"/>`
    + rock(152, 72, 1, "label2")
    + T(96, 172, "NASA NEO survey:", { fs: 12, c: "blue" })
    + T(96, 188, "telescopes find near-Earth", { fs: 12, fw: 600 })
    + T(96, 204, "asteroids, measure size +", { fs: 12, fw: 600 })
    + T(96, 220, "orbit, predict approaches", { fs: 12, fw: 600 })
    /* B: DART */
    + T(280, 54, "2. DART: SMACK IT", { fs: 14, c: "red" })
    + `<circle cx="252" cy="100" r="40" fill="none" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="4 3"/>`
    + `<circle cx="252" cy="100" r="22" fill="var(--label2)" fill-opacity="0.45" stroke="var(--label)" stroke-width="1"/>`
    + `<circle cx="292" cy="100" r="7" fill="var(--label2)" stroke="var(--label)" stroke-width="1"/>`
    + `<rect x="344" y="66" width="14" height="10" fill="var(--blue)" stroke="var(--label)" stroke-width="1"/>`
    + ar(346, 76, 301, 95, "red", "spmit-re")
    + `<polygon points="292,88 296,96 304,96 297,101 300,110 292,104 284,110 287,101 280,96 288,96" fill="var(--orange)" fill-opacity="0.85"/>`
    + T(252, 154, "Didymos", { fs: 12, fw: 600 })
    + T(300, 128, "Dimorphos", { fs: 12, fw: 600, a: "start" })
    + T(280, 172, "kinetic impactor (2022):", { fs: 12, c: "red" })
    + T(280, 188, "spacecraft crashed into", { fs: 12, fw: 600 })
    + T(280, 204, "Dimorphos and changed", { fs: 12, fw: 600 })
    + T(280, 220, "its orbit. It worked!", { fs: 12, fw: 600 })
    /* C: gravity tractor */
    + T(464, 54, "3. GRAVITY TRACTOR", { fs: 14, c: "teal" })
    + rock(420, 104, 1.6, "label2")
    + `<rect x="500" y="96" width="18" height="14" fill="var(--blue)" stroke="var(--label)" stroke-width="1"/>`
    + `<line x1="442" y1="103" x2="496" y2="103" stroke="var(--teal)" stroke-width="2.5" marker-start="url(#spmit-te)" marker-end="url(#spmit-te)"/>`
    + T(469, 92, "gravity", { fs: 12, c: "teal" })
    + ar(416, 130, 446, 142, "orange", "spmit-or", 2)
    + T(470, 152, "slow pull", { fs: 12, fw: 600, c: "orange" })
    + T(464, 172, "heavy spacecraft hovers", { fs: 12, c: "teal" })
    + T(464, 188, "beside it; mutual gravity", { fs: 12, fw: 600 })
    + T(464, 204, "(F = ma) slowly bends", { fs: 12, fw: 600 })
    + T(464, 220, "its orbit. No contact.", { fs: 12, fw: 600 })
    /* bottom: nudge early */
    + T(280, 258, "A tiny nudge EARLY becomes a big miss LATER", { fs: 14 })
    + `<circle cx="504" cy="338" r="26" fill="var(--blue)" fill-opacity="0.55" stroke="var(--blue)" stroke-width="2"/>`
    + T(504, 384, "Earth", { fs: 12, c: "blue" })
    + rock(48, 338, 1, "label2")
    + `<line x1="62" y1="338" x2="474" y2="338" stroke="var(--red)" stroke-width="2.5" stroke-dasharray="7 4" marker-end="url(#spmit-re)"/>`
    + `<path d="M62,336 Q300,318 500,282" fill="none" stroke="var(--green)" stroke-width="3" marker-end="url(#spmit-gr)"/>`
    + ar(70, 360, 70, 344, "orange", "spmit-or", 2.5)
    + T(70, 376, "nudge", { fs: 12, c: "orange" })
    + T(280, 358, "original path: HIT", { fs: 13, c: "red" })
    + T(300, 300, "after the nudge: MISS", { fs: 13, c: "green" })
    + `<rect x="8" y="396" width="544" height="38" rx="10" fill="var(--bg2)" stroke="var(--red)" stroke-width="1.5"/>`
    + T(280, 420, "Don't blow it up (Armageddon): one rock becomes many pieces still coming", { fs: 12, c: "red" })
    + `</svg>`;

  Object.assign(W.DIAGRAMS, {
    solarsys: { svg: svgSolar, cap: "Leftover debris from solar system formation: rocky asteroids in the main belt between Mars and Jupiter (plus Trojans in Jupiter's orbit), icy comets in the Kuiper belt and the far Oort cloud. Jupiter's gravity stirs orbits; near-Earth asteroids that cross Earth's orbit are the main hazard. Meteoroid in space, meteor in the air, meteorite on the ground." },
    craters: { svg: svgCraters, cap: "Crater formation: (1) impact compresses rock and sends out a shock wave, (2) rebound blows out ejecta, (3) in big craters walls steeper than the angle of repose slump into terraces and a central peak rises. Remember Chicxulub: ~200 km, ~10 km asteroid, ~66 Myr ago, K-Pg extinction." },
    impacteffects: { svg: svgImpact, cap: "Frequency vs size works like flood recurrence: small impacts are constant, big ones rare. Effects climb from harmless meteors to Tunguska-class city killers to global catastrophes; a big impact brings fires, then cold from dust, then greenhouse warming, plus a tsunami if it hits ocean." },
    mitigation: { svg: svgMitig, cap: "Mitigation: find near-Earth asteroids early (NASA NEO survey), then redirect them, either by crashing into them (DART, a kinetic impactor, 2022) or by tugging with a gravitational tractor. A small early nudge turns a hit into a miss; blowing it up just makes many pieces." }
  });

  /* ================= GLOSSARY ================= */
  const G = [
    { term: "Asteroid", aka: ["asteroids"], first: true,
      kid: "An asteroid is a big space rock, made of stone or metal, left over from when the planets formed. Most of them circle the Sun between Mars and Jupiter.",
      exam: "A rocky (silicate) and/or metallic body left over from solar system formation (non-accreted debris), found mainly in the main belt between Mars and Jupiter, the minor inner belts, the Trojans, and near-Earth orbits.",
      example: "Chelyabinsk (2013) was a ~20 m near-Earth asteroid; Ceres is the largest object in the main belt.",
      remember: "ASTEROID = ROCK. 'A' for 'a rock'.",
      related: ["solarsys", "impacteffects"] },
    { term: "Comet", aka: ["comets", "dirty snowball"], first: true,
      kid: "A comet is a dirty snowball from the far edge of the solar system: ice mixed with dust. When it comes near the Sun it can grow a glowing tail.",
      exam: "An icy, volatile-rich body ('dirty snowball') from the outer solar system; short-period comets (under 200 yr) come from the Kuiper belt, long-period comets (over 200 yr) from the Oort cloud.",
      example: "Halley's comet returns about every 76 years (short-period).",
      remember: "COMET = COLD (ice), from far Out.",
      related: ["solarsys"] },
    { term: "Meteoroid", aka: ["meteoroids"], first: true,
      kid: "A meteoroid is a small space rock or bit of dust floating in space, before it hits our air.",
      exam: "The general term for small bodies in space, mostly fragments of asteroids and secondarily of comets; called meteors if they burn up in the atmosphere and meteorites if they reach the ground.",
      example: "An estimated 100 billion meteoroids enter the atmosphere each day, mostly dust-sized.",
      remember: "-OID = 'on its way' (still in space).",
      related: ["solarsys"] },
    { term: "Meteor", aka: ["meteors"],
      kid: "A meteor is the streak of light when a space rock burns up in our air. People call it a shooting star.",
      exam: "A meteoroid that enters the atmosphere and burns up (glowing ~100 km up, burned up by ~60 km), heated as its lost gravitational potential energy turns to heat after it reaches terminal velocity.",
      example: "The Leonid meteor shower comes from particles left by a comet.",
      remember: "Meteor = in the air; it never touches the ground.",
      related: ["solarsys", "impacteffects"] },
    { term: "Meteorite", aka: ["meteorites"], first: true,
      kid: "A meteorite is a space rock that made it all the way to the ground. You can pick it up!",
      exam: "A rock that originates in space and survives its fall to a planet's surface; meteorites are direct extraterrestrial samples, and unaltered ones (chondrites) are windows into the early Solar System.",
      example: "Antarctica is the best place to find meteorites: dark rocks on ice, concentrated by flowing ice and wind.",
      remember: "Meteor-ITE = it landed on the earth (-ite like a rock name).",
      related: ["solarsys"] },
    { term: "Shooting star", aka: ["shooting stars"],
      kid: "A shooting star isn't a star at all. It's a tiny grain of space sand burning up high in the sky.",
      exam: "The brief flash of a sand-grain-sized (~1 mm) meteoroid vaporizing about 60 km above the ground.",
      example: "Meteor showers like the Perseids (August) produce many shooting stars.",
      remember: "Grain of sand, big flash.",
      related: ["solarsys", "impacteffects"] },
    { term: "Cosmic dust", aka: ["space dust", "micrometeorites"],
      kid: "Cosmic dust is space dust so tiny it floats down gently and lands without burning.",
      exam: "Micron-sized (10⁻⁶ m) particles that fall slowly and cool quickly, reaching the surface without melting or vaporizing; the most frequent impactors.",
      example: "A micron-sized particle hits Earth roughly every 30 microseconds.",
      remember: "Too small to burn.",
      related: ["solarsys", "impacteffects"] },
    { term: "Bolide", aka: ["bolides", "fireball"],
      kid: "A bolide is an extra-bright fireball from a bigger space rock exploding in the sky. Usually it's just a cool light show.",
      exam: "A large, bright meteor/fireball that may explode in the atmosphere; small bolides (up to a few megatons) typically cause little or no damage.",
      example: "Lecture's 'small' impact class: like a fireworks display.",
      remember: "BOLIDE: a BOLD, bright meteor.",
      related: ["impacteffects"] },
    { term: "Main asteroid belt", aka: ["asteroid belt", "main belt"],
      kid: "The main asteroid belt is a huge ring of space rocks between Mars and Jupiter. Jupiter's pull kept them from ever sticking together into a planet.",
      exam: "The region between the orbits of Mars and Jupiter containing most asteroids; Jupiter's gravity (tidal disruption) prevented it from accreting into a planet. It is the main source of meteorites.",
      example: "Ceres is its largest body.",
      remember: "Mars–Jupiter = M.J. belt.",
      related: ["solarsys"] },
    { term: "Trojan asteroids", aka: ["Trojans", "Trojan"],
      kid: "Trojan asteroids are rocks that ride along in Jupiter's own path around the Sun, a bit ahead of it or a bit behind.",
      exam: "Asteroids clustered in Jupiter's orbit, leading or trailing the planet.",
      example: "Study guide: Trojan asteroids cluster in Jupiter's orbit.",
      remember: "Like soldiers marching with Jupiter (Trojan army).",
      related: ["solarsys"] },
    { term: "Kuiper belt", aka: ["Kuiper belt objects", "KBO"],
      kid: "The Kuiper belt is a flat ring of icy objects just past Neptune. It's where short-period comets come from. Pluto lives there.",
      exam: "A belt of icy cometary bodies roughly 30–50 AU from the Sun, just outside Neptune's orbit and near the plane of the planets; the source of short-period comets (under 200 yr).",
      example: "Pluto and Charon are Kuiper belt objects (dwarf planets).",
      remember: "Kuiper = Close(r) comets; Oort = Outermost.",
      related: ["solarsys"] },
    { term: "Oort cloud", aka: ["Oort"],
      kid: "The Oort cloud is a giant ball of icy comets surrounding the whole solar system, super far away. Long-period comets fall in from there.",
      exam: "A roughly spherical cloud of comets at about 50,000 AU, the source of long-period comets (over 200 yr), whose orbits are disturbed by passing stars, galactic tides and giant molecular clouds.",
      example: "Long-period comets enter from all angles, about half with retrograde orbits.",
      remember: "Oort = Outermost, all around (a ball, not a belt).",
      related: ["solarsys"] },
    { term: "Near-Earth asteroid", aka: ["near-Earth asteroids", "NEA", "near-Earth object", "NEO", "near Earth objects"],
      kid: "A near-Earth asteroid is a space rock whose path around the Sun comes close to Earth's path, or crosses it. These are the dangerous ones.",
      exam: "An asteroid whose orbit approaches or crosses Earth's (Amor, Apollo, Aten groups); the most hazardous objects from a natural-disaster perspective.",
      example: "Chelyabinsk (2013) and DART's target Didymos are near-Earth asteroids.",
      remember: "Near Earth = Nearly hits Earth.",
      related: ["solarsys", "mitigation"] },
    { term: "Kirkwood gaps", aka: ["Kirkwood gap"],
      kid: "Kirkwood gaps are empty lanes in the asteroid belt. Any rock that drifts into one gets kicked out by Jupiter, sometimes toward Earth.",
      exam: "Gaps in the main asteroid belt at orbital resonances with Jupiter; bodies entering them are perturbed onto elliptical, Earth-crossing orbits, a main source of meteorites.",
      example: "Like pushing a swing in rhythm: the resonance amplifies Jupiter's tug.",
      remember: "Kirkwood = Kicked-out lanes.",
      related: ["solarsys"] },
    { term: "Orbital pumping", aka: ["gravitational orbital pumping"],
      kid: "Orbital pumping is when a giant planet's gravity keeps tugging a small object forward, giving it energy and pushing it to a bigger, farther orbit.",
      exam: "Gravitational interaction in which a large planet (mainly Jupiter) transfers orbital energy to a smaller body, raising its orbit and ejecting debris to the outer solar system (resupplying the Oort cloud).",
      example: "Much non-accreted debris was pumped outward by Jupiter.",
      remember: "Jupiter pumps them up and out.",
      related: ["solarsys"] },
    { term: "Chondrite", aka: ["chondrites"],
      kid: "A chondrite is a kind of meteorite that was never melted, so it's like an untouched brick from when the planets were built.",
      exam: "An unmelted, undifferentiated stony meteorite whose non-volatile element abundances match the Sun's; it preserves the original building blocks of the solar system and planets.",
      example: "Scientists compare chondrites with the solar atmosphere to learn Earth's starting ingredients.",
      remember: "Chondrite = original (never cooked) recipe.",
      related: ["solarsys"] },
    { term: "Astronomical unit", aka: ["AU", "astronomical units"],
      kid: "An astronomical unit is the distance from the Earth to the Sun. Scientists use it as a giant ruler for space.",
      exam: "Earth's mean distance from the Sun, about 150 million km; used to express solar system distances (Jupiter ~5 AU, Neptune ~30 AU).",
      example: "The Kuiper belt is ~30–50 AU out; the Oort cloud ~50,000 AU.",
      remember: "1 AU = 1 Earth–Sun trip.",
      related: ["solarsys"] },
    { term: "Impact crater", aka: ["crater", "craters"],
      kid: "An impact crater is the big bowl-shaped hole a space rock blasts in the ground. It is much bigger than the rock that made it.",
      exam: "A depression formed by a hypervelocity impact: compression and shock wave, rebound and ejection of material, and (for large craters) wall collapse into terraces with a central peak.",
      example: "Meteor (Barringer) Crater, Arizona: 1 km wide from a ~30 m impactor.",
      remember: "Small rock, big bowl.",
      related: ["craters"] },
    { term: "Shock wave", aka: ["shockwave", "shock front"],
      kid: "A shock wave is a super-fast wave of squeezing that races out from an impact or explosion, like a sonic boom.",
      exam: "A compressional wave with an abrupt jump in density moving outward from an impact; in rock it causes melting and shattering, and in air (airbursts) it damages buildings.",
      example: "Chelyabinsk's atmospheric shock wave blew out windows, injuring ~1,200 people.",
      remember: "Shock = sudden squeeze.",
      related: ["craters", "impacteffects"] },
    { term: "Ejecta", aka: ["ejecta rays", "ejecta blanket"],
      kid: "Ejecta is all the rock and dust thrown out of a crater when it forms, like a splash.",
      exam: "Material blown outward from a crater during the rebound/decompression stage, often forming radial rays around lunar craters.",
      example: "The Moon's Tycho crater has bright ejecta rays.",
      remember: "Eject = thrown out.",
      related: ["craters"] },
    { term: "Central peak", aka: ["central peaks"],
      kid: "A central peak is the hill in the middle of a big crater, made when the walls slide in and rock bounces up.",
      exam: "A peak in the center of large craters formed as collapsing wall material flows inward and combines with rebounding rock.",
      example: "Tycho crater on the Moon has a classic central peak.",
      remember: "Walls fall in, middle pops up.",
      related: ["craters"] },
    { term: "Tektites", aka: ["tektite"],
      kid: "Tektites are little glassy blobs made when an impact melts rock, splashes it up, and it freezes in midair.",
      exam: "Refrozen droplets of impact melt ejected during crater formation; evidence of an impact.",
      example: "The Chesapeake Bay impact showered tektites over the southeastern US, Gulf of Mexico and Caribbean.",
      remember: "Tektite = tiny melted glass bead.",
      related: ["craters"] },
    { term: "Shocked quartz", aka: [],
      kid: "Shocked quartz is a mineral that got squished so hard by an impact that it has special damage marks only impacts can make.",
      exam: "Quartz deformed by the extreme pressures of an impact shock wave; a diagnostic sign of an impact.",
      example: "Found with tektites in drill cores from the Chesapeake Bay crater.",
      remember: "Shocked = hit by the shock wave.",
      related: ["craters"] },
    { term: "Lunar maria", aka: ["maria", "mare", "mare basalts"],
      kid: "The lunar maria are the dark patches on the Moon. They are lava that flooded giant craters long ago.",
      exam: "Dark basalt plains filling large lunar impact basins, formed by decompression melting of the lunar mantle after impacts excavated the crust.",
      example: "Visible as the dark 'face' on the Moon.",
      remember: "Maria = 'seas' in Latin, but they're lava.",
      related: ["craters"] },
    { term: "Chicxulub crater", aka: ["Chicxulub"],
      kid: "Chicxulub is the giant buried crater in Mexico from the asteroid that wiped out the dinosaurs.",
      exam: "An ~200 km impact crater on Mexico's Yucatán Peninsula, made by a ~10 km asteroid ~66 million years ago; linked to the K-Pg (K-T) mass extinction.",
      example: "Found by gravity, magnetic and seismic surveys after the Alvarez iridium discovery.",
      remember: "Say 'CHEEK-shoo-loob'. The dinosaur-killer crater.",
      related: ["craters", "impacteffects"] },
    { term: "Iridium anomaly", aka: ["iridium", "iridium layer"],
      kid: "The iridium anomaly is a thin rock layer all over the world with lots of a rare metal, iridium, that came from the dinosaur-killing asteroid.",
      exam: "A worldwide enrichment of iridium (rare at Earth's surface because it sank to the core, but common in meteorites) at the K-Pg boundary, discovered by Walter and Luis Alvarez; evidence for an impact.",
      example: "First found in Gubbio, Italy.",
      remember: "Iridium = 'I'm from space' metal.",
      related: ["craters"] },
    { term: "K-Pg extinction", aka: ["K-T extinction", "K-Pg", "K-T", "K/T event", "Cretaceous-Paleogene", "Cretaceous-Tertiary"],
      kid: "The K-Pg extinction is when the dinosaurs died out, about 66 million years ago, after a huge asteroid hit Mexico.",
      exam: "The Cretaceous–Paleogene (Cretaceous–Tertiary) mass extinction ~66 Myr ago caused by the Chicxulub impact; it ended the non-avian dinosaurs.",
      example: "Its energy release was compared in lecture to a magnitude ~12 earthquake.",
      remember: "K = Kreide (Cretaceous), Pg = Paleogene: before and after.",
      related: ["craters", "impacteffects"] },
    { term: "Tunguska event", aka: ["Tunguska"],
      kid: "In 1908 a space rock exploded in the sky over Siberia and knocked down a huge forest, but left no crater.",
      exam: "The June 1908 airburst ~8 km above Siberia, the largest impact in recorded human history; it flattened trees over a vast area but left no crater; whether comet or asteroid is still debated.",
      example: "A 'Tunguska-class' impact is a city killer expected about once a century.",
      remember: "Tunguska = Trees down, no crater.",
      related: ["impacteffects"] },
    { term: "Chelyabinsk event", aka: ["Chelyabinsk", "Chelyabinsk meteor"],
      kid: "In 2013 a bus-sized asteroid nobody had spotted exploded over a Russian city. The blast broke windows and hurt about 1,200 people.",
      exam: "The February 2013 airburst of a previously undetected ~20 m near-Earth asteroid entering at 19 km/s over Chelyabinsk, Russia (~20 Hiroshima bombs of energy); its shock wave injured ~1,200 people, mostly from broken glass.",
      example: "Largest object to reach Earth since Tunguska; some fragments landed.",
      remember: "Chelyabinsk = glass broke, nobody saw it coming.",
      related: ["impacteffects", "mitigation"] },
    { term: "Airburst", aka: ["air burst", "airbursts"],
      kid: "An airburst is when a space rock explodes in the sky before it hits the ground. The blast wave does the damage.",
      exam: "The explosion of an impactor in the atmosphere, releasing its energy as a blast and shock wave without forming a crater.",
      example: "Tunguska (1908) and Chelyabinsk (2013).",
      remember: "Air + burst = boom in the sky.",
      related: ["impacteffects"] },
    { term: "Near Earth Object Survey", aka: ["NEO survey", "NEO program", "Near Earth Object program", "Near-Earth Object Program"],
      kid: "The NEO survey is NASA's asteroid hunt: telescopes scan the sky to find rocks near Earth and figure out where they're going.",
      exam: "NASA's mitigation research program that uses telescope surveys to discover near-Earth objects, determine their sizes and orbits, and predict close approaches, providing warning time.",
      example: "As of 2022, only ~40% of near-Earth asteroids larger than 140 m had been found.",
      remember: "Step 1 of defense: you can't dodge what you can't see.",
      related: ["mitigation"] },
    { term: "DART mission", aka: ["DART", "Double Asteroid Redirection Test"],
      kid: "DART was a NASA spacecraft that crashed into a small asteroid on purpose in 2022, and it really changed the asteroid's path.",
      exam: "NASA's Double Asteroid Redirection Test: a kinetic impactor that struck Dimorphos, the moon of the binary asteroid Didymos, on September 26, 2022, measurably changing its orbit; Didymos was not a threat to Earth.",
      example: "A follow-up ESA mission (Hera) measured the new orbit and imaged the crater.",
      remember: "DART: throw a dart, nudge the target.",
      related: ["mitigation"] },
    { term: "Kinetic impactor", aka: ["kinetic impact"],
      kid: "A kinetic impactor is a spacecraft you crash into an asteroid to bump it off course.",
      exam: "An asteroid-deflection strategy that transfers momentum by deliberately colliding a spacecraft with the asteroid, changing its orbit; demonstrated by DART.",
      example: "DART hit Dimorphos in 2022.",
      remember: "Kinetic = moving; hit it with motion.",
      related: ["mitigation"] },
    { term: "Gravitational tractor", aka: ["gravity tractor"],
      kid: "A gravity tractor is a heavy spaceship that floats next to an asteroid and slowly pulls it off course with gravity, without touching it.",
      exam: "A proposed deflection strategy in which a massive spacecraft is parked near an asteroid so their mutual gravitational attraction slowly accelerates the asteroid (F = ma) and alters its orbit, with no contact.",
      example: "Mitigation strategy #2 on the study guide.",
      remember: "A tow truck that uses gravity instead of a rope.",
      related: ["mitigation"] },
    { term: "Planetary defense", aka: ["planetary defence"],
      kid: "Planetary defense means everything people do to protect Earth from space rocks: finding them, tracking them and pushing them away.",
      exam: "The detection, tracking and deflection of hazardous near-Earth objects, plus the international decision-making needed to act on a threat.",
      example: "Weber reading: the 2024 YR4 alert raised questions about who decides on a deflection.",
      remember: "Defense = detect + deflect + decide.",
      related: ["mitigation"] }
  ];
  const taken = new Set();
  W.GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => taken.add(String(n).toLowerCase())));
  G.forEach((g) => {
    if (taken.has(g.term.toLowerCase())) return;
    const aka = (g.aka || []).filter((n) => !taken.has(n.toLowerCase()));
    W.GLOSSARY.push(Object.assign({}, g, { aka, cat: "Space & impacts", first: !!g.first }));
    [g.term].concat(aka).forEach((n) => taken.add(n.toLowerCase()));
  });

  /* ================= MUSTKNOW ================= */
  W.MUSTKNOW.push({
    group: "Space objects & impacts",
    items: [
      { k: "Where asteroids and comets come from", v: "Non-accreted debris left over from solar system formation", trick: "'Leftover bricks and snowballs.'" },
      { k: "Asteroid locations", v: "Main belt between Mars and Jupiter; minor belts in the inner solar system; Trojans in Jupiter's orbit; near-Earth asteroids", trick: "'M.J. belt: Mars–Jupiter.'" },
      { k: "Comet sources", v: "Short-period (under 200 yr): Kuiper belt, ~30–50 AU past Neptune. Long-period (over 200 yr): Oort cloud, ~50,000 AU", trick: "'Kuiper Close, Oort Outermost.'" },
      { k: "Jupiter's role", v: "Its gravity kept the main belt from forming a planet and disturbs orbits into Earth-crossing paths", trick: "'Jupiter jumbles.'" },
      { k: "Most hazardous objects", v: "Near-Earth asteroids (orbits approach or cross Earth's)", trick: "'Near Earth = nearly hits Earth.'" },
      { k: "Meteoroid / meteor / meteorite", v: "In space / burns up in the air (shooting star) / reaches the ground. Meteorites (chondrites) = windows into the early Solar System", trick: "'-oid on its way, -or in the air, -ite on the ground.'" },
      { k: "Why the Moon shows craters", v: "No atmosphere, no weathering, no plate tectonics, so craters are preserved; Earth erases them", trick: "'Moon never cleans up.'" },
      { k: "Stages of crater formation", v: "Initial impact + shock wave → rebound from compression blows out ejecta → walls (above angle of repose) collapse, central peak forms", trick: "'Squeeze, Spring, Slump.'" },
      { k: "Chicxulub", v: "Yucatán, Mexico; ~200 km crater; ~10 km asteroid; ~66 Myr ago; K-Pg (K-T) extinction of the dinosaurs; iridium layer", trick: "'Chicxulub killed the dinos.'" },
      { k: "Impact frequency vs size", v: "Small = very common, large = very rare (like 100-year flood logic); ~1 m about yearly, ~10 km about once per 100 Myr", trick: "'Sand daily, mountains rarely.'" },
      { k: "Small / moderate / large / catastrophic", v: "Meteors and bolides (no damage) / Tunguska-class city killer (~once a century) / regional (small-country scale) / global (~once per million yr, >1.5 billion deaths)", trick: "'Sparkle, City, Country, Civilization.'" },
      { k: "Large impact effects on atmosphere and life", v: "Fires from hot ejecta → dust blocks sunlight (cold) → CO₂ from limestone + water vapor (warm); ocean hit → giant tsunami", trick: "'Fire, Freeze, Fever, Flood.'" },
      { k: "Tunguska and Chelyabinsk", v: "1908 Siberia airburst ~8 km up, trees flattened, no crater; 2013 Russia ~20 m undetected asteroid, shock wave, ~1,200 injured", trick: "'Trees down; glass broken.'" },
      { k: "Why plan for impacts", v: "Very rare but devastating, so the risk rivals floods or tornadoes", trick: "'Rare × huge = real risk.'" },
      { k: "Mitigation", v: "NASA NEO survey (find + track); #1 DART kinetic impactor (hit Dimorphos 2022, changed its orbit); #2 gravitational tractor (mutual gravity, F = ma). Nudge, don't blow up", trick: "'Spot it, Smack it, or Tug it.'" }
    ]
  });

  /* ================= PLAN HOOK ================= */
  W.SPACE_IDS = ["solarsys", "craters", "impacteffects", "mitigation"];
})();
