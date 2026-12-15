/* Unit 5: Volcanoes & melting (Lectures 12–15, tested on Midterm 1 Q4, in the final study guide).
   Sources: Lect12–14 slides + key points, Lect15 key points + handwritten in-depth notes (10/9),
   HW4 solutions, lecture transcripts 10/2, 10/5, 10/7, 10/9, the Oct 9 Midterm 1 review, the Dec 12 final review.
   Adds 6 concepts with THINK / MEMORY / EASY / GRILL / PRETEST / CARDS / MCQ / DIAGRAMS / GLOSSARY / MUSTKNOW. */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {}; W.EASY = W.EASY || {};
  if (W.VOLC_IDS) return; // already loaded

  /* ================= UNIT ================= */
  if (!W.UNITS.some((u) => u[0] === "5")) W.UNITS.push(["5", "Volcanoes & melting"]);

  /* ================= CONCEPTS ================= */
  const NEW = [
    {id:"volcsettings",u:"5",title:"Where volcanoes happen: ridges, subduction zones, hotspots",
     teach:["Almost all volcanoes happen in just <b>three places</b>: <b>mid-ocean ridges</b> (plates pulling apart), <b>subduction zones</b> (one plate diving under another) and <b>hotspots</b> (hot mantle plumes, like under Hawaii). About 90% of volcanoes sit on plate boundaries.",
      "<b>Mid-ocean ridges</b>: lava oozes out <b>underwater</b> and freezes into blobby <b>pillow basalts</b>. Not explosive. Ridges make most of Earth's magma and build all the ocean floor.",
      "<b>Subduction zones</b>: the sinking slab drags water down, and the volcanoes above it (in a line called a <b>volcanic arc</b>, like Japan or the Cascades) are the <b>most explosive and dangerous</b> on Earth.",
      "<b>Hotspots</b>: a hot plume rises from deep in the mantle and makes <b>extra</b> melt, enough to pile up into <b>ocean islands</b> like Hawaii. Eruptions are mostly gentle lava flows.",
      "<b>Transform</b> boundaries (plates sliding past) have basically <b>no</b> volcanoes: nothing rises, no water goes down.",
      "Bonus: volcanoes are <b>messengers from the mantle</b>. Ridge lavas come from the <b>shallow</b> mantle; hotspot lavas come from the <b>deep</b> mantle."],
     ask:"Almost all volcanism on Earth occurs in three tectonic settings. Name them, describe what eruptions are typically like in each, and explain why volcanoes are scientifically valuable (what do mid-ocean ridge vs. hotspot lavas sample?).",
     must:["Three settings: divergent boundaries (mid-ocean ridges), convergent boundaries (subduction zones), hotspots (mantle plumes); transforms have essentially none",
      "Ridges: underwater, non-explosive pillow basalt (mafic) eruptions; most of Earth's magma, making the oceanic crust",
      "Subduction zones: the most explosive and dangerous eruptions (felsic, volatile-rich magma; volcanic arcs, Ring of Fire)",
      "Hotspots: more melting and magma production, which builds ocean islands (e.g., Hawaii); mafic, relatively gentle eruptions",
      "Volcanoes bring mantle material to the surface: ridge volcanoes sample the shallow mantle, hotspot volcanoes sample the deep mantle"],
     model:"Almost all volcanism occurs in three settings (about 90% of volcanoes are on plate boundaries). (1) Divergent plate boundaries (mid-ocean spreading centers): the plates are pulled apart by sinking slabs, shallow mantle rises to fill the gap and undergoes decompression melting, and the mafic (basaltic) magma erupts slowly and non-explosively underwater as pillow basalts. Ridges produce most of the magma erupted on Earth and make the oceanic crust. (2) Convergent plate boundaries (subduction zones): water carried down by the slab causes dehydration melting of the mantle wedge, and the resulting felsic, volatile-rich magma feeds volcanic arcs (e.g., Japan, the Cascades, the Andes) with the most explosive and dangerous eruptions. (3) Hotspots (mantle plumes), usually away from plate boundaries (e.g., Hawaii, Iceland): a hot plume rising from the deep mantle undergoes decompression melting and produces more melt than a ridge, enough to build ocean islands; eruptions are mafic and relatively gentle. Transform boundaries have essentially no volcanism. Volcanoes are scientifically valuable because they bring material up from the mantle: mid-ocean ridge lavas sample the shallow mantle, while hotspot lavas sample the deep mantle, and their slightly different chemistry tells us about chemical layering in the mantle."},

    {id:"melting",u:"5",title:"Why the solid mantle melts: decompression vs. dehydration melting",
     teach:["The mantle is <b>solid</b> almost everywhere. It is NOT a sea of lava. Melting is rare, and it only happens in a few spots under volcanoes.",
      "You can melt a rock 3 ways: <b>(1) heat it up</b>, <b>(2) lower its pressure</b>, or <b>(3) add water</b>. Way 1 is how you melt butter on the stove, but in the Earth it's ways 2 and 3 that matter.",
      "Squeezing makes melting harder, so the <b>melting temperature goes up with pressure</b>. On the professor's diagram (temperature →, pressure/depth ↓), a <b>melting curve</b> splits <b>solid</b> (left) from <b>liquid</b> (right).",
      "<b>Decompression melting</b> (ridges and hotspots): hot mantle <b>rises</b>, the pressure drops, and it moves <b>straight up</b> on the diagram until it crosses the curve and melts, with no heat added. A plume is a couple hundred degrees <b>hotter</b>, so it crosses the curve <b>deeper</b> and makes <b>more</b> melt.",
      "<b>Dehydration melting</b> (subduction zones): the slab carries water down in <b>hydrous minerals</b>. Around 100 km deep they let go of the water, which seeps into the <b>mantle wedge</b> above. Water <b>lowers the melting temperature</b> (shifts the curve <b>left</b>), so the wedge melts without getting hotter.",
      "It's like <b>salt on an icy driveway</b>: the salt melts the ice without warming it. Subduction zones are actually <b>colder</b> than average mantle (like ice cubes dumped in a drink), so heat can't be the reason."],
     ask:"(i) Why does a rising parcel of mantle rock beneath a mid-ocean ridge undergo melting? (ii) Why does a mantle rock located above a subducting slab undergo melting? Explain each, using a pressure–temperature (melting curve) sketch.",
     must:["The mantle is solid almost everywhere; rising mantle does not get hotter (and subduction zones are colder than average), so melting is not caused by heating",
      "Melting temperature increases with pressure (pressure makes it harder for molecules to break bonds and become liquid); the melting curve separates solid from liquid on a P–T diagram",
      "Ridges (and hotspots): decompression (pressure-release) melting: rising mantle's pressure drops, it crosses the melting curve and partially melts; a hotter plume crosses it deeper and makes more melt",
      "Above a slab: dehydration (hydrous) melting: hydrous minerals in the slab release water (around 100 km depth) into the mantle wedge; water lowers the melting temperature (curve shifts left), so the wedge melts without being heated"],
     model:"The mantle is solid almost everywhere, and rising mantle does not get hotter (if anything it cools slightly), while subduction zones are colder than average mantle, so neither kind of melting is caused by heating. On a pressure–temperature diagram, the melting curve (solidus) separates solid from liquid, and the melting temperature increases with pressure, because at high pressure it is harder for molecules to mobilize and break their bonds. (i) Beneath a mid-ocean ridge, the plates are pulled apart and mantle rock rises to fill the gap; its pressure drops while its temperature stays nearly the same, so it moves up on the diagram until it crosses the melting curve and partially melts. This is decompression (pressure-release) melting. (The same happens in hotspot plumes, which are hotter, so they cross the curve deeper and make more melt.) (ii) Above a subducting slab, the slab carries water down in sediments and hydrous minerals; at around 100 km depth these minerals become unstable and release their water into the overlying mantle wedge. The water weakens the bonds in the mantle minerals and lowers the melting temperature, shifting the melting curve to the left, so the wedge rock, without changing its temperature or pressure, now lies on the liquid side of the wet melting curve and melts. This is dehydration (hydrous) melting, analogous to salt melting ice on a driveway."},

    {id:"silicates",u:"5",title:"Silicates, felsic vs. mafic, Bowen's reaction series and rock types",
     teach:["The crust is made mostly of just two elements: <b>oxygen</b> and <b>silicon</b>. One Si grabs four O's to make a little pyramid called a <b>silicate tetrahedron</b> (SiO₄).",
      "Those tetrahedra love to <b>link up into chains and sheets</b>, like the stretchy gluten strands in bread dough. More silica = more chains = <b>stickier</b> melt.",
      "<b>Felsic</b> (feldspar + silica) = <b>lots of silica</b> (about 65–75%), lighter, melts at <b>low</b> temperature, makes continents. <b>Mafic</b> (magnesium + Fe, iron) = <b>less silica</b> (about 45–50%), heavier, melts at <b>high</b> temperature, makes ocean floor.",
      "<b>Bowen's reaction series</b>: cool a melt and the <b>mafic</b> minerals (like green olivine) <b>crystallize first</b>, the <b>felsic</b> ones (feldspar, quartz) <b>last</b>. Heat a rock and it flips: <b>felsic melts first</b>, <b>mafic melts last</b>.",
      "That's why subduction magmas end up felsic: wet magma rising through the crust melts out the easy-to-melt felsic parts and picks up silica.",
      "Three rock families: <b>igneous</b> (frozen magma or lava), <b>sedimentary</b> (bits carried by water, ice or wind, then cemented), <b>metamorphic</b> (squeezed and cooked into new rock, but never melted)."],
     ask:"What are silicate tetrahedra and why do they matter for magma? Distinguish felsic and mafic rocks/magmas. Explain Bowen's reaction series and use it to explain why subduction-zone magmas tend to be felsic. Briefly define the three basic rock types.",
     must:["O and Si are the most common elements in the crust; they bond into SiO₄ silicate tetrahedra, which link into chains and sheets",
      "Felsic = more silica (feldspar + silica), lower melting temperature, lower density, typical of continental crust; mafic = less silica, more Mg and Fe, higher melting temperature, denser, typical of oceanic crust",
      "Bowen's reaction series: as magma cools, mafic minerals crystallize first (highest T) and felsic minerals last; when a rock is heated, felsic minerals melt first and mafic minerals last",
      "So wet subduction-zone magma rising through the crust melts out its felsic components, and the magma becomes felsic (silica-rich)",
      "Three rock types: igneous (frozen magma/lava; intrusive = slow, coarse; extrusive = fast, fine), sedimentary (eroded grains deposited and cemented), metamorphic (pre-existing rock changed by pressure/temperature without melting)"],
     model:"Oxygen and silicon are the most common elements in Earth's crust, and because of the way they bond, one silicon atom bonds to four oxygens to form a silicate (SiO₄) tetrahedron. The tetrahedra bond with metals to form minerals and link to each other into chains and sheets, so the more silica a melt has, the stickier it is. Igneous rocks and magmas are classified by silica content: felsic (feldspar + silica) rocks have more silica (roughly 65–75% SiO₂), lower density and lower melting temperatures and are typical of continental crust (e.g., granite, rhyolite); mafic (magnesium + iron) rocks have less silica (roughly 45–50% SiO₂), more Fe and Mg, higher density and higher melting temperatures and are typical of oceanic crust (e.g., basalt, gabbro). Bowen's reaction series describes the order in which minerals crystallize: as a hot melt cools, mafic minerals (olivine, pyroxene) crystallize first at the highest temperatures and felsic minerals (feldspar, quartz) crystallize last; conversely, when a rock is heated, felsic minerals melt first and mafic minerals melt last. This is why subduction-zone magmas become felsic: the wet magma generated in the mantle wedge rises through the crust and preferentially melts its low-melting-temperature felsic components, becoming more silica-rich. The three basic rock types are igneous (frozen magma: intrusive/plutonic rocks cool slowly underground and are coarse-grained, extrusive/volcanic rocks cool quickly at the surface and are fine-grained), sedimentary (mineral grains eroded and carried by water, ice or wind, then deposited and cemented, e.g., sandstone, shale), and metamorphic (pre-existing rock changed by high pressure and/or temperature without melting, e.g., shale to schist to gneiss)."},

    {id:"magmaprops",u:"5",title:"Magma viscosity and volatiles: why felsic volcanoes are dangerous",
     teach:["Two things decide how a magma behaves: its <b>viscosity</b> (how sticky it is) and its <b>volatiles</b> (how much water and CO₂ gas is dissolved in it).",
      "<b>Mafic</b> magma is like <b>honey</b> (or melted ice cream): runny. <b>Felsic</b> magma is like <b>bread dough</b> (or toothpaste): super sticky.",
      "Three things make felsic magma stickier: it's <b>cooler</b>, it has <b>more silica</b> (tetrahedra chains tangle like gluten), and it has <b>more crystals</b> floating in it (a thick slurry).",
      "Volatiles are like the fizz in a <b>soda bottle</b>. Under high pressure the gas stays dissolved. Open the cap (magma rises, pressure drops) and the gas comes out as bubbles.",
      "In runny mafic magma the bubbles just float out. In sticky felsic magma they get <b>trapped</b>, pressure builds and builds, and then it <b>explodes</b>.",
      "Subduction zones make magma that is <b>felsic AND full of water and CO₂</b> (the slab brought them down). Sticky + gassy = the most dangerous volcanoes: think Japan, not Hawaii."],
     ask:"Name and briefly explain the two major reasons that volcanoes with felsic magmas are particularly dangerous, including the three factors that control magma viscosity. Are you more likely to find a particularly dangerous volcano in Japan or Hawaii? Why?",
     must:["Two key magma properties: viscosity (stickiness, resistance to flow) and volatile content (dissolved H₂O and CO₂)",
      "Viscosity is controlled by temperature, silica content and crystal content: felsic magma is cooler, silica-rich (linked tetrahedra) and crystal-rich, so high viscosity; mafic is hotter, silica-poor, few crystals, so low viscosity",
      "Volatiles stay dissolved at high pressure and come out as bubbles as pressure drops (soda bottle); bubbles escape easily from runny mafic magma but are trapped in viscous felsic magma, so gas pressure builds until it erupts explosively",
      "Felsic magmas form at subduction zones and are volatile-rich (the slab carries water and CO₂ down), so the most dangerous volcanoes are in subduction zones like Japan, not hotspots like Hawaii"],
     model:"The two major reasons are viscosity and volatile content. (1) Viscosity: felsic magmas are much more viscous (sticky, like bread dough or toothpaste) than mafic magmas (runny, like honey or melted ice cream). Viscosity is controlled by temperature, silica content and crystal content: felsic magmas are cooler (felsic minerals melt at lower temperature), have more silica, whose SiO₄ tetrahedra link into chains and sheets that tangle, and contain more crystals, making a thick slurry. Viscous magma plugs up the volcano instead of flowing out. (2) Volatiles: magmas dissolve water and CO₂ under high pressure; as magma rises and the pressure drops, the volatiles come out of solution as bubbles, like opening a shaken soda bottle. Felsic magmas also hold more volatiles. In low-viscosity mafic magma the gas escapes easily and the lava flows out gently, but in high-viscosity felsic magma the bubbles are trapped, so gas pressure builds until the magma erupts explosively. A particularly dangerous volcano is more likely in Japan, a subduction zone, where dehydration melting and melting of the crust produce felsic magma that is also volatile-rich because the slab carries water and CO₂ down. Hawaii is a hotspot with hot, mafic, low-viscosity, volatile-poor magma that erupts relatively gently."},

    {id:"eruptions",u:"5",title:"Eruption styles and ground flows",
     teach:["Eruptions come in two flavors: <b>nonexplosive</b> (mafic, runny) and <b>explosive</b> (felsic, sticky and gassy). The professor cares most that you know <b>which goes with which</b>.",
      "<b>Nonexplosive</b>: <b>fire fountains</b> (gas sprays lava up, up to about 300 m), then gentle <b>basalt lava flows</b>; and <b>Strombolian</b> eruptions (short, loud bursts that toss lava blobs).",
      "<b>Explosive</b>: <b>Vulcanian</b> (brief blasts that 'clear the throat'), <b>Plinian</b> (a huge, sustained, gas-driven column of ash, tens of km high; named for Pliny, who watched Vesuvius in 79 CE), and <b>caldera</b> eruptions (the biggest: the volcano collapses into its emptied magma chamber, like Crater Lake).",
      "Mafic <b>lava flows</b> on the ground: <b>pahoehoe</b> (smooth and ropy) and <b>a'a</b> (thick, blocky, rubbly). They burn houses but are slow, so people can walk away.",
      "Felsic volcanoes make the killers: <b>pyroclastic flows</b> (a glowing avalanche of hot ash, gas and rock racing downhill, up to about 300 km/h) and <b>lahars</b> (ash + water = a cement-like mudflow that rushes down valleys)."],
     ask:"Contrast nonexplosive and explosive eruption styles, and say which magma type goes with each. Then compare the ground flows produced by mafic volcanoes with those produced by felsic volcanoes, and explain which are deadliest and why.",
     must:["Nonexplosive eruptions (mafic, low viscosity, gas escapes): fire fountains, basalt (lava) flows, Strombolian bursts",
      "Explosive eruptions (felsic, viscous, volatile-rich): Vulcanian (brief explosions), Plinian (sustained, gas-driven eruption column), caldera (volcano collapses into the drained magma chamber; the largest)",
      "Mafic ground flows: lava flows, pahoehoe (thin, ropy) and a'a (thicker, blocky, crusty); slow-moving, destroy property but rarely kill",
      "Felsic ground flows: pyroclastic flows (fast, hot avalanches of ash, gas and rock from a collapsing column or lava dome) and lahars (ash mixed with water into a cement-like mudflow); these are the deadliest volcanic hazards"],
     model:"Eruption style depends on magma type. Nonexplosive eruptions involve mafic, low-viscosity magma from which gas escapes easily: Hawaiian/Icelandic eruptions start with fire fountains during the initial gas release and then produce gentle basalt lava flows in large quantities, while Strombolian eruptions produce short-lived, loud bursts that throw lava blobs into the air. Explosive eruptions involve felsic, high-viscosity, volatile-rich magma: Vulcanian eruptions are brief explosions that eject viscous lava, bombs and blocks (pyroclasts); Plinian eruptions are high-speed, sustained, gas-driven eruptions with a hot buoyant column of ash reaching tens of kilometers high; and caldera eruptions, the largest, occur when the volcano collapses into its magma chamber after it is drained by a Plinian eruption. Ground flows differ too. Mafic volcanoes produce lava flows: pahoehoe (thin, ropy) and a'a (thicker, blocky, crusty), plus lava tubes and, underwater, pillow basalts; these move slowly and destroy property but rarely kill people. Felsic volcanoes produce pyroclastic flows, ground-hugging avalanches of hot ash, gas and debris from the collapse of an eruption column or lava dome that can travel around 300 km/h, and lahars, in which volcanic ash mixes with water from rivers, melted ice or rain into a mudflow with the consistency of cement. Pyroclastic flows and lahars are the deadliest volcanic hazards because they are fast and cannot be outrun (e.g., the 1985 Nevado del Ruiz lahars killed over 20,000 people)."},

    {id:"volctypes",u:"5",title:"Shield volcanoes vs. stratovolcanoes and the three V's",
     teach:["Runny lava and sticky lava build totally different mountains.",
      "<b>Shield volcanoes</b> (Hawaii): runny <b>mafic</b> lava flows far before it freezes, so it builds a <b>broad, gently sloped</b> mountain, like a warrior's shield lying on the ground. Hawai'i's Big Island is made of five shields.",
      "<b>Stratovolcanoes</b>, also called <b>composite volcanoes</b> (Mount Fuji, Mount St. Helens): sticky <b>felsic</b> lava piles up near the vent, and explosions add layers of ash and debris. Result: a <b>steep, layered cone</b>, the volcano-emoji shape.",
      "Stratovolcanoes are the <b>most dangerous</b>: they come with Vulcanian and Plinian eruptions, pyroclastic flows and lahars. Shields mostly threaten property.",
      "Shape is set by the <b>three V's</b>: <b>viscosity</b>, <b>volatiles</b>, <b>volume</b>. Focus on the first two."],
     ask:"Consider a volcano in a subduction zone such as Japan and a volcano in an oceanic hotspot setting such as Hawaii. Which setting is likely to have a stratovolcano and why? Which is likely to have a shield volcano and why?",
     must:["Japan (subduction zone) → stratovolcano (composite): felsic, high-viscosity, volatile-rich magma piles up near the vent and erupts explosively, building steep layers of lava, ash and pyroclastic deposits",
      "Hawaii (hotspot) → shield volcano: hot mafic, low-viscosity, volatile-poor lava flows far before solidifying, building a broad volcano with gentle slopes",
      "Volcano shape and construction are controlled by the three V's: viscosity, volatiles and volume",
      "Stratovolcanoes (e.g., Mount St. Helens, Mount Fuji) are the most dangerous (Vulcanian/Plinian eruptions, pyroclastic flows); shield volcanoes mainly threaten property with lava flows"],
     model:"The subduction-zone volcano (Japan) is likely to be a stratovolcano. Subduction-zone magma forms by dehydration melting and becomes felsic as it melts its way through the crust, and it is rich in volatiles (water and CO₂ from the slab). Felsic magma is highly viscous, so it does not flow far and piles up near the vent, and its trapped volatiles drive explosive (Vulcanian and Plinian) eruptions. Alternating layers of viscous lava, ash, pyroclastic and lahar deposits build a steep-sided, layered cone, which is why stratovolcanoes are also called composite volcanoes (e.g., Mount Fuji, Mount St. Helens). The hotspot volcano (Hawaii) is likely to be a shield volcano. Hotspot magma forms by decompression melting of dry mantle, so it is hot, mafic, low-viscosity and volatile-poor; gas escapes easily, and large volumes of runny lava flow long distances before solidifying, building a very broad volcano with gentle slopes. Volcano shape is controlled by the three V's: viscosity, volatiles and volume. Stratovolcanoes are the most dangerous type; shield volcanoes mostly threaten property."}
  ];
  NEW.forEach((c) => { if (!W.CONCEPTS.some((x) => x.id === c.id)) W.CONCEPTS.push(c); });

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    volcsettings: {
      start: "Where on the plate map is the mantle rising, and where is water going down?",
      steps: [
        { q: "What are the three settings where almost all volcanoes happen?", a: "Divergent boundaries (mid-ocean ridges), convergent boundaries (subduction zones) and hotspots (mantle plumes). Transform boundaries have basically none: nothing rises and no water goes down.", rubric: 1 },
        { q: "What are ridge eruptions like?", a: "Underwater and non-explosive: mafic basalt oozes out and freezes into pillow basalts. Ridges make most of Earth's magma and build the oceanic crust.", rubric: 2 },
        { q: "What are subduction-zone eruptions like?", a: "The most explosive and dangerous on Earth: felsic, gas-rich magma in a line of volcanoes called a volcanic arc (Japan, Cascades, Andes; the Ring of Fire).", rubric: 3 },
        { q: "What's special about hotspots?", a: "The plume makes more melt and magma than a ridge, enough to build ocean islands like Hawaii. The magma is mafic and eruptions are relatively gentle.", rubric: 4 },
        { q: "Why do scientists love volcanoes?", a: "They bring mantle material up to the surface: ridge lavas sample the shallow mantle, hotspot lavas sample the deep mantle.", rubric: 5 }
      ],
      chain: "ridges (plates pull apart) → mafic, underwater, gentle; subduction (slab brings water) → felsic, explosive, deadly; hotspots (deep plume) → extra melt → islands; ridge lava = shallow mantle, hotspot lava = deep mantle",
      trap: "Saying transform faults (like the San Andreas) have volcanoes. They don't: no upwelling and no water. Also, hotspots are not the dangerous ones; subduction zones are.",
      check: "Did I name all three settings, describe the eruptions at each, and say shallow (ridge) vs. deep (hotspot) mantle?"
    },
    melting: {
      start: "On the diagram, does the rock move, or does the line move?",
      steps: [
        { q: "Is the mantle molten?", a: "No. It's solid almost everywhere. And rising mantle doesn't get hotter; subduction zones are even colder than average. So heating is not the answer.", rubric: 1 },
        { q: "How does pressure affect the melting temperature?", a: "Higher pressure makes it harder for molecules to break their bonds, so the melting temperature goes up with depth. The melting curve on the T–P diagram separates solid (left) from liquid (right).", rubric: 2 },
        { q: "What happens to mantle rising beneath a ridge?", a: "Its pressure drops but its temperature stays about the same, so it moves straight up on the diagram, crosses the melting curve and partially melts: decompression melting.", rubric: 3 },
        { q: "Why do hotspots make more melt?", a: "Plume rock is a couple hundred degrees hotter, so it hits the melting curve deeper and keeps melting longer on the way up.", rubric: 3 },
        { q: "Why does the mantle above a slab melt?", a: "Hydrous minerals in the slab release water at about 100 km depth into the mantle wedge. Water lowers the melting temperature, shifting the curve left, so the wedge melts without any heating: dehydration melting (like salt on ice).", rubric: 4 }
      ],
      chain: "mantle solid → melting T rises with pressure → ridge/hotspot: rock rises, pressure drops, crosses curve → decompression melting (plume hotter → deeper → more melt); slab: hydrous minerals release water ~100 km → wedge's melting curve shifts left → dehydration melting",
      trap: "Saying the rock melts because it gets hotter as it rises, or because the subducting slab is hot. Rising rock doesn't heat up, and slabs are cold; it's lower pressure (ridges) or added water (slabs).",
      check: "Did I draw or describe the T–P diagram, say melting temperature rises with pressure, and give a different mechanism for (i) and (ii)?"
    },
    silicates: {
      start: "Which minerals freeze first, and which melt first?",
      steps: [
        { q: "What are the two most common elements in the crust, and what do they build?", a: "Oxygen and silicon. They bond into SiO₄ silicate tetrahedra, which link into chains and sheets (the source of stickiness).", rubric: 1 },
        { q: "How is felsic different from mafic?", a: "Felsic = more silica (feldspar + silica), lighter, low melting temperature, continental. Mafic = less silica, more Mg and Fe, denser, high melting temperature, oceanic.", rubric: 2 },
        { q: "What does Bowen's reaction series say?", a: "Cooling a melt: mafic minerals (olivine, pyroxene) crystallize first, felsic (feldspar, quartz) last. Heating a rock: felsic melts first, mafic last.", rubric: 3 },
        { q: "So why are subduction magmas felsic?", a: "Wet magma from the mantle wedge rises through the crust and melts out its easy-to-melt felsic parts, so it gets more silica-rich.", rubric: 4 },
        { q: "What are the three rock types?", a: "Igneous (frozen magma; intrusive = slow and coarse, extrusive = fast and fine), sedimentary (grains deposited and cemented), metamorphic (changed by heat and pressure, no melting).", rubric: 5 }
      ],
      chain: "O + Si → SiO₄ tetrahedra → chains/sheets; more silica = felsic (light, low melting T) vs. less = mafic (Mg/Fe, heavy, high melting T); Bowen: mafic freezes first/melts last, felsic freezes last/melts first → subduction magmas melt felsic crust → felsic",
      trap: "Flipping Bowen's series. Felsic melts FIRST (lowest temperature) and crystallizes LAST. Mafic is the opposite.",
      check: "Did I define tetrahedra, give the felsic/mafic contrast with silica, state Bowen both ways, and name all three rock types?"
    },
    magmaprops: {
      start: "Is the magma honey or bread dough, and how much fizz is in it?",
      steps: [
        { q: "What two magma properties control how dangerous a volcano is?", a: "Viscosity (stickiness) and volatile content (dissolved water and CO₂).", rubric: 1 },
        { q: "What three factors control viscosity, and which way does each push felsic magma?", a: "Temperature (felsic is cooler → stickier), silica (more silica tetrahedra chains → stickier), crystals (more crystals → thicker slurry). So felsic = high viscosity, mafic = low.", rubric: 2 },
        { q: "What happens to dissolved gas as magma rises?", a: "Pressure drops and the gas comes out of solution as bubbles, like opening a soda bottle.", rubric: 3 },
        { q: "Why does that make felsic magma explode but mafic magma ooze?", a: "Bubbles escape easily from runny mafic magma. In sticky felsic magma they're trapped, pressure builds, and it blows explosively.", rubric: 3 },
        { q: "Japan or Hawaii?", a: "Japan: a subduction zone with felsic magma that's also volatile-rich, since the slab carries water and CO₂ down. Hawaii is a hotspot with mafic, gas-poor magma.", rubric: 4 }
      ],
      chain: "felsic: cooler + more silica + more crystals → high viscosity; slab adds H₂O + CO₂ → volatile-rich; magma rises → pressure drops → gas exsolves → trapped in sticky magma → pressure builds → explosion → subduction zones (Japan) most dangerous",
      trap: "Saying felsic magma is dangerous because it's hotter, or that mafic magma has more gas. Felsic is cooler; its danger is high viscosity plus trapped volatiles.",
      check: "Did I name BOTH reasons (viscosity and volatiles), give the three viscosity controls, explain trapped bubbles, and pick Japan?"
    },
    eruptions: {
      start: "Does the gas get out gently, or does it blow the magma apart?",
      steps: [
        { q: "What are the nonexplosive eruption styles, and what magma makes them?", a: "Fire fountains, basalt lava flows and Strombolian bursts. Mafic, low-viscosity magma that lets gas escape.", rubric: 1 },
        { q: "What are the explosive styles?", a: "Vulcanian (brief blasts), Plinian (sustained, gas-driven ash column tens of km high) and caldera (the volcano collapses into its drained magma chamber; the biggest). Felsic, sticky, gas-rich magma.", rubric: 2 },
        { q: "What ground flows do mafic volcanoes make?", a: "Lava flows: pahoehoe (smooth, ropy) and a'a (thick, blocky). Slow, so they wreck property but rarely kill.", rubric: 3 },
        { q: "What ground flows do felsic volcanoes make, and why are they deadly?", a: "Pyroclastic flows (hot avalanches of ash, gas and rock, up to about 300 km/h) and lahars (ash + water = cement-like mudflows down valleys). Too fast to outrun.", rubric: 4 }
      ],
      chain: "mafic → gas escapes → fire fountains, basalt flows, Strombolian → pahoehoe/a'a lava flows (property); felsic → gas trapped → Vulcanian → Plinian → caldera → pyroclastic flows + lahars (deadly)",
      trap: "Calling lava flows the deadliest hazard. Lava is slow; pyroclastic flows and lahars from felsic volcanoes kill far more people.",
      check: "Did I pair each style with mafic or felsic, and contrast lava flows (pahoehoe, a'a) with pyroclastic flows and lahars?"
    },
    volctypes: {
      start: "Does the lava run far, or pile up near the vent?",
      steps: [
        { q: "What kind of magma does Japan's subduction zone produce?", a: "Felsic, high-viscosity, volatile-rich magma (dehydration melting, then melting of felsic crust; the slab brings water and CO₂).", rubric: 1 },
        { q: "So what volcano does it build?", a: "A stratovolcano (composite): sticky lava piles up near the vent and explosions add ash and pyroclastic layers, making a steep, layered cone.", rubric: 1 },
        { q: "What about Hawaii's hotspot?", a: "Decompression melting gives hot, mafic, low-viscosity, gas-poor lava that flows far before freezing, building a broad, gently sloping shield volcano.", rubric: 2 },
        { q: "What controls the shape?", a: "The three V's: viscosity, volatiles and volume.", rubric: 3 },
        { q: "Which type is more dangerous?", a: "Stratovolcanoes (Fuji, Mount St. Helens): Vulcanian/Plinian eruptions, pyroclastic flows, lahars. Shields mostly destroy property.", rubric: 4 }
      ],
      chain: "Japan: subduction → felsic, sticky, gassy → piles up + explodes → steep layered stratovolcano (dangerous); Hawaii: hotspot → mafic, runny, gas-poor → flows far → broad shield; shape = three V's (viscosity, volatiles, volume)",
      trap: "Swapping them: Hawaii is NOT a stratovolcano (don't use the volcano emoji for Hawaii). Also don't just name the type; the 'why' (viscosity + volatiles) earns the points.",
      check: "Did I say which setting gets which type AND explain why with viscosity and volatiles for each?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    volcsettings: {
      ten: "Ridges ooze, subduction explodes, hotspots build islands.",
      hook: "'R-S-H: Ridge, Subduction, Hotspot' = 'Really Scary Hawaii?' No! The scary one is S (subduction). Ridge = shallow mantle, Hotspot = deep mantle.",
      picture: "Three windows into the basement: a long underwater crack quietly leaking blobby lava (ridge), a smoking line of steep cones above a diving plate (arc), and a lava-lamp blob rising from the floor to build an island (hotspot).",
      link: "Same three places as the plate-boundary unit: what makes earthquakes big (subduction) also makes volcanoes dangerous."
    },
    melting: {
      ten: "Lower pressure or add water: the solid mantle melts.",
      hook: "'Rise or Wet': ridges and hotspots RISE (decompression), subduction zones get WET (dehydration). Heat-it-up is for butter, not mantle.",
      picture: "A rock in an elevator going up: the pressure drops floor by floor until it starts to sweat melt. Next to it, a rock that never moves while someone sprinkles water on it, and it melts like salted ice on a driveway.",
      link: "Salt on an icy driveway melts ice without heating it, exactly like water lowering the mantle's melting temperature."
    },
    silicates: {
      ten: "Felsic: silica-rich, melts first. Mafic: Mg-Fe, melts last.",
      hook: "'Felsic Fades First': felsic melts first and freezes last. 'Mafic = MAgnesium + Fe (iron)'; 'Felsic = FELdspar + SIliCa'.",
      picture: "A staircase: at the hot top step, green olivine (mafic) freezes first; at the cool bottom step, clear quartz (felsic) freezes last. Walk up the stairs with a heat gun and quartz melts first.",
      link: "Explains why continents (felsic, light) float high and ocean floor (mafic, heavy) sits low, and why subduction magmas turn felsic."
    },
    magmaprops: {
      ten: "Sticky plus gassy equals boom: felsic is both.",
      hook: "'Honey vs. Dough, Soda in the Dough': mafic = honey (runny), felsic = bread dough (sticky). Viscosity's three controls: 'T-S-C' = Temperature, Silica, Crystals.",
      picture: "Shake a soda and pour it into a jar of honey: the bubbles float out. Shake it into a lump of bread dough: the bubbles get stuck, the dough swells... and pops.",
      link: "The same soda bottle idea: gas dissolves under pressure, comes out when pressure drops."
    },
    eruptions: {
      ten: "Mafic oozes and fountains; felsic blasts, flows and mudflows.",
      hook: "Nonexplosive 'F-B-S' (Fountains, Basalt flows, Strombolian) vs. explosive 'V-P-C' (Vulcanian, Plinian, Caldera), small to biggest. Killers: 'P and L' = Pyroclastic flows and Lahars.",
      picture: "On the left, a backyard sprinkler of glowing lava and a slow river of ropy pahoehoe you could walk beside. On the right, a giant gray mushroom cloud collapsing into a glowing avalanche, then rain turning the ash into rushing wet cement.",
      link: "Lahars connect to mass wasting later in the course: a lahar is a volcanic mudflow."
    },
    volctypes: {
      ten: "Runny lava makes flat shields; sticky lava builds steep cones.",
      hook: "'Shield = Spread, Strato = Stacked'. Three V's: Viscosity, Volatiles, Volume. 'Hawaii is NOT the volcano emoji.'",
      picture: "Pour honey on a plate: it spreads into a wide flat puddle (shield). Squeeze toothpaste in one spot over and over: it stacks into a tall pointy pile (stratovolcano).",
      link: "Japan vs. Hawaii is the exam's favorite pairing: subduction (strato) vs. hotspot (shield)."
    }
  });

  /* ================= EASY ================= */
  Object.assign(W.EASY, {
    volcsettings: {
      big: "Almost all volcanoes sit at ridges, subduction zones or hotspots, and each kind erupts differently.",
      story: [
        "Volcanoes don't pop up just anywhere; almost all of them live in three kinds of places.",
        "At mid-ocean ridges, plates pull apart and lava quietly oozes out on the sea floor, making pillow-shaped blobs.",
        "At subduction zones, one plate dives under another, and the volcanoes above it are the angriest and most explosive.",
        "At hotspots, like Hawaii, a hot blob rises from deep inside Earth and makes so much lava that it builds islands.",
        "Scientists love volcanoes because the lava is a free sample of the mantle we can never dig to."
      ],
      memory: "Ridge oozes, Subduction explodes, Hotspot builds islands; ridge lava is shallow mantle, hotspot lava is deep mantle.",
      exam: [
        "Almost all volcanism occurs at divergent boundaries (mid-ocean ridges), convergent boundaries (subduction zones) and hotspots (mantle plumes); transforms have essentially none.",
        "Ridges: underwater, non-explosive pillow basalt eruptions of mafic magma; they produce most of Earth's magma and form oceanic crust.",
        "Subduction zones: the most explosive and dangerous eruptions, from felsic, volatile-rich magma in volcanic arcs (e.g., Japan, Cascades, Andes).",
        "Hotspots: more melting and magma production than ridges, building ocean islands such as Hawaii; mafic and relatively gentle.",
        "Volcanoes bring mantle material up: ridge lavas sample the shallow mantle, hotspot lavas sample the deep mantle."
      ],
      trap: "Hotspots like Hawaii are not the most dangerous; subduction-zone volcanoes are. And transform faults have no volcanoes."
    },
    melting: {
      big: "Solid mantle melts when its pressure drops (ridges, hotspots) or when water is added (subduction zones).",
      story: [
        "The rock under our feet is almost all solid, not a sea of lava.",
        "Squeezing a rock makes it harder to melt, so deep rock needs to be much hotter to melt.",
        "Under ridges and hotspots, hot rock slowly rises, the squeeze gets weaker, and it starts to melt without getting any hotter.",
        "At subduction zones, the sinking plate carries water down and lets it go about 100 km deep.",
        "That water makes the rock above it melt at a lower temperature, like salt melting ice on a driveway."
      ],
      memory: "Rise or get wet: rising rock melts from lower pressure; wet rock melts because water lowers its melting temperature.",
      exam: [
        "The mantle is solid; rising mantle doesn't heat up and subduction zones are colder than average, so heating isn't the cause.",
        "Melting temperature increases with pressure; on a T–P diagram the melting curve separates solid (cool, deep) from liquid.",
        "Ridges/hotspots: decompression melting: rising rock's pressure drops at nearly constant temperature, crossing the melting curve; hotter plumes cross it deeper, making more melt.",
        "Subduction: dehydration (hydrous) melting: hydrous minerals release water near 100 km depth into the mantle wedge, lowering its melting temperature (curve shifts left)."
      ],
      trap: "The rock does not melt because it gets hotter: rising mantle barely changes temperature, and slabs are cold."
    },
    silicates: {
      big: "Silica chains make felsic rock sticky and easy to melt; mafic rock is iron-rich and hard to melt.",
      story: [
        "Most of the rock in the crust is made of oxygen and silicon stuck together in tiny pyramids.",
        "Those pyramids like to hook into long chains, which makes melted rock sticky.",
        "Felsic rock has lots of these chains, is light, and melts easily; continents are made of it.",
        "Mafic rock has more iron and magnesium, is heavy, and needs more heat to melt; the ocean floor is made of it.",
        "When melted rock cools, the mafic crystals freeze first and the felsic ones last; heat it up, and the felsic ones melt first."
      ],
      memory: "Felsic Fades First: felsic melts first and freezes last; mafic (MAgnesium + Fe) freezes first and melts last.",
      exam: [
        "O and Si, the most common crustal elements, bond into SiO₄ silicate tetrahedra that link into chains and sheets.",
        "Felsic: more silica, lower melting temperature and density, continental. Mafic: less silica, more Mg/Fe, higher melting temperature and density, oceanic.",
        "Bowen's reaction series: cooling magma crystallizes mafic minerals first and felsic last; heating melts felsic minerals first and mafic last.",
        "So wet subduction magma rising through crust melts out felsic components and becomes felsic.",
        "Rock types: igneous (frozen magma), sedimentary (deposited, cemented grains), metamorphic (changed by heat/pressure without melting)."
      ],
      trap: "Felsic minerals melt FIRST and crystallize LAST, not the other way around."
    },
    magmaprops: {
      big: "Felsic magma is sticky and full of trapped gas, so it explodes; runny mafic magma just flows.",
      story: [
        "Melted rock can be runny like honey or sticky like bread dough.",
        "Felsic magma is the sticky kind because it's cooler, has more silica chains, and has more crystals floating in it.",
        "Magma also has gas dissolved in it, like the fizz in a closed soda bottle.",
        "When magma rises, the squeeze drops and bubbles form, just like opening the soda.",
        "In runny magma the bubbles escape, but in sticky magma they get trapped until the whole thing blows up."
      ],
      memory: "Honey lets the soda fizz out; bread dough traps it until it pops. Viscosity controls: Temperature, Silica, Crystals.",
      exam: [
        "Two key properties: viscosity (resistance to flow) and volatile content (dissolved H₂O and CO₂).",
        "Viscosity depends on temperature, silica and crystal content; felsic magma is cooler, silica-rich and crystal-rich, so highly viscous; mafic is the opposite.",
        "Volatiles exsolve as pressure drops (soda bottle); they escape runny mafic magma but are trapped in viscous felsic magma, building pressure until explosive eruption.",
        "Subduction magmas are felsic and volatile-rich (slab carries water and CO₂), so dangerous volcanoes are likelier in Japan than Hawaii."
      ],
      trap: "Felsic magma is not dangerous because it's hotter; it's cooler. The danger is high viscosity plus trapped volatiles."
    },
    eruptions: {
      big: "Mafic volcanoes ooze lava; felsic volcanoes explode and send out deadly hot avalanches and mudflows.",
      story: [
        "Some volcanoes are like a garden fountain: lava sprays up a bit, then flows away gently.",
        "Others blow up like a shaken soda, throwing ash many kilometers into the sky.",
        "The gentle lava rivers come in two kinds: smooth, ropy pahoehoe and rough, chunky a'a.",
        "The explosive volcanoes can send a glowing cloud of hot ash racing downhill faster than a car, called a pyroclastic flow.",
        "When that ash mixes with water it becomes a lahar, a fast mudflow like wet cement."
      ],
      memory: "Gentle F-B-S (Fountains, Basalt flows, Strombolian); violent V-P-C (Vulcanian, Plinian, Caldera); killers P and L (Pyroclastic flows, Lahars).",
      exam: [
        "Nonexplosive (mafic, low viscosity): fire fountains, basalt lava flows, Strombolian bursts; gas escapes easily.",
        "Explosive (felsic, viscous, volatile-rich): Vulcanian brief explosions, Plinian sustained gas-driven ash columns, caldera collapse into the drained magma chamber (largest).",
        "Mafic ground flows: pahoehoe (thin, ropy) and a'a (thick, blocky) lava flows; slow, destroy property, rarely kill.",
        "Felsic ground flows: pyroclastic flows (fast, hot ash-gas-rock avalanches) and lahars (ash + water mudflows like cement); the deadliest hazards."
      ],
      trap: "Lava flows are not the big killers; pyroclastic flows and lahars from felsic volcanoes are."
    },
    volctypes: {
      big: "Runny mafic lava builds broad shields like Hawaii; sticky felsic lava builds steep stratovolcanoes like Fuji.",
      story: [
        "Pour honey on a plate and it spreads into a wide, flat puddle.",
        "That's how Hawaii's volcanoes grow: runny lava spreads far and builds a wide, gentle mountain called a shield.",
        "Squeeze toothpaste in one spot again and again, and it stacks into a tall, pointy pile.",
        "That's a stratovolcano, like Mount Fuji in Japan: sticky lava and ash pile up in steep layers.",
        "The steep, pointy ones are the dangerous ones, because their sticky, gassy magma explodes."
      ],
      memory: "Shield = Spread (runny mafic), Strato = Stacked (sticky felsic); shape set by the three V's: Viscosity, Volatiles, Volume.",
      exam: [
        "Japan (subduction): stratovolcano (composite); felsic, high-viscosity, volatile-rich magma piles up and erupts explosively, building steep layers of lava, ash and pyroclastic deposits.",
        "Hawaii (hotspot): shield volcano; hot mafic, low-viscosity, volatile-poor lava flows far before solidifying, building broad, gentle slopes.",
        "Volcano shape and construction are controlled by the three V's: viscosity, volatiles and volume.",
        "Stratovolcanoes (Mount St. Helens, Fuji) are most dangerous (Plinian eruptions, pyroclastic flows); shields mainly threaten property."
      ],
      trap: "Hawaii is a shield volcano, not a stratovolcano, and you must explain WHY using viscosity and volatiles."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    volcsettings: [
      {q:"Why don't transform boundaries have volcanoes?",a:"Plates just slide past each other horizontally: there is no rifting to bring up mantle (no decompression melting) and no slab carrying water down (no dehydration melting)."},
      {q:"Mid-ocean ridges make most of Earth's magma. Why are they the least dangerous?",a:"Their magma is hot, mafic, low-viscosity and volatile-poor, so gas escapes easily; they also erupt underwater, where high water pressure suppresses gas release and explosiveness, and far from people."},
      {q:"Why do volcanoes in a subduction zone form a line some distance from the trench?",a:"The slab releases its water when its hydrous minerals become unstable at around 100 km depth, so melting and volcanoes occur above where the slab reaches that depth, forming a volcanic arc."}
    ],
    melting: [
      {q:"Why does pressure raise the melting temperature?",a:"High pressure confines the molecules, making it harder for them to mobilize and break bonds to become liquid; as pressure drops, they mobilize more easily, so the rock melts at a lower temperature."},
      {q:"A rising plume rock and a rising ridge rock: which starts melting deeper, and why does that matter?",a:"The plume rock, because it is a couple hundred degrees hotter and crosses the melting curve at higher pressure; melting over a longer column produces more magma, building thick crust that stands up as islands (isostasy)."},
      {q:"Why does adding water lower the melting temperature?",a:"A little water incorporated into the minerals' crystal structure disturbs the chemical bonds between atoms, so less energy is needed to melt them, like salt lowering the melting point of ice."}
    ],
    silicates: [
      {q:"Why is felsic crust less dense than mafic crust, and why does that matter?",a:"Felsic rock is rich in lighter elements (Si, O) while mafic rock has heavier Fe and Mg; less-dense felsic continental crust floats higher, which is why continents stand above sea level."},
      {q:"If you heat a rock containing both quartz and olivine, which melts first?",a:"Quartz (felsic) melts first at lower temperature; olivine (mafic) melts last. That is Bowen's reaction series read upward."},
      {q:"Why are intrusive igneous rocks coarse-grained and extrusive ones fine-grained?",a:"Intrusive (plutonic) magma cools slowly underground, giving crystals time to grow large; extrusive (volcanic) lava cools quickly at the surface, so crystals stay small."}
    ],
    magmaprops: [
      {q:"Why does more silica make magma stickier?",a:"SiO₄ tetrahedra link into long chains and sheets that tangle, like gluten in bread dough, so the melt resists flow."},
      {q:"Why do volatiles come out of the magma near the surface rather than deep down?",a:"Volatile solubility in magma decreases as pressure decreases; deep down they stay dissolved, but as magma rises the pressure drops and gas exsolves as bubbles, like opening a soda bottle."},
      {q:"What if a mafic magma were very gas-rich? Would it be as dangerous as a felsic one?",a:"Less so: in low-viscosity magma bubbles rise and escape easily, so gas drives fire fountains rather than building pressure. Explosiveness needs both high viscosity and high volatiles."}
    ],
    eruptions: [
      {q:"How does a caldera form?",a:"A Plinian eruption drains the magma chamber, and the unsupported volcano collapses into it, which drives out more magma and ejecta; these are the largest explosive eruptions (e.g., Crater Lake, Oregon)."},
      {q:"Why can't you outrun a pyroclastic flow?",a:"It is a hot, dense avalanche of ash, gas and rock from a collapsing column or dome that hugs the ground and can travel around 300 km/h."},
      {q:"Where does the water in a lahar come from?",a:"From rivers, melted snow and ice, rain, or magmatic water rained out of the eruption column; it mixes with ash into a cement-like mudflow."}
    ],
    volctypes: [
      {q:"Why are stratovolcanoes called composite volcanoes?",a:"They are built of alternating layers of different materials: viscous lava flows, ash, pyroclastic deposits and lahar deposits."},
      {q:"Why is a shield so broad compared with its height?",a:"Its mafic lava has low viscosity and few volatiles, so it erupts effusively and flows long distances before solidifying, spreading out into gentle slopes."},
      {q:"An island-arc volcano and a continental-arc volcano: which tends to be more felsic?",a:"The continental arc: the wet magma passes through more (felsic) crust and melts more of it, while island arcs have less crust to interact with, so they retain more mafic character. Both are still explosive."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    volcsettings: {q:"Which setting has the most explosive, dangerous volcanoes?",o:["Mid-ocean ridges","Subduction zones","Hotspots like Hawaii"],a:1,why:"Subduction zones make felsic, gas-rich magma; ridges and hotspots make gentle mafic lava."},
    melting: {q:"Hot mantle rock rises under a mid-ocean ridge and melts. Why?",o:["It gets hotter as it rises","The pressure on it drops","It touches seawater"],a:1,why:"Decompression melting: lower pressure means a lower melting temperature."},
    silicates: {q:"Heat a rock made of many minerals. Which melt first?",o:["The felsic (silica-rich) minerals","The mafic (iron-rich) minerals","They all melt at once"],a:0,why:"Bowen's reaction series: felsic melts first (lowest temperature), mafic last."},
    magmaprops: {q:"Which magma is stickier (more viscous)?",o:["Mafic magma, like honey","Felsic magma, like bread dough","They are the same"],a:1,why:"Felsic magma is cooler, silica-rich and crystal-rich."},
    eruptions: {q:"Which volcanic hazard has killed the most people?",o:["Slow lava flows like pahoehoe","Pyroclastic flows and lahars","Lava fountains"],a:1,why:"Pyroclastic flows and lahars are fast and come from explosive felsic volcanoes."},
    volctypes: {q:"Hawaii's volcanoes are…",o:["Steep, pointy stratovolcanoes","Broad, gently sloped shield volcanoes","Calderas only"],a:1,why:"Runny mafic lava spreads out into broad shields."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["volcsettings","What are the three settings for almost all volcanism?","Divergent boundaries (mid-ocean ridges), convergent boundaries (subduction zones) and hotspots (mantle plumes)."],
    ["volcsettings","What fraction of volcanoes occur on plate boundaries?","About 90% (like earthquakes, volcanoes are mostly on plate boundaries)."],
    ["volcsettings","What are mid-ocean ridge eruptions like?","Underwater, slow and non-explosive; mafic basalt freezes into pillow basalts."],
    ["volcsettings","How much of Earth's erupted magma comes from mid-ocean ridges?","About 80%; ridge volcanism continuously makes the ~7 km thick oceanic crust."],
    ["volcsettings","Which setting has the most explosive and dangerous eruptions?","Subduction zones (volcanic arcs; the circum-Pacific 'Ring of Fire')."],
    ["volcsettings","Island arc vs. continental arc examples?","Island arcs: Japan, Philippines, Aleutians. Continental arcs: Cascades, Andes."],
    ["volcsettings","Why do hotspots make ocean islands like Hawaii?","Hotspots involve more melting and magma production than ridges, building crust thick enough to stand above sea level."],
    ["volcsettings","Do transform boundaries have volcanoes?","Essentially no: plates slide past each other, so nothing rises from depth and no water is carried down."],
    ["volcsettings","What do ridge vs. hotspot lavas sample?","Ridge lavas sample the shallow mantle; hotspot lavas sample the deep mantle (slightly different chemistry → mantle layering)."],
    ["melting","Is the mantle molten?","No. The mantle (about 80% of Earth's volume, down to 2900 km) is solid almost everywhere; it melts only in a few places beneath volcanoes."],
    ["melting","What are the three ways to melt a rock?","(1) Raise its temperature, (2) lower its pressure (decompression melting), (3) add water / lower the melting curve (hydrous melting)."],
    ["melting","How does melting temperature change with pressure (depth)?","It increases: at high pressure it's harder for molecules to break bonds and become liquid."],
    ["melting","On the professor's phase diagram, what are the axes?","Temperature increases to the right; pressure (depth) increases downward. The melting curve separates solid (left) from liquid (right)."],
    ["melting","What is decompression (pressure-release) melting?","Hot mantle rises, its pressure drops at nearly constant temperature, it crosses the melting curve and partially melts. Happens beneath ridges and hotspots."],
    ["melting","What is dehydration (hydrous) melting?","Water released from the subducting slab enters the mantle wedge and lowers its melting temperature (shifts the curve left), so it melts without heating."],
    ["melting","Why does a hotspot plume start melting deeper than ridge mantle?","It's a couple hundred degrees hotter, so it crosses the melting curve at higher pressure, and it produces more melt."],
    ["melting","At what depth do slabs release their water, and why does it matter?","Around 100 km, when hydrous minerals (e.g., serpentine) become unstable; arc volcanoes sit above where the slab is ~100 km deep."],
    ["melting","Everyday analogy for dehydration melting?","Salt on an icy driveway: it melts the ice by lowering its melting point, not by heating it."],
    ["melting","What is partial melting?","Mantle rock never melts completely; only a fraction melts (often just a few %, at most ~10–20% under ridges), and the melt has a different chemistry from the leftover solid."],
    ["silicates","What are the two most common elements in the crust?","Oxygen and silicon."],
    ["silicates","What is a silicate tetrahedron?","One silicon atom bonded to four oxygen atoms (SiO₄) in a pyramid shape; tetrahedra link into chains and sheets."],
    ["silicates","What does 'felsic' mean?","FELdspar + SIliCa: silica-rich (roughly 65–75% SiO₂), low density, low melting temperature; continental crust (granite, rhyolite)."],
    ["silicates","What does 'mafic' mean?","MAgnesium + Fe (iron): silica-poor (roughly 45–50% SiO₂), denser, higher melting temperature; oceanic crust (basalt, gabbro)."],
    ["silicates","Bowen's reaction series, cooling a melt?","Mafic minerals (olivine, pyroxene) crystallize first at the highest temperatures; felsic minerals (feldspar, quartz) crystallize last."],
    ["silicates","Bowen's reaction series, heating a rock?","Felsic minerals (quartz first) melt first at the lowest temperatures; mafic minerals (olivine last) melt last."],
    ["silicates","Why do subduction-zone magmas become felsic?","Wet magma rising through the crust preferentially melts its low-melting-temperature felsic parts (Bowen), picking up silica."],
    ["silicates","Three basic rock types?","Igneous (frozen magma), sedimentary (eroded grains deposited and cemented), metamorphic (changed by pressure/temperature without melting)."],
    ["silicates","Intrusive vs. extrusive igneous rocks?","Intrusive (plutonic): froze slowly underground, coarse-grained (granite). Extrusive (volcanic): froze quickly at the surface, fine-grained (basalt)."],
    ["silicates","Magma vs. lava?","Magma = molten rock below the surface; lava = the same melt after it erupts."],
    ["magmaprops","What are the two key properties of magma?","Viscosity (stickiness) and volatile content (dissolved H₂O and CO₂)."],
    ["magmaprops","What three factors control magma viscosity?","Temperature (hotter = runnier), silica content (more silica = stickier), crystal content (more crystals = stickier)."],
    ["magmaprops","Professor's analogies for mafic vs. felsic viscosity?","Mafic = honey or melted ice cream; felsic = bread dough or toothpaste."],
    ["magmaprops","Why is felsic magma more viscous?","It's cooler, has more silica (tetrahedra chains/sheets tangle), and carries more crystals."],
    ["magmaprops","What happens to dissolved volatiles as magma rises?","Pressure drops, solubility falls, and gas comes out as bubbles, like opening a soda bottle."],
    ["magmaprops","Why do felsic magmas erupt explosively?","High viscosity traps the gas bubbles, so pressure builds until the magma erupts explosively; in mafic magma bubbles escape easily."],
    ["magmaprops","Why are subduction-zone magmas volatile-rich?","The slab carries water and CO₂ down (sediments, hydrous minerals); ridge and hotspot magmas come from dry mantle."],
    ["magmaprops","Two reasons felsic volcanoes are dangerous; Japan or Hawaii?","High viscosity and high volatile content (trapped gas). Japan (subduction zone), not Hawaii (hotspot, mafic)."],
    ["magmaprops","Why does the high water pressure at ridges matter?","It suppresses gas release (exsolution) and explosiveness, one reason ridge eruptions are gentle."],
    ["eruptions","Nonexplosive eruption styles?","Fire fountains, basalt (lava) flows, Strombolian bursts; mafic, low-viscosity magma."],
    ["eruptions","Explosive eruption styles (small to large)?","Vulcanian (brief explosions), Plinian (sustained gas-driven column), caldera (collapse into drained magma chamber); felsic magma."],
    ["eruptions","What is a Plinian eruption?","A high-speed, sustained, gas-driven eruption with a hot buoyant ash column up to ~25–50 km high; named for Pliny the Younger (Vesuvius, 79 CE)."],
    ["eruptions","What is a caldera eruption?","The largest explosive eruption: after a Plinian eruption drains the magma chamber, the volcano collapses into it (e.g., Crater Lake fills Mt. Mazama's caldera)."],
    ["eruptions","Pahoehoe vs. a'a?","Pahoehoe: thin, smooth, ropy mafic lava. A'a: thicker, blocky, crusty mafic lava."],
    ["eruptions","What is a pyroclastic flow?","A ground-hugging avalanche of hot ash, gas and rock from a collapsing lava dome or eruption column ('nuée ardente'); up to ~300 km/h."],
    ["eruptions","What is a lahar?","Volcanic ash mixed with water (rivers, melted ice, rain) into a mudflow with the consistency of cement, up to ~50 km/h."],
    ["eruptions","Which ground flows go with felsic volcanoes?","Pyroclastic flows and lahars, the deadliest volcanic hazards."],
    ["eruptions","What is a lava tube?","A river of lava encased in its own cooled crust, which insulates it so it keeps flowing underground."],
    ["volctypes","Shield volcano?","Broad, gently sloped volcano built by mafic, low-viscosity, low-volatile, high-volume lava flows (Hawaii: Mauna Loa, Mauna Kea)."],
    ["volctypes","Stratovolcano?","Steep, layered (composite) cone built by felsic, high-viscosity, high-volatile magma; Vulcanian/Plinian eruptions, pyroclastic flows; most dangerous."],
    ["volctypes","Stratovolcano examples?","Mount Fuji (Japan), Mount St. Helens (Washington), Mayon (Philippines)."],
    ["volctypes","What are the three V's?","Viscosity, volatiles and volume: they control volcano construction and shape (focus on viscosity and volatiles)."],
    ["volctypes","Why is a stratovolcano also called a composite volcano?","It is built of layers of lava, pyroclastic deposits, ash and lahar deposits."],
    ["volctypes","Japan vs. Hawaii volcano type?","Japan (subduction) → stratovolcano; Hawaii (hotspot) → shield volcano."],
    ["volctypes","How many shield volcanoes make up Hawai'i's Big Island?","Five."],
    ["volctypes","Trap: 'Hawaii looks like the volcano emoji.'","False. The emoji shape is a stratovolcano; Hawaii is a broad shield."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "volck" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["volcsettings","Almost all volcanism occurs at…",["Transform faults, ridges and continental collisions","Mid-ocean ridges, subduction zones and hotspots","Only along the Ring of Fire","Anywhere the crust is thin"],1,"The three settings: divergent boundaries, subduction zones, hotspots (mantle plumes)."],
    ["volcsettings","Mid-ocean ridge eruptions are typically…",["Explosive Plinian columns","Underwater, non-explosive pillow basalts","Felsic and volatile-rich","Rare, producing little magma"],1,"Ridges ooze mafic lava underwater, and they produce most of Earth's magma."],
    ["volcsettings","Hotspot volcanoes like Hawaii form islands mainly because…",["Plumes produce more melting and magma than ridges","They are on subduction zones","Seawater cools them into tall cones","Transform faults push them up"],0,"More magma builds thicker crust that stands above sea level."],
    ["volcsettings","Hotspot lavas are scientifically valuable because they sample…",["The crust only","The shallow mantle","The deep mantle","The inner core"],2,"Ridge lavas sample the shallow mantle; hotspot lavas the deep mantle."],
    ["volcsettings","Why does the San Andreas transform fault have essentially no volcanoes?",["It's too cold","Plates slide past each other: no upwelling and no water carried down","It's covered by ocean","It has only small earthquakes"],1,"No decompression and no dehydration melting."],
    ["melting","Why does mantle rising beneath a mid-ocean ridge melt?",["It is heated by friction","Its pressure drops, lowering its melting temperature below its actual temperature","Seawater adds heat","It touches the core"],1,"Decompression (pressure-release) melting."],
    ["melting","Why does mantle above a subducting slab melt?",["The slab is extremely hot","Friction on the fault heats it","Water released from the slab lowers its melting temperature","It rises quickly"],2,"Dehydration (hydrous) melting; subduction zones are actually colder than average."],
    ["melting","On the professor's T–P diagram, adding water to mantle rock…",["Moves the rock to the right","Moves the rock up","Shifts the melting curve to the left","Shifts the melting curve to the right"],2,"Water lowers the melting temperature; the rock doesn't move, the line does."],
    ["melting","A plume rock and a ridge rock both rise. The plume rock…",["Starts melting deeper and makes more melt","Never melts","Melts only at the surface","Melts shallower"],0,"It's hotter, so it crosses the melting curve at higher pressure."],
    ["melting","Melting temperature of mantle rock with increasing depth…",["Decreases","Increases","Stays exactly the same","Drops to zero"],1,"Pressure makes it harder for molecules to break bonds."],
    ["silicates","The two most common elements in Earth's crust are…",["Iron and magnesium","Oxygen and silicon","Carbon and hydrogen","Sodium and chlorine"],1,"They form SiO₄ silicate tetrahedra."],
    ["silicates","Compared with mafic rocks, felsic rocks have…",["Less silica and higher density","More silica and lower melting temperature","More iron and magnesium","Higher melting temperature"],1,"Felsic = feldspar + silica: silica-rich, light, low melting T."],
    ["silicates","According to Bowen's reaction series, as magma cools, which crystallize first?",["Quartz and feldspar (felsic)","Olivine and pyroxene (mafic)","All minerals at once","Micas"],1,"Mafic first at high T, felsic last."],
    ["silicates","If you heat a mixed rock, which minerals melt first?",["Felsic minerals","Mafic minerals","Olivine","None until 1200 °C"],0,"Bowen read upward: felsic melts first, mafic last."],
    ["silicates","A pre-existing rock changed by high pressure and temperature WITHOUT melting is…",["Igneous","Sedimentary","Metamorphic","Volcanic"],2,"E.g., shale → schist → gneiss."],
    ["magmaprops","Which is NOT one of the three controls on magma viscosity?",["Temperature","Silica content","Crystal content","Color of the magma"],3,"The three are temperature, silica and crystals."],
    ["magmaprops","Felsic magma is more viscous than mafic magma because it is…",["Hotter, silica-poor, crystal-free","Cooler, silica-rich and crystal-rich","Hotter and iron-rich","Mostly water"],1,"All three factors push felsic toward high viscosity."],
    ["magmaprops","The soda-bottle analogy shows that volatiles…",["Dissolve more as pressure drops","Come out of solution as pressure drops","Only exist in mafic magma","Make magma runnier"],1,"Rising magma = opening the cap."],
    ["magmaprops","The two major reasons felsic volcanoes are dangerous are…",["High temperature and low silica","High viscosity and high volatile content","Low viscosity and low volatiles","Fast lava flows and earthquakes"],1,"Sticky magma traps abundant gas until it explodes."],
    ["magmaprops","Where are you more likely to find a particularly dangerous volcano?",["Hawaii","Japan","Iceland's ridge","A transform fault"],1,"Japan is a subduction zone with felsic, volatile-rich magma."],
    ["eruptions","Which is a nonexplosive eruption style?",["Plinian","Vulcanian","Fire fountains","Caldera"],2,"Fire fountains, basalt flows and Strombolian are the nonexplosive styles."],
    ["eruptions","A caldera forms when…",["Lava cools into pillows","A volcano collapses into its magma chamber after it is drained by a Plinian eruption","A lahar fills a valley","A shield volcano grows too wide"],1,"Caldera eruptions are the largest explosive eruptions."],
    ["eruptions","Pahoehoe and a'a are…",["Felsic ash deposits","Mafic lava flows","Types of lahar","Explosive eruption styles"],1,"Pahoehoe is ropy; a'a is blocky."],
    ["eruptions","A lahar is…",["Ash mixed with water flowing like wet cement","A glowing avalanche of hot gas","Ropy lava","A sustained eruption column"],0,"Lahars travel up to ~50 km/h down valleys."],
    ["eruptions","Which ground flows are associated with felsic volcanoes?",["Pahoehoe and a'a","Pillow basalts","Pyroclastic flows and lahars","Lava tubes"],2,"They are the deadliest volcanic hazards."],
    ["volctypes","A subduction-zone volcano in Japan is most likely a…",["Shield volcano, because its lava is runny","Stratovolcano, because its felsic magma is viscous and volatile-rich","Pillow basalt mound","Fissure with no cone"],1,"Viscous magma piles up and explodes, building steep layers."],
    ["volctypes","Hawaii's volcanoes are shields because their lava is…",["Felsic and viscous","Mafic, low-viscosity and volatile-poor","Mostly ash","Cold"],1,"Runny lava flows far, building gentle slopes."],
    ["volctypes","The three V's that control volcano shape are…",["Velocity, volume, vents","Viscosity, volatiles, volume","Viscosity, valleys, vapor","Volcanic, violent, vertical"],1,"Focus on viscosity and volatiles."],
    ["volctypes","Which volcano type is the most dangerous?",["Shield","Stratovolcano (composite)","Mid-ocean ridge","Lava lake"],1,"Associated with Vulcanian/Plinian eruptions and pyroclastic flows."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "volcm" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /* ================= DIAGRAMS ================= */
  const T = (x, y, s, opt) => {
    const o = opt || {};
    return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}"${o.c ? ` style="fill:var(--${o.c})"` : ""}>${s}</text>`;
  };
  const mk = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${color})"/></marker>`;
  const ar = (x1, y1, x2, y2, color, id, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" fill="none" stroke="var(--${color})" stroke-width="${w || 2.5}" marker-end="url(#${id})"/>`;

  /* --- 1. Three settings --- */
  const svgSettings = `<svg viewBox="0 0 560 345" role="img" aria-label="Three volcanic settings in cross-section: a mid-ocean ridge where plates pull apart and shallow mantle rises and melts by decompression; a hotspot where a deep mantle plume rises under an island; and a subduction zone where the sinking slab releases water that causes dehydration melting under an explosive arc volcano">`
    + `<defs>${mk("volc-s-or", "orange")}${mk("volc-s-bl", "blue")}${mk("volc-s-lb", "label")}</defs>`
    + T(280, 20, "Three settings for (almost) all volcanism", { fs: 16 })
    /* panel 1: ridge */
    + `<rect x="10" y="56" width="170" height="38" fill="var(--blue)" fill-opacity="0.2" stroke="none"/>`
    + `<path d="M10,94 L95,78 L180,94" fill="none" stroke="var(--label)" stroke-width="3" stroke-linejoin="round"/>`
    + `<path d="M10,108 L95,92 L180,108" fill="none" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="5 4"/>`
    + ar(70, 68, 26, 68, "label", "volc-s-lb") + ar(120, 68, 164, 68, "label", "volc-s-lb")
    + `<path d="M95,190 L95,104" fill="none" stroke="var(--orange)" stroke-width="3" marker-end="url(#volc-s-or)"/>`
    + `<path d="M55,186 Q60,140 90,112" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="5 4"/>`
    + `<path d="M135,186 Q130,140 100,112" fill="none" stroke="var(--orange)" stroke-width="2" stroke-dasharray="5 4"/>`
    + `<ellipse cx="95" cy="98" rx="14" ry="6" fill="var(--red)" fill-opacity="0.8" stroke="none"/>`
    /* panel 2: hotspot */
    + `<rect x="190" y="56" width="180" height="38" fill="var(--blue)" fill-opacity="0.2" stroke="none"/>`
    + `<path d="M190,94 L370,94" fill="none" stroke="var(--label)" stroke-width="3"/>`
    + `<path d="M222,94 Q252,50 280,36 Q308,50 338,94 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/>`
    + `<path d="M266,196 L266,128 Q240,124 246,108 Q262,96 280,98 Q298,96 314,108 Q320,124 294,128 L294,196 Z" fill="var(--orange)" fill-opacity="0.45" stroke="var(--orange)" stroke-width="1.5"/>`
    + ar(280, 186, 280, 116, "orange", "volc-s-or")
    + T(280, 76, "island", { fs: 12, fw: 600 })
    /* panel 3: subduction */
    + `<rect x="380" y="56" width="70" height="38" fill="var(--blue)" fill-opacity="0.2" stroke="none"/>`
    + `<path d="M380,94 L448,96 L550,76" fill="none" stroke="var(--label)" stroke-width="3" stroke-linejoin="round"/>`
    + `<path d="M380,94 L448,96 Q500,112 548,196" fill="none" stroke="var(--blue)" stroke-width="10" stroke-opacity="0.45" stroke-linecap="round"/>`
    + `<path d="M490,82 L508,44 L518,44 L536,79 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/>`
    + `<path d="M510,42 Q506,30 514,22" fill="none" stroke="var(--label2)" stroke-width="2"/>`
    + ar(522, 160, 516, 96, "blue", "volc-s-bl")
    + T(530, 120, "H₂O", { fs: 12, c: "blue", a: "start" })
    + T(462, 150, "slab", { fs: 12, fw: 600, c: "label2" })
    + T(414, 80, "ocean", { fs: 12, fw: 600, c: "blue" })
    + `<line x1="185" y1="36" x2="185" y2="335" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + `<line x1="375" y1="36" x2="375" y2="335" stroke="var(--sep-opaque)" stroke-width="1"/>`
    /* text rows */
    + T(95, 218, "MID-OCEAN RIDGE", { fs: 13, c: "green" })
    + T(95, 238, "plates pulled apart", { fs: 12, fw: 600 })
    + T(95, 256, "decompression melt", { fs: 12, c: "orange" })
    + T(95, 274, "mafic pillow basalts", { fs: 12, fw: 600 })
    + T(95, 292, "underwater, gentle", { fs: 12, fw: 600 })
    + T(95, 316, "= SHALLOW mantle", { fs: 12, c: "blue" })
    + T(280, 218, "HOTSPOT (Hawaii)", { fs: 13, c: "orange" })
    + T(280, 238, "hot plume rises", { fs: 12, fw: 600 })
    + T(280, 256, "decompression melt", { fs: 12, c: "orange" })
    + T(280, 274, "starts deeper: more melt", { fs: 12, fw: 600 })
    + T(280, 292, "mafic, builds islands", { fs: 12, fw: 600 })
    + T(280, 316, "= DEEP mantle", { fs: 12, c: "blue" })
    + T(467, 218, "SUBDUCTION ZONE", { fs: 13, c: "red" })
    + T(467, 238, "slab gives off water", { fs: 12, fw: 600 })
    + T(467, 256, "dehydration melt", { fs: 12, c: "blue" })
    + T(467, 274, "felsic, gas-rich", { fs: 12, fw: 600 })
    + T(467, 292, "MOST explosive", { fs: 12, c: "red" })
    + T(467, 316, "arcs: Japan, Andes", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* --- 2. Melting diagram --- */
  // dry curve: (190,70)->(450,340); wet curve: (130,70)->(360,340)
  const svgMelting = `<svg viewBox="0 0 560 440" role="img" aria-label="Pressure-temperature diagram with temperature increasing to the right and pressure or depth increasing downward. A dry melting curve separates solid on the left from liquid on the right; a wet melting curve lies to its left. A ridge rock rises straight up and crosses the dry curve; a hotter plume rock crosses it deeper; a mantle wedge rock above a slab melts because water shifts the curve left">`
    + `<defs>${mk("volc-m-lb", "label")}${mk("volc-m-or", "orange")}${mk("volc-m-bl", "blue")}</defs>`
    + T(280, 20, "Why the solid mantle melts", { fs: 16 })
    + ar(70, 70, 520, 70, "label", "volc-m-lb", 2)
    + ar(70, 70, 70, 350, "label", "volc-m-lb", 2)
    + T(470, 56, "Temperature →", { fs: 13 })
    + `<text x="40" y="210" text-anchor="middle" font-size="13" font-weight="700" transform="rotate(-90 40 210)">Pressure / depth ↓</text>`
    + `<line x1="190" y1="70" x2="450" y2="340" stroke="var(--red)" stroke-width="3.5" stroke-linecap="round"/>`
    + `<line x1="130" y1="70" x2="360" y2="340" stroke="var(--blue)" stroke-width="3" stroke-dasharray="8 5" stroke-linecap="round"/>`
    + T(460, 358, "dry curve", { fs: 12, c: "red" })
    + T(352, 358, "wet curve", { fs: 12, c: "blue" })
    + T(116, 250, "SOLID", { fs: 15, c: "label2" })
    + T(470, 160, "LIQUID", { fs: 15, c: "label2" })
    + T(470, 178, "(melt)", { fs: 12, fw: 600, c: "label2" })
    /* A ridge rock: x=240 from y 320 to crossing y=124 */
    + `<rect x="233" y="313" width="14" height="14" fill="var(--label)"/>`
    + ar(240, 312, 240, 128, "orange", "volc-m-or", 3)
    + `<circle cx="240" cy="122" r="6" fill="var(--red)"/>`
    + T(226, 326, "A", { fs: 14, a: "end" })
    /* B plume rock: x=310 from y 320 to crossing y=199 */
    + `<rect x="303" y="313" width="14" height="14" fill="var(--label)"/>`
    + ar(310, 312, 310, 201, "orange", "volc-m-or", 3)
    + `<circle cx="310" cy="195" r="6" fill="var(--red)"/>`
    + T(296, 326, "B", { fs: 14, a: "end" })
    + T(254, 120, "melts", { fs: 12, a: "start", c: "red" })
    + T(324, 196, "melts deeper", { fs: 12, a: "start", c: "red" })
    /* C wedge rock between curves */
    + `<circle cx="372" cy="292" r="7" fill="var(--teal)" stroke="var(--label)" stroke-width="1.5"/>`
    + T(360, 297, "C", { fs: 14, a: "end" })
    + ar(436, 330, 358, 330, "blue", "volc-m-bl", 2.5)
    + T(492, 334, "+ water", { fs: 12, c: "blue" })
    /* legend */
    + `<line x1="20" y1="370" x2="540" y2="370" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(20, 390, "A  dry ridge rock rises: pressure drops → crosses red curve → melts (decompression)", { fs: 12, a: "start" })
    + T(20, 409, "B  dry plume rock is hotter → crosses red curve DEEPER → more melt (hotspot)", { fs: 12, a: "start" })
    + T(20, 428, "C  wedge above slab: water shifts curve LEFT (red → blue) → melts (dehydration)", { fs: 12, a: "start" })
    + `</svg>`;

  /* --- 3. Silicates + Bowen + rock types --- */
  const atom = (x, y, r, label, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${color})" stroke="var(--label)" stroke-width="1.5"/>` + `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--bg2)">${label}</text>`;
  const svgSilicates = `<svg viewBox="0 0 560 380" role="img" aria-label="Left: a silicate tetrahedron, one silicon atom bonded to four oxygen atoms; tetrahedra link into chains, so more silica makes a stickier melt. Right: Bowen's reaction series, mafic minerals crystallize first at high temperature and melt last, felsic minerals crystallize last and melt first. Bottom: the three rock types, igneous, sedimentary and metamorphic">`
    + `<defs>${mk("volc-b-bl", "blue")}${mk("volc-b-rd", "red")}</defs>`
    + T(280, 20, "Silica, felsic vs. mafic, Bowen's series", { fs: 16 })
    + T(105, 48, "Silicate tetrahedron (SiO₄)", { fs: 13 })
    /* edges */
    + `<path d="M105,74 L45,190 L165,190 Z M105,74 L118,222 M45,190 L118,222 M165,190 L118,222" fill="none" stroke="var(--label2)" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M105,74 L108,158 M45,190 L108,158 M165,190 L108,158 M118,222 L108,158" fill="none" stroke="var(--label)" stroke-width="1.5" stroke-dasharray="3 3"/>`
    + atom(105, 74, 15, "O", "red") + atom(45, 190, 15, "O", "red") + atom(165, 190, 15, "O", "red") + atom(118, 222, 15, "O", "red")
    + atom(108, 158, 15, "Si", "blue")
    + T(105, 256, "tetrahedra link into chains", { fs: 12, fw: 600 })
    + T(105, 274, "more silica → stickier melt", { fs: 12, c: "orange" })
    /* Bowen */
    + T(440, 48, "HIGH temperature", { fs: 12, c: "red" })
    + `<rect x="330" y="56" width="220" height="80" rx="8" fill="var(--red)" fill-opacity="0.12" stroke="var(--red)" stroke-width="1.5"/>`
    + T(440, 76, "MAFIC (Mg, Fe; less silica)", { fs: 12 })
    + T(440, 94, "olivine, pyroxene", { fs: 12, fw: 600 })
    + T(440, 116, "freeze FIRST · melt LAST", { fs: 12, c: "red" })
    + `<rect x="330" y="166" width="220" height="80" rx="8" fill="var(--blue)" fill-opacity="0.12" stroke="var(--blue)" stroke-width="1.5"/>`
    + T(440, 186, "FELSIC (feldspar + silica)", { fs: 12 })
    + T(440, 204, "feldspar, quartz", { fs: 12, fw: 600 })
    + T(440, 226, "freeze LAST · melt FIRST", { fs: 12, c: "blue" })
    + T(440, 264, "LOW temperature", { fs: 12, c: "blue" })
    + ar(262, 66, 262, 236, "blue", "volc-b-bl", 3)
    + ar(304, 236, 304, 66, "red", "volc-b-rd", 3)
    + T(262, 256, "cool", { fs: 12, c: "blue" })
    + T(304, 256, "heat", { fs: 12, c: "red" })
    /* rock types */
    + `<rect x="10" y="290" width="172" height="80" rx="8" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + `<rect x="194" y="290" width="172" height="80" rx="8" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + `<rect x="378" y="290" width="172" height="80" rx="8" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(96, 312, "IGNEOUS", { fs: 13, c: "red" })
    + T(96, 332, "frozen magma or lava", { fs: 12, fw: 600 })
    + T(96, 352, "(basalt, granite)", { fs: 12, fw: 600, c: "label2" })
    + T(280, 312, "SEDIMENTARY", { fs: 13, c: "orange" })
    + T(280, 332, "grains settle, cement", { fs: 12, fw: 600 })
    + T(280, 352, "(sandstone, shale)", { fs: 12, fw: 600, c: "label2" })
    + T(464, 312, "METAMORPHIC", { fs: 13, c: "indigo" })
    + T(464, 332, "heat + pressure, NO melt", { fs: 12, fw: 600 })
    + T(464, 352, "(shale → schist)", { fs: 12, fw: 600, c: "label2" })
    + `</svg>`;

  /* --- 4. Viscosity and volatiles --- */
  const bub = (pts) => pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="var(--bg2)" stroke="var(--label)" stroke-width="1.2"/>`).join("");
  const svgMagma = `<svg viewBox="0 0 560 400" role="img" aria-label="Mafic magma is like honey: hot, low silica, few crystals, low viscosity, so gas bubbles escape and lava flows out gently. Felsic magma is like bread dough: cooler, high silica, more crystals, high viscosity, so gas bubbles are trapped under a plug, pressure builds and it explodes. Volatiles behave like gas in a soda bottle">`
    + `<defs>${mk("volc-v-gr", "green")}${mk("volc-v-rd", "red")}</defs>`
    + T(280, 20, "Viscosity + volatiles decide the danger", { fs: 16 })
    + `<line x1="280" y1="34" x2="280" y2="340" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(140, 46, "MAFIC = honey", { fs: 14, c: "green" })
    + T(140, 68, "hot (high T)", { fs: 12, fw: 600 })
    + T(140, 86, "low silica (~45–50%)", { fs: 12, fw: 600 })
    + T(140, 104, "few crystals", { fs: 12, fw: 600 })
    + T(140, 128, "→ LOW viscosity", { fs: 13, c: "green" })
    + T(420, 46, "FELSIC = bread dough", { fs: 14, c: "red" })
    + T(420, 68, "cooler (low T)", { fs: 12, fw: 600 })
    + T(420, 86, "high silica (~65–75%)", { fs: 12, fw: 600 })
    + T(420, 104, "more crystals", { fs: 12, fw: 600 })
    + T(420, 128, "→ HIGH viscosity", { fs: 13, c: "red" })
    /* mafic conduit */
    + `<rect x="110" y="180" width="60" height="120" fill="var(--orange)" fill-opacity="0.35" stroke="var(--label)" stroke-width="2"/>`
    + bub([[125, 280, 4], [150, 262, 5], [135, 236, 6], [158, 210, 5], [128, 196, 4]])
    + ar(130, 176, 122, 148, "green", "volc-v-gr", 2) + ar(150, 176, 158, 148, "green", "volc-v-gr", 2)
    + T(140, 322, "bubbles rise and escape", { fs: 12, fw: 600 })
    + T(140, 340, "lava oozes out gently", { fs: 12, c: "green" })
    /* felsic conduit */
    + `<rect x="390" y="180" width="60" height="120" fill="var(--orange)" fill-opacity="0.6" stroke="var(--label)" stroke-width="2"/>`
    + `<rect x="384" y="168" width="72" height="14" rx="3" fill="var(--label)"/>`
    + bub([[400, 192, 5], [414, 190, 4], [428, 193, 5], [442, 191, 4], [404, 206, 5], [420, 208, 6], [438, 206, 5], [410, 226, 5], [430, 228, 5], [418, 250, 4], [404, 272, 4], [436, 270, 5]])
    + ar(400, 164, 384, 142, "red", "volc-v-rd", 2) + ar(420, 164, 420, 140, "red", "volc-v-rd", 2) + ar(440, 164, 456, 142, "red", "volc-v-rd", 2)
    + T(470, 196, "plug", { fs: 12, a: "start", c: "label2" })
    + T(420, 322, "sticky plug traps gas", { fs: 12, fw: 600 })
    + T(420, 340, "pressure builds → BOOM", { fs: 12, c: "red" })
    /* soda strip */
    + `<rect x="10" y="352" width="540" height="42" rx="8" fill="var(--fill)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(280, 369, "Volatiles (H₂O, CO₂) = soda fizz: dissolved under pressure,", { fs: 12, fw: 600 })
    + T(280, 386, "bubble out as rising magma's pressure drops", { fs: 12, fw: 600 })
    + `</svg>`;

  /* --- 5. Eruption styles + ground flows --- */
  const svgEruptions = `<svg viewBox="0 0 560 390" role="img" aria-label="Left: nonexplosive mafic eruptions with fire fountains and basalt lava flows down a low volcano, plus Strombolian bursts. Right: explosive felsic eruptions from a steep volcano with a tall ash column, Vulcanian, Plinian and caldera. Below: mafic ground flows are pahoehoe and a'a lava flows that destroy property; felsic ground flows are pyroclastic flows and lahars, the deadliest hazards">`
    + `<defs>${mk("volc-e-or", "orange")}</defs>`
    + T(280, 20, "Eruption styles and ground flows", { fs: 16 })
    + `<line x1="280" y1="32" x2="280" y2="216" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(140, 44, "NONEXPLOSIVE · mafic", { fs: 14, c: "green" })
    + T(420, 44, "EXPLOSIVE · felsic", { fs: 14, c: "red" })
    /* left sketch */
    + `<path d="M20,170 L110,138 L160,138 L260,170 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M128,138 Q122,96 112,84 M135,138 Q136,90 136,74 M142,138 Q150,96 160,84" fill="none" stroke="var(--orange)" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M160,140 Q200,150 240,166" fill="none" stroke="var(--orange)" stroke-width="6" stroke-linecap="round"/>`
    + T(72, 98, "fire", { fs: 12, c: "orange" }) + T(72, 114, "fountain", { fs: 12, c: "orange" })
    + T(222, 140, "lava flow", { fs: 12, c: "orange" })
    + T(140, 192, "fire fountains · basalt flows", { fs: 12, fw: 600 })
    + T(140, 210, "Strombolian bursts", { fs: 12, fw: 600 })
    /* right sketch */
    + `<path d="M320,170 L405,104 L425,104 L510,170 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M405,104 Q396,86 404,72 L426,72 Q434,86 425,104 Z" fill="var(--label2)" fill-opacity="0.45" stroke="none"/>`
    + `<ellipse cx="415" cy="64" rx="66" ry="12" fill="var(--label2)" fill-opacity="0.45" stroke="none"/>`
    + `<path d="M430,110 Q470,130 500,168" fill="none" stroke="var(--red)" stroke-width="8" stroke-opacity="0.55" stroke-linecap="round"/>`
    + T(548, 118, "pyroclastic flow", { fs: 12, c: "red", a: "end" })
    + T(415, 192, "Vulcanian → Plinian → caldera", { fs: 12, fw: 600 })
    + T(415, 210, "(small → biggest)", { fs: 12, fw: 600, c: "label2" })
    /* ground flows */
    + `<line x1="10" y1="226" x2="550" y2="226" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    + T(280, 246, "Ground flows", { fs: 14 })
    + `<rect x="10" y="258" width="262" height="124" rx="10" fill="var(--fill)" stroke="var(--green)" stroke-width="1.5"/>`
    + T(141, 280, "LAVA FLOWS (mafic)", { fs: 13, c: "green" })
    + `<path d="M30,296 q8,-8 16,0 q8,8 16,0 q8,-8 16,0 q8,8 16,0" fill="none" stroke="var(--orange)" stroke-width="3"/>`
    + T(116, 301, "pahoehoe: thin, ropy", { fs: 12, fw: 600, a: "start" })
    + `<path d="M30,322 l8,-8 l6,6 l8,-9 l7,8 l8,-7 l6,6 l9,-6" fill="none" stroke="var(--label)" stroke-width="2.5"/>`
    + T(116, 324, "a'a: thick, blocky", { fs: 12, fw: 600, a: "start" })
    + T(141, 350, "slow: wreck property,", { fs: 12, fw: 600 })
    + T(141, 368, "rarely kill people", { fs: 12, c: "green" })
    + `<rect x="288" y="258" width="262" height="124" rx="10" fill="var(--fill)" stroke="var(--red)" stroke-width="1.5"/>`
    + T(419, 280, "PYROCLASTIC FLOWS + LAHARS", { fs: 12, c: "red" })
    + T(419, 302, "pyroclastic: hot ash-gas-rock", { fs: 12, fw: 600 })
    + T(419, 320, "avalanche, up to ~300 km/h", { fs: 12, fw: 600 })
    + T(419, 342, "lahar: ash + water mud,", { fs: 12, fw: 600 })
    + T(419, 360, "like wet cement, ~50 km/h", { fs: 12, fw: 600 })
    + T(419, 377, "THE BIG KILLERS (felsic)", { fs: 12, c: "red" })
    + `</svg>`;

  /* --- 6. Shield vs stratovolcano --- */
  const svgTypes = `<svg viewBox="0 0 560 360" role="img" aria-label="Side views: a shield volcano like Hawaii is broad with gentle slopes, built by runny mafic lava; a stratovolcano like Mount Fuji or Mount St. Helens is steep and layered, built by sticky felsic lava and ash. A table compares viscosity, volatiles, volume, setting and hazard, and names the three V's">`
    + T(280, 20, "Shield vs. stratovolcano: the three V's", { fs: 16 })
    + T(140, 46, "SHIELD (Hawaii)", { fs: 14, c: "green" })
    + T(140, 64, "broad, gentle slopes", { fs: 12, fw: 600 })
    + `<path d="M20,160 Q60,150 100,132 Q140,118 180,132 Q220,150 260,160 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2"/>`
    + `<path d="M150,124 Q196,136 236,156" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>`
    + T(140, 180, "runny mafic lava flows far", { fs: 12, fw: 600, c: "orange" })
    + T(420, 46, "STRATOVOLCANO (Fuji)", { fs: 14, c: "red" })
    + T(420, 64, "steep, layered (composite)", { fs: 12, fw: 600 })
    + `<path d="M335,160 L412,78 L428,78 L505,160 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + `<path d="M356,138 L413,98 L427,98 L484,138 M374,118 L414,88 L426,88 L466,118" fill="none" stroke="var(--label2)" stroke-width="2" stroke-dasharray="6 4"/>`
    + T(420, 180, "sticky felsic lava + ash layers", { fs: 12, fw: 600, c: "red" })
    + `<line x1="10" y1="194" x2="550" y2="194" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* table */
    + T(20, 216, "Viscosity", { fs: 12, a: "start" }) + T(190, 216, "low (mafic, runny)", { fs: 12, fw: 600 }) + T(430, 216, "high (felsic, sticky)", { fs: 12, fw: 600 })
    + T(20, 240, "Volatiles", { fs: 12, a: "start" }) + T(190, 240, "low → gentle flows", { fs: 12, fw: 600 }) + T(430, 240, "high → explosive", { fs: 12, fw: 600 })
    + T(20, 264, "Volume", { fs: 12, a: "start" }) + T(190, 264, "high", { fs: 12, fw: 600 }) + T(430, 264, "large", { fs: 12, fw: 600 })
    + T(20, 288, "Setting", { fs: 12, a: "start" }) + T(190, 288, "hotspot (decompression)", { fs: 12, fw: 600 }) + T(430, 288, "subduction (dehydration)", { fs: 12, fw: 600 })
    + T(20, 312, "Hazard", { fs: 12, a: "start" }) + T(190, 312, "lava flows: property", { fs: 12, fw: 600, c: "green" }) + T(430, 312, "pyroclastic flows: deadly", { fs: 12, fw: 600, c: "red" })
    + `<rect x="110" y="324" width="340" height="30" rx="8" fill="var(--fill)" stroke="var(--indigo)" stroke-width="1.5"/>`
    + T(280, 344, "Three V's: Viscosity · Volatiles · Volume", { fs: 13, c: "indigo" })
    + `</svg>`;

  Object.assign(W.DIAGRAMS, {
    volcsettings: { svg: svgSettings, cap: "Ridges: plates pull apart, shallow mantle rises and melts by decompression; gentle underwater basalt. Hotspots: a hot plume from the deep mantle melts more, building islands. Subduction zones: water from the slab causes dehydration melting; felsic, explosive arc volcanoes." },
    melting: { svg: svgMelting, cap: "The professor's phase diagram: temperature to the right, pressure/depth downward. Rising rock moves straight UP and melts (decompression, A and B; the hotter plume melts deeper). Adding water moves the LINE left, so wedge rock C melts in place (dehydration)." },
    silicates: { svg: svgSilicates, cap: "Si + 4 O = silicate tetrahedron; linked tetrahedra make silica-rich (felsic) melts sticky. Bowen's series: cooling, mafic minerals freeze first and felsic last; heating, felsic melts first. Rocks are igneous, sedimentary or metamorphic." },
    magmaprops: { svg: svgMagma, cap: "Mafic magma (honey) is hot, low-silica and crystal-poor, so gas escapes. Felsic magma (bread dough) is cooler, silica- and crystal-rich, so gas is trapped until it explodes. Volatiles act like soda fizz." },
    eruptions: { svg: svgEruptions, cap: "Mafic: nonexplosive fire fountains, basalt flows, Strombolian bursts; pahoehoe and a'a lava flows destroy property. Felsic: explosive Vulcanian, Plinian and caldera eruptions; pyroclastic flows and lahars are the big killers." },
    volctypes: { svg: svgTypes, cap: "Runny, gas-poor mafic lava spreads into a broad shield (Hawaii). Sticky, gas-rich felsic magma piles up and explodes, building a steep, layered stratovolcano (Fuji, St. Helens). Shape = the three V's." }
  });

  /* ================= GLOSSARY ================= */
  const G = [
    { term: "Magma", aka: ["magmas", "melt", "molten rock"],
      kid: "Magma is melted rock that is still underground. Once it comes out of a volcano, we call it lava.",
      exam: "Molten rock below Earth's surface; it rises through volcanic vents and is called lava once erupted.",
      example: "Mafic magma forms by decompression melting at ridges and hotspots; felsic magma at subduction zones.",
      remember: "Magma is in the basement; lava is on the lawn.",
      related: ["volcsettings", "magmaprops"] },
    { term: "Lava", aka: ["lavas", "lava flow", "lava flows"],
      kid: "Lava is melted rock that has come out onto the surface.",
      exam: "Molten rock that has erupted at the surface; mafic lavas form flows such as pahoehoe and a'a.",
      example: "Kalapana, Hawaii (1990) was buried by basalt lava flows.",
      remember: "Same stuff as magma, new address: outside.",
      related: ["eruptions", "volctypes"] },
    { term: "Mid-ocean ridge", aka: ["mid-ocean ridges", "spreading center", "spreading centers", "divergent plate boundary"],
      kid: "A mid-ocean ridge is a long underwater crack where two plates pull apart and new sea floor is made from lava.",
      exam: "A divergent plate boundary where plates are pulled apart; shallow mantle rises and melts by decompression, erupting non-explosive pillow basalts and forming oceanic crust.",
      example: "Ridges produce about 80% of the magma erupted on Earth.",
      remember: "Ridge = rift = rising shallow mantle.",
      related: ["volcsettings", "melting"] },
    { term: "Hotspot", aka: ["hotspots", "hot spot", "mantle plume", "mantle plumes", "plume"],
      kid: "A hotspot is a place where a hot blob of rock rises from deep inside Earth, like in a lava lamp, and makes volcanoes, like Hawaii.",
      exam: "A site of volcanism, usually within a plate, above a hot upwelling mantle plume from the deep mantle; decompression melting starts deeper and produces more magma than at ridges.",
      example: "Hawaii and Iceland; hotspot tracks record plate motion.",
      remember: "Lava lamp blob from the bottom of the mantle.",
      related: ["volcsettings", "melting", "volctypes"] },
    { term: "Volcanic arc", aka: ["volcanic arcs", "island arc", "continental arc", "arc volcanism"],
      kid: "A volcanic arc is a curved line of volcanoes above a plate that is diving down at a subduction zone.",
      exam: "A chain of volcanoes on the overriding plate above a subduction zone, located where the slab is roughly 100 km deep; island arcs (Japan, Aleutians) or continental arcs (Cascades, Andes).",
      example: "The Cascade volcanoes above the subducting Juan de Fuca plate.",
      remember: "Arc = a line of volcanoes drawn by the slab below.",
      related: ["volcsettings", "melting"] },
    { term: "Ring of Fire", aka: ["circum-Pacific belt"],
      kid: "The Ring of Fire is the circle of volcanoes and earthquakes around the Pacific Ocean, where plates dive under each other.",
      exam: "The circum-Pacific band of subduction zones with abundant earthquakes and explosive volcanoes.",
      example: "Japan, the Andes and the Cascades are all on it.",
      remember: "Subduction all around the Pacific.",
      related: ["volcsettings"] },
    { term: "Pillow basalt", aka: ["pillow basalts", "pillow lava"],
      kid: "Pillow basalts are pillow-shaped blobs of lava that form when lava oozes out underwater and cools fast.",
      exam: "Rounded masses of basalt formed by slow, non-explosive extrusion of mafic lava underwater, typical of mid-ocean ridges.",
      example: "200-million-year-old pillow basalts from the breakup of Pangea are exposed in Meriden, CT.",
      remember: "Underwater lava makes pillows.",
      related: ["volcsettings", "eruptions"] },
    { term: "Decompression melting", aka: ["pressure release melting", "pressure-release melting", "decompression"],
      kid: "Decompression melting is when hot rock melts because the squeeze on it gets smaller as it rises, without getting any hotter.",
      exam: "Melting caused by a drop in pressure as hot mantle rises at nearly constant temperature, crossing the melting curve; occurs beneath mid-ocean ridges and hotspots.",
      example: "A plume rock, being hotter, starts decompression melting deeper than ridge mantle.",
      remember: "De-compress = less squeeze = melt.",
      related: ["melting", "volcsettings"] },
    { term: "Dehydration melting", aka: ["hydrous melting", "flux melting", "wet melting"],
      kid: "Dehydration melting is when water from a sinking plate seeps into the rock above it and makes that rock melt at a lower temperature.",
      exam: "Melting in subduction zones: hydrous minerals in the slab release water into the mantle wedge, lowering its melting temperature so it melts without being heated.",
      example: "Like salt melting ice on a driveway.",
      remember: "The slab DE-hydrates; the wedge gets wet and melts.",
      related: ["melting", "volcsettings"] },
    { term: "Melting curve", aka: ["solidus", "phase diagram", "melting temperature"],
      kid: "The melting curve is the line on a graph that shows where rock switches from solid to liquid. Deeper down, rock needs to be hotter to melt.",
      exam: "The boundary on a pressure–temperature diagram between solid and liquid; melting temperature increases with pressure, and adding water shifts the curve to lower temperature.",
      example: "Dry mantle rock melts at roughly 1200 °C at surface pressure.",
      remember: "Right of the line = melt; left = solid.",
      related: ["melting"] },
    { term: "Mantle wedge", aka: ["wedge"],
      kid: "The mantle wedge is the slice of hot mantle sitting right above a sinking plate. It's what melts to feed arc volcanoes.",
      exam: "The wedge-shaped region of mantle above a subducting slab, beneath the overriding plate, where water from the slab causes dehydration melting.",
      example: "Water released near 100 km depth enters the wedge.",
      remember: "Wedged between slab and upper plate.",
      related: ["melting"] },
    { term: "Hydrous mineral", aka: ["hydrous minerals", "serpentine", "serpentinite"],
      kid: "A hydrous mineral is a mineral with water built into its crystals. Sinking plates carry them down and they release the water deep inside Earth.",
      exam: "A mineral with water (OH) in its crystal structure (e.g., serpentine, formed by seawater altering olivine); it breaks down at depth, releasing water into the mantle.",
      example: "Breakdown at ~100 km explains where arc volcanoes form.",
      remember: "Hydr- = water inside the crystal.",
      related: ["melting"] },
    { term: "Partial melting", aka: ["partial melt"],
      kid: "Partial melting means only part of a rock melts, like only the chocolate chips melting in a cookie.",
      exam: "Melting of only a fraction of a rock because its minerals melt at different conditions; the melt differs chemically from the residue, which is how crust forms from mantle.",
      example: "Even beneath ridges, only roughly 10–20% of the mantle melts.",
      remember: "A little melt, a lot of leftover solid.",
      related: ["melting", "silicates"] },
    { term: "Silicate tetrahedron", aka: ["silicate tetrahedra", "silica tetrahedron", "SiO4", "SiO₄"],
      kid: "A silicate tetrahedron is a tiny pyramid with one silicon atom in the middle and four oxygen atoms at the corners. It's the building block of most rocks.",
      exam: "The SiO₄ unit formed by one Si bonded to four O atoms; tetrahedra bond with metals to form minerals and link into chains and sheets that raise melt viscosity.",
      example: "Quartz is pure SiO₂; olivine is (Mg,Fe)₂SiO₄.",
      remember: "Tetra = four oxygens.",
      related: ["silicates", "magmaprops"] },
    { term: "Silica", aka: ["SiO2", "SiO₂", "silica content"],
      kid: "Silica is silicon plus oxygen, the stuff in sand and glass. More silica makes melted rock stickier.",
      exam: "SiO₂; its weight percent classifies igneous rocks and magmas (felsic high, mafic low) and controls viscosity.",
      example: "Felsic magmas are roughly 65–75% SiO₂; mafic roughly 45–50%.",
      remember: "Silica = sand = sticky melt.",
      related: ["silicates", "magmaprops"] },
    { term: "Felsic", aka: ["felsic magma", "felsic rock", "rhyolite", "granite", "rhyolitic"],
      kid: "Felsic rock has lots of silica. It's light-colored, light in weight, melts easily, and its magma is sticky and explosive.",
      exam: "Silica-rich (feldspar + silica) igneous rock or magma: low density, low melting temperature, high viscosity, traps volatiles; typical of continental crust and subduction zones.",
      example: "Granite (intrusive) and rhyolite (volcanic); Mount St. Helens magma.",
      remember: "FELdspar + SIliCa.",
      related: ["silicates", "magmaprops", "volctypes"] },
    { term: "Mafic", aka: ["mafic magma", "mafic rock", "basalt", "basaltic", "gabbro"],
      kid: "Mafic rock has less silica and more iron and magnesium. It's dark and heavy, needs more heat to melt, and its lava is runny.",
      exam: "Silica-poor, Mg- and Fe-rich igneous rock or magma: high density, high melting temperature, low viscosity, gas escapes easily; typical of oceanic crust, ridges and hotspots.",
      example: "Basalt (volcanic) and gabbro (intrusive); Hawaiian lava.",
      remember: "MAgnesium + Fe.",
      related: ["silicates", "magmaprops", "volctypes"] },
    { term: "Bowen's reaction series", aka: ["Bowen reaction series", "Bowen's series"],
      kid: "Bowen's reaction series is the order in which minerals freeze out of cooling lava: iron-rich ones first, silica-rich ones last. Heat it up and the order flips.",
      exam: "The sequence of mineral crystallization from cooling magma: mafic minerals (olivine, pyroxene) crystallize first at high T, felsic (feldspar, quartz) last; on heating, felsic melts first.",
      example: "Explains why wet subduction magmas melt felsic crust and become felsic.",
      remember: "Felsic Fades First (melts first).",
      related: ["silicates"] },
    { term: "Mineral", aka: ["minerals"],
      kid: "A mineral is a natural, non-living solid with its atoms in a neat repeating pattern, like a crystal of quartz.",
      exam: "A naturally occurring, inorganic, crystalline solid; rocks are aggregates of one or more minerals.",
      example: "Olivine, quartz and feldspar; ice is technically a mineral too.",
      remember: "Minerals are the LEGO bricks; rocks are the builds.",
      related: ["silicates"] },
    { term: "Igneous rock", aka: ["igneous", "intrusive", "extrusive", "plutonic", "volcanic rock"],
      kid: "Igneous rock is rock made when melted rock cools and hardens. Underground it cools slowly into big crystals; at the surface it cools fast into tiny ones.",
      exam: "Rock formed from frozen magma or lava; intrusive (plutonic) rocks cool slowly underground and are coarse-grained, extrusive (volcanic) rocks cool rapidly and are fine-grained.",
      example: "El Capitan (granite pluton) vs. pahoehoe basalt.",
      remember: "Latin 'ignis' = fire.",
      related: ["silicates"] },
    { term: "Sedimentary rock", aka: ["sedimentary"],
      kid: "Sedimentary rock is made from bits of other rocks carried by water, ice or wind that settle in layers and get glued together.",
      exam: "Rock formed when mineral grains eroded and transported by water, ice or wind are deposited and cemented.",
      example: "Sandstone and shale; the Grand Canyon.",
      remember: "Sediment settles.",
      related: ["silicates"] },
    { term: "Metamorphic rock", aka: ["metamorphic", "metamorphism"],
      kid: "Metamorphic rock is old rock that got squeezed and heated so much it turned into a new kind of rock, without melting.",
      exam: "Pre-existing rock changed by high pressure, temperature and/or chemical reactions without melting.",
      example: "Shale → schist → gneiss.",
      remember: "Meta-morph = change form.",
      related: ["silicates"] },
    { term: "Viscosity", aka: ["viscous", "magma viscosity", "stickiness"],
      kid: "Viscosity is how thick and sticky a liquid is. Water has low viscosity; peanut butter has high viscosity.",
      exam: "Resistance to flow (units Pa·s); for magma it is controlled by temperature, silica content and crystal content; felsic magma is far more viscous than mafic.",
      example: "Mafic = honey or melted ice cream; felsic = bread dough or toothpaste.",
      remember: "Viscous = 'molasses in winter'.",
      related: ["magmaprops", "volctypes"] },
    { term: "Volatiles", aka: ["volatile", "volatile content", "dissolved gas", "exsolution"],
      kid: "Volatiles are gases like water vapor and carbon dioxide dissolved in magma, like the fizz in a soda.",
      exam: "Dissolved H₂O and CO₂ in magma; their solubility decreases with pressure, so they exsolve as bubbles as magma rises; trapped in viscous felsic magma they drive explosive eruptions.",
      example: "Subduction magmas are volatile-rich because the slab carries water and CO₂ down.",
      remember: "Volatile = ready to fly off as gas.",
      related: ["magmaprops", "volctypes"] },
    { term: "Fire fountain", aka: ["fire fountains", "lava fountain"],
      kid: "A fire fountain is lava sprayed up into the air by escaping gas, like a glowing fountain.",
      exam: "Nonexplosive mafic (Hawaiian/Icelandic) activity during initial gas release, spraying lava up to ~300 m from fissures before gentle flows.",
      example: "Pu'u O'o, Hawaii.",
      remember: "A fountain, not a bomb.",
      related: ["eruptions"] },
    { term: "Strombolian eruption", aka: ["Strombolian"],
      kid: "A Strombolian eruption is a series of short, loud pops that toss blobs of lava into the air.",
      exam: "A (relatively) nonexplosive eruption of mafic to intermediate magma in which gas build-up causes short-lived bursts ejecting lava blobs tens to hundreds of meters high.",
      example: "Mt. Etna, Sicily.",
      remember: "Stromboli = short pops.",
      related: ["eruptions"] },
    { term: "Vulcanian eruption", aka: ["Vulcanian"],
      kid: "A Vulcanian eruption is a short, violent blast that throws out rocks and ash, like the volcano clearing its throat.",
      exam: "A brief explosive eruption (minutes to hours) of viscous felsic magma ejecting bombs and blocks (pyroclasts), with columns ~5–10 km high; often precedes a Plinian eruption.",
      example: "The 'clearing of the throat' before the main event.",
      remember: "Vulcan's hammer: one sharp bang.",
      related: ["eruptions"] },
    { term: "Plinian eruption", aka: ["Plinian"],
      kid: "A Plinian eruption is a huge, nonstop blast that shoots a giant column of ash tens of kilometers into the sky.",
      exam: "A high-speed, sustained, gas-driven explosive eruption with a hot buoyant ash column up to ~25–50 km high; named for Pliny the Younger's account of Vesuvius (79 CE).",
      example: "Mount St. Helens 1980, Pinatubo 1991.",
      remember: "Pliny watched; the plume kept going.",
      related: ["eruptions", "volctypes"] },
    { term: "Caldera", aka: ["calderas", "caldera eruption"],
      kid: "A caldera is a giant bowl left when a volcano empties its magma chamber in a huge eruption and then collapses into it.",
      exam: "A large collapse depression formed when a volcano collapses into its magma chamber after drainage by a Plinian eruption; the largest explosive eruptions.",
      example: "Crater Lake (Mt. Mazama); Campi Flegrei near Naples (reading).",
      remember: "Caldera = cauldron: a giant pot.",
      related: ["eruptions"] },
    { term: "Pahoehoe", aka: ["pāhoehoe"],
      kid: "Pahoehoe (pa-HOY-hoy) is smooth, ropy lava that looks like twisted rope when it cools.",
      exam: "Thin, smooth, ropy mafic (basaltic) lava flow.",
      example: "Common in Hawaii.",
      remember: "Pa-HOY-hoy: smooth like a rope.",
      related: ["eruptions"] },
    { term: "A'a", aka: ["aa", "a‘a", "ʻaʻā"],
      kid: "A'a (AH-ah) is rough, chunky, sharp lava. Walk on it without good shoes and you'd say 'ah! ah!'.",
      exam: "Thicker, blocky, crusty mafic lava flow, slightly more viscous than pahoehoe.",
      example: "It would tear up your shoes.",
      remember: "'Ah-ah!' is what your feet say.",
      related: ["eruptions"] },
    { term: "Lava tube", aka: ["lava tubes", "skylight"],
      kid: "A lava tube is a tunnel made when the top of a lava river hardens and the lava keeps flowing underneath.",
      exam: "A lava river encased in its own crust, which insulates it so it flows underground; roof collapses form skylights, and drained tubes leave tunnels.",
      example: "Kupaianaha flows, Hawaii.",
      remember: "Lava builds its own pipe.",
      related: ["eruptions"] },
    { term: "Pyroclastic flow", aka: ["pyroclastic flows", "nuée ardente", "nuee ardente", "glowing cloud"],
      kid: "A pyroclastic flow is a red-hot avalanche of ash, gas and rock that races down a volcano faster than a car.",
      exam: "A ground-hugging avalanche of hot ash, gas and debris from collapse of a lava dome or eruption column, reaching ~300 km/h; a major hazard of felsic volcanoes.",
      example: "Mt. Pelée (1902) destroyed St. Pierre, killing ~30,000 people.",
      remember: "Pyro = fire, clastic = broken bits.",
      related: ["eruptions", "volctypes"] },
    { term: "Lahar", aka: ["lahars", "volcanic mudflow"],
      kid: "A lahar is a fast river of volcanic mud, made when ash mixes with water, like wet cement rushing downhill.",
      exam: "A volcanic mudflow of ash mixed with water from rivers, melted ice or rain, with the consistency of cement, traveling up to ~50 km/h.",
      example: "Nevado del Ruiz (1985) lahars killed over 20,000 people in Armero.",
      remember: "Lahar = liquid ash river.",
      related: ["eruptions", "volctypes"] },
    { term: "Shield volcano", aka: ["shield volcanoes", "shield"],
      kid: "A shield volcano is a wide, gently sloping volcano built by runny lava, shaped like a warrior's shield lying on the ground.",
      exam: "A broad volcano with gentle slopes built by mafic, low-viscosity, low-volatile, high-volume lava flows; typical of hotspots.",
      example: "Mauna Loa and Mauna Kea; Hawai'i's Big Island is five shields.",
      remember: "Shield = spread out.",
      related: ["volctypes"] },
    { term: "Stratovolcano", aka: ["stratovolcanoes", "composite volcano", "composite volcanoes"],
      kid: "A stratovolcano is a tall, steep, pointy volcano built from layers of sticky lava and ash. These are the dangerous ones.",
      exam: "A steep-sided volcano built of layers of viscous felsic lava, pyroclastic and lahar deposits (composite); associated with Vulcanian and Plinian eruptions and pyroclastic flows; the most dangerous type.",
      example: "Mount Fuji, Mount St. Helens, Mayon.",
      remember: "Strata = layers.",
      related: ["volctypes", "magmaprops"] },
    { term: "Three V's", aka: ["three Vs", "viscosity, volatiles, volume"],
      kid: "The three V's are the three things that decide what shape a volcano grows into: how sticky the lava is, how much gas it has, and how much of it comes out.",
      exam: "Viscosity, volatiles and volume (or volume flux): the physical and chemical controls on eruption style and volcano construction and shape.",
      example: "Shield: low viscosity, low volatiles, high volume. Strato: high viscosity, high volatiles, large volume.",
      remember: "Viscosity, Volatiles, Volume; focus on the first two.",
      related: ["volctypes"] }
  ];
  const taken = new Set();
  W.GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => taken.add(String(n).toLowerCase())));
  G.forEach((g) => {
    if (taken.has(g.term.toLowerCase())) return;
    const aka = (g.aka || []).filter((n) => !taken.has(n.toLowerCase()));
    W.GLOSSARY.push(Object.assign({}, g, { aka, cat: "Volcanoes", first: false }));
    [g.term].concat(aka).forEach((n) => taken.add(n.toLowerCase()));
  });

  /* ================= MUSTKNOW ================= */
  W.MUSTKNOW.push({
    group: "Volcanoes & melting",
    items: [
      { k: "Three volcanic settings", v: "Mid-ocean ridges (divergent), subduction zones (convergent), hotspots (plumes); transforms have essentially none; ~90% of volcanoes on plate boundaries", trick: "'Ridge oozes, Subduction explodes, Hotspot builds islands.'" },
      { k: "Ridge vs. hotspot lavas sample…", v: "Ridges: shallow mantle. Hotspots: deep mantle", trick: "'Ridge = shallow, Hotspot = deep.'" },
      { k: "Melting mechanism by setting", v: "Ridges + hotspots: decompression (pressure-release) melting. Subduction zones: dehydration (hydrous) melting", trick: "'Rise or get wet.'" },
      { k: "Three ways to melt a rock", v: "Raise T (butter; not how Earth does it), lower P (decompression), add water (shifts melting curve left)", trick: "'Heat, Rise, Wet.'" },
      { k: "Melting temperature vs. pressure", v: "Increases with pressure/depth; rising mantle crosses the curve without heating; hotter plume crosses it deeper → more melt → islands", trick: "'Squeeze makes it harder to melt.'" },
      { k: "Where slabs release water", v: "~100 km depth (hydrous minerals break down) → volcanic arc above", trick: "'Arc sits over the 100-km slab.'" },
      { k: "Felsic vs. mafic", v: "Felsic: more silica (~65–75%), light, low melting T, viscous, continental. Mafic: less silica (~45–50%), Mg + Fe, dense, high melting T, runny, oceanic", trick: "'FELdspar + SIliCa; MAgnesium + Fe.'" },
      { k: "Bowen's reaction series", v: "Cooling: mafic crystallizes first, felsic last. Heating: felsic melts first, mafic last", trick: "'Felsic Fades First.'" },
      { k: "Three rock types", v: "Igneous (frozen magma), sedimentary (deposited, cemented grains), metamorphic (changed by heat/pressure, no melting)", trick: "'Fire, Settle, Change.'" },
      { k: "Controls on magma viscosity", v: "Temperature, silica content, crystal content (felsic: cooler, more silica, more crystals → high viscosity)", trick: "'T-S-C.'" },
      { k: "Two reasons felsic volcanoes are dangerous", v: "High viscosity (plugs the volcano) + high volatile content (trapped gas builds pressure); Japan, not Hawaii", trick: "'Sticky + gassy = boom.'" },
      { k: "Eruption styles", v: "Nonexplosive (mafic): fire fountains, basalt flows, Strombolian. Explosive (felsic): Vulcanian, Plinian, caldera", trick: "'F-B-S vs. V-P-C.'" },
      { k: "Ground flows", v: "Mafic: pahoehoe (ropy), a'a (blocky) lava flows. Felsic: pyroclastic flows (~300 km/h) and lahars (ash + water, ~50 km/h), the killers", trick: "'P and L kill.'" },
      { k: "Shield vs. stratovolcano", v: "Shield: mafic, broad, gentle (Hawaii). Stratovolcano = composite: felsic, steep, layered, most dangerous (Fuji, St. Helens)", trick: "'Shield spreads, Strato stacks.'" },
      { k: "The three V's", v: "Viscosity, volatiles, volume control volcano shape and eruption style", trick: "'V-V-V; focus on the first two.'" }
    ]
  });

  /* ================= PLAN HOOK ================= */
  W.VOLC_IDS = ["volcsettings", "melting", "silicates", "magmaprops", "eruptions", "volctypes"];
})();
