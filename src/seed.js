// Seed batches: goals, habits, and tasks written by Claude from a plan (/seed-goals skill).
//
// Each batch applies once, right after a device's first successful sync pull, and leaves a
// synced `seedmark:<batch id>` record so no other device applies it again (records.js
// applySeeds). Ids are stable: goal `seed:<goal>`, habit `seed:<goal>:<habit>`, task
// `seed:<goal>:t:<task>`. Re-seeding a goal = a NEW batch that reuses its slug; never edit an
// applied batch in place. Applied batches can be deleted from this file at any time.
// `npm test` (seed.test.js) rejects malformed batches.

// From fitnessplan.md: half marathon rebuild, Nov 9, 2026 to Jan 1, 2027. Seeded from Sat Nov 21.
const halfMarathonBlock = (() => {
  const HM = 'seed:half-marathon';
  const LS = 'seed:lean-and-strong';
  const TODAY = '2026-11-21';

  const PAIN = 'After: rate forefoot pain 0 to 5. Hit 3 during the run: stop and walk home.';
  const EASY = `Conversational. Grass, track, or trail if you can. ${PAIN}`;
  const EARLY = `${EASY} A 1-minute walk every 10 minutes is fine this week.`;
  const LONG = `Easy and conversational the whole way. Never make up a missed long run. ${PAIN}`;
  const RIDE = 'Gym bike, conversational. Stiff-soled shoes or flat pedals. Same pain rule as runs; it never replaces a run.';
  const OPTIONAL = 'Optional: only if the foot has been quiet. Skip it any week a run hit 3 or more.';
  const SETS = 'Stop each set one rep short of failure. Week 7 (Dec 21 to 27): one set fewer per exercise, minimum 2.';

  const task = (slug, date, title, note, extra = {}) => ({
    id: `${HM}:t:${slug}`, type: 'task', goalId: HM, title, note, date, done: false, ...extra,
  });
  const run = (date, kind, mi, note) => task(`run-${date}`, date, `${kind} · ${mi} mi`, note, { amount: mi, unit: 'mi' });
  const ride = (date, min, optional) =>
    task(`ride-${date}`, date, `${optional ? 'Optional easy ride' : 'Easy ride'} · ${min} min`, optional ? `${OPTIONAL} ${RIDE}` : RIDE, { amount: min, unit: 'min' });
  // One plan week from Tuesday on: [tue run, wed ride, thu run, fri ride, sat run, sun long].
  const week = ([tue, wed, thu, fri, sat, sun], [tueMi, rideMin, thuMi, satMi, longMi], longNote = LONG) => [
    run(tue, 'Easy run', tueMi, EASY),
    ride(wed, rideMin, false),
    run(thu, 'Easy run', thuMi, EASY),
    ride(fri, rideMin, true),
    run(sat, 'Short easy run', satMi, EASY),
    run(sun, 'Long run', longMi, longNote),
  ];

  const lift = (slug, title, day, note) => ({
    id: `${LS}:${slug}`, type: 'habit', goalId: LS, title, note, days: [day], unit: 'lifts', startDate: TODAY, endDate: '2026-12-27',
  });

  return {
    id: '2026-11-21-half-marathon-block',
    records: [
      {
        id: HM, type: 'goal', name: 'Half marathon', title: 'Finish the Jan 1 half marathon healthy', color: 'orange',
        date: '2027-01-01', createdAt: TODAY,
        measure: { unit: 'mi', target: 13, per: 'week' },
        stat: { value: '9:09', label: 'stretch pace / mi (sub-2:00)' },
        note: 'Finish healthy first. Sub-2:00 stays on only if weeks 4 to 6 go clean. Step up a week only if every run stayed at 0 to 2 forefoot pain and the mornings after were quiet; otherwise repeat the week. Missed run: skip it, never double up.',
        path: [
          { name: 'Week 1: Rebuild', start: '2026-11-09', end: '2026-11-15', note: '10 mi, long run 3.5 mi.', target: 10 },
          { name: 'Week 2: Rebuild', start: '2026-11-16', end: '2026-11-22', note: '13 mi, long run 4.5 mi.', target: 13 },
          { name: 'Week 3: Build', start: '2026-11-23', end: '2026-11-29', note: '16 mi, long run 6 mi.', target: 16 },
          { name: 'Week 4: Hold', start: '2026-11-30', end: '2026-12-06', note: '20 mi, long run 7.5 mi.', target: 20 },
          { name: 'Week 5: Hold', start: '2026-12-07', end: '2026-12-13', note: '20 mi, long run 8 mi.', target: 20 },
          { name: 'Week 6: Peak', start: '2026-12-14', end: '2026-12-20', note: '24 mi, long run 10 mi. Last 2 mi at goal effort only if weeks 4 and 5 were pain-free.', target: 24 },
          { name: 'Week 7: Taper', start: '2026-12-21', end: '2026-12-27', note: '16 mi, long run 6 mi. Lifts drop one set.', target: 16 },
          { name: 'Race week', start: '2026-12-28', end: '2027-01-01', note: '5.5 mi, then the race on Friday.', target: 18.6 },
        ],
      },
      // Week 2, from today
      run('2026-11-21', 'Short easy run', 2.5, EARLY),
      run('2026-11-22', 'Long run', 4.5, `${LONG} A 1-minute walk every 10 minutes is fine this week.`),
      // Weeks 3 to 7
      ...week(['2026-11-24', '2026-11-25', '2026-11-26', '2026-11-27', '2026-11-28', '2026-11-29'], [3.5, 45, 4, 2.5, 6]),
      ...week(['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05', '2026-12-06'], [4.5, 45, 5, 3, 7.5]),
      ...week(['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13'], [4.5, 60, 5, 2.5, 8]),
      ...week(['2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20'], [5, 60, 5.5, 3.5, 10],
        `Easy and conversational. The last 2 mi may go to goal effort (about 9:09/mi) only if weeks 4 and 5 were pain-free. ${PAIN}`),
      ...week(['2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'], [4, 30, 4, 2, 6]),
      // Race week
      run('2026-12-29', 'Easy run', 3.5, EASY),
      run('2026-12-31', 'Shakeout', 2, 'Very easy. Lay out gear and bib, early night.'),
      task('race', '2027-01-01', 'Race: half marathon · 13.1 mi',
        'Soft shoes you trust, nothing new. Warm up 10 min easy with 3 strides. Miles 1 to 3 at 9:10, 4 to 10 at 9:00, then hold on (sub-2:00 is a 9:09 average). Gels at miles 4, 8, and 11 with water. Finishing healthy comes first. After: walk only for three days, then easy 20 to 30 minute runs.',
        { amount: 13.1, unit: 'mi' }),

      {
        id: LS, type: 'goal', name: 'Lean and strong', title: 'Lean and strong: 10 to 12% body fat', color: 'blue', createdAt: TODAY,
        measure: { unit: 'lifts', target: 4, per: 'week' },
        note: 'About 10 to 12% body fat at 5\'8" and 160 lb. Legs stay light while mileage builds: no calf raises, no kneeling, push-ups with hands elevated. Finals week: lifts can shrink to 2 sets each, and sleep wins over a lift.',
        path: [
          { name: 'Lifting block', start: TODAY, end: '2026-12-27', note: 'Four lifts a week, mornings. Week 7 drops one set per exercise.', target: 4 },
          { name: 'Race week', start: '2026-12-28', end: '2027-01-01', note: 'Lift 1 only, 2 sets each, easy.', target: 1 },
        ],
      },
      lift('lift-1', 'Lift 1: upper push + core', 2, [
        `Push, chin-ups, cable press and pulls, core. ${SETS}`,
        'A1 Push-up, hands elevated: 4 × 8-15 (past 15 on every set: lower the hands a step)',
        'A2 Chin-up: 4 × max - 1',
        'B1 Split-stance 1-arm cable press: 3 × 10-12 / side (front foot flat, no kneeling)',
        'B2 Cable face pull: 3 × 12-15 (rope to forehead, elbows high)',
        'C1 Cable lateral raise: 3 × 12-20 / side',
        'C2 Pallof press: 3 × 10 / side (hold 3 s at full reach)',
        'D1 Cable curl: 2 × 12-15',
        'D2 Cable rope pushdown: 2 × 12-15',
        'E Dead bug: 3 × 8 / side (low back flat on the floor)',
      ].join('\n')),
      lift('lift-2', 'Lift 2: light legs + pull', 3, [
        `Light legs, flat feet, no calf raises. ${SETS}`,
        'A1 Goblet squat to a bench (45 lb KB): 2 × 10-12 (weight in heel and mid-foot, 3 s down)',
        'A2 Pull-up: 3 × max - 1',
        'B1 Single-leg RDL (45 lb KB): 2 × 8-10 / leg (press the whole foot, not the ball)',
        'B2 Standing 1-arm cable row: 3 × 10-12 / side (pause 1 s at the ribs)',
        'C1 Tibialis raise, back to a wall: 3 × 15-20',
        'C2 Copenhagen side plank: 2 × 20-30 s / side (start with the knee on the bench)',
        'D Suitcase carry (45 lb KB): 3 × 40 m / side (stay tall, short flat-footed steps)',
      ].join('\n')),
      lift('lift-3', 'Lift 3: upper pull + core', 4, [
        `Pull-ups, press, rows, core. ${SETS}`,
        'A1 Pull-up (neutral or wide grip): 4 × max - 1',
        'A2 Standing KB press (45 lb): 3 × 4-8 / side (under 4 strict reps: small leg drive)',
        'B1 Split-stance 1-arm cable row: 3 × 10-12 / side',
        'B2 Push-up, hands elevated: 3 × max - 2 (3 s down)',
        'C1 Cable woodchop, high to low: 3 × 10 / side',
        'C2 Side plank: 3 × 30-45 s / side',
        'D Hanging knee raise: 3 × 10-12 (no swinging)',
      ].join('\n')),
      lift('lift-4', 'Lift 4: short upper + carries', 6, [
        `Short upper and carries. No legs: long run tomorrow. ${SETS}`,
        'A1 Push-up, hands elevated: 3 × max - 2',
        'A2 1-arm cable row: 3 × 10-12 / side',
        'B1 Cable lateral raise: 2 × 12-20 / side',
        'B2 Cable curl: 2 × 12-15',
        'C Farmer carry (two 45 lb KBs): 3 × 40 m (keep it crisp)',
      ].join('\n')),
      {
        id: `${LS}:t:lift-1-race-week`, type: 'task', goalId: LS, title: 'Lift 1: upper push + core (easy)',
        note: '2 sets each, easy. Race on Friday.', date: '2026-12-29', unit: 'lifts', done: false,
      },
    ],
  };
})();

// From plans/appearanceplan: skin, hair, posture, smile, wardrobe, and sleep as ONE goal.
// Nov 21, 2026 to May 9, 2027. The body-fat goal already exists (seed:lean-and-strong, batch
// above); this batch only adds its Monday check-in habits, without re-seeding the goal or its lifts.
const appearanceBlock = (() => {
  const T = '2026-11-21';
  const END = '2027-05-09';
  const ALL = [0, 1, 2, 3, 4, 5, 6];
  const A = 'seed:appearance';
  const LEAN = 'seed:lean-and-strong';

  const habit = (slug, title, days, extra = {}) => ({
    id: `${A}:${slug}`, type: 'habit', goalId: A, title, days, startDate: T, ...extra,
  });
  const task = (slug, date, title, note, extra = {}) => ({
    id: `${A}:t:${slug}`, type: 'task', goalId: A, title, ...(note && { note }), date, done: false, ...extra,
  });
  const lines = (...l) => l.join('\n');

  const BARBER = 'Script: "I\'m growing the top out. Just shape it and texturize so the waves separate. Low taper on the sides, scissor over comb, nothing high or skin-tight. Clean up ears and neckline."';
  const DIFFERIN_SKIP = 'Irritated? Skip one night and check this off anyway: that\'s the rule, not a miss. Don\'t advance a step until the skin settles.';
  const PHOTOS = 'Front, side, and a close-up of the face. Same spot and light, plain fitted tee, no filter.';
  const FIT = 'Fit: shoulder seam at the shoulder edge, sleeves hug without squeezing, tee hem at mid-zipper, no large logos, pants slim without bunching at the ankle. Between sizes, size down.';

  return {
    id: '2026-11-21-appearance',
    records: [
      {
        id: A, type: 'goal', name: 'Appearance', title: 'Clear skin, wavy hair, upright posture, a whiter smile, fitted clothes', color: 'cyan',
        date: END, createdAt: T,
        note: 'Clear, even skin; medium-length wavy hair (longer on top, short tapered sides); shoulders back, neck stacked; a clean, whiter smile; a fitted core wardrobe instead of oversized hoodies; 7.5+ hours of sleep. Review May 9 against photos and logs.',
        path: [
          { name: 'Set up', start: T, end: '2026-12-20', note: 'Products today, Differin from Nov 30, first cut by Dec 5, closet audit Dec 6, wardrobe phase 1 by Dec 20.' },
          { name: 'Winter break', start: '2026-12-21', end: '2027-01-31', note: 'Differin nightly from Dec 28, cheek bumps fewer by Jan 2, dentist by Jan 9, whitening Jan 10 to 31, skin check Jan 16, second cut, wardrobe phase 2 by Jan 31.' },
          { name: 'Check-in', start: '2027-02-01', end: '2027-02-21', note: 'Posture visibly better in side photos by Feb 14, red marks faded by Feb 21.' },
          { name: 'Finish', start: '2027-02-22', end: END, note: 'Third cut Mar 13 to 27. Clear, even skin and medium wavy hair by May 9.' },
        ],
      },

      // Skin
      habit('am-routine', 'AM skin routine', ALL, {
        note: lines('After the morning shower, before leaving.', 'Cleanse (lukewarm water, pat dry)', 'Azelaic acid on the cheeks', 'SPF 30 moisturizer', 'Lip balm', 'No picking; hands and phone off the cheeks.'),
      }),
      habit('pm-routine', 'PM skin routine', ALL, {
        time: '21:30',
        note: lines('Cleanse, Differin on scheduled nights, moisturize.', 'Cleanse (lukewarm water, pat dry)', 'Differin, only when it\'s on today\'s list', 'PM moisturizer', 'Lip balm', 'Mild stinging or flaking in the first 2 weeks is normal.'),
      }),
      habit('post-run-rinse', 'Rinse face after the run', [0, 2, 4, 6], {
        endDate: '2027-01-01',
        note: 'Rinse and moisturize within 30 min of finishing. Cold or windy: moisturize and lip balm before heading out.',
      }),
      habit('differin-step-1', 'Differin', [1, 3, 5], {
        time: '21:30', startDate: '2026-11-30', endDate: '2026-12-13', note: `Ramp step 1: Mon, Wed, Fri nights. ${DIFFERIN_SKIP}`,
      }),
      ...['2026-12-14', '2026-12-16', '2026-12-18', '2026-12-20', '2026-12-22', '2026-12-24', '2026-12-26'].map((d) =>
        task(`differin-${d}`, d, 'Differin', `Ramp step 2: every other night through Dec 27. ${DIFFERIN_SKIP}`, { time: '21:30' })),
      habit('differin-step-3', 'Differin', ALL, {
        time: '21:30', startDate: '2026-12-28',
        note: `Ramp step 3: nightly, if there's no more than mild flaking. If not, stay every other night and ask Claude to adjust. ${DIFFERIN_SKIP}`,
      }),
      task('buy-products', T, 'Buy missing skin and hair products', lines(
        'Skip what you already own. If something arrives late, azelaic starts that day and Differin 7+ days after.',
        'CeraVe Foaming Facial Cleanser (or Vanicream Gentle if skin is dry)',
        'CeraVe AM Facial Moisturizing Lotion SPF 30',
        'CeraVe PM Facial Moisturizing Lotion',
        'Differin (adapalene 0.1%) gel',
        'Azelaic acid 10% (The Ordinary Suspension or Paula\'s Choice Booster)',
        'Lip balm',
        'Gentle shampoo and conditioner',
        'Light leave-in spray (It\'s a 10 Miracle Leave-In or Not Your Mother\'s Curl Talk Leave-In)',
        'Sea salt spray or light mousse (Not Your Mother\'s Beach Babe or Curl Talk Mousse)',
        'Microfiber towel or an old cotton tee for drying hair',
        'Blotting papers',
        'Brow scissors, slant tweezers, nose/ear trimmer, nail clippers',
        'Floss',
        '2 extra pillowcases',
        'Optional: diffuser for the blow dryer',
      )),
      task('skin-check', '2027-01-16', 'Skin check', 'If it hasn\'t improved, or the cheeks burn or flush easily, book a dermatologist.'),

      // Hair and grooming
      habit('hair', 'Hair: wash and style', ALL, {
        note: lines(
          'Shampoo + condition Tue, Thu, Sat, Sun (any 3 to 4 days is fine); rinse + condition otherwise. Style every time.',
          '2 to 3 sprays of leave-in',
          'Sea salt spray or a palm-sized amount of mousse',
          'Scrunch upward',
          'Air dry, or diffuse on low heat (optional). Hands off while it dries.',
        ),
      }),
      habit('grooming', 'Weekly grooming', [0], {
        note: lines('Brows and stray neck hairs, nose and ear hair, nails.', 'Optional: change the pillowcase and wipe the phone screen (Wednesdays too).'),
      }),
      task('book-barber', '2026-11-28', 'Book first barber appointment', 'First choice: American Haircuts Midtown. Pick a barber who posts scissor work on top.'),
      task('cut-1', '2026-12-05', 'First haircut', `Shape it and start growing out. ${BARBER}`),
      task('cut-2', '2027-01-30', 'Second haircut (shape only)', `Any day Jan 16 to 30; book ahead. ${BARBER}`),
      task('cut-3', '2027-03-27', 'Third haircut (shape only)', `Any day Mar 13 to 27; book ahead. ${BARBER}`),

      // Posture
      habit('posture', 'Posture routine, 8 min', ALL, {
        time: '21:15',
        note: lines(
          'Bodyweight, about 8 minutes.',
          'Chin tucks: 2 × 10, 3 s hold',
          'Wall angels: 2 × 10',
          'Doorway pec stretch: 2 × 30 s / side',
          'Prone Y-T-W raises: 1 × 10 each letter',
          'Optional: dead hang from the bar, 2 × 30 s',
          'Through the day: shoulders back, neck tall.',
        ),
      }),

      // Smile
      habit('floss', 'Floss', ALL, { time: '21:30', note: 'Part of the PM routine.' }),
      task('book-dentist', '2026-12-01', 'Book dentist cleaning', 'For winter break, home (Cornelius) or Atlanta, whichever fits. Has to happen by Jan 9.'),
      task('cleaning', '2027-01-09', 'Dentist cleaning', 'Whitening starts after this.'),
      task('whitening-start', '2027-01-10', 'Start whitening strips', 'Crest 3D Whitestrips or similar; follow the box for daily wear time and number of days. Stop if teeth or gums hurt, restart after a few days.'),
      task('whitening-done', '2027-01-31', 'Whitening course finished'),

      // Wardrobe
      task('closet-audit', '2026-12-06', 'Closet audit', 'Pull anything oversized, stretched, or stained out of regular rotation. Note the sizes that fit well.'),
      task('tees', '2026-12-20', 'Own 5 fitted plain tees', `White ×2, black, gray, navy (e.g. Amazon Essentials Slim-Fit, Rhone, or Buck Mason). ${FIT}`),
      task('jeans', '2026-12-20', 'Own 2 pairs of slim or straight jeans', `Dark wash and light wash. ${FIT}`),
      task('wardrobe-2', '2027-01-31', 'Own wardrobe phase 2', lines(`Five pieces. ${FIT}`, 'Chinos', 'Overshirt or flannel', 'Plain crewneck sweater', 'Plain cold-weather jacket', 'Clean white leather sneakers')),

      // Sleep
      habit('bedtime', 'In bed by 10:15', ALL, { time: '22:15', note: 'For 7.5+ hours before the 5:30 to 5:45 wake-up. It shows up in skin and under-eyes.' }),

      // Progress photos and review
      ...['2026-11-22', '2026-12-20', '2027-01-17', '2027-02-14', '2027-03-14', '2027-04-11', '2027-05-09'].map((d, i) =>
        task(`photos-${d}`, d, i === 0 ? 'Progress photos (baseline)' : 'Progress photos',
          d === '2027-02-14' ? `${PHOTOS} Compare the side photos for posture.` : PHOTOS)),
      task('review', END, 'Review the appearance plan', 'Against the progress photos and logs. Then plan what\'s next and have Claude seed it.'),

      // Lean and strong (existing goal): Monday check-in
      { id: `${LEAN}:weigh-in`, type: 'habit', goalId: LEAN, title: 'Weigh-in', days: [1], startDate: T, amount: 160, unit: 'lb',
        note: 'Rest-day morning, after the bathroom and before eating. Check it off, then tap it to log the real number.' },
      { id: `${LEAN}:waist`, type: 'habit', goalId: LEAN, title: 'Waist at the navel', days: [1], startDate: T, unit: 'in',
        note: 'Right after the weigh-in. Check it off, then tap it to log inches.' },
    ],
  };
})();

// From plans/dylandoingit-brand-plan-brief.md: launch and run @dylandoingit, Nov 21, 2026 to Jan 10, 2027.
const brandBlock = (() => {
  const T = '2026-11-21';
  const B = 'seed:dylandoingit';
  const lines = (...l) => l.join('\n');

  const CAPTION = 'Caption: line 1 extends the hook, 2-4 short lines of specifics, 1 question, 3-5 specific hashtags.';
  const PRIVACY = 'Privacy: no routes or maps near campus (pace, distance, HR only), no last name, no school name ("CS student"), check frames for building names, room numbers, schedules. Tag locations only after leaving.';
  const REEL = lines(
    'Hook in the first 1.5 s: on-screen text + motion already happening, no intro. Title it "doing ___".',
    'Length: montage 7-20 s; talking or recipe 30-60 s. Cut every dead second.',
    'Cover: a frame from the video + the title, same spot every time.',
    'Audio: voiceover or own audio; trending audio low under b-roll; no other app\'s watermark.',
    CAPTION, PRIVACY, 'Reply to every comment within 1 hr of posting.',
  );
  const CAROUSEL = lines(
    'Title it "doing ___". Same Lightroom preset on every photo.',
    'Recipe: end on a recipe card (ingredients, protein per serving). Workout: end on a workout card (exercises, sets, reps).',
    'Sunday recap: miles, lifts, steps, sleep, one photo per day.',
    CAPTION, PRIVACY, 'Reply to every comment within 1 hr of posting.',
  );

  const task = (slug, date, title, note, extra = {}) => ({
    id: `${B}:t:${slug}`, type: 'task', goalId: B, title, ...(note && { note }), date, done: false, ...extra,
  });
  // A feed post: counts toward the weekly "posts" measure. `extra` (optional) leads the note.
  const post = (date, kind, what, extra) =>
    task(`post-${date}`, date, `${kind}: ${what}`, extra ? `${extra}\n${kind === 'Reel' ? REEL : CAROUSEL}` : kind === 'Reel' ? REEL : CAROUSEL,
      { amount: 1, unit: 'posts' });
  const habit = (slug, title, days, extra = {}) => ({
    id: `${B}:${slug}`, type: 'habit', goalId: B, title, days, startDate: '2026-11-30', ...extra,
  });
  const AWAY = 'Assumes a home kitchen. If you\'re not home, swap to a dining hall or dorm build.';

  return {
    id: '2026-11-21-dylandoingit',
    records: [
      {
        id: B, type: 'goal', name: '@dylandoingit', title: 'Launch @dylandoingit and post 6 a week', color: 'purple',
        date: '2026-11-30', endDate: '2027-01-10', createdAt: T,
        measure: { unit: 'posts', target: 6, per: 'week' },
        note: 'Launch Mon Nov 30, then 6 feed posts a week (4 reels, 2 carousels), stories on 4+ days, and 2+ finished posts banked at all times. Late post? Move it to that week\'s Saturday (edit its date); that isn\'t a miss. Optional extras: Sunday and Wednesday evening edit sessions (90 min each), one Trial Reel a week testing a second hook, 10 min of real comments on niche accounts a day. Goal for January: higher average watch time and sends per reach than the first 4 weeks.',
        path: [
          { name: 'Setup', start: T, end: '2026-11-29', note: 'Account, bio, preset, and gear by Nov 22. Bank 6 posts by Nov 29. Launch carousels Sat and Sun.', target: 2 },
          { name: 'Week 1', start: '2026-11-30', end: '2026-12-06', note: 'Launch reel Monday. Standard week.', target: 6 },
          { name: 'Week 2', start: '2026-12-07', end: '2026-12-13', note: 'Standard week.', target: 6 },
          { name: 'Week 3: Finals', start: '2026-12-14', end: '2026-12-20', note: 'LING Mon, MATH Tue 6-8:50pm, CS Wed 8-10:50am. Mostly banked posts, no Wednesday edit session.', target: 4 },
          { name: 'Week 4: Break', start: '2026-12-21', end: '2026-12-27', note: 'No post on Christmas.', target: 5 },
          { name: 'Week 5: Race week', start: '2026-12-28', end: '2027-01-03', note: 'Race-day stories Friday, race reel Saturday.', target: 6 },
          { name: 'Week 6', start: '2027-01-04', end: '2027-01-10', note: 'Monthly review Monday, then a standard week.', target: 6 },
        ],
      },

      // Setup: due by Sun Nov 22 (dated Nov 21; the app's one-day grace runs through the 22nd).
      task('creator-account', T, 'Switch @dylandoingit to a Creator account'),
      task('profile', T, 'Set name, bio, and profile photo', 'Name field: "Dylan | doing it". No last name anywhere, no school name in the bio (say "CS student").'),
      task('preset', T, 'Build the Lightroom preset and reel cover template', lines(
        'Pick one accent: clay #B5673E or olive #6B7A4B. Base: off-white #F4F1EA, near-black #1C1C1C.',
        'One neutral sans (Inter or Helvetica Neue), lowercase, one line per beat.',
        'Keep text out of the bottom ~20% and the right edge of reels.',
        'Same preset on every photo, same filter on every reel. Grade and crop only, no body modification.',
      )),
      task('gear', T, 'Order a phone tripod and wireless lav mic', lines(
        'Budget about $50 total.',
        'Tripod with a clamp and flexible legs.',
        'Wireless lav with a Lightning receiver (iPhone 14 is Lightning, not USB-C).',
      )),
      task('bank-6', '2026-11-28', 'Bank 6 finished posts', lines(
        'Due Sun Nov 29.',
        'Launch: "The doing list" carousel, Banana Apple Pie Oats recipe card, 5:30am day-in-the-life reel.',
        'Finals week: what I\'m not cutting (reel), 4-day split with almost no equipment (carousel), semester one photo dump (carousel; finish it Sat Dec 19).',
        'Capture: 4K 30 fps for talking and b-roll, 1080p 120 fps slow-mo for lifts and runs. Lock exposure and focus, gridlines on, wipe the lens. Shoot near windows. Edit in Edits (or CapCut), photos in Lightroom.',
      )),

      // Launch
      post('2026-11-28', 'Carousel', 'The doing list', 'What I\'m working on: sub-2 half on Jan 1, building apps, cooking more.'),
      post('2026-11-29', 'Carousel', 'Banana Apple Pie Oats recipe card'),
      post('2026-11-30', 'Reel', 'Doing a 5:30am day as a CS student', 'Launch post. Day-in-the-life with voiceover. Must be live today.'),

      // Week 1
      post('2026-12-01', 'Reel', 'Doing a high-protein plate at the dining hall'),
      post('2026-12-02', 'Reel', 'Doing push day with one cable machine'),
      post('2026-12-03', 'Carousel', 'What I eat in a day on a meal plan', 'Rough protein per meal.'),
      post('2026-12-04', 'Reel', 'Rebuilding from 5 miles a week', 'Night run with a pace/HR overlay. No map near campus.'),
      post('2026-12-06', 'Carousel', 'Week 1, done'),

      // Week 2
      post('2026-12-07', 'Reel', 'Doing a study day', 'Desk setup, focus blocks, timelapse + voiceover. Check frames for schedules and room numbers.'),
      post('2026-12-08', 'Reel', 'Doing a Greek yogurt bowl that hits 40 g protein'),
      post('2026-12-09', 'Reel', 'Doing pull day, cable only'),
      post('2026-12-10', 'Carousel', 'Dorm fridge staples for hitting protein'),
      post('2026-12-11', 'Reel', 'Easy run at Piedmont Park', 'Scenic + data overlay. The map is OK here (off campus).'),
      post('2026-12-13', 'Carousel', 'Week 2, done'),

      // Week 3: finals
      post('2026-12-14', 'Reel', 'Finals week: what I\'m not cutting', 'Banked. Sleep, lifts, runs.'),
      post('2026-12-16', 'Reel', 'Last final done, straight to a run', 'Shoot it live, simple cut.'),
      post('2026-12-18', 'Carousel', 'My 4-day split with almost no equipment', 'Banked. Workout card on the last slide.'),
      post('2026-12-20', 'Carousel', 'Semester one, done: photo dump', 'Banked photos; finish it Saturday.'),

      // Week 4: break
      post('2026-12-21', 'Reel', 'First morning of break, still up at 5:30'),
      post('2026-12-22', 'Reel', 'First real kitchen in four months: high-protein dinner', AWAY),
      post('2026-12-23', 'Reel', 'Doing training away from my gym'),
      post('2026-12-24', 'Carousel', 'A holiday recipe I make', `Add it to the Recipe Bank. ${AWAY}`),
      post('2026-12-27', 'Carousel', 'Week 4, done', 'Plus "half marathon in 5 days".'),

      // Week 5: race week
      post('2026-12-28', 'Reel', 'Half marathon Friday, from a low base: honest taper week'),
      post('2026-12-29', 'Reel', 'What I\'m eating before a half marathon'),
      post('2026-12-30', 'Carousel', '2026 done / 2027 doing list'),
      post('2026-12-31', 'Reel', 'Last day of 2026, montage'),
      task('race-stories', '2027-01-01', 'Race-day stories', 'Start line, watch screen at the mile markers, finish. No route map near campus.'),
      post('2027-01-02', 'Reel', 'Doing a half marathon on New Year\'s Day', 'Splits overlay. Post it regardless of finish time.'),
      post('2027-01-03', 'Carousel', 'Race recap', 'Splits, what went right and wrong, what\'s next.'),

      // Week 6
      task('monthly-review', '2027-01-04', 'Monthly review, 30 min', lines(
        'Rank all posts. Make more of the top 20% formats; cut or rework the bottom 20%. Adjust next month\'s template.',
        'This sets the watch-time and sends baseline for January.',
        'Then ask Claude to seed the next stretch (the plan ends Jan 10).',
      )),
      post('2027-01-04', 'Reel', 'Spring semester reset', 'Room, schedule, goals.'),
      post('2027-01-05', 'Reel', 'Plate build: rating the dining hall\'s protein options'),
      post('2027-01-06', 'Reel', 'First lift after the half'),
      post('2027-01-07', 'Carousel', 'Recipe card from the Recipe Bank'),
      post('2027-01-08', 'Reel', 'First run after the half: recovery in the data'),
      post('2027-01-10', 'Carousel', 'Week 6, done'),

      // Recurring from Nov 30 (the goal's end date, Jan 10, stops them)
      habit('capture', 'Capture 3 clips', [0, 1, 2, 3, 4, 5, 6], {
        note: 'Wide, action, detail; 5-10 s each. Rear camera on the tripod; front camera only for quick handheld.',
      }),
      habit('stories-check', 'Stories on 4+ days this week', [0], {
        note: 'Count this week\'s story days (1-3 frames each). Check it off only if it\'s 4 or more.',
      }),
      habit('weekly-review', 'Weekly review, 15 min', [0], {
        time: '20:00',
        note: lines(
          'Log each post: views, average watch time, sends per reach, saves, follows.',
          'Name the top post.',
          'Count banked posts: keep 2 or more in reserve.',
        ),
      }),
    ],
  };
})();

// Re-seed of seed:appearance: fold the daily items into a morning and a night routine.
// Keeps the goal's one-off tasks; ends the habits left out; removes the separate December
// Differin items (now part of the night routine).
const appearanceRoutinesBlock = (() => {
  const T = '2026-11-21';
  const END = '2027-05-09';
  const ALL = [0, 1, 2, 3, 4, 5, 6];
  const A = 'seed:appearance';
  const lines = (...l) => l.join('\n');
  return {
    id: '2026-11-21-appearance-routines',
    records: [
      {
        id: A, type: 'goal', name: 'Appearance', title: 'Clear skin, wavy hair, upright posture, a whiter smile, fitted clothes', color: 'cyan',
        date: END, createdAt: T,
        note: 'Clear, even skin; medium-length wavy hair (longer on top, short tapered sides); shoulders back, neck stacked; a clean, whiter smile; a fitted core wardrobe instead of oversized hoodies; 7.5+ hours of sleep. Review May 9 against photos and logs.',
        path: [
          { name: 'Set up', start: T, end: '2026-12-20', note: 'Products today, Differin from Nov 30, first cut by Dec 5, closet audit Dec 6, wardrobe phase 1 by Dec 20.' },
          { name: 'Winter break', start: '2026-12-21', end: '2027-01-31', note: 'Differin nightly from Dec 28, cheek bumps fewer by Jan 2, dentist by Jan 9, whitening Jan 10 to 31, skin check Jan 16, second cut, wardrobe phase 2 by Jan 31.' },
          { name: 'Check-in', start: '2027-02-01', end: '2027-02-21', note: 'Posture visibly better in side photos by Feb 14, red marks faded by Feb 21.' },
          { name: 'Finish', start: '2027-02-22', end: END, note: 'Third cut Mar 13 to 27. Clear, even skin and medium wavy hair by May 9.' },
        ],
      },
      {
        id: `${A}:am-routine`, type: 'habit', goalId: A, title: 'Morning routine', days: ALL, startDate: T,
        note: lines(
          'Skin and hair, after the shower.',
          'Cleanse (lukewarm water, pat dry)',
          'Azelaic acid on the cheeks',
          'SPF 30 moisturizer, lip balm',
          'Hair: shampoo + condition Tue, Thu, Sat, Sun; rinse + condition otherwise',
          'Style: 2 to 3 sprays of leave-in, sea salt spray or mousse, scrunch up, air dry or diffuse. Hands off while it dries.',
        ),
      },
      {
        id: `${A}:pm-routine`, type: 'habit', goalId: A, title: 'Night routine', days: ALL, startDate: T, time: '21:15',
        note: lines(
          'Posture, floss, skin, then in bed by 10:15. Check it off once you\'re in bed.',
          'Posture, 8 min: chin tucks 2 × 10 (3 s hold), wall angels 2 × 10, doorway pec stretch 2 × 30 s / side, prone Y-T-W 1 × 10 each, optional dead hang 2 × 30 s',
          'Floss',
          'Cleanse (lukewarm water, pat dry)',
          'Differin on its nights: Mon, Wed, Fri from Nov 30; every other night Dec 14 to 27; nightly from Dec 28 if flaking stays mild. Irritated? Skip a night (not a miss) and don\'t advance until the skin settles.',
          'PM moisturizer, lip balm',
          'In bed by 10:15 for 7.5+ hours.',
        ),
      },
      {
        id: `${A}:grooming`, type: 'habit', goalId: A, title: 'Sunday grooming', days: [0], startDate: T,
        note: lines('Brows and stray neck hairs, nose and ear hair, nails.', 'Optional: change the pillowcase and wipe the phone screen (Wednesdays too).'),
      },
      // Separate Differin nights, now covered by the night routine: removed.
      ...['2026-12-14', '2026-12-16', '2026-12-18', '2026-12-20', '2026-12-22', '2026-12-24', '2026-12-26'].map((d) => ({
        id: `${A}:t:differin-${d}`, type: 'task', goalId: A, title: 'Differin', date: d, time: '21:30', done: false, deleted: true,
      })),
    ],
  };
})();

// From docs/superpowers/plans/internship.md: paid summer 2027 internship search, Dec 16, 2026 to
// Mar 31, 2027. Outreach tasks count 1 "outreach" each toward the weekly measure; follow-ups don't.
const internshipBlock = (() => {
  const T = '2026-12-17';
  const I = 'seed:internship';
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const t = (date, title, note, extra = {}) => ({
    id: `${I}:t:${slug(title)}`, type: 'task', goalId: I, title, note: note.join('\n'), date, done: false,
    ...(title.startsWith('Outreach · ') && { amount: 1, unit: 'outreach' }), ...extra,
  });

  return {
    id: '2026-12-17-internship',
    records: [
      {
        id: I, type: 'goal', name: 'Internship 2027', title: 'Land a paid summer 2027 internship', color: 'green',
        date: '2026-12-16', endDate: '2027-03-31', createdAt: T,
        measure: { unit: 'outreach', target: 8, per: 'week' },
        stat: { value: '42', label: 'companies in Tracker' },
        note: 'Every first message leads with a proof link and asks for a paid summer internship. For a posted role, apply and email a person the same day; every follow-up adds something new. Log each touch in the Tracker sheet, and if a first send slips, move its follow-ups by the same number of days.',
        path: [
          { name: 'Build portal', start: '2026-12-16', end: '2027-01-03', note: 'Portal site first; only the 3 posted roles go out (Dec 23).', target: 3 },
          { name: 'A list', start: '2027-01-04', end: '2027-01-18', note: 'Launch the portal site, then A-list startups with it live.', target: 8 },
          { name: 'B and C list', start: '2027-01-19', end: '2027-02-07', note: 'Demos ship; B and C list go out; follow-ups stack up.', target: 8 },
          { name: 'Keep going', start: '2027-02-08', end: '2027-03-31', note: 'Follow-ups, calls, interviews, new companies.', target: 8 },
        ],
      },
      {
        id: `${I}:leetcode`, type: 'habit', goalId: I, title: 'LeetCode · Java, no AI', days: [0, 1, 2, 3, 4, 5, 6],
        amount: 1, unit: 'problem', startDate: T, endDate: '2027-03-31',
        note: ['Easy or medium', 'Timed: 45 min', 'No AI, no autocomplete', 'Stuck at 45 min: read the solution, redo it tomorrow'].join('\n'),
      },
      t('2026-12-16', 'Get CFBD API key', ['CollegeFootballData.com key for the portal site']),
      t('2026-12-17', 'Pin Wavebar + README', ['README: what it does, how it reads Spotify, one screenshot', 'Pin it on your GitHub profile']),
      t('2026-12-17', 'Portal design doc', ['1 page: data flow, tables, pages', 'Write it before prompting any AI']),
      t('2026-12-21', 'Portal · load data', ['2021-2026 portal entries + player stats into a local database']),
      t('2026-12-22', 'Check final grades', ['Grades post after 6 PM ET', 'If GPA is 3.5+, send it to Claude for the resume'], { time: '18:00' }),
      t('2026-12-23', 'Outreach · Esri', ['Who: Esri engineers who went to Georgia Tech (LinkedIn search: Esri + Georgia Tech)', 'Apply on the careers portal (window closes Dec 31). Add GPA if 3.5+.', 'Message 2 Esri engineers who are GT alums; ask what their team looks for in interns.', 'Prep Java data-structures questions; they screen on fundamentals.', 'Proof: Flames; transfer portal site once live', 'Log the touch in Tracker']),
      t('2026-12-23', 'Outreach · Muon Space', ['Who: Engineers on the FireSat / IR data team (LinkedIn)', 'Apply to Ground Software and Information Systems on Greenhouse. Add GPA if 3.5+.', '3-line note to 2 FireSat-team engineers with Flames and why FireSat matters to you.', 'Proof: Flames; FIRMS fire-data notebook', 'Log the touch in Tracker']),
      t('2026-12-23', 'Outreach · Planet', ['Who: GT alums at Planet (LinkedIn)', 'Apply to the live Summer 2027 intern role. Add GPA if 3.5+.', 'Message 2 GT alums at Planet for advice.', 'Proof: Flames; distillation demo', 'Log the touch in Tracker']),
      t('2026-12-27', 'Portal · carryover analysis', ['Production before vs after transfer, by position and type of move']),
      t('2026-12-30', 'Follow up · Esri · day 7', ['Ask one of them for a referral, with the Flames link.', 'Log the touch in Tracker']),
      t('2026-12-30', 'Follow up · Muon Space · day 7', ['Follow up with something new, such as a notebook on public NASA FIRMS fire data.', 'Log the touch in Tracker']),
      t('2026-12-31', 'Portal · search page + deploy', ['Player search page and projections', 'Deploy, then test on your phone']),
      t('2027-01-03', 'Portal · final fixes + launch post', ['Fix anything from the phone test', 'Draft the r/CFB post']),
      t('2027-01-04', 'Launch portal site', ['Portal window opens today', 'Post to r/CFB and team subreddits', 'Track users daily through Jan 13']),
      t('2027-01-05', 'Start distillation demo', ['Large teacher model vs small student on street imagery', 'Used for Placemetry, Pano AI, DigitalPath', 'Done by Jan 18']),
      t('2027-01-06', 'Outreach · Snapp', ['Who: Shawn Tsao (CEO); Andrew Tamura (CTO)', 'Email Shawn and Andrew with the site, its user count and one question about their live data pipelines; ask for a paid summer internship.', 'Proof: Transfer portal site with real users', 'Log the touch in Tracker']),
      t('2027-01-06', 'Follow up · Esri · day 14', ['Email university recruiting with your application ID and one line on your map/GIS work.', 'Log the touch in Tracker']),
      t('2027-01-06', 'Follow up · Muon Space · day 14', ['Ask for 15 minutes on what interns ship.', 'Log the touch in Tracker']),
      t('2027-01-07', 'Outreach · Circleback', ['Who: Kevin Jacyna (founder)', 'Apply on YC.', 'Email Kevin: live portal site, plus you shipped an Electron app (Wavebar) and use React; link the repo.', 'Proof: Live portal site; Wavebar repo; small Electron prototype', 'Log the touch in Tracker']),
      t('2027-01-07', 'Outreach · Waypoint Transit', ['Who: Ryan Johnston (co-founder, CTO); Varun Tandon (co-founder, CEO)', 'Create a Work at a Startup profile and apply to any open intern role.', 'Email Ryan: ask if they are hiring Summer 2027 interns; lead with the live portal site.', 'Proof: Live portal site; Next.js map of one Atlanta corridor (open data)', 'Log the touch in Tracker']),
      t('2027-01-08', 'Outreach · Adam', ['Who: Zach Dive (co-founder)', 'Apply to Residency through YC Work at a Startup.', 'Email Zach, leading with the live portal site, one thing you made in their product and one feature idea.', 'Proof: Live portal site; Three.js text-to-parametric-part prototype', 'Log the touch in Tracker']),
      t('2027-01-08', 'Outreach · Preload', ['Who: Founders (YC company page)', 'Apply; name the data platform and robotics / policy learning teams.', 'Email a founder, leading with the live portal site: you build data tooling fast and want the robotics side.', 'Proof: Live portal site; sensor-data dashboard demo', 'Log the touch in Tracker']),
      t('2027-01-08', 'Outreach · Technosylva', ['Who: Joaquin Ramirez (President); San Diego engineers', 'Email Joaquin with Flames and one question about how they validate spread models; ask for a paid summer role.', 'Proof: Flames; 1-page spread-model write-up', 'Log the touch in Tracker']),
      t('2027-01-09', 'Outreach · CTGT', ['Who: Founders (YC company page)', 'Apply on YC.', 'Short note to a founder with the live portal site and why their problem interests you.', 'Proof: Live portal site; small LLM guardrail demo', 'Log the touch in Tracker']),
      t('2027-01-09', 'Outreach · Soren', ['Who: Kevin Xie (CEO)', 'Apply on YC.', 'Email Kevin with the live portal site and one AI workflow you built.', 'Proof: Live portal site; small AI operations-agent demo', 'Log the touch in Tracker']),
      t('2027-01-09', 'Resume update with portal site', ['Send Claude the live link and user count', 'Portal site becomes the top project']),
      t('2027-01-11', 'Follow up · Snapp · day 4', ['Use their app and send one specific bug or feature note.', 'Log the touch in Tracker']),
      t('2027-01-11', 'Follow up · Technosylva · day 3', ['Connect with 2 San Diego engineers.', 'Log the touch in Tracker']),
      t('2027-01-12', 'Outreach · Vibrant Planet', ['Who: Allison Wolff (co-founder, CEO); Joe H. Scott (Pyrologix founder)', 'One email to Allison and Joe: Flames plus interest in Pyrologix\'s simulation work; ask for a paid summer role.', 'Proof: Flames; Wildfire Risk to Communities notebook', 'Log the touch in Tracker']),
      t('2027-01-12', 'Outreach · XyloPlan', ['Who: Scott Cheeseman (co-founder, CEO)', 'Email Scott: you build map UIs and fire sims; offer to build tooling for Fire Pathways; ask that it be paid.', 'Proof: Flames; map-UI mockup', 'Log the touch in Tracker']),
      t('2027-01-12', 'Follow up · Circleback · day 5', ['Send a tiny Electron prototype of a feature their desktop app could use.', 'Log the touch in Tracker']),
      t('2027-01-12', 'Follow up · Waypoint Transit · day 5', ['Send one concrete improvement you would build for their corridor studies.', 'Log the touch in Tracker']),
      t('2027-01-13', 'Claim GT Impulse deliverable', ['Pick something you can ship by midterms', 'It becomes a resume line']),
      t('2027-01-13', 'Outreach · Earth Force Technologies', ['Who: Justin Dawe (founder, CEO)', 'Email Justin: you build web apps; ask about their Portal app and a paid summer role.', 'Proof: Job-site map dashboard prototype', 'Log the touch in Tracker']),
      t('2027-01-13', 'Follow up · Adam · day 5', ['Send a short screen recording of a browser prototype that turns a text spec into a parametric part.', 'Log the touch in Tracker']),
      t('2027-01-13', 'Follow up · Muon Space · day 21', ['Last note, then a monthly update.', 'Log the touch in Tracker']),
      t('2027-01-14', 'Outreach · Watch Duty', ['Who: John Mills (co-founder, CEO, software engineer)', 'Email John with your portal traffic numbers and how you kept the site up.', 'Proof: Portal site + traffic numbers', 'Log the touch in Tracker']),
      t('2027-01-14', 'Start scenario demo', ['3D scenario demo built on Flames', 'Used for Parallax, SafeWorld, Antioch', 'Done by Jan 27']),
      t('2027-01-15', 'Outreach · NASA FireSage', ['Who: Program page', 'Check the 2027 dates and apply on day one.', 'Email the faculty mentor with Flames.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-01-15', 'Follow up · Preload · day 7', ['Send a small dashboard that ingests and plots sensor data.', 'Log the touch in Tracker']),
      t('2027-01-15', 'Follow up · Technosylva · day 7', ['Send a 1-page write-up comparing your spread model to Rothermel.', 'Log the touch in Tracker']),
      t('2027-01-15', 'Follow up · Vibrant Planet · day 3', ['Connect with a Pyrologix analyst.', 'Log the touch in Tracker']),
      t('2027-01-15', 'Follow up · XyloPlan · day 3', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-18', 'Distillation demo done', ['Write down one number: speed vs accuracy', 'Placemetry send is tomorrow']),
      t('2027-01-18', 'Follow up · CTGT · day 7', ['Follow up with a small LLM guardrail demo.', 'Log the touch in Tracker']),
      t('2027-01-18', 'Follow up · Earth Force Technologies · day 3', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-18', 'Follow up · Snapp · day 10', ['Follow up with traffic from the full portal window.', 'Log the touch in Tracker']),
      t('2027-01-18', 'Follow up · Soren · day 7', ['Follow up with a small agent demo.', 'Log the touch in Tracker']),
      t('2027-01-18', 'Follow up · Watch Duty · day 3', ['Check their careers page for paid roles and apply to any that fit.', 'Log the touch in Tracker']),
      t('2027-01-19', 'Outreach · LGND', ['Who: Founders (LinkedIn)', 'Build a small demo that searches open satellite tiles by text.', 'Email the founders; ask for a paid summer internship.', 'Proof: Text-to-satellite-tile search demo', 'Log the touch in Tracker']),
      t('2027-01-19', 'Outreach · Placemetry', ['Who: Erik Johnson (CEO), already talked', 'Send the distillation demo with one question about their models.', 'Ask directly for a paid summer internship.', 'Proof: Image distillation demo', 'Log the touch in Tracker']),
      t('2027-01-19', 'Follow up · Circleback · day 12', ['Follow up; ask whether sophomores are considered.', 'Log the touch in Tracker']),
      t('2027-01-19', 'Follow up · Vibrant Planet · day 7', ['Send a short analysis of public Wildfire Risk to Communities data.', 'Log the touch in Tracker']),
      t('2027-01-19', 'Follow up · Waypoint Transit · day 12', ['Ask for a 20-minute call or a short paid trial project.', 'Log the touch in Tracker']),
      t('2027-01-19', 'Follow up · XyloPlan · day 7', ['Send a mockup of one feature built on their public outputs.', 'Log the touch in Tracker']),
      t('2027-01-20', 'Outreach · TerraByte AI', ['Who: Co-founders from Microsoft Planetary Computer (LinkedIn)', 'Email the founders with a small satellite-data demo; ask for a paid summer internship.', 'Proof: Satellite-data demo', 'Log the touch in Tracker']),
      t('2027-01-20', 'Outreach · Worldscape.ai', ['Who: Founders (LinkedIn)', 'Email the founders with Flames and a map demo; ask for a paid summer internship.', 'Proof: Flames + map demo', 'Log the touch in Tracker']),
      t('2027-01-20', 'Follow up · Adam · day 12', ['Ask whether a short paid work trial is possible; their hiring already uses one.', 'Log the touch in Tracker']),
      t('2027-01-20', 'Follow up · Earth Force Technologies · day 7', ['Send a small map dashboard of machines and job sites.', 'Log the touch in Tracker']),
      t('2027-01-21', 'Outreach · Arkero', ['Who: Founders (LinkedIn)', 'Email the founders with the portal site and user numbers; ask for a paid summer internship.', 'Proof: Transfer portal site', 'Log the touch in Tracker']),
      t('2027-01-21', 'Outreach · Wherobots', ['Who: Mo Sarwat, Jia Yu (co-founders)', 'Fix a small issue or docs gap in Apache Sedona, the open-source project behind Wherobots.', 'Email the founders with the merged pull request; ask for a paid summer internship.', 'Proof: Merged Apache Sedona pull request', 'Log the touch in Tracker']),
      t('2027-01-21', 'Follow up · Watch Duty · day 7', ['Send a small feature prototype on public fire data.', 'Log the touch in Tracker']),
      t('2027-01-22', 'Outreach · Duality AI', ['Who: Simulation engineers (LinkedIn)', 'Check their apprentice simulation roles and confirm they are paid.', 'Try their Falcon EDU license and build a small scene.', 'Email an engineer with it; ask about summer.', 'Proof: Falcon scene + Flames', 'Log the touch in Tracker']),
      t('2027-01-22', 'Outreach · GameRun', ['Who: Founders (LinkedIn)', 'Email the founders with the portal site and your running-data interest; ask for a paid summer internship.', 'Proof: Transfer portal site', 'Log the touch in Tracker']),
      t('2027-01-22', 'Follow up · Preload · day 14', ['Follow up with a question about their data pipeline.', 'Log the touch in Tracker']),
      t('2027-01-22', 'Follow up · Technosylva · day 14', ['Ask an engineer for a referral to an open role.', 'Log the touch in Tracker']),
      t('2027-01-23', 'Outreach · FireDome', ['Who: Gadi Benjamini (CEO); Adi Naor Pomerantz (CTO)', 'Email Gadi and Adi: offer software help for the new US control room; ask for a paid summer role.', 'Proof: Detection-map dashboard mockup', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · Arkero · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · CTGT · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · LGND · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · Placemetry · day 5', ['Share a second result (speed vs accuracy).', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · Snapp · day 18', ['Last note; offer a 1-week paid trial.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · Soren · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · TerraByte AI · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-25', 'Follow up · Worldscape.ai · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-26', 'Find a Hacklytics team', ['Event is usually in February']),
      t('2027-01-26', 'Outreach · Pano AI', ['Who: Sonia Kastner (founder, CEO); ML engineers', 'Message 2 ML or web engineers with the distillation demo.', 'Proof: Distillation demo', 'Log the touch in Tracker']),
      t('2027-01-26', 'Outreach · Rain', ['Who: Max Brodie (co-founder, CEO)', 'Add water-drop placement to Flames and show how spread changes.', 'Email Max with it; ask for a paid summer internship.', 'Proof: Flames with drop-placement feature', 'Log the touch in Tracker']),
      t('2027-01-26', 'Follow up · GameRun · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-26', 'Follow up · Vibrant Planet · day 14', ['Ask for 15 minutes.', 'Log the touch in Tracker']),
      t('2027-01-26', 'Follow up · XyloPlan · day 14', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-01-27', 'Outreach · BurnBot', ['Who: Anukool Lakhina (CEO)', 'Email Anukool with a simple map tool for planning prescribed-burn lines; ask for a paid summer role.', 'Proof: Burn-line planning map', 'Log the touch in Tracker']),
      t('2027-01-27', 'Outreach · Gridware', ['Who: Tim Barat (CEO); engineers', 'Check the careers page and apply to any intern role.', 'Message an engineer with Flames.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-01-27', 'Scenario demo done', ['Record a short screen capture', 'Parallax and SafeWorld sends are tomorrow']),
      t('2027-01-27', 'Follow up · Earth Force Technologies · day 14', ['Ask for a call.', 'Log the touch in Tracker']),
      t('2027-01-27', 'Follow up · FireDome · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-01-28', 'Outreach · DigitalPath', ['Who: Ethan Higgins (System Architect); Jim Higgins (CEO)', 'Email Ethan with the distillation demo applied to smoke images; ask for a paid summer role.', 'Proof: Distillation demo on smoke images', 'Log the touch in Tracker']),
      t('2027-01-28', 'Outreach · Parallax Worlds', ['Who: Tanmay Agarwal, Aumkar Renavikar (co-founders)', 'Email both founders with the scenario demo (randomized lighting, part size, friction; logs which runs fail); ask for a paid summer internship.', 'Proof: Flames + scenario demo', 'Log the touch in Tracker']),
      t('2027-01-28', 'Outreach · SafeWorld', ['Who: Kyle Wong, Simo Rachidi, Ding Zhao (co-founders)', 'Email Kyle and Simo with the scenario demo; ask for a paid summer internship on their browser scenario builder.', 'Proof: Scenario demo (robot + walking person near-miss replay)', 'Log the touch in Tracker']),
      t('2027-01-28', 'Outreach · ZestyAI', ['Who: Attila Toth (co-founder, CEO)', 'Email Attila with Flames and one question about Z-FIRE.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-01-28', 'Follow up · Circleback · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-01-28', 'Follow up · Watch Duty · day 14', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-01-28', 'Follow up · Waypoint Transit · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-01-28', 'Follow up · Wherobots · day 7', ['Second contribution.', 'Log the touch in Tracker']),
      t('2027-01-29', 'Outreach · Antioch', ['Who: Harry Mellsop (co-founder, CEO)', 'Email Harry with a harness that runs 100 randomized scenarios and reports pass/fail; ask for a paid summer internship in New York.', 'Proof: Scenario demo as a sim test harness + Flames', 'Log the touch in Tracker']),
      t('2027-01-29', 'Outreach · Felt', ['Who: Sam Hashemi (CEO); hello@felt.com', 'Email hello@felt.com with a map project built on Felt.', 'Proof: Map project built on Felt', 'Log the touch in Tracker']),
      t('2027-01-29', 'Outreach · Genasys', ['Who: Careers page; San Diego engineers', 'Check careers and apply to any intern role.', 'Message an engineer on the EVAC team.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-01-29', 'Follow up · Adam · day 21', ['Last note, then monthly.', 'Log the touch in Tracker']),
      t('2027-01-29', 'Follow up · LGND · day 10', ['Follow up with results.', 'Log the touch in Tracker']),
      t('2027-01-29', 'Follow up · Preload · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-01-29', 'Follow up · Technosylva · day 21', ['Last note; check careers monthly.', 'Log the touch in Tracker']),
      t('2027-01-30', 'Outreach · Frontline Wildfire Defense', ['Who: Harry Statter (CEO)', 'Email Harry; ask about software work on their remote-control app.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-01-30', 'Outreach · Mast Reforestation', ['Who: CEO or CTO (LinkedIn)', 'Email leadership; ask about paid data or field roles.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Arkero · day 10', ['Follow up with one idea for their matchday tools.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · BurnBot · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Duality AI · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · GameRun · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Parallax Worlds · day 4', ['LinkedIn connect with a 1-line note.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Placemetry · day 12', ['Ask for a call to scope a summer project.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Rain · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · SafeWorld · day 4', ['LinkedIn note.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · TerraByte AI · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-01', 'Follow up · Worldscape.ai · day 10', ['Follow up with something new.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Outreach · World Mechanics', ['Who: Sonia Joseph (co-founder, CEO)', 'Only reach out with a real artifact, such as a probe of what a small sim-trained model learns.', 'Proof: Interpretability probe on a small sim-trained model', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · Antioch · day 4', ['Connect with one of their engineers.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · Felt · day 4', ['Message Sam on LinkedIn.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · FireDome · day 10', ['Send a dashboard mockup of detections on a map.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · Pano AI · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · Vibrant Planet · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-02', 'Follow up · XyloPlan · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-03', 'Outreach · ALERTCalifornia', ['Who: Falko Kuester (co-director)', 'Email Falko; ask about paid summer research.', 'Proof: Flames; distillation demo', 'Log the touch in Tracker']),
      t('2027-02-03', 'Follow up · Earth Force Technologies · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-03', 'Follow up · Gridware · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-04', 'Outreach · Albedo', ['Who: Topher Haddad (CEO); careers page', 'Check for software intern postings.', 'Message an engineer if one opens.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-02-04', 'Follow up · DigitalPath · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-04', 'Follow up · Watch Duty · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-04', 'Follow up · Wherobots · day 14', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-04', 'Follow up · ZestyAI · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-05', 'Outreach · Firemaps', ['Who: Jahan Khanna (CEO)', 'Check for recent activity.', 'If active, short email to Jahan.', 'Proof: Flames', 'Log the touch in Tracker']),
      t('2027-02-05', 'Follow up · Genasys · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-05', 'Follow up · Rain · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Antioch · day 10', ['Follow up with results.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · BurnBot · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Felt · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Frontline Wildfire Defense · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · LGND · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Mast Reforestation · day 7', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Parallax Worlds · day 10', ['Follow up with a new batch of runs and what broke.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · Placemetry · day 20', ['Last note, then monthly updates.', 'Log the touch in Tracker']),
      t('2027-02-08', 'Follow up · SafeWorld · day 10', ['Send an improved version.', 'Log the touch in Tracker']),
      t('2027-02-09', 'Follow up · Pano AI · day 14', ['Ask whether they take interns and for a referral.', 'Log the touch in Tracker']),
      t('2027-02-09', 'Follow up · TerraByte AI · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-09', 'Follow up · Worldscape.ai · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-10', 'Follow up · Arkero · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-10', 'Follow up · Gridware · day 14', ['Ask for a referral.', 'Log the touch in Tracker']),
      t('2027-02-11', 'Follow up · DigitalPath · day 14', ['Email Jim.', 'Log the touch in Tracker']),
      t('2027-02-11', 'Follow up · Duality AI · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-11', 'Follow up · GameRun · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-11', 'Follow up · Wherobots · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-11', 'Follow up · ZestyAI · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-12', 'Follow up · FireDome · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-12', 'Follow up · Genasys · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-12', 'Follow up · World Mechanics · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-15', 'Follow up · ALERTCalifornia · day 10', ['Follow up.', 'Log the touch in Tracker']),
      t('2027-02-15', 'Follow up · Frontline Wildfire Defense · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-15', 'Follow up · Mast Reforestation · day 14', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-15', 'Follow up · Rain · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-16', 'Follow up · BurnBot · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-16', 'Follow up · Pano AI · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-17', 'Follow up · Gridware · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-17', 'Follow up · Parallax Worlds · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-17', 'Follow up · SafeWorld · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-18', 'Follow up · Antioch · day 20', ['Last note, then monthly.', 'Log the touch in Tracker']),
      t('2027-02-18', 'Follow up · DigitalPath · day 21', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-18', 'Follow up · Felt · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-22', 'Follow up · World Mechanics · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-02-23', 'Follow up · ALERTCalifornia · day 20', ['Last note.', 'Log the touch in Tracker']),
      t('2027-03-01', 'Planet · March postings', ['Apply to the main intern postings the day they open.', 'Ask an alum for a referral the same day']),
    ],
  };
})();

export const SEEDS = [halfMarathonBlock, appearanceBlock, brandBlock, appearanceRoutinesBlock, internshipBlock];
