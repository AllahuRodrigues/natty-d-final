/* Unit I: Rivers & floods (lecture Nov 13). Load AFTER concepts, bank, diagrams, glossary, think, memory.
   Appends 4 new concepts (rivers, meanders, riverfloods, levees), rewrites "floods" in place and moves it into Unit I,
   and adds THINK / MEMORY / GRILL / PRETEST / CARDS / MCQ / DIAGRAMS / GLOSSARY / MUSTKNOW for all five. */
(function () {
  const W = window;
  W.UNITS = W.UNITS || []; W.CONCEPTS = W.CONCEPTS || [];
  W.THINK = W.THINK || {}; W.MEMORY = W.MEMORY || {}; W.MUSTKNOW = W.MUSTKNOW || [];
  W.CARDS = W.CARDS || []; W.MCQ = W.MCQ || []; W.GRILL = W.GRILL || {}; W.PRETEST = W.PRETEST || {};
  W.GLOSSARY = W.GLOSSARY || []; W.DIAGRAMS = W.DIAGRAMS || {};
  if (W.RIVERS_IDS) return; // already loaded

  /* ================= UNIT ================= */
  if (!W.UNITS.some((u) => u[0] === "I")) W.UNITS.push(["I", "Rivers & floods"]);

  /* ================= CONCEPTS ================= */
  const NEW = [
    {id:"rivers",u:"I",title:"River profiles: the erosion–deposition balance",
     teach:["A river is a conveyor belt for dirt. The dirt it carries (sand, mud, pebbles) is its <b>sediment load</b>.",
      "<b>Discharge</b> = how much water flows past a spot each second (width × depth × speed). More, faster water = a stronger belt that can carry <b>more and bigger</b> sediment.",
      "If the water has <b>extra energy</b> beyond what it needs to carry its load, it <b>erodes</b> (digs into its bed). If it has <b>too little</b>, it <b>drops</b> sediment: that's <b>deposition</b>.",
      "Up in the mountains the river is <b>steep, narrow and fast</b>, so it mostly erodes. Near the sea it's <b>gentle, wide and slow</b>, so it mostly deposits.",
      "The lowest a river can cut down to is its <b>base level</b> (usually sea level).",
      "Over time the slope adjusts until erosion and deposition <b>balance</b>. That smooth, concave-up shape is the <b>graded (equilibrium) profile</b>."],
     ask:"Explain how a river's long profile evolves toward equilibrium. Use the terms discharge, sediment load, erosion and deposition.",
     must:["River profiles evolve to balance erosion and deposition","Greater discharge (faster water) → can carry a greater sediment load","Excess energy → erosion; too little energy → deposition (slowing water drops sediment)","Result: equilibrium (graded) profile, steep upstream and gentle downstream toward base level (sea level)"],
     model:"A river's long profile evolves to balance erosion and deposition. Discharge (the volume of water passing a point per unit time, width × depth × velocity) sets the river's energy: with greater discharge and faster flow, the river can transport a greater sediment load. Where the river has more energy than it needs to carry its load, it erodes its bed; where flow slows and it has too little energy, it deposits sediment, coarsest first. Over time the slope adjusts until erosion and deposition roughly balance, producing an equilibrium (graded) profile that is steep and erosional upstream and gentle and depositional downstream as it approaches base level (sea level)."},
    {id:"meanders",u:"I",title:"Meanders, natural levees and avulsion",
     teach:["Rivers on flat land wiggle like a snake. Each loop is a <b>meander</b>.",
      "Around a bend, water on the <b>outside</b> moves <b>fastest</b> and chews the bank away: the <b>cut bank</b>. Water on the <b>inside</b> is <b>slow</b> and drops sand: the <b>point bar</b>.",
      "So the loops slowly <b>slide and grow</b>. When two loops touch, the river takes the shortcut and the old loop is left behind as a curved pond: an <b>oxbow lake</b>.",
      "When the river spills over its banks, the water slows <b>right next to the channel</b> and drops its heavier sand there. Flood after flood, that builds low ridges: <b>natural levees</b>. Fine mud travels farther onto the floodplain.",
      "Sometimes, in a big flood, the river breaks out and <b>jumps to a whole new path</b> that is steeper and shorter. That's <b>avulsion</b>. The Mississippi 'wants' to jump to the <b>Atchafalaya</b>; China's Yellow River has done it many times.",
      "Big idea: rivers <b>and their floodplains move</b>. They are not fixed lines on a map."],
     ask:"Rivers and their floodplains are not static features. Explain how meanders, natural levees and avulsion each change a river's location or shape.",
     must:["Meanders: fastest flow on the outside of a bend erodes the cut bank; slow flow on the inside deposits a point bar, so bends migrate","Meander bends can be cut off, leaving oxbow lakes","Natural levees: floodwater slows as it leaves the channel and drops coarse sediment on the banks, building ridges (fine silt goes farther onto the floodplain)","Avulsion: the river abruptly abandons its channel for a new, steeper/shorter path, often during a flood (e.g., Mississippi → Atchafalaya, Yellow River)","So rivers and their floodplains are not static features"],
     model:"Rivers change their shape and location in three main ways. In meanders, water flows fastest on the outside of a bend and erodes the cut bank, while slower water on the inside deposits a point bar; bends therefore migrate across the floodplain and can eventually be cut off, leaving oxbow lakes. When a river overtops its banks, the water slows as it leaves the channel and drops its coarser sediment right beside it, building natural levees, while finer silt and clay settle farther out on the floodplain. Avulsion is the abrupt abandonment of a channel for a new, steeper or shorter path, usually during a flood or levee breach; the Mississippi tends to shift toward the Atchafalaya, and the Yellow River has avulsed repeatedly. Because of these processes, rivers and their floodplains are not static features."},
    {id:"riverfloods",u:"I",title:"Regional river flooding",
     teach:["A <b>regional river flood</b> is the slow, giant kind: rivers rise over <b>days</b> and stay high for <b>weeks</b>, across huge areas.",
      "The cause: <b>lots of rain for a long time</b> over a whole river basin. That rain often comes from <b>tropical cyclones</b> (hurricanes that stall, like Harvey over Houston in 2017) or <b>midlatitude cyclones</b> (big low-pressure storms with fronts that keep raining, like the 1993 Mississippi flood).",
      "Where it hits worst: <b>low, flat land with big floodplains</b>. Flat land drains slowly, so water spreads out sideways and just sits there.",
      "Soggy ground can't soak up more, so almost all new rain runs off. Every little stream feeds the big river, so the flood <b>adds up downstream</b>.",
      "Why people are there anyway: floodplains are <b>flat, fertile (rich mud from old floods) and near water</b>, great for farms, towns and shipping. So lots of people and property sit right where the water goes."],
     ask:"What triggers regional river flooding, and why does it affect such large areas for so long? Why do so many people live in harm's way?",
     must:["Triggered by excessive, prolonged precipitation, often from tropical cyclones or midlatitude cyclones","Occurs over regions of low topography and large floodplains, where water spreads out and drains slowly (days–weeks)","Rain over a whole saturated basin runs off and accumulates downstream (e.g., 1993 Mississippi, Hurricane Harvey 2017)","Floodplains are fertile, flat and near water, so people live and farm there, which puts them in harm's way"],
     model:"Regional river flooding is triggered by excessive, prolonged precipitation, often delivered by tropical cyclones (for example Hurricane Harvey stalling over Houston in 2017) or by midlatitude cyclones and their fronts (for example the 1993 Mississippi flood). It is worst over regions of low topography with large floodplains: once soils are saturated, rain falling over the entire drainage basin runs off and accumulates downstream, and because the land is so flat the water spreads laterally and drains slowly, so rivers rise over days and stay high for weeks across very large areas. Floodplains are flat, fertile (built from flood-deposited sediment) and close to water for farming, transport and drinking, so people settle there, placing large populations and property directly in the path of these floods."},
    {id:"levees",u:"I",title:"When flood control backfires: levees, channels and dams",
     teach:["People build <b>levees</b> (tall walls of dirt along the river) and <b>channelize</b> rivers (straighten them, line them with concrete) to stop floods.",
      "Problem 1: squeeze the same water into a skinny channel and it gets <b>higher and faster</b>. The floodplain can't soak up the extra water anymore, so the flood gets <b>pushed downstream</b> to the next town.",
      "Problem 2: the mud that used to spread over the floodplain now <b>piles up in the riverbed</b>, so the river rises over time, while the land behind the levees, starved of new mud, <b>sinks</b> (New Orleans).",
      "Problem 3: people feel safe and <b>build right behind the levee</b>. When it breaks (a <b>breach</b>), the flood is sudden and catastrophic (Katrina, 2005).",
      "<b>Dam failures</b> are not totally 'natural' disasters: a badly built or badly kept dam can let a whole lake out at once. <b>Johnstown, Pennsylvania, 1889</b>: the South Fork Dam broke and about <b>2,200 people</b> died."],
     ask:"Many artificial flood-prevention measures can actually make flooding worse. Explain how levees and channelization do this, and why dam failures are a significant river hazard.",
     must:["Levees confine the river: the same discharge must rise higher and flow faster, and the floodplain can no longer store water, so floods are passed downstream","Channelization (straightening/lining) speeds flow and delivers flood peaks downstream faster and higher","Sediment stays in the channel (bed rises) while land behind levees is starved of sediment and subsides; levees give false security, so failure is catastrophic (e.g., New Orleans 2005)","Dam failures are not entirely natural but are a significant hazard where dams are poorly constructed or maintained (e.g., Johnstown 1889)"],
     model:"Artificial flood-control measures can make flooding worse. Levees confine a river to its channel, so the same discharge must rise higher and flow faster, and the floodplain can no longer spread out and store floodwater; the flood peak is therefore passed downstream to communities that may be less protected. Channelization (straightening and lining the river) similarly increases velocity and delivers flood peaks downstream faster and higher. Because sediment can no longer spread over the floodplain, it accumulates in the channel and raises the riverbed, while land behind the levees is starved of sediment and subsides. Levees also create a false sense of security that encourages development behind them, so when they are overtopped or breached the flooding is sudden and catastrophic, as in New Orleans in 2005. Dam failures, while not an entirely natural disaster, are a significant hazard on rivers with poorly constructed or maintained dams, since the stored reservoir can be released at once, as in the 1889 Johnstown flood (~2,200 deaths)."}
  ];

  const FLOODS = {
    id:"floods",u:"I",title:"Floodplains and the 100-year flood",
    teach:["A <b>floodplain</b> is the flat floor of a river valley, built by <b>flood after flood</b>. If the river made it by flooding, it <b>will</b> flood again.",
     "Floodplains have <b>rich, fertile soil</b> (fresh mud from old floods) and sit next to <b>water</b>, so people love to farm and build there. Great land, dangerous spot.",
     "A <b>'100-year flood'</b> is <b>NOT</b> a flood that comes once every 100 years. It's a flood so big it has a <b>1-in-100 (1%) chance every single year</b>. Think dice, not calendar: it can happen two years in a row.",
     "Over 100 years, the chance of getting <b>at least one</b> is about <b>63%</b> (not 100%!). Math: the chance of <b>no</b> flood in a year is 0.99, so no flood for 100 years is 0.99¹⁰⁰ ≈ 0.37, and 1 − 0.37 ≈ <b>0.63</b>.",
     "A <b>'10,000-year flood'</b> = a <b>1-in-10,000</b> (0.01%) chance each year.",
     "Two kinds of flood: a <b>flash flood</b> is local, from one intense storm, rises in <b>minutes to hours</b> in steep places. A <b>regional river flood</b> covers huge, flat areas, rises over <b>days</b> and lasts <b>weeks</b>."],
    ask:"What is a floodplain and why do people live on it? What does '100-year flood' mean, and what is the chance of at least one in a 100-year period? How do flash floods differ from regional river floods?",
    must:["Floodplain: flat valley floor built by repeated floods; fertile and near water, so people live there despite the danger","A 100-year flood has a 1-in-100 (1%) chance of occurring in any given year; it is NOT once a century, and years are independent","Chance of at least one in 100 years ≈ 63% (1 − 0.99¹⁰⁰); a 10,000-year flood has a 1-in-10,000 chance per year","Flash flood: local, intense rain, steep terrain, minutes–hours; regional river flood: widespread, prolonged rain over low, flat floodplains, days–weeks"],
    model:"A floodplain is the flat floor of a river valley built by a long history of repeated flood events; its fertile, flood-deposited soils and proximity to water attract farms and towns, which places people in a dangerous location. A '100-year flood' is not a flood that occurs once every hundred years but a flood of a magnitude that has a 1-in-100 (1%) chance of being equaled or exceeded in any given year; because each year is independent, two can occur in consecutive years. The probability of at least one 100-year flood in a 100-year period is 1 − 0.99¹⁰⁰ ≈ 63%, not 100%. By the same logic, a 10,000-year flood has a 1-in-10,000 chance per year. Flash floods are local events caused by intense rainfall, often in steep terrain, and rise within minutes to hours; regional river floods result from prolonged, widespread precipitation over low-lying regions with large floodplains and develop over days and last for weeks."
  };

  const fi = W.CONCEPTS.findIndex((c) => c.id === "floods");
  let floodsObj;
  if (fi >= 0) { floodsObj = W.CONCEPTS[fi]; W.CONCEPTS.splice(fi, 1); Object.keys(floodsObj).forEach((k) => delete floodsObj[k]); Object.assign(floodsObj, FLOODS); }
  else floodsObj = FLOODS;
  // Unit I order: rivers, meanders, floods, riverfloods, levees
  W.CONCEPTS.push(NEW[0], NEW[1], floodsObj, NEW[2], NEW[3]);

  /* ================= THINK ================= */
  Object.assign(W.THINK, {
    rivers: {
      start: "Does the water have more energy than it needs, or less?",
      steps: [
        { q: "What decides how much stuff a river can carry?", a: "Its discharge: how much water goes by each second (width × depth × speed). More, faster water can carry a bigger sediment load, and bigger pieces.", rubric: 2 },
        { q: "What does the river do if it has extra energy?", a: "It erodes: it digs into its bed and picks up more sediment.", rubric: 3 },
        { q: "And if the water slows down and has too little energy?", a: "It deposits: it drops sediment, the biggest pieces first.", rubric: 3 },
        { q: "Where does each happen along the river?", a: "Upstream it's steep and fast, so mostly erosion; downstream near base level (sea level) it's gentle and slow, so mostly deposition.", rubric: 4 },
        { q: "So what happens to the river's shape over time?", a: "The slope keeps adjusting until erosion and deposition balance. That's the equilibrium, or graded, profile: steep upstream, gentle downstream.", rubric: 1 }
      ],
      chain: "more discharge → faster → bigger sediment load; extra energy → erode, too little → deposit → slope adjusts → erosion ≈ deposition → graded (equilibrium) profile, steep up, gentle down to base level",
      trap: "Saying a river just erodes forever. It also deposits, and the profile settles where the two balance. And it can't cut below base level (sea level).",
      check: "Did I connect discharge → sediment load, say erode vs deposit, and name the equilibrium (graded) profile?"
    },
    meanders: {
      start: "Where around the bend is the water fastest?",
      steps: [
        { q: "On a river bend, where is the water fastest and what does it do?", a: "On the outside of the bend; it erodes the bank there, called the cut bank.", rubric: 1 },
        { q: "What happens on the inside of the bend?", a: "The water is slow, so it drops sand and builds a point bar. Erode outside + build inside = the bend migrates.", rubric: 1 },
        { q: "What if two loops grow until they touch?", a: "The river takes the shortcut, and the abandoned loop becomes an oxbow lake.", rubric: 2 },
        { q: "When the river overflows, where does the sand land?", a: "Right next to the channel, because the water slows as soon as it spills out. That builds natural levees; fine mud goes farther onto the floodplain.", rubric: 3 },
        { q: "Can a river jump to a totally new path?", a: "Yes, avulsion: often during a flood or levee break it abandons its channel for a steeper, shorter route (Mississippi → Atchafalaya, Yellow River).", rubric: 4 },
        { q: "So what's the big lesson?", a: "Rivers and their floodplains are not static; they move, so a 'safe' spot today may be in the river's path later.", rubric: 5 }
      ],
      chain: "outside of bend fast → cut bank erodes; inside slow → point bar → bend migrates → cutoff → oxbow lake; overflow slows at bank → natural levee; flood/breach → avulsion to steeper path → rivers not static",
      trap: "Mixing up the banks: the cut bank is on the OUTSIDE (fast, erosion); the point bar is on the INSIDE (slow, deposition).",
      check: "Did I cover all three (meanders, natural levees, avulsion) with a mechanism for each, and say rivers aren't static?"
    },
    floods: {
      start: "Is '100-year' a schedule or a chance?",
      steps: [
        { q: "What is a floodplain, and why do people live there?", a: "The flat valley floor built by repeated floods. It's fertile and near water, so people farm and build there even though it will flood again.", rubric: 1 },
        { q: "What does '100-year flood' mean?", a: "A flood with a 1-in-100 (1%) chance of happening in any given year. Not once a century; each year is independent, so two can come back-to-back.", rubric: 2 },
        { q: "What's the chance of at least one in 100 years?", a: "No flood in one year = 0.99; none in 100 years = 0.99¹⁰⁰ ≈ 0.37. So at least one ≈ 1 − 0.37 = 63%.", rubric: 3 },
        { q: "And a '10,000-year flood'?", a: "A 1-in-10,000 (0.01%) chance each year.", rubric: 3 },
        { q: "How is a flash flood different from a regional river flood?", a: "Flash: local, intense rain, steep land, rises in minutes–hours. Regional: prolonged rain over low, flat floodplains, rises over days, lasts weeks.", rubric: 4 }
      ],
      chain: "repeated floods build floodplain → fertile + near water → people live there; 100-year = 1%/yr, independent → 63% in 100 yr (1 − 0.99¹⁰⁰); flash = local/fast/steep vs regional = wide/slow/flat",
      trap: "Saying a 100-year flood happens once a century, or that it's 100% certain within 100 years. It's 1% each year and ≈63% over 100 years.",
      check: "Did I say '1% each year', give 63% with the 1 − 0.99¹⁰⁰ math, and contrast flash vs regional?"
    },
    riverfloods: {
      start: "Where did all that water come from, and why can't it leave?",
      steps: [
        { q: "What kind of weather sets off a regional river flood?", a: "Too much rain for too long, often from a tropical cyclone (stalled hurricane) or a midlatitude cyclone with fronts.", rubric: 1 },
        { q: "What kind of land floods worst?", a: "Low, flat regions with big floodplains. The water spreads out sideways and drains slowly, so it lasts days to weeks.", rubric: 2 },
        { q: "Why does it get bigger downstream?", a: "Saturated soil can't soak up more, so rain over the whole basin runs off; every tributary feeds the main river (1993 Mississippi; Harvey 2017).", rubric: 3 },
        { q: "Why are so many people in the way?", a: "Floodplains are flat, fertile and near water, perfect for farms and cities, so people live right where the water goes.", rubric: 4 }
      ],
      chain: "cyclone (tropical or midlatitude) → prolonged heavy rain over whole basin → saturated soil → runoff adds up downstream → low flat floodplain spreads & holds water → days–weeks; fertile floodplain = people exposed",
      trap: "Describing a flash flood (minutes, steep canyon). Regional floods are slow, wide and flat, and come from big cyclones.",
      check: "Did I name both cyclone types, low/flat topography + large floodplains, and why people live there?"
    },
    levees: {
      start: "If you squeeze the river, where does the water go?",
      steps: [
        { q: "What happens to the water when levees wall in a river?", a: "The same discharge has less room, so it rises higher and flows faster, and the floodplain can't store floodwater anymore, so the flood is pushed downstream.", rubric: 1 },
        { q: "What does channelizing (straightening) do?", a: "It speeds the water up, so flood peaks arrive downstream faster and higher.", rubric: 2 },
        { q: "What happens to the mud and the land behind the levee?", a: "Sediment piles up in the channel and raises the bed; land behind the levee gets no new mud and subsides.", rubric: 3 },
        { q: "Why is a levee failure so deadly?", a: "People trust the levee and build behind it, so a breach floods them suddenly (New Orleans 2005).", rubric: 3 },
        { q: "Why are dams a river hazard?", a: "Not entirely natural: a poorly built or maintained dam can fail and dump its whole reservoir at once (Johnstown 1889, ~2,200 dead).", rubric: 4 }
      ],
      chain: "levee confines river → higher & faster, no floodplain storage → flood passed downstream; channelization → faster peaks; sediment in channel + land subsides + false security → catastrophic breach; bad dams → sudden release",
      trap: "Saying levees always reduce flooding. They protect one spot but raise water levels and pass floods downstream, and they can fail.",
      check: "Did I explain WHY confinement makes it worse (higher, faster, downstream), mention channelization, false security, and dam failures?"
    }
  });

  /* ================= MEMORY ================= */
  Object.assign(W.MEMORY, {
    rivers: {
      ten: "Fast water erodes, slow water deposits; slope settles into balance.",
      hook: "'Speedy Scoops, Slowpoke Drops': fast (high-discharge) water scoops up sediment, slow water drops it, and the river reshapes until scooping = dropping (graded profile).",
      picture: "A playground slide that's steep at the top and flat at the bottom: kids (sand grains) zoom down the steep part, then pile up at the flat end near the sandbox (the sea).",
      link: "Same 'balance' idea as Earth's energy budget: the system adjusts until in = out, here erosion = deposition."
    },
    meanders: {
      ten: "Outside bend erodes, inside builds; loops cut off; rivers jump.",
      hook: "'Outside Cuts, Inside Builds' (cut bank vs point bar). Then O-L-A: Oxbow, Levee (natural), Avulsion — the three ways a river moves.",
      picture: "A race car on a curve: the outside lane is fast and scrapes the wall (cut bank); the inside lane is slow and drops litter (point bar). When the track gets too loopy, the cars cut straight across and the old loop becomes a pond.",
      link: "Natural levees and avulsion explain why the Mississippi 'wants' the Atchafalaya and why artificial levees fight the river's nature."
    },
    floods: {
      ten: "Floodplains flood; 100-year = 1% yearly, 63% per century.",
      hook: "'One a year, sixty-three a century': 1% each year, ≈63% chance in 100 years (1 − 0.99¹⁰⁰). Dice, not a calendar.",
      picture: "A 100-sided die rolled once a year: a 1 means flood. Roll it 100 times and you'll MOST LIKELY (63%) get at least one 1, but not for sure.",
      link: "Floodplains are built by floods (meanders, natural levees), so living on one means betting against that die every year."
    },
    riverfloods: {
      ten: "Cyclone rain over low, flat floodplains: slow, huge, weeks-long floods.",
      hook: "'Big storm, flat land, long wait': tropical or midlatitude cyclone + low topography + big floodplain = days to weeks of flooding.",
      picture: "Pour a bucket on a steep roof and it's gone in seconds (flash). Pour a swimming pool on a giant flat parking lot and it just sits there for weeks (regional).",
      link: "The rain comes from storms in earlier units: hurricanes (latent heat) and midlatitude cyclones (fronts)."
    },
    levees: {
      ten: "Levees squeeze water higher, faster, and downstream; dams can fail.",
      hook: "'Squeeze, Speed, Shove, Sink, Surprise': squeezed water rises, speeds up, shoves the flood downstream, land behind sinks, and a breach is a deadly surprise.",
      picture: "Squeezing a garden hose: same water, but it shoots out higher and faster and soaks your neighbor's yard instead of yours.",
      link: "Katrina (New Orleans below sea level behind levees) is the real-life example; Johnstown 1889 is the dam-failure example."
    }
  });

  /* ================= GRILL ================= */
  Object.assign(W.GRILL, {
    rivers: [
      {q:"Why can a faster river carry more sediment?",a:"Higher discharge and velocity give the flow more energy (and turbulence), so it can lift and transport a greater load and larger grains; when it slows, it loses that capacity and deposits."},
      {q:"Why does a river profile end up steep upstream and gentle downstream?",a:"Upstream the river has excess energy relative to its load and erodes downward; downstream, approaching base level, flow slows and deposits. The slope adjusts until erosion and deposition balance, giving a concave-up equilibrium profile."},
      {q:"What if sea level (base level) dropped?",a:"The river would have extra slope and energy near its mouth, so it would erode and cut down until it re-established a new equilibrium profile adjusted to the lower base level."}
    ],
    meanders: [
      {q:"Why does the outside of a bend erode while the inside builds up?",a:"Water is flung toward the outside of the bend where it flows fastest and erodes the cut bank; on the inside, flow is slow, so sediment is deposited as a point bar."},
      {q:"Why do natural levees form right next to the channel?",a:"When floodwater spills out of the channel it loses depth and speed immediately, so it drops its coarsest sediment at the bank; repeated floods build up ridges, while finer silt is carried farther onto the floodplain."},
      {q:"What if a river builds its channel higher than the surrounding floodplain?",a:"It becomes unstable: during a flood it can breach its bank and avulse to a lower, steeper path, as the Mississippi tends to do toward the Atchafalaya."}
    ],
    floods: [
      {q:"Why is the '100-year flood' label misleading?",a:"It sounds like a schedule but describes a 1% annual chance; because each year is independent, such floods can happen in consecutive years, and there's only about a 63% chance of at least one in any 100-year period."},
      {q:"Why is the chance of a 100-year flood in 100 years 63% and not 100%?",a:"Each year has a 0.99 chance of no flood; the chance of no flood for 100 independent years is 0.99¹⁰⁰ ≈ 0.37, so the chance of at least one is 1 − 0.37 ≈ 0.63."},
      {q:"Why do people live on floodplains if they flood?",a:"Floodplains are flat, have fertile soils deposited by past floods, and are next to water for farming, transport and drinking, so the benefits attract settlement despite the hazard."}
    ],
    riverfloods: [
      {q:"Why do regional floods last for weeks?",a:"They occur over low, flat regions with large floodplains, where water spreads laterally and drains slowly, and runoff from an entire saturated basin keeps arriving downstream."},
      {q:"Why are cyclones important for regional floods?",a:"Tropical and midlatitude cyclones deliver large amounts of precipitation over wide areas for long periods (especially slow-moving or stalled storms), saturating the basin."},
      {q:"What if the same rain fell on a steep mountain valley instead?",a:"It would run off quickly and produce a flash flood: a sudden, local rise within minutes to hours rather than a slow, widespread regional flood."}
    ],
    levees: [
      {q:"Why can levees make floods worse downstream?",a:"By confining the river, levees prevent floodwater from spreading over and being stored on the floodplain, so the water rises higher and moves faster, passing a larger flood peak downstream."},
      {q:"Why does land behind levees sink?",a:"Levees stop floods from delivering new sediment to the floodplain, so natural compaction and subsidence are not offset; meanwhile sediment builds up in the channel, making the river higher relative to the land."},
      {q:"What if a poorly maintained dam upstream fails during heavy rain?",a:"The reservoir's stored water is released almost at once, sending a sudden flood wave downstream, as in Johnstown, PA in 1889 when the South Fork Dam failed and ~2,200 people died."}
    ]
  });

  /* ================= PRETEST ================= */
  Object.assign(W.PRETEST, {
    rivers: {q:"If a river slows down, what happens to the sand it carries?",o:["It picks up even more","It drops some of it","Nothing changes"],a:1,why:"Slower water has less energy, so it deposits sediment."},
    meanders: {q:"On a river bend, where is the water fastest?",o:["On the inside of the bend","Exactly in the middle, always","On the outside of the bend"],a:2,why:"Fast outside erodes the cut bank; slow inside builds a point bar."},
    floods: {q:"What's the chance of at least one '100-year flood' in 100 years?",o:["About 63%","Exactly 100%","1%"],a:0,why:"1 − 0.99¹⁰⁰ ≈ 0.63. It's 1% per year, not once a century."},
    riverfloods: {q:"Regional river floods are worst over…",o:["Steep mountain canyons","Low, flat land with big floodplains","Deserts with no rivers"],a:1,why:"Water spreads out and drains slowly there."},
    levees: {q:"Building tall levees along a river usually makes the water inside the channel…",o:["Lower and slower","Higher and faster","Disappear underground"],a:1,why:"Same water squeezed into less space, so floods get pushed downstream."}
  });

  /* ================= CARDS ================= */
  const C = [
    ["rivers","What is discharge?","The volume of water flowing past a point per second: width × depth × velocity."],
    ["rivers","What is sediment load?","All the sediment (clay, silt, sand, gravel) a river is carrying."],
    ["rivers","How does discharge affect sediment load?","Greater discharge (faster water) → the river can carry a greater sediment load and bigger grains."],
    ["rivers","When does a river erode vs deposit?","Erodes when it has more energy than needed to carry its load; deposits when flow slows and energy is too low (big grains drop first)."],
    ["rivers","What is base level?","The lowest level a river can erode down to, usually sea level."],
    ["rivers","What is the equilibrium (graded) profile?","The smooth long profile a river evolves toward where erosion and deposition balance: steep upstream, gentle downstream."],
    ["rivers","Where along a river is erosion vs deposition dominant?","Upstream (steep, fast): erosion. Downstream near the mouth (gentle, slow): deposition."],
    ["meanders","What is a meander?","A loop-like bend in a river channel, typical of rivers on flat floodplains."],
    ["meanders","Cut bank vs point bar?","Cut bank: outside of the bend, fast water, erosion. Point bar: inside of the bend, slow water, deposition."],
    ["meanders","How does an oxbow lake form?","A meander loop grows until the river cuts across its neck; the abandoned loop becomes a curved lake."],
    ["meanders","How do natural levees form?","Floodwater slows as it leaves the channel and drops coarse sediment on the banks; repeated floods build low ridges. Fine silt goes farther."],
    ["meanders","What is avulsion?","A river abruptly abandons its channel for a new, steeper/shorter path, often during a flood or levee breach."],
    ["meanders","Avulsion examples?","The Mississippi 'wants' to switch to the Atchafalaya (held back by the Old River Control Structure); the Yellow River in China has avulsed repeatedly."],
    ["meanders","Big takeaway of meanders, levees and avulsion?","Rivers and their floodplains are not static features; they move."],
    ["floods","What is a floodplain (study guide wording)?","The floor of a stream/river carved out by a history of repeated flood events."],
    ["floods","Why do people live on floodplains?","Fertile soil from flood deposits and close to water (farming, transport), so it's attractive but dangerous."],
    ["floods","Is a 100-year flood a flood that happens once every 100 years?","No. It has a 1-in-100 (1%) chance of happening in any given year."],
    ["floods","Chance of at least one 100-year flood in 100 years?","About 63%: 1 − 0.99¹⁰⁰ ≈ 1 − 0.37 = 0.63."],
    ["floods","What is a 10,000-year flood?","A flood with a 1-in-10,000 (10⁻⁴, 0.01%) chance each year."],
    ["floods","Flash flood vs regional river flood (timing)?","Flash: minutes–hours, local, steep terrain. Regional: rises over days, lasts weeks, huge flat areas."],
    ["floods","What is a recurrence interval?","The average time between floods of a given size (100-year, 500-year); 1 ÷ interval = the yearly probability."],
    ["riverfloods","What triggers regional river flooding?","Excessive, prolonged precipitation, often from tropical cyclones or midlatitude cyclones."],
    ["riverfloods","Where is regional flooding worst?","Regions of low topography and large floodplains."],
    ["riverfloods","Why does regional flooding last so long?","Flat land drains slowly and water spreads sideways; runoff from the whole saturated basin keeps arriving downstream."],
    ["riverfloods","Example of a regional flood from a midlatitude storm pattern?","The 1993 Great Mississippi (Midwest) flood: months of repeated storms over the basin."],
    ["riverfloods","Example of a regional flood from a tropical cyclone?","Hurricane Harvey (2017) stalled over Houston and dumped over 1 m (~60 in) of rain."],
    ["riverfloods","Why does saturated soil matter?","Once soil is full, nearly all new rain runs off into rivers, so floods grow."],
    ["levees","How can levees make flooding worse?","They confine the river so water rises higher and flows faster, remove floodplain storage, and pass the flood downstream."],
    ["levees","What is channelization?","Straightening, deepening or lining a river channel; it speeds flow and sends flood peaks downstream faster."],
    ["levees","Why does land behind levees subside?","It no longer gets new flood sediment, so compaction isn't offset (New Orleans is below sea level)."],
    ["levees","What is the 'levee effect' (false security)?","People build behind levees thinking they're safe, so when a levee fails the damage is catastrophic."],
    ["levees","Are dam failures natural disasters?","Not entirely: they're a human-made hazard on rivers with poorly constructed or maintained dams."],
    ["levees","Johnstown flood?","1889, Pennsylvania: the poorly maintained South Fork Dam failed after heavy rain; ~2,200 people died."],
    ["levees","Trap: 'Levees always reduce flooding.'","False. They protect one place but raise water levels, push floods downstream, and can fail."]
  ];
  C.forEach((x, i) => W.CARDS.push({ id: "r" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));

  /* ================= MCQ ================= */
  const M = [
    ["rivers","With greater discharge (faster water), a river can…",["Carry less sediment","Carry only dissolved salts","Carry a greater sediment load","Stop eroding completely"],2,"Higher velocity = more energy = more and bigger sediment."],
    ["rivers","A river's profile evolves toward equilibrium when…",["Erosion and deposition balance","It erodes faster than anywhere else","It stops carrying sediment","Its discharge drops to zero"],0,"The graded profile balances erosion and deposition."],
    ["rivers","Where does a river mostly deposit sediment?",["Steep headwaters","Waterfalls","Narrow mountain canyons","Gentle, slow reaches near its mouth"],3,"Slow water has too little energy to carry its load."],
    ["rivers","Base level for most rivers is…",["The top of the mountain","Sea level","The water table in deserts","The bottom of the deepest ocean trench"],1,"A river can't erode below the level it drains into."],
    ["rivers","A graded river profile is typically…",["Steep upstream and gentle downstream","Gentle upstream and steep downstream","A perfectly straight line","Flat all the way"],0,"Concave-up: steep and erosional at the top, gentle and depositional near base level."],
    ["meanders","On a meander bend, the cut bank is on the…",["Inside, where water is slow","Inside, where water is fast","Outside, where water is fastest and erodes","Bottom of the channel only"],2,"Outside = fast = erosion; inside = slow = point bar."],
    ["meanders","A point bar forms because…",["Fast water erodes the inside of the bend","Slow water on the inside of the bend deposits sediment","Levees are built by engineers","The river reaches base level"],1,"Slow water drops its load."],
    ["meanders","Natural levees form when…",["Engineers pile dirt along the banks","Wind blows sand onto the banks","The river cuts down into bedrock","Floodwater slows as it leaves the channel and drops coarse sediment on the banks"],3,"Coarse sediment drops first, right at the bank."],
    ["meanders","Avulsion is…",["A river abruptly abandoning its channel for a new, steeper path","The slow growth of a point bar","Evaporation of an oxbow lake","A dam failure"],0,"E.g., the Mississippi trying to switch to the Atchafalaya."],
    ["meanders","Which statement best summarizes the study guide?",["Rivers stay in fixed channels forever","Only humans move rivers","Rivers and their floodplains are not static features","Meanders only form in mountains"],2,"Meanders, natural levees and avulsion all move rivers."],
    ["floods","A '100-year flood' is…",["A flood that happens once every hundred years","A flood with a 1-in-100 chance of happening in any given year","A flood that lasts 100 days","The biggest flood in the last 100 years, which can't recur for a century"],1,"Trap: it is NOT once a century. It's 1% each year."],
    ["floods","The probability of at least one 100-year flood in a 100-year period is about…",["100%","1%","50%","63%"],3,"1 − 0.99¹⁰⁰ ≈ 0.63."],
    ["floods","A town had a 100-year flood this year. Next year's chance of one is…",["1%, the same as always","0%","63%","99%"],0,"Each year is independent."],
    ["floods","A '10,000-year flood' has what chance each year?",["10%","1 in 1,000","1 in 10,000 (0.01%)","It can only happen once in 10,000 years"],2,"1 ÷ 10,000 = 10⁻⁴."],
    ["floods","Floodplains attract people mainly because they are…",["High and dry","Steep and rocky","Fertile and close to water","Never flooded"],2,"Flood-deposited soil + water source; but dangerous."],
    ["riverfloods","Regional river flooding is typically triggered by…",["A single short thunderstorm over a canyon","Excessive precipitation from tropical or midlatitude cyclones","Earthquakes","Dry winds"],1,"Prolonged, widespread rain from big storm systems."],
    ["riverfloods","Regional river floods are worst over…",["Low topography with large floodplains","Steep mountain peaks","Deserts","Glaciers"],0,"Flat land spreads water out and drains slowly."],
    ["riverfloods","Compared with flash floods, regional river floods…",["Rise in minutes and end in hours","Only happen in canyons","Never cause damage","Rise over days and can last weeks over huge areas"],3,"Slow, wide and long-lasting."],
    ["riverfloods","Which is an example of a regional flood driven by a tropical cyclone?",["Big Thompson 1976","Hurricane Harvey over Houston, 2017","Johnstown 1889","Tri-State Tornado 1925"],1,"Harvey stalled and dropped >1 m of rain."],
    ["levees","Which statement about levees is correct?",["Levees always reduce flooding everywhere","Levees lower the water level in the channel","Levees can raise water levels and push floods downstream","Levees never fail"],2,"Trap: 'levees always reduce flooding' is false."],
    ["levees","Channelizing (straightening) a river tends to…",["Speed up flow and send flood peaks downstream faster","Slow the water down","Increase floodplain storage","Stop sediment transport"],0,"Faster water, faster and higher peaks downstream."],
    ["levees","Why does land behind levees (like New Orleans) sink?",["Levees are too heavy","Rivers pull it down","It is uplifted by earthquakes","It no longer receives flood sediment to offset compaction"],3,"Sediment-starved land subsides."],
    ["levees","Dam failures are best described as…",["Purely natural events","Not entirely natural, but a significant hazard where dams are poorly built or maintained","Impossible with modern dams","Only a coastal hazard"],1,"Johnstown 1889: ~2,200 deaths."],
    ["levees","The Johnstown flood of 1889 was caused by…",["A hurricane storm surge","A tsunami","Failure of the poorly maintained South Fork Dam","A tornado"],2,"Heavy rain + bad dam = sudden release."]
  ];
  M.forEach((x, i) => W.MCQ.push({ id: "rm" + String(i + 1).padStart(3, "0"), c: x[0], q: x[1], o: x[2], a: x[3], why: x[4] }));

  /* ================= DIAGRAMS ================= */
  const T = (x, y, s, opt) => {
    const o = opt || {};
    return `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.fs || 13}" font-weight="${o.fw || 700}"${o.c ? ` style="fill:var(--${o.c})"` : ""}>${s}</text>`;
  };
  const mk = (id, color) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--${color})"/></marker>`;
  const house = (x, y) => `<rect x="${x - 9}" y="${y - 16}" width="18" height="16" rx="1" fill="var(--bg2)" stroke="var(--label)" stroke-width="1.5"/><polygon points="${x - 12},${y - 15} ${x},${y - 26} ${x + 12},${y - 15}" fill="var(--red)" stroke="none"/>`;

  const svgRivers = `<svg viewBox="0 0 600 360" role="img" aria-label="A river's long profile: steep and erosional in the mountains, gentle and depositional near sea level, settling into a graded equilibrium profile">`
    + `<defs>${mk("rivers-ah-orange", "orange")}${mk("rivers-ah-green", "green")}${mk("rivers-ah-blue", "blue")}</defs>`
    + T(300, 24, "A river's long profile: steep → gentle", { fs: 17 })
    + `<path d="M40,60 C110,215 260,255 560,262 L560,292 L40,292 Z" fill="var(--fill)" stroke="none"/>`
    + `<rect x="540" y="262" width="56" height="30" fill="var(--blue)" fill-opacity="0.35" stroke="none"/>`
    + `<line x1="40" y1="262" x2="596" y2="262" fill="none" stroke="var(--label2)" stroke-width="1.5" stroke-dasharray="6 4"/>`
    + `<path d="M40,60 C110,215 260,255 560,262" fill="none" stroke="var(--blue)" stroke-width="5" stroke-linecap="round"/>`
    + T(568, 284, "sea", { fs: 12, c: "blue" })
    + T(420, 280, "base level (sea level)", { fs: 12, fw: 600, c: "label2" })
    /* upstream: erosion */
    + T(84, 62, "UPSTREAM", { a: "start", fs: 14, c: "orange" })
    + T(84, 80, "steep, narrow, fast", { a: "start", fw: 600 })
    + T(84, 98, "→ EROSION digs down", { a: "start" })
    + `<line x1="78" y1="120" x2="70" y2="140" fill="none" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#rivers-ah-orange)"/>`
    + `<line x1="98" y1="146" x2="90" y2="166" fill="none" stroke="var(--orange)" stroke-width="2.5" marker-end="url(#rivers-ah-orange)"/>`
    /* middle */
    + T(300, 196, "graded (equilibrium) profile:", { fw: 700, c: "blue" })
    + T(300, 214, "erosion ≈ deposition", { fw: 600 })
    /* downstream: deposition */
    + T(470, 140, "DOWNSTREAM", { fs: 14, c: "green" })
    + T(470, 158, "gentle, wide, slow", { fw: 600 })
    + T(470, 176, "→ DEPOSITION drops sediment", {})
    + `<line x1="470" y1="186" x2="470" y2="244" fill="none" stroke="var(--green)" stroke-width="2.5" marker-end="url(#rivers-ah-green)"/>`
    + `<circle cx="430" cy="266" r="3" fill="var(--green)"/><circle cx="444" cy="268" r="2.5" fill="var(--green)"/><circle cx="458" cy="266" r="3" fill="var(--green)"/><circle cx="486" cy="268" r="2.5" fill="var(--green)"/><circle cx="500" cy="266" r="3" fill="var(--green)"/><circle cx="514" cy="268" r="2.5" fill="var(--green)"/>`
    + `<rect x="30" y="302" width="540" height="50" rx="10" fill="var(--fill2)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(300, 322, "More discharge (faster water) → carries a bigger sediment load", { fs: 13 })
    + T(300, 342, "extra energy → erode · too little energy → deposit", { fs: 13, fw: 600, c: "label2" })
    + `</svg>`;

  const svgMeanders = `<svg viewBox="0 0 600 400" role="img" aria-label="Map view of a meandering river: fast water erodes the cut bank on the outside of a bend, slow water deposits a point bar on the inside, and a cut-off bend becomes an oxbow lake; below, a cross-section shows natural levees built beside the channel">`
    + `<defs>${mk("meanders-ah-bg", "bg2")}</defs>`
    + T(300, 22, "Meanders: rivers move (map view)", { fs: 17 })
    /* point bar under first crest */
    + `<path d="M116,116 Q170,90 224,116 Q170,138 116,116 Z" fill="var(--green)" fill-opacity="0.45" stroke="none"/>`
    /* river */
    + `<path d="M20,176 C80,176 110,92 170,92 C230,92 250,176 310,176 C370,176 390,92 450,92 C500,92 530,130 580,132" fill="none" stroke="var(--blue)" stroke-width="16" stroke-linecap="round" stroke-opacity="0.75"/>`
    /* cut bank (outside of first bend) */
    + `<path d="M126,90 C146,70 194,70 214,90" fill="none" stroke="var(--red)" stroke-width="4" stroke-linecap="round"/>`
    + `<line x1="150" y1="92" x2="190" y2="92" fill="none" stroke="var(--bg2)" stroke-width="2" marker-end="url(#meanders-ah-bg)"/>`
    + T(170, 58, "CUT BANK: fast water erodes", { c: "red" })
    + T(170, 150, "POINT BAR:", { c: "green" })
    + T(170, 166, "slow water", { c: "green", fw: 600 })
    + T(170, 182, "deposits sand", { c: "green", fw: 600 })
    + T(310, 206, "outside of bend = fast · inside = slow", { fs: 12, fw: 600, c: "label2" })
    /* oxbow */
    + `<path d="M470,170 C480,206 548,206 556,170" fill="none" stroke="var(--blue)" stroke-width="10" stroke-linecap="round" stroke-opacity="0.6"/>`
    + T(512, 222, "oxbow lake", { c: "blue" })
    + T(512, 238, "(cut-off old bend)", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="20" y1="252" x2="580" y2="252" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* cross-section */
    + T(300, 276, "Natural levees (cross-section)", { fs: 15 })
    + `<path d="M20,350 L190,344 Q228,318 252,318 L268,368 L332,368 L348,318 Q372,318 410,344 L580,350 L580,396 L20,396 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + `<polygon points="262,350 338,350 332,368 268,368" fill="var(--blue)" fill-opacity="0.55" stroke="none"/>`
    + `<path d="M196,340 Q228,316 252,316" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M348,316 Q372,316 404,340" fill="none" stroke="var(--orange)" stroke-width="5" stroke-linecap="round"/>`
    + T(150, 306, "natural levee:", { c: "orange" })
    + T(150, 322, "coarse sand drops first", { fw: 600 })
    + T(490, 322, "fine mud spreads", { fw: 600 })
    + T(490, 338, "over the floodplain", { fw: 600 })
    + T(300, 388, "channel", { fs: 12 })
    + `</svg>`;

  const svgFloods = `<svg viewBox="0 0 600 370" role="img" aria-label="River valley cross-section: normal water stays in the channel; a flood spreads over the fertile floodplain where homes are built. A 100-year flood has a 1% chance each year and about a 63% chance in 100 years">`
    + `<defs></defs>`
    + T(300, 24, "Floodplain and the \"100-year flood\"", { fs: 17 })
    + `<rect x="110" y="38" width="380" height="54" rx="10" fill="var(--fill2)" stroke="var(--blue)" stroke-width="1.5"/>`
    + T(300, 60, "\"100-year flood\" ≠ once a century", { fs: 14 })
    + T(300, 81, "1% each year · 63% in 100 yrs", { fs: 14, c: "blue" })
    + `<path d="M10,110 L60,200 L230,200 L250,280 L350,280 L370,200 L540,200 L590,110 L590,312 L10,312 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<polygon points="40.6,165 60,200 230,200 250,280 350,280 370,200 540,200 559.4,165" fill="var(--blue)" fill-opacity="0.2" stroke="none"/>`
    + `<polygon points="240,240 250,280 350,280 360,240" fill="var(--blue)" fill-opacity="0.55" stroke="none"/>`
    + `<line x1="40.6" y1="165" x2="559.4" y2="165" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 4"/>`
    + `<line x1="240" y1="240" x2="360" y2="240" fill="none" stroke="var(--blue)" stroke-width="2" stroke-linecap="round"/>`
    + T(300, 157, "FLOOD level", { fs: 14, c: "blue" })
    + T(300, 233, "normal level", {})
    + T(300, 266, "river channel", {})
    + house(110, 200) + house(170, 200) + house(450, 200) + house(500, 200)
    + T(145, 222, "floodplain", { fs: 14 })
    + T(455, 222, "floodplain", { fs: 14 })
    + T(145, 240, "fertile, flat, near water", { fs: 12, fw: 600, c: "label2" })
    + T(455, 240, "built by past floods", { fs: 12, fw: 600, c: "label2" })
    + `<rect x="10" y="322" width="285" height="42" rx="8" fill="var(--fill2)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + `<rect x="305" y="322" width="285" height="42" rx="8" fill="var(--fill2)" stroke="var(--sep-opaque)" stroke-width="1"/>`
    + T(152, 340, "FLASH flood", { c: "orange" })
    + T(152, 356, "local · steep · minutes–hours", { fs: 12, fw: 600 })
    + T(447, 340, "REGIONAL river flood", { c: "blue" })
    + T(447, 356, "huge · flat · days–weeks", { fs: 12, fw: 600 })
    + `</svg>`;

  const svgLevees = `<svg viewBox="0 0 600 400" role="img" aria-label="Without levees a flood spreads wide and shallow over the floodplain; with levees the same water is squeezed higher and faster and pushed downstream; a levee breach floods the town behind it">`
    + `<defs>${mk("levees-ah-red", "red")}${mk("levees-ah-blue", "blue")}</defs>`
    + T(300, 22, "Levees: same water, squeezed", { fs: 17 })
    /* left panel: no levees */
    + T(155, 52, "No levees", { fs: 14 })
    + `<polygon points="24,128 286,128 286,150 210,150 190,185 120,185 100,150 24,150" fill="var(--blue)" fill-opacity="0.35" stroke="none"/>`
    + `<path d="M20,150 L100,150 L120,185 L190,185 L210,150 L290,150 L290,198 L20,198 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + T(155, 120, "wide &amp; shallow", { c: "blue" })
    + T(155, 216, "floodplain stores the water", { fs: 12, fw: 600, c: "label2" })
    + `<line x1="300" y1="40" x2="300" y2="226" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* right panel: with levees */
    + T(445, 52, "With levees", { fs: 14 })
    + `<polygon points="403.6,108 486.4,108 478,150 470,185 420,185 412,150" fill="var(--blue)" fill-opacity="0.55" stroke="none"/>`
    + `<path d="M310,150 L380,150 L392,100 L402,100 L412,150 L420,185 L470,185 L478,150 L488,100 L498,100 L510,150 L580,150 L580,198 L310,198 Z" fill="var(--fill)" stroke="var(--label)" stroke-width="2" stroke-linejoin="round"/>`
    + `<line x1="445" y1="172" x2="445" y2="122" fill="none" stroke="var(--red)" stroke-width="2.5" marker-end="url(#levees-ah-red)"/>`
    + T(392, 90, "levee", { fs: 12, fw: 600 }) + T(498, 90, "levee", { fs: 12, fw: 600 })
    + house(345, 150) + house(545, 150)
    + T(445, 216, "HIGHER &amp; FASTER water", { c: "red" })
    + `<line x1="20" y1="232" x2="580" y2="232" fill="none" stroke="var(--sep-opaque)" stroke-width="1.5"/>`
    /* bottom: map view with breach */
    + T(300, 250, "Map view: flood pushed downstream, and a breach", { fs: 14 })
    + `<rect x="30" y="276" width="540" height="30" fill="var(--blue)" fill-opacity="0.45" stroke="none"/>`
    + `<line x1="30" y1="272" x2="570" y2="272" fill="none" stroke="var(--label)" stroke-width="5"/>`
    + `<line x1="30" y1="310" x2="268" y2="310" fill="none" stroke="var(--label)" stroke-width="5"/>`
    + `<line x1="312" y1="310" x2="570" y2="310" fill="none" stroke="var(--label)" stroke-width="5"/>`
    + `<polygon points="270,308 310,308 352,372 228,372" fill="var(--blue)" fill-opacity="0.3" stroke="none"/>`
    + `<line x1="290" y1="312" x2="290" y2="350" fill="none" stroke="var(--blue)" stroke-width="2.5" marker-end="url(#levees-ah-blue)"/>`
    + `<line x1="70" y1="291" x2="200" y2="291" fill="none" stroke="var(--bg2)" stroke-width="2.5" marker-end="url(#levees-ah-blue)"/>`
    + `<line x1="400" y1="291" x2="530" y2="291" fill="none" stroke="var(--bg2)" stroke-width="2.5" marker-end="url(#levees-ah-blue)"/>`
    + T(140, 264, "upstream", { fs: 12, fw: 600, c: "label2" })
    + T(470, 264, "downstream gets the extra water", { fs: 12, fw: 600, c: "label2" })
    + T(140, 334, "LEVEE BREACH", { c: "red" })
    + T(140, 352, "water pours onto the", { fs: 12, fw: 600 })
    + T(140, 368, "\"protected\" town", { fs: 12, fw: 600 })
    + house(330, 362) + house(262, 362)
    + T(470, 344, "behind levees, land sinks", { fs: 12, fw: 600 })
    + T(470, 362, "and people feel safe", { fs: 12, fw: 600 })
    + `</svg>`;

  Object.assign(W.DIAGRAMS, {
    rivers: { svg: svgRivers, cap: "Steep, fast headwaters erode; gentle, slow reaches near sea level deposit. Over time the slope adjusts until erosion ≈ deposition: the graded (equilibrium) profile." },
    meanders: { svg: svgMeanders, cap: "Fast water on the outside of a bend erodes the cut bank; slow water inside builds a point bar, so bends migrate and can be cut off as oxbow lakes. Overflowing water drops coarse sand at the bank, building natural levees." },
    floods: { svg: svgFloods, cap: "The floodplain is the flat, fertile valley floor built by repeated floods. A \"100-year flood\" has a 1% chance every year, about 63% over 100 years; flash floods are local and fast, regional floods wide and slow." },
    levees: { svg: svgLevees, cap: "Levees squeeze the same water higher and faster and pass the flood downstream; behind them land sinks and people build, so a breach is catastrophic." }
  });

  /* ================= GLOSSARY ================= */
  const G = [
    { term: "Discharge", aka: ["stream discharge", "river discharge"],
      kid: "Discharge is how much water flows past one spot in a river every second. A big, fast river has a huge discharge; a trickle has a tiny one.",
      exam: "The volume of water passing a point in a channel per unit time (Q = width × depth × velocity, e.g., m³/s); higher discharge gives the river more capacity to transport sediment.",
      example: "During a flood, discharge rises sharply, so the river can move much more sediment.",
      remember: "Dis-CHARGE: the river 'charges' past you. Q = w × d × v.",
      related: ["rivers", "riverfloods"] },
    { term: "Sediment load", aka: ["sediment", "bed load", "suspended load"],
      kid: "Sediment load is all the dirt, sand, mud and pebbles a river is carrying along, like stuff riding on a conveyor belt.",
      exam: "The total amount of sediment (dissolved, suspended and bed load) a river transports; it increases with discharge and velocity.",
      example: "Faster water carries a greater sediment load; when it slows near the mouth, the load is deposited.",
      remember: "Load = what's loaded onto the river's truck.",
      related: ["rivers", "meanders"] },
    { term: "Base level", aka: ["ultimate base level"],
      kid: "Base level is the lowest a river can dig down to, usually the sea. A river can't cut below the water it flows into.",
      exam: "The lowest elevation to which a stream can erode its channel, generally sea level for rivers draining to the ocean.",
      example: "The long profile of a river flattens out as it approaches base level at the coast.",
      remember: "Base = bottom. The sea is the river's floor.",
      related: ["rivers"] },
    { term: "Graded profile", aka: ["equilibrium profile", "graded (equilibrium) profile", "graded river", "long profile"],
      kid: "A graded profile is the smooth shape a river settles into, steep up in the hills and gentle near the sea, where digging and dropping dirt balance out.",
      exam: "The concave-up longitudinal profile a river evolves toward, in which erosion and deposition are in balance along its length.",
      example: "Study guide: river profiles evolve to balance erosion and deposition, leading to an equilibrium state.",
      remember: "Graded = 'just right' slope: Goldilocks river.",
      related: ["rivers"] },
    { term: "Cut bank", aka: ["cutbank", "outer bank"],
      kid: "The cut bank is the outside edge of a river bend, where fast water keeps chewing the land away.",
      exam: "The steep, eroding bank on the outside of a meander bend, where flow velocity is highest.",
      example: "Houses built on a cut bank can lose their backyard as the meander migrates.",
      remember: "CUT = the river cuts the outside.",
      related: ["meanders"] },
    { term: "Point bar", aka: ["point bars", "inner bank deposit"],
      kid: "A point bar is a sandy beach on the inside of a river bend, where the slow water drops its sand.",
      exam: "A crescent-shaped deposit of sediment on the inside of a meander bend, where flow is slowest.",
      example: "Erosion of the cut bank plus growth of the point bar makes meanders migrate.",
      remember: "Point bar = parking spot for sand on the inside lane.",
      related: ["meanders"] },
    { term: "Oxbow lake", aka: ["oxbow", "oxbow lakes", "cutoff meander"],
      kid: "An oxbow lake is a U-shaped pond left behind when a river takes a shortcut and cuts off one of its loops.",
      exam: "A crescent-shaped lake formed when a meander loop is cut off from the main channel.",
      example: "The Mississippi floodplain is dotted with oxbow lakes marking old channel positions.",
      remember: "Shaped like the U-shaped collar on an ox's yoke.",
      related: ["meanders"] },
    { term: "Natural levee", aka: ["natural levees"],
      kid: "A natural levee is a low ridge of sand along a riverbank that the river builds itself, because floodwater slows down and drops its sand right at the edge.",
      exam: "A low ridge of coarse sediment deposited along a channel's banks when overbank floodwater loses velocity; finer sediment is carried farther onto the floodplain.",
      example: "Natural levees can raise a river above its floodplain, setting up avulsion.",
      remember: "Nature's own levee: the river builds its own walls.",
      related: ["meanders", "levees"] },
    { term: "Avulsion", aka: ["avulse", "avulsed", "channel switching"],
      kid: "Avulsion is when a river suddenly jumps out of its old path and makes a brand-new one, usually during a big flood.",
      exam: "The rapid abandonment of a river channel for a new, typically steeper or shorter course, often triggered by a flood or levee breach.",
      example: "The Mississippi tends to avulse toward the Atchafalaya; the Yellow River in China has avulsed many times.",
      remember: "Avulsion sounds like 'a vault': the river vaults into a new channel.",
      related: ["meanders", "levees"] },
    { term: "Channelization", aka: ["channelize", "channelizing", "channelized"],
      kid: "Channelization is when people straighten a river or line it with concrete to move water away faster. It can just send the flood to the next town faster.",
      exam: "Engineering modification of a river (straightening, deepening, lining) to increase flow capacity; it raises velocity and can worsen flooding downstream.",
      example: "Study guide: artificial measures such as building levees and channelizing rivers can make flooding worse.",
      remember: "Channel-ize = turn the river into a fast drainpipe.",
      related: ["levees"] },
    { term: "Recurrence interval", aka: ["return period", "recurrence intervals"],
      kid: "The recurrence interval is the average number of years between floods of a certain size. It's an average, not a schedule.",
      exam: "The average time between events of a given magnitude; its reciprocal is the annual exceedance probability (100-year → 1% per year).",
      example: "A 100-year recurrence interval means a 1% chance each year and ≈63% chance in any 100-year period.",
      remember: "Probability = 1 ÷ interval.",
      related: ["floods"] },
    { term: "Dam failure", aka: ["dam break", "dam collapse", "dam failures"],
      kid: "A dam failure is when a dam breaks and lets out a whole lake of water at once, flooding everything downstream.",
      exam: "The collapse or breach of a dam that releases stored reservoir water suddenly; not entirely a natural disaster, but a major hazard where dams are poorly built or maintained.",
      example: "Johnstown, PA (1889): the South Fork Dam failed and ~2,200 people died.",
      remember: "Bad dam + big rain = whole lake at once.",
      related: ["levees"] },
    { term: "Atchafalaya", aka: ["Atchafalaya River", "Old River Control Structure"],
      kid: "The Atchafalaya is a river in Louisiana that offers the Mississippi a shorter, steeper way to the sea. The Mississippi 'wants' to switch to it, so engineers built gates to stop it.",
      exam: "A Louisiana distributary offering a shorter, steeper path to the Gulf; the Mississippi would likely avulse into it without the Old River Control Structure.",
      example: "Classic example of avulsion pressure on a major river.",
      remember: "Say 'uh-CHAF-uh-LIE-uh'. The shortcut the Mississippi keeps eyeing.",
      related: ["meanders", "levees"] },
    { term: "Johnstown flood", aka: ["Johnstown", "South Fork Dam", "1889 Johnstown flood"],
      kid: "In 1889 a badly kept dam above Johnstown, Pennsylvania broke after heavy rain, and a wall of water killed about 2,200 people.",
      exam: "The 1889 failure of the poorly maintained South Fork Dam above Johnstown, PA, after heavy rain; ~2,200 deaths. A classic dam-failure disaster.",
      example: "Shows why dam failures, though not entirely natural, are a major river hazard.",
      remember: "1889 Johnstown = dam + neglect + rain.",
      related: ["levees", "riverfloods"] }
  ];
  const taken = new Set();
  W.GLOSSARY.forEach((g) => [g.term].concat(g.aka || []).forEach((n) => taken.add(String(n).toLowerCase())));
  G.forEach((g) => {
    if (taken.has(g.term.toLowerCase())) return;
    const aka = (g.aka || []).filter((n) => !taken.has(n.toLowerCase()));
    W.GLOSSARY.push(Object.assign({}, g, { aka, cat: "Floods", first: false }));
    [g.term].concat(aka).forEach((n) => taken.add(n.toLowerCase()));
  });

  /* ================= MUSTKNOW ================= */
  W.MUSTKNOW.push({
    group: "Rivers & floods",
    items: [
      { k: "Discharge and sediment load", v: "Greater discharge (faster water) → can carry a greater sediment load; slowing water deposits", trick: "'Speedy Scoops, Slowpoke Drops.'" },
      { k: "Equilibrium (graded) river profile", v: "Profile evolves until erosion ≈ deposition: steep upstream, gentle downstream to base level (sea level)", trick: "'Goldilocks slope: not too steep, not too flat.'" },
      { k: "Meander banks", v: "Outside of bend fast → cut bank erodes; inside slow → point bar deposits; cut-off loops → oxbow lakes", trick: "'Outside Cuts, Inside Builds.'" },
      { k: "Natural levees and avulsion", v: "Overflow slows at the bank → coarse sediment ridges; avulsion = river jumps to a steeper path (Mississippi → Atchafalaya). Rivers are not static", trick: "'Rivers build walls, then jump them.'" },
      { k: "100-year flood: chance in 100 years", v: "1% each year (not once a century); ≈63% chance of at least one in 100 years (1 − 0.99¹⁰⁰); 10,000-year = 1 in 10,000 per year", trick: "'One a year, sixty-three a century.'" },
      { k: "Regional river flooding", v: "Excessive rain from tropical or midlatitude cyclones over low, flat land with large floodplains; days–weeks", trick: "'Big storm, flat land, long wait.'" },
      { k: "Why people live on floodplains", v: "Flat, fertile flood-deposited soil and near water, but dangerous", trick: "'Great dirt, wet feet.'" },
      { k: "Levees, channelization, dams", v: "Can make floods worse: higher, faster water pushed downstream, land sinks, false security; dam failures (Johnstown 1889) are a human-made river hazard", trick: "'Squeeze the hose, soak the neighbor.'" }
    ]
  });

  /* ================= PLAN HOOK ================= */
  W.RIVERS_IDS = ["rivers", "meanders", "floods", "riverfloods", "levees"];
})();
