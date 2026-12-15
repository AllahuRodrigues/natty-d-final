/* Diagrams for Units 2-3 (plates, mantle flow); the plates pack stopped before writing its figures. */
(function () {
  const W = window; W.DIAGRAMS = W.DIAGRAMS || {};
  const A = '<defs><marker id="pl-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--red)"/></marker></defs>';
  const T = (x, y, s, o) => `<text x="${x}" y="${y}" font-size="${(o && o.fs) || 13}" text-anchor="${(o && o.a) || "middle"}" style="fill:var(${(o && o.c) || "--label"})"${o && o.b ? ' font-weight="700"' : ""}>${s}</text>`;
  const ar = (x1, y1, x2, y2, c) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(${c || "--red"})" stroke-width="2.5" marker-end="url(#pl-ar)"/>`;
  const D = {
    mantleflow: [`<svg viewBox="0 0 560 190" role="img" aria-label="Post-glacial rebound: an ice sheet pushes the land down; after it melts the land slowly rises as the solid mantle flows back">${A}
      ${T(140, 20, "Ice age: ice pushes land down", { b: 1 })}<rect x="60" y="45" width="160" height="35" rx="8" fill="var(--blue)" opacity=".35"/>${T(140, 68, "ice sheet")}
      <path d="M20,80 L60,80 Q140,115 220,80 L260,80" fill="none" stroke="var(--label2)" stroke-width="3"/>${ar(140, 125, 140, 150, "--blue")}${T(140, 172, "mantle flows away", { fs: 12 })}
      ${T(420, 20, "Ice gone: land slowly rises", { b: 1 })}<path d="M300,80 L340,80 Q420,100 500,80 L540,80" fill="none" stroke="var(--label2)" stroke-width="3"/>${ar(420, 150, 420, 105)}${T(420, 172, "solid mantle flows back (rebound)", { fs: 12 })}</svg>`,
      "Post-glacial rebound: land pushed down by ice rises back up for thousands of years, so the solid mantle must flow."],
    isostasy: [`<svg viewBox="0 0 560 200" role="img" aria-label="Iceberg and continent floating: a small part sticks up, a large root sits below, set by density">
      <rect x="20" y="70" width="240" height="120" fill="var(--blue)" opacity=".25"/>${T(140, 20, "Iceberg (ice 900, water 1000)", { b: 1 })}
      <polygon points="110,45 170,45 190,70 200,175 80,175 90,70" fill="var(--bg2)" stroke="var(--label2)"/>${T(140, 62, "10% up", { fs: 12 })}${T(140, 130, "90% below")}
      <rect x="300" y="90" width="240" height="100" fill="var(--orange)" opacity=".25"/>${T(420, 20, "Continent floats on mantle", { b: 1 })}${T(500, 180, "mantle 3300", { fs: 12 })}
      <rect x="380" y="50" width="80" height="40" fill="var(--sep-opaque)"/><rect x="380" y="90" width="80" height="80" fill="var(--sep-opaque)" stroke="var(--label2)" stroke-dasharray="4 3"/>${T(420, 75, "h", { b: 1 })}${T(420, 135, "root H", { b: 1 })}
      ${T(420, 40, "crust 2700: H = ρc h / (ρm − ρc)", { fs: 12 })}</svg>`,
      "Less-dense things float with a big hidden root: iceberg 90% under; a 4 km mountain has an ~18 km root."],
    lithoplates: [`<svg viewBox="0 0 560 190" role="img" aria-label="Plate tectonic cycle: new plate made at a ridge, moves away, sinks at a subduction zone; lithosphere is rigid, asthenosphere flows">${A}
      <rect x="20" y="40" width="520" height="30" fill="var(--sep-opaque)"/>${T(150, 60, "LITHOSPHERE: crust + cold, rigid top mantle", { fs: 12 })}
      <rect x="20" y="70" width="520" height="80" fill="var(--orange)" opacity=".2"/>${T(280, 120, "ASTHENOSPHERE: hot, weak, flows", { fs: 12 })}
      <path d="M400,40 L540,40 L540,70 L470,70 Z" fill="var(--bg2)"/><path d="M400,70 L520,160" stroke="var(--label2)" stroke-width="10" opacity=".6"/>
      ${T(160, 25, "RIDGE: new plate made", { b: 1, fs: 12 })}<line x1="160" y1="30" x2="160" y2="40" stroke="var(--red)" stroke-width="3"/>
      ${ar(170, 55, 260, 55)}${ar(150, 55, 60, 55)}${T(440, 25, "TRENCH: plate sinks (subduction)", { b: 1, fs: 12 })}${T(280, 175, "made at ridges → recycled at subduction zones", { c: "--label2", fs: 12 })}</svg>`,
      "Plates are rigid lithosphere riding on weak, flowing asthenosphere; made at ridges, destroyed at subduction zones."],
    boundaries: [`<svg viewBox="0 0 560 170" role="img" aria-label="Three plate boundaries: divergent plates move apart, convergent plates collide with one subducting, transform plates slide past">${A}
      ${T(90, 20, "DIVERGENT", { b: 1 })}<rect x="20" y="60" width="65" height="30" fill="var(--sep-opaque)"/><rect x="95" y="60" width="65" height="30" fill="var(--sep-opaque)"/>${ar(60, 50, 25, 50)}${ar(120, 50, 155, 50)}<path d="M90,90 L90,130" stroke="var(--orange)" stroke-width="4"/>${T(90, 150, "apart: ridges, rifts", { fs: 12 })}
      ${T(280, 20, "CONVERGENT", { b: 1 })}<rect x="205" y="60" width="70" height="30" fill="var(--sep-opaque)"/><path d="M285,60 L355,60 L355,90 L285,90 Z" fill="var(--bg2)" stroke="var(--label2)"/><path d="M270,90 L300,135" stroke="var(--label2)" stroke-width="10" opacity=".6"/>${ar(215, 50, 250, 50)}${ar(345, 50, 310, 50)}${T(280, 150, "together: subduction, mountains", { fs: 12 })}
      ${T(465, 20, "TRANSFORM", { b: 1 })}<rect x="395" y="45" width="140" height="35" fill="var(--sep-opaque)"/><rect x="395" y="80" width="140" height="35" fill="var(--bg2)" stroke="var(--label2)"/>${ar(480, 62, 420, 62)}${ar(450, 98, 510, 98)}${T(465, 150, "slide past: San Andreas", { fs: 12 })}</svg>`,
      "Divergent: apart. Convergent: together (ocean-ocean, ocean-continent, continent-continent). Transform: sliding past."],
    ptevidence: [`<svg viewBox="0 0 560 180" role="img" aria-label="Magnetic stripes symmetric about a mid-ocean ridge, with seafloor getting older and deeper away from the ridge">
      ${T(280, 20, "Seafloor magnetic stripes: mirror images around the ridge", { b: 1 })}
      ${[0, 1, 2, 3, 4].map((i) => `<rect x="${280 + i * 40}" y="40" width="20" height="70" fill="var(--indigo)" opacity="${i % 2 ? 0.25 : 0.7}"/><rect x="${260 - i * 40}" y="40" width="20" height="70" fill="var(--indigo)" opacity="${i % 2 ? 0.25 : 0.7}"/>`).join("")}
      <line x1="280" y1="35" x2="280" y2="115" stroke="var(--red)" stroke-width="3"/>${T(280, 135, "ridge", { c: "--red", b: 1 })}
      ${T(100, 160, "← older, deeper, more sediment", { fs: 12 })}${T(460, 160, "older, deeper, more sediment →", { fs: 12 })}</svg>`,
      "Lava records reversals of Earth's magnetic field as it cools, so symmetric stripes show seafloor spreading. Other evidence: continent shapes, paleomagnetism, hotspot tracks, quake and volcano patterns, deep quakes, satellite (GPS) motion."],
    bndquakes: [`<svg viewBox="0 0 560 180" role="img" aria-label="Earthquake size by boundary: divergent small (hot, thin, tension), transform medium, subduction largest (cold, thick, compression)">
      ${T(280, 20, "Earthquake size by boundary", { b: 1 })}
      <rect x="40" y="120" width="120" height="25" fill="var(--teal)"/>${T(100, 112, "DIVERGENT: small", { b: 1, fs: 12 })}${T(100, 165, "hot, thin brittle layer, tension", { fs: 12 })}
      <rect x="220" y="85" width="120" height="60" fill="var(--orange)"/>${T(280, 77, "TRANSFORM: medium", { b: 1, fs: 12 })}${T(280, 165, "in-between, shear", { fs: 12 })}
      <rect x="400" y="40" width="120" height="105" fill="var(--red)"/>${T(460, 165, "cold, thick, compression", { fs: 12 })}${T(460, 95, "SUBDUCTION:", { b: 1, fs: 12, c: "--bg2" })}${T(460, 112, "largest (M9)", { b: 1, fs: 12, c: "--bg2" })}</svg>`,
      "Hot, thin, stretched ridges store little stress (small quakes); cold, thick, squeezed subduction zones store the most (largest)."],
    viscosity: [`<svg viewBox="0 0 560 170" role="img" aria-label="Two jars: a ball sinks fast in water and slowly in honey; viscosity is stickiness measured in Pa·s">${A}
      <rect x="80" y="30" width="120" height="120" fill="var(--blue)" opacity=".2" stroke="var(--label2)"/><circle cx="140" cy="120" r="10" fill="var(--label2)"/>${ar(140, 60, 140, 105)}${T(140, 22, "low viscosity: sinks fast", { b: 1, fs: 12 })}
      <rect x="360" y="30" width="120" height="120" fill="var(--orange)" opacity=".35" stroke="var(--label2)"/><circle cx="420" cy="70" r="10" fill="var(--label2)"/>${ar(420, 82, 420, 92)}${T(420, 22, "high viscosity: sinks slowly", { b: 1, fs: 12 })}
      ${T(280, 165, "viscosity = stickiness, units Pa·s = kg/(m·s); w = Δρ R² g / (3μ)", { fs: 12 })}</svg>`,
      "Higher viscosity means more drag, so the same blob sinks more slowly; hotter mantle is less viscous."],
    convection2: [`<svg viewBox="0 0 560 200" role="img" aria-label="Mantle convection: plumes rise from hot core-mantle boundary, cold slabs sink from the surface, plates ride on top">${A}
      <rect x="20" y="30" width="520" height="14" fill="var(--sep-opaque)"/>${T(280, 24, "plates", { fs: 12 })}<rect x="20" y="170" width="520" height="20" fill="var(--orange)" opacity=".6"/>${T(280, 185, "hot core", { fs: 12 })}
      <path d="M120,165 C120,80 120,60 160,50" fill="none" stroke="var(--red)" stroke-width="4" marker-end="url(#pl-ar)"/>${T(70, 110, "hot plume rises", { fs: 12, a: "start" })}
      <path d="M420,48 C460,80 470,120 470,160" fill="none" stroke="var(--blue)" stroke-width="5" marker-end="url(#pl-ar)"/>${T(380, 120, "cold slab sinks, pulls plate", { fs: 12, a: "end" })}
      ${ar(200, 37, 380, 37, "--label2")}${T(280, 110, "lava lamp: warm, light rises; cold, dense sinks", { b: 1, fs: 12 })}</svg>`,
      "Interior heat drives convection in the solid mantle: cold, dense slabs sink (pulling plates) and hot plumes rise."],
    putty: [`<svg viewBox="0 0 560 170" role="img" aria-label="Silly Putty three ways: slow pull flows (viscous), fast pull snaps (brittle), bounce springs back (elastic)">
      ${T(95, 20, "VISCOUS", { b: 1 })}<path d="M40,80 Q95,110 150,80" fill="none" stroke="var(--teal)" stroke-width="10" stroke-linecap="round"/>${T(95, 140, "slow pull → flows", { fs: 12 })}${T(95, 158, "= mantle over long times", { fs: 12, c: "--label2" })}
      ${T(280, 20, "BRITTLE", { b: 1 })}<path d="M220,85 L270,85 M290,80 L340,80" stroke="var(--orange)" stroke-width="10" stroke-linecap="round"/><path d="M272,70 l8,12 l-6,8 l8,10" fill="none" stroke="var(--red)" stroke-width="2"/>${T(280, 140, "fast pull → snaps", { fs: 12 })}${T(280, 158, "= earthquakes in cold crust", { fs: 12, c: "--label2" })}
      ${T(465, 20, "ELASTIC", { b: 1 })}<circle cx="465" cy="65" r="14" fill="var(--indigo)"/><path d="M420,110 L510,110" stroke="var(--label2)" stroke-width="3"/><path d="M450,95 q15,-35 30,0" fill="none" stroke="var(--indigo)" stroke-dasharray="4 3"/>${T(465, 140, "bounce → springs back", { fs: 12 })}${T(465, 158, "= seismic waves", { fs: 12, c: "--label2" })}</svg>`,
      "Same material, three behaviors: slow pull flows (viscous), fast pull snaps (brittle), a bounce springs back (elastic)."]
  };
  Object.keys(D).forEach((id) => { if (!W.DIAGRAMS[id]) W.DIAGRAMS[id] = { svg: D[id][0], cap: D[id][1] }; });
})();
