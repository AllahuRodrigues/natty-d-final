/* Units 18–19: Moon formation & momentum (Lecture 33, Dec 7) and Mass extinctions & the rise of humans
   (Lectures 34–35, Dec 9 and Dec 11). Self-contained pack: appends UNITS, CONCEPTS, THINK, MEMORY, EASY,
   GRILL, PRETEST, CARDS, MCQ, DIAGRAMS, GLOSSARY and MUSTKNOW for moonform, momentum, extinctions, risehumans.
   Sources: Lect33/34/35 slides + key points, Lect33 handwritten class notes, transcripts 12/7, 12/9, 12/11,
   final review session 12/12, final exam study guide pp. 14–15, Bosker (Atlantic 2018) reading. */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {}; W.EASY = W.EASY || {};
  if (W.MOON_IDS) return; // already loaded

  /* ================= UNITS ================= */
  if (!W.UNITS.some((u) => u[0] === "18")) W.UNITS.push(["18", "Moon formation & momentum"]);
  if (!W.UNITS.some((u) => u[0] === "19")) W.UNITS.push(["19", "Mass extinctions & the rise of humans"]);

  /* ================= CONCEPTS ================= */
  W.CONCEPTS.push(
    {id:"moonform",u:"18",title:"The odd Earth–Moon system and the giant-impact model",
     teach:["Our Moon is <b>weird</b> compared with other moons. It's <b>huge</b> for its planet: about <b>1% of Earth's mass</b>, while other moons are tiny next to their planets.",
      "Moon rocks are <b>low in iron</b> (only a tiny iron core; it looks like Earth's <b>mantle</b>) and <b>dry</b> (low in water and other volatiles; 'dry-ish', not bone dry).",
      "The Earth–Moon system has a <b>very high angular momentum</b>. If all of it went into Earth's spin, a day would be only about <b>4 hours</b>. And the Moon's orbit has <b>grown</b>: it was once about <b>15× closer</b>.",
      "The modern model: <b>giant impact</b>. A <b>Mars-sized</b> body (nicknamed <b>Theia</b>) hit the <b>proto-Earth</b> with a <b>glancing (oblique) blow</b> very early in Earth's history.",
      "The hit blasted off mostly <b>mantle</b> rock (Earth's iron core stayed put → low-iron Moon). The rock <b>vaporized</b> into a hot silicate cloud in orbit (water escaped → <b>dry</b> Moon), which clumped back together into the Moon.",
      "The glancing blow gave the system its <b>spin</b>: it spun Earth up and launched the debris → <b>high angular momentum</b>. Older ideas (<b>capture</b>, <b>fission</b>, <b>co-formation</b>) each fail to explain at least one clue."],
     ask:"Describe the key characteristics of the Earth–Moon system and explain how the modern (giant-impact) model for the Moon's formation accounts for them.",
     must:["Moon is a large fraction of its planet's mass (~1% of Earth's, far more than other moons) and the Earth–Moon system has very high angular momentum (all in Earth's spin → ~4-hour day)",
      "Moon is low in iron (tiny core; composition like Earth's mantle) and Moon rocks are dry (low in volatiles)",
      "The Moon's distance from Earth has changed: it formed much closer (~15× closer) and its orbit has expanded over time",
      "Giant-impact model: a Mars-sized impactor ('Theia') struck the proto-Earth in a glancing/oblique collision; mostly mantle material was vaporized into a silicate cloud in orbit that re-accreted into the Moon",
      "Model explains the clues: mantle (not core) material → low iron; vaporized, 'cooked' material lost volatiles → dry; the impactor's angular momentum spun up Earth and launched debris → high angular momentum (capture, fission and co-formation each fail on at least one clue)"],
     model:"The Earth–Moon system is unusual in the solar system. The Moon is a large fraction of its planet's mass (about 1% of Earth's mass, far more than other moons relative to their planets); it is very low in iron, with only a tiny iron core, so its composition resembles Earth's mantle; its rocks are dry (low in volatiles); and the Earth–Moon system has a very high angular momentum (if it were all in Earth's spin, a day would last about 4 hours). The Moon's orbit has also expanded over time: it was once about 15 times closer to Earth. The modern model is a giant impact: very early in Earth's history a Mars-sized impactor ('Theia') struck the proto-Earth in an oblique, glancing collision. The impact blasted off mostly mantle material from the proto-Earth and the impactor while Earth's iron core stayed behind, which explains the Moon's low iron content. The material was vaporized into a hot silicate cloud in orbit around Earth that re-accreted into the Moon; because it was vaporized ('cooked'), volatiles such as water escaped, explaining the dry Moon rocks. The angular momentum of the glancing impactor went into spinning up Earth and launching the silicate material, giving the system its very high angular momentum, and the Moon formed close to Earth and has migrated outward since. Older models fail: capture explains the high angular momentum but not the low iron or dryness; fission explains the low iron but requires far more angular momentum than the system has; co-formation explains neither."},
    {id:"momentum",u:"18",title:"Linear and angular momentum, moment of inertia, and Earth's lengthening day",
     teach:["<b>Momentum</b> (linear momentum) = <b>mass × velocity</b> (p = mv; units kg·m/s, or N·s). Heavier or faster things have more. It's why 'an object in motion stays in motion'.",
      "Momentum is <b>conserved</b> in a closed system. Pool: the cue ball hits another ball, <b>stops</b>, and the other ball rolls off: momentum was <b>transferred</b>, not lost. A force pushing for a time changes momentum: <b>Δp = F·Δt</b>.",
      "<b>Angular momentum</b> is the spinning/orbiting version: <b>L = m·v·r</b>, which can be rewritten as <b>L = m r² ω</b> (ω = angular velocity, how fast it turns). It's conserved too.",
      "The <b>m r²</b> part is the <b>moment of inertia (C)</b>: it says how the mass is spread out. Mass <b>far from the center</b> = big C; mass <b>close in</b> = small C. So <b>L = C × ω</b>.",
      "<b>Ice-skater demo</b>: Prof. Long spun on a platform holding weights out, then pulled them in. Smaller C → she spun <b>faster</b>, because L must stay the same. A <b>tornado</b> pulling air inward spins up the same way. Flip a spinning bicycle wheel and you start turning the other way.",
      "<b>Earth–Moon</b>: total L is conserved. As the Moon moved <b>farther away</b>, its orbit's share of L went <b>up</b>, so Earth's spin share went <b>down</b>: Earth spins <b>slower</b>, and days got <b>longer</b> (about 4 hours early on → 24 hours today)."],
     ask:"Define linear and angular momentum and the moment of inertia. Explain conservation of angular momentum using the 'ice skater' effect, and explain why Earth's length of day has changed as the Moon's distance from Earth has changed.",
     must:["Linear momentum = mass × velocity (p = mv, kg·m/s); conserved in a closed system (pool balls transfer it); a force applied over time changes momentum (Δp = F·Δt)",
      "Angular momentum is the rotational version for spinning/orbiting bodies: L = m·v·r = m r² ω, where ω is the angular velocity",
      "Moment of inertia (C = m r²) describes how mass is distributed: mass farther from the rotation axis → larger moment of inertia; L = C × ω",
      "Angular momentum is conserved: if the moment of inertia decreases, the spin rate must increase (ice skater pulling arms in; air converging into a tornado or early hurricane)",
      "Earth–Moon system conserves total angular momentum: as the Moon's orbit expanded, the Moon's orbital angular momentum increased, so Earth's spin slowed and the day lengthened (~4 h early → 24 h now)"],
     model:"Linear momentum is the product of an object's mass and velocity (p = mv, units kg·m/s or N·s); it is conserved in a closed system, which is why a cue ball can stop and transfer its momentum to another pool ball, and a force applied over a time interval changes momentum (Δp = FΔt). Angular momentum is the rotational equivalent for spinning or orbiting bodies: L = m·v·r, which can be written L = m r² ω, where ω is the angular velocity (2π divided by the period). The quantity m r² is the moment of inertia (C), which describes how mass is distributed relative to the rotation axis: the farther the mass is from the axis, the larger the moment of inertia. Thus L = C × ω. Like energy and linear momentum, angular momentum is conserved. In the 'ice skater' demonstration, a person spinning with weights held out pulls them in, decreasing the moment of inertia, so the angular velocity must increase and they spin faster; the same thing happens as air converges into a tornado or a developing hurricane. The Earth–Moon system must also conserve its total angular momentum, which is split between Earth's spin and the Moon's orbit. Early in Earth's history the Moon was much closer, so its orbital angular momentum was small and Earth spun very fast (about a 4-hour day). As the Moon's orbit has expanded, its moment of inertia and orbital angular momentum have increased, so the angular momentum in Earth's spin has decreased: Earth's rotation has slowed and the length of day has increased to 24 hours today."},
    {id:"extinctions",u:"19",title:"Mass extinctions: the fossil record, three triggers, the Great Dying and the K-Pg impact",
     teach:["We read the history of life in the <b>fossil record</b>: <b>body fossils</b> (shells, bones, teeth) and <b>trace fossils</b> (footprints, scratch marks). It shows species <b>always appearing and going extinct</b> (background extinction; about 99.9% of all species that ever lived are extinct).",
      "But five times, a huge share of life died at once: the <b>five major mass extinctions</b> ('Big Five'). Afterward, emptied niches let new life <b>burst</b> out.",
      "Three kinds of trigger: <b>1) major volcanism / flood basalts</b> (change ocean chemistry, release noxious and greenhouse gases), <b>2) impacts</b> (fires, tsunami, dust blocking the Sun, carbon released), <b>3) life itself</b> (life re-engineering the Earth system, and now <b>humans</b>: hunting, habitat loss).",
      "<b>End-Permian, the 'Great Dying'</b> (252 million years ago): the <b>worst ever</b>, over 80% of species gone. Main cause: the <b>Siberian Traps</b> flood basalts, which pumped out CO₂ (even burning coal beds), causing <b>drastic warming</b> and oceans that became <b>anoxic</b> (no oxygen) and <b>acidic</b>.",
      "<b>End-Cretaceous (K-Pg or K-T)</b> (66 million years ago): a <b>~10 km asteroid</b> made the <b>Chicxulub crater</b> (Mexico) and killed about <b>¾ of plant and animal species</b>, including the <b>dinosaurs</b>. Clues: a worldwide clay layer rich in <b>iridium</b> (rare in Earth's crust, common in meteorites), plus <b>shocked quartz</b> and soot.",
      "The <b>Bosker</b> reading: Gerta Keller argues the K-Pg killer was really the <b>Deccan Traps</b> volcanism in India (a slow decline); most scientists ('impacters') say the extinction was sudden and matches the impact. Science is messy, and it isn't decided by vote."],
     ask:"What does the fossil record tell us about the history of life? Describe the three main categories of mass-extinction triggers, and explain the causes of the End-Permian and End-Cretaceous (K-Pg) mass extinctions.",
     must:["Fossil record (body and trace fossils) shows species continually appearing and going extinct (background extinction), punctuated by five major mass extinctions",
      "Three trigger categories: major volcanism/flood basalts (change ocean chemistry; release noxious and greenhouse gases), impacts (fires, tsunami, dust in atmosphere, carbon released), and life itself (Earth-system engineering; human activities)",
      "End-Permian 'Great Dying' (~252 Myr ago): most severe, >80% of species; main cause the Siberian Traps flood basalts → drastic climate warming and widespread ocean anoxia and acidification",
      "End-Cretaceous (K-Pg/K-T, ~66 Myr ago): impact of a ~10 km asteroid at the Chicxulub crater; killed ~¾ of plant and animal species, including the dinosaurs (evidence: global iridium-rich boundary clay, shocked quartz)",
      "Debate (Bosker reading): a minority (Keller) argues Deccan Traps volcanism caused the K-Pg extinction gradually; the impact camp argues an abrupt extinction coinciding with Chicxulub. Mass extinctions open niches for new life"],
     model:"The fossil record, made of body fossils (hard parts such as shells, bones and teeth) and trace fossils (footprints, burrows, scratch marks), shows that species are continually appearing and going extinct, a background rate of extinction that never stops (roughly 99.9% of all species that ever existed are extinct). It also shows five major mass extinctions, when a large fraction of species disappeared in a geologically short time; these cleared ecological niches and were followed by bursts of new evolution. The main triggers fall into three categories: (1) major volcanism, especially flood basalt eruptions, which change ocean chemistry and sea level and release noxious and greenhouse gases (and can burn stored carbon such as coal or release methane); (2) impacts, which cause fires, tsunamis, dust in the atmosphere that blocks sunlight, and release carbon to the atmosphere; and (3) life itself, through Earth-system engineering (e.g., early land plants drawing down CO₂) and now human activities such as hunting and habitat destruction. The End-Permian mass extinction, the 'Great Dying' about 252 million years ago, was the most severe, killing more than 80% of species; its main cause was the eruption of the Siberian Traps flood basalts, which released huge volumes of CO₂ (including from burned coal beds) and caused drastic warming plus widespread anoxia and acidification of the oceans, worsened by the Pangaea supercontinent configuration. The End-Cretaceous (K-Pg or K-T) extinction, 66 million years ago, was caused by the impact of a roughly 10 km asteroid that formed the Chicxulub crater in Mexico; it killed about three-quarters of plant and animal species, including the dinosaurs. Evidence includes a worldwide boundary clay rich in iridium (rare in Earth's crust but abundant in meteorites), shocked quartz and soot. As the Bosker reading describes, a minority of scientists led by Gerta Keller argue that Deccan Traps volcanism in India caused the K-Pg extinction more gradually, while most argue the extinction was abrupt and coincided with the impact."},
    {id:"risehumans",u:"19",title:"The rise of humans: deep time, climate and tectonic drivers, population and energy",
     teach:["Humans are <b>brand new</b>. Universe ~<b>14 billion yr</b>; Earth ~<b>4.5 billion</b>; first life ~<b>3.5 billion</b>; complex (multicellular) life ~<b>600 million</b>; hominids ~<b>7 million</b>; human 'history' ~<b>7,000 years</b>. Squash Earth's history into one year: hominids show up in the last ~13 hours of Dec 31, and recorded history is the last ~50 seconds.",
      "<b>Climate</b> helped shape us: a <b>long-term cooling</b> over the last ~50 million years, then <b>warming out of the last Ice Age</b> and a warm <b>climate 'optimum'</b> (~7,000 years ago) right when <b>agriculture</b> and civilization took off.",
      "<b>Tectonics</b> helped too: <b>uplift of (East) Africa</b> (plus the closing of the Tethys Sea) made land <b>drier and more varied</b>. Rainforest turned into <b>savanna</b>, pushing tree-dwelling primates to live on the <b>ground</b>.",
      "Early people spread out along <b>climate zones</b> set by the <b>Hadley circulation</b> (wet at the equator, deserts near 30°). <b>Eurasia</b> runs <b>east–west</b>, so farmers could move far and stay in the same climate. The Americas and Africa run <b>north–south</b>, so moving meant crossing zones: slower.",
      "Population grew <b>exponentially</b>: tiny for most of history, then a rocket in the last ~200 years to about <b>8 billion</b> (growth now seems to be slowing). More people = <b>more exposure to disasters</b> and more energy use; our CO₂ emissions track population.",
      "<b>Energy future</b>: about <b>80%</b> of our energy is still <b>fossil fuels</b>, which are <b>limited</b> (coal would last ~400 years), but <b>climate change</b> becomes the bigger problem first. So we must <b>transition</b>: solar, wind, nuclear, geothermal (each with limits), plus carbon capture and 'negative emissions'."],
     ask:"How does the rise of humans fit into Earth history? What climate and tectonic factors helped drive hominid evolution and early migration, and what do exponential population growth and limited fossil fuels mean for the future?",
     must:["Timescales: universe ~14 Gyr, Earth ~4.5 Gyr, life ~3.5 Gyr, multicellular life ~600 Myr, hominids ~7 Myr, human history ~7 kyr, so humans occupy a tiny sliver of Earth history",
      "Climate drivers: long-term Cenozoic cooling, then warming out of the last Ice Age and a climate 'optimum' that coincided with agriculture and the start of civilization; tectonic driver: uplift of (East) Africa (and closing of the Tethys) → drier, more varied land environments (rainforest → savanna, ground dwelling)",
      "Early migration was controlled partly by continent configuration and Hadley-circulation climate zones: Eurasia's east–west axis allowed spread within similar climate zones; north–south Americas and Africa limited expansion",
      "Human population has grown exponentially (mostly in the last ~200 years, now ~8 billion, growth appears to be slowing); larger population → greater vulnerability to natural disasters and more energy use/CO₂ emissions",
      "Future of energy: fossil fuels (~80% of energy use) are finite, but CO₂ emissions and climate change will be a bigger problem before we run out; energy transitions to alternatives (solar, wind, nuclear, geothermal) plus carbon capture/pricing and negative emissions"],
     model:"Humans are a very recent part of Earth history: the universe is about 14 billion years old, Earth about 4.5 billion years, life arose about 3.5 billion years ago, complex multicellular life about 600 million years ago, hominids about 7 million years ago, and human 'history' began only about 7,000 years ago; compressed into one year, hominids appear in the last ~13 hours of December 31 and recorded history in the last ~50 seconds. Mammals diversified after the K-Pg impact, and climate and tectonic changes helped drive hominid evolution: a long-term cooling trend over the last ~50 million years, and tectonic changes including the closing of the Tethys Sea and the uplift of East Africa, made African land environments drier and more varied, converting rainforest to savanna and favoring a shift from tree-dwelling to ground-dwelling primates. Warming coming out of the last Ice Age, peaking in a climate 'optimum' several thousand years ago, coincided with the domestication of plants and animals, the rise of agriculture and the start of civilization. Early migration was controlled in part by the configuration of continents and the climate zones set by the Hadley circulation (wet near the equator, deserts near 30°): Eurasia's east–west long axis allowed agricultural societies to expand within similar climate zones, while the north–south axes of the Americas and Africa forced migrants across climate zones and slowed expansion. Human population has grown exponentially, reaching a significant fraction of today's ~8 billion only in the last ~200 years, though growth now appears to be slowing; a larger population increases our vulnerability to natural disasters and our energy use, and CO₂ emissions track population. Fossil fuels supply about 80% of global energy and are finite (coal would last roughly 400 years), but CO₂ emissions and climate change will become the bigger problem before we run out, so we need energy transitions to alternatives (solar, wind, nuclear, geothermal, each with limitations) along with carbon pricing, carbon capture and sequestration, and negative emissions."}
  );

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    moonform: {
      start: "What is weird about our Moon, and what kind of event could explain ALL the weird things at once?",
      steps: [
        { q: "How big is the Moon compared with its planet, and how much spin does the system have?", a: "Huge: about 1% of Earth's mass, much bigger than other moons relative to their planets. And the Earth–Moon system has very high angular momentum (all in Earth's spin → ~4-hour day).", rubric: 1 },
        { q: "What is the Moon made of?", a: "Low in iron (tiny core; looks like Earth's mantle) and dry (low in water and other volatiles).", rubric: 2 },
        { q: "Has the Moon always been where it is now?", a: "No. It formed much closer (about 15× closer) and its orbit has been expanding ever since.", rubric: 3 },
        { q: "What does the modern model say happened?", a: "A Mars-sized impactor, Theia, hit the proto-Earth in a glancing blow. Mostly mantle rock was vaporized into a hot silicate cloud in orbit, which re-accreted into the Moon.", rubric: 4 },
        { q: "How does that one event explain each clue?", a: "Mantle, not core, was blasted off → low iron. Vaporized ('cooked') rock lost its water → dry. The glancing hit spun Earth up and launched debris → high angular momentum. Capture, fission and co-formation each miss at least one clue.", rubric: 5 }
      ],
      chain: "Mars-sized Theia → glancing hit on proto-Earth → mantle (not core) vaporized → silicate cloud in orbit → re-accretes into Moon: low iron + dry + high angular momentum; Moon starts close → moves outward",
      trap: "Saying the Moon was 'captured' or 'spun off' Earth. Capture can't explain the low iron or dryness; fission needs far more angular momentum than the system has.",
      check: "Did I list the clues (big Moon, high angular momentum, low iron, dry, moving away), name the Mars-sized glancing impact, and tie each clue to the impact?"
    },
    momentum: {
      start: "If the total spin can't change, what happens when the mass moves in or out?",
      steps: [
        { q: "What is linear momentum, and is it conserved?", a: "Mass × velocity (p = mv, kg·m/s). Yes: in a closed system it is conserved; a cue ball stops and passes its momentum to the next ball. A force over time changes it: Δp = F·Δt.", rubric: 1 },
        { q: "What is angular momentum?", a: "The rotational version for spinning or orbiting things: L = m·v·r, which can be rewritten L = m r² ω (ω = angular velocity, how fast it turns).", rubric: 2 },
        { q: "What is the moment of inertia?", a: "C = m r²: how the mass is spread around the axis. Mass far out → big C; mass close in → small C. So L = C × ω.", rubric: 3 },
        { q: "Why does the ice skater spin faster when pulling her arms in?", a: "Pulling the weights in shrinks C. L = C × ω must stay the same, so ω (spin rate) goes up. Same for air rushing into a tornado.", rubric: 4 },
        { q: "What does that mean for the Earth–Moon system?", a: "Total L is conserved. The Moon moved farther away, so its orbit holds more L; Earth's spin must hold less, so Earth spins slower and days got longer (~4 h → 24 h).", rubric: 5 }
      ],
      chain: "p = mv conserved → L = m v r = m r² ω = C ω conserved → smaller C means faster ω (skater, tornado) → Moon moves out, Moon's orbital L ↑ → Earth's spin L ↓ → slower spin → longer day",
      trap: "Saying Earth's day got longer because Earth 'lost' angular momentum to nowhere, or because the Moon is slowing down. The TOTAL is conserved; it is shifted from Earth's spin to the Moon's orbit.",
      check: "Did I define both momenta and the moment of inertia, explain the skater with 'C down → ω up', and explain the day length with conservation of the Earth–Moon total?"
    },
    extinctions: {
      start: "What does the fossil record show, and which of the three killers was behind each big extinction?",
      steps: [
        { q: "What does the fossil record tell us?", a: "Species are always appearing and going extinct (background extinction), but five times a huge fraction died at once: the five major mass extinctions.", rubric: 1 },
        { q: "What are the three categories of triggers?", a: "Major volcanism/flood basalts (ocean chemistry changes, noxious + greenhouse gases); impacts (fires, tsunami, dust blocking sunlight, carbon released); life itself (Earth-system engineering; humans).", rubric: 2 },
        { q: "What caused the End-Permian 'Great Dying'?", a: "About 252 Myr ago, the worst ever (>80% of species). Main cause: Siberian Traps flood basalts → huge CO₂ release → drastic warming, plus oceans that became anoxic and acidic.", rubric: 3 },
        { q: "What caused the K-Pg (End-Cretaceous) extinction, and how do we know?", a: "A ~10 km asteroid hit at Chicxulub 66 Myr ago, killing ~¾ of plant and animal species incl. dinosaurs. Evidence: a worldwide iridium-rich clay layer, shocked quartz, soot.", rubric: 4 },
        { q: "Is everyone convinced about K-Pg, and what happens after an extinction?", a: "Keller (Bosker reading) argues Deccan Traps volcanism did it gradually; most say the extinction was abrupt and matches the impact. After any mass extinction, open niches let new groups evolve.", rubric: 5 }
      ],
      chain: "fossils → constant turnover + Big Five crashes; triggers = volcanism / impacts / life; End-Permian = Siberian Traps → warming + anoxic, acidic oceans; K-Pg = 10 km asteroid at Chicxulub → iridium layer, dinosaurs gone; Deccan-vs-impact debate",
      trap: "Mixing up the two: the End-Permian (biggest) was VOLCANIC (Siberian Traps); the K-Pg (dinosaurs) was the IMPACT (Chicxulub).",
      check: "Did I mention the fossil record's two lessons, all three trigger categories, and the cause + effects of both the End-Permian and the K-Pg?"
    },
    risehumans: {
      start: "How recent are we, what in the Earth system shaped us, and what does our growth mean for the future?",
      steps: [
        { q: "Where do humans fit in time?", a: "Universe ~14 Gyr, Earth ~4.5 Gyr, life ~3.5 Gyr, multicellular ~600 Myr, hominids ~7 Myr, history ~7 kyr. Squashed into a year, recorded history is the last ~50 seconds.", rubric: 1 },
        { q: "What climate and tectonic changes helped hominids evolve?", a: "Long-term cooling; uplift of (East) Africa and closing of the Tethys made land drier and more varied, so rainforest → savanna and primates moved to the ground. Warming out of the last Ice Age and the climate optimum came with agriculture.", rubric: 2 },
        { q: "Why did early people spread more easily across Eurasia than the Americas?", a: "Hadley circulation sets climate bands by latitude. Eurasia runs east–west, so people stayed in the same zone; the Americas and Africa run north–south, so migrants had to cross zones.", rubric: 3 },
        { q: "How has population grown, and why does it matter for disasters?", a: "Exponentially: small for most of history, then huge in the last ~200 years (~8 billion; now slowing). More people = more vulnerability to disasters and more energy use/CO₂.", rubric: 4 },
        { q: "What is the energy problem?", a: "~80% of energy is fossil fuels, which are finite, but climate change bites before they run out, so we need a transition to solar, wind, nuclear, geothermal, plus carbon capture and negative emissions.", rubric: 5 }
      ],
      chain: "deep time → humans very recent; cooling + African uplift → drier savanna → ground-dwelling hominids; post-Ice Age warmth → agriculture; Hadley zones + east–west Eurasia → easy spread; exponential population → more vulnerability + CO₂; finite fossil fuels + climate → energy transition",
      trap: "Saying we'll simply 'run out of fossil fuels' first. The professor's point: climate change from CO₂ becomes the bigger problem long before the fuel runs out.",
      check: "Did I give the time ladder, name both climate AND tectonic drivers, explain the east–west vs north–south migration, and cover exponential growth and the energy transition?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    moonform: {
      ten: "Mars-sized glancing hit: mantle vapor forms big, dry, iron-poor Moon.",
      hook: "'BIG SPIN, NO IRON, NO WATER, DRIFTING': Big (1% of Earth), Spin (high angular momentum), No iron (mantle only), No water (vaporized), Drifting (once 15× closer). One glancing Theia hit explains all five.",
      picture: "A huge clay ball (Earth) gets side-swiped by a smaller clay ball (Theia). Its outer skin sprays off as hot steam, swirls around it like a ring, then clumps into a pale, dusty Moon, while the heavy metal center stays inside Earth.",
      link: "Same Moon we used to study craters: no plate tectonics or weather there, so impact scars survive."
    },
    momentum: {
      ten: "Total spin constant: mass in, spin faster; mass out, slower.",
      hook: "'L = C × ω, the seesaw': if C (how spread out) goes down, ω (spin) goes up. Moon moves out → Earth slows down.",
      picture: "Prof. Long on the spinning platform with dumbbells: arms out, slow twirl; arms in, she whips around. Now swap her arms for the Moon: as the Moon drifts out, Earth 'slows its twirl' and days get longer.",
      link: "Same figure-skater effect that spins up tornadoes and early hurricanes when air rushes inward."
    },
    extinctions: {
      ten: "Five big crashes; triggers: volcanoes, rocks from space, life itself.",
      hook: "'V-I-L, Very Ill Life': Volcanism, Impacts, Life. Permian = Pours lava (Siberian Traps); K-Pg = Kaboom (Chicxulub asteroid).",
      picture: "Two crime scenes: in one, Siberia is flooded with glowing lava and the ocean turns stinky and sour (Permian). In the other, a city-sized rock slams into Mexico, the sky goes black, and a dinosaur looks up (K-Pg).",
      link: "The CO₂ warming in the Great Dying is the same greenhouse physics we studied for climate, just turned up to extreme."
    },
    risehumans: {
      ten: "Humans are recent; climate and tectonics shaped us; growth exploded.",
      hook: "'Cool, Lift, Wide, Boom, Burn': Cooling climate, Lifted Africa, Wide east–west Eurasia, Boom in population, Burning fossil fuels must transition.",
      picture: "A one-year calendar of Earth: at 11:59:10 p.m. on Dec 31, people start writing. Meanwhile, a hockey-stick graph of population shoots up off the page, and a smokestack's CO₂ line climbs right beside it.",
      link: "Hadley cells (wet equator, deserts at 30°) from the winds unit decide where people could easily spread."
    }
  });

  /* ================= EASY ================= */
  Object.assign(W.EASY, {
    moonform: {
      big: "A Mars-sized body smashed into young Earth, and the splashed-off rock became our big, dry, iron-poor Moon.",
      story: [
        "Our Moon is strange: it is really big for its planet, has almost no iron, and its rocks are very dry.",
        "The Earth and Moon also spin a lot together, and the Moon used to be much closer.",
        "Scientists think a planet the size of Mars, called Theia, hit baby Earth from the side.",
        "The hit blew off Earth's rocky outside, not its iron middle, and turned it into hot gas that circled Earth.",
        "That gas lost its water, then clumped into the Moon, and the side-swipe left everything spinning fast."
      ],
      memory: "Big, spinny, iron-poor, dry, drifting away: one side-swipe by Mars-sized Theia explains all of it.",
      exam: [
        "Earth–Moon clues: Moon ~1% of Earth's mass (unusually large); very high system angular momentum (~4-hour day if all in Earth's spin).",
        "Moon is low in iron (tiny core, mantle-like composition) and its rocks are dry (low in volatiles).",
        "Moon's orbit has expanded over time; it formed about 15 times closer to Earth.",
        "Giant impact: Mars-sized 'Theia' struck proto-Earth obliquely; vaporized mantle formed a silicate cloud in orbit that re-accreted into the Moon.",
        "Mantle, not core → low iron; vaporized → dry; glancing hit → high angular momentum. Capture, fission, co-formation each fail."
      ],
      trap: "The Moon was not simply captured or flung off a spinning Earth; only a giant glancing impact explains low iron, dryness and high angular momentum together."
    },
    momentum: {
      big: "Spin can't be lost: pull mass inward and you spin faster; push it outward and you slow.",
      story: [
        "Momentum is how hard something is to stop: heavy things and fast things have lots of it.",
        "When a pool ball hits another, the first stops and the second rolls: the momentum just moved.",
        "Spinning things have spin-momentum, called angular momentum, and it can't disappear either.",
        "A skater pulls her arms in and spins faster, because her mass got closer to the middle.",
        "The Moon has drifted away from Earth, so Earth spins slower now, and our days got longer."
      ],
      memory: "Arms in, spin up; Moon out, Earth slows down: the total spin stays the same.",
      exam: [
        "Linear momentum p = mass × velocity (kg·m/s), conserved in a closed system; force over time changes it (Δp = F·Δt).",
        "Angular momentum is the rotational version: L = m·v·r = m r² ω, with ω the angular velocity.",
        "Moment of inertia C = m r² measures how mass is distributed; mass farther from the axis gives larger C, and L = C·ω.",
        "Angular momentum is conserved: decreasing C increases ω (ice-skater effect; air converging into tornadoes).",
        "Earth–Moon total L is conserved: as the Moon receded, its orbital L rose, Earth's spin slowed, and day length grew (~4 h → 24 h)."
      ],
      trap: "Earth's day did not lengthen because angular momentum was destroyed; it was transferred from Earth's spin to the Moon's wider orbit."
    },
    extinctions: {
      big: "Life keeps changing, but five times huge volcanoes or a giant space rock killed most species at once.",
      story: [
        "Fossils are bones, shells and footprints that show what lived long ago.",
        "They show kinds of animals always appearing and disappearing, plus five giant die-offs.",
        "Big die-offs come from three things: giant volcanoes, rocks from space, or living things changing the world.",
        "The worst one, the Great Dying, came from huge lava floods in Siberia that made Earth hot and the oceans sour with no oxygen.",
        "The dinosaurs died when a space rock about 10 kilometers wide hit Mexico and blocked the Sun."
      ],
      memory: "Very Ill Life: Volcanism, Impacts, Life. Permian Pours lava; K-Pg goes Kaboom.",
      exam: [
        "Fossil record (body and trace fossils): species continually appear and go extinct; five major mass extinctions punctuate Earth history.",
        "Three trigger categories: flood-basalt volcanism (ocean chemistry, noxious/greenhouse gases), impacts (fires, tsunami, dust, carbon release), and life itself (Earth-system engineering, humans).",
        "End-Permian 'Great Dying' (~252 Myr): >80% of species lost; Siberian Traps flood basalts caused drastic warming plus ocean anoxia and acidification.",
        "K-Pg (~66 Myr): ~10 km asteroid at Chicxulub killed ~¾ of species, including dinosaurs; global iridium-rich clay layer and shocked quartz.",
        "Bosker reading: Keller argues Deccan Traps volcanism caused K-Pg gradually; impact camp says extinction was abrupt. Extinctions open niches for new life."
      ],
      trap: "The biggest extinction (End-Permian) was volcanic, not the asteroid; the asteroid caused the K-Pg extinction of the dinosaurs."
    },
    risehumans: {
      big: "Humans are very new; climate and moving continents shaped us, and our fast growth now strains energy.",
      story: [
        "Earth is about 4.5 billion years old, but human history is only about 7,000 years long.",
        "As Earth cooled and East Africa was pushed up, forests dried into grasslands, and our ancestors came down from the trees.",
        "People spread easily east and west across Asia and Europe, because the weather bands stay the same that way.",
        "Then the number of people exploded, to about 8 billion, mostly in the last 200 years.",
        "Most of our energy still comes from burning fossil fuels, which warms the planet, so we need cleaner energy."
      ],
      memory: "Cool, Lift, Wide, Boom, Burn: cooling, lifted Africa, wide Eurasia, population boom, burning fuels must change.",
      exam: [
        "Timescales: universe ~14 Gyr, Earth ~4.5 Gyr, life ~3.5 Gyr, multicellular ~600 Myr, hominids ~7 Myr, human history ~7 kyr.",
        "Drivers: long-term cooling; uplift of East Africa → drier, varied environments (savanna); post-Ice Age warming and climate optimum coincide with agriculture.",
        "Migration shaped by continent layout and Hadley climate zones: east–west Eurasia spreads easily; north–south Americas and Africa cross zones, slowing expansion.",
        "Population grew exponentially (mostly last ~200 years, ~8 billion, now slowing), raising disaster vulnerability, energy use and CO₂ emissions.",
        "Fossil fuels (~80% of energy) are finite, but climate change limits them first; transition to solar, wind, nuclear, geothermal, carbon capture."
      ],
      trap: "The limit on fossil fuels is not mainly running out; CO₂ and climate change become the bigger problem first."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    moonform: [
      {q:"Why does the capture model fail even though it explains the high angular momentum?",a:"A body captured from elsewhere in the solar system should have a typical solar-system composition, with normal iron and volatiles. The Moon is iron-poor and dry, so capture can't explain its composition."},
      {q:"The fission model makes the Moon out of Earth's mantle, which explains the low iron. Why is it rejected?",a:"To fling off a Moon-sized blob, Earth would need to spin far faster than the Earth–Moon system's angular momentum allows. Since angular momentum is conserved, the numbers don't work."},
      {q:"Why does the impact have to be glancing (oblique) rather than head-on?",a:"A glancing blow delivers the impactor's angular momentum to the system, spinning up the proto-Earth and launching debris into orbit. That explains the Earth–Moon system's unusually high angular momentum."}
    ],
    momentum: [
      {q:"If angular momentum is conserved, why does a roulette wheel eventually stop?",a:"Friction with the table applies a torque that removes angular momentum from the wheel (to the table and Earth). With no friction, it would spin forever; a closed system conserves its total."},
      {q:"In the bicycle-wheel demo, why did Prof. Long start rotating when she flipped the wheel?",a:"Flipping reversed the wheel's angular momentum. The total for her plus the wheel had to stay the same, so her body began turning the opposite way to make up the difference."},
      {q:"Why does Earth spin slower as the Moon moves away, rather than the Moon simply slowing down?",a:"Total angular momentum of the Earth–Moon system is fixed. Moving the Moon outward increases its orbital moment of inertia and angular momentum, so the part stored in Earth's spin must decrease, lengthening the day."}
    ],
    extinctions: [
      {q:"Why is iridium in the K-Pg boundary clay strong evidence for an impact?",a:"During Earth's differentiation, heavy elements like iridium sank into the core, so Earth's crust is iridium-poor. Undifferentiated asteroids are iridium-rich, so a global iridium spike points to a large extraterrestrial impact."},
      {q:"Why does it matter whether a flood basalt erupts on land or under the sea?",a:"Submarine eruptions put gases into the ocean, changing its acidity and oxygen. Continental eruptions put gases straight into the atmosphere, strengthening the greenhouse effect and warming the climate, as the Siberian Traps did."},
      {q:"Why were the End-Permian oceans so deadly?",a:"Massive CO₂ release warmed the climate and acidified the oceans; warming and sluggish circulation (Pangaea configuration) left water anoxic. Marine life lost both oxygen and chemically livable water."}
    ],
    risehumans: [
      {q:"Why would Eurasia's east–west shape help farming societies spread?",a:"The Hadley circulation sets climate zones by latitude. Moving east or west keeps you in the same zone, so crops and animals still work; moving north–south crosses wet tropics and 30° deserts."},
      {q:"Why does population growth matter for natural disasters?",a:"More people means more people and property in harm's way, increasing vulnerability, and more energy use and CO₂ emissions, which drive climate change and intensify some disasters."},
      {q:"If coal would last about 400 years, why isn't fuel supply the main problem?",a:"Burning it releases CO₂ from an ancient carbon reservoir; climate change from those emissions becomes a bigger problem long before the fuel runs out, so emissions are the real limit."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    moonform: {q:"How do most scientists think the Moon formed?",o:["Earth's gravity captured a passing asteroid","A Mars-sized body hit the young Earth and the debris formed the Moon","It formed separately next to Earth from the same dust"],a:1,why:"The giant-impact model explains the Moon's low iron, dryness and the system's high angular momentum."},
    momentum: {q:"A spinning skater pulls her arms in. What happens?",o:["She spins faster","She spins slower","Nothing changes"],a:0,why:"Smaller moment of inertia → faster spin, because angular momentum is conserved."},
    extinctions: {q:"What was the main cause of the biggest mass extinction ever, the End-Permian 'Great Dying'?",o:["An asteroid impact","Massive flood-basalt volcanism (Siberian Traps)","Humans hunting"],a:1,why:"The asteroid was the K-Pg (dinosaurs). The Great Dying was volcanic."},
    risehumans: {q:"If Earth's whole history were squeezed into one year, recorded human history would take up about…",o:["The last month","The last day","The last ~50 seconds"],a:2,why:"~7,000 years out of 4.5 billion is about the last 50 seconds of Dec 31."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["moonform","How massive is the Moon compared with Earth?","About 1% of Earth's mass: the largest fraction of its planet's mass of any moon (other moons are tiny relative to their planets)."],
    ["moonform","Five key characteristics of the Earth–Moon system?","High angular momentum; Moon a large fraction of planetary mass; Moon low in iron; Moon rocks dry; Moon's distance from Earth changes over time."],
    ["moonform","What would happen if all the Earth–Moon angular momentum were in Earth's spin?","Earth would spin so fast that a day would be about 4 hours long."],
    ["moonform","How has the Moon's orbit changed?","It has expanded: the Moon was once about 15× closer to Earth than it is today."],
    ["moonform","Why is the Moon low in iron?","The giant impact blasted off mostly mantle (silicate) material; Earth's iron core stayed behind, so the Moon has only a tiny core."],
    ["moonform","Why are Moon rocks dry?","The impact vaporized the material into a hot silicate cloud; volatiles like water escaped before it re-accreted ('cooked' mantle)."],
    ["moonform","What is the modern model of Moon formation?","A Mars-sized impactor ('Theia') struck the proto-Earth in a glancing (oblique) collision; debris in orbit re-accreted into the Moon."],
    ["moonform","Capture, fission, co-formation: what does each fail to explain?","Capture: low iron and dryness. Fission: needs too much angular momentum. Co-formation: neither the composition nor the high angular momentum."],
    ["moonform","How did the giant impact give the system high angular momentum?","The glancing impactor's angular momentum went into spinning up Earth and launching silicate material into orbit."],
    ["momentum","Linear momentum: definition and units?","Momentum p = mass × velocity; units kg·m/s (= N·s)."],
    ["momentum","Pool-ball example of momentum conservation?","The cue ball hits another ball and stops; the other ball moves off: momentum was transferred, not lost."],
    ["momentum","How does force change momentum?","A force F applied for a time Δt changes momentum: Δp = F·Δt."],
    ["momentum","What is torque?","The rotational version of a force (a twist, not a push): τ = F × r (force × lever distance); also called a moment."],
    ["momentum","Angular momentum formula?","L = m·v·r, or L = m r² ω, where ω is the angular velocity (2π / period). Units kg·m²/s."],
    ["momentum","What is the moment of inertia?","C = m r²: describes how mass is distributed around the rotation axis. Mass farther out → larger C. L = C × ω."],
    ["momentum","Explain the ice-skater effect.","Pulling arms (weights) in lowers the moment of inertia; angular momentum is conserved, so angular velocity increases: she spins faster."],
    ["momentum","Natural-disaster example of the skater effect?","Air converging into the center of a tornado (or a developing hurricane) lowers the moment of inertia, so it spins faster."],
    ["momentum","Why has Earth's day gotten longer?","Earth–Moon angular momentum is conserved; as the Moon moved farther away its orbital angular momentum rose, so Earth's spin slowed (~4 h → 24 h)."],
    ["extinctions","What two things does the fossil record tell us about life?","1) Species are continually appearing and going extinct; 2) there have been five major mass extinctions."],
    ["extinctions","Body fossil vs trace fossil?","Body fossil: preserved remains, usually hard parts (shells, bones, teeth). Trace fossil: evidence of activity (footprints, scratch marks)."],
    ["extinctions","Three main categories of mass-extinction triggers?","Major volcanism/flood basalts; impact events; life itself (Earth-system engineering, human activities)."],
    ["extinctions","How do flood basalts cause extinctions?","They change ocean chemistry (and sea level) and release noxious and greenhouse gases; they can burn stored carbon (coal, permafrost methane)."],
    ["extinctions","How do large impacts cause extinctions?","Fires from hot ejecta, tsunami, dust blocking sunlight (temperature drop), and release of carbon/water vapor to the atmosphere."],
    ["extinctions","End-Permian 'Great Dying': when, how big, what cause?","~252 Myr ago; most severe ever, >80% of species; main cause Siberian Traps flood basalts → drastic warming, ocean anoxia and acidification."],
    ["extinctions","K-Pg (K-T) extinction: when, what cause, what died?","~66 Myr ago; ~10 km asteroid, Chicxulub crater (Yucatán, Mexico); killed ~¾ of plant and animal species, including dinosaurs."],
    ["extinctions","Why is the iridium layer evidence for an impact?","Iridium sank to Earth's core during differentiation, so the crust is iridium-poor; asteroids are iridium-rich. A global iridium spike = impact."],
    ["extinctions","What did the Bosker reading debate?","Whether the K-Pg extinction was caused by the Chicxulub impact (majority) or by Deccan Traps volcanism in India (Gerta Keller)."],
    ["extinctions","Example of humans causing extinctions?","New Zealand's giant moa were hunted to extinction within ~100 years of human settlement; humans drove a megafauna extinction."],
    ["risehumans","Ages to know (roughly): universe, Earth, life, multicellular life, hominids, human history?","~14 Gyr, ~4.5 Gyr, ~3.5 Gyr, ~600 Myr, ~7 Myr, ~7 kyr."],
    ["risehumans","Earth's history as one year: when do hominids and recorded history appear?","Hominids: last ~13 hours of Dec 31. Recorded history: last ~50 seconds."],
    ["risehumans","Climate factors in hominid evolution and human history?","Long-term cooling; warming coming out of the last Ice Age; a climate 'optimum' that coincided with agriculture and civilization."],
    ["risehumans","Tectonic driver of hominid evolution?","Uplift of (East) Africa (plus closing of the Tethys Sea) → drier, more varied land environments; rainforest → savanna, ground dwelling."],
    ["risehumans","How did Hadley circulation affect early human migration?","Climate zones run by latitude; east–west Eurasia let people spread within one zone, while north–south Americas/Africa forced crossing zones."],
    ["risehumans","Shape of human population growth?","Exponential: tiny for most of history, then a huge rise in the last ~200 years to ~8 billion; growth now appears to be slowing."],
    ["risehumans","Why does population growth matter for disasters?","More people → more vulnerability to natural disasters, and more energy use and CO₂ emissions (emissions track population)."],
    ["risehumans","Future of fossil fuels?","~80% of global energy; finite (coal ~400 years), but CO₂ and climate change become the bigger problem first → energy transitions needed."],
    ["risehumans","Pros and cons of alternative energy sources (per lecture)?","Geothermal: only easy in places like Iceland. Solar: inexhaustible but not very efficient. Wind: sporadic. Nuclear: efficient, 'like pulling the cart with a tiger'."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "moonk" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["moonform","Which is NOT a key characteristic of the Earth–Moon system?",["Very high angular momentum","Moon is low in iron","Moon rocks are rich in water","Moon's distance from Earth has changed over time"],2,"Moon rocks are dry (low in volatiles)."],
    ["moonform","The modern model for the Moon's formation is…",["Capture of a passing asteroid","Fission from a fast-spinning Earth","A Mars-sized impactor striking the proto-Earth","Co-formation next to Earth from the same dust"],2,"A glancing giant impact by a Mars-sized body ('Theia')."],
    ["moonform","The giant-impact model explains the Moon's low iron content because…",["The Moon's iron rusted away","Mostly mantle material was blasted off while Earth's iron core stayed","Iron evaporated into space","The impactor was made of pure ice"],1,"Mantle (silicate) debris formed the Moon."],
    ["moonform","Why does the fission model fail?",["It can't explain low iron","It requires far more angular momentum than the Earth–Moon system has","It predicts a wet Moon","It needs a second moon"],1,"Fission explains low iron, but the spin needed is too high."],
    ["moonform","Compared with its distance early in Earth's history, the Moon today is…",["About 15 times closer","About the same distance","Much farther away (it was once ~15× closer)","Falling toward Earth"],2,"Its orbit has expanded over time."],
    ["momentum","Linear momentum is…",["Mass × acceleration","Mass × velocity","Force × distance","Mass × velocity × radius"],1,"p = mv (kg·m/s). Force = ma; torque = F·r; angular momentum = m·v·r."],
    ["momentum","The moment of inertia describes…",["How fast an object spins","How mass is distributed around the rotation axis","The force needed to stop an object","The energy of an orbit"],1,"C = m r²: mass farther from the axis → larger moment of inertia."],
    ["momentum","A skater spinning with arms out pulls them in. Her moment of inertia ___ and her spin rate ___.",["increases; decreases","decreases; decreases","decreases; increases","stays the same; increases"],2,"L = C·ω is conserved, so lower C → higher ω."],
    ["momentum","As the Moon has moved farther from Earth, Earth's length of day has…",["Decreased","Increased, because Earth's spin slowed to conserve angular momentum","Stayed exactly 24 hours","Increased because the Sun pulled on Earth"],1,"Angular momentum shifted from Earth's spin to the Moon's orbit."],
    ["momentum","Which natural disaster spins up by the same physics as the ice-skater effect?",["Earthquake","Tornado","River flood","Tsunami"],1,"Air converging inward lowers the moment of inertia → faster rotation."],
    ["extinctions","The fossil record shows that…",["Species never go extinct except in mass extinctions","Species continually appear and go extinct, and there were five major mass extinctions","All extinctions were caused by asteroids","Life has been unchanged for 500 million years"],1,"Background extinction plus the Big Five."],
    ["extinctions","Which is NOT one of the three main categories of mass-extinction triggers?",["Major volcanism/flood basalts","Impact events","Life itself (including humans)","Earthquakes on transform faults"],3,"The three are volcanism, impacts and life."],
    ["extinctions","The main cause of the End-Permian 'Great Dying' was…",["The Chicxulub impact","The Siberian Traps flood basalts","An ice age caused by humans","A supernova"],1,"Volcanic CO₂ → drastic warming, ocean anoxia and acidification."],
    ["extinctions","The K-Pg mass extinction 66 million years ago was caused by…",["Deccan Traps volcanism alone, according to the course key points","A ~10 km asteroid that made the Chicxulub crater","The Siberian Traps","Early land plants"],1,"Killed ~¾ of plant and animal species, including the dinosaurs."],
    ["extinctions","A global clay layer at the K-Pg boundary is rich in iridium. Why does this point to an impact?",["Iridium is common in Earth's crust","Iridium comes only from volcanoes","Iridium is rare in Earth's crust but abundant in meteorites","Iridium is produced by dinosaurs"],2,"Iridium sank to Earth's core; asteroids are undifferentiated and iridium-rich."],
    ["extinctions","In the Bosker reading, Gerta Keller argues the dinosaurs' extinction was caused mainly by…",["The Chicxulub asteroid","Deccan Traps volcanism in India","Disease","Human hunting"],1,"She argues a gradual, volcanic cause; most scientists favor the impact."],
    ["risehumans","Roughly when did hominids first appear?",["~4.5 billion years ago","~600 million years ago","~7 million years ago","~7,000 years ago"],2,"4.5 Gyr = Earth; 600 Myr = multicellular life; 7 kyr = human history."],
    ["risehumans","Which tectonic change helped drive hominid evolution?",["Opening of the Atlantic","Uplift of East Africa, creating drier and more varied environments","Formation of Pangaea","Subduction under Japan"],1,"Rainforest → savanna favored ground-dwelling primates."],
    ["risehumans","Why could agricultural societies spread more easily across Eurasia than through the Americas?",["Eurasia is smaller","Eurasia's east–west axis keeps migrants within similar Hadley-circulation climate zones","The Americas have no deserts","Eurasia has no mountains"],1,"North–south continents force crossing climate zones."],
    ["risehumans","Human population growth over history is best described as…",["Linear and steady","Exponential, with most growth in the last ~200 years","Shrinking since the Ice Age","Constant at about 1 billion"],1,"~8 billion now; growth appears to be slowing."],
    ["risehumans","According to the lecture, what will limit fossil fuel use first?",["Running out of coal next decade","CO₂ emissions and climate change","Lack of oil drilling technology","Solar power becoming free"],1,"Coal could last ~400 years, but climate change is the bigger problem first."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "moonm" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /* ================= DIAGRAMS ================= */
  const T = (x, y, s, opt) => {
    const o = opt || {};
    return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}"${o.c ? ` style="fill:var(--${o.c})"` : ""}>${s}</text>`;
  };
  const mk = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${color})"/></marker>`;
  const planet = (x, y, r, rc) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${rc}" fill="var(--orange)" stroke="none"/>`;

  const svgMoon = `<svg viewBox="0 0 560 390" role="img" aria-label="Giant impact: a Mars-sized body called Theia hits the proto-Earth with a glancing blow, mantle material vaporizes into a silicate cloud in orbit, and the cloud re-accretes into a dry, iron-poor Moon while Earth spins fast; a table links each Earth–Moon clue to the impact">`
    + `<defs>${mk("moon-ah-red", "red")}${mk("moon-ah-label", "label")}${mk("moon-ah-blue", "blue")}</defs>`
    + T(280, 22, "How the Moon formed: a giant glancing impact", { fs: 16 })
    /* panel 1 */
    + T(95, 46, "1. Mars-sized Theia", { c: "indigo" })
    + planet(110, 140, 48, 20)
    + `<circle cx="38" cy="74" r="22" fill="var(--indigo)" fill-opacity="0.55" stroke="var(--indigo)" stroke-width="2"/>`
    + `<line x1="52" y1="90" x2="74" y2="104" fill="none" stroke="var(--red)" stroke-width="3" marker-end="url(#moon-ah-red)"/>`
    + T(110, 206, "glancing blow", {})
    + T(110, 222, "on proto-Earth", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="166" y1="140" x2="182" y2="140" fill="none" stroke="var(--label)" stroke-width="2.5" marker-end="url(#moon-ah-label)"/>`
    /* panel 2 */
    + T(280, 46, "2. Mantle vaporized", { c: "orange" })
    + `<ellipse cx="280" cy="140" rx="92" ry="34" fill="var(--orange)" fill-opacity="0.2" stroke="var(--orange)" stroke-width="2" stroke-dasharray="6 4"/>`
    + planet(280, 140, 40, 17)
    + `<circle cx="210" cy="128" r="5" fill="var(--orange)"/><circle cx="352" cy="150" r="6" fill="var(--orange)"/><circle cx="332" cy="116" r="4" fill="var(--orange)"/><circle cx="226" cy="160" r="4" fill="var(--orange)"/>`
    + T(280, 206, "hot silicate cloud in orbit", {})
    + T(280, 222, "iron core stays in Earth", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="378" y1="140" x2="420" y2="140" fill="none" stroke="var(--label)" stroke-width="2.5" marker-end="url(#moon-ah-label)"/>`
    /* panel 3 */
    + T(475, 46, "3. Moon re-accretes", { c: "blue" })
    + planet(468, 140, 38, 16)
    + `<path d="M436,100 A52,52 0 0 1 512,104" fill="none" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#moon-ah-blue)"/>`
    + `<circle cx="534" cy="150" r="13" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/><circle cx="534" cy="150" r="3" fill="var(--orange)"/>`
    + T(534, 180, "Moon", { fs: 12 })
    + T(470, 206, "Earth spins fast", {})
    + T(470, 222, "(huge angular momentum)", { fs: 12, fw: 600, c: "label2" })
    /* clue table */
    + `<rect x="10" y="236" width="540" height="148" rx="10" fill="var(--bg2)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(20, 256, "CLUE", { a: "start", fs: 12, c: "label2" }) + T(212, 256, "HOW THE IMPACT EXPLAINS IT", { a: "start", fs: 12, c: "label2" })
    + T(20, 280, "High angular momentum", { a: "start" }) + T(212, 280, "glancing hit spun up Earth, launched debris", { a: "start", fw: 600 })
    + T(20, 302, "Big Moon (≈1% of Earth)", { a: "start" }) + T(212, 302, "huge impactor blasted off lots of rock", { a: "start", fw: 600 })
    + T(20, 324, "Low in iron", { a: "start" }) + T(212, 324, "made of mantle; Earth's iron core stayed put", { a: "start", fw: 600 })
    + T(20, 346, "Dry Moon rocks", { a: "start" }) + T(212, 346, "vaporized ('cooked') rock lost its water", { a: "start", fw: 600 })
    + T(20, 368, "Moon moving away", { a: "start" }) + T(212, 368, "formed ~15× closer, orbit expanding since", { a: "start", fw: 600 })
    + `</svg>`;

  const skater = (x, out) => {
    let s = `<ellipse cx="${x}" cy="168" rx="34" ry="7" fill="var(--fill)" stroke="var(--label2)" stroke-width="1.5"/>`
      + `<circle cx="${x}" cy="72" r="10" fill="none" stroke="var(--label)" stroke-width="2.5"/>`
      + `<line x1="${x}" y1="82" x2="${x}" y2="130" stroke="var(--label)" stroke-width="2.5"/>`
      + `<line x1="${x}" y1="130" x2="${x - 12}" y2="162" stroke="var(--label)" stroke-width="2.5"/><line x1="${x}" y1="130" x2="${x + 12}" y2="162" stroke="var(--label)" stroke-width="2.5"/>`;
    if (out) {
      s += `<line x1="${x - 62}" y1="96" x2="${x + 62}" y2="96" stroke="var(--label)" stroke-width="2.5"/>`
        + `<circle cx="${x - 66}" cy="96" r="9" fill="var(--blue)"/><circle cx="${x + 66}" cy="96" r="9" fill="var(--blue)"/>`;
    } else {
      s += `<polyline points="${x - 1},94 ${x - 16},106 ${x - 4},114" fill="none" stroke="var(--label)" stroke-width="2.5"/><polyline points="${x + 1},94 ${x + 16},106 ${x + 4},114" fill="none" stroke="var(--label)" stroke-width="2.5"/>`
        + `<circle cx="${x - 10}" cy="116" r="8" fill="var(--blue)"/><circle cx="${x + 10}" cy="116" r="8" fill="var(--blue)"/>`;
    }
    return s;
  };

  const svgMomentum = `<svg viewBox="0 0 560 420" role="img" aria-label="Angular momentum L equals moment of inertia times spin rate is conserved: a skater with weights held out spins slowly and with weights pulled in spins fast; likewise early Earth with a close Moon spun fast with about a 4-hour day, while today the Moon is far and Earth spins slower with a 24-hour day">`
    + `<defs>${mk("mom-ah-red", "red")}${mk("mom-ah-green", "green")}${mk("mom-ah-label", "label")}</defs>`
    + T(280, 22, "Angular momentum is conserved:  L = C × ω", { fs: 16 })
    + T(280, 42, "C = moment of inertia (how spread out the mass is) · ω = spin rate", { fs: 12, fw: 600, c: "label2" })
    + skater(140, true)
    + `<path d="M108,182 A34,8 0 0 0 172,182" fill="none" stroke="var(--green)" stroke-width="2.5" marker-end="url(#mom-ah-green)"/>`
    + T(140, 204, "arms out: big C → slow ω", { c: "green" })
    + `<line x1="236" y1="116" x2="324" y2="116" fill="none" stroke="var(--label)" stroke-width="2.5" marker-end="url(#mom-ah-label)"/>`
    + T(280, 106, "pull weights in", { fs: 12 })
    + skater(420, false)
    + `<path d="M388,180 A34,8 0 0 0 452,180" fill="none" stroke="var(--red)" stroke-width="2.5" marker-end="url(#mom-ah-red)"/>`
    + `<path d="M380,190 A42,10 0 0 0 460,190" fill="none" stroke="var(--red)" stroke-width="2.5" marker-end="url(#mom-ah-red)"/>`
    + T(420, 212, "arms in: small C → FAST ω", { c: "red" })
    + T(280, 234, "Same physics: air pulled into a tornado's center → it spins faster", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="10" y1="248" x2="550" y2="248" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* Earth–Moon then vs now */
    + T(130, 270, "Early Earth", { fs: 14 })
    + planet(80, 320, 24, 9)
    + `<path d="M50,296 A38,38 0 0 1 110,296" fill="none" stroke="var(--red)" stroke-width="2.5" marker-end="url(#mom-ah-red)"/>`
    + `<path d="M44,290 A46,46 0 0 1 116,290" fill="none" stroke="var(--red)" stroke-width="2.5" marker-end="url(#mom-ah-red)"/>`
    + `<line x1="104" y1="320" x2="160" y2="320" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="5 4"/>`
    + `<circle cx="168" cy="320" r="8" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/>`
    + T(132, 340, "r small", { fs: 12, fw: 600 })
    + T(130, 368, "Moon close → Earth spins fast", { fw: 600 })
    + T(130, 386, "≈ 4-hour day", { c: "red" })
    + T(400, 270, "Today", { fs: 14 })
    + planet(300, 320, 24, 9)
    + `<path d="M276,296 A34,34 0 0 1 324,296" fill="none" stroke="var(--green)" stroke-width="2.5" marker-end="url(#mom-ah-green)"/>`
    + `<line x1="324" y1="320" x2="522" y2="320" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="5 4"/>`
    + `<circle cx="530" cy="320" r="8" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/>`
    + T(424, 340, "r large (Moon moved out)", { fs: 12, fw: 600 })
    + T(400, 368, "Moon far → Earth spins slower", { fw: 600 })
    + T(400, 386, "24-hour day", { c: "green" })
    + T(280, 412, "Total L (Earth spin + Moon orbit) is constant: Moon's share ↑, Earth's ↓", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* time → x for the diversity curve: 541 Myr at x=50, today at x=530 */
  const svgExt = `<svg viewBox="0 0 560 410" role="img" aria-label="Fossil diversity rising over the last 540 million years with five sharp drops, the Big Five mass extinctions, the worst being the End-Permian and the most recent the K-Pg; below, three boxes for the three trigger categories: volcanism, impacts, and life itself">`
    + T(280, 22, "Fossil record: life keeps diversifying, with five big crashes", { fs: 15 })
    + `<line x1="50" y1="200" x2="530" y2="200" stroke="var(--label)" stroke-width="2"/>`
    + `<line x1="50" y1="200" x2="50" y2="44" stroke="var(--label)" stroke-width="2"/>`
    + T(56, 48, "number of families (diversity)", { a: "start", fs: 12, fw: 600, c: "label2" })
    + T(290, 218, "← older        time (millions of years ago)        today →", { fs: 12, fw: 600, c: "label2" })
    + `<polyline points="50,190 100,132 133,116 138,142 170,128 195,118 200,140 260,110 306,100 311,172 340,142 352,132 357,152 420,112 471,88 476,118 530,58" fill="none" stroke="var(--blue)" stroke-width="3" stroke-linejoin="round"/>`
    + `<circle cx="138" cy="142" r="5" fill="var(--red)"/><circle cx="200" cy="140" r="5" fill="var(--red)"/><circle cx="311" cy="172" r="6" fill="var(--red)"/><circle cx="357" cy="152" r="5" fill="var(--red)"/><circle cx="476" cy="118" r="6" fill="var(--red)"/>`
    + T(133, 106, "O", { fs: 12 }) + T(195, 108, "D", { fs: 12 }) + T(352, 122, "Tr", { fs: 12 })
    + `<line x1="300" y1="72" x2="306" y2="96" stroke="var(--red)" stroke-width="1.5"/>`
    + T(290, 66, "End-Permian 'Great Dying' (worst)", { c: "red" })
    + T(486, 138, "K-Pg:", { c: "red" })
    + T(486, 154, "dinosaurs", { fs: 12, fw: 600 })
    + T(300, 190, "~252 Myr", { fs: 12, fw: 600, c: "label2" })
    + T(486, 190, "~66 Myr", { fs: 12, fw: 600, c: "label2" })
    /* trigger boxes */
    + `<rect x="10" y="236" width="174" height="166" rx="10" fill="var(--bg2)" stroke="var(--orange)" stroke-width="2"/>`
    + `<rect x="193" y="236" width="174" height="166" rx="10" fill="var(--bg2)" stroke="var(--indigo)" stroke-width="2"/>`
    + `<rect x="376" y="236" width="174" height="166" rx="10" fill="var(--bg2)" stroke="var(--green)" stroke-width="2"/>`
    + T(97, 258, "1. VOLCANISM", { c: "orange" }) + T(97, 274, "(flood basalts)", { fs: 12, fw: 600 })
    + T(97, 298, "greenhouse + noxious", { fs: 12, fw: 600 }) + T(97, 314, "gases; ocean chemistry", { fs: 12, fw: 600 })
    + T(97, 330, "burns coal, frees methane", { fs: 12, fw: 600 })
    + T(97, 362, "Siberian Traps →", { fs: 12 }) + T(97, 378, "End-Permian", { fs: 12, c: "orange" })
    + T(280, 258, "2. IMPACTS", { c: "indigo" }) + T(280, 274, "(asteroids)", { fs: 12, fw: 600 })
    + T(280, 298, "fires, tsunami", { fs: 12, fw: 600 }) + T(280, 314, "dust blocks sunlight", { fs: 12, fw: 600 })
    + T(280, 330, "releases carbon", { fs: 12, fw: 600 })
    + T(280, 362, "~10 km rock, Chicxulub →", { fs: 12 }) + T(280, 378, "K-Pg", { fs: 12, c: "indigo" })
    + T(463, 258, "3. LIFE ITSELF", { c: "green" }) + T(463, 274, "(incl. humans)", { fs: 12, fw: 600 })
    + T(463, 298, "Earth-system", { fs: 12, fw: 600 }) + T(463, 314, "engineering", { fs: 12, fw: 600 })
    + T(463, 330, "hunting, habitat loss", { fs: 12, fw: 600 })
    + T(463, 362, "moa, megafauna;", { fs: 12 }) + T(463, 378, "'sixth extinction'?", { fs: 12, c: "green" })
    + `</svg>`;

  const svgHumans = `<svg viewBox="0 0 560 430" role="img" aria-label="Humans arrive at the very end of Earth's history. Climate bands set by Hadley circulation run east–west, so people spread easily across east–west Eurasia but must cross wet and desert zones in the north–south Americas. Human population rises exponentially to about 8 billion. Energy is still about 80% fossil fuels and must transition">`
    + `<defs>${mk("hum-ah-green", "green")}${mk("hum-ah-red", "red")}</defs>`
    + T(280, 22, "Humans: very late arrivals, very fast growth", { fs: 16 })
    + `<rect x="20" y="34" width="520" height="16" rx="4" fill="var(--fill)" stroke="var(--label2)" stroke-width="1"/>`
    + `<rect x="534" y="34" width="6" height="16" fill="var(--red)"/>`
    + T(20, 66, "Earth forms ~4.5 Gyr ago (Jan 1)", { a: "start", fs: 12, fw: 600 })
    + T(540, 66, "hominids ~7 Myr · history ~7 kyr", { a: "end", fs: 12, c: "red" })
    + T(280, 84, "universe ~14 Gyr · life ~3.5 Gyr · multicellular ~600 Myr · history = last ~50 s", { fs: 12, fw: 600, c: "label2" })
    /* migration panel */
    + T(140, 108, "Migration follows climate bands", { fs: 13 })
    + `<rect x="10" y="150" width="262" height="22" fill="var(--orange)" fill-opacity="0.25" stroke="none"/>`
    + `<rect x="10" y="196" width="262" height="22" fill="var(--teal)" fill-opacity="0.3" stroke="none"/>`
    + `<rect x="10" y="242" width="262" height="22" fill="var(--orange)" fill-opacity="0.25" stroke="none"/>`
    + T(268, 166, "~30°N dry", { a: "end", fs: 12, fw: 600 })
    + T(268, 212, "equator wet", { a: "end", fs: 12, fw: 600 })
    + T(268, 258, "~30°S dry", { a: "end", fs: 12, fw: 600 })
    + `<rect x="102" y="120" width="140" height="24" rx="8" fill="var(--green)" fill-opacity="0.35" stroke="var(--green)" stroke-width="2"/>`
    + `<line x1="116" y1="132" x2="228" y2="132" stroke="var(--green)" stroke-width="2.5" marker-start="url(#hum-ah-green)" marker-end="url(#hum-ah-green)"/>`
    + T(172, 284, "Eurasia (east–west): stays in", { fs: 12, c: "green" })
    + T(172, 298, "one zone → spreads easily", { fs: 12, c: "green" })
    + `<rect x="26" y="116" width="40" height="160" rx="10" fill="var(--blue)" fill-opacity="0.2" stroke="var(--blue)" stroke-width="2"/>`
    + `<line x1="46" y1="126" x2="46" y2="266" stroke="var(--red)" stroke-width="2.5" marker-end="url(#hum-ah-red)"/>`
    + T(46, 318, "Americas (N–S): cross", { fs: 12, c: "red", a: "start" })
    + T(46, 332, "zones → slower", { fs: 12, c: "red", a: "start" })
    /* population panel */
    + T(420, 108, "Population: exponential", { fs: 13 })
    + `<line x1="306" y1="300" x2="546" y2="300" stroke="var(--label)" stroke-width="2"/>`
    + `<line x1="306" y1="300" x2="306" y2="124" stroke="var(--label)" stroke-width="2"/>`
    + `<path d="M306,296 C420,295 480,290 506,250 C520,220 528,170 540,136" fill="none" stroke="var(--red)" stroke-width="3"/>`
    + T(534, 128, "~8 billion", { a: "end", fs: 12, c: "red" })
    + T(380, 286, "most of history: tiny", { fs: 12, fw: 600 })
    + T(496, 246, "last ~200 yr", { a: "end", fs: 12, fw: 600 })
    + T(426, 318, "time →", { fs: 12, fw: 600, c: "label2" })
    + T(426, 334, "more people = more exposure + CO₂", { fs: 12, fw: 600, c: "label2" })
    /* energy box */
    + `<rect x="10" y="348" width="540" height="76" rx="10" fill="var(--bg2)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(280, 368, "Energy: ~80% fossil fuels, finite, but climate change limits them first", { fs: 13 })
    + T(280, 388, "Alternatives: solar · wind · nuclear · geothermal (each has limits)", { fs: 12, fw: 600 })
    + T(280, 408, "+ carbon tax / cap &amp; trade · carbon capture · negative emissions", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  Object.assign(W.DIAGRAMS, {
    moonform: { svg: svgMoon, cap: "A Mars-sized impactor (Theia) hits the proto-Earth in a glancing blow; mantle rock vaporizes into a silicate cloud in orbit and re-accretes into the Moon. Each Earth–Moon clue is explained by the impact." },
    momentum: { svg: svgMomentum, cap: "L = C × ω is conserved. Pull mass in (smaller C) and spin speeds up (skater, tornado). As the Moon moved out, the Moon's orbit took more of the angular momentum and Earth's spin slowed: about 4-hour days then, 24-hour days now." },
    extinctions: { svg: svgExt, cap: "Diversity (number of fossil families) rises over time but crashes in five major mass extinctions. Triggers fall into three categories: flood-basalt volcanism (End-Permian, Siberian Traps), impacts (K-Pg, Chicxulub) and life itself." },
    risehumans: { svg: svgHumans, cap: "Humans are a sliver at the end of Earth's history. Hadley-circulation climate bands let people spread easily along east–west Eurasia but not along north–south continents. Population grew exponentially, and energy (~80% fossil fuels) must transition." }
  });

  /* ================= GLOSSARY ================= */
  const G = [
    { term: "Giant-impact hypothesis", aka: ["giant impact", "giant-impact model", "giant impact model", "Moon-forming impact"],
      kid: "The idea that the Moon was made when a Mars-sized planet smashed into the young Earth and the splashed-off rock clumped together.",
      exam: "The modern model for lunar formation: an oblique collision between a Mars-sized impactor and the proto-Earth vaporized mostly mantle material, which re-accreted in orbit into the Moon.",
      example: "Explains the Moon's low iron, dry rocks and the Earth–Moon system's high angular momentum.",
      remember: "Giant hit → Moon bit.", related: ["moonform"] },
    { term: "Theia", aka: ["Mars-sized impactor"],
      kid: "The nickname for the Mars-sized planet that hit young Earth and made the Moon. (You don't need to memorize the name.)",
      exam: "Name given to the hypothesized Mars-sized body whose glancing impact with the proto-Earth formed the Moon.",
      example: "Theia's angular momentum went into spinning up Earth and launching debris.",
      remember: "Theia hit Earth; the Moon was her 'baby'.", related: ["moonform"] },
    { term: "Proto-Earth", aka: ["proto Earth", "early Earth"],
      kid: "Baby Earth: the young planet before the Moon-making crash.",
      exam: "Earth in its earliest stage of formation, before the Moon-forming giant impact.",
      example: "The Mars-sized impactor struck the proto-Earth.",
      remember: "Proto = first.", related: ["moonform"] },
    { term: "Volatiles", aka: ["volatile", "volatile elements", "low in volatiles"],
      kid: "Stuff that turns into gas easily, like water. Moon rocks have very little of it: they're dry.",
      exam: "Elements and compounds (e.g., water) that vaporize at relatively low temperatures; Moon rocks are depleted in volatiles.",
      example: "The vaporized silicate cloud lost its volatiles, so the Moon is dry(-ish).",
      remember: "Volatile = flies away.", related: ["moonform"] },
    { term: "Capture hypothesis", aka: ["capture model", "gravitational capture"],
      kid: "An old idea that Earth's gravity grabbed a passing rock to be its Moon.",
      exam: "Older model in which the Moon formed elsewhere and was captured by Earth's gravity; explains high angular momentum but not the Moon's low iron and volatile content.",
      example: "Some other moons in the solar system probably did form by capture.",
      remember: "Captured body should look like normal solar-system stuff; the Moon doesn't.", related: ["moonform"] },
    { term: "Fission hypothesis", aka: ["fission model", "fission"],
      kid: "An old idea that a super-fast-spinning Earth flung off a blob that became the Moon.",
      exam: "Older model in which the Moon spun off a rapidly rotating Earth; explains low iron (mantle origin) but requires far too much angular momentum.",
      example: "Rejected because the Earth–Moon system doesn't have enough angular momentum.",
      remember: "Fission = splitting; too much spin needed.", related: ["moonform", "momentum"] },
    { term: "Co-formation hypothesis", aka: ["coformation", "co-formation", "accreted in place"],
      kid: "An old idea that the Moon just formed next to Earth from the same leftover dust.",
      exam: "Older model in which the Moon accreted in place beside Earth; explains neither its iron deficiency nor the high angular momentum.",
      example: "If true, the Moon should be made of the same stuff as Earth.",
      remember: "Co-formed twins would match; they don't.", related: ["moonform"] },
    { term: "Linear momentum", aka: ["momentum", "p = mv"],
      kid: "How hard it is to stop something moving: heavy and fast things have lots of momentum.",
      exam: "The product of mass and velocity (p = mv; units kg·m/s or N·s); conserved in a closed system and changed by a force applied over time (Δp = FΔt).",
      example: "A cue ball stops and transfers its momentum to another pool ball.",
      remember: "Momentum = mass × motion.", related: ["momentum"] },
    { term: "Angular momentum", aka: ["L = m r² ω", "angular momenta"],
      kid: "Spin-momentum: how much 'spin' a twirling or orbiting thing has. It can't be created or destroyed, only passed around.",
      exam: "The rotational analog of linear momentum: L = m·v·r = m r² ω = C·ω (units kg·m²/s); conserved for a closed rotating or orbiting system.",
      example: "The Earth–Moon system has unusually high angular momentum.",
      remember: "Linear momentum with an extra r.", related: ["momentum", "moonform"] },
    { term: "Moment of inertia", aka: ["C = m r²", "rotational inertia"],
      kid: "A number that says how spread out the mass of a spinning thing is. Arms out = big; arms in = small.",
      exam: "C = m r²; describes how mass is distributed relative to the rotation axis. Mass farther from the axis gives a larger moment of inertia; L = C·ω.",
      example: "Earth's mass is concentrated toward its center (dense iron core), giving it a lower moment of inertia than a uniform sphere.",
      remember: "Far mass = big C = slow spin (for the same L).", related: ["momentum"] },
    { term: "Angular velocity", aka: ["ω", "omega"],
      kid: "How fast something turns around: how many spins per second.",
      exam: "Rate of rotation, ω = 2π / T (T = period); appears in L = m r² ω.",
      example: "The skater's angular velocity increases when she pulls her arms in.",
      remember: "Omega = spin speed.", related: ["momentum"] },
    { term: "Torque", aka: ["moment (force)", "τ = F·r"],
      kid: "A twist: the turning version of a push. Pushing on the end of a long wrench makes a big torque.",
      exam: "The rotational analog of a force: τ = F × r (force times distance from the pivot); also called a moment.",
      example: "A torque changes angular momentum, just as a force changes linear momentum.",
      remember: "Force pushes, torque twists.", related: ["momentum"] },
    { term: "Ice-skater effect", aka: ["ice skater effect", "ice skater demo", "spinning platform demo"],
      kid: "When a spinning skater pulls her arms in, she spins faster, because her spin-momentum has to stay the same.",
      exam: "Demonstration of conservation of angular momentum: decreasing the moment of inertia (pulling mass inward) increases angular velocity.",
      example: "Prof. Long's spinning-platform demo with weights; also why tornadoes spin up as air converges.",
      remember: "Arms in, spin up.", related: ["momentum"] },
    { term: "Length of day", aka: ["day length", "4-hour day"],
      kid: "How long one spin of Earth takes. It used to be only about 4 hours and is now 24, because the Moon moved away.",
      exam: "Earth's rotation period; it has increased over geologic time as the Moon's orbit expanded, because the Earth–Moon system conserves angular momentum.",
      example: "Early Earth: ~4-hour day; today: 24 hours.",
      remember: "Moon drifts out, days stretch out.", related: ["momentum", "moonform"] },
    { term: "Fossil record", aka: ["fossils", "fossil"],
      kid: "All the fossils we've found, read like a history book of life: who lived when, and who disappeared.",
      exam: "The record of past life preserved in rocks; shows species continually appearing and going extinct and five major mass extinctions.",
      example: "Cuvier (1786) used fossils to show mammoths were different from elephants and had gone extinct.",
      remember: "Rocks are life's diary.", related: ["extinctions"] },
    { term: "Body fossil", aka: ["body fossils"],
      kid: "A fossil of part of the animal itself, like a bone, tooth or shell.",
      exam: "Preserved remains of an organism, usually hard parts (shells, bones, teeth); soft-tissue preservation is rarer.",
      example: "The Apatosaurus skeleton at the Yale Peabody Museum.",
      remember: "Body = the body itself.", related: ["extinctions"] },
    { term: "Trace fossil", aka: ["trace fossils"],
      kid: "A fossil of what an animal did, like a footprint or scratch mark, not the animal itself.",
      exam: "Evidence of an organism's activity (footprints, scratch marks, burrows) rather than its remains.",
      example: "Dinosaur footprints at Dinosaur State Park, Connecticut.",
      remember: "Trace = traces left behind.", related: ["extinctions"] },
    { term: "Background extinction", aka: ["background extinctions", "background level of extinction"],
      kid: "The normal, everyday disappearing of species that is always going on, even without a disaster.",
      exam: "The ongoing, continual rate of species extinction between mass extinctions, caused by inability to adapt to changing conditions (or bad luck).",
      example: "About 99.9% of all species that have ever existed are extinct.",
      remember: "Background = always humming in the background.", related: ["extinctions"] },
    { term: "Mass extinction", aka: ["mass extinctions", "Big Five", "five major mass extinctions"],
      kid: "A time when a huge share of all kinds of living things died out in a short time.",
      exam: "A geologically brief event in which a large fraction of species go extinct; the fossil record shows five major ones (Big Five).",
      example: "End-Permian (worst) and End-Cretaceous/K-Pg (dinosaurs).",
      remember: "Five big crashes on the diversity curve.", related: ["extinctions"] },
    { term: "Flood basalt", aka: ["flood basalts", "large igneous province", "traps"],
      kid: "A monster volcanic eruption where lava floods out over a huge area, far bigger than any volcano today.",
      exam: "Immense volumes of basaltic lava erupted in a geologically short time, covering vast areas; releases greenhouse and noxious gases and changes ocean chemistry.",
      example: "Siberian Traps (End-Permian); Deccan Traps (India, near the K-Pg); Ontong Java plateau (raised sea level ~10 m).",
      remember: "Flood of basalt lava.", related: ["extinctions"] },
    { term: "Siberian Traps", aka: ["Siberian traps"],
      kid: "A gigantic lava flood in Siberia that caused the worst extinction ever.",
      exam: "Flood basalt province whose eruption (end of the Permian) released enormous CO₂, partly by burning coal beds and releasing methane, driving the End-Permian mass extinction.",
      example: "Caused drastic warming, acid rain, and anoxic, acidic oceans.",
      remember: "Siberia + lava = Great Dying.", related: ["extinctions"] },
    { term: "Deccan Traps", aka: ["Deccan traps", "Deccan volcanism"],
      kid: "A huge lava flood in India that happened around the time the dinosaurs died.",
      exam: "Flood basalt province in western India erupting around the K-Pg boundary; Gerta Keller (Bosker reading) argues it, not the asteroid, caused the K-Pg extinction.",
      example: "Impact supporters say its biggest eruptions were too slow or too late to be the main cause.",
      remember: "Deccan = the volcanic 'suspect' in the dinosaur case.", related: ["extinctions"] },
    { term: "End-Permian mass extinction", aka: ["Great Dying", "End Permian", "P-T extinction", "Permian–Triassic extinction"],
      kid: "The worst die-off ever, about 252 million years ago, when most sea life and much land life vanished.",
      exam: "Most severe mass extinction (~252 Myr ago; >80% of species); main cause Siberian Traps flood basalts → drastic warming and widespread ocean anoxia and acidification.",
      example: "Pangaea's configuration and reduced shallow seas made it worse.",
      remember: "Permian = Pours lava.", related: ["extinctions"] },
    { term: "K-Pg extinction", aka: ["K-T extinction", "End-Cretaceous extinction", "Cretaceous–Paleogene extinction", "K-Pg", "K-T"],
      kid: "The die-off 66 million years ago, when a giant space rock wiped out the dinosaurs.",
      exam: "End-Cretaceous mass extinction (~66 Myr ago) caused by a ~10 km asteroid impact (Chicxulub crater); killed ~¾ of plant and animal species, including the dinosaurs.",
      example: "Evidence: iridium-rich boundary clay (first found at Gubbio, Italy), shocked quartz, soot.",
      remember: "K-Pg = Kaboom.", related: ["extinctions", "risehumans"] },
    { term: "Chicxulub crater", aka: ["Chicxulub"],
      kid: "The buried crater in Mexico left by the asteroid that killed the dinosaurs.",
      exam: "Impact structure on the Yucatán Peninsula, Mexico, associated with the ~10 km asteroid that caused the K-Pg mass extinction.",
      example: "Found by PEMEX geophysicists in 1978; linked to the Alvarez hypothesis around 1990.",
      remember: "Say 'CHEEK-shoo-loob'. The one crater name you must know.", related: ["extinctions"] },
    { term: "Iridium anomaly", aka: ["iridium", "iridium layer", "iridium spike"],
      kid: "A thin clay layer around the world with lots of iridium, a metal that's rare on Earth's surface but common in space rocks.",
      exam: "Elevated iridium in the K-Pg boundary clay worldwide; iridium is depleted in Earth's crust (sank to the core) but abundant in meteorites, indicating a large impact.",
      example: "Discovered by the Alvarez team at Gubbio, Italy (1980).",
      remember: "Iridium = space-rock fingerprint.", related: ["extinctions"] },
    { term: "Shocked quartz", aka: ["shocked minerals"],
      kid: "Sand grains cracked in a special way that only a huge impact can do.",
      exam: "Quartz grains with deformation features produced by extreme impact shock pressures; found in the K-Pg boundary layer.",
      example: "Along with soot and glass beads (tektites), supports the impact hypothesis.",
      remember: "Shocked by the impact.", related: ["extinctions"] },
    { term: "Ocean anoxia", aka: ["anoxia", "anoxic", "anoxic oceans"],
      kid: "When ocean water loses its oxygen, so sea animals suffocate.",
      exam: "Depletion of dissolved oxygen in ocean water; widespread during the End-Permian extinction due to warming and sluggish circulation.",
      example: "End-Permian deep water became anoxic and CO₂-rich.",
      remember: "An-oxic = no oxygen.", related: ["extinctions"] },
    { term: "Ocean acidification", aka: ["acidification", "acidic oceans"],
      kid: "When the ocean absorbs lots of CO₂ and becomes more acidic, which hurts shelled creatures.",
      exam: "Lowering of ocean pH as it absorbs CO₂; a major killing mechanism in the End-Permian mass extinction.",
      example: "Siberian Traps CO₂ → acidic oceans.",
      remember: "Extra CO₂ makes the sea sour.", related: ["extinctions"] },
    { term: "Megafauna extinction", aka: ["megafauna", "sixth extinction", "anthropogenic extinction"],
      kid: "When people spread around the world, many giant animals (mammoths, giant sloths, moas) disappeared.",
      exam: "Human-associated extinction of large animals as humans spread across continents; today's human-driven losses are sometimes called a 'sixth extinction' (debated).",
      example: "New Zealand's moa were hunted to extinction within ~100 years of human settlement.",
      remember: "Humans = life itself as an extinction trigger.", related: ["extinctions", "risehumans"] },
    { term: "Hominid", aka: ["hominids", "hominin"],
      kid: "Humans and our closest walking-on-two-legs ancestors.",
      exam: "Members of the human lineage after it separated from the other great apes, roughly 7 million years ago.",
      example: "Lucy (~4 Myr); fossils from Chad push the oldest hominid ancestor to ~7 Myr.",
      remember: "Hominid = 'human-ish'.", related: ["risehumans"] },
    { term: "Multicellular life", aka: ["complex life", "multi-cellular life"],
      kid: "Living things made of many cells, like plants and animals, which only showed up about 600 million years ago.",
      exam: "Complex organisms composed of many cells; first appeared ~600 Myr ago, nearly 3 billion years after the first single-celled life.",
      example: "For most of Earth's history, life was only microbes.",
      remember: "Many cells, late arrival.", related: ["risehumans"] },
    { term: "Uplift of East Africa", aka: ["East African uplift", "uplift of Africa", "East African rift"],
      kid: "East Africa got pushed up higher, which made the land drier and turned forests into grassland.",
      exam: "Tectonic uplift of (East) Africa (rifting, possibly a mantle plume) produced drier, more varied land environments, driving the shift from rainforest to savanna.",
      example: "Favored the adaptation from tree-dwelling to ground-dwelling primates.",
      remember: "Lift the land, dry the land.", related: ["risehumans"] },
    { term: "Tethys Sea", aka: ["Tethys", "Tethys Ocean"],
      kid: "An old sea between Africa and Europe/Asia that closed up as the continents moved together.",
      exam: "Ocean between Africa and Eurasia whose closure (~30 Myr ago) removed coastline and dried land environments.",
      example: "One of the tectonic drivers of the environment in which hominids evolved.",
      remember: "Tethys closed, land dried.", related: ["risehumans"] },
    { term: "Savanna", aka: ["savannah", "grassland"],
      kid: "Big grassy land with only scattered trees.",
      exam: "Grassland with scattered trees; replaced rainforest in East Africa as climate cooled and the land was uplifted, favoring ground-dwelling hominids.",
      example: "Rainforest → savanna transition.",
      remember: "Fewer trees, more walking.", related: ["risehumans"] },
    { term: "Climatic optimum", aka: ["climate optimum", "Holocene climatic optimum"],
      kid: "A warm, comfy stretch of climate several thousand years ago, right when people started farming and building towns.",
      exam: "A warm interval after the last Ice Age (peaking several thousand years ago) that coincided with the rise of agriculture, animal domestication and civilization.",
      example: "Followed the cold Younger Dryas event ~10,000 years ago.",
      remember: "Optimum = best climate for crops.", related: ["risehumans"] },
    { term: "Exponential growth", aka: ["exponential", "exponential population growth"],
      kid: "Growth that keeps speeding up because the bigger something gets, the faster it grows, like a snowball rolling downhill.",
      exam: "Growth at a rate proportional to current size, producing a curve that is flat for a long time then rises steeply; describes human population over history.",
      example: "Human population was a tiny fraction of today's for most of history, then rose to ~8 billion mostly in the last ~200 years.",
      remember: "Hockey stick.", related: ["risehumans"] },
    { term: "Carrying capacity", aka: ["carrying capacities"],
      kid: "The most living things an area can feed and support.",
      exam: "The maximum population an environment's resources can sustain; other species grow until they reach it, while humans use technology and energy to extract more resources.",
      example: "Bacteria in a petri dish grow until resources run out.",
      remember: "Capacity = how many the place can carry.", related: ["risehumans"] },
    { term: "Energy transition", aka: ["energy transitions", "renewable energy", "alternative energy"],
      kid: "Switching from burning coal, oil and gas to cleaner energy like sun, wind and nuclear.",
      exam: "Shift from fossil fuels (~80% of global energy) to alternatives (solar, wind, nuclear, geothermal), needed because CO₂-driven climate change limits fossil fuel use before supplies run out.",
      example: "Fossil share has fallen (from ~87% about a decade ago to ~80%), but total energy use keeps rising.",
      remember: "Climate, not supply, sets the deadline.", related: ["risehumans"] },
    { term: "Carbon capture and sequestration", aka: ["CCS", "carbon capture", "negative emissions"],
      kid: "Catching CO₂ before or after it gets into the air and locking it away underground or in rocks.",
      exam: "Capturing CO₂ and storing it (e.g., in rocks); along with 'negative emissions' (actively removing CO₂), needed to meet Paris Agreement limits of 1.5–2 °C.",
      example: "Listed with carbon tax/cap & trade and geoengineering as possible solutions.",
      remember: "Put the carbon back in the ground.", related: ["risehumans"] }
  ];
  const taken = new Set();
  W.GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => taken.add(String(n).toLowerCase())));
  G.forEach((g) => {
    if (taken.has(g.term.toLowerCase())) return;
    const aka = (g.aka || []).filter((n) => !taken.has(n.toLowerCase()));
    const cat = g.related[0] === "moonform" || g.related[0] === "momentum" ? "Moon & momentum" : "Extinctions & humans";
    W.GLOSSARY.push(Object.assign({}, g, { aka, cat, first: false }));
    [g.term].concat(aka).forEach((n) => taken.add(n.toLowerCase()));
  });

  /* ================= MUSTKNOW ================= */
  W.MUSTKNOW.push({
    group: "Moon formation & momentum",
    items: [
      { k: "Earth–Moon clues", v: "High angular momentum (~4-hr day if all in Earth's spin); Moon ~1% of Earth's mass; low iron; dry rocks; orbit expanding (once ~15× closer)", trick: "'Big Spin, No Iron, No Water, Drifting.'" },
      { k: "Giant-impact model", v: "Mars-sized impactor ('Theia') hits proto-Earth with a glancing blow; vaporized mantle forms silicate cloud → re-accretes into Moon", trick: "'Side-swipe, splash, clump.'" },
      { k: "Why older models fail", v: "Capture: no low iron/dryness. Fission: needs too much angular momentum. Co-formation: explains neither", trick: "'Only the impact ticks every box.'" },
      { k: "Linear momentum", v: "p = mv (kg·m/s); conserved (pool balls); Δp = F·Δt", trick: "'Mass × motion.'" },
      { k: "Angular momentum & moment of inertia", v: "L = m v r = m r² ω = C ω; C = m r² (mass far out → big C); L is conserved", trick: "'Linear momentum plus an extra r.'" },
      { k: "Ice-skater effect", v: "Pull weights in → smaller C → faster ω; same for air converging into a tornado", trick: "'Arms in, spin up.'" },
      { k: "Earth's length of day", v: "Moon moved out → Moon's orbital L ↑ → Earth's spin L ↓ → slower spin, longer day (~4 h → 24 h)", trick: "'Moon drifts out, days stretch out.'" }
    ]
  });
  W.MUSTKNOW.push({
    group: "Mass extinctions & the rise of humans",
    items: [
      { k: "Fossil record's two lessons", v: "Species continually appear and go extinct; five major mass extinctions", trick: "'Always churning, five big crashes.'" },
      { k: "Three trigger categories", v: "Flood-basalt volcanism (ocean chemistry, noxious + greenhouse gases); impacts (fires, tsunami, dust, carbon); life itself (Earth-system engineering, humans)", trick: "'V-I-L: Volcanism, Impacts, Life.'" },
      { k: "End-Permian 'Great Dying'", v: "~252 Myr; worst ever, >80% of species; Siberian Traps flood basalts → drastic warming, ocean anoxia + acidification", trick: "'Permian Pours lava.'" },
      { k: "K-Pg (K-T) extinction", v: "~66 Myr; ~10 km asteroid, Chicxulub crater; ~¾ of plant and animal species incl. dinosaurs; iridium layer evidence", trick: "'K-Pg goes Kaboom.'" },
      { k: "Bosker reading", v: "Keller: Deccan Traps volcanism caused K-Pg gradually; impacters: abrupt extinction matching Chicxulub; still debated, not decided by vote", trick: "'Volcano vs. asteroid: the dinosaur wars.'" },
      { k: "Human timescale", v: "Universe ~14 Gyr, Earth ~4.5 Gyr, life ~3.5 Gyr, multicellular ~600 Myr, hominids ~7 Myr, history ~7 kyr (last ~50 s of a 1-year Earth calendar)", trick: "'14, 4.5, 3.5, 0.6, 7 million, 7 thousand.'" },
      { k: "Drivers of hominid evolution & migration", v: "Long-term cooling, post-Ice Age warming + climate optimum (agriculture); uplift of East Africa → drier savanna; Hadley zones favor east–west spread (Eurasia)", trick: "'Cool, Lift, Wide.'" },
      { k: "Population & energy", v: "Exponential growth (~8 billion, mostly last ~200 yr; slowing) → more vulnerability + CO₂; fossil fuels ~80% of energy, finite but climate limits them first → energy transition", trick: "'Boom, then Burn less.'" }
    ]
  });

  /* ================= PLAN HOOK ================= */
  W.MOON_IDS = ["moonform", "momentum", "extinctions", "risehumans"];
})();
