/* Easy versions of each lesson: a 9-year-old story, a memory trick, and the short exam answer. */
window.EASY = Object.assign(window.EASY || {}, {
  thunder: {
    big: "Warm wet air rises, makes clouds, and its own heat pushes it higher.",
    story: [
      "A thunderstorm starts when warm, wet air gets a push upward.",
      "The push can be a cold front (a wall of cold air), a mountain, or hot afternoon sun.",
      "As the air rises it cools, and its water vapor turns into cloud drops.",
      "That gives off heat, so the air rises faster, like a hot-air balloon getting more flame.",
      "First it only grows up; then rain drags air down beside it; finally the falling air chokes it."
    ],
    memory: "Rise, cool, cloud, heat, rise more. Then Grow, Rage, Die: updraft only, updraft plus downdraft, downdraft wins.",
    exam: [
      "Requires warm, humid, unstable air plus a trigger: cold front, topography (mountains), or strong surface heating.",
      "Rising air cools adiabatically, so water vapor condenses into cloud droplets.",
      "Condensation releases latent heat, keeping air warmer and less dense: boosted upwelling (positive feedback).",
      "Cumulus stage: updraft only. Mature stage: updraft plus rain-driven downdraft; heavy rain, hail, lightning, microbursts.",
      "Dissipating stage: the downdraft dominates and cuts off the updraft, so the storm dies."
    ],
    trap: "The fuel is latent heat released when vapor CONDENSES, not when water evaporates."
  },

  flash: {
    big: "Lots of storm rain, squeezed by canyons, becomes a sudden wall of water.",
    story: [
      "A thunderstorm can dump a huge amount of rain in a very short time.",
      "Canyons and valleys act like a funnel, squeezing all that water into one fast, deep rush.",
      "Nobody can say exactly which valley the heaviest rain will hit, so warnings come late.",
      "Moving water is strong: just one or two feet can push a car away or float it.",
      "So never drive into flood water; if trapped, leave the car and climb high."
    ],
    memory: "Turn around, don't drown: one foot of moving water pushes the car, two feet float it.",
    exam: [
      "A thunderstorm delivers a very large amount of rain in a short time.",
      "Topography (canyons, valleys) channelizes the runoff into a fast, deep surge.",
      "Very difficult to predict precisely where the heaviest rain falls, so warning time is short.",
      "About half of flood deaths occur in vehicles; one to two feet of moving water sweeps or floats cars.",
      "Rule: never drive into flood water; abandon the car and move to high ground."
    ],
    trap: "A car is not a safe shelter: about half of flood deaths happen inside vehicles."
  },

  tornado: {
    big: "Shear rolls air into a tube, the updraft stands it up, narrowing speeds it.",
    story: [
      "Earth's spin (the Coriolis effect) is far too weak to matter for something this small and quick.",
      "Wind shear means the wind near the ground is slower, or turned, compared with wind higher up.",
      "The air in between rolls over like a rolling pin lying flat on a table.",
      "The thunderstorm's rising air (updraft) lifts one end and stands the rolling pin upright.",
      "As air rushes in, the column gets skinny and spins faster, like a skater pulling in her arms."
    ],
    memory: "Roll, Raise, Shrink: shear rolls the pin, the updraft raises it, the skater shrinks and spins faster.",
    exam: [
      "Not Coriolis: tornadoes are too small and short-lived for the Coriolis effect to matter.",
      "Ingredients: warm moist unstable air near the surface, cooler dry air aloft, and strong wind shear.",
      "Wind shear rolls low-level air into a horizontal rotating tube.",
      "The thunderstorm updraft tilts the tube vertical; shear tilts the storm, so tornadoes form on its back side.",
      "Air drawn into the low-pressure base narrows the column; conservation of angular momentum (figure-skater effect) speeds rotation."
    ],
    trap: "Tornadoes do NOT spin because of Coriolis; their spin comes from wind shear."
  },

  power: {
    big: "Thunderstorm has far more total power; tornado packs its power into a tiny spot.",
    story: [
      "Power means how much energy something gives out every second.",
      "A thunderstorm gets its energy from water vapor turning into rain, which gives off heat.",
      "A tornado gets its energy only from air moving very, very fast.",
      "The thunderstorm's total power is thousands of times bigger, but spread over a huge area.",
      "The tornado is like sunlight through a magnifying glass: less total, but focused on one tiny spot."
    ],
    memory: "Thunderstorm = a huge blanket of power. Tornado = a needle point. Blanket wins in total; needle wins per square meter.",
    exam: [
      "Thunderstorm power comes from latent heat released as water vapor condenses into rain.",
      "Tornado power comes from the kinetic energy of air accelerated to very high wind speeds.",
      "In total, a thunderstorm is thousands of times more powerful (HW7: ~40 trillion W vs ~1 billion W).",
      "A tornado concentrates its power on a tiny footprint, so its power per unit area is far higher.",
      "Wind power scales with speed cubed, so very fast winds are especially destructive."
    ],
    trap: "Don't say the tornado is more powerful: it is more CONCENTRATED, not more powerful in total."
  },

  hurricane: {
    big: "Warm ocean water evaporates, condenses, releases heat, and feeds a giant spinning storm.",
    story: [
      "Hurricanes form only over warm tropical ocean, warmer than about 80 °F.",
      "Warm water evaporates; the wet air rises, makes clouds, and gives off heat that pulls in more air.",
      "Earth's spin (Coriolis) twists it; at the equator there is no twist, so none form there.",
      "Over land or cold water its fuel is cut off, like a campfire with no more wood.",
      "It grows in steps: unnamed disturbance, numbered depression, named storm, then hurricane with an eye."
    ],
    memory: "Hot water in, heat out. Steps: Disturbance, Depression, Storm, Hurricane. 39 mph earns a name; 74 mph makes it a hurricane.",
    exam: [
      "Forms over warm tropical ocean (above ~80 °F), away from the equator, where there is no Coriolis effect.",
      "Evaporated ocean water condenses in rising air, releasing latent heat: boosted upwelling, lower central pressure, more inflow.",
      "Central pressure low; Coriolis makes it rotate counterclockwise in the N. Hemisphere (clockwise in S.): cyclonic.",
      "Over land or cold water the warm, moist supply is cut off, so it weakens.",
      "Stages: tropical disturbance, depression (numbered), tropical storm (39-73 mph, named), hurricane (74+ mph, eye)."
    ],
    trap: "Hurricanes never form at the equator: there is no Coriolis effect there to start the spin."
  },

  saffir: {
    big: "The scale only measures wind, but water is what kills most people.",
    story: [
      "The Saffir-Simpson scale gives each hurricane a number from 1 to 5.",
      "It looks at only one thing: how fast the wind blows.",
      "It ignores how big the storm is, how much rain falls, and how high the sea rises.",
      "That is like grading a whole test by reading only one question.",
      "So people hear 'only a Category 2,' stay home, and get caught by the flooding."
    ],
    memory: "Saffir-Simpson = Speed-only Scale. Wind gets a number; water gets ignored.",
    exam: [
      "Rates hurricanes Category 1-5 using only maximum sustained wind speed (Cat 1 from 74 mph; Cat 5 above ~157).",
      "Ignores storm size.",
      "Ignores rainfall and inland flooding, and storm surge (which depends on coastline shape and tide).",
      "Surge and flooding cause most deaths, so a low-category storm can still be very deadly.",
      "The low category label leads the public to underestimate the danger and under-react."
    ],
    trap: "A low category does not mean safe: the scale ignores surge, rain and storm size."
  },

  eye: {
    big: "Air sinks in the eye, warms up, and dries the clouds away.",
    story: [
      "The middle of a hurricane has extremely low air pressure.",
      "It can't pull in enough air from the sides, so it pulls air down from the sky above.",
      "Sinking air gets squeezed and warms up, like air squeezed in a bike pump.",
      "Warm sinking air dries up the cloud drops, so the eye is clear and calm.",
      "The ring around the eye, called the eyewall, has the fastest winds and tallest clouds."
    ],
    memory: "Eye = sinking, squeezed, warm, dry, calm. Eyewall = the wild ring around it.",
    exam: [
      "Pressure at the center is so low it cannot draw in enough air from the sides.",
      "Air is pulled down from above in the center (downwelling).",
      "Sinking air is compressed and warms adiabatically, evaporating cloud droplets: a clear, calm eye.",
      "Strongest winds and updrafts are in the eyewall, the ring of towering clouds around the eye.",
      "Spiral rain bands: alternating rising moist (cloudy) and sinking dry (clear) air, twisted into a spiral."
    ],
    trap: "The eye is calm; the strongest winds are in the eyewall right around it."
  },

  paths: {
    big: "Trade winds push hurricanes west, then westerlies curve them back east.",
    story: [
      "Like a leaf on a river, a hurricane rides the trade winds west across the ocean.",
      "Earth's spin (Coriolis) slowly bends it toward the pole, to the right in the north.",
      "Farther north, west-to-east winds (westerlies) curve it back east, often up the US coast.",
      "In the southeast Pacific the water is too cold, so almost none form there.",
      "In the South Atlantic, wind shear (winds changing with height) tears storms apart."
    ],
    memory: "Draw a C on the map: trades push west, Coriolis bends it north, westerlies push it back east.",
    exam: [
      "Trade winds (easterlies of the Hadley cell) carry hurricanes westward across the tropical ocean.",
      "The Coriolis effect deflects them right in the N. Hemisphere, curving them poleward.",
      "Near ~30° latitude the westerlies recurve them northeast, often up the US East Coast; the Bermuda High helps steer.",
      "Almost none in the SE Pacific (water too cold) or South Atlantic (too much wind shear)."
    ],
    trap: "In the tropics hurricanes move WEST with the trade winds; only later do westerlies push them east."
  },

  surge: {
    big: "Northeast side is worst; wind piles seawater onto land as storm surge.",
    story: [
      "A hurricane spins counterclockwise and also moves forward, like a spinning top sliding across a table.",
      "On the right-front side, the spin and the forward motion push the same way, so they add.",
      "Spin 100 mph plus move 20 mph makes 120 mph; on the other side, only 80.",
      "Storm surge is a dome of seawater that the wind shoves onto land.",
      "It's worst on that side, at high tide, on low coasts, and kills the most people."
    ],
    memory: "Right-front = ADD (100 + 20 = 120). Surge = the wind's push, not the low pressure's pull.",
    exam: [
      "In the N. Hemisphere the right-front (northeast) quadrant has the strongest winds.",
      "There, counterclockwise rotation winds add to the storm's forward speed; on the opposite side they subtract.",
      "Storm surge: a dome of seawater pushed onshore, mainly by wind; low pressure raising the sea is minor.",
      "Surge is largest in that same quadrant and worse at high tide on low-lying coasts.",
      "Storm surge causes most hurricane deaths."
    ],
    trap: "Storm surge is mainly wind pushing water ashore, not the low pressure lifting the sea."
  },

  season: {
    big: "The ocean warms slowly, so hurricanes peak in late summer, not June.",
    story: [
      "Hurricanes need ocean water warmer than about 80 °F.",
      "Water heats up very slowly, like a big pool that is still cold in June.",
      "So the sea is warmest in late summer, and Atlantic hurricanes peak from August to October.",
      "In El Niño years, the Atlantic usually has a quieter hurricane season.",
      "A warmer world won't make many more hurricanes, but makes them stronger, rainier, with higher surge."
    ],
    memory: "Pool is cold in June, warm in September. Climate change: Same number, but Stronger, Soggier, Surge-ier.",
    exam: [
      "Hurricanes need sea surface water warmer than ~80 °F.",
      "Water's high heat capacity makes the ocean warm slowly, peaking in late summer, so the season peaks Aug-Oct.",
      "Season severity fluctuates with climate cycles; El Niño tends to bring a quiet Atlantic season.",
      "Climate change: little change in the number or location of hurricanes.",
      "But more intense storms (more Cat 4-5; damage scales with v³), ~10-15% more rain, higher surge from sea level rise."
    ],
    trap: "The peak is Aug-Oct, not the June solstice: the ocean lags because water warms slowly."
  },

  katrina: {
    big: "Where a storm hits and who lives there matters more than its category.",
    story: [
      "New Orleans sits in a bowl lower than the sea, with walls (levees) around it.",
      "Katrina's storm surge broke the levees, and the bowl filled up like a bathtub.",
      "About 80% of the city flooded, and around 1,800 people died.",
      "Many people could not afford to leave, and help came slowly.",
      "In Bangladesh, the Bay of Bengal funnels storms onto low, crowded land, so surge floods far inland."
    ],
    memory: "Bowl + broken levees + poor = Katrina. Funnel + flat + crowded = Bangladesh. Place and people, not the number.",
    exam: [
      "Katrina (2005) weakened to Cat 4 before landfall, but New Orleans lies below sea level, ringed by levees.",
      "Storm surge breached the levees, flooding ~80% of the city (up to 25 ft); ~1,800 deaths.",
      "Many residents lacked the means to evacuate, and the response was slow.",
      "Bay of Bengal funnels cyclones onto low-lying, crowded Bangladesh with weaker infrastructure; surge reaches far inland (1970: ~400,000 dead).",
      "Death toll depends on storm surge, geography, population and infrastructure, not just wind category."
    ],
    trap: "Katrina's wind was not the killer: storm surge breaking the levees caused the disaster."
  }
});
