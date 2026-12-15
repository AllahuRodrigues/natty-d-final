/* Quantitative practice for the EPS 1000 final. Every problem is a homework problem (HW1-HW8 solutions)
   or a round-number version of one, because Prof. Long said the exam's quantitative question will be
   "very closely modeled" on a homework problem, with the formula given and round numbers (10, 100).
   Memorize only F = ma and the units N, J, W. */
window.FORMULAS = [
  { id: "f-fma", name: "Newton's second law (memorize this one)", eq: "F = m a", vars: [["F", "force", "N = kg·m/s²"], ["m", "mass", "kg"], ["a", "acceleration", "m/s²"]], when: "Any time you need the units of force, or a force from a mass.", trap: "Weight is a force: mg, not m.", cid: "workpower", source: "Study guide; Prof. Long on Ed" },
  { id: "f-work", name: "Work", eq: "W = F × d", vars: [["W", "work (= energy)", "J = N·m"], ["F", "force", "N"], ["d", "distance moved", "m"]], when: "Lifting or pushing something a distance (the apple lifted 1 m in class).", trap: "The study guide's 'force times energy' is a typo. It's force times distance.", cid: "workpower", source: "Study guide (typo corrected on Ed)" },
  { id: "f-power", name: "Power", eq: "P = E / t", vars: [["P", "power", "W = J/s"], ["E", "energy", "J"], ["t", "time", "s"]], when: "Energy per second: storms, Earth's heat flow, a home's electricity.", trap: "Convert time to seconds first.", cid: "workpower", source: "HW1, HW7" },
  { id: "f-ke", name: "Kinetic energy", eq: "KE = ½ m v²", vars: [["m", "mass", "kg"], ["v", "speed", "m/s"]], when: "Moving things: the Moon, ejecta, asteroids, wind.", trap: "Square the speed. Doubling v gives 4× the energy.", cid: "energyforms", source: "HW1 Q1" },
  { id: "f-pe", name: "Potential energy", eq: "PE = m g h", vars: [["g", "gravity", "≈ 10 m/s²"], ["h", "height", "m"]], when: "Height gained or lost; KE turning into PE (volcanic jet height).", trap: "Use g = 10 m/s² for round numbers.", cid: "energyforms", source: "HW4 Q3" },
  { id: "f-rho", name: "Mass from density", eq: "m = ρ × V   (sphere: V = 4/3 π R³)", vars: [["ρ", "density", "kg/m³"], ["V", "volume", "m³"]], when: "You know a size and a density and need a mass.", trap: "Convert km³ to m³: 1 km³ = 10⁹ m³.", cid: "probsolve", source: "HW1 Q1c, Q2a" },
  { id: "f-heat", name: "Sensible heat", eq: "E = m c ΔT   (heat capacity C = m c)", vars: [["c", "specific heat", "J/(kg·K)"], ["ΔT", "temperature change", "K or °C"]], when: "Energy warms something without a phase change.", trap: "A change of 1 K equals a change of 1 °C.", cid: "heatcap", source: "HW1 Q2, HW6 Q1" },
  { id: "f-latent", name: "Latent heat", eq: "E = L × m", vars: [["L", "latent heat", "J/kg"], ["m", "mass that melts, evaporates or condenses", "kg"]], when: "Melting ice, evaporating or condensing water (storms!).", trap: "No temperature change during the phase change itself.", cid: "heatcap", source: "HW1 Q2c, HW6 Q1, HW7 Q1" },
  { id: "f-iso", name: "Isostasy (floating cork / iceberg)", eq: "ρc h = (ρm − ρc) H", vars: [["h", "height above the mantle", "m"], ["H", "root depth", "m"], ["ρc, ρm", "crust and mantle density", "kg/m³"]], when: "Mountain roots, icebergs, continents floating on the mantle.", trap: "The divisor is the DIFFERENCE in densities.", cid: "isostasy", source: "HW2 Q1" },
  { id: "f-stokes", name: "Sinking blob in a viscous mantle", eq: "w = (ρ1 − ρ0) R² g / (3 μ)", vars: [["w", "sinking speed", "m/s"], ["μ", "viscosity", "Pa·s = kg/(m·s)"], ["R", "radius", "m"]], when: "Slab or blob sinking through the mantle at terminal speed (gravity = drag).", trap: "Higher viscosity (colder) means slower; hotter mantle means faster.", cid: "viscosity", source: "HW2 Q3" },
  { id: "f-speed", name: "Speed, distance, time", eq: "v = d / t", vars: [["d", "distance", "m or cm"], ["t", "time", "s or yr"]], when: "Plate speeds, wave travel times, crossing an ocean.", trap: "Keep units matched (cm with yr, m with s).", cid: "probsolve", source: "HW2 Q4" },
  { id: "f-vwave", name: "Seismic wave speed", eq: "V = √(E / ρ)", vars: [["E", "stiffness (incompressibility)", "N/m²"], ["ρ", "density", "kg/m³"]], when: "Stiffer material → faster waves; denser → slower.", trap: "Found by matching units: the kg must cancel.", cid: "waves", source: "HW3 Q1" },
  { id: "f-loc", name: "Distance to an earthquake", eq: "D = Δt / (1/Vs − 1/Vp)", vars: [["Δt", "S minus P arrival time", "s"], ["Vp, Vs", "P and S speeds", "km/s"]], when: "Locating an earthquake from the S–P delay; 3 stations' circles meet at the epicenter.", trap: "S is slower, so 1/Vs is the bigger number; subtract in that order.", cid: "seismogram", source: "HW3 Q2" },
  { id: "f-mag", name: "Magnitude is logarithmic", eq: "+1 magnitude = 10 × the wave amplitude", vars: [["M", "magnitude", "no units"]], when: "Comparing shaking between earthquakes.", trap: "+2 magnitude is 100×, not 20×.", cid: "hypo", source: "HW3 Q3e" },
  { id: "f-jet", name: "Volcanic jet", eq: "P = ρ w²  and  ½ w² = g H", vars: [["P", "gas pressure", "Pa"], ["w", "jet speed", "m/s"], ["H", "jet height", "m"]], when: "How fast and how high an eruption jet goes.", trap: "Mass cancels in ½mw² = mgH.", cid: "eruptions", source: "HW4 Q3" },
  { id: "f-bal", name: "Planet energy balance (explain only)", eq: "(1 − α) F πR² = σ T⁴ 4πR²", vars: [["α", "albedo", "0 to 1"], ["F", "sunlight at the planet", "W/m²"], ["σ", "Stefan's constant", "W/(m²K⁴)"]], when: "Why a planet has a steady temperature; Prof. Long said she won't ask you to calculate this, only explain it.", trap: "In: a disk (πR²). Out: the whole sphere (4πR²).", cid: "energy", source: "HW5 Q1" },
  { id: "f-storm", name: "Thunderstorm power", eq: "P = L ρ (π R²) ḣ", vars: [["L", "latent heat", "J/kg"], ["ḣ", "rainfall rate", "m/s"], ["R", "storm radius", "m"]], when: "Power from condensing rain.", trap: "Rain rate must be in m/s.", cid: "power", source: "HW7 Q1a" },
  { id: "f-torn", name: "Tornado power", eq: "P = ρ π r H v³", vars: [["r, H", "vortex radius and height", "m"], ["v", "wind speed", "m/s"]], when: "Kinetic-energy power of a tornado; depends on v³.", trap: "5% faster wind → 1.05³ ≈ 1.16 → 16% more power.", cid: "power", source: "HW7 Q1b" },
  { id: "f-dp", name: "Wind from a pressure low", eq: "ΔP = ρ v²", vars: [["ΔP", "pressure drop", "Pa"], ["ρ", "air density", "≈ 1 kg/m³"]], when: "Hurricane wind speed from its central pressure.", trap: "v = √(ΔP/ρ).", cid: "hurricane", source: "HW7 Q2" },
  { id: "f-sea", name: "Sea-level rise", eq: "h = V / A   (ocean area ≈ ⅔ × 4πR²)", vars: [["V", "melted water volume", "m³"], ["A", "ocean area", "m²"]], when: "Melting ice spread over the oceans.", trap: "1 km³ = 10⁹ m³.", cid: "humans", source: "HW6 Q3" },
  { id: "f-tsu", name: "Shallow-water (tsunami) wave speed", eq: "v = √(g D)", vars: [["D", "water depth", "m"], ["g", "gravity", "10 m/s²"]], when: "Tsunamis are shallow-water waves (wavelength ≫ depth). Shallower water → slower → wave bunches up and grows.", trap: "D is the ocean depth, not the wave height.", cid: "tsunami", source: "HW8 Q1a" },
  { id: "f-deep", name: "Deep-water wave speed", eq: "v = g T / (2π)", vars: [["T", "wave period", "s"]], when: "Wind waves (wavelength ≪ depth): longer period → faster.", trap: "Long-period waves arrive first.", cid: "oceanwaves", source: "HW8 Q1b" },
  { id: "f-flood", name: "Flood odds", eq: "chance per year = 1/N;  at least once in n years = 1 − (1 − 1/N)ⁿ", vars: [["N", "recurrence interval", "years"]], when: "100-year, 500-year floods.", trap: "A 100-year flood is a 1% chance every year, not once a century.", cid: "floods", source: "HW8 Q3a; study guide (63%)" }
];

window.MATH = [];
(function () {
  const M = window.MATH;
  const add = (topic, cid, level, q, given, steps, answer, check, trap, source) => M.push({ id: "q" + String(M.length + 1).padStart(2, "0"), topic, cid, level, q, given, steps, answer, check, trap, source });

  /* ---------- Units and energy ---------- */
  add("Units and energy", "workpower", 1, "Using only F = ma, work = force × distance and power = energy per time, find the units of force, energy and power in kg, m and s.", ["F = m a", "W = F × d", "P = E / t"],
    ["Force = mass × acceleration = kg × m/s². That unit is called a newton: 1 N = 1 kg·m/s².", "Work (energy) = force × distance = N × m = kg·m²/s². That is a joule: 1 J = 1 N·m.", "Power = energy ÷ time = J/s = kg·m²/s³. That is a watt: 1 W = 1 J/s."],
    "N = kg·m/s², J = N·m = kg·m²/s², W = J/s = kg·m²/s³", "Each one is the one before it times or divided by something you can name: × distance, ÷ time.", "Mixing up energy (J) and power (W): power is how FAST energy is used.", "Prof. Long on Ed: know these four units; build them from F = ma");
  add("Units and energy", "workpower", 1, "You lift a 1 kg apple straight up 1 m (g = 10 m/s²) in 2 seconds. How much work did you do, and what was your power?", ["m = 1 kg", "g = 10 m/s²", "d = 1 m", "t = 2 s"],
    ["The force you push with equals the apple's weight: F = m g = 1 kg × 10 m/s² = 10 N.", "Work = F × d = 10 N × 1 m = 10 J.", "Power = work ÷ time = 10 J ÷ 2 s = 5 W."],
    "Work = 10 J; power = 5 W", "Faster lifting = same work, more power.", "Using mass (1 kg) as the force. The force is the weight, mg.", "The lifted-apple example from class (cited by Prof. Long on Ed)");
  add("Units and energy", "energyforms", 2, "The Moon is 3.84 × 10⁸ m from Earth's center and takes 27.3 days to orbit. What is its orbital speed in m/s and mph (1 m/s ≈ 2 mph)?", ["r = 3.84 × 10⁸ m", "T = 27.3 days", "circumference = 2πr"],
    ["Distance around the orbit: C = 2πr = 2 × 3.14 × 3.84 × 10⁸ m ≈ 2.41 × 10⁹ m.", "Time in seconds: 27.3 × 24 × 60 × 60 ≈ 2.36 × 10⁶ s.", "Speed = distance ÷ time = 2.41 × 10⁹ ÷ 2.36 × 10⁶ ≈ 1.0 × 10³ m/s (1023 m/s).", "In mph: ≈ 1000 × 2 ≈ 2000 mph (exactly ≈ 2300 mph with 2.24)."],
    "≈ 1000 m/s ≈ 2300 mph", "10⁹ ÷ 10⁶ = 10³, so about a thousand m/s. Fast, but the orbit is huge.", "Forgetting to turn days into seconds.", "HW1 Q1a");
  add("Units and energy", "energyforms", 2, "The Moon (mass 7.35 × 10²² kg) moves at about 1000 m/s. What is its kinetic energy?", ["m = 7.35 × 10²² kg", "v ≈ 1.0 × 10³ m/s (1023 m/s exactly)", "KE = ½ m v²"],
    ["Square the speed: (10³)² = 10⁶ m²/s².", "Multiply by the mass: 7.35 × 10²² × 10⁶ = 7.35 × 10²⁸.", "Take half: ≈ 3.7 × 10²⁸ J. With v = 1023 m/s the homework gets 3.85 × 10²⁸ J."],
    "KE ≈ 3.85 × 10²⁸ J", "Exponents: 22 + 6 = 28. A gigantic number for a gigantic moving object.", "Forgetting to square v, or forgetting the ½.", "HW1 Q1b");
  add("Units and energy", "energyforms", 2, "A chunk of Moon ejecta is a sphere of radius 100 m, density 3300 kg/m³, moving at 1023 m/s. Find its mass and kinetic energy. How many tonnes of TNT is that (1 kg TNT = 4 × 10⁶ J)?", ["R = 100 m", "ρ = 3300 kg/m³", "v = 1023 m/s", "V = 4/3 π R³", "1 tonne = 1000 kg"],
    ["Volume: 4/3 × 3.14 × (100 m)³ = 4.19 × 10⁶ m³.", "Mass = ρ × V = 3300 × 4.19 × 10⁶ ≈ 1.38 × 10¹⁰ kg.", "KE = ½ × 1.38 × 10¹⁰ × (1023)² ≈ 7.2 × 10¹⁵ J.", "TNT: 7.2 × 10¹⁵ J ÷ 4 × 10⁶ J/kg = 1.8 × 10⁹ kg = 1.8 × 10⁶ tonnes."],
    "m ≈ 1.4 × 10¹⁰ kg; KE ≈ 7.2 × 10¹⁵ J ≈ 1.8 million tonnes of TNT", "A 200 m rock at orbital speed is like a big nuclear weapon. That's why impacts are hazards.", "Cubing 100 m gives 10⁶ m³, not 300.", "HW1 Q1c-d");
  add("Units and energy", "impacteffects", 2, "An asteroid of mass 10¹² kg hits Earth at 2 × 10⁴ m/s. What is its kinetic energy, and how many kg of TNT (4 × 10⁶ J/kg) is that?", ["m = 10¹² kg", "v = 2 × 10⁴ m/s", "KE = ½ m v²"],
    ["v² = (2 × 10⁴)² = 4 × 10⁸.", "m v² = 10¹² × 4 × 10⁸ = 4 × 10²⁰.", "KE = ½ × 4 × 10²⁰ = 2 × 10²⁰ J.", "TNT: 2 × 10²⁰ ÷ 4 × 10⁶ = 5 × 10¹³ kg (50 billion tonnes)."],
    "KE = 2 × 10²⁰ J ≈ 5 × 10¹³ kg TNT", "Speed matters most: it's squared.", "Writing (2 × 10⁴)² as 2 × 10⁸; square the 2 as well → 4 × 10⁸.", "Round-number version of HW1 Q1 (impact energy)");
  add("Heat and latent heat", "heatcap", 2, "Lake Michigan holds 5000 km³ of water (density 1000 kg/m³, specific heat 4000 J/(kg·K)). Find its mass and heat capacity, and how much 7.2 × 10¹⁵ J would warm it.", ["V = 5000 km³", "ρ = 1000 kg/m³", "c = 4000 J/(kg·K)", "E = 7.2 × 10¹⁵ J"],
    ["Convert: 1 km³ = (1000 m)³ = 10⁹ m³, so V = 5 × 10¹² m³.", "Mass = ρV = 1000 × 5 × 10¹² = 5 × 10¹⁵ kg.", "Heat capacity C = m c = 5 × 10¹⁵ × 4000 = 2 × 10¹⁹ J/K.", "ΔT = E / C = 7.2 × 10¹⁵ / 2 × 10¹⁹ ≈ 3.6 × 10⁻⁴ K."],
    "C = 2 × 10¹⁹ J/K; ΔT ≈ 0.0004 K (tiny)", "Water's huge heat capacity soaks up energy with almost no warming.", "Forgetting km³ → m³ (a factor of 10⁹).", "HW1 Q2a-b");
  add("Heat and latent heat", "heatcap", 2, "The same 7.2 × 10¹⁵ J melts Greenland ice instead (latent heat of melting 3 × 10⁵ J/kg). What mass melts? If melting all 3 × 10¹⁸ kg of Greenland raises sea level 7 m, how much does this raise it?", ["E = 7.2 × 10¹⁵ J", "L = 3 × 10⁵ J/kg", "all of Greenland: 3 × 10¹⁸ kg → 7 m"],
    ["Mass melted = E / L = 7.2 × 10¹⁵ / 3 × 10⁵ = 2.4 × 10¹⁰ kg.", "Sea level scales with mass melted: h / 7 m = 2.4 × 10¹⁰ / 3 × 10¹⁸.", "h = 7 m × 8 × 10⁻⁹ ≈ 5.6 × 10⁻⁸ m."],
    "≈ 2.4 × 10¹⁰ kg melted; sea level up ≈ 6 × 10⁻⁸ m (nothing)", "A proportion: fraction of the ice melted = fraction of the 7 m.", "Using E = mcΔT here; melting is latent heat, E = L m.", "HW1 Q2c");
  add("Heat and latent heat", "latent", 2, "A 1 kg parcel of humid air holds 15 g of water vapor. All of it condenses (latent heat 2.5 × 10⁶ J/kg), and the heat warms the air (specific heat 1000 J/(kg·K)). How much heat is released, and how much does the air warm?", ["m_air = 1 kg", "m_water = 15 g = 1.5 × 10⁻² kg", "L = 2.5 × 10⁶ J/kg", "c = 1000 J/(kg·K)"],
    ["Heat released = L × m_water = 2.5 × 10⁶ × 1.5 × 10⁻² = 3.75 × 10⁴ J.", "Warming: ΔT = heat / (c × m_air) = 3.75 × 10⁴ / (1000 × 1) = 37.5 K.", "Starting at 15 °C, the parcel ends at 52.5 °C."],
    "37,500 J released; air warms by 37.5 °C", "Condensation RELEASES heat: that's the storm engine (boosted upwelling).", "Saying condensation absorbs heat.", "HW6 Q1a-b");
  add("Heat and latent heat", "boost", 3, "That parcel warmed from 288 K to 325.5 K at constant pressure (ρ ∝ 1/T). Starting density was 1 kg/m³, surrounding air 1.2 kg/m³. Find the new density, the new volume, and the new buoyancy force V(ρ0 − ρ)g with g = 10 m/s².", ["ρ1 = 1 kg/m³", "T1 = 288 K, T2 = 325.5 K", "ρ0 = 1.2 kg/m³", "m = 1 kg"],
    ["New density: ρ2 = ρ1 × T1/T2 = 1 × 288/325.5 ≈ 0.885 kg/m³.", "New volume: V2 = m/ρ2 = 1/0.885 ≈ 1.13 m³.", "Buoyancy: F = 1.13 × (1.2 − 0.885) × 10 ≈ 3.6 N (it was 1 × 0.2 × 10 = 2 N before)."],
    "ρ2 ≈ 0.885 kg/m³, V2 ≈ 1.13 m³, buoyancy ≈ 3.6 N (up from 2 N)", "Latent heat made the parcel lighter and pushed it up harder: positive feedback.", "Use Kelvin in the ratio, not °C.", "HW6 Q1c-e");
  add("Heat and latent heat", "vapor", 2, "At 27 °C water's vapor pressure is about 40 mbar. Saturated air holds about 0.622 × P_vap/P_air kg of water per kg of air. How much water can 1 kg of sea-level air (1 bar = 1000 mbar) hold?", ["P_vap = 40 mbar", "P_air = 1000 mbar"],
    ["Ratio: 40 / 1000 = 0.04.", "0.622 × 0.04 ≈ 0.025 kg."],
    "≈ 0.025 kg (25 g) of water per kg of air", "Warm tropical air holds a lot of water: hurricane fuel. At 0 °C (≈ 6 mbar) it's 6× less.", "Mixing mbar with bar; make the units match first.", "HW6 Q2d");

  /* ---------- Earth's interior and plates ---------- */
  add("Earth's interior and plates", "srcs", 2, "Earth's interior gives off 46 TW = 4.6 × 10¹³ W. Earth's radius is 6.4 × 10⁶ m. What is the average heat flux (W/m²)?", ["Q = 4.6 × 10¹³ W", "R = 6.4 × 10⁶ m", "area = 4πR²"],
    ["Area = 4 × 3.14 × (6.4 × 10⁶)² ≈ 5.1 × 10¹⁴ m².", "Flux = 4.6 × 10¹³ / 5.1 × 10¹⁴ ≈ 0.09 W/m²."],
    "≈ 0.09 W/m²", "Tiny per square meter, which is why geothermal power needs special hot spots. Sunlight is about 4000× the interior heat.", "Using πR² (a disk) instead of the whole sphere's surface.", "HW1 Q3a");
  add("Earth's interior and plates", "srcs", 3, "A home uses 11,000 kWh per year. In watts, that's about 1250 W. At 0.09 W/m² from Earth's interior, how much ground area would it need? How long would each side of a square patch be?", ["P = 1250 W", "q = 0.09 W/m²"],
    ["1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J, so 11,000 kWh/yr ÷ 3.16 × 10⁷ s/yr ≈ 1250 W.", "Area = P / q = 1250 / 0.089 ≈ 1.4 × 10⁴ m².", "Side = √(1.4 × 10⁴) ≈ 119 m."],
    "≈ 1.4 × 10⁴ m², a square about 120 m on a side", "That's bigger than a football field, for one house.", "kWh is energy, not power; divide by the seconds in a year.", "HW1 Q3b");
  add("Earth's interior and plates", "isostasy", 1, "Ice has density 900 kg/m³ and water 1000 kg/m³. What fraction of an iceberg is underwater?", ["ρ_ice = 900 kg/m³", "ρ_water = 1000 kg/m³"],
    ["Floating means weight = buoyancy: ρ_ice × V_total × g = ρ_water × V_under × g.", "So V_under / V_total = ρ_ice / ρ_water = 900 / 1000 = 0.9."],
    "90% underwater (10% sticks out)", "Ice is only a bit less dense than water, so most of it sinks in. Continents float on the mantle the same way.", "Flipping the ratio (that would be more than 100%).", "Study guide: the iceberg isostasy problem");
  add("Earth's interior and plates", "isostasy", 2, "A mountain range stands 4 km high. Crust density 2700 kg/m³, mantle 3300 kg/m³. How deep is its root? (Formula given: H = ρc h / (ρm − ρc).)", ["h = 4 km", "ρc = 2700", "ρm = 3300", "H = ρc h / (ρm − ρc)"],
    ["Weight of the part above (ρc A h g) is held up by the buoyant root ((ρm − ρc) A H g).", "Cancel A and g: ρc h = (ρm − ρc) H.", "H = 2700 × 4 km / (3300 − 2700) = 10,800 / 600 = 18 km."],
    "Root ≈ 18 km deep (4.5× the height)", "Mountains have deep roots, like icebergs.", "Dividing by ρm instead of the difference ρm − ρc.", "HW2 Q1c");
  add("Earth's interior and plates", "isostasy", 1, "Same densities (crust 2700, mantle 3300), but the mountains are 2 km high. How deep is the root?", ["h = 2 km", "H = ρc h / (ρm − ρc)"],
    ["Difference in densities: 3300 − 2700 = 600.", "H = 2700 × 2 / 600 = 5400 / 600 = 9 km."],
    "9 km", "Half the height → half the root (it's proportional).", "", "Round-number version of HW2 Q1");
  add("Earth's interior and plates", "viscosity", 1, "Viscous drag is F = 4πμRw (F in N, R in m, w in m/s). Use units to find the units of viscosity μ.", ["N = kg·m/s²", "F = 4π μ R w"],
    ["Solve for μ: μ = F / (4π R w). 4π has no units.", "Units: (kg·m/s²) ÷ (m × m/s) = kg·m/s² × s/m² = kg/(m·s).", "That's the same as N·s/m² = Pa·s."],
    "μ in kg/(m·s) = Pa·s", "Pascal-seconds: the unit of 'stickiness'.", "Don't look it up: rearrange and cancel the units.", "HW2 Q3a");
  add("Earth's interior and plates", "viscosity", 3, "A slab blob (radius 5 × 10⁴ m) is 50 kg/m³ denser than the mantle (viscosity 10²⁰ Pa·s). Using w = Δρ R² g / (3μ) with g = 10, find its sinking speed in m/s and in cm/yr (1 yr ≈ 3 × 10⁷ s).", ["Δρ = 50 kg/m³", "R = 5 × 10⁴ m", "μ = 10²⁰ Pa·s", "g = 10 m/s²"],
    ["R² = 2.5 × 10⁹.", "Top: 50 × 2.5 × 10⁹ × 10 = 1.25 × 10¹².", "Bottom: 3 × 10²⁰.", "w = 1.25 × 10¹² / 3 × 10²⁰ ≈ 4 × 10⁻⁹ m/s.", "Per year: 4 × 10⁻⁹ m/s × 100 cm/m × 3 × 10⁷ s/yr ≈ 12 cm/yr (homework: 12.9 cm/yr with g = 9.8)."],
    "≈ 4 × 10⁻⁹ m/s ≈ 10–13 cm/yr", "About the speed of plate motion (~10 cm/yr), as fast as fingernails grow.", "Forgetting to square R, or to convert seconds to years.", "HW2 Q3c");
  add("Earth's interior and plates", "convection2", 1, "If the mantle were hotter (as in the past), what happens to its viscosity, and to how fast slabs sink and plates move?", ["w = Δρ R² g / (3μ)"],
    ["Hotter things are runnier (honey), so viscosity μ goes DOWN.", "μ is on the bottom of the formula, so smaller μ means larger w.", "So slabs sink faster and plate tectonics was likely faster in the past."],
    "Lower viscosity → faster sinking → faster plates in the past", "Inverse relationship: halve μ, double w.", "", "HW2 Q3d");
  add("Earth's interior and plates", "lithoplates", 1, "The Pacific/Nazca plate is about 4.5 × 10⁸ cm wide from ridge to trench and about 5 × 10⁷ years old where it subducts. How fast does it move?", ["d = 4.5 × 10⁸ cm (≈ 2800 miles)", "t = 5 × 10⁷ yr"],
    ["Speed = distance ÷ time.", "4.5 × 10⁸ / 5 × 10⁷ = 0.9 × 10 = 9 cm/yr."],
    "≈ 9 cm/yr", "Same ballpark as the slab calculation (~10 cm/yr).", "2800 miles × 1.6 = 4500 km = 4.5 × 10⁸ cm.", "HW2 Q4b");
  add("Earth's interior and plates", "lithoplates", 1, "A plate moves 10 cm/yr. How far does it go in 1 million years, in km?", ["v = 10 cm/yr", "t = 10⁶ yr"],
    ["Distance = 10 × 10⁶ = 10⁷ cm.", "10⁷ cm = 10⁵ m = 100 km."],
    "100 km", "cm → m: ÷100; m → km: ÷1000.", "", "Round-number version of HW2 Q4");
  add("Earth's interior and plates", "convection2", 3, "Mantle cooling: Q ≈ w A ρ c ΔT. With Q = 3.8 × 10¹³ W, A = 4 × 10¹² m², ρ = 3000, c = 1000, ΔT = 1000 K, find the slab speed w.", ["w = Q / (A ρ c ΔT)"],
    ["Bottom: 4 × 10¹² × 3 × 10³ × 10³ × 10³ = 1.2 × 10²².", "w = 3.8 × 10¹³ / 1.2 × 10²² ≈ 3.2 × 10⁻⁹ m/s.", "× 100 × 3.15 × 10⁷ ≈ 10 cm/yr."],
    "≈ 3 × 10⁻⁹ m/s ≈ 10 cm/yr", "A third method that agrees: plates move ~10 cm/yr.", "", "HW2 Q4c");

  /* ---------- Earthquakes ---------- */
  add("Earthquakes", "waves", 2, "Wave speed depends on stiffness E (N/m²) and density ρ (kg/m³). By units alone, how must they combine to give m/s? Then find the speed in mantle rock (E = 2 × 10¹¹, ρ = 3300).", ["E in N/m² = kg/(m·s²)", "ρ in kg/m³"],
    ["Both have kg, so divide to cancel it: E/ρ has units (kg/(m·s²)) ÷ (kg/m³) = m²/s².", "Take the square root to get m/s: V = √(E/ρ).", "Mantle rock: √(2 × 10¹¹ / 3300) = √(6 × 10⁷) ≈ 7800 m/s."],
    "V = √(E/ρ); mantle rock ≈ 7800 m/s (air ≈ 340, water ≈ 1500)", "Stiffer → faster; denser → slower. Makes sense.", "", "HW3 Q1");
  add("Earthquakes", "seismogram", 2, "Station A sees S arrive 60 s after P; station B sees a 240 s gap. P waves go 5 km/s, S waves 3 km/s. How far is the earthquake from each station?", ["Δt_A = 60 s", "Δt_B = 240 s", "Vp = 5 km/s, Vs = 3 km/s", "D = Δt / (1/Vs − 1/Vp)"],
    ["1/Vs − 1/Vp = 1/3 − 1/5 = 5/15 − 3/15 = 2/15 s/km.", "Station A: D = 60 ÷ (2/15) = 60 × 15/2 = 450 km.", "Station B: D = 240 × 15/2 = 1800 km.", "Check A: P takes 450/5 = 90 s, S takes 450/3 = 150 s, gap 60 s. ✓"],
    "450 km from A, 1800 km from B", "Bigger S–P gap = farther away.", "Subtracting the speeds (5 − 3) instead of the 1/speeds.", "HW3 Q2a");
  add("Earthquakes", "seismogram", 1, "P waves travel 6 km/s and S waves 3 km/s. A station records a 100 s S–P gap. How far away is the earthquake?", ["Vp = 6 km/s", "Vs = 3 km/s", "Δt = 100 s"],
    ["1/3 − 1/6 = 2/6 − 1/6 = 1/6 s/km.", "D = 100 ÷ (1/6) = 600 km."],
    "600 km", "Every second of S–P gap here means 6 km of distance.", "", "Round-number version of HW3 Q2");
  add("Earthquakes", "seismogram", 2, "Two stations give two circles (radius 450 km around A at (0,0), 1800 km around B at (2000,0)) that cross at about (240, 380) and (240, −380). A third station at (250, −1000) also sees a 60 s S–P gap. Which crossing is the epicenter?", ["Station C at (250, −1000) km", "Δt_C = 60 s → 450 km circle"],
    ["60 s means C's circle has the same 450 km radius as A's.", "Draw it: a 450 km circle around (250, −1000) reaches up to about y = −550, close to the lower crossing and nowhere near the upper one.", "So the epicenter is the crossing that all three circles (nearly) share: (240, −380)."],
    "The lower point, about (240 km, −380 km)", "Two stations give two possible points; the third station picks one.", "Graph paper would be provided on the exam (Prof. Long on Ed).", "HW3 Q2c-d");
  add("Earthquakes", "hypo", 1, "An M7 earthquake makes the road roll up and down 3 cm. How big are the road waves in an M8? An M9?", ["+1 magnitude = 10 × amplitude"],
    ["M8 is one step up: 3 cm × 10 = 30 cm.", "M9 is two steps up: 3 cm × 100 = 300 cm = 3 m (taller than a person)."],
    "M8: 30 cm; M9: 3 m", "Logarithmic: each step multiplies by 10.", "M9 is not 3× an M7; it's 100× the amplitude.", "HW3 Q3e");

  /* ---------- Volcanoes ---------- */
  add("Volcanoes", "eruptions", 2, "Gas pressure P (Pa = kg/(m·s²)) drives a jet of density ρ (kg/m³) at speed w (m/s). Use units to find how P depends on ρ and w.", ["P = ρᵐ wⁿ"],
    ["Only ρ has kg, so m = 1: P has kg¹, ρ has kg¹.", "Divide P's units by ρ's: (kg/(m·s²)) ÷ (kg/m³) = m²/s².", "That is (m/s)², so n = 2: P = ρ w²."],
    "P = ρ w²", "Same trick as the seismic wave speed: make the units match.", "", "HW4 Q3a");
  add("Volcanoes", "eruptions", 2, "An eruption fires when gas pressure reaches 5 × 10⁸ Pa; the jet density is 1000 kg/m³. How fast does the jet leave, and how high does it go (½w² = gH, g = 10)?", ["P = 5 × 10⁸ Pa", "ρ = 10³ kg/m³", "P = ρ w²", "½ w² = g H"],
    ["w² = P/ρ = 5 × 10⁸ / 10³ = 5 × 10⁵ m²/s².", "w = √(5 × 10⁵) ≈ 707 m/s.", "Energy: kinetic at the vent becomes potential at the top: H = w² / (2g) = 5 × 10⁵ / 20 = 2.5 × 10⁴ m.", "H ≈ 25 km."],
    "w ≈ 700 m/s; H ≈ 25 km", "25 km matches real Plinian eruption columns. Nice check.", "The mass cancels; you don't need it.", "HW4 Q3b");

  /* ---------- Climate ---------- */
  add("Climate", "albedo", 3, "Prof. Long said she won't make you calculate the energy-balance temperature, only explain it. Explain how the calculation works and why it gives about 254 K for Earth when the real average is about 288 K.", ["(1 − α) F πR² = σT⁴ 4πR²"],
    ["Power in: sunlight hitting Earth's disk (πR²), minus the fraction reflected (albedo α ≈ 0.3).", "Power out: blackbody (infrared) radiation from the whole sphere (4πR²), which rises as T⁴.", "Set in = out (steady state) and solve for T: about 254 K (−19 °C) with albedo.", "Real Earth is about 288 K. The ~34 K difference is the greenhouse effect, which the simple calculation ignores."],
    "In = out gives ~254 K; the greenhouse effect adds ~34 K to reach ~288 K", "Venus: predicted ~232 K but actually 740 K, a runaway greenhouse. Mars and Mercury match, so almost no greenhouse.", "In uses πR², out uses 4πR²; mixing these up is the classic slip.", "HW5 Q1 (explain only, per the study guide)");
  add("Climate", "humans", 2, "Greenland plus Antarctica hold 2.2 × 10¹⁶ m³ of ice. Spread over the oceans (area ≈ 3.4 × 10¹⁴ m²), how much would sea level rise? If it all melted over 200 years, how fast is that, and when would New Haven (12 m) flood?", ["V = 2.2 × 10¹⁶ m³ (22 million km³)", "A = ⅔ × 4π × (6.371 × 10⁶ m)² ≈ 3.4 × 10¹⁴ m²"],
    ["h = V / A = 2.2 × 10¹⁶ / 3.4 × 10¹⁴ ≈ 65 m.", "Rate = 65 m / 200 yr ≈ 0.32 m/yr.", "New Haven: 12 m / 0.32 m/yr ≈ 37 years."],
    "≈ 65 m total; ≈ 0.32 m/yr; New Haven under in ≈ 37 years", "Volume ÷ area = thickness of the new water layer.", "22 million km³ × 10⁹ m³/km³ = 2.2 × 10¹⁶ m³.", "HW6 Q3");

  /* ---------- Storms ---------- */
  add("Storms", "power", 3, "Thunderstorm power: P = L ρ (πR²) ḣ. Take L = 2.5 × 10⁶ J/kg, ρ = 1000 kg/m³, radius R = 10⁵ m, rain rate ḣ = 10⁻⁶ m/s (about 9 cm/day), π ≈ 3.", ["P = L ρ π R² ḣ"],
    ["πR² ≈ 3 × 10¹⁰ m².", "Multiply: 2.5 × 10⁶ × 10³ × 3 × 10¹⁰ × 10⁻⁶.", "Exponents: 6 + 3 + 10 − 6 = 13; numbers: 2.5 × 3 = 7.5.", "P ≈ 7.5 × 10¹³ W (homework value with its numbers: 4.3 × 10¹³ W ≈ 43 TW)."],
    "≈ 10¹³–10¹⁴ W (tens of terawatts)", "A single thunderstorm rivals Earth's whole interior heat flow (46 TW). The power comes from latent heat.", "Rain rate must be in m/s: 2 in/day = 5.9 × 10⁻⁷ m/s in the homework.", "HW7 Q1a");
  add("Storms", "power", 3, "Tornado power: P = ρ π r H v³. Take ρ = 1 kg/m³, r = 10 m, H = 100 m, v = 100 m/s, π ≈ 3.", ["P = ρ π r H v³"],
    ["v³ = (10²)³ = 10⁶.", "1 × 3 × 10 × 100 × 10⁶ = 3 × 10⁹ W."],
    "≈ 3 × 10⁹ W (homework with 200 mph = 89 m/s: 2.2 × 10⁹ W)", "About 10,000× less than a thunderstorm in total.", "v is cubed: power is very sensitive to wind speed.", "HW7 Q1b");
  add("Storms", "power", 2, "Which is more destructive per square meter? Thunderstorm: 4.3 × 10¹³ W over a circle of radius ~10⁵ m. Tornado: 2.2 × 10⁹ W over a circle of radius 10 m.", ["power per area = P / (π r²)"],
    ["Thunderstorm area ≈ 3 × 10¹⁰ m²: 4.3 × 10¹³ / 3 × 10¹⁰ ≈ 1500 W/m².", "Tornado area = 3.14 × 100 ≈ 314 m²: 2.2 × 10⁹ / 314 ≈ 7 × 10⁶ W/m².", "The tornado concentrates its power thousands of times more."],
    "Thunderstorm ≈ 1500 W/m²; tornado ≈ 7 × 10⁶ W/m²: the tornado is more damaging per area", "Thunderstorm wins in TOTAL power; tornado wins per area.", "", "HW7 Q1c");
  add("Storms", "hurricane", 1, "Hurricane winds rise 5%. Since wind power goes as v³, by how much does the power rise?", ["P ∝ v³"],
    ["1.05³ = 1.05 × 1.05 × 1.05 ≈ 1.16.", "So power rises about 16%."],
    "≈ 16% more power", "Small speed-ups make big power jumps, which matters with climate change.", "", "HW7 Q1b note");
  add("Storms", "hurricane", 2, "Using ΔP = ρv² with air density 1 kg/m³: a hurricane's central pressure is 10⁴ Pa below normal. Estimate its wind speed.", ["ΔP = 10⁴ Pa", "ρ = 1 kg/m³", "v = √(ΔP/ρ)"],
    ["v² = 10⁴ / 1 = 10⁴ m²/s².", "v = 100 m/s ≈ 220 mph."],
    "≈ 100 m/s (≈ 220 mph)", "Lower central pressure → faster winds. (Homework: Gilbert ≈ 112 m/s.)", "", "HW7 Q2");

  /* ---------- Waves, floods ---------- */
  add("Waves and floods", "tsunami", 1, "A tsunami crosses ocean 4000 m deep. Using v = √(gD) with g = 10, how fast does it go? How long to cross 7200 km?", ["D = 4000 m", "g = 10 m/s²", "v = √(g D)"],
    ["gD = 10 × 4000 = 40,000 m²/s².", "v = √40,000 = 200 m/s (≈ 450 mph, jet-plane speed).", "Time = 7.2 × 10⁶ m / 200 m/s = 3.6 × 10⁴ s = 10 hours."],
    "200 m/s; about 10 hours to cross", "Homework (D = 5000 m): 224 m/s ≈ 500 mph.", "D is the WATER depth, not the wave height.", "HW8 Q1a (round-number version)");
  add("Waves and floods", "tsunami", 1, "Why does a tsunami steepen and grow taller as it reaches shore? Use v = √(gD).", ["v = √(g D)"],
    ["Near shore D gets smaller, so the front of the wave slows down.", "The back of the wave is still in deep water, moving fast.", "The back catches up to the front, the water bunches up, and the wave grows tall (shoaling)."],
    "Shallower → slower front → water piles up → taller wave", "Tiny in the open ocean, huge at the coast.", "", "HW8 Q1a");
  add("Waves and floods", "oceanwaves", 3, "A storm sends deep-water waves (v = gT/2π). Waves with a 5 s period arrive one day before waves with a 1 s period. How far away is the storm?", ["v = g T / (2π)", "gap = 1 day = 86,400 s", "X = gap / (1/v2 − 1/v1)"],
    ["v1 = 10 × 5 / 6.28 ≈ 8 m/s; v2 = 10 × 1 / 6.28 ≈ 1.6 m/s.", "1/v2 − 1/v1 = (2π/g)(1/T2 − 1/T1) = 0.628 × (1 − 0.2) ≈ 0.50 s/m.", "X = 86,400 / 0.50 ≈ 1.7 × 10⁵ m."],
    "≈ 172 km away", "Same logic as locating an earthquake from the P–S gap: faster waves arrive first.", "", "HW8 Q1b");
  add("Waves and floods", "floods", 1, "What is the chance of a 100-year flood in any one year? In two years in a row? Of at least one in a 100-year span?", ["chance per year = 1/100"],
    ["Each year: 1/100 = 1%.", "Two specific years in a row: 0.01 × 0.01 = 0.0001 (possible!).", "At least once in 100 years: 1 − (0.99)¹⁰⁰ ≈ 1 − 0.37 = 0.63, so 63%."],
    "1% per year; 63% over 100 years", "It is NOT a flood that comes once a century.", "Thinking it can't happen again right after one just happened.", "HW8 Q3a; study guide (63%)");
  add("Waves and floods", "floods", 1, "What's the yearly chance of a 500-year flood? A 50-year flood?", ["chance per year = 1/N"],
    ["500-year: 1/500 = 0.2% each year.", "50-year: 1/50 = 2% each year."],
    "0.2% and 2% per year", "Bigger N = rarer, but never 'impossible this year'.", "", "HW8 Q3a");
})();
