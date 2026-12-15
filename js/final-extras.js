/* Clarifications Prof. Long and the TFs posted on Ed (Dec 9-14) and study-guide items the
   Midterm 2 app had dropped (Milankovitch periods are listed in the final study guide). */
(function () {
  const W = window; W.MUSTKNOW = W.MUSTKNOW || []; W.CARDS = W.CARDS || [];
  W.MUSTKNOW.unshift({ group: "Straight from Prof. Long (Ed, this week)", items: [
    { k: "Final format", v: "10 questions × 10 points, parts (a)(b)(c); ~100 min, 3.5 h allowed; even split of MT1, MT2 and the last 3 weeks", trick: "10 × 10 = 100" },
    { k: "Math", v: "Modeled closely on a homework problem; formulas given; round numbers; correct setup earns credit; simple calculator allowed", trick: "Set it up = points" },
    { k: "Memorize only", v: "F = ma; N = kg·m/s², J = N·m, W = J/s. Work = force × distance (study-guide 'force × energy' is a typo)", trick: "N → J → W" },
    { k: "Continents steer ocean currents", v: "Currents must flow around continents; where none block them they circle freely. Antarctica is isolated by the Antarctic Circumpolar Current, so warm water can't mix in and it stays colder", trick: "Continents are rocks in a stream" },
    { k: "Bike on a train vs ball on a platform", v: "Bike on a moving train shows motion looks different in different reference frames (no rotation). Ball tossed on a rotating platform IS the Coriolis effect: deflected right (counterclockwise rotation)", trick: "Train = frames; spinning platform = Coriolis" },
    { k: "Deep vs shallow-water waves", v: "Deep-water: wavelength < depth, circular motion dies out before the bottom. Shallow-water: wavelength > depth, orbits flatten to ellipses near the bottom. Tsunamis are shallow-water waves", trick: "Deep = doesn't touch the bottom" },
    { k: "Milankovitch periods (study guide)", v: "Eccentricity ~100,000 yr, tilt ~41,000 yr, precession ~23,000 yr; orbital changes pace glacial cycles", trick: "100, 41, 23" },
    { k: "Bowen's series", v: "Only the idea: mafic minerals crystallize first (hot) and melt last; felsic crystallize last and melt first. Don't memorize the mineral list", trick: "Mafic = high-temp" },
    { k: "No memorizing", v: "Historical events, names and dates are illustrations only", trick: "Concepts, not trivia" }] });
  [["snowball", "How do continent positions affect climate?", "They control weathering (tropical continents + heavy rain = fast CO₂ drawdown, as before Snowball Earth) and ocean circulation (continents block or allow currents, e.g. the Antarctic Circumpolar Current isolating Antarctica)."],
   ["coriolis", "Bike on a train vs ball on a rotating platform?", "Train: a moving (non-rotating) reference frame changes how motion looks. Rotating platform: the ball's path is deflected, which is the Coriolis effect."],
   ["iceages", "Milankovitch cycle periods (final study guide)?", "Eccentricity ~100,000 yr; tilt ~41,000 yr; precession ~23,000 yr."],
   ["oceanwaves", "Which wave's motion reaches the seafloor?", "Shallow-water waves (wavelength > depth). Deep-water waves' orbits die out before the bottom."]]
    .forEach((x, i) => W.CARDS.push({ id: "xk" + String(i + 1).padStart(3, "0"), c: x[0], f: x[1], b: x[2] }));
})();
