/*
 * Sample data for the Supper Board demo. Dates are offsets from the day the demo
 * is opened (pickIn: 1 = tomorrow, ago: 1 = cooked yesterday), so it always looks
 * like a kitchen in the middle of a normal week.
 */
window.SUPPER_SEED = {
 "plan": {
  "guidelines": "Household of two. High protein, moderate calories. Each meal makes dinner for two plus one night of leftovers, with about 1.5 lb of protein. In each order, one meal uses fresh protein and the rest are frozen on arrival.",
  "perOrder": 3,
  "status": "drafted",
  "statusNote": ""
 },
 "draftPlan": {
  "summary": "One new shrimp dish, plus the salmon you rated 5.",
  "prep": "Freeze the chicken and shrimp on arrival. Cook the salmon first.",
  "groceries": [
   {
    "section": "Proteins",
    "items": [
     "1.5 lb salmon fillets",
     "2 lb boneless chicken breast",
     "1 lb frozen shrimp"
    ]
   },
   {
    "section": "Produce",
    "items": [
     "2 heads broccoli",
     "3 bell peppers",
     "2 lemons",
     "3 zucchini",
     "1 yellow onion",
     "1 lime"
    ]
   }
  ]
 },
 "meals": [
  {
   "id": "q01",
   "kind": "cook",
   "title": "Chicken fajitas",
   "details": "",
   "taste": "Smoky, limey and a little charred",
   "main": [
    "Chicken",
    "peppers",
    "onion",
    "lime"
   ],
   "protein": "the chicken breast (about 2 lb)",
   "thaw": "the chicken breast (about 2 lb)",
   "thawDone": false,
   "rating": 0,
   "pickIn": 1,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "30 min",
    "ingredients": [
     "2 lb chicken breast (thawed), sliced into strips",
     "3 bell peppers, sliced",
     "1 yellow onion, sliced",
     "3 tbsp olive oil, divided",
     "2 tsp chili powder",
     "1½ tsp cumin",
     "1 tsp garlic powder",
     "1 tsp salt",
     "2 limes",
     "To serve: rice or tortillas, salsa, cheddar"
    ],
    "steps": [
     "Toss the chicken with 1 tbsp oil, the spices, salt, and the juice of 1 lime.",
     "Cook the peppers and onion in 1 tbsp oil over high heat, 6 to 7 minutes. Move to a plate.",
     "Add the remaining oil and cook the chicken in a single layer, in batches, 5 to 6 minutes (165°F).",
     "Return the vegetables and squeeze the second lime over everything.",
     "Serve with rice or tortillas, salsa, and cheddar."
    ],
    "tip": "Crowding the pan steams the chicken instead of browning it."
   }
  },
  {
   "id": "q02",
   "kind": "cook",
   "title": "Turkey egg roll in a bowl",
   "details": "",
   "taste": "All the egg roll filling, still crunchy",
   "main": [
    "Ground turkey",
    "cabbage slaw",
    "garlic",
    "soy"
   ],
   "protein": "the ground turkey (about 1.5 lb)",
   "thaw": "the ground turkey (about 1.5 lb)",
   "thawDone": false,
   "rating": 0,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "20 min",
    "ingredients": [
     "1.5 lb ground turkey (thawed)",
     "1 tbsp oil",
     "3 garlic cloves, minced",
     "1 bag (14 to 16 oz) cabbage slaw mix",
     "3 tbsp soy sauce, plus more to taste",
     "½ tsp pepper"
    ],
    "steps": [
     "Brown the turkey in the oil over medium-high heat, 6 to 7 minutes (165°F).",
     "Add the garlic and cook 1 minute.",
     "Add the slaw mix, soy sauce, and pepper. Stir-fry 4 to 5 minutes, until wilted but still crunchy.",
     "Taste and add more soy sauce if needed."
    ],
    "tip": "Pull it off the heat while the cabbage still has bite."
   }
  },
  {
   "id": "h01-left",
   "kind": "leftovers",
   "title": "Leftover turkey taco bowls",
   "from": "h01",
   "cookedAgo": 1,
   "useByIn": 2
  }
 ],
 "draft": [
  {
   "id": "d01",
   "kind": "cook",
   "title": "Sheet-pan baked salmon",
   "details": "",
   "taste": "Crisp-edged salmon with bright lemon",
   "main": [
    "Salmon",
    "broccoli",
    "peppers",
    "lemon"
   ],
   "protein": "the salmon (about 1.5 lb)",
   "thaw": "",
   "thawDone": false,
   "rating": 0,
   "fresh": true,
   "swapOut": false,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "35 min",
    "oven": "425°F",
    "ingredients": [
     "1.5 lb salmon fillets, cut into 4 pieces",
     "2 heads broccoli, cut into florets",
     "3 bell peppers, sliced into strips",
     "3 tbsp olive oil, divided",
     "1 tsp garlic powder",
     "1 tsp salt, divided",
     "½ tsp pepper",
     "1 lemon, cut into wedges"
    ],
    "steps": [
     "Heat the oven to 425°F. Line two sheet pans with foil or parchment.",
     "Toss the broccoli and peppers with 2 tbsp olive oil, ½ tsp salt, and the pepper. Spread them across both pans. Roast 10 minutes.",
     "Pat the salmon dry. Rub it with the remaining 1 tbsp oil, the garlic powder, and the remaining ½ tsp salt.",
     "Push the vegetables aside and lay the salmon skin-side down in the middle. Roast 12 to 15 minutes, until it flakes easily (145°F in the thickest part).",
     "Squeeze lemon over everything. Pack 2 portions for tomorrow within 2 hours."
    ],
    "tip": "Leftover salmon keeps 3 days. It's good cold over greens, or reheat gently at 50% power."
   }
  },
  {
   "id": "d02",
   "kind": "cook",
   "title": "Lemon-herb chicken breast",
   "details": "",
   "taste": "Lemony, garlicky roast chicken",
   "main": [
    "Chicken",
    "lemon",
    "zucchini",
    "onion"
   ],
   "protein": "the chicken breast (about 2 lb)",
   "thaw": "the chicken breast (about 2 lb)",
   "thawDone": false,
   "rating": 0,
   "fresh": false,
   "swapOut": false,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "40 min",
    "oven": "425°F",
    "ingredients": [
     "2 lb boneless chicken breast",
     "3 tbsp olive oil, divided",
     "1 lemon, zested and juiced",
     "2 garlic cloves, minced",
     "1 tsp Italian seasoning or dried oregano",
     "1 tsp salt, plus a pinch",
     "½ tsp pepper",
     "3 zucchini, cut into half-moons",
     "1 yellow onion, cut into wedges"
    ],
    "steps": [
     "Heat the oven to 425°F.",
     "If the breasts are thick, pound them to about ¾ inch so they cook evenly.",
     "Mix 2 tbsp oil with the lemon zest and juice, garlic, herbs, salt, and pepper. Coat the chicken.",
     "Toss the zucchini and onion with the remaining oil and a pinch of salt on a sheet pan. Roast 10 minutes.",
     "Add the chicken and roast 18 to 22 minutes, until it reaches 165°F.",
     "Rest the chicken 5 minutes before slicing."
    ],
    "tip": "Sliced leftover chicken keeps 3 to 4 days."
   }
  },
  {
   "id": "d03",
   "kind": "cook",
   "title": "Shrimp stir-fry",
   "details": "",
   "taste": "Quick, savory and garlicky",
   "main": [
    "Shrimp",
    "mixed vegetables",
    "garlic",
    "soy"
   ],
   "protein": "the shrimp (1 lb bag)",
   "thaw": "the shrimp (1 lb bag)",
   "thawDone": false,
   "rating": 0,
   "fresh": false,
   "swapOut": false,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "25 min",
    "ingredients": [
     "1 lb frozen shrimp, peeled, thawed",
     "4 cups mixed vegetables",
     "1½ tbsp oil, divided",
     "3 tbsp soy sauce",
     "1 tbsp water",
     "2 garlic cloves, minced",
     "Juice of ½ lime",
     "Cooked rice"
    ],
    "steps": [
     "Pat the thawed shrimp very dry.",
     "Whisk the soy sauce, water, garlic, and lime juice.",
     "Stir-fry the vegetables in 1 tbsp oil over high heat, 4 to 5 minutes. Move to a plate.",
     "Cook the shrimp in the remaining oil, 1 to 2 minutes per side, until pink.",
     "Return the vegetables, add the sauce, toss 1 minute. Serve over rice."
    ],
    "tip": "If the shrimp didn't thaw overnight, a sealed bag in cold water takes 15 to 20 minutes."
   }
  }
 ],
 "history": [
  {
   "id": "h01",
   "kind": "cook",
   "title": "Turkey taco bowls",
   "details": "",
   "taste": "Cumin-spiced turkey with melty cheddar",
   "main": [
    "Ground turkey",
    "rice",
    "cheddar",
    "salsa"
   ],
   "protein": "the ground turkey",
   "thaw": "",
   "thawDone": false,
   "rating": 0,
   "ago": 1,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "30 min",
    "ingredients": [
     "1.5 lb ground turkey",
     "1½ cups uncooked rice",
     "1 tbsp olive oil",
     "1 yellow onion, diced",
     "2 tsp chili powder",
     "1½ tsp cumin",
     "1 tsp garlic powder",
     "¾ tsp salt",
     "⅓ cup water",
     "1 cup shredded cheddar",
     "Salsa, for serving",
     "1 lime, cut into wedges"
    ],
    "steps": [
     "Start the rice according to the package directions.",
     "Heat the oil in a large skillet over medium-high heat. Cook the onion until soft, about 4 minutes.",
     "Add the turkey and break it up. Cook until no pink remains, about 7 minutes (165°F).",
     "Stir in the spices and salt; cook 1 minute. Add the water and simmer about 3 minutes.",
     "Build bowls: rice, turkey, cheddar, salsa, and a squeeze of lime."
    ],
    "tip": "Store the turkey and rice separately; add cheese and salsa after reheating."
   }
  },
  {
   "id": "h02",
   "kind": "cook",
   "title": "Turkey egg roll in a bowl",
   "details": "",
   "taste": "All the egg roll filling, still crunchy",
   "main": [
    "Ground turkey",
    "cabbage slaw"
   ],
   "protein": "the ground turkey",
   "thaw": "",
   "thawDone": false,
   "rating": 5,
   "ago": 16,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "20 min",
    "ingredients": [
     "1.5 lb ground turkey (thawed)",
     "1 tbsp oil",
     "3 garlic cloves, minced",
     "1 bag (14 to 16 oz) cabbage slaw mix",
     "3 tbsp soy sauce, plus more to taste",
     "½ tsp pepper"
    ],
    "steps": [
     "Brown the turkey in the oil over medium-high heat, 6 to 7 minutes (165°F).",
     "Add the garlic and cook 1 minute.",
     "Add the slaw mix, soy sauce, and pepper. Stir-fry 4 to 5 minutes, until wilted but still crunchy.",
     "Taste and add more soy sauce if needed."
    ],
    "tip": "Pull it off the heat while the cabbage still has bite."
   }
  },
  {
   "id": "h03",
   "kind": "cook",
   "title": "Sheet-pan baked salmon",
   "details": "",
   "taste": "Crisp-edged salmon with bright lemon",
   "main": [
    "Salmon",
    "broccoli"
   ],
   "protein": "the salmon",
   "thaw": "",
   "thawDone": false,
   "rating": 5,
   "ago": 21,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "35 min",
    "oven": "425°F",
    "ingredients": [
     "1.5 lb salmon fillets, cut into 4 pieces",
     "2 heads broccoli, cut into florets",
     "3 bell peppers, sliced into strips",
     "3 tbsp olive oil, divided",
     "1 tsp garlic powder",
     "1 tsp salt, divided",
     "½ tsp pepper",
     "1 lemon, cut into wedges"
    ],
    "steps": [
     "Heat the oven to 425°F. Line two sheet pans with foil or parchment.",
     "Toss the broccoli and peppers with 2 tbsp olive oil, ½ tsp salt, and the pepper. Spread them across both pans. Roast 10 minutes.",
     "Pat the salmon dry. Rub it with the remaining 1 tbsp oil, the garlic powder, and the remaining ½ tsp salt.",
     "Push the vegetables aside and lay the salmon skin-side down in the middle. Roast 12 to 15 minutes, until it flakes easily (145°F in the thickest part).",
     "Squeeze lemon over everything. Pack 2 portions for tomorrow within 2 hours."
    ],
    "tip": "Leftover salmon keeps 3 days. It's good cold over greens, or reheat gently at 50% power."
   }
  },
  {
   "id": "h04",
   "kind": "cook",
   "title": "Frittata, omelets, or leftovers",
   "details": "",
   "taste": "Cheesy eggs that use up the vegetables",
   "main": [
    "Eggs",
    "cheddar"
   ],
   "protein": "eggs",
   "thaw": "",
   "thawDone": false,
   "rating": 3,
   "ago": 9,
   "recipe": {
    "serves": "4 (2 now, 2 for leftovers)",
    "time": "25 min",
    "oven": "400°F",
    "ingredients": [
     "8 eggs",
     "¼ cup milk",
     "½ tsp salt",
     "¼ tsp pepper",
     "1 tbsp butter or olive oil",
     "1 cup chopped leftover vegetables",
     "½ cup shredded cheddar"
    ],
    "steps": [
     "Heat the oven to 400°F.",
     "Whisk the eggs, milk, salt, and pepper.",
     "Melt the butter in a 10-inch oven-safe nonstick skillet over medium heat. Warm the vegetables about 3 minutes.",
     "Pour in the eggs and stir gently for 1 minute. Add the cheese and cook undisturbed 2 to 3 minutes, until the edges set.",
     "Bake 10 to 12 minutes, until the center no longer jiggles."
    ],
    "tip": "Uses up leftover veg. Slices reheat well for breakfast."
   }
  }
 ],
 "notes": [
  {
   "id": "n1",
   "meal": "h02",
   "text": "Double the garlic next time"
  }
 ],
 "grocery": [
  {
   "id": "g1",
   "text": "Coffee"
  },
  {
   "id": "g2",
   "text": "Paper towels"
  }
 ],
 "ideas": [
  {
   "id": "i1",
   "text": "More fish, please"
  }
 ],
 "staples": [
  {
   "id": "s01",
   "name": "Olive oil",
   "group": "Pantry",
   "status": "have",
   "order": 1
  },
  {
   "id": "s02",
   "name": "Rice",
   "group": "Pantry",
   "status": "have",
   "order": 2
  },
  {
   "id": "s03",
   "name": "Soy sauce",
   "group": "Pantry",
   "status": "low",
   "order": 3
  },
  {
   "id": "s04",
   "name": "Cumin",
   "group": "Pantry",
   "status": "have",
   "order": 4
  },
  {
   "id": "s05",
   "name": "Chili powder",
   "group": "Pantry",
   "status": "have",
   "order": 5
  },
  {
   "id": "s06",
   "name": "Garlic powder",
   "group": "Pantry",
   "status": "unknown",
   "order": 6
  },
  {
   "id": "s07",
   "name": "Eggs",
   "group": "Dairy",
   "status": "have",
   "order": 7
  },
  {
   "id": "s08",
   "name": "Milk",
   "group": "Dairy",
   "status": "low",
   "order": 8
  },
  {
   "id": "s09",
   "name": "Greek yogurt",
   "group": "Dairy",
   "status": "have",
   "order": 9
  },
  {
   "id": "s10",
   "name": "Butter",
   "group": "Dairy",
   "status": "have",
   "order": 10
  }
 ],
 "freezer": [
  {
   "id": "fz-q01",
   "name": "Chicken breast (about 2 lb)",
   "forMeal": "Chicken fajitas",
   "meal": "q01"
  },
  {
   "id": "fz-q02",
   "name": "Ground turkey (about 1.5 lb)",
   "forMeal": "Turkey egg roll in a bowl",
   "meal": "q02"
  }
 ],
 "todos": [
  {
   "id": "t1",
   "text": "Change the AC filter",
   "dueIn": 0
  },
  {
   "id": "t2",
   "text": "Return library books",
   "dueIn": 3
  },
  {
   "id": "t3",
   "text": "Book a table for Saturday"
  }
 ],
 "weather": {
  "place": "Sample City",
  "now": {
   "temp": 68,
   "text": "Partly cloudy",
   "wind": 8
  },
  "today": {
   "hi": 74,
   "lo": 55
  },
  "alert": "",
  "days": [
   [
    "Sunny",
    76,
    56,
    0
   ],
   [
    "Mostly sunny",
    78,
    58,
    10
   ],
   [
    "Chance showers",
    70,
    54,
    40
   ],
   [
    "Rain",
    63,
    50,
    80
   ],
   [
    "Sunny",
    69,
    48,
    0
   ]
  ]
 },
 "calendar": [
  {
   "id": "e1",
   "title": "Dinner with friends",
   "dayIn": 1,
   "time": "19:00",
   "location": "Downtown"
  },
  {
   "id": "e2",
   "title": "Dentist",
   "dayIn": 3,
   "time": "09:30"
  },
  {
   "id": "e3",
   "title": "Farmers market",
   "dayIn": 6
  }
 ]
};
