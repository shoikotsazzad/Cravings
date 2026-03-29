// ─── Site Info ───────────────────────────────────────────────────────────────
export const SITE = {
  name: "Cravings",
  tagline: "Cafe & Bistro",
  est: "2021",
  address: "Lake View Rd, Madaripur 7902",
  country: "Bangladesh",
  phone: "01937-117782",
  email: "cravings.mpur@gmail.com",
  hours: "Open until 10:45 PM",
  hoursDetail: [
    { days: "Sun – Thu", time: "10:00 AM – 10:45 PM" },
    { days: "Fri – Sat",  time: "10:00 AM – 11:30 PM" },
  ],
  rating: 4.4,
  reviewCount: 120,
  facebook: "https://www.facebook.com/CravingsCafebd",
  instagram: "https://instagram.com",
};

// ─── Navigation ──────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Home",    path: "/" },
  { label: "Menu",    path: "/menu" },
  { label: "About",   path: "/#about" },
  { label: "Contact", path: "/#footer-contact" },
];

// ─── Highlights ──────────────────────────────────────────────────────────────
export const HIGHLIGHTS = [
  "Great Coffee",
  "Great Dessert",
  "Live Music",
  "Halal Food",
  "Outdoor Seating",
  "Dine-in",
  "Delivery",
  "Drive-through",
];

// ─── Menu Categories ─────────────────────────────────────────────────────────
export const MENU_CATEGORIES = [
  { id: "all",     label: "All" },
  { id: "coffee",  label: "Coffee" },
  { id: "drinks",  label: "Drinks" },
  { id: "food",    label: "Food" },
  { id: "dessert", label: "Dessert" },
];

// ─── Menu Items ──────────────────────────────────────────────────────────────
export const MENU_ITEMS = [
  // ── Coffee: Coffee (Bean) Hot/Cold ──
  { id: 1,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Espresso",                          price: "৳150", desc: "Rich single shot espresso" },
  { id: 2,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Doppio",                            price: "৳190", desc: "Double espresso shot" },
  { id: 3,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Macchiato",                         price: "৳170", desc: "Espresso with a dash of milk" },
  { id: 4,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Double Shot Macchiato",             price: "৳190", desc: "Double espresso, dash of milk" },
  { id: 5,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Americano",                         price: "৳170", desc: "Espresso with hot water" },
  { id: 6,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Cappuccino",                        price: "৳200", desc: "Espresso, steamed milk, foam" },
  { id: 7,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Latte",                             price: "৳210", desc: "Espresso with steamed milk" },
  { id: 8,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Flat White",                        price: "৳200", desc: "Double ristretto, microfoam" },
  { id: 9,  category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Latte Macchiato",                   price: "৳200", desc: "Layered steamed milk and espresso" },
  { id: 10, category: "coffee",  sub: "Coffee (Bean) Hot/Cold",         name: "Affogato",                          price: "৳250", desc: "Espresso over vanilla ice cream" },

  // ── Coffee: Coffee Special (Bean) Hot/Cold ──
  { id: 11, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "Cappuccino",                        price: "৳240", desc: "Vanilla / Caramel / Hazelnut / Tiramisu" },
  { id: 12, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "Latte",                             price: "৳250", desc: "Vanilla / Caramel / Hazelnut / Tiramisu" },
  { id: 13, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "Mocha",                             price: "৳250", desc: "Espresso, chocolate, steamed milk" },
  { id: 14, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "White Chocolate Mocha",             price: "৳260", desc: "White chocolate, espresso, steamed milk" },
  { id: 15, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "White Chocolate Latte",             price: "৳250", desc: "White chocolate with steamed milk" },
  { id: 16, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "Hot Chocolate",                     price: "৳240", desc: "Rich creamy hot chocolate" },
  { id: 17, category: "coffee",  sub: "Coffee Special (Bean) Hot/Cold", name: "Frappe",                            price: "৳350", desc: "Mocha / Caramel / Oreo" },

  // ── Coffee: Cold Coffee (Regular) ──
  { id: 18, category: "coffee",  sub: "Cold Coffee (Regular)",          name: "Cold Coffee (Regular)",             price: "৳160", desc: "Classic cold coffee" },
  { id: 19, category: "coffee",  sub: "Cold Coffee (Regular)",          name: "Chocolate Cold Coffee",             price: "৳180", desc: "Cold coffee with chocolate" },
  { id: 20, category: "coffee",  sub: "Cold Coffee (Regular)",          name: "Penut Cold Coffee",                 price: "৳200", desc: "Cold coffee with peanut flavour" },
  { id: 21, category: "coffee",  sub: "Cold Coffee (Regular)",          name: "Cravings Special Coffee",           price: "৳220", desc: "Our signature cold coffee blend" },

  // ── Coffee: Milk Shake ──
  { id: 22, category: "coffee",  sub: "Milk Shake",                     name: "Chocolate Milk Shake",              price: "৳160", desc: "Classic chocolate shake" },
  { id: 23, category: "coffee",  sub: "Milk Shake",                     name: "Vanilla Milk Shake",                price: "৳150", desc: "Classic creamy vanilla" },
  { id: 24, category: "coffee",  sub: "Milk Shake",                     name: "Banana Blast",                      price: "৳180", desc: "Fresh banana milkshake" },
  { id: 25, category: "coffee",  sub: "Milk Shake",                     name: "Strawberry Milk Shake",             price: "৳160", desc: "Fresh strawberry shake" },
  { id: 26, category: "coffee",  sub: "Milk Shake",                     name: "Oreo Milk Shake",                   price: "৳180", desc: "Oreo cookie milkshake" },
  { id: 27, category: "coffee",  sub: "Milk Shake",                     name: "Mango Mania",                       price: "৳160", desc: "Mango milkshake" },
  { id: 28, category: "coffee",  sub: "Milk Shake",                     name: "Mango Milk Yogurt",                 price: "৳200", desc: "Mango with yogurt blend" },
  { id: 29, category: "coffee",  sub: "Milk Shake",                     name: "Mixed Berry",                       price: "৳220", desc: "Mixed berry milkshake" },
  { id: 30, category: "coffee",  sub: "Milk Shake",                     name: "Lassi",                             price: "৳180", desc: "Classic yogurt-based drink" },
  { id: 31, category: "coffee",  sub: "Milk Shake",                     name: "Fruit Lassi",                       price: "৳200", desc: "Fruity yogurt-based drink" },

  // ── Coffee: Smoothies ──
  { id: 32, category: "coffee",  sub: "Smoothies",                      name: "Mango",                             price: "৳220", desc: "Fresh mango smoothie" },
  { id: 33, category: "coffee",  sub: "Smoothies",                      name: "Blueberry",                         price: "৳250", desc: "Fresh blueberry smoothie" },
  { id: 34, category: "coffee",  sub: "Smoothies",                      name: "Strawberry",                        price: "৳210", desc: "Fresh strawberry smoothie" },
  { id: 35, category: "coffee",  sub: "Smoothies",                      name: "Kiwi",                              price: "৳230", desc: "Fresh kiwi smoothie" },
  { id: 36, category: "coffee",  sub: "Smoothies",                      name: "Raspberry",                         price: "৳240", desc: "Fresh raspberry smoothie" },

  // ── Drinks: Mocktail ──
  { id: 37, category: "drinks",  sub: "Mocktail",                       name: "Mimosa",                            price: "৳190", desc: "Light and bubbly mocktail" },
  { id: 38, category: "drinks",  sub: "Mocktail",                       name: "Virgin Mojito",                     price: "৳170", desc: "Fresh mint, lime, soda water" },
  { id: 39, category: "drinks",  sub: "Mocktail",                       name: "Blue Lagoon",                       price: "৳190", desc: "Cool citrus blue mocktail" },
  { id: 40, category: "drinks",  sub: "Mocktail",                       name: "Strawberry Blast",                  price: "৳180", desc: "Fresh strawberry mocktail" },
  { id: 41, category: "drinks",  sub: "Mocktail",                       name: "Cox's Tropical",                    price: "৳220", desc: "Tropical fruit mocktail" },
  { id: 42, category: "drinks",  sub: "Mocktail",                       name: "Colour Twister",                    price: "৳200", desc: "Vibrant mixed mocktail" },
  { id: 43, category: "drinks",  sub: "Mocktail",                       name: "Peach Nut",                         price: "৳210", desc: "Peach flavoured mocktail" },
  { id: 44, category: "drinks",  sub: "Mocktail",                       name: "Orange Mojito",                     price: "৳230", desc: "Orange with mint and soda" },
  { id: 45, category: "drinks",  sub: "Mocktail",                       name: "Apple Lemon Mint",                  price: "৳190", desc: "Apple, lemon and mint cooler" },

  // ── Drinks: Clear (Refreshment) ──
  { id: 46, category: "drinks",  sub: "Clear (Refreshment)",            name: "Lemon Mint",                        price: "৳170", desc: "Fresh lemon with mint" },
  { id: 47, category: "drinks",  sub: "Clear (Refreshment)",            name: "Fresh Lemon",                       price: "৳160", desc: "Freshly squeezed lemon drink" },
  { id: 48, category: "drinks",  sub: "Clear (Refreshment)",            name: "Mint Mojito",                       price: "৳180", desc: "Mint with lime and soda" },
  { id: 49, category: "drinks",  sub: "Clear (Refreshment)",            name: "Lemon Soda",                        price: "৳160", desc: "Lemon with sparkling soda" },

  // ── Drinks: Tea (Cold) ──
  { id: 50, category: "drinks",  sub: "Tea (Cold)",                     name: "Fresh Lemon Tea",                   price: "৳140", desc: "Cold lemon tea" },
  { id: 51, category: "drinks",  sub: "Tea (Cold)",                     name: "Honey Lemon Tea",                   price: "৳160", desc: "Honey and lemon cold tea" },
  { id: 52, category: "drinks",  sub: "Tea (Cold)",                     name: "Peach Tea",                         price: "৳170", desc: "Cold peach tea" },
  { id: 53, category: "drinks",  sub: "Tea (Cold)",                     name: "Apple Iced Tea",                    price: "৳160", desc: "Chilled apple tea" },
  { id: 54, category: "drinks",  sub: "Tea (Cold)",                     name: "Orange Iced Tea",                   price: "৳160", desc: "Chilled orange tea" },

  // ── Drinks: Juice ──
  { id: 55, category: "drinks",  sub: "Juice",                          name: "Oranage (Malta)",                   price: "৳210", desc: "Fresh Malta orange juice" },
  { id: 56, category: "drinks",  sub: "Juice",                          name: "Red Apple",                         price: "৳220", desc: "Fresh red apple juice" },
  { id: 57, category: "drinks",  sub: "Juice",                          name: "Seasonal Fruit",                    price: "৳170", desc: "Fresh seasonal fruit juice" },
  { id: 58, category: "drinks",  sub: "Juice",                          name: "Cravings Special",                  price: "৳250", desc: "Our signature house juice blend" },

  // ── Food: Appetizers & Sides ──
  { id: 59, category: "food",    sub: "Appetizers & Sides",             name: "Peri Peri French Fry",              price: "৳170", desc: "Crispy fries with peri peri seasoning" },
  { id: 60, category: "food",    sub: "Appetizers & Sides",             name: "Chicken Fry",                       price: "৳150", desc: "Crispy fried chicken" },
  { id: 61, category: "food",    sub: "Appetizers & Sides",             name: "Chicken Strips (6pcs)",             price: "৳250", desc: "6 pieces crispy chicken strips" },
  { id: 62, category: "food",    sub: "Appetizers & Sides",             name: "Garlic Mushroom",                   price: "৳280", desc: "Sautéed mushrooms in garlic butter" },
  { id: 63, category: "food",    sub: "Appetizers & Sides",             name: "Potato Wedges",                     price: "৳140", desc: "Seasoned baked potato wedges" },
  { id: 64, category: "food",    sub: "Appetizers & Sides",             name: "POP Chicken (6pcs)",                price: "৳200", desc: "6 pieces popcorn chicken" },
  { id: 65, category: "food",    sub: "Appetizers & Sides",             name: "Wonthon (4pcs/6pcs)",               price: "৳140 / ৳220", desc: "Crispy wontons, 4 or 6 pieces" },
  { id: 66, category: "food",    sub: "Appetizers & Sides",             name: "Crispy Lolipop (4pcs/8pcs)",        price: "৳200 / ৳320", desc: "Crispy chicken lollipop, 4 or 8 pieces" },

  // ── Food: Nachos ──
  { id: 67, category: "food",    sub: "Nachos",                         name: "Cheesy Chicken Nachos",             price: "৳240", desc: "Nachos with chicken and cheese" },
  { id: 68, category: "food",    sub: "Nachos",                         name: "Cheesy Beef Nachos",                price: "৳280", desc: "Nachos with beef and cheese" },
  { id: 69, category: "food",    sub: "Nachos",                         name: "Mexican Hot & Spicy Nachos",        price: "৳260", desc: "Spicy Mexican-style nachos" },
  { id: 70, category: "food",    sub: "Nachos",                         name: "BBQ Chicken & Mushroom Nachos",     price: "৳240", desc: "BBQ chicken and mushroom nachos" },

  // ── Food: Soup ──
  { id: 71, category: "food",    sub: "Soup",                           name: "Thai Soup",                         price: "৳160", desc: "Thai-style flavoured soup" },
  { id: 72, category: "food",    sub: "Soup",                           name: "Thai Clear Soup",                   price: "৳150", desc: "Light Thai clear broth soup" },
  { id: 73, category: "food",    sub: "Soup",                           name: "Corn Soup",                         price: "৳140", desc: "Creamy sweet corn soup" },
  { id: 74, category: "food",    sub: "Soup",                           name: "Cream of Mushroom Soup",            price: "৳200", desc: "Rich creamy mushroom soup" },
  { id: 75, category: "food",    sub: "Soup",                           name: "With Garlic Cheese Bread",          price: "৳240", desc: "Soup served with garlic cheese bread" },

  // ── Food: Meat Lover ──
  { id: 76, category: "food",    sub: "Meat Lover",                     name: "BBQ Wings (4pcs/6pcs)",             price: "৳220 / ৳300", desc: "BBQ chicken wings, 4 or 6 pieces" },
  { id: 77, category: "food",    sub: "Meat Lover",                     name: "Naga Wings (4pcs/6pcs)",            price: "৳240 / ৳320", desc: "Naga spiced wings, 4 or 6 pieces" },
  { id: 78, category: "food",    sub: "Meat Lover",                     name: "BBQ Pop Chicken (6Pcs)",            price: "৳250", desc: "6 pieces BBQ popcorn chicken" },
  { id: 79, category: "food",    sub: "Meat Lover",                     name: "BBQ Lolipop (4pcs/8pcs)",           price: "৳200 / ৳320", desc: "BBQ chicken lollipop, 4 or 8 pieces" },

  // ── Food: Set Menu (With Rice) ──
  { id: 80, category: "food",    sub: "Set Menu (With Rice)",           name: "Fried Chicken (Thai) with Vegetable",       price: "৳280", desc: "Thai style fried chicken with vegetable and rice" },
  { id: 81, category: "food",    sub: "Set Menu (With Rice)",           name: "Fried Chicken with Vegetable",              price: "৳280", desc: "Fried chicken with vegetable and rice" },
  { id: 82, category: "food",    sub: "Set Menu (With Rice)",           name: "Chicken Chilli Onion with Vegetable",       price: "৳260", desc: "Chicken chilli onion with vegetable and rice" },
  { id: 83, category: "food",    sub: "Set Menu (With Rice)",           name: "Chicken Sizzling with Vegetable",           price: "৳280", desc: "Sizzling chicken with vegetable and rice" },
  { id: 84, category: "food",    sub: "Set Menu (With Rice)",           name: "Peri Peri Chicken (Full Leg) with Vegetable", price: "৳320", desc: "Full leg peri peri chicken with vegetable and rice" },
  { id: 85, category: "food",    sub: "Set Menu (With Rice)",           name: "BBQ Chicken (Full Leg) with Vegetable",     price: "৳320", desc: "Full leg BBQ chicken with vegetable and rice" },
  { id: 86, category: "food",    sub: "Set Menu (With Rice)",           name: "Roasted Chicken (Leg) with Grill Mushroom", price: "৳350", desc: "Roasted chicken leg with grilled mushroom and rice" },
  { id: 87, category: "food",    sub: "Set Menu (With Rice)",           name: "Chicken Steak with Vegetable",              price: "৳290", desc: "Chicken steak with vegetable and rice" },
  { id: 88, category: "food",    sub: "Set Menu (With Rice)",           name: "Beef Chilli Onion with Vegetable",          price: "৳300", desc: "Beef chilli onion with vegetable and rice" },
  { id: 89, category: "food",    sub: "Set Menu (With Rice)",           name: "Beef Sizzling with Vegetable",              price: "৳320", desc: "Sizzling beef with vegetable and rice" },
  { id: 90, category: "food",    sub: "Set Menu (With Rice)",           name: "Chicken Mini BBQ with Vegetable",           price: "৳300", desc: "Mini BBQ chicken with vegetable and rice" },
  { id: 91, category: "food",    sub: "Set Menu (With Rice)",           name: "Chicken Korai Curry with Vegetable",        price: "৳300", desc: "Chicken korai curry with vegetable and rice" },
  { id: 92, category: "food",    sub: "Set Menu (With Rice)",           name: "Stir Prawn with Vegetable",                 price: "৳350", desc: "Stir-fried prawn with vegetable and rice" },
  { id: 93, category: "food",    sub: "Set Menu (With Rice)",           name: "Stir Beef with Vegetable",                  price: "৳380", desc: "Stir-fried beef with vegetable and rice" },

  // ── Food: Salad ──
  { id: 94, category: "food",    sub: "Salad",                          name: "Cashew Nut Salad",                  price: "৳350", desc: "Fresh salad with cashew nuts" },
  { id: 95, category: "food",    sub: "Salad",                          name: "Chicken Grill Salad",               price: "৳280", desc: "Grilled chicken salad" },

  // ── Food: Pasta (Oven Baked) ──
  { id: 96,  category: "food",   sub: "Pasta (Oven Baked)",             name: "Chicken Pasta",                     price: "৳300", desc: "White sauce, Chicken" },
  { id: 97,  category: "food",   sub: "Pasta (Oven Baked)",             name: "Naga Pasta",                        price: "৳330", desc: "Naga sauce, Chicken, Sausage, Mushroom" },
  { id: 98,  category: "food",   sub: "Pasta (Oven Baked)",             name: "Italian Pasta",                     price: "৳320", desc: "Red sauce, Sausage, Chicken" },
  { id: 99,  category: "food",   sub: "Pasta (Oven Baked)",             name: "Chef's Special Pasta",              price: "৳350", desc: "Red sauce, Chicken, Sausage, Mushroom" },

  // ── Food: Chowmein ──
  { id: 100, category: "food",   sub: "Chowmein",                       name: "Chicken Chowmein",                  price: "৳230", desc: "Stir-fried chicken chowmein noodles" },
  { id: 101, category: "food",   sub: "Chowmein",                       name: "Chicken Grill Salad",               price: "৳280", desc: "Chicken grill salad with noodles" },
  { id: 102, category: "food",   sub: "Chowmein",                       name: "Chicken & Mushroom Chowmein",       price: "৳270", desc: "Chicken and mushroom chowmein noodles" },
  { id: 103, category: "food",   sub: "Chowmein",                       name: "Beef & Mushroom Chowmein",          price: "৳300", desc: "Beef and mushroom chowmein noodles" },
  { id: 104, category: "food",   sub: "Chowmein",                       name: "Chicken & Prawn Chowmein",          price: "৳300", desc: "Chicken and prawn chowmein noodles" },

  // ── Food: Add On ──
  { id: 105, category: "food",   sub: "Add On",                         name: "Honey Mustard Sauce",               price: "৳25",  desc: "Add honey mustard sauce" },
  { id: 106, category: "food",   sub: "Add On",                         name: "Naga Sauce",                        price: "৳30",  desc: "Add naga hot sauce" },
  { id: 107, category: "food",   sub: "Add On",                         name: "Poached Egg",                       price: "৳30",  desc: "Add a poached egg" },
  { id: 108, category: "food",   sub: "Add On",                         name: "Slice Cheese",                      price: "৳30",  desc: "Add a slice of cheese" },
  { id: 109, category: "food",   sub: "Add On",                         name: "Sausage",                           price: "৳40",  desc: "Add sausage" },
  { id: 110, category: "food",   sub: "Add On",                         name: "Vegetable",                         price: "৳60",  desc: "Add extra vegetables" },
  { id: 111, category: "food",   sub: "Add On",                         name: "Mushroom",                          price: "৳100", desc: "Add mushroom" },
  { id: 112, category: "food",   sub: "Add On",                         name: "Extra Fried Rice",                  price: "৳100", desc: "Add extra fried rice" },
  { id: 113, category: "food",   sub: "Add On",                         name: "Chicken Sizzling",                  price: "৳160", desc: "Add chicken sizzling" },
  { id: 114, category: "food",   sub: "Add On",                         name: "Beef Patty Sizzling",               price: "৳220", desc: "Add beef patty sizzling" },
  { id: 115, category: "food",   sub: "Add On",                         name: "Extra Cheese (100gm)",              price: "৳120", desc: "Add 100gm extra cheese" },

  // ── Food: Pizza ──
  { id: 116, category: "food",   sub: "Pizza",                          name: "Chicken Pizza",                     price: "৳400 / ৳590 / ৳780", desc: '6" / 9" / 12" — Chicken, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id: 117, category: "food",   sub: "Pizza",                          name: "BBQ Pizza",                         price: "৳420 / ৳620 / ৳820", desc: '6" / 9" / 12" — Sausage, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id: 118, category: "food",   sub: "Pizza",                          name: "Mushroom Pizza",                    price: "৳440 / ৳650 / ৳870", desc: '6" / 9" / 12" — Chicken, Mushroom, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id: 119, category: "food",   sub: "Pizza",                          name: "Mexican Pizza",                     price: "৳450 / ৳670 / ৳880", desc: '6" / 9" / 12" — Pepperoni, Capsicum, Tomato, Jalapeno, Green Chilli, Olive, Mozzarella, Pizzarollo' },
  { id: 120, category: "food",   sub: "Pizza",                          name: "Beef Pizza",                        price: "৳460 / ৳690 / ৳920", desc: '6" / 9" / 12" — Beef, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id: 121, category: "food",   sub: "Pizza",                          name: "Special Pizza",                     price: "৳480 / ৳720 / ৳960", desc: '6" / 9" / 12" — Pepperoni, Chicken, Sausage, Capsicum, Tomato, Olive, Mushroom, Mozzarella, Pizzarollo' },
  { id: 122, category: "food",   sub: "Pizza",                          name: "Kids Pizza",                        price: "৳400 / ৳590 / ৳780", desc: '6" / 9" / 12" — Chicken, Sausage, Olive, Mozzarella, Pizzarollo' },

  // ── Food: Sandwiche ──
  { id: 123, category: "food",   sub: "Sandwiche",                      name: "Chicken Sub",                       price: "৳200", desc: "Chicken sub sandwich" },
  { id: 124, category: "food",   sub: "Sandwiche",                      name: "Chicken Sub with Cheese",           price: "৳230", desc: "Chicken sub with cheese" },
  { id: 125, category: "food",   sub: "Sandwiche",                      name: "Smokey BBQ Sub",                    price: "৳220", desc: "Smokey BBQ sub sandwich" },
  { id: 126, category: "food",   sub: "Sandwiche",                      name: "Smokey BBQ Sub with Cheese",        price: "৳250", desc: "Smokey BBQ sub with cheese" },
  { id: 127, category: "food",   sub: "Sandwiche",                      name: "Beef Sub",                          price: "৳240", desc: "Beef sub sandwich" },
  { id: 128, category: "food",   sub: "Sandwiche",                      name: "Beef Sub with Cheese",              price: "৳270", desc: "Beef sub with cheese" },
  { id: 129, category: "food",   sub: "Sandwiche",                      name: "Mushroom Chicken Sub",              price: "৳250", desc: "Mushroom and chicken sub" },
  { id: 130, category: "food",   sub: "Sandwiche",                      name: "Chef's Special Sub",                price: "৳270", desc: "Chef's special sub sandwich" },
  { id: 131, category: "food",   sub: "Sandwiche",                      name: "Wrap Shawarma",                     price: "৳200", desc: "Shawarma-style wrap" },
  { id: 132, category: "food",   sub: "Sandwiche",                      name: "Smoked Cheese Sandwich",            price: "৳200", desc: "Smoked cheese sandwich" },

  // ── Food: Chicken Burger ──
  { id: 133, category: "food",   sub: "Chicken Burger",                 name: "Chicken Burger",                    price: "৳190", desc: "Classic chicken burger" },
  { id: 134, category: "food",   sub: "Chicken Burger",                 name: "Chicken Cheese Burger",             price: "৳220", desc: "Chicken burger with cheese" },
  { id: 135, category: "food",   sub: "Chicken Burger",                 name: "Smokey BBQ Chicken Burger",         price: "৳210", desc: "Smokey BBQ chicken burger" },
  { id: 136, category: "food",   sub: "Chicken Burger",                 name: "Smokey BBQ Chicken Cheese Burger",  price: "৳240", desc: "Smokey BBQ chicken burger with cheese" },
  { id: 137, category: "food",   sub: "Chicken Burger",                 name: "Crispy Chicken Burger",             price: "৳200", desc: "Crispy fried chicken burger" },
  { id: 138, category: "food",   sub: "Chicken Burger",                 name: "Crispy Chicken Cheese Burger",      price: "৳230", desc: "Crispy chicken burger with cheese" },

  // ── Food: Special Chicken Burger ──
  { id: 139, category: "food",   sub: "Special Chicken Burger",         name: "Double Decker Chicken Burger",      price: "৳300", desc: "Double patty chicken burger" },
  { id: 140, category: "food",   sub: "Special Chicken Burger",         name: "Chicken Sausage Delight Burger",    price: "৳280", desc: "Chicken and sausage burger" },
  { id: 141, category: "food",   sub: "Special Chicken Burger",         name: "Mushroom Chicken Burger",           price: "৳270", desc: "Chicken burger with mushroom" },
  { id: 142, category: "food",   sub: "Special Chicken Burger",         name: "Chicken Cheese Blast",              price: "৳320", desc: "Chicken burger loaded with cheese" },
  { id: 143, category: "food",   sub: "Special Chicken Burger",         name: "Chicken Cheese & Mushroom Blast",   price: "৳360", desc: "Chicken burger with cheese and mushroom" },

  // ── Food: Beef Burger ──
  { id: 144, category: "food",   sub: "Beef Burger",                    name: "Beef Burger",                       price: "৳220", desc: "Classic beef burger" },
  { id: 145, category: "food",   sub: "Beef Burger",                    name: "Beef Cheese",                       price: "৳250", desc: "Beef burger with cheese" },
  { id: 146, category: "food",   sub: "Beef Burger",                    name: "Smokey BBQ Beef",                   price: "৳240", desc: "Smokey BBQ beef burger" },
  { id: 147, category: "food",   sub: "Beef Burger",                    name: "Smokey BBQ Beef Cheese",            price: "৳270", desc: "Smokey BBQ beef burger with cheese" },

  // ── Food: Special Beef Burger ──
  { id: 148, category: "food",   sub: "Special Beef Burger",            name: "Double Decker Beef Burger",         price: "৳350", desc: "Double patty beef burger" },
  { id: 149, category: "food",   sub: "Special Beef Burger",            name: "Beef Sausage Delight Burger",       price: "৳330", desc: "Beef and sausage burger" },
  { id: 150, category: "food",   sub: "Special Beef Burger",            name: "Mushroom Beef Burger",              price: "৳320", desc: "Beef burger with mushroom" },
  { id: 151, category: "food",   sub: "Special Beef Burger",            name: "Beef Cheese Blast",                 price: "৳350", desc: "Beef burger loaded with cheese" },
  { id: 152, category: "food",   sub: "Special Beef Burger",            name: "Beef Cheese & Mushroom Blast",      price: "৳380", desc: "Beef burger with cheese and mushroom" },

  // ── Dessert: Deserts ──
  { id: 153, category: "dessert", sub: "Deserts",                       name: "Brownie",                           price: "৳180", desc: "Classic chocolate brownie" },
  { id: 154, category: "dessert", sub: "Deserts",                       name: "Brownie with Ice-Cream",            price: "৳210", desc: "Warm brownie with ice cream" },
  { id: 155, category: "dessert", sub: "Deserts",                       name: "Faluda",                            price: "৳200", desc: "Traditional faluda dessert" },
  { id: 156, category: "dessert", sub: "Deserts",                       name: "Fruit Salad",                       price: "৳200", desc: "Fresh mixed fruit salad" },

  // ── Dessert: Ice Cream ──
  { id: 157, category: "dessert", sub: "Ice Cream",                     name: "Vanilla",                           price: "৳160", desc: "Classic vanilla ice cream" },
  { id: 158, category: "dessert", sub: "Ice Cream",                     name: "Chocolate",                         price: "৳175", desc: "Rich chocolate ice cream" },
  { id: 159, category: "dessert", sub: "Ice Cream",                     name: "Strawberry",                        price: "৳190", desc: "Fresh strawberry ice cream" },
  { id: 160, category: "dessert", sub: "Ice Cream",                     name: "Mango",                             price: "৳190", desc: "Fresh mango ice cream" },

  // ── Dessert: Add On ──
  { id: 161, category: "dessert", sub: "Add On",                        name: "Extra Shot",                        price: "৳100", desc: "Add an extra espresso shot" },
  { id: 162, category: "dessert", sub: "Add On",                        name: "Whipped Cream",                     price: "৳60",  desc: "Add whipped cream" },
  { id: 163, category: "dessert", sub: "Add On",                        name: "Extra Flavour (20ml)",              price: "৳50",  desc: "Vanilla / Caramel / Hazelnut / Tiramisu" },
];

// ─── Happenings / Events ──────────────────────────────────────────────────────
export const HAPPENINGS = [
  {
    id: 1,
    title: "Live Acoustic Night",
    date: "Every Friday",
    time: "7:00 PM – 10:00 PM",
    desc: "Unwind with live acoustic performances from local artists. Enjoy your favourite coffee while the music sets the mood.",
    tag: "Live Music",
  },
  {
    id: 2,
    title: "Weekend Brunch Special",
    date: "Sat & Sun",
    time: "10:00 AM – 1:00 PM",
    desc: "Exclusive weekend brunch menu with special prices on our set meals, freshly brewed coffee, and mocktails.",
    tag: "Food & Drink",
  },
  {
    id: 3,
    title: "Coffee Tasting Session",
    date: "Last Sunday of Month",
    time: "4:00 PM – 6:00 PM",
    desc: "Explore single-origin beans and brewing methods with our head barista. Seats are limited — book early.",
    tag: "Workshop",
  },
];

// ─── Menu Preview (4 category cards for Home page) ───────────────────────────
export const MENU_PREVIEW = [
  {
    id: "coffee",
    label: "Coffee",
    color: "bg-teal",
    textColor: "text-cream",
    items: ["Espresso", "Cappuccino", "Frappe", "Milk Shakes"],
  },
  {
    id: "drinks",
    label: "Drinks",
    color: "bg-gold",
    textColor: "text-brown",
    items: ["Virgin Mojito", "Blue Lagoon", "Mocktails", "Fresh Juices"],
  },
  {
    id: "food",
    label: "Food",
    color: "bg-brown",
    textColor: "text-cream",
    items: ["Chicken Pizza", "Chicken Burger", "Nachos", "Set Menu"],
  },
  {
    id: "dessert",
    label: "Dessert",
    color: "bg-cream-dark",
    textColor: "text-brown",
    items: ["Brownie", "Ice Cream", "Faluda", "Fruit Salad"],
  },
];
