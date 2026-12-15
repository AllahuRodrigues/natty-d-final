/* Units 2 & 3: The mobile Earth & plate tectonics (Lectures 4–6) and Mantle convection & rheology (Lecture 7).
   Sources: final + Midterm 1 study guides (key points), Lect04–07 slides and key points, Lect07 handwritten class notes,
   HW2 and HW3 solutions, lecture transcripts 9/14, 9/16, 9/18, 9/21, Oct 9 Midterm 1 review session, Midterm 1 exam.
   Load AFTER concepts, bank, diagrams, glossary, think, memory. Adds CONCEPTS / THINK / MEMORY / EASY / GRILL / PRETEST /
   CARDS / MCQ / DIAGRAMS / GLOSSARY / MUSTKNOW for: mantleflow, isostasy, lithoplates, boundaries, ptevidence, bndquakes,
   viscosity, convection2, putty. */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {}; W.EASY = W.EASY || {};
  if (W.PACK_PLATES_IDS) return; // already loaded

  /* ================= UNITS ================= */
  if (!W.UNITS.some((u) => u[0] === "2")) W.UNITS.push(["2", "The mobile Earth & plate tectonics"]);
  if (!W.UNITS.some((u) => u[0] === "3")) W.UNITS.push(["3", "Mantle convection & rheology"]);

  /* ================= CONCEPTS ================= */
  const NEW = [
    {id:"mantleflow",u:"2",title:"The solid mantle flows (and how we know)",
     teach:["The <b>mantle</b> is about 2,900 km of <b>solid rock</b> between the crust and the core. It is <b>not liquid</b>. Melt only forms in a few spots under volcanoes.",
      "But over very long times, solid mantle rock <b>flows</b>, super slowly: about <b>1–10 cm per year</b>, as fast as your fingernails grow. It's a <b>fluid, not a liquid</b>.",
      "Clue 1, <b>isostasy</b>: continents 'float' on the denser mantle, and mountains have deep roots (gravity surveys in the Himalayas found them). That only works if the mantle can move out of the way. So the mantle <b>CAN</b> flow.",
      "Clue 2, <b>post-glacial rebound</b>: about 20,000 years ago, a kilometer or two of ice pushed Scandinavia down. The ice melted, and the land is <b>still slowly rising</b> today (GPS measures it), like a <b>memory-foam mattress</b> after you lift your hand.",
      "How fast the land rebounds tells us <b>how easily</b> the mantle flows: its <b>viscosity</b> (about 10²¹ Pa·s, crazy stiff, but it still flows).",
      "The flowing mantle convects, and <b>plate tectonics is the surface manifestation of mantle convection</b>: the plates are the cold top layer of that convecting system."],
     ask:"The Earth's mantle is made of solid rock. How do we know that it can flow and convect, and how is mantle convection related to plate tectonics?",
     must:["The mantle is solid rock (not liquid), but over long timescales it behaves as a fluid and flows very slowly (~1–10 cm/yr)",
      "Isostasy: less-dense continents and mountains 'float' on the denser mantle with deep roots, which requires the mantle to flow, so the mantle CAN flow",
      "Post-glacial rebound: land pushed down by ice-age ice sheets is still slowly rising after the ice melted (memory foam); the rebound rate tells us HOW easily it flows (its viscosity)",
      "Plate tectonics is the surface manifestation of mantle convection: the plates are the cold top layer of the convecting mantle"],
     model:"The mantle is about 2,900 km of solid rock, not liquid, but over long (geologic) timescales it behaves as a fluid and flows very slowly, roughly 1–10 cm/yr, about as fast as fingernails grow. We know it can flow from isostasy: less-dense continental crust 'floats' on the denser mantle, and mountain ranges such as the Himalayas have deep, low-density crustal roots (detected by gravity measurements); this balance is only possible if the mantle beneath can flow out of the way. Post-glacial rebound tells us how easily it flows: regions such as Scandinavia that were pushed down by kilometer-thick ice sheets during the last ice age (~20,000 years ago) are still slowly rising today, like a memory-foam mattress recovering, and the measured (GPS) rate of uplift gives the mantle's viscosity (~10²¹ Pa·s). Because the mantle is heated from below and cooled from above, this flowing solid convects, and plate tectonics is the surface manifestation of mantle convection: the tectonic plates are the cold, stiff top layer of the convecting system, sinking back into the mantle at subduction zones."},

    {id:"isostasy",u:"2",title:"Isostasy and the iceberg problem",
     teach:["<b>Isostasy</b> = less-dense stuff 'floats' on denser stuff and sinks in just until it's balanced. Continents (crust ≈ 2,700 kg/m³) float on the denser mantle (≈ 3,300 kg/m³).",
      "The classic example is an <b>iceberg</b>. Ice (≈ <b>920 kg/m³</b>) is only a little less dense than water (≈ <b>1,000 kg/m³</b>).",
      "The iceberg isn't moving, so the forces on it must <b>balance</b> (F = ma, and a = 0). The part sticking up in the air pulls <b>down</b> (its weight); the part under water pushes <b>up</b>, because it's less dense than the water it shoved aside (like a <b>beach ball</b> held under water).",
      "Because ice is <b>almost</b> as dense as water, it has to sink almost all the way in to get enough upward push. So most of it hides below.",
      "The simple ratio: <b>fraction below = ρ<sub>ice</sub> ÷ ρ<sub>water</sub> = 920 ÷ 1000 ≈ 0.92</b>. About <b>92% under, 8% above</b> (the famous '90/10').",
      "Same for continents: a tall mountain range needs a deep, light <b>crustal root</b> poking into the mantle (HW2: a 4 km high range has a root about 18 km deep)."],
     ask:"Give a conceptual explanation of why an iceberg floating in water has about 90% of its mass below the water and only about 10% above it. How does the same idea (isostasy) apply to continents?",
     must:["Ice (~920 kg/m³) is slightly less dense than water (~1,000 kg/m³), so it floats",
      "The iceberg is not accelerating, so the forces balance: the downward weight of the part above water is balanced by the upward (buoyant) push on the submerged part, which is less dense than the water it displaces",
      "Because the densities are so close, it must submerge almost all of its volume to be supported: fraction below = ρ_ice/ρ_water = 920/1000 ≈ 0.92 (~90% below, ~8–10% above)",
      "Isostasy: less-dense continental crust (~2,700 kg/m³) floats on the denser mantle (~3,300 kg/m³), so mountains have deep crustal roots (which requires the mantle to flow)"],
     model:"An iceberg floats because ice (~920 kg/m³) is slightly less dense than water (~1,000 kg/m³). Since the iceberg is not moving, the forces on it must balance (F = ma with a = 0): gravity pulls down on the part of the iceberg above the water, while the submerged part is less dense than the water it displaces, so it is pushed upward (like a beach ball held under water). Because ice is only a little less dense than water, the submerged part gives only a small upward push per unit volume, so the iceberg must sink until nearly all of its volume is under water to balance its weight. The fraction below the surface equals the density ratio, ρ_ice/ρ_water = 920/1000 ≈ 0.92, so about 90% is below and only about 8–10% sticks up. The same principle, isostasy, applies to continents: less-dense continental crust (~2,700 kg/m³) 'floats' on the denser mantle (~3,300 kg/m³), so high mountains are supported by deep, low-density crustal roots (a 4 km high range has a root of ~18 km), which is only possible because the solid mantle can flow."},

    {id:"lithoplates",u:"2",title:"Lithosphere, plates and the plate tectonic cycle",
     teach:["The <b>lithosphere</b> = the <b>crust plus the top of the mantle</b>. It's <b>cold</b>, so it's <b>stiff and strong</b> and doesn't want to flow. It breaks instead. That's what a <b>plate</b> is.",
      "Under it is the <b>asthenosphere</b>: still <b>solid</b> mantle, but warmer and much <b>weaker</b>, so it flows fairly easily.",
      "The lithosphere is cracked into <b>plates</b> (about a dozen big ones and a couple dozen small ones) separated by <b>plate boundaries</b>. Continents just <b>ride along</b> inside plates.",
      "<b>Birth</b>: at a <b>spreading center</b> (mid-ocean ridge), two plates move apart. Mantle gets drawn up to fill the gap, partly melts, and the melt freezes into <b>new oceanic crust</b>.",
      "<b>Life</b>: the plate moves away from the ridge, <b>cools, thickens and gets denser</b>, so it sits lower and lower.",
      "<b>Death</b>: when it's <b>old, cold and dense</b> enough, it sinks back into the mantle at a <b>subduction zone</b> and is recycled. The sinking slab <b>pulls</b> the plate behind it. One trip takes roughly 250 million years, so seafloor is never older than about 200 million years."],
     ask:"What is the lithosphere, and how does it differ from the asthenosphere beneath it? Describe the plate tectonic cycle, from the creation of an oceanic plate to its destruction.",
     must:["Lithosphere = crust + uppermost mantle; cold, therefore stiff/strong and resistant to flow; it is broken into plates separated by plate boundaries",
      "Asthenosphere: the solid mantle beneath the lithosphere, warmer and weaker, able to flow",
      "Creation: at spreading centers (mid-ocean ridges) plates move apart, mantle rises to fill the gap and partially melts, forming new oceanic crust/plate",
      "The plate moves away, cools, thickens and becomes denser; when old, cold and dense enough it sinks at a subduction zone and is recycled into the mantle, and the sinking slab pulls the plate along"],
     model:"The lithosphere is the crust plus the uppermost part of the mantle. Because it is cold, it is stiff, strong and resistant to flow (it tends to break rather than flow), and it is broken into tectonic plates separated by plate boundaries. Beneath it lies the asthenosphere, which is still solid mantle rock but is warmer and much weaker, so it is able to flow. In the plate tectonic cycle, new oceanic plate is created at spreading centers (mid-ocean ridges): as two plates move apart, mantle is drawn upward to fill the gap, partially melts, and the melt freezes to form new oceanic crust, while the cooled mantle beneath forms the lithosphere. The plate then moves away from the ridge (seafloor spreading), cooling, thickening and becoming denser with age, so it sits progressively deeper. When it is old, cold and dense enough, it sinks back into the mantle at a subduction zone, where it is destroyed and recycled; the sinking slab is what pulls the rest of the plate along. The cycle takes roughly ~250 Myr, which is why the oldest seafloor is only ~200 million years old."},

    {id:"boundaries",u:"2",title:"The three types of plate boundaries",
     teach:["Plates meet in only <b>three</b> ways. Think: <b>apart, together, past</b>.",
      "<b>Divergent</b>: plates move <b>apart</b>. New plate is made here at <b>mid-ocean ridges</b> (spreading centers). The rocks are pulled in <b>tension</b>. Example: the Mid-Atlantic Ridge, which pops up on land in <b>Iceland</b>.",
      "<b>Convergent</b>: plates move <b>together</b>, squeezed in <b>compression</b>. Three kinds: <b>ocean–ocean</b> (the older, denser plate dives under), <b>ocean–continent</b> (the ocean plate dives under, because continents are too buoyant to sink).",
      "The third kind is <b>continent–continent</b>: <b>neither</b> plate can sink (both too buoyant), so they <b>crash and crumple</b> into huge mountains. India hitting Asia made the <b>Himalayas</b>.",
      "Where one plate dives under another is a <b>subduction zone</b> (ocean–ocean or ocean–continent). That's where plates are <b>destroyed</b>, and it makes deep ocean <b>trenches</b>.",
      "<b>Transform</b> (strike-slip): plates <b>slide past</b> each other sideways. Plate is neither made nor destroyed. Example: the <b>San Andreas Fault</b> in California."],
     ask:"What are the three types of plate boundaries? Describe what happens at each, including the three types of convergent boundary.",
     must:["Divergent: plates move apart; new oceanic plate is created at spreading centers (mid-ocean ridges); tension (e.g., Mid-Atlantic Ridge/Iceland)",
      "Convergent: plates move toward each other (compression); plate is destroyed at subduction zones",
      "Three convergent types: ocean–ocean (older, denser plate subducts), ocean–continent (oceanic plate subducts under buoyant continent), continent–continent (neither subducts, both too buoyant → collision and mountain building, e.g., Himalaya)",
      "Transform: plates slide horizontally past each other (shear/strike-slip); plate neither created nor destroyed (e.g., San Andreas)"],
     model:"There are three types of plate boundaries. At divergent boundaries, plates move apart; this happens at spreading centers (mid-ocean ridges such as the Mid-Atlantic Ridge, exposed on land in Iceland), where new oceanic plate is created and the rocks are under tension. At convergent boundaries, plates move toward each other under compression. There are three kinds: at ocean–ocean boundaries, the older, colder, denser oceanic plate subducts beneath the other; at ocean–continent boundaries, the oceanic plate subducts beneath the continent, because continental crust is too buoyant to sink; and at continent–continent boundaries, neither plate can subduct because both are too buoyant, so they collide, crumple and build mountain ranges (e.g., India colliding with Asia to form the Himalaya). Subduction zones (ocean–ocean and ocean–continent) are where plates are destroyed and recycled into the mantle. At transform (strike-slip) boundaries, plates slide horizontally past each other in shear, so plate is neither created nor destroyed (e.g., the San Andreas Fault)."},

    {id:"ptevidence",u:"2",title:"Lines of evidence for plate tectonics",
     teach:["The exam asks for <b>two</b> lines of evidence. For each: say <b>what we see</b>, then <b>why it means plates move</b>. There are eight to pick from.",
      "<b>Magnetic stripes</b> (the 'smoking gun'): lava at a ridge cools and locks in the direction of Earth's magnetic field. The field <b>flips</b> every so often, so the seafloor gets 'zebra stripes' that are <b>parallel to the ridge and mirror-image on both sides</b>: proof of <b>seafloor spreading</b>, like two conveyor belts.",
      "<b>Paleomagnetism</b>: old rocks hold a 'frozen compass'. If it doesn't line up with Earth's field where the rock sits today, the rock <b>formed somewhere else</b> (at a different latitude). Dating the rocks lets us rewind continents back to <b>Pangaea</b>.",
      "<b>Age, depth and sediment of the seafloor</b>: seafloor is <b>youngest, shallowest and has the least mud</b> at ridges, and gets <b>older, deeper and muddier</b> toward trenches. It's born at ridges, cools, gets denser and sinks lower as it moves away.",
      "<b>Earthquakes and volcanoes</b> line up along plate boundaries; <b>deep earthquakes</b> (down to almost 700 km) only happen inside cold <b>sinking slabs</b>, direct proof of subduction.",
      "Also: continents fit like <b>puzzle pieces</b> (best at the 1,800 m depth line), <b>hotspot tracks</b> (Hawaii's island chain gets older as the plate slides over a fixed plume), and <b>GPS</b> satellites measure plates moving centimeters per year right now."],
     ask:"Name and briefly describe two different lines of evidence in support of plate tectonic theory.",
     must:["Seafloor magnetic stripes: lavas at ridges record Earth's field as they cool; reversals create stripes parallel to and symmetric about the ridge, showing new seafloor forms at ridges and spreads away (seafloor spreading)",
      "Paleomagnetism: a rock's frozen magnetization that is misaligned with Earth's field where it sits today shows it formed at a different latitude, so continents have moved (e.g., Pangaea reconstructions)",
      "Age, depth and sediment of ocean basins: seafloor is youngest, shallowest and has the thinnest sediment at ridges, and is older, deeper and has thicker sediment toward trenches, because plate forms at ridges, cools, densifies and sinks lower as it moves away",
      "Earthquakes and volcanoes are concentrated along plate boundaries; deep earthquakes (to ~700 km) occur within sinking slabs, which is direct evidence for subduction",
      "Others: fit of continents (at the ~1,800 m depth contour), age-progressive hotspot tracks (e.g., Hawaii), and direct satellite (GPS) measurements of plate motion"],
     model:"(1) Magnetic stripes on the seafloor: as lava erupts at a mid-ocean ridge and cools, magnetic minerals lock in the direction of Earth's magnetic field. The field reverses every so often, so the new seafloor records alternating normal and reversed bands that run parallel to the ridge and are symmetric on both sides and match the known sequence of reversals. This pattern only makes sense if new seafloor is continuously created at the ridge and carried away on both sides like two conveyor belts, i.e., seafloor spreading. (2) Age, depth and sediment of ocean basins: seafloor is youngest at the ridges and gets older away from them (no older than ~200 million years); it also gets deeper and accumulates thicker sediment away from the ridge. This is because new plate forms at the ridge, then cools and becomes denser as it moves away, sinking lower into the mantle, while having more time to collect sediment, before it is recycled at subduction zones. Other valid lines of evidence: paleomagnetism (rocks whose frozen magnetization doesn't match today's field formed at another latitude, so continents moved), the fit of continents at the ~1,800 m depth contour, hotspot tracks whose volcanoes get older in the direction of plate motion, the concentration of earthquakes and volcanoes along plate boundaries, deep earthquakes (to ~700 km) within subducting slabs, and direct GPS measurements of plate motion."},

    {id:"bndquakes",u:"2",title:"Earthquake size at each plate boundary",
     teach:["Rule: an earthquake is <b>bigger</b> when the rock can store <b>more stress</b> before it snaps. That depends on three things: <b>how big the stuck contact area is</b>, <b>how cold/thick the plate is</b>, and whether the rock is being <b>pulled apart or squeezed</b>.",
      "Rocks are <b>weak in tension</b> (pulling apart) and <b>strong in compression</b> (squeezing), like a stick of chalk.",
      "<b>Divergent = SMALL</b>: the plate is <b>hot and thin</b> (it was just born), so the stuck contact area is <b>small</b>; and the rocks are in <b>tension</b>, so they break easily before much stress builds up. Small, non-threatening quakes.",
      "<b>Transform = MEDIUM</b>: <b>in-between</b> temperature and thickness, a <b>modest</b> contact area, and rocks being <b>sheared</b> (not pulled, not squeezed). Large quakes are possible (San Andreas), but not the very largest.",
      "<b>Convergent = BIGGEST</b>: old plate is <b>cold and thick</b>, the sloping contact between the plates is <b>huge</b>, and the rocks are in <b>compression</b>, so a giant amount of stress builds before it breaks: magnitude 9+.",
      "<b>Subduction zones</b> (ocean–ocean and ocean–continent) are the <b>most dangerous</b> of all. Most are around the Pacific."],
     ask:"For each of the three types of plate boundaries (divergent, convergent, and transform), are earthquakes at that plate boundary typically big, medium, or small? Explain why for each type.",
     must:["Earthquake size depends on how much stress can build up before the rock breaks: larger frictional contact area, colder/thicker plates and compression allow more stress → bigger earthquakes",
      "Divergent → SMALL: plate is hot and thin (small frictional contact area) and in tension (rocks are weak in tension), so it fails before much stress builds",
      "Transform → MEDIUM: intermediate temperature and thickness, modest frictional contact, rocks in shear (neither tension nor compression) → can be large, but not the very largest",
      "Convergent → LARGEST: old, cold, thick plates with a large frictional contact area, in compression (rocks are strong) → huge stress stored → largest earthquakes (M9+); subduction zones are the most dangerous"],
     model:"Earthquake size depends on how much stress can build up on a fault before the rock breaks, which depends on the area of frictional contact, the temperature and thickness of the plate, and whether the rocks are in tension or compression (rocks are weak in tension and strong in compression). Divergent boundaries have SMALL earthquakes: the young plate is hot and thin, so the area of frictional contact is small, and the rocks are under tension, so they break easily before much stress accumulates; earthquakes there are generally small and non-threatening. Transform boundaries have MEDIUM earthquakes: the lithosphere is of intermediate temperature and thickness with a modest frictional contact, and the rocks are sheared (neither tension nor compression), so stress builds to intermediate levels; large earthquakes can occur (e.g., the San Andreas), but not the very largest. Convergent boundaries have the LARGEST earthquakes: the subducting plate is old, cold and thick, the frictional contact between the plates is very large, and the rocks are in compression, where they are strong, so an enormous amount of stress can build up before failure, producing the largest earthquakes on Earth (M9+). Subduction zones (ocean–ocean and ocean–continent) are therefore the most dangerous boundaries."},

    {id:"viscosity",u:"3",title:"Viscosity: resistance to flow",
     teach:["<b>Viscosity</b> = how much a fluid <b>resists flowing</b>. Its 'thickness' or 'stickiness'. Water: low. Honey: high. It's a property of the material.",
      "Units: <b>pascal-seconds (Pa·s)</b>. From the two-plate experiment (slide a top plate over a layer of fluid): F = μ·A·u/y, so μ = (F/A)·(y/u) → N/m² × s = <b>Pa·s</b>.",
      "Some values: air 2×10⁻⁵, water 10⁻³, motor oil 0.3, corn syrup 1, molasses 5, peanut butter 250, <b>Silly Putty 10⁵</b>, <b>mantle about 10²¹ Pa·s</b>.",
      "Class demo: drop river rocks into <b>water</b> and <b>corn syrup</b>. The rock zooms through water and crawls through syrup (and would fall fastest through air).",
      "Why: two forces fight. <b>Gravity</b> pulls the denser rock down. <b>Viscous drag</b> from the fluid pushes back, and it's bigger in a stickier fluid. The rock quickly hits a <b>terminal velocity</b> where they balance, and in a high-viscosity fluid that balance happens at a much <b>slower</b> speed.",
      "It still sinks eventually if it's denser. Same for a cold, dense slab in the mantle: it sinks only about 10 cm per year (HW2), because the mantle is so viscous."],
     ask:"What is viscosity, and what are its units? Why does a rock (or anything else) sink more slowly through a high-viscosity fluid than through a low-viscosity one?",
     must:["Viscosity is a fluid's resistance to flow (its 'thickness' or 'stickiness'); it is a material property",
      "Units: pascal-seconds (Pa·s), i.e., N·s/m²",
      "A sinking rock feels two forces: gravity pulling the denser rock down and viscous drag from the fluid resisting its motion; drag is larger in a higher-viscosity fluid",
      "The rock reaches a terminal velocity where drag balances gravity; in a high-viscosity fluid this happens at a much lower speed, so it sinks slowly (but still sinks if it is denser)"],
     model:"Viscosity is a fluid's resistance to flow, informally its thickness or stickiness; it is a material property. It is measured by shearing a fluid layer between two plates: the force needed is F = μ·A·u/y, so μ = (F/A)(y/u), and its units are pascal-seconds (Pa·s = N·s/m²). For reference, water is ~10⁻³ Pa·s, corn syrup ~1 Pa·s, Silly Putty ~10⁵ Pa·s and the mantle ~10²¹ Pa·s. A rock dropped into a fluid feels two forces: gravity pulls it down (because it is denser than the fluid), and the viscous drag of the surrounding fluid resists its motion, with a larger drag in a more viscous fluid. The rock quickly reaches a terminal velocity at which the drag balances gravity; in a high-viscosity fluid such as corn syrup that balance is reached at a much lower speed than in water, so the rock sinks more slowly. It still sinks eventually as long as it is denser, just as a cold, dense slab sinks through the very viscous mantle at only ~10 cm/yr."},

    {id:"convection2",u:"3",title:"Mantle convection and why the plates move",
     teach:["<b>Convection</b> = <b>hot stuff rises, cold stuff falls</b>. Heat something and it expands, gets <b>less dense</b> and floats up. Cool it and it gets <b>denser</b> and sinks. All because of <b>gravity</b>.",
      "The mantle is <b>heated from below</b> by the hot core (Earth's inside heat is about half from <b>radioactive decay</b> and half <b>primordial heat</b> left from Earth's formation) and <b>cooled from above</b> at the surface.",
      "<b>Lava lamp</b>: the bulb heats the wax at the bottom, it gets less dense and rises; at the top it cools, gets denser and sinks. Round and round. The mantle does the same, just with <b>solid rock</b>, at about 1–10 cm/yr.",
      "<b>Downwellings</b> are cold, dense <b>subducting slabs</b>. <b>Upwellings</b> are hot <b>mantle plumes</b> rising from deep down (one feeds Hawaii).",
      "<b>Why plates move</b>: the plates ARE the cold top layer. An old ocean plate cools, gets dense and <b>sinks at a subduction zone</b>, and the slab <b>pulls the rest of the plate</b> behind it. That pull is what opens up the ridges.",
      "Mantle viscosity is huge (10²¹ Pa·s), which fights convection. It convects anyway because the <b>temperature difference</b> (thousands of degrees at the bottom vs cold at the top) and the <b>size</b> of the mantle are so large."],
     ask:"Describe the concept of mantle convection and its relationship to plate tectonics. In your answer, be sure to describe (1) what causes or drives convection, and (2) why the tectonic plates move (in other words, what happens in the mantle to make tectonic plates move?).",
     must:["The mantle is solid rock that flows slowly; it is heated from below (heat from the core; Earth's interior heat from radioactive decay + primordial heat) and cooled from above at the surface",
      "Hot rock expands, becomes less dense (buoyant) and rises; cold rock is denser and sinks under gravity, setting up convection cells (lava lamp)",
      "Plate tectonics is the surface manifestation of mantle convection: the plates are the cold top boundary layer, slabs are the downwellings and plumes the upwellings",
      "Plates move because old oceanic lithosphere cools, becomes dense and sinks into the mantle at subduction zones under gravity, pulling the rest of the plate behind it; plates are pulled apart at ridges, where new plate forms",
      "The mantle convects despite its very high viscosity (~10²¹ Pa·s) because the large temperature difference and size of the mantle overcome it; flow is ~1–10 cm/yr"],
     model:"Mantle convection is the slow, solid-state flow of the mantle that carries Earth's interior heat to the surface. (1) What drives it: the mantle is heated from below by the hot core (Earth's internal heat comes roughly half from radioactive decay and half from primordial heat left over from Earth's formation) and cooled from above at the cold surface. Hot rock near the bottom expands, becomes less dense (buoyant) and rises, while cold rock near the top becomes denser and sinks under gravity, setting up convection cells, just like the wax in a lava lamp heated by the bulb at its base. Even though the mantle is solid with a very high viscosity (~10²¹ Pa·s), it convects because the temperature difference between its base and top and its size are so large; it flows at ~1–10 cm/yr. (2) Why the plates move: plate tectonics is the surface manifestation of mantle convection. The plates are the cold top boundary layer of the convecting mantle. Oceanic lithosphere forms at mid-ocean ridges, then cools, thickens and becomes denser as it moves away; when it is old, cold and dense enough it sinks back into the mantle at a subduction zone (the cold downwelling of convection), and this sinking slab pulls the rest of the plate along behind it. That pull drives plate motion and pulls plates apart at ridges, where mantle rises to fill the gap; hot upwelling plumes form the other side of the convection system."},

    {id:"putty",u:"3",title:"Silly Putty and mantle rheology",
     teach:["<b>Rheology</b> = how a material <b>deforms</b> (changes shape). Silly Putty is a great stand-in for the mantle: it's a <b>solid</b> that can still flow.",
      "<b>1. Viscous</b>: pull the putty <b>slowly</b> and it stretches and flows like taffy, and it does <b>not</b> spring back. In the Earth: the solid mantle <b>flowing</b> in <b>mantle convection</b> (and post-glacial rebound).",
      "<b>2. Brittle</b>: <b>yank</b> it <b>fast</b> and it <b>snaps</b>. In the Earth: the cold, stiff <b>lithosphere breaking</b> along faults in <b>earthquakes</b>.",
      "<b>3. Elastic</b>: roll it into a ball and <b>bounce</b> it. It squishes, then <b>springs back</b> to its shape, like a rubber band. In the Earth: <b>seismic waves</b> are elastic waves; rock squeezes and springs back as they pass.",
      "What decides which one? In putty: <b>how fast</b> you deform it (the <b>strain rate</b>). Slow = flows; fast = snaps; super fast = bounces.",
      "In the Earth, <b>temperature</b> matters even more: 'slow as molasses in winter.' Cold rock is stiff and breaks; hot rock flows. This <b>temperature-dependent viscosity</b> is why we have <b>plates</b>: cold lithosphere on top, flowing mantle below."],
     ask:"In class, we used Silly Putty as an analogy for three different ways that the mantle can deform. Describe each type of deformation, how you can demonstrate it using Silly Putty, and how it relates to how rocks behave in the Earth.",
     must:["Viscous deformation: pull the putty slowly and it flows/stretches permanently (no spring-back) → the solid mantle flowing in mantle convection (and post-glacial rebound)",
      "Brittle deformation: yank it quickly and it snaps/breaks → the cold, stiff lithosphere breaking along faults in earthquakes",
      "Elastic deformation: bounce a ball of putty; it deforms and springs back to its original shape → seismic waves are elastic waves traveling through rock",
      "Which behavior occurs depends on the strain (deformation) rate: slow → viscous; fast → brittle/elastic",
      "In the Earth, temperature also controls rheology (temperature-dependent viscosity): cold near-surface rock is stiff and breaks (plates), hot deeper mantle flows"],
     model:"Rheology describes how materials deform, and Silly Putty, like the mantle, is a solid that can deform in three ways. (1) Viscous deformation: if you pull the putty slowly, it stretches and flows like taffy and does not spring back. This is how the solid mantle behaves over long timescales: it flows slowly in mantle convection (and in post-glacial rebound). (2) Brittle deformation: if you yank the putty apart quickly, it snaps. This is how the cold, stiff lithosphere behaves when stress builds on a fault: it breaks, producing earthquakes. (3) Elastic deformation: if you roll the putty into a ball and bounce it, it squeezes on impact and springs back to its original shape, storing and returning energy like a rubber band. Rocks deform elastically when seismic waves pass through them, since seismic waves are elastic waves. Which behavior you get depends on the deformation (strain) rate: slow deformation gives viscous flow, fast deformation gives brittle failure, and very rapid, short-lived deformation gives an elastic response. In the Earth, temperature is an even more important control (temperature-dependent viscosity, 'slow as molasses in winter'): cold rock near the surface is stiff and breaks, while hot rock deeper down flows, which is why we have rigid plates over a convecting mantle."}
  ];
  NEW.forEach((c) => { if (!W.CONCEPTS.some((x) => x.id === c.id)) W.CONCEPTS.push(c); });

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    mantleflow: {
      start: "If the mantle is solid rock, what observation would prove it can still move?",
      steps: [
        { q: "Is the mantle liquid?", a: "No! It's about 2,900 km of solid rock. But over millions of years it flows like a super-thick fluid, about 1–10 cm a year.", rubric: 1 },
        { q: "How do continents and mountains show the mantle can flow?", a: "Isostasy: light crust 'floats' on denser mantle, and mountains have deep roots. The crust can only sink in and balance if the mantle moves out of the way.", rubric: 2 },
        { q: "What happened to Scandinavia after the last ice age?", a: "A kilometer or two of ice had pushed the land down. When it melted, the land started rising slowly, and it's still rising today (GPS shows it), like memory foam.", rubric: 3 },
        { q: "What does that rebound tell us that isostasy doesn't?", a: "HOW EASILY the mantle flows: the rebound speed gives its viscosity (about 10²¹ Pa·s).", rubric: 3 },
        { q: "So how does this connect to plates?", a: "The flowing mantle convects, and plate tectonics is the surface manifestation of that convection: plates are its cold top layer.", rubric: 4 }
      ],
      chain: "solid mantle flows slowly (1–10 cm/yr) → isostasy shows it CAN flow → post-glacial rebound shows HOW EASILY (viscosity) → it convects → plates = surface manifestation of mantle convection",
      trap: "Writing that the mantle is liquid or molten. It's solid rock that flows very slowly; melt forms only in a few places under volcanoes.",
      check: "Did I say 'solid but flows', name BOTH isostasy and post-glacial rebound, and link convection to plate tectonics?"
    },
    isostasy: {
      start: "What are the densities of ice and water, and are they close or far apart?",
      steps: [
        { q: "Why does an iceberg float at all?", a: "Ice (about 920 kg/m³) is a little less dense than water (1,000 kg/m³).", rubric: 1 },
        { q: "The iceberg isn't moving. What does that tell you about the forces?", a: "They balance (F = ma with a = 0). The part above water pulls down with its weight; the submerged part, lighter than the water it pushed aside, gets pushed up.", rubric: 2 },
        { q: "Why does almost all of it have to be under water?", a: "Ice is only slightly lighter than water, so each bit underwater gives only a tiny upward push. It needs a lot of volume underwater to hold up the whole berg.", rubric: 3 },
        { q: "What's the quick ratio?", a: "Fraction below = ρ_ice ÷ ρ_water = 920 ÷ 1000 ≈ 0.92, so about 92% below, 8% above (the '90/10' rule).", rubric: 3 },
        { q: "How does that apply to continents?", a: "Crust (~2,700) floats on denser mantle (~3,300), so tall mountains need deep light roots; this only works because the mantle can flow.", rubric: 4 }
      ],
      chain: "ice slightly less dense than water → floats → forces balance (weight down = buoyant push up) → small density difference → must sink most of its volume → fraction below = ρ_ice/ρ_water ≈ 0.92; same for crust on mantle → mountain roots",
      trap: "Saying the iceberg floats because it is 'light' and leaving out the density ratio, or flipping it (90% above). Most of it is BELOW because ice is only a little less dense than water.",
      check: "Did I give both densities, say the forces balance, give fraction below = ρ_ice/ρ_water, and connect to continents?"
    },
    lithoplates: {
      start: "Which layer is cold and stiff, and which is warm and weak?",
      steps: [
        { q: "What is the lithosphere?", a: "The crust plus the top of the mantle. It's cold, so it's stiff and strong and doesn't flow. It's broken into plates.", rubric: 1 },
        { q: "What's under it?", a: "The asthenosphere: still solid mantle, but warmer and weaker, so it flows.", rubric: 2 },
        { q: "Where is a new ocean plate born?", a: "At a spreading center (mid-ocean ridge): plates move apart, mantle rises to fill the gap, partly melts, and the melt freezes into new oceanic crust.", rubric: 3 },
        { q: "What happens to the plate as it gets older?", a: "It moves away from the ridge, cools, thickens and gets denser, so it sits lower.", rubric: 4 },
        { q: "How does it die?", a: "When it's old, cold and dense enough, it sinks into the mantle at a subduction zone and gets recycled; the sinking slab pulls the plate along.", rubric: 4 }
      ],
      chain: "ridge: plates pull apart → mantle rises, partly melts → new oceanic crust → plate moves away, cools, thickens, densifies → old/cold/dense → sinks at subduction zone (recycled) → slab pulls plate",
      trap: "Saying the lithosphere is just the crust. It's the crust PLUS the cold top of the mantle. And the asthenosphere is solid, not liquid.",
      check: "Did I define both layers by temperature/strength and describe birth at ridges and death at subduction zones?"
    },
    boundaries: {
      start: "Are the plates moving apart, together, or past each other?",
      steps: [
        { q: "What happens at a divergent boundary?", a: "Plates move apart; new plate is made at a mid-ocean ridge (spreading center). Rocks are in tension.", rubric: 1 },
        { q: "What happens at a convergent boundary?", a: "Plates move together under compression; plate gets destroyed where one sinks at a subduction zone.", rubric: 2 },
        { q: "Ocean meets ocean, or ocean meets continent: who sinks?", a: "Ocean–ocean: the older, denser plate. Ocean–continent: the ocean plate, because continents are too buoyant.", rubric: 3 },
        { q: "And continent meets continent?", a: "Neither can sink (both too buoyant), so they crash and crumple into mountains, like the Himalaya.", rubric: 3 },
        { q: "What about plates sliding sideways?", a: "Transform (strike-slip) boundary: plates grind past each other in shear; no plate made or destroyed (San Andreas).", rubric: 4 }
      ],
      chain: "apart → divergent (ridge, new plate, tension); together → convergent (compression: ocean–ocean & ocean–continent subduct, continent–continent collides → mountains); past → transform (shear, San Andreas)",
      trap: "Saying continents subduct, or that continent–continent collisions have subduction. Continental crust is too buoyant to sink; it crumples into mountains.",
      check: "Did I describe all three types AND all three convergent sub-types, with who sinks and why?"
    },
    ptevidence: {
      start: "What's the observation, and why can only moving plates explain it?",
      steps: [
        { q: "What do the magnetic stripes on the seafloor look like?", a: "Bands of normal and reversed magnetized rock, parallel to the ridge and mirror-image on both sides.", rubric: 1 },
        { q: "Why does that prove seafloor spreading?", a: "Lava at the ridge records the magnetic field as it cools; the field flips; the rock moves away on both sides like conveyor belts, so each flip leaves a matching pair of stripes.", rubric: 1 },
        { q: "How do old rocks tell us continents moved?", a: "Paleomagnetism: a rock's frozen field that doesn't match today's field means it formed at another latitude, so its continent moved.", rubric: 2 },
        { q: "How do seafloor age, depth and sediment change away from a ridge?", a: "Older, deeper and more sediment, because the plate is born at the ridge, cools and gets denser (sits lower) and collects mud over time.", rubric: 3 },
        { q: "What do earthquakes tell us?", a: "They line up along plate boundaries, and deep ones (to ~700 km) happen only inside sinking slabs: direct evidence of subduction.", rubric: 4 }
      ],
      chain: "pick two → for each: what we observe (stripes, frozen compasses, age/depth/sediment, quakes/deep quakes, fit, hotspot tracks, GPS) → why only moving plates explain it",
      trap: "Just listing names ('magnetic stripes, Pangaea') with no explanation. Each line needs WHAT we see and WHY it means plates move.",
      check: "Did I give exactly two (or more), each with an observation AND an explanation of why it supports plate tectonics?"
    },
    bndquakes: {
      start: "How much stress can the rock store before it breaks?",
      steps: [
        { q: "What makes a big earthquake possible?", a: "Lots of stored stress before the rock breaks: a big stuck (frictional) contact area, cold thick plates, and compression.", rubric: 1 },
        { q: "Divergent: big, medium or small, and why?", a: "Small. The plate is hot and thin, so the contact area is small, and the rock is in tension, where it's weak, so it breaks before much stress builds.", rubric: 2 },
        { q: "Transform: big, medium or small, and why?", a: "Medium. In-between temperature and thickness, modest contact area, and rock being sheared (not pulled, not squeezed). Large quakes, but not the very largest.", rubric: 3 },
        { q: "Convergent: big, medium or small, and why?", a: "Biggest. Old, cold, thick plates with a huge contact area, in compression where rock is strong, so it stores enormous stress: M9+.", rubric: 4 },
        { q: "Which boundaries are the most dangerous of all?", a: "Subduction zones (ocean–ocean and ocean–continent convergent boundaries).", rubric: 4 }
      ],
      chain: "stored stress sets size → divergent: hot, thin, small contact, tension (weak) → SMALL; transform: medium thickness, modest contact, shear → MEDIUM; convergent: cold, thick, huge contact, compression (strong) → LARGEST (M9+), subduction zones worst",
      trap: "Saying transform faults make the biggest earthquakes (because the San Andreas is famous). The biggest are at subduction zones; transforms are in the middle.",
      check: "Did I give a size AND a 'why' (temperature/thickness, contact area, tension vs compression) for all three?"
    },
    viscosity: {
      start: "What is pushing the rock down, and what is holding it back?",
      steps: [
        { q: "What is viscosity in plain words?", a: "A fluid's resistance to flow: how thick or sticky it is. Water is low, corn syrup is high.", rubric: 1 },
        { q: "What are its units?", a: "Pascal-seconds (Pa·s), which is N/m² × s, from F = μ·A·u/y.", rubric: 2 },
        { q: "What forces act on a rock sinking in a fluid?", a: "Gravity pulls the denser rock down; viscous drag from the fluid pushes back, and drag is bigger in a stickier fluid.", rubric: 3 },
        { q: "Why does the rock stop speeding up?", a: "It reaches terminal velocity, where drag exactly balances gravity.", rubric: 4 },
        { q: "So why is it slower in syrup?", a: "In a high-viscosity fluid, drag balances gravity at a much lower speed. It still sinks if it's denser, just slowly, like a cold slab in the mantle (~10 cm/yr).", rubric: 4 }
      ],
      chain: "viscosity = resistance to flow (Pa·s) → rock: gravity down vs viscous drag up → drag grows with viscosity → terminal velocity where they balance → higher viscosity = slower terminal speed",
      trap: "Saying the rock sinks slower because the syrup is 'denser'. The key is viscosity (drag), not density; the rock still sinks because it is denser than the fluid.",
      check: "Did I define viscosity, give Pa·s, and explain the force balance (gravity vs viscous drag → terminal velocity)?"
    },
    convection2: {
      start: "Where is the mantle heated, where is it cooled, and what does gravity do to hot vs cold rock?",
      steps: [
        { q: "What heats the mantle, and where does it cool?", a: "Heat from below (from the core; Earth's inside heat is about half radioactive decay, half primordial heat). It cools at the top, near the surface.", rubric: 1 },
        { q: "What does heating and cooling do to the rock?", a: "Hot rock expands, gets less dense and rises; cold rock gets denser and sinks because of gravity. That's convection, like a lava lamp.", rubric: 2 },
        { q: "How are the plates part of this?", a: "The plates are the cold top boundary layer. Plate tectonics is the surface manifestation of mantle convection: slabs are the downwellings, plumes the upwellings.", rubric: 3 },
        { q: "So what actually makes a plate move?", a: "Old ocean plate cools, gets dense and sinks at a subduction zone; the sinking slab pulls the rest of the plate behind it. That pulls plates apart at ridges.", rubric: 4 },
        { q: "The mantle is 10²¹ Pa·s. Why does it still convect?", a: "The temperature difference (thousands of degrees at the bottom vs cold surface) and the size of the mantle are big enough to win. It moves 1–10 cm/yr.", rubric: 5 }
      ],
      chain: "heat from below (core: radioactive decay + primordial) + cooling from above → hot rock less dense rises, cold rock dense sinks (gravity) → convection cells (lava lamp) → plates = cold top layer → old plate sinks at subduction zone and pulls plate → plates move",
      trap: "Saying plates are pushed by magma from the ridge, or that they ride on liquid magma. Ridges are passive; the cold sinking slab pulls the plate, and the mantle is solid.",
      check: "Did I answer BOTH parts: (1) what drives convection (heat below, cold above, density + gravity) and (2) why plates move (sinking slab pulls plate)?"
    },
    putty: {
      start: "How fast are you pulling, and how hot is the rock?",
      steps: [
        { q: "What happens when you pull the putty slowly?", a: "It stretches and flows like taffy and doesn't spring back: viscous deformation, like the solid mantle flowing in convection.", rubric: 1 },
        { q: "What happens when you yank it fast?", a: "It snaps: brittle deformation, like the cold lithosphere breaking along faults in earthquakes.", rubric: 2 },
        { q: "What happens when you bounce a ball of it?", a: "It squishes and springs back: elastic deformation, like rock squeezing and springing back as seismic waves (elastic waves) pass.", rubric: 3 },
        { q: "What decides which one you get with putty?", a: "How fast you deform it, the strain rate: slow = viscous, fast = brittle, very fast = elastic.", rubric: 4 },
        { q: "What matters even more inside the Earth?", a: "Temperature: cold rock is stiff and breaks, hot rock flows ('slow as molasses in winter'). That's why cold plates sit on a flowing mantle.", rubric: 5 }
      ],
      chain: "slow pull → flows (viscous) = mantle convection; fast yank → snaps (brittle) = lithosphere earthquakes; bounce → springs back (elastic) = seismic waves; controlled by strain rate + temperature",
      trap: "Mixing up brittle and elastic, or forgetting the Earth connection. Each type needs three parts: what it is, the putty demo, and what rock does in the Earth.",
      check: "For all three: did I give the deformation, the putty demo, and the Earth example? Did I mention strain rate and temperature?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    mantleflow: {
      ten: "Solid mantle flows slowly; isostasy and rebound prove it.",
      hook: "'Float and Foam': continents FLOAT (isostasy: it can flow) and the land rises like memory FOAM (rebound: how easily it flows).",
      picture: "A giant memory-foam mattress with an ice-cube-shaped dent in it where Scandinavia sat; the dent is slowly puffing back up 20,000 years later.",
      link: "Like Silly Putty: solid in your hand, but it flows if you give it time."
    },
    isostasy: {
      ten: "Ice almost as dense as water, so ~90% hides below.",
      hook: "'92 over 100': fraction below = 920 ÷ 1000 = 0.92. Close densities = deep floaters; very different densities (beach ball) = high floaters.",
      picture: "An iceberg as a shy turtle with only its head (8%) above the water, and a mountain range with a huge hidden root poking down into the mantle.",
      link: "Same physics later: older seafloor is denser and sits lower, and hotspot islands with thick crust stick up above the sea."
    },
    lithoplates: {
      ten: "Cold stiff lithosphere plates: born at ridges, die at trenches.",
      hook: "'Born, Cool, Sink': plates are Born at ridges, Cool and thicken as they travel, and Sink at subduction zones.",
      picture: "A conveyor belt of cold crackers (lithosphere) floating on warm pudding (asthenosphere): new crackers baked at the ridge, old soggy ones sliding back into the pudding at the trench.",
      link: "The cold, stiff lithosphere is exactly the 'brittle' Silly Putty: cold rock breaks instead of flowing."
    },
    boundaries: {
      ten: "Apart, together, past: divergent, convergent, transform.",
      hook: "'D-C-T: Divorce, Crash, Tiptoe past.' Divergent plates divorce, convergent plates crash, transform plates tiptoe past each other.",
      picture: "Two people on ice skates: pushing apart (divergent), colliding with one sliding under the other (convergent), or sliding past shoulder to shoulder (transform).",
      link: "Each boundary has its own earthquakes (small, biggest, medium) and its own volcanoes; this sets up the earthquake and volcano units."
    },
    ptevidence: {
      ten: "Stripes, frozen compasses, aging seafloor, quakes, fit, hotspots, GPS.",
      hook: "'Some People Ask How Deep Earthquakes Go Sometimes': Shapes, Paleomag, Age/depth/sediment, Hotspots, Deep quakes, Earthquake/volcano map, GPS, Stripes.",
      picture: "A zebra lying with its spine on the mid-ocean ridge: its stripes match perfectly on both sides.",
      link: "Magnetic stripes and paleomagnetism are the same trick (rocks as frozen compasses), used two ways."
    },
    bndquakes: {
      ten: "Divergent small, transform medium, convergent (subduction) biggest.",
      hook: "'Small, Medium, Large = Divergent, Transform, Convergent' — think coffee sizes. Why: Hot-thin-pulled = small; Cold-thick-squeezed = large.",
      picture: "Chalk: pull it apart (tension) and it snaps easily; try to squash it (compression) and it holds a lot before breaking. A big squashed slab stores the most.",
      link: "This is elastic rebound in the earthquake unit: more stored strain = bigger earthquake."
    },
    viscosity: {
      ten: "Viscosity resists flow; Pa·s; stickier fluid = slower sinking.",
      hook: "'Pass the Syrup Slowly': Pa·s are the units; syrup is sticky; rocks sink slowly through it.",
      picture: "Two tubes side by side: a pebble zipping through water, and the same pebble crawling through corn syrup.",
      link: "Same force balance as the sinking slab in HW2: gravity vs viscous drag → terminal velocity (~10 cm/yr in the mantle)."
    },
    convection2: {
      ten: "Heat below, cold above: hot rises, cold sinks, slabs pull plates.",
      hook: "'Lava lamp with a lid that sinks': the cold lid (plate) dives at subduction zones and drags itself along.",
      picture: "A lava lamp whose top blob is a stiff cracker; it cools, gets heavy, and its edge slides down into the lamp, dragging the whole cracker across the top.",
      link: "Same physics as the atmosphere: hot air rises, cold air sinks (Hadley cells, thunderstorms)."
    },
    putty: {
      ten: "Slow pull flows, fast yank snaps, bounce springs back.",
      hook: "'Very Busy Elves': Viscous (slow pull) = mantle convection; Brittle (fast yank) = earthquakes; Elastic (bounce) = seismic waves.",
      picture: "Putty three ways: a long droopy taffy strand, a clean snap in two pieces, and a ball bouncing off the desk.",
      link: "Temperature control is why we have plates, and elastic behavior is why seismic waves travel through rock."
    }
  });

  /* ================= EASY ================= */
  Object.assign(W.EASY, {
    mantleflow: {
      big: "The mantle is solid rock, but over millions of years it slowly flows and churns.",
      story: [
        "Under the thin crust is the mantle, a giant layer of solid rock.",
        "It's so hot and so big that it can creep along very slowly, about as fast as your fingernails grow.",
        "We know because continents float on it like wood on water, which only works if rock can move aside.",
        "We also know because land squished by giant ice sheets is still popping back up, like memory foam.",
        "This slow churning of the mantle is what moves the plates on Earth's surface."
      ],
      memory: "Float and Foam: floating continents show it CAN flow; foam-like rebound shows HOW EASILY it flows.",
      exam: [
        "The mantle is solid rock, not liquid, but flows very slowly (~1–10 cm/yr) over geologic time.",
        "Isostasy: less-dense continents and mountain roots 'float' in denser mantle, which requires the mantle to flow.",
        "Post-glacial rebound: land depressed by ice-age ice sheets is still rising; the rate gives mantle viscosity.",
        "Plate tectonics is the surface manifestation of mantle convection; plates are its cold top layer."
      ],
      trap: "The mantle is NOT liquid or molten; it is solid rock that flows very slowly."
    },
    isostasy: {
      big: "Ice is almost as heavy as water, so most of an iceberg must hide underwater.",
      story: [
        "Ice is just a tiny bit lighter than the same amount of water.",
        "When an iceberg floats, the water pushes up on the part underwater.",
        "Because ice is almost as heavy as water, each underwater piece only gets a tiny push.",
        "So the iceberg sinks until almost all of it, about 9 out of 10 parts, is underwater.",
        "Continents float on the heavier mantle the same way, so mountains have deep roots."
      ],
      memory: "92 over 100: ice 920, water 1000, so about 92% hides below.",
      exam: [
        "Ice (~920 kg/m³) is slightly less dense than water (~1,000 kg/m³), so it floats.",
        "Not accelerating, so forces balance: weight above water down, buoyant push on less-dense submerged part up.",
        "Densities are close, so most volume must submerge: fraction below = ρ_ice/ρ_water ≈ 0.92 (~90%).",
        "Isostasy: crust (~2,700 kg/m³) floats on denser mantle (~3,300 kg/m³); mountains have deep crustal roots."
      ],
      trap: "Most of the iceberg is BELOW the water, not above; the fraction below equals the density ratio."
    },
    lithoplates: {
      big: "Earth's cold, stiff skin is cracked into plates that are born at ridges and sink at trenches.",
      story: [
        "The top layer, the crust plus the cold top of the mantle, is stiff like a cracker. That's the lithosphere.",
        "Under it is warmer, softer mantle that can flow, the asthenosphere.",
        "At ocean ridges, plates pull apart and new ocean floor is made from melted mantle.",
        "As the new plate travels away, it cools down, gets thicker and heavier.",
        "When it's old and heavy enough, it sinks back into the mantle, pulling the rest of the plate along."
      ],
      memory: "Born, Cool, Sink: born at ridges, cools as it travels, sinks at subduction zones.",
      exam: [
        "Lithosphere = crust + uppermost mantle; cold, so stiff and strong; broken into plates by plate boundaries.",
        "Asthenosphere: underlying solid mantle that is warmer, weaker and able to flow.",
        "New oceanic plate forms at spreading centers: plates separate, mantle rises, partially melts, makes new crust.",
        "Plate cools, thickens, densifies; old cold plate sinks at subduction zones, is recycled, and the slab pulls the plate."
      ],
      trap: "The lithosphere is not just the crust; it is crust plus the cold top of the mantle."
    },
    boundaries: {
      big: "Plates can move apart, crash together, or slide past each other.",
      story: [
        "Where plates pull apart, hot rock comes up and makes new sea floor. That's divergent.",
        "Where plates crash, one usually dives under the other. That's convergent.",
        "If an ocean plate meets a continent, the ocean plate dives, because continents are too light to sink.",
        "If two continents crash, neither sinks, so they crumple into giant mountains like the Himalayas.",
        "Where plates slide sideways past each other, like at the San Andreas Fault, that's transform."
      ],
      memory: "Divorce, Crash, Tiptoe: divergent split, convergent crash, transform tiptoe past.",
      exam: [
        "Divergent: plates move apart; new oceanic plate created at mid-ocean ridges (spreading centers); tension.",
        "Convergent: plates move together (compression); plate destroyed by subduction.",
        "Ocean–ocean: older, denser plate subducts. Ocean–continent: oceanic plate subducts. Continent–continent: neither subducts; collision builds mountains (Himalaya).",
        "Transform: plates slide horizontally past each other (strike-slip, shear); plate neither created nor destroyed (San Andreas)."
      ],
      trap: "Continents don't subduct; in continent–continent collisions both are too buoyant, so they crumple into mountains."
    },
    ptevidence: {
      big: "Rocks, seafloor, earthquakes and satellites all show the plates really move.",
      story: [
        "Lava at ocean ridges acts like a tiny compass that freezes when it cools.",
        "Earth's magnetic field flips now and then, so the sea floor has matching stripes on both sides of the ridge.",
        "That only happens if new sea floor is made at the ridge and slides away on both sides.",
        "Sea floor also gets older, deeper and muddier the farther it is from a ridge.",
        "And deep earthquakes happen only where cold plates are sinking into the mantle."
      ],
      memory: "Zebra on the ridge: matching stripes on both sides mean the floor spreads from the middle.",
      exam: [
        "Magnetic stripes: cooling ridge lavas record field reversals; stripes parallel and symmetric about ridge show seafloor spreading.",
        "Paleomagnetism: rock magnetization misaligned with today's field means it formed at another latitude, so continents moved.",
        "Seafloor youngest, shallowest, least sediment at ridges; older, deeper, thicker sediment away: plate forms, cools, sinks.",
        "Earthquakes/volcanoes outline plate boundaries; deep earthquakes (~700 km) mark sinking slabs, direct evidence of subduction.",
        "Also: continental fit (~1,800 m depth line), age-progressive hotspot tracks (Hawaii), and direct GPS measurements."
      ],
      trap: "Naming evidence without explaining it earns little; give what is observed AND why it shows plates move."
    },
    bndquakes: {
      big: "Pulling-apart boundaries make small quakes, sliding ones medium, crashing ones the biggest.",
      story: [
        "An earthquake is rock snapping after it gets stressed for a long time.",
        "Rock is weak when you pull it apart and strong when you squeeze it, like chalk.",
        "Where plates pull apart, the plate is hot and thin, so it snaps early: small quakes.",
        "Where plates slide past, everything is in between: medium, but still dangerous, quakes.",
        "Where plates crash, cold thick plates get squeezed over a huge area, so they snap with giant quakes."
      ],
      memory: "Coffee sizes: Divergent small, Transform medium, Convergent large.",
      exam: [
        "Size depends on stress stored before failure: frictional contact area, plate temperature/thickness, tension versus compression.",
        "Divergent: small. Hot, thin plate gives small contact area; tension makes rocks weak, so they fail early.",
        "Transform: medium. Intermediate temperature/thickness, modest contact, shear stress; large but not the largest earthquakes.",
        "Convergent: largest (M9+). Cold, thick plates, huge contact area, compression (rocks strong); subduction zones most dangerous."
      ],
      trap: "Transform faults like the San Andreas are not the biggest; subduction zones make the largest earthquakes."
    },
    viscosity: {
      big: "Viscosity is how much a fluid resists flowing; sticky fluids slow sinking things down.",
      story: [
        "Some liquids pour fast, like water. Some pour slowly, like syrup. That slowness is viscosity.",
        "If you drop a pebble in water, it falls fast. In corn syrup, it crawls.",
        "Gravity pulls the pebble down, but the sticky fluid pushes back on it.",
        "Soon the push back equals the pull, so the pebble falls at one steady speed.",
        "The stickier the fluid, the slower that steady speed, but a heavy pebble still reaches the bottom."
      ],
      memory: "Pass the Syrup Slowly: units Pa·s, and sticky syrup means slow sinking.",
      exam: [
        "Viscosity: a fluid's resistance to flow (thickness/stickiness), a material property.",
        "Units: pascal-seconds (Pa·s = N·s/m²); from F = μ·A·u/y.",
        "Sinking rock: gravity pulls the denser rock down; viscous drag resists, larger in higher-viscosity fluids.",
        "Terminal velocity where drag balances gravity is much lower in viscous fluids; denser rock still sinks, slowly."
      ],
      trap: "The rock sinks slowly because of viscous drag, not because the fluid is denser than water."
    },
    convection2: {
      big: "Heat from below makes mantle rock churn, and sinking cold plates drag the plates along.",
      story: [
        "The bottom of the mantle is very hot, and the top near the surface is cold.",
        "Hot rock puffs up a tiny bit, gets lighter and rises. Cold rock gets heavier and sinks.",
        "It's like a lava lamp: blobs warm at the bottom, rise, cool at the top, and sink.",
        "The plates are the cold top layer. When an old ocean plate gets cold and heavy, it sinks into the mantle.",
        "The sinking part pulls the rest of the plate behind it, like a tablecloth sliding off a table."
      ],
      memory: "Lava lamp with a sinking lid: the cold top layer dives and drags the plate.",
      exam: [
        "Mantle is solid but flows slowly; heated from below (core; radioactive decay plus primordial heat), cooled from above.",
        "Hot rock expands, becomes less dense and rises; cold dense rock sinks under gravity, forming convection cells (lava lamp).",
        "Plate tectonics is the surface manifestation of mantle convection: plates are the cold top boundary layer.",
        "Plates move because old, cold, dense lithosphere sinks at subduction zones and pulls the rest of the plate along.",
        "Convection occurs despite ~10²¹ Pa·s viscosity because the temperature difference and mantle size are large."
      ],
      trap: "Plates are not pushed by magma or floating on liquid; the cold sinking slab pulls them through solid, flowing mantle."
    },
    putty: {
      big: "Silly Putty can flow, snap or bounce, and rocks inside Earth do all three.",
      story: [
        "Pull Silly Putty slowly and it stretches like taffy. That's viscous, like the slow-flowing mantle.",
        "Yank it fast and it snaps in two. That's brittle, like cold rock breaking in an earthquake.",
        "Roll it into a ball and bounce it, and it springs back. That's elastic, like rock shaking as earthquake waves pass.",
        "Which one happens depends on how fast you pull.",
        "Inside Earth, temperature matters most: cold rock snaps, hot rock flows."
      ],
      memory: "Very Busy Elves: Viscous flow, Brittle snap, Elastic bounce.",
      exam: [
        "Viscous: pull putty slowly, it flows permanently; the solid mantle flows this way in mantle convection.",
        "Brittle: yank putty quickly, it snaps; the cold lithosphere breaks along faults in earthquakes.",
        "Elastic: bounced putty deforms and springs back; seismic waves are elastic waves in rock.",
        "Behavior depends on strain (deformation) rate: slow gives viscous flow, fast gives brittle or elastic response.",
        "Temperature-dependent viscosity: cold near-surface rock is stiff and breaks (plates); hot deeper mantle flows."
      ],
      trap: "Each type needs the Earth connection: viscous = mantle convection, brittle = earthquakes, elastic = seismic waves."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    mantleflow: [
      {q:"Why doesn't isostasy alone tell us how fast the mantle flows?",a:"Isostasy only shows the mantle can flow (continents reach a floating balance); it says nothing about the rate. Post-glacial rebound gives a rate: how quickly land rises after the ice load is removed tells us the mantle's viscosity."},
      {q:"If the mantle is solid, where does volcanic magma come from?",a:"Melting happens only in a few special places in the shallow mantle (beneath ridges, subduction zones and hotspots). Most of the mantle stays solid and flows slowly as a solid."},
      {q:"What if Earth were much smaller, like Mars?",a:"A small planet loses its interior heat faster, so its mantle convects weakly or not at all, and it would have little or no plate tectonics, as on Mars, Mercury and the Moon."}
    ],
    isostasy: [
      {q:"What if the iceberg were made of something much less dense than water, like a beach ball or cork?",a:"The fraction below would equal its density ÷ water's density, which is small, so most of it would ride above the water."},
      {q:"Why do mountains have deep roots?",a:"By isostasy, the extra weight of high topography must be balanced by a buoyant, low-density crustal root pushing into the denser mantle; the higher the mountain, the deeper the root (4 km high → ~18 km root in HW2)."},
      {q:"Why does the ocean floor get deeper as it moves away from a ridge?",a:"The plate cools and becomes denser as it ages, so by isostasy it sinks lower into the mantle."}
    ],
    lithoplates: [
      {q:"Why is the lithosphere strong if it's made of the same mantle rock as the asthenosphere?",a:"Temperature: the top of the mantle is cold, and mantle rheology is temperature dependent, so cold rock is far stiffer and resists flow, while warmer rock below flows."},
      {q:"Why is seafloor never older than about 200 million years while continental rock can be ~4 billion years old?",a:"Oceanic plate is constantly recycled at subduction zones on a ~250 Myr cycle, but continental crust is too buoyant to subduct, so it stays at the surface."},
      {q:"What would happen to the spreading center if subduction stopped pulling the plate?",a:"Ridges are where plates are pulled apart; the sinking slab is what drives the plate, so without that pull the plates would not keep separating and new plate would stop forming there."}
    ],
    boundaries: [
      {q:"Why does the older plate subduct at an ocean–ocean boundary?",a:"Oceanic plate cools and becomes denser with age, so the older, colder, denser plate sinks beneath the younger one."},
      {q:"Why don't continents subduct?",a:"Continental crust is low density and too buoyant to sink into the denser mantle, so at continent–continent collisions the crust crumples and thickens into mountains instead."},
      {q:"Why is plate neither created nor destroyed at transform boundaries?",a:"The plates only slide horizontally past each other in shear; there is no pulling apart (to make plate) and no sinking (to destroy it)."}
    ],
    ptevidence: [
      {q:"Why are the magnetic stripes symmetric on both sides of the ridge?",a:"New crust forms at the ridge and moves away on both sides at the same time, so the record of each magnetic reversal is carried away in both directions, like two conveyor belts."},
      {q:"Why are deep earthquakes good evidence for subduction?",a:"Normal hot mantle flows rather than breaking, so earthquakes as deep as ~700 km need cold, brittle rock: the subducting slabs. They occur exactly where plate tectonics predicts slabs are sinking."},
      {q:"How does a hotspot track show plate motion?",a:"The plume stays in the deep mantle while the plate moves over it, so volcanoes form in a line that gets progressively older in the direction the plate is moving (Hawaiian–Emperor chain)."}
    ],
    bndquakes: [
      {q:"Why are rocks at divergent boundaries weak?",a:"They are hot and thin and under tension, and rocks are weaker in tension than in compression, so they break before much stress builds up."},
      {q:"Why can subduction zones store so much more stress than transforms?",a:"The subducting plate is old, cold and thick, its fault contact with the overriding plate is very large, and the rocks are in compression, where they are strong."},
      {q:"Can transform faults still be deadly?",a:"Yes. They produce large earthquakes (e.g., San Andreas, North Anatolian), and damage also depends on where people live and how buildings are built; they just don't reach the very largest magnitudes."}
    ],
    viscosity: [
      {q:"Why does a rock reach a terminal velocity instead of speeding up forever?",a:"As it speeds up, viscous drag grows until it equals the gravitational pull; with no net force, the speed stays constant."},
      {q:"What if the mantle were hotter, as in Earth's past?",a:"Its viscosity would be lower, so slabs would sink faster and plate tectonics would likely have been faster (HW2)."},
      {q:"Why does the mantle flow at all if its viscosity is ~10²¹ Pa·s?",a:"Viscosity only slows flow; given enough force (density differences from heating and cooling) and enough time (millions of years), even very viscous material flows."}
    ],
    convection2: [
      {q:"How is a lava lamp different from the mantle?",a:"The lamp uses two different materials (wax and liquid), while the mantle's rising and sinking rock is mostly the same material; and the lamp has no plates, while Earth's cold top layer takes part in convection as plates."},
      {q:"What makes a convecting system more or less likely to convect?",a:"A larger temperature difference and a bigger system favor convection; higher viscosity works against it. The mantle's huge temperature difference and size win over its high viscosity."},
      {q:"Are ridges pushing the plates apart?",a:"No. Ridges are where plates are pulled apart; mantle rises passively to fill the gap. The main driver is the cold, dense slab sinking at subduction zones and pulling the plate."}
    ],
    putty: [
      {q:"How can the same mantle rock be viscous and elastic?",a:"It depends on how fast it is deformed: over millions of years (convection, rebound) it flows viscously, but over seconds (seismic waves) it responds elastically."},
      {q:"Why are the plates brittle but the mantle below them viscous?",a:"Rheology is temperature dependent: the cold rock near the surface is very stiff and breaks in earthquakes, while hotter rock deeper down has lower viscosity and flows."},
      {q:"What if you warmed your Silly Putty in your hands before yanking it?",a:"Warmer putty flows more easily (lower viscosity), so it is more likely to stretch than snap, just as hot rock flows rather than breaks."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    mantleflow: {q:"The Earth's mantle is mostly…",o:["Liquid magma","Solid rock that flows very slowly","Hollow"],a:1,why:"Solid rock that creeps ~1–10 cm/yr; it's a fluid, not a liquid."},
    isostasy: {q:"About how much of a floating iceberg is under the water?",o:["About 10%","About 50%","About 90%"],a:2,why:"Ice (920) ÷ water (1000) ≈ 0.92, so ~90% is below."},
    lithoplates: {q:"Where is new ocean floor made?",o:["At mid-ocean ridges","At deep ocean trenches","In the middle of continents"],a:0,why:"Plates pull apart at ridges; mantle rises, melts and makes new crust."},
    boundaries: {q:"What happens when two continents collide?",o:["One sinks deep into the mantle","They crumple into big mountains","They slide past each other quietly"],a:1,why:"Both are too buoyant to sink, so they crumple (Himalaya)."},
    ptevidence: {q:"Magnetic stripes on the seafloor are…",o:["Random patches","Mirror images on both sides of mid-ocean ridges","Only found near continents"],a:1,why:"Symmetric stripes record field flips as new seafloor spreads from the ridge."},
    bndquakes: {q:"Where do the biggest earthquakes happen?",o:["Mid-ocean ridges","Transform faults like the San Andreas","Subduction zones"],a:2,why:"Cold, thick plates in compression with a huge contact area store the most stress."},
    viscosity: {q:"A pebble dropped in corn syrup sinks slower than in water because syrup has higher…",o:["Viscosity","Temperature","Saltiness"],a:0,why:"Higher viscosity = more drag = slower terminal speed."},
    convection2: {q:"What mainly makes tectonic plates move?",o:["Magma pushing them from below","Cold, dense plate sinking at subduction zones and pulling the plate","The Moon's gravity"],a:1,why:"The sinking slab (cold downwelling of mantle convection) pulls the plate."},
    putty: {q:"If you yank Silly Putty apart very fast, it…",o:["Stretches like taffy","Snaps","Melts"],a:1,why:"Fast deformation = brittle behavior, like the lithosphere breaking in earthquakes."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["mantleflow","Is the mantle solid or liquid?","Solid rock (about 2,900 km of it). It flows very slowly over long timescales: a fluid, not a liquid."],
    ["mantleflow","How fast does the mantle flow?","About 1–10 cm per year, roughly as fast as fingernails grow."],
    ["mantleflow","What two observations show the mantle can flow?","Isostasy (continents 'float' on the mantle) and post-glacial rebound."],
    ["mantleflow","What does isostasy tell us about the mantle?","That it CAN flow: continents and mountain roots can only float in balance if the mantle moves out of the way."],
    ["mantleflow","What does post-glacial rebound tell us about the mantle?","HOW EASILY it flows: the rate the land rises after ice melts gives the mantle's viscosity."],
    ["mantleflow","What is post-glacial rebound?","Land pushed down by ice-age ice sheets (e.g., Scandinavia, ~20,000 years ago) slowly rising back after the ice melted, still today (measured by GPS)."],
    ["mantleflow","Prof. Long's analogy for post-glacial rebound?","A memory-foam mattress slowly rising after you lift your hand."],
    ["mantleflow","How is mantle convection related to plate tectonics?","Plate tectonics is the surface manifestation of mantle convection; plates are its cold top layer."],
    ["mantleflow","Rough viscosity of the mantle?","~10²¹ Pa·s (about 10²⁰ in the shallow asthenosphere, higher deeper down)."],
    ["isostasy","What is isostasy?","Less-dense material 'floats' on denser material, sinking in until the forces balance (continents on the mantle)."],
    ["isostasy","Density of continental crust vs mantle?","Crust ≈ 2,700 kg/m³; mantle ≈ 3,300 kg/m³."],
    ["isostasy","Density of ice vs water (class problem)?","Ice ≈ 920 kg/m³; water ≈ 1,000 kg/m³."],
    ["isostasy","Why is ~90% of an iceberg underwater?","Ice is only slightly less dense than water, so it must submerge most of its volume for the upward push to balance its weight."],
    ["isostasy","Fraction of an iceberg below water (ratio)?","ρ_ice ÷ ρ_water = 920 ÷ 1000 ≈ 0.92 (about 92% below, 8% above)."],
    ["isostasy","What force balance sets the iceberg's float level?","Not accelerating, so F₁ + F₂ = 0: weight of the part above water (down) = buoyant push on the less-dense submerged part (up)."],
    ["isostasy","Why do mountains have deep roots?","By isostasy, high topography is held up by a thick, low-density crustal root in the denser mantle (4 km high → ~18 km root, HW2)."],
    ["isostasy","Beach ball analogy?","A beach ball held under water pops up because it is much less dense than water; the submerged, less-dense part of an iceberg is pushed up the same way."],
    ["lithoplates","What is the lithosphere?","The crust plus the uppermost mantle: cold, therefore stiff, strong and resistant to flow. It makes up the plates."],
    ["lithoplates","What is the asthenosphere?","The solid mantle beneath the lithosphere: warmer and weaker, so it flows (viscosity ~10²⁰ Pa·s)."],
    ["lithoplates","Why is the lithosphere stiff?","Because it is cold; mantle rheology is temperature dependent."],
    ["lithoplates","Where are oceanic plates created?","At spreading centers (mid-ocean ridges), where plates move apart and rising mantle partially melts to form new oceanic crust."],
    ["lithoplates","Where are oceanic plates destroyed?","At subduction zones, where old, cold, dense plate sinks back into the mantle and is recycled."],
    ["lithoplates","What happens to an oceanic plate as it ages?","It cools, thickens and becomes denser, so it sits lower (deeper ocean)."],
    ["lithoplates","How long does the plate tectonic cycle take?","Roughly ~250 million years on average; the oldest seafloor is only ~200 million years old."],
    ["lithoplates","What happens to continents during the cycle?","They ride along inside plates; they are too buoyant to subduct, so continental rock can be ~4 billion years old."],
    ["boundaries","Three types of plate boundaries?","Divergent (apart), convergent (together), transform (slide past)."],
    ["boundaries","What happens at a divergent boundary?","Plates move apart; new oceanic plate forms at a mid-ocean ridge (spreading center); tension."],
    ["boundaries","Example of a divergent boundary on land?","Iceland, where the Mid-Atlantic Ridge comes above sea level (also continental rifts like East Africa)."],
    ["boundaries","Ocean–ocean convergence: who subducts?","The older, colder, denser oceanic plate."],
    ["boundaries","Ocean–continent convergence: who subducts?","The oceanic plate; continental crust is too buoyant to sink."],
    ["boundaries","Continent–continent convergence?","Neither subducts (both too buoyant); they collide and build mountains (India–Asia → Himalaya)."],
    ["boundaries","What is a transform boundary?","Plates slide horizontally past each other (strike-slip, shear); plate neither created nor destroyed (San Andreas)."],
    ["boundaries","Fault type at each boundary?","Divergent: normal. Convergent: reverse/thrust. Transform: strike-slip."],
    ["ptevidence","Eight lines of evidence for plate tectonics?","Shapes of continents; magnetic stripes; paleomagnetism; hotspot tracks; earthquake & volcano distribution; deep earthquakes; age/depth/sediment of ocean basins; satellite (GPS) measurements."],
    ["ptevidence","How do magnetic stripes show seafloor spreading?","Ridge lavas record the field as they cool; field reversals create stripes parallel to and symmetric about the ridge as new seafloor moves away on both sides."],
    ["ptevidence","How often does Earth's magnetic field flip?","Every so often, roughly every 10–100 thousand years (per the lecture slide)."],
    ["ptevidence","What is paleomagnetism evidence?","A rock's frozen magnetization that is misaligned with today's field shows it formed at a different latitude; dated rocks let us map past continent positions (Pangaea)."],
    ["ptevidence","How do seafloor age, depth and sediment support plate tectonics?","Away from ridges seafloor is older, deeper (cooled, denser, sinks lower) and has thicker sediment (more time to collect)."],
    ["ptevidence","How do deep earthquakes support plate tectonics?","Earthquakes down to ~700 km occur inside cold sinking slabs (Wadati–Benioff zones): direct evidence of subduction."],
    ["ptevidence","What is a hotspot track?","A chain of volcanoes formed as a plate moves over a mantle plume; ages increase in the direction of plate motion (Hawaiian–Emperor chain)."],
    ["ptevidence","Why do continents fit best at the ~1,800 m depth line?","That depth marks the real edge of continental crust (the continental shelf), not the shoreline."],
    ["ptevidence","Why was Wegener's continental drift (1915) rejected?","Continents plowing through stiff lithosphere seemed implausible; there was no mechanism."],
    ["bndquakes","Earthquake size by boundary?","Divergent: small. Transform: medium. Convergent: largest."],
    ["bndquakes","Three factors that control how much stress builds before a quake?","Frictional contact area, plate temperature/thickness, and tension vs compression."],
    ["bndquakes","Are rocks stronger in tension or compression?","Compression. They are weak in tension and strong in compression."],
    ["bndquakes","Why are divergent earthquakes small?","Hot, thin plate (small frictional contact area) under tension (weak), so rock fails before much stress builds."],
    ["bndquakes","Why are transform earthquakes medium?","Intermediate temperature and thickness, modest contact area, rocks in shear: large quakes possible but not the very largest."],
    ["bndquakes","Why are convergent earthquakes the largest?","Old, cold, thick plates; huge frictional contact; compression (strong rock) → enormous stored stress → M9+."],
    ["bndquakes","Most dangerous boundaries for earthquakes?","Subduction zones (ocean–ocean and ocean–continent convergent boundaries)."],
    ["bndquakes","Pacific plate example?","Small quakes at its spreading centers, large ones on transforms (San Andreas, Queen Charlotte), enormous ones at the subduction zones on its northern and western edges."],
    ["viscosity","What is viscosity?","A fluid's resistance to flow (thickness/stickiness)."],
    ["viscosity","Units of viscosity?","Pascal-seconds (Pa·s) = N·s/m²."],
    ["viscosity","Equation from the two-plate experiment?","F = μ·A·u/y, so μ = (F/A)·(y/u)."],
    ["viscosity","Viscosity of water vs corn syrup?","Water ~10⁻³ Pa·s; corn syrup ~1 Pa·s."],
    ["viscosity","Viscosity of Silly Putty vs the mantle?","Silly Putty ~10⁵ Pa·s; mantle ~10²¹ Pa·s."],
    ["viscosity","Why does a rock sink slower in corn syrup than in water?","Higher viscosity means more drag, so drag balances gravity at a lower terminal velocity."],
    ["viscosity","What is terminal velocity?","The constant speed reached when the resisting (viscous drag) force equals the gravitational force."],
    ["viscosity","Effect of temperature on viscosity?","Hotter → lower viscosity (flows more easily); a hotter past mantle likely meant faster plates (HW2)."],
    ["convection2","What is convection?","Hot material expands, becomes less dense and rises; cold material is denser and sinks: heat moved by flowing material."],
    ["convection2","What heats the mantle?","Heat from below (the core); Earth's interior heat is ~50% radioactive decay (U, Th, K) and ~50% primordial heat."],
    ["convection2","Lava lamp analogy?","The bulb heats wax at the bottom → less dense, rises; it cools at the top → denser, sinks."],
    ["convection2","Two ways a lava lamp differs from the mantle?","It uses two different materials, and it has no plates (no participating top layer)."],
    ["convection2","Downwellings vs upwellings in the mantle?","Downwellings: cold, dense subducting slabs. Upwellings: hot mantle plumes."],
    ["convection2","Why do the plates move?","Old, cold, dense oceanic plate sinks at subduction zones under gravity and pulls the rest of the plate behind it."],
    ["convection2","Why does the mantle convect despite its huge viscosity?","The temperature difference between its bottom and top, and its size, are large enough to overcome the viscosity."],
    ["convection2","How much heat comes out of Earth's interior?","~46 TW total; ~38 TW from the mantle (the rest from radioactivity in the crust)."],
    ["putty","What is rheology?","How materials deform (change shape)."],
    ["putty","Viscous deformation: putty demo and Earth example?","Pull slowly → it flows/stretches permanently. Earth: the solid mantle flowing in mantle convection."],
    ["putty","Brittle deformation: putty demo and Earth example?","Yank fast → it snaps. Earth: the cold lithosphere breaking along faults in earthquakes."],
    ["putty","Elastic deformation: putty demo and Earth example?","Bounce a ball → it squishes and springs back. Earth: seismic waves are elastic waves in rock."],
    ["putty","What controls Silly Putty's behavior?","Strain (deformation) rate: slow → viscous; fast → brittle; very fast → elastic."],
    ["putty","What controls rheology even more in the Earth?","Temperature (temperature-dependent viscosity): cold rock is stiff/brittle, hot rock flows."],
    ["putty","'Slow as molasses in winter' illustrates…","Temperature-dependent viscosity: cold fluids are much more viscous."],
    ["putty","Why does temperature-dependent rheology give us plates?","Cold rock near the surface is too stiff to flow and breaks (lithosphere), while hot rock below flows."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "ptk" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["mantleflow","The Earth's mantle is best described as…",["A liquid ocean of magma","Solid rock that flows very slowly","A hollow layer of gas","Melted iron"],1,"Solid, but it flows ~1–10 cm/yr over geologic time."],
    ["mantleflow","Which observation tells us HOW EASILY the mantle flows (its viscosity)?",["The fit of the continents","Post-glacial rebound","Magnetic stripes","Lightning"],1,"The rate of rebound after ice sheets melt gives the viscosity."],
    ["mantleflow","Isostasy shows that the mantle…",["Is liquid","Can flow, letting continents 'float' with deep roots","Never moves","Is less dense than the crust"],1,"Floating balance requires the mantle to move aside."],
    ["mantleflow","Plate tectonics is best described as…",["Unrelated to the mantle","Caused by the Moon","The surface manifestation of mantle convection","Caused by ocean currents"],2,"Plates are the cold top layer of the convecting mantle."],
    ["mantleflow","Scandinavia is still rising today mainly because…",["Volcanoes are pushing it up","The mantle is slowly flowing back after ice-age ice sheets melted","Sea level is falling","Plates are colliding there"],1,"Post-glacial rebound, like memory foam."],
    ["isostasy","Why is about 90% of an iceberg below the water?",["Ice is much less dense than water","Ice is slightly less dense than water, so it must submerge most of its volume to float","Ice is denser than water","Wind pushes it down"],1,"Fraction below = ρ_ice/ρ_water ≈ 920/1000."],
    ["isostasy","With ice at 920 kg/m³ and water at 1,000 kg/m³, the fraction of the iceberg below water is about…",["8%","50%","92%","100%"],2,"920 ÷ 1000 = 0.92."],
    ["isostasy","A floating iceberg doesn't move up or down because…",["The forces on it balance (net force = 0)","It is stuck to the seafloor","Gravity doesn't act on ice","Water has no density"],0,"F = ma with a = 0: weight above = buoyant push below."],
    ["isostasy","A mountain range 4 km high, by isostasy, has…",["No root","A deep low-density crustal root (~18 km)","A root of dense iron","A root exactly 4 km deep"],1,"HW2: H = ρc·h/(ρm − ρc) ≈ 18 km."],
    ["lithoplates","The lithosphere is…",["The liquid outer core","The crust plus the cold, stiff top of the mantle","Only the oceanic crust","The atmosphere"],1,"Cold → strong; it forms the plates."],
    ["lithoplates","The asthenosphere is…",["Liquid magma","Solid but warmer, weaker mantle that can flow","Part of the core","The coldest part of the mantle"],1,"Solid, weak, flows (~10²⁰ Pa·s)."],
    ["lithoplates","New oceanic plate is created at…",["Subduction zones","Transform faults","Mid-ocean ridges (spreading centers)","Continental collisions"],2,"Plates move apart and rising mantle melts to make new crust."],
    ["lithoplates","Why does an oceanic plate eventually sink at a subduction zone?",["It heats up and melts","It gets old, cold and dense","It is pushed by wind","It becomes less dense"],1,"Cooling makes it denser than the mantle beneath."],
    ["lithoplates","The oldest seafloor is about 200 million years old because…",["Older seafloor eroded away","Oceanic plate is recycled at subduction zones","The oceans formed 200 Myr ago","Magnetic stripes erase it"],1,"The plate tectonic cycle (~250 Myr) keeps recycling ocean floor."],
    ["boundaries","At a transform boundary, plates…",["Move apart","Collide","Slide horizontally past each other","Sink together"],2,"Strike-slip, e.g., San Andreas."],
    ["boundaries","When an oceanic plate meets a continental plate, …",["The continent subducts","The oceanic plate subducts","Neither moves","They form a mid-ocean ridge"],1,"Continental crust is too buoyant to sink."],
    ["boundaries","The Himalaya formed by…",["A divergent boundary","Continent–continent collision","A transform fault","A hotspot"],1,"India colliding with Asia; neither plate subducts."],
    ["boundaries","At an ocean–ocean boundary, which plate subducts?",["The younger, warmer one","The older, denser one","Whichever is moving faster","Neither"],1,"Older plate is colder and denser."],
    ["boundaries","Iceland is an example of…",["A subduction zone","A divergent boundary on land","A transform fault","A continental collision"],1,"The Mid-Atlantic Ridge above sea level."],
    ["ptevidence","Magnetic stripes on the seafloor are…",["Random","Parallel to ridges and symmetric on either side","Only near trenches","Caused by sediment"],1,"Field reversals recorded as new seafloor spreads both ways."],
    ["ptevidence","Deep earthquakes (to ~700 km) are evidence for…",["Isostasy","Subduction of cold slabs","Hotspots","Continental fit"],1,"Only cold, brittle sinking slabs can host quakes that deep."],
    ["ptevidence","Moving away from a mid-ocean ridge, seafloor becomes…",["Younger, shallower, less sediment","Older, deeper, more sediment","Older, shallower, less sediment","Unchanged"],1,"Cools, densifies, sinks lower, collects sediment."],
    ["ptevidence","Paleomagnetism shows continents moved because…",["Rocks are magnetic","A rock's frozen magnetization doesn't match today's field where it sits, so it formed at another latitude","Compasses point south","Magnetic stripes are parallel"],1,"Rewind the rock to where its field matches."],
    ["ptevidence","A hotspot track (like Hawaii) shows plate motion because…",["Volcanoes get older in the direction the plate moves over a fixed plume","All the volcanoes are the same age","The plume moves while the plate stays still","It lies on a plate boundary"],0,"Age-progressive chain of volcanoes."],
    ["bndquakes","Which boundary typically has the SMALLEST earthquakes?",["Divergent","Transform","Convergent","Continent–continent"],0,"Hot, thin plate in tension."],
    ["bndquakes","Why are earthquakes at subduction zones the largest?",["Plates are hot and thin","Rocks are in tension","Cold, thick plates with a huge contact area in compression store enormous stress","There is no friction"],2,"Strong in compression + big contact = huge stress."],
    ["bndquakes","Transform boundaries typically have earthquakes that are…",["The largest on Earth","Medium: large possible, but not the very largest","Always tiny","Impossible"],1,"Intermediate thickness, modest contact, shear."],
    ["bndquakes","Rocks are…",["Weak in compression, strong in tension","Weak in tension, strong in compression","Equally strong in both","Strongest when hot"],1,"That's why divergent (tension) quakes are small."],
    ["bndquakes","Which is the most dangerous type of boundary for earthquakes?",["Mid-ocean ridges","Subduction zones","Continental interiors","Hotspots"],1,"Largest quakes (M9+)."],
    ["viscosity","Viscosity is…",["A fluid's density","A fluid's resistance to flow","A fluid's temperature","The speed of sound in a fluid"],1,"Thickness/stickiness."],
    ["viscosity","The SI units of viscosity are…",["Newtons","Joules","Pascal-seconds (Pa·s)","kg/m³"],2,"μ = (F/A)(y/u) → N/m² · s."],
    ["viscosity","A rock sinks more slowly through corn syrup than water because…",["Corn syrup has higher viscosity, so drag balances gravity at a lower speed","Corn syrup is colder","The rock gets lighter","Gravity is weaker in syrup"],0,"Terminal velocity is lower in a more viscous fluid."],
    ["viscosity","Which has the highest viscosity?",["Water","Corn syrup","Silly Putty","The Earth's mantle"],3,"~10²¹ Pa·s vs Silly Putty ~10⁵."],
    ["viscosity","If the mantle were hotter, sinking slabs would likely…",["Sink faster (lower viscosity)","Sink slower","Stop completely","Float up"],0,"Viscosity drops as temperature rises (HW2)."],
    ["convection2","Mantle convection happens because…",["The mantle is liquid","It is heated from below and cooled from above; hot rock rises and cold rock sinks","The Moon stirs it","Earthquakes shake it"],1,"Density differences + gravity."],
    ["convection2","What mainly drives plate motion?",["Magma pushing at ridges","Cold, dense slabs sinking at subduction zones and pulling the plate","Winds","Ocean tides"],1,"The slab is the cold downwelling of mantle convection."],
    ["convection2","In the lava lamp analogy, the blobs rise because…",["They are heated at the bottom and become less dense","They are colder","They are magnetic","The lamp spins"],0,"Thermal expansion → buoyancy."],
    ["convection2","The mantle convects despite a viscosity of ~10²¹ Pa·s because…",["Its viscosity is actually low","The temperature difference and size of the mantle are very large","It is liquid","The plates push it"],1,"Big ΔT and big size favor convection."],
    ["convection2","Earth's interior heat comes from…",["Only sunlight","About half radioactive decay and half primordial heat","Only tides","Only friction from earthquakes"],1,"U, Th, K decay + heat left from formation."],
    ["putty","Pulling Silly Putty slowly so it stretches like taffy demonstrates…",["Brittle deformation","Elastic deformation","Viscous deformation","Melting"],2,"Like the mantle flowing in convection."],
    ["putty","Brittle deformation in the Earth is best represented by…",["Mantle convection","The cold lithosphere breaking in earthquakes","Seismic waves passing through rock","Post-glacial rebound"],1,"Fast yank → snap."],
    ["putty","Bouncing a ball of Silly Putty demonstrates…",["Viscous deformation, like convection","Elastic deformation, like seismic waves","Brittle deformation, like faults","Isostasy"],1,"It deforms and springs back."],
    ["putty","For Silly Putty, which behavior you get depends mainly on…",["Its color","How fast you deform it (strain rate)","Its weight","The time of day"],1,"Slow → viscous; fast → brittle/elastic."],
    ["putty","In the Earth, the factor that most strongly controls rheology is…",["Temperature","Latitude","Sunlight","Magnetic field"],0,"Temperature-dependent viscosity explains why we have plates."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "ptm" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /*__DIAGRAMS_AND_REST__*/
})();
