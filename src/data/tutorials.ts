import type { Tutorial } from '../types';

export const tutorials: Tutorial[] = [
  {
    slug: 'chefs-knife-grip',
    title: 'How to Properly Hold and Use a Chef’s Knife',
    overview:
      'The pinch grip, the claw, and the rocking motion — the three habits that make every other task in the kitchen faster and safer.',
    intro: [
      'Almost every home cook holds a knife the way they were never taught to: hand wrapped around the handle, fingers behind the blade, wrist doing all the work. It feels natural and it is the reason chopping is slow, tiring and occasionally bloody.',
      'Fixing it takes about fifteen minutes of deliberate practice and pays back for the rest of your cooking life.',
    ],
    image:
      'https://images.unsplash.com/photo-1594221708779-94832f4320d1?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A chef’s knife on a wooden board beside sliced vegetables',
    topic: 'knife-skills',
    skillLevel: 'Easy',
    learnMinutes: 20,
    published: '2026-07-14',
    lessons: [
      {
        title: 'Adopt the pinch grip',
        body: 'Pinch the blade itself — thumb on one side, the knuckle of your index finger on the other — just forward of the bolster, and wrap your remaining three fingers loosely around the handle. Control moves from your wrist into the blade, which means less effort and far more precision. It will feel wrong for about a day.',
      },
      {
        title: 'Build the claw',
        body: 'Curl the fingertips of your guiding hand under, so the flat of your knuckles faces the blade and your nails point down into the food. The side of the knife rests against your knuckles and rides along them. Your fingertips are physically behind the cutting edge at all times.',
      },
      {
        title: 'Let the knuckles set the width',
        body: 'The blade stays in contact with your knuckles throughout, so the thickness of each slice is controlled by how far you retreat your guiding hand between cuts — not by aiming the knife. Small retreats give fine slices; larger ones give chunks.',
      },
      {
        title: 'Rock, do not chop',
        body: 'The tip of the knife should never leave the board. Push the blade forward and down through the food, then draw it back, keeping the tip anchored. You are slicing along the length of the edge rather than crushing straight down, which is why a rocked cut is cleaner and quieter.',
      },
      {
        title: 'Practise on an onion',
        body: 'Halve it pole to pole, sit it flat side down, and make horizontal cuts towards the root, then vertical ones, then slice across. The root end holds everything together until the last moment. Two onions of deliberate practice is enough to make the grip automatic.',
      },
    ],
    practicalTips: [
      'A sharp knife is a safe knife. Blunt blades slip off surfaces instead of biting into them.',
      'Put a damp cloth or a sheet of kitchen paper under your board. A board that slides is the most common cause of cuts.',
      'Cut a flat face on anything round before you do anything else. Round food rolls.',
      'Steel the blade every few uses; sharpen properly every few months.',
    ],
    relatedRecipeSlugs: ['french-onion-soup', 'charred-broccolini-grain-bowl', 'truffle-mushroom-risotto'],
  },
  {
    slug: 'silky-pan-sauce',
    title: 'How to Make a Silky Pan Sauce',
    overview:
      'Fond, deglaze, reduce, mount. Four steps, two minutes, and a sauce for anything you have just seared.',
    intro: [
      'A pan sauce is the highest return on effort in all of cooking. The flavour base is already in the pan — those browned bits left behind by whatever you just cooked — and it costs you two minutes and a knob of butter to turn it into something that looks like restaurant food.',
      'Learn the sequence once and it works for chicken, steak, pork, fish, mushrooms and scallops without modification.',
    ],
    image:
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A whisk emulsifying butter into a glossy sauce in a steel pan',
    topic: 'sauce-making',
    skillLevel: 'Intermediate',
    learnMinutes: 25,
    published: '2026-06-28',
    lessons: [
      {
        title: 'Protect the fond',
        body: 'The brown residue welded to the pan after searing is called fond, and it is the entire flavour of the sauce. Use stainless steel or cast iron rather than non-stick, which is designed to prevent exactly the sticking you want here. Never rinse the pan.',
      },
      {
        title: 'Pour off the fat, keep the solids',
        body: 'Tip out all but a teaspoon of rendered fat. Too much and the sauce will be greasy and refuse to emulsify. Add a finely diced shallot and cook for a minute in what remains.',
      },
      {
        title: 'Deglaze',
        body: 'Add roughly 100 ml of liquid — wine, vermouth, stock, cider, even water — and scrape the base immediately with a wooden spoon while it bubbles. Every bit of fond should lift and dissolve. The pan should be visibly clean before you move on.',
      },
      {
        title: 'Reduce to a syrup',
        body: 'Let it boil until reduced by two-thirds and just syrupy. Drag the spoon across the pan: the trail should hold for a second. Under-reducing is the most common failure — a thin sauce will not carry butter.',
      },
      {
        title: 'Mount with cold butter',
        body: 'Take the pan off the heat and wait twenty seconds. Whisk in cold cubed butter one piece at a time, adding the next only as the last disappears. The sauce turns glossy and thickens as the fat suspends in the liquid. Above roughly 80°C this emulsion breaks, which is why the pan comes off the heat.',
      },
      {
        title: 'Balance at the end',
        body: 'Finish with acid — lemon juice or a splash of vinegar — then soft herbs, then salt. Always in that order, and always taste between each.',
      },
    ],
    practicalTips: [
      'Keep the butter in the fridge until the moment you need it. Cold fat emulsifies; soft fat splits.',
      'If it splits, remove from the heat and whisk in a teaspoon of cold water.',
      'A splash of cream before the butter makes the emulsion far more forgiving if you are nervous.',
      'Sauce the plate, not the protein, whenever you have worked to crisp a skin or a crust.',
    ],
    relatedRecipeSlugs: ['lemon-butter-salmon', 'herb-roasted-chicken', 'handmade-tagliatelle'],
  },
  {
    slug: 'perfect-risotto',
    title: 'How to Cook the Perfect Risotto',
    overview:
      'Why toasting matters, how to judge the wave, and the off-heat beating that makes risotto creamy without cream.',
    intro: [
      'Risotto is a technique dressed up as a recipe. Once you understand what each stage is doing to the starch on the outside of the grain, you can make it with any vegetable, any stock, and no written recipe at all.',
    ],
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A wooden spoon drawing a channel through creamy risotto in a pan',
    topic: 'basics',
    skillLevel: 'Intermediate',
    learnMinutes: 30,
    published: '2026-06-20',
    lessons: [
      {
        title: 'Choose a high-starch rice',
        body: 'Carnaroli, arborio or vialone nano. Their outer layer of amylopectin dissolves into the liquid to make the sauce, while the core stays firm. Long-grain rice has neither property and will never make risotto.',
      },
      {
        title: 'Toast the grains',
        body: 'Two minutes in fat before any liquid goes in. The grains turn glassy at the edge with a white pearl at the centre. This partially seals the exterior so the rice releases starch gradually instead of collapsing into porridge.',
      },
      {
        title: 'Keep the stock hot',
        body: 'Cold liquid drops the pan temperature and stalls starch release, giving you chalky centres and blown edges. Hold the stock at a bare simmer in a pan alongside and ladle from it.',
      },
      {
        title: 'Read the channel',
        body: 'Draw a spoon across the base. If it leaves a channel that closes slowly, the consistency is right and it is time for the next ladle. If it closes instantly the rice is too wet; if it stays open the pan is too dry and about to catch.',
      },
      {
        title: 'Stir gently, not constantly',
        body: 'Enough movement to stop it sticking and to rub the grains against each other, no more. Aggressive stirring breaks the grains apart.',
      },
      {
        title: 'Mantecatura — the finish',
        body: 'Off the heat entirely, beat in cold butter and grated parmesan hard for a full minute. This is where the creaminess actually comes from. The texture visibly changes from grainy to glossy.',
      },
      {
        title: 'Serve all’onda',
        body: 'Shake the pan — the risotto should ripple like a wave and spread slowly across the plate. It thickens on the way to the table, so finish it looser than looks correct.',
      },
    ],
    practicalTips: [
      'Warm the bowls. Risotto loses its texture faster than anything else you cook.',
      'Season while there is still liquid in the pan, not at the end.',
      'Rest it, covered, for two minutes before serving.',
      'Never rinse risotto rice — you would be washing away the sauce.',
    ],
    relatedRecipeSlugs: ['truffle-mushroom-risotto', 'french-onion-soup', 'charred-broccolini-grain-bowl'],
  },
  {
    slug: 'tempering-chocolate',
    title: 'How to Temper Chocolate',
    overview:
      'The seeding method, the three temperatures that matter, and how to test set before you commit.',
    intro: [
      'Tempering is the process of persuading cocoa butter to crystallise in one specific form out of six possible ones. Get it right and chocolate snaps, shines and releases cleanly from a mould. Get it wrong and it sets soft, dull and streaked with grey.',
      'The seeding method below needs no marble slab — just a thermometer and some patience.',
    ],
    image:
      'https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'Melted dark chocolate being worked with a spatula',
    topic: 'baking',
    skillLevel: 'Advanced',
    learnMinutes: 40,
    published: '2026-05-30',
    lessons: [
      {
        title: 'Understand what you are doing',
        body: 'Cocoa butter can set in six crystal structures. Only one — form V — gives a hard snap and a glossy surface. Tempering means melting out every other form, then reintroducing form V seeds and holding the temperature where only they can grow.',
      },
      {
        title: 'Chop finely and melt gently',
        body: 'Chop 400 g of good couverture. Melt three-quarters of it over a bain-marie, stirring, until it reaches 50–55°C for dark or 45–48°C for milk and white. Never let the bowl touch the water and never let a drop of water reach the chocolate.',
      },
      {
        title: 'Seed it',
        body: 'Take the bowl off the heat and add the reserved quarter — the seed — in two or three additions, stirring continuously. These unmelted pieces carry the form V crystals you want to propagate.',
      },
      {
        title: 'Cool to the working temperature',
        body: 'Keep stirring as it cools to 31–32°C for dark, or 29–30°C for milk and white. Below that it will thicken and set; above it the seed crystals melt out and you are back where you started.',
      },
      {
        title: 'Test before you commit',
        body: 'Dip the tip of a palette knife and leave it at cool room temperature for three minutes. Properly tempered chocolate sets matte-to-glossy, firm, and streak-free in that time. If it stays tacky, re-seed and try again.',
      },
      {
        title: 'Hold the temperature while you work',
        body: 'Sit the bowl over a pan of water at about 33°C, or return it to a low heat for a few seconds at a time. Stir often. Once it drops below 30°C it will get progressively thicker and harder to use.',
      },
    ],
    practicalTips: [
      'Use couverture, not baking chocolate. Higher cocoa butter content makes tempering far more predictable.',
      'A single drop of water will seize the whole bowl. Dry every utensil twice.',
      'Work in a cool room. Above 22°C ambient, tempering becomes a fight.',
      'Untempered chocolate is not wasted — remelt it and use it in a ganache or a brownie.',
    ],
    relatedRecipeSlugs: ['dark-chocolate-tart', 'buttermilk-ricotta-pancakes'],
  },
  {
    slug: 'fresh-pasta-dough',
    title: 'How to Make Fresh Pasta Dough',
    overview:
      'Hydration ratios, the windowpane test, and why resting the dough is not optional.',
    intro: [
      'Pasta dough is two ingredients and one variable: hydration. Once you can feel whether a dough is too wet or too dry and correct it by hand, you no longer need a recipe — just a ratio and a pair of hands.',
    ],
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'Hands kneading a golden pasta dough on a floured surface',
    topic: 'pasta',
    skillLevel: 'Intermediate',
    learnMinutes: 35,
    published: '2026-05-16',
    lessons: [
      {
        title: 'Learn the ratio',
        body: 'Roughly 55 g of egg per 100 g of flour. Weigh the eggs rather than counting them — they vary by up to 15 g, which is the difference between a workable dough and a crumbly one. Extra yolks give richness, colour and a more tender bite.',
      },
      {
        title: 'Pick the right flour',
        body: 'Tipo 00 is milled very fine and gives a silky, tender sheet. Semolina rimacinata gives more bite and is the choice for eggless, water-based shapes. A 50:50 blend is a good all-rounder.',
      },
      {
        title: 'Bring it together in a well',
        body: 'Draw flour into the eggs gradually from the inner wall of the well, keeping the outer wall intact until the centre is thick enough not to escape. Switch to a bench scraper once it becomes a paste.',
      },
      {
        title: 'Knead for ten minutes',
        body: 'Push away with the heel of your hand, fold back, turn 90°, repeat. The dough goes from ragged and resistant to smooth and springy. Under-kneaded dough tears the moment it gets thin.',
      },
      {
        title: 'Check with the windowpane test',
        body: 'Stretch a small piece between your fingers. It should thin enough to let light through before it tears. If it rips immediately, keep kneading.',
      },
      {
        title: 'Rest — twice',
        body: 'Wrap and rest 30 minutes before rolling so the gluten relaxes and the dough stops fighting back. Rest the rolled sheets a further 10 minutes on a cloth before cutting, so they dry to a soft-leather feel and do not fuse when folded.',
      },
      {
        title: 'Correct by feel',
        body: 'Cracking at the edges means too dry: wet your hands and knead the moisture in. Sticking to everything means too wet: dust and knead in more flour a tablespoon at a time.',
      },
    ],
    practicalTips: [
      'Dust cut pasta with semolina, never flour — it is coarser and stops the ribbons welding.',
      'Dough keeps two days wrapped in the fridge; let it come to room temperature before rolling.',
      'Freeze cut nests on a tray until solid, then bag. Cook from frozen with an extra minute.',
      'Fresh pasta needs 2–3 minutes in hard-boiling salted water. Start tasting at 90 seconds.',
    ],
    relatedRecipeSlugs: ['handmade-tagliatelle', 'truffle-mushroom-risotto'],
  },
  {
    slug: 'trussing-and-resting-meat',
    title: 'How to Truss, Sear and Rest Meat',
    overview:
      'Even cooking, a proper crust, and why resting is the step that decides how juicy the finished plate is.',
    intro: [
      'Three techniques account for most of the difference between meat cooked at home and meat cooked professionally, and none of them require equipment you do not already own.',
    ],
    image:
      'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A trussed roast resting on a wooden board',
    topic: 'meat',
    skillLevel: 'Intermediate',
    learnMinutes: 30,
    published: '2026-04-27',
    lessons: [
      {
        title: 'Truss for an even shape',
        body: 'Tie the legs of a bird together and tuck the wing tips under; tie a roast at 3 cm intervals. A compact, even cylinder cooks evenly. A splayed, uneven one overcooks at the thin end before the thick end is done.',
      },
      {
        title: 'Dry-brine ahead',
        body: 'Salt the surface and leave it uncovered in the fridge for 12–24 hours. Salt draws moisture out, dissolves in it, then carries seasoning back into the muscle, while the surface dries out — which is exactly what browning needs.',
      },
      {
        title: 'Sear on a dry, hot surface',
        body: 'Pat dry, use a high-smoke-point oil and a properly preheated pan, and do not crowd it. Browning is a chemical reaction that only proceeds once the surface is above about 140°C — while water remains on the surface, it cannot get there.',
      },
      {
        title: 'Cook to temperature, not time',
        body: 'A probe thermometer removes all guesswork: 52°C for rare beef, 63°C for pork, 74°C in a chicken thigh. Pull 3–5°C below your target to allow for carryover.',
      },
      {
        title: 'Rest properly',
        body: 'Muscle fibres contract under heat and squeeze moisture towards the centre. Resting lets them relax and reabsorb it. Ten minutes for a steak, twenty for a chicken, thirty for a large roast. Tent loosely — sealing tightly steams the crust you just built.',
      },
    ],
    practicalTips: [
      'Temper meat at room temperature for 30–60 minutes before cooking.',
      'Rest on a warm board or rack, never on a cold plate.',
      'Pour any juices released during resting back into the sauce.',
      'Slice across the grain, always — it shortens the fibres and makes the meat noticeably more tender.',
    ],
    relatedRecipeSlugs: ['herb-roasted-chicken', 'lemon-butter-salmon'],
  },
  {
    slug: 'plating-and-presentation',
    title: 'How to Plate Like a Restaurant',
    overview:
      'Negative space, odd numbers, height and contrast — the four rules that carry almost every plate.',
    intro: [
      'Presentation is not decoration. It is a set of decisions about where the eye lands first and how the diner is invited to eat. A handful of principles gets you most of the way there.',
    ],
    image:
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A carefully plated dish with generous negative space on a pale plate',
    topic: 'presentation',
    skillLevel: 'Easy',
    learnMinutes: 15,
    published: '2026-07-08',
    lessons: [
      {
        title: 'Leave negative space',
        body: 'Use a plate larger than the portion needs and keep the rim entirely clear. Empty space frames the food and makes a modest portion look considered rather than mean.',
      },
      {
        title: 'Build height and a focal point',
        body: 'Flat food reads as flat. Lean elements against each other, stack slices at an angle, and place the protein slightly off-centre so the eye has somewhere to land.',
      },
      {
        title: 'Work in odd numbers',
        body: 'Three scallops, five spears, seven leaves. Odd groupings look deliberate; even ones look counted out.',
      },
      {
        title: 'Contrast texture and colour',
        body: 'Every plate wants something crisp against something soft and something green or acidic against something rich. Toasted nuts, fried herbs, pickled shallots — small additions, large effect.',
      },
      {
        title: 'Sauce with intent',
        body: 'A swoosh under the food or a pool beside it, never a flood over the top — particularly if you have crisped a skin. Use a spoon back, drag once, and stop.',
      },
      {
        title: 'Know when to stop',
        body: 'The most common mistake is one garnish too many. If an element is not adding flavour or texture, take it off.',
      },
    ],
    practicalTips: [
      'Warm the plates for hot food and chill them for cold. It buys minutes at the table.',
      'Wipe the rim with a cloth dipped in vinegar before serving.',
      'Plate the tallest element first and build around it.',
      'Look at the plate from where the diner will sit, not from directly above.',
    ],
    relatedRecipeSlugs: ['lemon-butter-salmon', 'dark-chocolate-tart', 'charred-broccolini-grain-bowl'],
  },
];

export const tutorialBySlug = new Map(tutorials.map((t) => [t.slug, t]));

export function getTutorial(slug: string | undefined): Tutorial | undefined {
  return slug ? tutorialBySlug.get(slug) : undefined;
}
