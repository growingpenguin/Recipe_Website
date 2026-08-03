import type { Recipe } from '../types';

/**
 * All recipe content lives here rather than in page components, so pages stay
 * presentational and the same records feed search, filtering and related links.
 */
export const recipes: Recipe[] = [
  {
    slug: 'truffle-mushroom-risotto',
    title: 'Truffle Mushroom Risotto',
    description:
      'Carnaroli rice cooked slowly in mushroom stock, finished off the heat with cold butter and aged parmesan.',
    intro: [
      'Risotto has an undeserved reputation for being difficult. It is not difficult — it is attentive. The rice asks for twenty minutes of your company and very little else, and in return it gives you something that no restaurant can post through a delivery app: a plate that is still moving when it reaches the table.',
      'The mushrooms do double duty here. Their trimmings and stems go into the stock an hour ahead, which is what gives the finished dish its dark, savoury backbone. The caps are seared separately and folded in at the end so they keep their texture. Truffle arrives last, in the smallest possible quantity, and only ever off the heat.',
    ],
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1600&q=75',
    imageAlt:
      'A shallow bowl of creamy risotto topped with seared mushrooms and shaved truffle',
    category: 'dinner',
    alsoIn: ['vegetarian'],
    prepMinutes: 20,
    cookMinutes: 35,
    serves: '4 as a main, 6 as a first course',
    difficulty: 'Intermediate',
    rating: 4.8,
    reviewCount: 214,
    published: '2026-06-18',
    tags: ['risotto', 'mushroom', 'truffle', 'italian', 'rice'],
    ingredientGroups: [
      {
        title: 'For the mushroom stock',
        items: [
          { item: '30 g dried porcini' },
          { item: '1.4 litres vegetable stock', note: 'low salt' },
          { item: 'Stems and trimmings from the fresh mushrooms below' },
          { item: '1 bay leaf' },
        ],
      },
      {
        title: 'For the risotto',
        items: [
          { item: '400 g mixed mushrooms', note: 'chestnut, oyster, shiitake' },
          { item: '300 g carnaroli rice', note: 'arborio works; carnaroli is better' },
          { item: '1 banana shallot', note: 'finely diced' },
          { item: '2 cloves garlic', note: 'thinly sliced' },
          { item: '150 ml dry white vermouth', note: 'or dry white wine' },
          { item: '80 g cold unsalted butter', note: 'cubed, kept in the fridge' },
          { item: '60 g parmesan', note: 'finely grated, plus more to serve' },
          { item: '3 tbsp olive oil' },
          { item: '1 small black truffle', note: 'or 1 tsp truffle oil, used sparingly' },
          { item: 'Sea salt and black pepper' },
        ],
      },
    ],
    stages: [
      {
        name: 'Build the stock',
        summary:
          'An hour of unattended simmering here is the difference between a good risotto and a memorable one.',
        steps: [
          {
            title: 'Steep the porcini',
            body: 'Cover the dried porcini with 300 ml of just-boiled water and leave for 20 minutes. Lift them out with a slotted spoon, then pour the soaking liquid through a fine sieve lined with kitchen paper to catch the grit. Keep both.',
            duration: '20 min',
          },
          {
            title: 'Simmer the stock',
            body: 'Trim the fresh mushrooms, keeping the caps aside. Put every stem and trimming into a pan with the vegetable stock, the strained porcini liquid and the bay leaf. Bring to a bare simmer and hold it there for 30 minutes. Strain, return to the pan, and keep it at a gentle simmer beside your risotto pan — cold stock stalls the cooking.',
            duration: '30 min',
          },
        ],
      },
      {
        name: 'Sear the mushrooms',
        summary:
          'Cooked separately and added at the end, so they stay meaty rather than dissolving into the rice.',
        steps: [
          {
            title: 'Get the pan properly hot',
            body: 'Tear the mushroom caps into rough, irregular pieces — torn edges brown far better than knife-cut ones. Heat 2 tbsp olive oil in a wide frying pan until it shimmers.',
          },
          {
            title: 'Sear in batches',
            body: 'Add the mushrooms in a single uncrowded layer and leave them alone for two full minutes before stirring. Work in two or three batches. Season only once they are golden — salt drawn out early will steam them. Add the sliced garlic for the last 30 seconds, then tip everything onto a plate.',
            duration: '8 min',
          },
        ],
      },
      {
        name: 'Cook the rice',
        summary:
          'Twenty minutes of steady attention. Keep the heat moderate and the stirring gentle.',
        steps: [
          {
            title: 'Sweat the shallot',
            body: 'In a heavy wide pan, warm the last tablespoon of oil over a medium-low heat. Cook the shallot with a pinch of salt for 6 minutes until translucent but not coloured.',
            duration: '6 min',
          },
          {
            title: 'Toast the rice',
            body: 'Add the rice and stir for 2 minutes until the grains turn glassy at the edges with a white pearl at the centre. This step sets the structure of every grain — do not rush it.',
            duration: '2 min',
          },
          {
            title: 'Deglaze',
            body: 'Pour in the vermouth and stir until it has almost entirely disappeared. The pan should smell sweet rather than sharp before you move on.',
            duration: '2 min',
          },
          {
            title: 'Add stock, a ladle at a time',
            body: 'Add a ladle of hot stock — just enough to cover the rice. Stir gently and often, and only add the next ladle when the previous one has been absorbed and a spoon drawn across the base leaves a channel that closes slowly. Continue for 16 to 18 minutes.',
            duration: '18 min',
          },
          {
            title: 'Taste for doneness',
            body: 'The grains should be tender with the faintest resistance at the core. If you run out of stock before that point, carry on with hot water. Season now, while there is still liquid to carry the salt.',
          },
        ],
      },
      {
        name: 'Finish and rest',
        summary:
          'The mantecatura — beating in cold fat off the heat — is what makes risotto creamy without a drop of cream.',
        steps: [
          {
            title: 'Beat in the butter and parmesan',
            body: 'Pull the pan off the heat entirely. Add the cold cubed butter and the parmesan and beat vigorously with a wooden spoon for a full minute. The texture will shift from grainy to glossy as you work.',
            duration: '1 min',
          },
          {
            title: 'Loosen and rest',
            body: 'Fold through most of the seared mushrooms. Loosen with a final splash of stock until the risotto is all’onda — it should ripple like a wave when you shake the pan, not sit in a mound. Cover and rest for 2 minutes.',
            duration: '2 min',
          },
          {
            title: 'Serve immediately',
            body: 'Spoon into warm shallow bowls and tap the base of each to settle the rice into an even pool. Scatter the remaining mushrooms, shave truffle over the top, and finish with black pepper and a little more parmesan.',
          },
        ],
      },
    ],
    chefTips: [
      'Warm your serving bowls. Risotto loses its texture faster than almost anything else you will cook, and a cold bowl costs you a minute you cannot spare.',
      'Carnaroli holds its shape far better than arborio during the final beating. If you can find it, buy it.',
      'If you are using truffle oil rather than fresh truffle, add half a teaspoon, taste, and stop. It is a seasoning, not a sauce.',
      'Leftover risotto is not a compromise — chilled overnight, rolled into balls around a cube of mozzarella and fried, it becomes arancini.',
    ],
    commonMistakes: [
      {
        mistake: 'Adding cold stock to the pan',
        fix: 'Cold liquid drops the pan temperature and interrupts starch release, which gives you rice that is chalky in the middle and blown at the edges. Keep the stock at a bare simmer alongside.',
      },
      {
        mistake: 'Stirring constantly and aggressively',
        fix: 'Hard, continuous stirring breaks the grains and turns the dish to porridge. Stir gently and regularly — enough to keep the rice moving and stop it catching.',
      },
      {
        mistake: 'Adding the butter while the pan is still on the heat',
        fix: 'The emulsion splits and you get a greasy slick instead of a glossy finish. Take the pan off the heat, let it settle for 30 seconds, then beat in cold butter.',
      },
      {
        mistake: 'Serving it stiff',
        fix: 'Risotto continues to absorb liquid on the way to the table. Finish it looser than you think is right — it will be perfect by the time it is eaten.',
      },
    ],
    equipment: [
      'Heavy-based wide pan, 28 cm',
      'Second pan for the stock',
      'Wide frying pan for searing',
      'Fine sieve',
      'Wooden spoon',
      'Microplane or truffle shaver',
    ],
    nutrition: {
      calories: 612,
      protein: '16 g',
      carbs: '68 g',
      fat: '28 g',
      fibre: '4 g',
      sodium: '780 mg',
    },
    relatedSlugs: ['handmade-tagliatelle', 'french-onion-soup', 'charred-broccolini-grain-bowl'],
  },

  {
    slug: 'herb-roasted-chicken',
    title: 'Herb-Roasted Chicken',
    description:
      'Dry-brined overnight, roasted hot then gentle, and rested properly. The benchmark against which every other roast is measured.',
    intro: [
      'A roast chicken is the dish that tells you the most about a cook. There is nowhere to hide: no sauce to mask dry breast meat, no garnish that distracts from pale, flabby skin. Get it right and it needs nothing more than its own juices and a spoon.',
      'Almost all of the work happens the day before, and almost all of it is salt. A dry brine draws moisture from the skin — which is what lets it crisp — while seasoning the meat right through to the bone. After that, the oven does the rest.',
    ],
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A golden roasted chicken resting on a board with herbs and lemon',
    category: 'dinner',
    prepMinutes: 25,
    cookMinutes: 80,
    serves: '4 generously, with leftovers',
    difficulty: 'Easy',
    rating: 4.9,
    reviewCount: 486,
    published: '2026-07-02',
    tags: ['chicken', 'roast', 'sunday', 'herbs', 'classic'],
    ingredientGroups: [
      {
        title: 'For the bird',
        items: [
          { item: '1 whole chicken, 1.6–1.8 kg', note: 'free-range, at room temperature' },
          { item: '2 tbsp flaky sea salt', note: 'for the dry brine' },
          { item: '60 g softened butter' },
          { item: '1 small bunch tarragon', note: 'leaves picked and chopped' },
          { item: '1 small bunch thyme' },
          { item: '1 lemon', note: 'zested, then halved' },
          { item: '2 cloves garlic', note: 'crushed to a paste' },
          { item: 'Black pepper' },
        ],
      },
      {
        title: 'For the tray',
        items: [
          { item: '1 head garlic', note: 'halved across the equator' },
          { item: '2 onions', note: 'cut into thick rounds' },
          { item: '2 carrots', note: 'halved lengthways' },
          { item: '150 ml dry white wine' },
          { item: '1 tbsp olive oil' },
        ],
      },
    ],
    stages: [
      {
        name: 'The day before',
        summary: 'Ten minutes of work that determines how good the finished bird will be.',
        steps: [
          {
            title: 'Dry the bird thoroughly',
            body: 'Remove any trussing and pat the chicken completely dry inside and out with kitchen paper. Moisture on the skin is the single biggest obstacle to crisping.',
          },
          {
            title: 'Salt and refrigerate uncovered',
            body: 'Season all over with the flaky salt, including inside the cavity, then sit the bird on a rack over a tray and refrigerate uncovered for 12 to 24 hours. The skin will look dry and slightly translucent by morning. That is exactly right.',
            duration: '12–24 hrs',
          },
        ],
      },
      {
        name: 'Prepare and truss',
        summary: 'Herb butter under the skin bastes the breast from the inside as it renders.',
        steps: [
          {
            title: 'Make the herb butter',
            body: 'Mash the softened butter with the chopped tarragon, the leaves from half the thyme, the lemon zest, the garlic paste and plenty of black pepper. Do not add more salt — the brine has that covered.',
          },
          {
            title: 'Work it under the skin',
            body: 'Slide your fingers gently between the skin and the breast, starting at the neck end, to make a pocket without tearing. Push two-thirds of the butter into the pocket and smooth it flat from the outside. Rub the remainder over the legs and wings.',
          },
          {
            title: 'Stuff and truss',
            body: 'Put the lemon halves and remaining thyme in the cavity. Tie the legs together with string and tuck the wing tips under the body — a compact bird cooks evenly, a splayed one does not.',
          },
        ],
      },
      {
        name: 'Roast',
        summary:
          'Hot to set the colour, then moderate to cook through gently. Temperature, never time, tells you when it is done.',
        steps: [
          {
            title: 'Heat the oven',
            body: 'Heat the oven to 220°C / 200°C fan. Toss the onions, carrots and halved garlic head with the olive oil in a roasting tin and sit the chicken directly on top, breast up. The vegetables act as a trivet and become the base of the gravy.',
          },
          {
            title: 'Twenty minutes hot',
            body: 'Roast at 220°C for 20 minutes, until the skin has taken on colour.',
            duration: '20 min',
          },
          {
            title: 'Drop the heat and finish',
            body: 'Pour the wine into the base of the tin, avoiding the skin. Reduce the oven to 180°C / 160°C fan and roast for a further 50 to 60 minutes, basting once at the halfway point.',
            duration: '55 min',
          },
          {
            title: 'Check the temperature',
            body: 'Insert a probe into the thickest part of the thigh without touching bone. You are looking for 74°C. If the skin is browning faster than the bird is cooking, tent it loosely with foil.',
          },
        ],
      },
      {
        name: 'Rest and serve',
        summary: 'Resting is not optional. Carve early and the juices end up on the board.',
        steps: [
          {
            title: 'Rest for twenty minutes',
            body: 'Lift the chicken onto a warm board or platter, tent loosely with foil, and leave it for a full 20 minutes. The internal temperature will continue to climb by several degrees as it rests.',
            duration: '20 min',
          },
          {
            title: 'Make the pan gravy',
            body: 'Skim most of the fat from the tin. Squeeze the roasted garlic cloves out of their skins into the juices, set the tin over a medium heat and mash the vegetables as it bubbles. Add a splash of water or stock, scrape the base clean, simmer for 3 minutes and strain.',
            duration: '5 min',
          },
          {
            title: 'Carve',
            body: 'Remove the legs first by cutting through the joint, then take each breast off the crown in one piece and slice it across the grain. Pour any juices from the board back into the gravy.',
          },
        ],
      },
    ],
    chefTips: [
      'A digital probe thermometer costs very little and removes every element of guesswork from roasting meat. It is the highest-value tool in a home kitchen.',
      'Take the chicken out of the fridge an hour before it goes in the oven. A fridge-cold bird cooks unevenly, however good your technique.',
      'Save the carcass. Simmered for three hours with an onion and a carrot, it becomes stock that will improve everything you cook next week.',
      'If your oven runs hot at the back — most do — turn the tin 180° when you drop the temperature.',
    ],
    commonMistakes: [
      {
        mistake: 'Skipping the overnight dry brine',
        fix: 'Salting immediately before roasting draws moisture to the surface with no time for it to reabsorb or evaporate, so the skin steams. If you are short on time, salt at least 45 minutes ahead and dry the skin again just before it goes in.',
      },
      {
        mistake: 'Cooking to a timer rather than a temperature',
        fix: 'Birds vary in weight, shape and starting temperature. 74°C in the thigh is the only reliable signal.',
      },
      {
        mistake: 'Basting constantly',
        fix: 'Every time the door opens the oven loses heat, and liquid on the skin undoes the crisping you have been working towards. Once, at the halfway point, is plenty.',
      },
      {
        mistake: 'Carving straight out of the oven',
        fix: 'The muscle fibres are still contracted and will push their juices out onto the board. Twenty minutes of rest is the difference between moist and dry.',
      },
    ],
    equipment: [
      'Roasting tin',
      'Wire rack',
      'Digital probe thermometer',
      'Butcher’s string',
      'Sharp carving knife',
    ],
    nutrition: {
      calories: 540,
      protein: '48 g',
      carbs: '9 g',
      fat: '34 g',
      fibre: '2 g',
      sodium: '890 mg',
    },
    relatedSlugs: ['french-onion-soup', 'lemon-butter-salmon', 'truffle-mushroom-risotto'],
  },

  {
    slug: 'handmade-tagliatelle',
    title: 'Handmade Tagliatelle',
    description:
      'An egg-rich dough rolled thin enough to read through, cut by hand and dressed simply in butter and sage.',
    intro: [
      'Fresh pasta is one of the few things in cooking where the ingredient list is almost irrelevant and the technique is everything. Flour and eggs. That is the whole shopping list. What separates leathery pasta from silken pasta is entirely in your hands — how long you knead, how long you rest, how thin you dare to go.',
      'Tagliatelle is the right place to start. The ribbons are wide enough to forgive slightly uneven rolling, and they are cut with a knife rather than a machine attachment, which means you need very little equipment beyond a rolling pin and some patience.',
    ],
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'Nests of fresh tagliatelle dusted with semolina on a wooden surface',
    category: 'dinner',
    alsoIn: ['vegetarian'],
    prepMinutes: 50,
    cookMinutes: 4,
    serves: '4',
    difficulty: 'Intermediate',
    rating: 4.7,
    reviewCount: 168,
    published: '2026-05-24',
    tags: ['pasta', 'italian', 'from scratch', 'egg dough'],
    ingredientGroups: [
      {
        title: 'For the dough',
        items: [
          { item: '300 g tipo 00 flour', note: 'plus extra for dusting' },
          { item: '2 whole eggs', note: 'large, at room temperature' },
          { item: '4 egg yolks' },
          { item: '1 tsp olive oil' },
          { item: '½ tsp fine salt' },
          { item: 'Semolina flour', note: 'for dusting the cut ribbons' },
        ],
      },
      {
        title: 'To dress',
        items: [
          { item: '90 g unsalted butter' },
          { item: '12 sage leaves' },
          { item: '60 g parmesan', note: 'finely grated' },
          { item: 'Black pepper' },
        ],
      },
    ],
    stages: [
      {
        name: 'Make the dough',
        summary:
          'Ten minutes of kneading now buys you an elastic dough that will roll thin without tearing.',
        steps: [
          {
            title: 'Build the well',
            body: 'Tip the flour onto a clean work surface and make a wide crater in the centre with a flat base. Add the eggs, yolks, oil and salt to the well.',
          },
          {
            title: 'Draw the flour in gradually',
            body: 'Break the eggs up with a fork and begin pulling flour in from the inner walls of the well, a little at a time, keeping the outer wall intact. When it becomes too thick to fork, switch to a bench scraper and bring it together into a shaggy mass.',
            duration: '5 min',
          },
          {
            title: 'Knead properly',
            body: 'Knead for a full 10 minutes, pushing the dough away with the heel of your hand, folding it back and turning it 90°. It will fight you at first and then go smooth and springy. Pressed with a finger, it should slowly push back.',
            duration: '10 min',
          },
          {
            title: 'Rest',
            body: 'Wrap tightly in cling film and rest at room temperature for at least 30 minutes. This lets the gluten relax — skip it and the dough will spring back every time you try to roll it.',
            duration: '30 min',
          },
        ],
      },
      {
        name: 'Roll and cut',
        summary:
          'Work with one quarter at a time and keep everything else wrapped, or it will dry out.',
        steps: [
          {
            title: 'Roll out',
            body: 'Cut the dough into quarters and rewrap three of them. Flatten the first into a rough rectangle and roll it out, turning frequently and dusting lightly, until you can see the shadow of your hand through it. On a pasta machine, work down to the second-thinnest setting.',
            duration: '6 min',
          },
          {
            title: 'Dry briefly',
            body: 'Lay the sheet on a lightly floured cloth and leave it for 10 minutes. It should feel like soft leather — dry enough not to stick to itself when folded, still flexible enough not to crack.',
            duration: '10 min',
          },
          {
            title: 'Fold and cut',
            body: 'Dust the sheet generously with semolina, then fold it loosely into a flat roll. Cut across into 7 mm ribbons with a sharp knife in single decisive strokes.',
          },
          {
            title: 'Shake out into nests',
            body: 'Lift the cut ribbons immediately and shake them loose with your fingers, then toss with more semolina and coil into loose nests on a floured tray. Repeat with the remaining dough.',
          },
        ],
      },
      {
        name: 'Cook and dress',
        summary:
          'Fresh pasta cooks in a fraction of the time dried pasta needs. Have the sauce ready first.',
        steps: [
          {
            title: 'Brown the butter',
            body: 'Melt the butter in a wide pan over a medium heat and let it foam, then continue until it smells nutty and the milk solids at the base turn amber. Add the sage leaves — they will crisp in about 30 seconds — and pull the pan off the heat.',
            duration: '4 min',
          },
          {
            title: 'Boil hard and salted',
            body: 'Bring a large pan of water to a rolling boil and salt it until it tastes properly seasoned. Shake the excess semolina off the nests and drop them in.',
          },
          {
            title: 'Two to three minutes, no more',
            body: 'Fresh tagliatelle is ready in 2 to 3 minutes. Start tasting at 90 seconds. Reserve a mugful of the cooking water before draining.',
            duration: '3 min',
          },
          {
            title: 'Bring it together',
            body: 'Transfer the pasta straight into the butter with tongs, add a good splash of pasta water and the parmesan, and toss over a low heat until the sauce turns glossy and clings. Finish with black pepper and the crisp sage.',
            duration: '1 min',
          },
        ],
      },
    ],
    chefTips: [
      'Weigh your eggs. Dough is a ratio, and eggs vary by as much as 15 g — around 55 g of whole egg per 100 g of flour is the target.',
      'If the dough cracks at the edges while rolling, it is too dry. Wet your hands and knead the moisture in rather than pouring water on directly.',
      'Semolina, not flour, for dusting cut pasta. It is coarser, it does not absorb, and it stops the ribbons welding together.',
      'Cut ribbons freeze beautifully. Freeze the nests on the tray until solid, then bag them and cook from frozen with an extra minute.',
    ],
    commonMistakes: [
      {
        mistake: 'Under-kneading the dough',
        fix: 'A dough that has not developed enough gluten will tear as soon as it gets thin. Ten minutes feels long, but it is the minimum.',
      },
      {
        mistake: 'Rolling all four pieces before cutting',
        fix: 'Sheets left uncovered dry out unevenly and crack when folded. Roll, rest and cut one piece at a time.',
      },
      {
        mistake: 'Not drying the sheet before cutting',
        fix: 'A sheet that is still tacky will fuse into a solid block when you fold it. Ten minutes on a cloth solves it entirely.',
      },
      {
        mistake: 'Draining the pasta and discarding the water',
        fix: 'That starchy water is the emulsifier that turns butter and cheese into a sauce. Always keep a mugful back.',
      },
    ],
    equipment: [
      'Bench scraper',
      'Long rolling pin or pasta machine',
      'Sharp chef’s knife',
      'Clean cloth or tea towel',
      'Large pan for boiling',
    ],
    nutrition: {
      calories: 686,
      protein: '22 g',
      carbs: '74 g',
      fat: '33 g',
      fibre: '3 g',
      sodium: '520 mg',
    },
    relatedSlugs: ['truffle-mushroom-risotto', 'dark-chocolate-tart', 'charred-broccolini-grain-bowl'],
  },

  {
    slug: 'french-onion-soup',
    title: 'French Onion Soup',
    description:
      'Two kilos of onions, ninety unhurried minutes, and a raft of gruyère toast browned under the grill.',
    intro: [
      'There is no shortcut to this soup, and every recipe that claims otherwise is describing a different, lesser dish. The flavour comes from one place only: onions caramelised slowly enough that their sugars brown rather than burn. That takes an hour and a half, and it cannot be hurried with sugar, bicarbonate of soda, or a hotter pan.',
      'What you can do is make it two days ahead. The soup base improves markedly with a night in the fridge, which turns this from a weekend project into a very good weeknight dinner that happens to have been started on Sunday.',
    ],
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A crock of French onion soup with a bubbling browned cheese crust',
    category: 'lunch',
    alsoIn: ['dinner'],
    prepMinutes: 20,
    cookMinutes: 110,
    serves: '6',
    difficulty: 'Easy',
    rating: 4.8,
    reviewCount: 302,
    published: '2026-04-11',
    tags: ['soup', 'french', 'onions', 'gruyere', 'make ahead'],
    ingredientGroups: [
      {
        title: 'For the soup',
        items: [
          { item: '2 kg brown onions', note: 'about 8 large, sliced 3 mm thick' },
          { item: '60 g unsalted butter' },
          { item: '2 tbsp olive oil' },
          { item: '2 tsp flaky salt' },
          { item: '1 tsp caster sugar', note: 'only if the onions are not sweet' },
          { item: '3 sprigs thyme' },
          { item: '2 bay leaves' },
          { item: '150 ml dry sherry', note: 'or dry white wine' },
          { item: '2 tbsp plain flour' },
          { item: '1.5 litres good beef stock', note: 'or dark vegetable stock' },
          { item: '1 tbsp sherry vinegar' },
        ],
      },
      {
        title: 'For the toasts',
        items: [
          { item: '1 baguette', note: 'day-old, cut into 2 cm slices' },
          { item: '200 g gruyère', note: 'coarsely grated' },
          { item: '30 g parmesan', note: 'finely grated' },
          { item: '1 clove garlic', note: 'halved' },
        ],
      },
    ],
    stages: [
      {
        name: 'Caramelise the onions',
        summary:
          'Ninety minutes. Put something on the radio. This is the entire dish and there is no way around it.',
        steps: [
          {
            title: 'Start them covered',
            body: 'Melt the butter with the oil in a wide, heavy casserole over a medium heat. Add all the onions with the salt — the pan will look absurdly full — cover, and cook for 15 minutes. They will collapse to a third of their volume.',
            duration: '15 min',
          },
          {
            title: 'Uncover and reduce the heat',
            body: 'Take the lid off, drop the heat to medium-low and cook for 60 to 75 minutes, stirring every 5 to 10 minutes. They will go from pale to gold to deep russet brown. If they are colouring faster than 15 minutes per shade, your heat is too high.',
            duration: '70 min',
          },
          {
            title: 'Deglaze the fond',
            body: 'A dark crust will build on the base of the pan. Every time it threatens to catch, add a splash of water and scrape it up with a wooden spoon — that fond is where the flavour lives. Repeat as often as needed.',
          },
        ],
      },
      {
        name: 'Build the soup',
        summary: 'A little flour gives the broth body without making it thick.',
        steps: [
          {
            title: 'Add the aromatics and sherry',
            body: 'Stir in the thyme and bay, then pour in the sherry. Raise the heat and let it bubble hard for 2 minutes, scraping the base clean one last time.',
            duration: '3 min',
          },
          {
            title: 'Cook out the flour',
            body: 'Scatter over the flour and stir constantly for 2 minutes so it toasts rather than tastes raw.',
            duration: '2 min',
          },
          {
            title: 'Add stock and simmer',
            body: 'Pour in the stock a third at a time, stirring smooth after each addition. Bring to a simmer and cook gently, uncovered, for 30 minutes. Fish out the thyme stalks and bay.',
            duration: '30 min',
          },
          {
            title: 'Season and sharpen',
            body: 'Stir in the sherry vinegar — it lifts everything and stops the sweetness cloying — then taste and adjust the salt. Be more generous than feels comfortable; the cheese is salty but the broth beneath it should stand alone.',
          },
        ],
      },
      {
        name: 'Gratinate',
        summary: 'The lid of cheese and bread that makes it a meal rather than a starter.',
        steps: [
          {
            title: 'Toast the bread',
            body: 'Toast the baguette slices under a hot grill until dry and golden on both sides, then rub one side of each with the cut garlic clove. Dry bread is essential — fresh bread dissolves.',
            duration: '5 min',
          },
          {
            title: 'Fill and top',
            body: 'Ladle the soup into ovenproof bowls, leaving 3 cm of headroom. Float the toasts on top in a single layer, edges touching, then heap over the mixed gruyère and parmesan, taking it right to the rim of the bowl.',
          },
          {
            title: 'Grill until blistered',
            body: 'Sit the bowls on a tray and grill 10 cm from the element for 4 to 6 minutes, until the cheese is molten, bubbling and blistered dark in places. Let them stand for 3 minutes before serving — the soup underneath is dangerously hot.',
            duration: '6 min',
          },
        ],
      },
    ],
    chefTips: [
      'Slice the onions pole to pole rather than across the equator. They hold together far better over a long cook.',
      'A splash of water is a better deglazing tool than wine during the caramelising stage — you want to lift the fond without stalling the browning.',
      'The soup base freezes for three months. Freeze it in portions and you are twenty minutes from dinner at any point.',
      'No ovenproof bowls? Grill the cheese-topped toasts separately on a tray and float them on at the table.',
    ],
    commonMistakes: [
      {
        mistake: 'Cooking the onions too hot to save time',
        fix: 'High heat scorches the edges before the sugars have developed, which gives you bitterness rather than sweetness. Medium-low, stirred regularly, is the whole technique.',
      },
      {
        mistake: 'Under-salting the broth',
        fix: 'Two kilos of onions and 1.5 litres of stock need far more salt than instinct suggests. Season, taste, and season again after the vinegar goes in.',
      },
      {
        mistake: 'Using fresh bread for the raft',
        fix: 'Soft bread turns to paste the moment it hits the liquid. Day-old bread, toasted hard on both sides, holds its structure under the cheese.',
      },
      {
        mistake: 'Skipping the vinegar',
        fix: 'Without an acid at the end the soup tastes flat and cloyingly sweet. A tablespoon of sherry vinegar sharpens the whole pot.',
      },
    ],
    equipment: [
      'Wide heavy casserole, 5 litre',
      'Ovenproof soup bowls',
      'Wooden spoon',
      'Box grater',
      'Sharp knife or mandoline',
    ],
    nutrition: {
      calories: 468,
      protein: '21 g',
      carbs: '42 g',
      fat: '24 g',
      fibre: '5 g',
      sodium: '1120 mg',
    },
    relatedSlugs: ['herb-roasted-chicken', 'truffle-mushroom-risotto', 'buttermilk-ricotta-pancakes'],
  },

  {
    slug: 'lemon-butter-salmon',
    title: 'Lemon Butter Salmon',
    description:
      'Crisp-skinned fillets with a pan sauce built in the same pan in under two minutes. Weeknight cooking at its best.',
    intro: [
      'This is the recipe to learn if you only learn one. It takes twenty-five minutes from fridge to table, uses a single pan, and teaches two techniques — crisping skin and mounting a pan sauce with butter — that transfer to almost everything else you will ever cook.',
      'The only real discipline it requires is leaving the fish alone. Salmon skin releases from the pan when it is ready and not a moment before. If it is sticking, it is not done.',
    ],
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'Seared salmon fillets in a pan with lemon slices and a butter sauce',
    category: 'quick',
    alsoIn: ['dinner'],
    prepMinutes: 10,
    cookMinutes: 15,
    serves: '2',
    difficulty: 'Easy',
    rating: 4.6,
    reviewCount: 391,
    published: '2026-07-19',
    tags: ['salmon', 'fish', 'quick', 'pan sauce', 'weeknight'],
    ingredientGroups: [
      {
        items: [
          { item: '2 salmon fillets, 180 g each', note: 'skin on, pin-boned' },
          { item: '1 tbsp neutral oil', note: 'groundnut or rapeseed' },
          { item: '50 g cold unsalted butter', note: 'cubed' },
          { item: '1 banana shallot', note: 'finely diced' },
          { item: '80 ml dry white wine', note: 'or fish stock' },
          { item: '1 lemon', note: 'half juiced, half cut into wedges' },
          { item: '1 tbsp capers', note: 'rinsed' },
          { item: '2 tbsp flat-leaf parsley', note: 'chopped' },
          { item: '1 tbsp dill', note: 'chopped' },
          { item: 'Flaky salt and black pepper' },
        ],
      },
    ],
    stages: [
      {
        name: 'Prepare the fish',
        summary: 'Five minutes of preparation that decides whether the skin crisps or steams.',
        steps: [
          {
            title: 'Dry and temper',
            body: 'Take the salmon out of the fridge 15 minutes ahead. Pat both sides completely dry with kitchen paper, paying particular attention to the skin — press firmly rather than dabbing.',
            duration: '15 min',
          },
          {
            title: 'Score and season',
            body: 'Make three shallow cuts through the skin only, about 2 cm apart. This stops the fillet curling as it hits the heat. Season the skin generously with flaky salt just before cooking.',
          },
        ],
      },
      {
        name: 'Sear',
        summary:
          'Skin down for four-fifths of the cooking time. The fish is cooked almost entirely from one side.',
        steps: [
          {
            title: 'Heat the pan',
            body: 'Heat the oil in a heavy frying pan over a medium-high heat until it shimmers and moves easily across the base.',
          },
          {
            title: 'Lay the fillets down away from you',
            body: 'Place the fillets skin-side down, then press firmly on each with a fish slice for 20 seconds to keep the skin flat against the pan.',
          },
          {
            title: 'Leave them alone',
            body: 'Cook for 5 to 6 minutes without moving them. Watch the opaque line creep up the side of the fillet — when it has travelled about two-thirds of the way, the skin will have released cleanly from the pan.',
            duration: '6 min',
          },
          {
            title: 'Flip and finish',
            body: 'Turn the fillets and cook for 60 to 90 seconds more. The centre should still be a shade translucent; it will carry on cooking as it rests. Lift onto warm plates, skin-side up so it stays crisp.',
            duration: '90 sec',
          },
        ],
      },
      {
        name: 'Build the pan sauce',
        summary:
          'Two minutes in the same pan, using the fond the fish left behind. Do not wash it out.',
        steps: [
          {
            title: 'Soften the shallot',
            body: 'Pour off all but a teaspoon of fat. Return the pan to a medium heat, add the shallot and cook for 90 seconds until softened and fragrant.',
            duration: '90 sec',
          },
          {
            title: 'Deglaze and reduce',
            body: 'Pour in the wine and scrape the base of the pan clean with a wooden spoon. Let it bubble until reduced by two-thirds and slightly syrupy.',
            duration: '2 min',
          },
          {
            title: 'Mount with cold butter',
            body: 'Take the pan off the heat, wait 20 seconds, then whisk in the cold butter one cube at a time, adding the next only when the last has almost melted. The sauce will thicken and turn glossy. Too hot and it will split.',
            duration: '1 min',
          },
          {
            title: 'Finish and serve',
            body: 'Stir in the lemon juice, capers, parsley and dill. Taste for salt. Spoon around — never over — the salmon, so the skin stays crisp, and serve with the lemon wedges.',
          },
        ],
      },
    ],
    chefTips: [
      'A cold, wet fillet is the only reason salmon skin fails to crisp. Dry it as though you mean it.',
      'If the sauce splits, take it off the heat and whisk in a teaspoon of cold water — it will usually come back together.',
      'Serve with something that will take the sauce: crushed new potatoes, or the charred broccolini from elsewhere on the site.',
      'The same pan-sauce method works with chicken thighs, pork chops or scallops. Learn it once, use it forever.',
    ],
    commonMistakes: [
      {
        mistake: 'Moving the fish too early',
        fix: 'Salmon skin sticks until the moment it has crisped, then releases on its own. If it resists the fish slice, give it another minute.',
      },
      {
        mistake: 'Cooking it all the way through',
        fix: 'Salmon carries on cooking off the heat. Pull it while the centre is still slightly translucent or it will be dry by the time it reaches the plate.',
      },
      {
        mistake: 'Adding butter to a screaming-hot pan',
        fix: 'The emulsion breaks and you get oil rather than sauce. Off the heat, cold butter, one cube at a time.',
      },
      {
        mistake: 'Spooning the sauce over the skin',
        fix: 'You have just spent six minutes crisping it. Sauce the plate, not the fish.',
      },
    ],
    equipment: [
      'Heavy frying pan, 24 cm',
      'Fish slice',
      'Small whisk',
      'Sharp knife for scoring',
    ],
    nutrition: {
      calories: 592,
      protein: '38 g',
      carbs: '5 g',
      fat: '44 g',
      fibre: '1 g',
      sodium: '640 mg',
    },
    relatedSlugs: ['charred-broccolini-grain-bowl', 'herb-roasted-chicken', 'truffle-mushroom-risotto'],
  },

  {
    slug: 'dark-chocolate-tart',
    title: 'Dark Chocolate Tart',
    description:
      'A crisp sablé shell filled with a set ganache of 70% chocolate, finished with flaky salt and nothing else.',
    intro: [
      'A chocolate tart is an exercise in restraint. There are four components in the filling and no way to disguise a mistake in any of them. What you get in return is the purest expression of good chocolate you can put on a plate.',
      'Two things matter more than anything else: blind-baking the shell until it is genuinely, properly crisp, and keeping the ganache below the temperature at which it splits. Everything else is timing, and the tart wants to be made the day before anyway.',
    ],
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A dark chocolate tart with a glossy set surface and flaky salt',
    category: 'desserts',
    alsoIn: ['baking'],
    prepMinutes: 45,
    cookMinutes: 35,
    serves: '10',
    difficulty: 'Advanced',
    rating: 4.9,
    reviewCount: 227,
    published: '2026-06-05',
    tags: ['chocolate', 'tart', 'pastry', 'ganache', 'dinner party'],
    ingredientGroups: [
      {
        title: 'For the sablé pastry',
        items: [
          { item: '200 g plain flour' },
          { item: '30 g cocoa powder', note: 'unsweetened, sifted' },
          { item: '120 g cold unsalted butter', note: 'cubed' },
          { item: '80 g icing sugar' },
          { item: '1 egg yolk' },
          { item: '2 tbsp ice-cold water' },
          { item: '¼ tsp fine salt' },
        ],
      },
      {
        title: 'For the ganache',
        items: [
          { item: '300 g dark chocolate, 70%', note: 'finely chopped — not chips' },
          { item: '300 ml double cream' },
          { item: '50 g unsalted butter', note: 'softened, cubed' },
          { item: '2 tbsp golden syrup', note: 'for shine' },
          { item: '1 pinch fine salt' },
        ],
      },
      {
        title: 'To finish',
        items: [
          { item: 'Flaky sea salt' },
          { item: 'Crème fraîche', note: 'to serve' },
        ],
      },
    ],
    stages: [
      {
        name: 'Make the pastry',
        summary:
          'Cold butter, minimal handling, and two separate rests. Rushing any of these means shrinkage.',
        steps: [
          {
            title: 'Rub in the butter',
            body: 'Sift the flour, cocoa and icing sugar into a bowl with the salt. Rub in the cold butter with your fingertips until it looks like coarse breadcrumbs, working quickly so it stays cold.',
            duration: '5 min',
          },
          {
            title: 'Bring it together',
            body: 'Mix the yolk with the ice water and add it in one go. Bring the dough together with a knife, then press it into a flat disc with your hands. Stop the moment it coheres — more handling means tougher pastry.',
          },
          {
            title: 'Chill',
            body: 'Wrap and refrigerate for at least an hour. Cold, rested dough is what stops the shell shrinking down the sides of the tin.',
            duration: '60 min',
          },
        ],
      },
      {
        name: 'Line and blind-bake',
        summary:
          'The shell must be fully cooked and crisp — it gets no further baking once the ganache goes in.',
        steps: [
          {
            title: 'Roll and line the tin',
            body: 'Roll the pastry between two sheets of baking paper to 3 mm. Line a 23 cm loose-bottomed tart tin, easing the pastry into the corners without stretching it, and leave the excess overhanging. Prick the base all over with a fork.',
            duration: '10 min',
          },
          {
            title: 'Chill again',
            body: 'Freeze the lined tin for 20 minutes. This second chill is the real insurance against a shrunken shell.',
            duration: '20 min',
          },
          {
            title: 'Bake with weights',
            body: 'Heat the oven to 180°C / 160°C fan. Line the shell with baking paper and fill to the very top with baking beans. Bake for 20 minutes.',
            duration: '20 min',
          },
          {
            title: 'Bake out the base',
            body: 'Lift out the paper and beans and return the shell to the oven for 12 to 15 minutes, until the base looks dry and matte. Trim the overhang flush with a small serrated knife while it is still warm. Cool completely.',
            duration: '15 min',
          },
        ],
      },
      {
        name: 'Make the ganache',
        summary: 'Gentle heat and patience. This is where most chocolate tarts are lost.',
        steps: [
          {
            title: 'Heat the cream',
            body: 'Put the chopped chocolate in a heatproof bowl. Bring the cream and golden syrup just to the point where bubbles appear at the edge — do not let it boil.',
            duration: '4 min',
          },
          {
            title: 'Stand, then stir from the centre',
            body: 'Pour the hot cream over the chocolate and leave it completely undisturbed for 2 minutes. Then stir with a spatula in small circles from the middle outwards, drawing more mixture in as an emulsion forms in the centre.',
            duration: '3 min',
          },
          {
            title: 'Add the butter',
            body: 'When the ganache is smooth and glossy, stir in the softened butter a few cubes at a time along with the pinch of salt. Do not whisk — you want no air in it at all.',
          },
          {
            title: 'Fill and settle',
            body: 'Pour into the cooled shell and tap the tin gently on the worktop to release bubbles and level the surface. Draw a cocktail stick across the top to burst any that remain.',
          },
        ],
      },
      {
        name: 'Set and serve',
        summary: 'At room temperature, not in the fridge. The texture depends on it.',
        steps: [
          {
            title: 'Set at room temperature',
            body: 'Leave the tart to set at cool room temperature for 4 hours, or overnight. Refrigerating it makes the ganache firm and waxy and dulls the flavour.',
            duration: '4 hrs',
          },
          {
            title: 'Slice cleanly',
            body: 'Scatter with flaky salt just before serving. Cut with a long thin knife warmed in hot water and wiped dry between every single slice.',
          },
          {
            title: 'Serve',
            body: 'Serve with a spoonful of crème fraîche. The tart is rich enough that small slices are the right slices.',
          },
        ],
      },
    ],
    chefTips: [
      'Chop the chocolate finely and by hand. Chips contain stabilisers that resist melting and will leave you with a grainy ganache.',
      'Fill the blind-baking tin with beans right to the rim, not halfway. The weight against the sides is what holds the walls up.',
      'If the ganache splits and goes oily, add a tablespoon of warm milk and stir slowly from the centre. It usually comes back.',
      'Made a day ahead, the tart is better and your evening is calmer. There is no advantage to making it fresh.',
    ],
    commonMistakes: [
      {
        mistake: 'Under-baking the pastry shell',
        fix: 'A pale base will go soft under the filling within hours. Bake until it is dry and matte — it should look slightly darker than feels comfortable.',
      },
      {
        mistake: 'Boiling the cream',
        fix: 'Cream that is too hot seizes the cocoa solids and splits the emulsion. Take it off as the first bubbles appear at the edge of the pan.',
      },
      {
        mistake: 'Whisking the ganache',
        fix: 'Whisking beats in air, which leaves the set surface dull and pitted rather than mirror-smooth. Use a spatula and small circular strokes.',
      },
      {
        mistake: 'Setting the tart in the fridge',
        fix: 'Cold ganache sets hard and tastes muted. Four hours at room temperature gives a texture that yields to the spoon.',
      },
    ],
    equipment: [
      '23 cm loose-bottomed tart tin',
      'Baking beans',
      'Rolling pin',
      'Heatproof bowl',
      'Flexible spatula',
      'Long thin slicing knife',
    ],
    nutrition: {
      calories: 528,
      protein: '6 g',
      carbs: '44 g',
      fat: '37 g',
      fibre: '4 g',
      sodium: '180 mg',
    },
    relatedSlugs: ['buttermilk-ricotta-pancakes', 'handmade-tagliatelle', 'french-onion-soup'],
  },

  {
    slug: 'buttermilk-ricotta-pancakes',
    title: 'Buttermilk Ricotta Pancakes',
    description:
      'Tall, tender pancakes lightened with whipped egg white and served with warm honeyed blueberries.',
    intro: [
      'The difference between a decent pancake and a very good one is almost entirely structural. Ricotta adds moisture without weight, buttermilk reacts with the raising agents for lift, and separately whipped egg whites folded in at the last moment give a crumb that is closer to a soufflé than a flapjack.',
      'The batter takes eight minutes and wants to be cooked immediately — the moment the whites go in, the clock starts.',
    ],
    image:
      'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A stack of thick pancakes with blueberries and honey running down the side',
    category: 'breakfast',
    alsoIn: ['baking'],
    prepMinutes: 15,
    cookMinutes: 20,
    serves: '4',
    difficulty: 'Easy',
    rating: 4.7,
    reviewCount: 344,
    published: '2026-07-26',
    tags: ['pancakes', 'breakfast', 'brunch', 'ricotta', 'blueberry'],
    ingredientGroups: [
      {
        title: 'For the batter',
        items: [
          { item: '250 g plain flour' },
          { item: '2 tsp baking powder' },
          { item: '½ tsp bicarbonate of soda' },
          { item: '2 tbsp caster sugar' },
          { item: '½ tsp fine salt' },
          { item: '250 g ricotta', note: 'drained if wet' },
          { item: '300 ml buttermilk' },
          { item: '3 eggs', note: 'separated' },
          { item: '40 g butter', note: 'melted and cooled, plus more for the pan' },
          { item: '1 tsp vanilla extract' },
          { item: 'Zest of 1 lemon' },
        ],
      },
      {
        title: 'For the honeyed blueberries',
        items: [
          { item: '300 g blueberries' },
          { item: '3 tbsp runny honey' },
          { item: '1 strip lemon peel' },
          { item: '1 tbsp water' },
        ],
      },
    ],
    stages: [
      {
        name: 'Warm the blueberries',
        summary: 'Made first so it is ready and warm when the first pancakes come off the pan.',
        steps: [
          {
            title: 'Simmer briefly',
            body: 'Put two-thirds of the blueberries in a small pan with the honey, lemon peel and water. Simmer over a low heat for 4 minutes, until some have burst and the syrup has thickened slightly.',
            duration: '4 min',
          },
          {
            title: 'Add the rest raw',
            body: 'Take the pan off the heat and stir in the remaining berries. They stay whole and give the compote texture. Discard the lemon peel and keep warm.',
          },
        ],
      },
      {
        name: 'Make the batter',
        summary:
          'Wet into dry, mixed as little as possible, with the whites folded in at the very end.',
        steps: [
          {
            title: 'Combine the dry ingredients',
            body: 'Whisk the flour, baking powder, bicarbonate of soda, sugar and salt together in a large bowl.',
          },
          {
            title: 'Combine the wet',
            body: 'In a second bowl, whisk the ricotta, buttermilk, egg yolks, melted butter, vanilla and lemon zest until reasonably smooth. A little texture from the ricotta is welcome.',
          },
          {
            title: 'Bring together — briefly',
            body: 'Pour the wet mixture into the dry and fold with a spatula until only just combined. Lumps are correct and desirable. Overmixing develops gluten and gives you rubbery pancakes.',
            duration: '1 min',
          },
          {
            title: 'Whip and fold the whites',
            body: 'Whisk the egg whites to soft peaks. Stir a spoonful into the batter to loosen it, then fold in the rest in two additions with a light hand, stopping while a few streaks are still visible.',
            duration: '4 min',
          },
        ],
      },
      {
        name: 'Cook',
        summary: 'Moderate heat and patience. High heat browns the outside before the middle sets.',
        steps: [
          {
            title: 'Heat the pan',
            body: 'Set a heavy non-stick frying pan over a medium-low heat and brush with a little butter. Wipe out the excess with kitchen paper — a slick, not a pool.',
          },
          {
            title: 'Cook the first side',
            body: 'Drop in ladlefuls of batter, leaving space between them. Cook for 3 minutes, until bubbles rise and burst across the surface and the edges look matte and set.',
            duration: '3 min',
          },
          {
            title: 'Flip once',
            body: 'Turn confidently and cook for another 2 minutes until risen and springy. Flip once only — pressing them down with the spatula undoes all the lift you just built.',
            duration: '2 min',
          },
          {
            title: 'Keep warm and repeat',
            body: 'Hold the cooked pancakes in a single layer on a rack in a low oven while you cook the rest. Stacking them on a plate traps steam and makes them soggy.',
          },
          {
            title: 'Serve',
            body: 'Stack, spoon over the warm blueberries and their syrup, and serve straight away.',
          },
        ],
      },
    ],
    chefTips: [
      'Drain wet ricotta in a sieve for 20 minutes. Excess whey makes the batter loose and the pancakes flat.',
      'No buttermilk? Stir a tablespoon of lemon juice into 300 ml of whole milk and leave it for 10 minutes.',
      'The first pancake is a test, not a failure. Use it to calibrate the heat and expect to eat it standing up.',
      'The dry mix can be made the night before. In the morning it is one bowl and five minutes.',
    ],
    commonMistakes: [
      {
        mistake: 'Mixing the batter until smooth',
        fix: 'Smooth batter means developed gluten, which means tough pancakes. Fold until only just combined and leave the lumps alone.',
      },
      {
        mistake: 'Cooking on a hot pan',
        fix: 'Thick pancakes need time for the centre to set. Medium-low gives you an evenly golden outside and a cooked middle.',
      },
      {
        mistake: 'Pressing down with the spatula',
        fix: 'It feels productive and it flattens every bit of air you whipped into the whites. Flip once, then leave them alone.',
      },
      {
        mistake: 'Stacking them straight onto a plate',
        fix: 'Trapped steam softens the surface. Rest them in a single layer on a rack in a low oven instead.',
      },
    ],
    equipment: [
      'Heavy non-stick frying pan',
      'Electric whisk or balloon whisk',
      'Two mixing bowls',
      'Flexible spatula',
      'Wire rack',
    ],
    nutrition: {
      calories: 486,
      protein: '18 g',
      carbs: '62 g',
      fat: '18 g',
      fibre: '3 g',
      sodium: '620 mg',
    },
    relatedSlugs: ['dark-chocolate-tart', 'charred-broccolini-grain-bowl', 'french-onion-soup'],
  },

  {
    slug: 'charred-broccolini-grain-bowl',
    title: 'Charred Broccolini Grain Bowl',
    description:
      'Blistered broccolini over lemony pearl barley with whipped tahini, toasted almonds and preserved lemon.',
    intro: [
      'The problem with most grain bowls is that they are assembled rather than cooked — a pile of separately virtuous components that never quite become a dish. The fix is to treat one element as the star and build around it.',
      'Here it is the broccolini, charred hard enough to be genuinely blackened at the tips. That bitterness is the anchor, and everything else — the nutty barley, the cool tahini, the sharp preserved lemon — exists to play against it.',
    ],
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1600&q=75',
    imageAlt: 'A bowl of pearl barley topped with charred broccolini, tahini and almonds',
    category: 'lunch',
    alsoIn: ['vegetarian', 'quick'],
    prepMinutes: 15,
    cookMinutes: 30,
    serves: '4',
    difficulty: 'Easy',
    rating: 4.5,
    reviewCount: 156,
    published: '2026-07-30',
    tags: ['vegetarian', 'grains', 'tahini', 'broccolini', 'lunch'],
    ingredientGroups: [
      {
        title: 'For the bowl',
        items: [
          { item: '250 g pearl barley', note: 'rinsed' },
          { item: '400 g broccolini', note: 'trimmed, thick stems halved lengthways' },
          { item: '60 g flaked almonds' },
          { item: '2 tbsp olive oil', note: 'plus more for the barley' },
          { item: '1 preserved lemon', note: 'flesh discarded, rind finely chopped' },
          { item: '1 large handful flat-leaf parsley', note: 'roughly chopped' },
          { item: '1 lemon', note: 'juiced' },
          { item: 'Sea salt and black pepper' },
        ],
      },
      {
        title: 'For the whipped tahini',
        items: [
          { item: '120 g tahini', note: 'well stirred' },
          { item: '80 ml ice-cold water', note: 'plus more as needed' },
          { item: '1 clove garlic', note: 'grated' },
          { item: '2 tbsp lemon juice' },
          { item: '½ tsp fine salt' },
        ],
      },
    ],
    stages: [
      {
        name: 'Cook the barley',
        summary: 'Treated like pasta — boiled in plenty of salted water and dressed while warm.',
        steps: [
          {
            title: 'Boil until tender',
            body: 'Bring a large pan of well-salted water to the boil and cook the barley for 25 to 30 minutes, until tender with a slight chew. Drain thoroughly.',
            duration: '28 min',
          },
          {
            title: 'Dress it warm',
            body: 'Tip into a wide bowl and, while still hot, toss with a good glug of olive oil, half the lemon juice and a generous pinch of salt. Warm grains absorb dressing; cold grains just get coated.',
          },
        ],
      },
      {
        name: 'Whip the tahini',
        summary:
          'The counterintuitive step: tahini seizes before it loosens. Push through it and it turns pale and airy.',
        steps: [
          {
            title: 'Start with garlic and lemon',
            body: 'Whisk the tahini with the grated garlic, lemon juice and salt. It will thicken dramatically and look ruined. This is expected.',
          },
          {
            title: 'Add ice water gradually',
            body: 'Add the ice-cold water a tablespoon at a time, whisking hard after each. The mixture will loosen suddenly and turn several shades paler. Stop when it has the consistency of double cream.',
            duration: '3 min',
          },
        ],
      },
      {
        name: 'Char the broccolini',
        summary: 'A dry, ferociously hot pan and no crowding. You want black tips, not green ones.',
        steps: [
          {
            title: 'Toast the almonds first',
            body: 'Toast the flaked almonds in a dry frying pan over a medium heat for 3 minutes, shaking often, until golden. Tip them straight out — they will burn in the residual heat.',
            duration: '3 min',
          },
          {
            title: 'Get the pan smoking',
            body: 'Return the pan to a high heat until it is genuinely smoking. Toss the broccolini with the olive oil and season.',
          },
          {
            title: 'Char in batches',
            body: 'Lay the broccolini in a single layer, in two batches, and leave it undisturbed for 2 minutes before turning. You want blistered black patches on the florets and tender stems — about 4 minutes per batch.',
            duration: '8 min',
          },
        ],
      },
      {
        name: 'Assemble',
        summary: 'Layers, not a mixture. Each spoonful should find several things at once.',
        steps: [
          {
            title: 'Build the base',
            body: 'Fold the chopped preserved lemon rind and most of the parsley through the dressed barley. Taste and add the remaining lemon juice if it needs sharpening.',
          },
          {
            title: 'Layer and finish',
            body: 'Spread the whipped tahini across the base of a wide serving bowl in a thick swoosh. Spoon the barley over one side, pile the charred broccolini on top, and scatter with the toasted almonds and remaining parsley. Finish with olive oil and black pepper.',
          },
        ],
      },
    ],
    chefTips: [
      'Pearl barley cooks well ahead and keeps for three days in the fridge. Dress it the day you serve it.',
      'If your pan will not get hot enough, use a very hot grill instead — 6 minutes, turning once.',
      'Whipped tahini keeps for a week in the fridge and improves almost any roast vegetable. Make double.',
      'No preserved lemon? Use the zest of a whole lemon plus a teaspoon of capers.',
    ],
    commonMistakes: [
      {
        mistake: 'Crowding the pan with broccolini',
        fix: 'Too much at once drops the temperature and the vegetables steam in their own moisture. Two batches, single layer, no exceptions.',
      },
      {
        mistake: 'Dressing the barley cold',
        fix: 'Warm grains drink the dressing in; cold grains sit in a puddle of it. Dress it the moment it is drained.',
      },
      {
        mistake: 'Giving up when the tahini seizes',
        fix: 'Seizing is the normal midpoint, not a failure. Keep adding ice water a spoonful at a time and it will break and go silky.',
      },
      {
        mistake: 'Stirring everything together',
        fix: 'Mixed into one bowl it becomes uniform and dull. Layering keeps the contrasts that make the dish work.',
      },
    ],
    equipment: [
      'Large pan for the barley',
      'Heavy frying pan or griddle',
      'Balloon whisk',
      'Wide serving bowl',
      'Microplane',
    ],
    nutrition: {
      calories: 524,
      protein: '17 g',
      carbs: '58 g',
      fat: '26 g',
      fibre: '12 g',
      sodium: '710 mg',
    },
    relatedSlugs: ['lemon-butter-salmon', 'truffle-mushroom-risotto', 'handmade-tagliatelle'],
  },
];

export const recipeBySlug = new Map(recipes.map((r) => [r.slug, r]));

export function getRecipe(slug: string | undefined): Recipe | undefined {
  return slug ? recipeBySlug.get(slug) : undefined;
}

export function getRelated(recipe: Recipe): Recipe[] {
  return recipe.relatedSlugs
    .map((slug) => recipeBySlug.get(slug))
    .filter((r): r is Recipe => Boolean(r));
}

export function totalMinutes(recipe: Recipe): number {
  return recipe.prepMinutes + recipe.cookMinutes;
}

/** Every category a recipe should appear under, primary first. */
export function categoriesOf(recipe: Recipe) {
  return [recipe.category, ...(recipe.alsoIn ?? [])];
}
