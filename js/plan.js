/* Sunday Nov 15 (5 PM) → Wednesday Nov 18, 1 AM latest. Timed blocks built on retrieval
   practice, compressed spacing, successive relearning, worked examples, interleaving,
   deliberate practice and exam simulation. Task types:
   concepts {cids}       – learn and pass these lessons (explain-back ≥ 90)
   exam {ids}            – a full practice exam on paper (50 min) + grading
   cards {n} / quiz {n}  – flashcards / mixed quiz questions today
   due                   – clear every lesson that is due to be re-explained (spacing)
   words                 – the "Start here" dictionary words
   skim {round}          – speed skim: read the answer (round 1), recall-first for shaky ones (round 2)
   check {text, go}      – a step you tick yourself
   time = clock time, min = minutes. */
window.EXAM_DATE = new Date(2026, 11, 15, 14, 0);
window.EXAM_WHERE = "Final · Tue Dec 15, 2:00–5:30 PM · O.C. Marsh Lecture Hall (Yale Science Building) · arrive by 1:45";
window.TARGET = 95;
/* What Prof. Long said on Ed (Dec 4-14), quoted or closely paraphrased from her answers. */
window.FINAL_INFO = [
  "<b>Format:</b> 10 questions, 10 points each, 100 points total. Each question has subparts (a, b, c) that add to 10.",
  "<b>Time:</b> designed to take about 100 minutes, but you may use the full 3.5-hour block. Plan to be there the whole time if you need it.",
  "<b>Coverage:</b> comprehensive, a roughly even split of Midterm 1, Midterm 2 and the last ~3 weeks (waves, tsunami, landslides, space objects, impacts, Moon, extinctions, humans), maybe slightly more on the new material.",
  "<b>Math:</b> the quantitative question(s) will be very closely modeled on a homework problem you have already seen. Formulas are given in the question; numbers are round (10, 100). Setting it up correctly earns the credit even if the arithmetic slips.",
  "<b>Memorize only:</b> F = ma, and the units of force (N), work and energy (J = N·m) and power (W = J/s). No other formulas. Work = force × distance (the study guide's \"force times energy\" is a typo).",
  "<b>Calculator:</b> not needed; a simple four-function or scientific calculator is allowed. No graphing calculators, no phones.",
  "<b>Earthquake location:</b> fair game as a calculation; graph paper would be provided.",
  "<b>No memorizing</b> historical events, names or dates. Bowen's series: know the idea (mafic crystallizes first / melts last, felsic the opposite), not the mineral list.",
  "<b>No curve.</b> Midterm medians were 94 and 88."
];
window.PLAN = [
  { date: "2026-12-15", label: "Final · Dec 15", title: "12:30 AM to 12:30 PM: 0 to 95",
    why: "Learn each third of the course step by step, then prove it on paper right away. Every block is learn → test → fix, not read-everything-first. If you fade, nap 20 minutes. After 12:30 PM: lunch with the cram sheet, leave 1:30, be at O.C. Marsh Lecture Hall by 1:45.",
    tasks: [
      { type: "skim", min: 120, text: "12:30 AM · Learn step by step, Part 1: Units 1–5 (energy, plates, earthquakes, volcanoes). ~4 min a lesson: read Easy, cover, say the green bullets, draw the picture." },
      { type: "exam", min: 60, ids: ["m1"], text: "2:30 AM · The REAL Midterm 1 on paper, 50 min timed, then grade with the rubric" },
      { type: "skim", min: 150, text: "3:30 AM · Learn step by step, Part 2: Units 6–14 (climate → floods), where Midterm 2 lost points" },
      { type: "check", key: "g-r1", min: 10, text: "6:00 AM · Reset: water, snack, stand up" },
      { type: "skim", min: 80, text: "6:10 AM · Learn step by step, Part 3: Units 15–19 (waves, tsunami, landslides, asteroids, Moon, extinctions, humans)" },
      { type: "check", key: "g-math", min: 45, go: ["#math", "Math"], text: "7:30 AM · Math on paper: warm-up and exam-level problems, then check each step" },
      { type: "exam", min: 120, ids: ["f1"], text: "8:15 AM · Mock Final 1 on paper, 100 min timed + 20 min grading" },
      { type: "check", key: "g-fix", min: 30, go: ["#progress", "Progress: error log"], text: "10:15 AM · Breakfast + error log: redo every lost rubric point from memory" },
      { type: "exam", min: 45, ids: ["m2"], text: "10:45 AM · Midterm 1 Practice 2 in Study mode, answers hidden: say each answer, then reveal" },
      { type: "exam", min: 50, ids: ["f2"], text: "11:30 AM · Mock Final 2 as an outline sprint: bullets only, 40 min, then the rubric" },
      { type: "check", key: "g-mem", min: 10, go: ["#memorize", "Must memorize"], text: "12:20 PM · Must memorize, answers hidden. Then lunch with the cram sheet; leave 1:30 for O.C. Marsh (arrive 1:45)" } ],
    grind: [
      { type: "exam", min: 60, ids: ["f3"], text: "If ahead: Mock Final 3 as an outline sprint" },
      { type: "exam", min: 30, ids: ["m3", "m4"], text: "If ahead: Midterm 1 Practice 3 and 4 in Study mode" },
      { type: "exam", min: 30, ids: ["e11"], text: "If ahead: Midterm 2 Practice Exam 11 in Study mode" },
      { type: "cards", min: 15, n: 25, text: "Any spare minutes: 25 flashcards" } ] }
];
window.BONUS = "Mock finals match the real format (10 × 10). Midterm 2 practice exams 11–20 are good extra practice for Part 2.";

/* Mastery tracker: a topic is mastered only when every lesson in it has been explained
   correctly from memory twice, at least 3 hours apart (successive relearning). */
window.TOPICS = [
  { name: "Climate and the greenhouse effect", ids: ["energy", "albedo", "greenhouse", "venus", "iceages", "humans"] },
  { name: "Ice–albedo and climate feedbacks", ids: ["feedback", "carboncycle", "thermostat", "icealbedo", "otherfb", "snowball"] },
  { name: "Adiabatic cooling and latent heat", ids: ["poleward", "latent", "vapor", "adiabatic", "boost"] },
  { name: "Coriolis and Hadley cells", ids: ["coriolis", "spin", "hadley", "deserts", "winds", "jets", "fronts"] },
  { name: "Storms and tornadoes", ids: ["thunder", "flash", "tornado", "power"] },
  { name: "Hurricane formation and rotation", ids: ["hurricane", "saffir", "eye", "paths", "surge", "season", "katrina"] },
  { name: "El Niño", ids: ["ensonormal", "ensoeffects"] },
  { name: "Rivers and flood processes", ids: ["rivers", "meanders", "riverfloods"] },
  { name: "Flood probabilities and mitigation", ids: ["floods", "levees"] }
];

window.METHOD = [
  { t: "Active recall (testing effect)", kid: "Pulling an idea out of your head makes it stick far better than reading it again.", how: "Every lesson ends with you writing the answer from memory, then grading it.", src: "Roediger & Karpicke 2006; Dunlosky et al. 2013 rate it 'high utility'" },
  { t: "Spacing (compressed for this exam)", kid: "Coming back to an idea after a gap beats repeating it ten times in a row.", how: "Lessons return after 30 minutes, 3 hours, the next day, then Tuesday.", src: "Cepeda et al. 2006 meta-analysis; intervals here are a practical choice for a 3-day window" },
  { t: "Successive relearning", kid: "Getting it right once right after reading isn't mastery. Getting it right again later is.", how: "A topic only counts as mastered after two correct explanations at least 3 hours apart.", src: "Rawson & Dunlosky 2011, 2022" },
  { t: "Worked examples first", kid: "When it's brand new, study a solved example before trying it yourself.", how: "Each lesson shows the simple version, the reasoning steps and the full answer before you're tested.", src: "Sweller & Cooper 1985; cognitive load theory" },
  { t: "Teach-back (self-explanation)", kid: "If you can explain it simply, you understand it. If you get stuck, that's your gap.", how: "Explain it back in your own words, or say it out loud with the mic.", src: "Chi et al. 1994; useful but depends on the learner" },
  { t: "Interleaving", kid: "Mixing topics trains you to pick the right idea, like the real exam does.", how: "Mixed review after each lesson; quizzes and exams mix every unit.", src: "Rohrer & Taylor 2007; strongest once basics are learned" },
  { t: "Deliberate practice", kid: "Don't just look at your score. Find the exact step that cost points and fix that.", how: "After each exam you tag every lost point by cause; the error log shows what to repair.", src: "Ericsson et al. 1993" },
  { t: "Exam simulation", kid: "Practice the real thing so the real thing feels normal.", how: "Paper exams in real-exam mode: 50 minutes, handwritten, with pacing targets.", src: "Transfer-appropriate processing; Adesope et al. 2017" },
  { t: "Sleep", kid: "Your brain saves what you learned while you sleep.", how: "Each day ends early enough for ~7+ hours. 1 AM Wednesday is the absolute latest.", src: "Diekelmann & Born 2010; CDC sleep guidance" }
];
window.ANSWER_STRUCTURE = ["Claim: answer the question directly", "Mechanism: the physical process responsible", "Causal chain: how each step causes the next ('because…')", "Consequence: the hazard or what we observe", "Evidence / sketch: an example from class or a labeled diagram"];
