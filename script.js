/* =============================================================
   SciPrep 10 — script.js
   Class 10 TN Samacheer Kalvi Science · One-Mark Exam Prep
   ============================================================= */

/* -------------------------------------------------------------
   1. CHAPTER LIST — all 23 chapters
   ------------------------------------------------------------- */
const CHAPTERS = [
  { id: 1,  name: 'Laws of Motion',                                       subject: 'Physics'   },
  { id: 2,  name: 'Optics',                                               subject: 'Physics'   },
  { id: 3,  name: 'Thermal Physics',                                      subject: 'Physics'   },
  { id: 4,  name: 'Electricity',                                          subject: 'Physics'   },
  { id: 5,  name: 'Acoustics',                                            subject: 'Physics'   },
  { id: 6,  name: 'Nuclear Physics',                                      subject: 'Physics'   },
  { id: 7,  name: 'Atoms and Molecules',                                  subject: 'Chemistry' },
  { id: 8,  name: 'Periodic Classification of Elements',                  subject: 'Chemistry' },
  { id: 9,  name: 'Solutions',                                            subject: 'Chemistry' },
  { id: 10, name: 'Types of Chemical Reactions',                          subject: 'Chemistry' },
  { id: 11, name: 'Carbon and its Compounds',                             subject: 'Chemistry' },
  { id: 12, name: 'Plant Anatomy and Plant Physiology',                   subject: 'Biology'   },
  { id: 13, name: 'Structural Organisation of Animals',                   subject: 'Biology'   },
  { id: 14, name: 'Transportation in Plants and Circulation in Animals',  subject: 'Biology'   },
  { id: 15, name: 'Nervous System',                                       subject: 'Biology'   },
  { id: 16, name: 'Plant and Animal Hormones',                            subject: 'Biology'   },
  { id: 17, name: 'Reproduction in Plants and Animals',                   subject: 'Biology'   },
  { id: 18, name: 'Heredity',                                             subject: 'Biology'   },
  { id: 19, name: 'Origin and Evolution of Life',                         subject: 'Biology'   },
  { id: 20, name: 'Breeding and Biotechnology',                           subject: 'Biology'   },
  { id: 21, name: 'Health and Diseases',                                  subject: 'Biology'   },
  { id: 22, name: 'Environmental Management',                             subject: 'Applied'   },
  { id: 23, name: 'Visual Communication',                                 subject: 'Applied'   }
];

/* -------------------------------------------------------------
   2. QUESTION BANK
   -------------------------------------------------------------
   ── MULTIPLE CHOICE ─────────────────────────────────────────
   { type:'mcq', section:'mcq',
     question:'…', options:[…], answer: index }

   ── FILL IN THE BLANKS (single blank) ───────────────────────
   { type:'fill', section:'fill',
     question:'…', answer:'…', accept:['…'] }

   ── FILL IN THE BLANKS (multi blank — stored in answers) ────
   { type:'fill', section:'fill',
     question:'…', answers:['…','…'], accept:[['…'],['…']] }

   ── TRUE OR FALSE ───────────────────────────────────────────
   { type:'tf', section:'tf',
     statement:'…', answer:true|false }

   ── MATCH THE FOLLOWING ─────────────────────────────────────
   { type:'match', section:'match',
     question:'…', pairs:[{left:'…',right:'…'}, …] }

   ── ASSERTION & REASONING ───────────────────────────────────
   { type:'assertion', section:'assertion',
     assertion:'…', reason:'…', options:[…4 options…], answer: index }
   ------------------------------------------------------------- */

/* -------------------------------------------------------------
   CHAPTER 1 — LAWS OF MOTION
   Verified against the TN Samacheer Kalvi Class 10 textbook.
   ------------------------------------------------------------- */
const CHAPTER_1_QUESTIONS = [
  /* ---------- SECTION 1: CHOOSE THE CORRECT ANSWER ---------- */
  {
    type: 'mcq', section: 'mcq',
    question: 'Inertia of a body depends on:',
    options: [
      'Weight of the object',
      'Acceleration due to gravity of the planet',
      'Mass of the object',
      'Both (a) & (b)'
    ],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'Impulse is equals to:',
    options: [
      'Rate of change of momentum',
      'Rate of force and time',
      'Change of momentum',
      'Rate of change of mass'
    ],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: "Newton's III law is applicable:",
    options: [
      'For a body is at rest',
      'For a body in motion',
      'Both (a) & (b)',
      'Only for bodies with equal masses'
    ],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'Plotting a graph for momentum on the X-axis and time on Y-axis. Slope of momentum-time graph gives:',
    options: [
      'Impulsive force',
      'Acceleration',
      'Force',
      'Rate of force'
    ],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'In which of the following sport the turning effect of force is used?',
    options: ['Swimming', 'Tennis', 'Cycling', 'Hockey'],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: "The unit of 'g' is ms⁻². It can be also expressed as:",
    options: [
      'cm s⁻²',
      'N kg⁻¹',
      'N m² kg⁻¹',
      'cm² s⁻²'
    ],
    answer: 1  /* (b) N kg⁻¹ — standard textbook answer */
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'One kilogram force equals to:',
    options: [
      '9.8 dyne',
      '9.8 × 10⁴ N',
      '98 × 10⁴ dyne',
      '980 dyne'
    ],
    answer: 2
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'The mass of a body is measured on planet Earth as M kg. When it is taken to a planet of radius half that of the Earth then its value will be ____ kg.',
    options: ['4 M', '2 M', 'M/4', 'M'],
    answer: 3
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'If the Earth shrinks to 50% of its real radius its mass remaining the same, the weight of a body on the Earth will:',
    options: [
      'Decrease by 50%',
      'Increase by 50%',
      'Decrease by 25%',
      'Increase by 300%'
    ],
    answer: 3
  },
  {
    type: 'mcq', section: 'mcq',
    question: 'To project the rockets which of the following principle(s) is/(are) required?',
    options: [
      "Newton's third law of motion",
      "Newton's law of gravitation",
      'Law of conservation of linear momentum',
      'Both (a) and (c)'
    ],
    answer: 3
  },

  /* ---------- SECTION 2: FILL IN THE BLANKS ---------- */
  {
    type: 'fill', section: 'fill',
    question: 'To produce a displacement ______ is required.',
    answer: 'Force',
    accept: ['force']
  },
  {
    type: 'fill', section: 'fill',
    question: 'Passengers lean forward when sudden brake is applied in a moving vehicle. This can be explained by ______.',
    answer: 'Inertia',
    accept: ['inertia']
  },
  {
    type: 'fill', section: 'fill',
    question: 'By convention, the clockwise moments are taken as ______ and the anticlockwise moments are taken as ______.',
    answers: ['Negative', 'Positive'],
    accept: [['negative', 'neg'], ['positive', 'pos']]
  },
  {
    type: 'fill', section: 'fill',
    question: '______ is used to change the speed of car.',
    answer: 'Accelerator',
    accept: ['accelerator']
  },
  {
    type: 'fill', section: 'fill',
    question: 'A man of mass 100