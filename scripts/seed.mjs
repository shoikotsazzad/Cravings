/**
 * Sanity Seed Script
 * ------------------
 * Populates your Sanity dataset with all existing Cravings data.
 *
 * Usage:
 *   node scripts/seed.mjs
 *
 * Requirements:
 *   1. Set SANITY_PROJECT_ID and SANITY_WRITE_TOKEN in .env.local
 *   2. Get your write token from: manage.sanity.io → your project → API → Tokens
 */

import { createClient } from '@sanity/client';
import { config } from 'dotenv';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
// Load .env.local (Vite convention)
config({ path: resolve(__dirname, '../.env.local') });

const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset:   process.env.SANITY_DATASET || 'production',
  token:     process.env.SANITY_WRITE_TOKEN,
  apiVersion: '2024-01-01',
  useCdn: false,
});

// ─── Site Settings ──────────────────────────────────────────────────────────
const siteSettings = {
  _id:  'siteSettings',
  _type: 'siteSettings',
  restaurantName: 'Cravings',
  tagline:        'Cafe & Bistro',
  est:            '2021',
  address:        'Lake View Rd, Madaripur 7902',
  country:        'Bangladesh',
  phone:          '01937-117782',
  email:          'cravings.mpur@gmail.com',
  hoursShort:     'Open until 10:45 PM',
  rating:         4.4,
  reviewCount:    120,
  facebook:       'https://www.facebook.com/CravingsCafebd',
  instagram:      'https://instagram.com',
  hoursDetail: [
    { _key: 'h1', days: 'Sun – Thu', time: '10:00 AM – 10:45 PM' },
    { _key: 'h2', days: 'Fri – Sat', time: '10:00 AM – 11:30 PM' },
  ],
};

// ─── Menu Categories ────────────────────────────────────────────────────────
const categories = [
  { _id: 'cat-coffee',  _type: 'menuCategory', label: 'Coffee',  slug: { _type: 'slug', current: 'coffee'  }, order: 1 },
  { _id: 'cat-drinks',  _type: 'menuCategory', label: 'Drinks',  slug: { _type: 'slug', current: 'drinks'  }, order: 2 },
  { _id: 'cat-food',    _type: 'menuCategory', label: 'Food',    slug: { _type: 'slug', current: 'food'    }, order: 3 },
  { _id: 'cat-dessert', _type: 'menuCategory', label: 'Dessert', slug: { _type: 'slug', current: 'dessert' }, order: 4 },
];

// ─── Menu Items ─────────────────────────────────────────────────────────────
const items = [
  // Coffee – Coffee (Bean) Hot/Cold
  { id:'m1',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Espresso',                          price:'৳150', desc:'Rich single shot espresso' },
  { id:'m2',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Doppio',                            price:'৳190', desc:'Double espresso shot' },
  { id:'m3',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Macchiato',                         price:'৳170', desc:'Espresso with a dash of milk' },
  { id:'m4',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Double Shot Macchiato',             price:'৳190', desc:'Double espresso, dash of milk' },
  { id:'m5',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Americano',                         price:'৳170', desc:'Espresso with hot water' },
  { id:'m6',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Cappuccino',                        price:'৳200', desc:'Espresso, steamed milk, foam' },
  { id:'m7',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Latte',                             price:'৳210', desc:'Espresso with steamed milk' },
  { id:'m8',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Flat White',                        price:'৳200', desc:'Double ristretto, microfoam' },
  { id:'m9',   cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Latte Macchiato',                   price:'৳200', desc:'Layered steamed milk and espresso' },
  { id:'m10',  cat:'cat-coffee',  sub:'Coffee (Bean) Hot/Cold',         name:'Affogato',                          price:'৳250', desc:'Espresso over vanilla ice cream' },
  // Coffee – Coffee Special (Bean) Hot/Cold
  { id:'m11',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'Cappuccino',                        price:'৳240', desc:'Vanilla / Caramel / Hazelnut / Tiramisu' },
  { id:'m12',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'Latte',                             price:'৳250', desc:'Vanilla / Caramel / Hazelnut / Tiramisu' },
  { id:'m13',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'Mocha',                             price:'৳250', desc:'Espresso, chocolate, steamed milk' },
  { id:'m14',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'White Chocolate Mocha',             price:'৳260', desc:'White chocolate, espresso, steamed milk' },
  { id:'m15',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'White Chocolate Latte',             price:'৳250', desc:'White chocolate with steamed milk' },
  { id:'m16',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'Hot Chocolate',                     price:'৳240', desc:'Rich creamy hot chocolate' },
  { id:'m17',  cat:'cat-coffee',  sub:'Coffee Special (Bean) Hot/Cold', name:'Frappe',                            price:'৳350', desc:'Mocha / Caramel / Oreo' },
  // Coffee – Cold Coffee (Regular)
  { id:'m18',  cat:'cat-coffee',  sub:'Cold Coffee (Regular)',          name:'Cold Coffee (Regular)',             price:'৳160', desc:'Classic cold coffee' },
  { id:'m19',  cat:'cat-coffee',  sub:'Cold Coffee (Regular)',          name:'Chocolate Cold Coffee',             price:'৳180', desc:'Cold coffee with chocolate' },
  { id:'m20',  cat:'cat-coffee',  sub:'Cold Coffee (Regular)',          name:'Penut Cold Coffee',                 price:'৳200', desc:'Cold coffee with peanut flavour' },
  { id:'m21',  cat:'cat-coffee',  sub:'Cold Coffee (Regular)',          name:'Cravings Special Coffee',           price:'৳220', desc:'Our signature cold coffee blend' },
  // Coffee – Milk Shake
  { id:'m22',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Chocolate Milk Shake',              price:'৳160', desc:'Classic chocolate shake' },
  { id:'m23',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Vanilla Milk Shake',                price:'৳150', desc:'Classic creamy vanilla' },
  { id:'m24',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Banana Blast',                      price:'৳180', desc:'Fresh banana milkshake' },
  { id:'m25',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Strawberry Milk Shake',             price:'৳160', desc:'Fresh strawberry shake' },
  { id:'m26',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Oreo Milk Shake',                   price:'৳180', desc:'Oreo cookie milkshake' },
  { id:'m27',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Mango Mania',                       price:'৳160', desc:'Mango milkshake' },
  { id:'m28',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Mango Milk Yogurt',                 price:'৳200', desc:'Mango with yogurt blend' },
  { id:'m29',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Mixed Berry',                       price:'৳220', desc:'Mixed berry milkshake' },
  { id:'m30',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Lassi',                             price:'৳180', desc:'Classic yogurt-based drink' },
  { id:'m31',  cat:'cat-coffee',  sub:'Milk Shake',                     name:'Fruit Lassi',                       price:'৳200', desc:'Fruity yogurt-based drink' },
  // Coffee – Smoothies
  { id:'m32',  cat:'cat-coffee',  sub:'Smoothies',                      name:'Mango',                             price:'৳220', desc:'Fresh mango smoothie' },
  { id:'m33',  cat:'cat-coffee',  sub:'Smoothies',                      name:'Blueberry',                         price:'৳250', desc:'Fresh blueberry smoothie' },
  { id:'m34',  cat:'cat-coffee',  sub:'Smoothies',                      name:'Strawberry',                        price:'৳210', desc:'Fresh strawberry smoothie' },
  { id:'m35',  cat:'cat-coffee',  sub:'Smoothies',                      name:'Kiwi',                              price:'৳230', desc:'Fresh kiwi smoothie' },
  { id:'m36',  cat:'cat-coffee',  sub:'Smoothies',                      name:'Raspberry',                         price:'৳240', desc:'Fresh raspberry smoothie' },
  // Drinks – Mocktail
  { id:'m37',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Mimosa',                            price:'৳190', desc:'Light and bubbly mocktail' },
  { id:'m38',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Virgin Mojito',                     price:'৳170', desc:'Fresh mint, lime, soda water' },
  { id:'m39',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Blue Lagoon',                       price:'৳190', desc:'Cool citrus blue mocktail' },
  { id:'m40',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Strawberry Blast',                  price:'৳180', desc:'Fresh strawberry mocktail' },
  { id:'m41',  cat:'cat-drinks',  sub:'Mocktail',                       name:"Cox's Tropical",                    price:'৳220', desc:'Tropical fruit mocktail' },
  { id:'m42',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Colour Twister',                    price:'৳200', desc:'Vibrant mixed mocktail' },
  { id:'m43',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Peach Nut',                         price:'৳210', desc:'Peach flavoured mocktail' },
  { id:'m44',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Orange Mojito',                     price:'৳230', desc:'Orange with mint and soda' },
  { id:'m45',  cat:'cat-drinks',  sub:'Mocktail',                       name:'Apple Lemon Mint',                  price:'৳190', desc:'Apple, lemon and mint cooler' },
  // Drinks – Clear (Refreshment)
  { id:'m46',  cat:'cat-drinks',  sub:'Clear (Refreshment)',            name:'Lemon Mint',                        price:'৳170', desc:'Fresh lemon with mint' },
  { id:'m47',  cat:'cat-drinks',  sub:'Clear (Refreshment)',            name:'Fresh Lemon',                       price:'৳160', desc:'Freshly squeezed lemon drink' },
  { id:'m48',  cat:'cat-drinks',  sub:'Clear (Refreshment)',            name:'Mint Mojito',                       price:'৳180', desc:'Mint with lime and soda' },
  { id:'m49',  cat:'cat-drinks',  sub:'Clear (Refreshment)',            name:'Lemon Soda',                        price:'৳160', desc:'Lemon with sparkling soda' },
  // Drinks – Tea (Cold)
  { id:'m50',  cat:'cat-drinks',  sub:'Tea (Cold)',                     name:'Fresh Lemon Tea',                   price:'৳140', desc:'Cold lemon tea' },
  { id:'m51',  cat:'cat-drinks',  sub:'Tea (Cold)',                     name:'Honey Lemon Tea',                   price:'৳160', desc:'Honey and lemon cold tea' },
  { id:'m52',  cat:'cat-drinks',  sub:'Tea (Cold)',                     name:'Peach Tea',                         price:'৳170', desc:'Cold peach tea' },
  { id:'m53',  cat:'cat-drinks',  sub:'Tea (Cold)',                     name:'Apple Iced Tea',                    price:'৳160', desc:'Chilled apple tea' },
  { id:'m54',  cat:'cat-drinks',  sub:'Tea (Cold)',                     name:'Orange Iced Tea',                   price:'৳160', desc:'Chilled orange tea' },
  // Drinks – Juice
  { id:'m55',  cat:'cat-drinks',  sub:'Juice',                          name:'Oranage (Malta)',                   price:'৳210', desc:'Fresh Malta orange juice' },
  { id:'m56',  cat:'cat-drinks',  sub:'Juice',                          name:'Red Apple',                         price:'৳220', desc:'Fresh red apple juice' },
  { id:'m57',  cat:'cat-drinks',  sub:'Juice',                          name:'Seasonal Fruit',                    price:'৳170', desc:'Fresh seasonal fruit juice' },
  { id:'m58',  cat:'cat-drinks',  sub:'Juice',                          name:'Cravings Special',                  price:'৳250', desc:'Our signature house juice blend' },
  // Food – Appetizers & Sides
  { id:'m59',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Peri Peri French Fry',              price:'৳170', desc:'Crispy fries with peri peri seasoning' },
  { id:'m60',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Chicken Fry',                       price:'৳150', desc:'Crispy fried chicken' },
  { id:'m61',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Chicken Strips (6pcs)',             price:'৳250', desc:'6 pieces crispy chicken strips' },
  { id:'m62',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Garlic Mushroom',                   price:'৳280', desc:'Sautéed mushrooms in garlic butter' },
  { id:'m63',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Potato Wedges',                     price:'৳140', desc:'Seasoned baked potato wedges' },
  { id:'m64',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'POP Chicken (6pcs)',                price:'৳200', desc:'6 pieces popcorn chicken' },
  { id:'m65',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Wonthon (4pcs/6pcs)',               price:'৳140 / ৳220', desc:'Crispy wontons, 4 or 6 pieces' },
  { id:'m66',  cat:'cat-food',    sub:'Appetizers & Sides',             name:'Crispy Lolipop (4pcs/8pcs)',        price:'৳200 / ৳320', desc:'Crispy chicken lollipop, 4 or 8 pieces' },
  // Food – Nachos
  { id:'m67',  cat:'cat-food',    sub:'Nachos',                         name:'Cheesy Chicken Nachos',             price:'৳240', desc:'Nachos with chicken and cheese' },
  { id:'m68',  cat:'cat-food',    sub:'Nachos',                         name:'Cheesy Beef Nachos',                price:'৳280', desc:'Nachos with beef and cheese' },
  { id:'m69',  cat:'cat-food',    sub:'Nachos',                         name:'Mexican Hot & Spicy Nachos',        price:'৳260', desc:'Spicy Mexican-style nachos' },
  { id:'m70',  cat:'cat-food',    sub:'Nachos',                         name:'BBQ Chicken & Mushroom Nachos',     price:'৳240', desc:'BBQ chicken and mushroom nachos' },
  // Food – Soup
  { id:'m71',  cat:'cat-food',    sub:'Soup',                           name:'Thai Soup',                         price:'৳160', desc:'Thai-style flavoured soup' },
  { id:'m72',  cat:'cat-food',    sub:'Soup',                           name:'Thai Clear Soup',                   price:'৳150', desc:'Light Thai clear broth soup' },
  { id:'m73',  cat:'cat-food',    sub:'Soup',                           name:'Corn Soup',                         price:'৳140', desc:'Creamy sweet corn soup' },
  { id:'m74',  cat:'cat-food',    sub:'Soup',                           name:'Cream of Mushroom Soup',            price:'৳200', desc:'Rich creamy mushroom soup' },
  { id:'m75',  cat:'cat-food',    sub:'Soup',                           name:'With Garlic Cheese Bread',          price:'৳240', desc:'Soup served with garlic cheese bread' },
  // Food – Meat Lover
  { id:'m76',  cat:'cat-food',    sub:'Meat Lover',                     name:'BBQ Wings (4pcs/6pcs)',             price:'৳220 / ৳300', desc:'BBQ chicken wings, 4 or 6 pieces' },
  { id:'m77',  cat:'cat-food',    sub:'Meat Lover',                     name:'Naga Wings (4pcs/6pcs)',            price:'৳240 / ৳320', desc:'Naga spiced wings, 4 or 6 pieces' },
  { id:'m78',  cat:'cat-food',    sub:'Meat Lover',                     name:'BBQ Pop Chicken (6Pcs)',            price:'৳250', desc:'6 pieces BBQ popcorn chicken' },
  { id:'m79',  cat:'cat-food',    sub:'Meat Lover',                     name:'BBQ Lolipop (4pcs/8pcs)',           price:'৳200 / ৳320', desc:'BBQ chicken lollipop, 4 or 8 pieces' },
  // Food – Set Menu (With Rice)
  { id:'m80',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Fried Chicken (Thai) with Vegetable',       price:'৳280', desc:'Thai style fried chicken with vegetable and rice' },
  { id:'m81',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Fried Chicken with Vegetable',              price:'৳280', desc:'Fried chicken with vegetable and rice' },
  { id:'m82',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Chicken Chilli Onion with Vegetable',       price:'৳260', desc:'Chicken chilli onion with vegetable and rice' },
  { id:'m83',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Chicken Sizzling with Vegetable',           price:'৳280', desc:'Sizzling chicken with vegetable and rice' },
  { id:'m84',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Peri Peri Chicken (Full Leg) with Vegetable', price:'৳320', desc:'Full leg peri peri chicken with vegetable and rice' },
  { id:'m85',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'BBQ Chicken (Full Leg) with Vegetable',     price:'৳320', desc:'Full leg BBQ chicken with vegetable and rice' },
  { id:'m86',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Roasted Chicken (Leg) with Grill Mushroom', price:'৳350', desc:'Roasted chicken leg with grilled mushroom and rice' },
  { id:'m87',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Chicken Steak with Vegetable',              price:'৳290', desc:'Chicken steak with vegetable and rice' },
  { id:'m88',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Beef Chilli Onion with Vegetable',          price:'৳300', desc:'Beef chilli onion with vegetable and rice' },
  { id:'m89',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Beef Sizzling with Vegetable',              price:'৳320', desc:'Sizzling beef with vegetable and rice' },
  { id:'m90',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Chicken Mini BBQ with Vegetable',           price:'৳300', desc:'Mini BBQ chicken with vegetable and rice' },
  { id:'m91',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Chicken Korai Curry with Vegetable',        price:'৳300', desc:'Chicken korai curry with vegetable and rice' },
  { id:'m92',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Stir Prawn with Vegetable',                 price:'৳350', desc:'Stir-fried prawn with vegetable and rice' },
  { id:'m93',  cat:'cat-food',    sub:'Set Menu (With Rice)',           name:'Stir Beef with Vegetable',                  price:'৳380', desc:'Stir-fried beef with vegetable and rice' },
  // Food – Salad
  { id:'m94',  cat:'cat-food',    sub:'Salad',                          name:'Cashew Nut Salad',                   price:'৳350', desc:'Fresh salad with cashew nuts' },
  { id:'m95',  cat:'cat-food',    sub:'Salad',                          name:'Chicken Grill Salad',                price:'৳280', desc:'Grilled chicken salad' },
  // Food – Pasta (Oven Baked)
  { id:'m96',  cat:'cat-food',    sub:'Pasta (Oven Baked)',             name:'Chicken Pasta',                      price:'৳300', desc:'White sauce, Chicken' },
  { id:'m97',  cat:'cat-food',    sub:'Pasta (Oven Baked)',             name:'Naga Pasta',                         price:'৳330', desc:'Naga sauce, Chicken, Sausage, Mushroom' },
  { id:'m98',  cat:'cat-food',    sub:'Pasta (Oven Baked)',             name:'Italian Pasta',                      price:'৳320', desc:'Red sauce, Sausage, Chicken' },
  { id:'m99',  cat:'cat-food',    sub:'Pasta (Oven Baked)',             name:"Chef's Special Pasta",               price:'৳350', desc:'Red sauce, Chicken, Sausage, Mushroom' },
  // Food – Chowmein
  { id:'m100', cat:'cat-food',    sub:'Chowmein',                       name:'Chicken Chowmein',                   price:'৳230', desc:'Stir-fried chicken chowmein noodles' },
  { id:'m101', cat:'cat-food',    sub:'Chowmein',                       name:'Chicken Grill Salad',                price:'৳280', desc:'Chicken grill salad with noodles' },
  { id:'m102', cat:'cat-food',    sub:'Chowmein',                       name:'Chicken & Mushroom Chowmein',        price:'৳270', desc:'Chicken and mushroom chowmein noodles' },
  { id:'m103', cat:'cat-food',    sub:'Chowmein',                       name:'Beef & Mushroom Chowmein',           price:'৳300', desc:'Beef and mushroom chowmein noodles' },
  { id:'m104', cat:'cat-food',    sub:'Chowmein',                       name:'Chicken & Prawn Chowmein',           price:'৳300', desc:'Chicken and prawn chowmein noodles' },
  // Food – Add On
  { id:'m105', cat:'cat-food',    sub:'Add On',                         name:'Honey Mustard Sauce',                price:'৳25',  desc:'Add honey mustard sauce' },
  { id:'m106', cat:'cat-food',    sub:'Add On',                         name:'Naga Sauce',                         price:'৳30',  desc:'Add naga hot sauce' },
  { id:'m107', cat:'cat-food',    sub:'Add On',                         name:'Poached Egg',                        price:'৳30',  desc:'Add a poached egg' },
  { id:'m108', cat:'cat-food',    sub:'Add On',                         name:'Slice Cheese',                       price:'৳30',  desc:'Add a slice of cheese' },
  { id:'m109', cat:'cat-food',    sub:'Add On',                         name:'Sausage',                            price:'৳40',  desc:'Add sausage' },
  { id:'m110', cat:'cat-food',    sub:'Add On',                         name:'Vegetable',                          price:'৳60',  desc:'Add extra vegetables' },
  { id:'m111', cat:'cat-food',    sub:'Add On',                         name:'Mushroom',                           price:'৳100', desc:'Add mushroom' },
  { id:'m112', cat:'cat-food',    sub:'Add On',                         name:'Extra Fried Rice',                   price:'৳100', desc:'Add extra fried rice' },
  { id:'m113', cat:'cat-food',    sub:'Add On',                         name:'Chicken Sizzling',                   price:'৳160', desc:'Add chicken sizzling' },
  { id:'m114', cat:'cat-food',    sub:'Add On',                         name:'Beef Patty Sizzling',                price:'৳220', desc:'Add beef patty sizzling' },
  { id:'m115', cat:'cat-food',    sub:'Add On',                         name:'Extra Cheese (100gm)',               price:'৳120', desc:'Add 100gm extra cheese' },
  // Food – Pizza
  { id:'m116', cat:'cat-food',    sub:'Pizza',                          name:'Chicken Pizza',                      price:'৳400 / ৳590 / ৳780', desc:'6" / 9" / 12" — Chicken, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id:'m117', cat:'cat-food',    sub:'Pizza',                          name:'BBQ Pizza',                          price:'৳420 / ৳620 / ৳820', desc:'6" / 9" / 12" — Sausage, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id:'m118', cat:'cat-food',    sub:'Pizza',                          name:'Mushroom Pizza',                     price:'৳440 / ৳650 / ৳870', desc:'6" / 9" / 12" — Chicken, Mushroom, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id:'m119', cat:'cat-food',    sub:'Pizza',                          name:'Mexican Pizza',                      price:'৳450 / ৳670 / ৳880', desc:'6" / 9" / 12" — Pepperoni, Capsicum, Tomato, Jalapeno, Green Chilli, Olive, Mozzarella, Pizzarollo' },
  { id:'m120', cat:'cat-food',    sub:'Pizza',                          name:'Beef Pizza',                         price:'৳460 / ৳690 / ৳920', desc:'6" / 9" / 12" — Beef, Capsicum, Tomato, Olive, Mozzarella, Pizzarollo' },
  { id:'m121', cat:'cat-food',    sub:'Pizza',                          name:'Special Pizza',                      price:'৳480 / ৳720 / ৳960', desc:'6" / 9" / 12" — Pepperoni, Chicken, Sausage, Capsicum, Tomato, Olive, Mushroom, Mozzarella, Pizzarollo' },
  { id:'m122', cat:'cat-food',    sub:'Pizza',                          name:'Kids Pizza',                         price:'৳400 / ৳590 / ৳780', desc:'6" / 9" / 12" — Chicken, Sausage, Olive, Mozzarella, Pizzarollo' },
  // Food – Sandwiche
  { id:'m123', cat:'cat-food',    sub:'Sandwiche',                      name:'Chicken Sub',                        price:'৳200', desc:'Chicken sub sandwich' },
  { id:'m124', cat:'cat-food',    sub:'Sandwiche',                      name:'Chicken Sub with Cheese',            price:'৳230', desc:'Chicken sub with cheese' },
  { id:'m125', cat:'cat-food',    sub:'Sandwiche',                      name:'Smokey BBQ Sub',                     price:'৳220', desc:'Smokey BBQ sub sandwich' },
  { id:'m126', cat:'cat-food',    sub:'Sandwiche',                      name:'Smokey BBQ Sub with Cheese',         price:'৳250', desc:'Smokey BBQ sub with cheese' },
  { id:'m127', cat:'cat-food',    sub:'Sandwiche',                      name:'Beef Sub',                           price:'৳240', desc:'Beef sub sandwich' },
  { id:'m128', cat:'cat-food',    sub:'Sandwiche',                      name:'Beef Sub with Cheese',               price:'৳270', desc:'Beef sub with cheese' },
  { id:'m129', cat:'cat-food',    sub:'Sandwiche',                      name:'Mushroom Chicken Sub',               price:'৳250', desc:'Mushroom and chicken sub' },
  { id:'m130', cat:'cat-food',    sub:'Sandwiche',                      name:"Chef's Special Sub",                 price:'৳270', desc:"Chef's special sub sandwich" },
  { id:'m131', cat:'cat-food',    sub:'Sandwiche',                      name:'Wrap Shawarma',                      price:'৳200', desc:'Shawarma-style wrap' },
  { id:'m132', cat:'cat-food',    sub:'Sandwiche',                      name:'Smoked Cheese Sandwich',             price:'৳200', desc:'Smoked cheese sandwich' },
  // Food – Chicken Burger
  { id:'m133', cat:'cat-food',    sub:'Chicken Burger',                 name:'Chicken Burger',                     price:'৳190', desc:'Classic chicken burger' },
  { id:'m134', cat:'cat-food',    sub:'Chicken Burger',                 name:'Chicken Cheese Burger',              price:'৳220', desc:'Chicken burger with cheese' },
  { id:'m135', cat:'cat-food',    sub:'Chicken Burger',                 name:'Smokey BBQ Chicken Burger',          price:'৳210', desc:'Smokey BBQ chicken burger' },
  { id:'m136', cat:'cat-food',    sub:'Chicken Burger',                 name:'Smokey BBQ Chicken Cheese Burger',   price:'৳240', desc:'Smokey BBQ chicken burger with cheese' },
  { id:'m137', cat:'cat-food',    sub:'Chicken Burger',                 name:'Crispy Chicken Burger',              price:'৳200', desc:'Crispy fried chicken burger' },
  { id:'m138', cat:'cat-food',    sub:'Chicken Burger',                 name:'Crispy Chicken Cheese Burger',       price:'৳230', desc:'Crispy chicken burger with cheese' },
  // Food – Special Chicken Burger
  { id:'m139', cat:'cat-food',    sub:'Special Chicken Burger',         name:'Double Decker Chicken Burger',       price:'৳300', desc:'Double patty chicken burger' },
  { id:'m140', cat:'cat-food',    sub:'Special Chicken Burger',         name:'Chicken Sausage Delight Burger',     price:'৳280', desc:'Chicken and sausage burger' },
  { id:'m141', cat:'cat-food',    sub:'Special Chicken Burger',         name:'Mushroom Chicken Burger',            price:'৳270', desc:'Chicken burger with mushroom' },
  { id:'m142', cat:'cat-food',    sub:'Special Chicken Burger',         name:'Chicken Cheese Blast',               price:'৳320', desc:'Chicken burger loaded with cheese' },
  { id:'m143', cat:'cat-food',    sub:'Special Chicken Burger',         name:'Chicken Cheese & Mushroom Blast',    price:'৳360', desc:'Chicken burger with cheese and mushroom' },
  // Food – Beef Burger
  { id:'m144', cat:'cat-food',    sub:'Beef Burger',                    name:'Beef Burger',                        price:'৳220', desc:'Classic beef burger' },
  { id:'m145', cat:'cat-food',    sub:'Beef Burger',                    name:'Beef Cheese',                        price:'৳250', desc:'Beef burger with cheese' },
  { id:'m146', cat:'cat-food',    sub:'Beef Burger',                    name:'Smokey BBQ Beef',                    price:'৳240', desc:'Smokey BBQ beef burger' },
  { id:'m147', cat:'cat-food',    sub:'Beef Burger',                    name:'Smokey BBQ Beef Cheese',             price:'৳270', desc:'Smokey BBQ beef burger with cheese' },
  // Food – Special Beef Burger
  { id:'m148', cat:'cat-food',    sub:'Special Beef Burger',            name:'Double Decker Beef Burger',          price:'৳350', desc:'Double patty beef burger' },
  { id:'m149', cat:'cat-food',    sub:'Special Beef Burger',            name:'Beef Sausage Delight Burger',        price:'৳330', desc:'Beef and sausage burger' },
  { id:'m150', cat:'cat-food',    sub:'Special Beef Burger',            name:'Mushroom Beef Burger',               price:'৳320', desc:'Beef burger with mushroom' },
  { id:'m151', cat:'cat-food',    sub:'Special Beef Burger',            name:'Beef Cheese Blast',                  price:'৳350', desc:'Beef burger loaded with cheese' },
  { id:'m152', cat:'cat-food',    sub:'Special Beef Burger',            name:'Beef Cheese & Mushroom Blast',       price:'৳380', desc:'Beef burger with cheese and mushroom' },
  // Dessert – Deserts
  { id:'m153', cat:'cat-dessert', sub:'Deserts',                        name:'Brownie',                            price:'৳180', desc:'Classic chocolate brownie' },
  { id:'m154', cat:'cat-dessert', sub:'Deserts',                        name:'Brownie with Ice-Cream',             price:'৳210', desc:'Warm brownie with ice cream' },
  { id:'m155', cat:'cat-dessert', sub:'Deserts',                        name:'Faluda',                             price:'৳200', desc:'Traditional faluda dessert' },
  { id:'m156', cat:'cat-dessert', sub:'Deserts',                        name:'Fruit Salad',                        price:'৳200', desc:'Fresh mixed fruit salad' },
  // Dessert – Ice Cream
  { id:'m157', cat:'cat-dessert', sub:'Ice Cream',                      name:'Vanilla',                            price:'৳160', desc:'Classic vanilla ice cream' },
  { id:'m158', cat:'cat-dessert', sub:'Ice Cream',                      name:'Chocolate',                          price:'৳175', desc:'Rich chocolate ice cream' },
  { id:'m159', cat:'cat-dessert', sub:'Ice Cream',                      name:'Strawberry',                         price:'৳190', desc:'Fresh strawberry ice cream' },
  { id:'m160', cat:'cat-dessert', sub:'Ice Cream',                      name:'Mango',                              price:'৳190', desc:'Fresh mango ice cream' },
  // Dessert – Add On
  { id:'m161', cat:'cat-dessert', sub:'Add On',                         name:'Extra Shot',                         price:'৳100', desc:'Add an extra espresso shot' },
  { id:'m162', cat:'cat-dessert', sub:'Add On',                         name:'Whipped Cream',                      price:'৳60',  desc:'Add whipped cream' },
  { id:'m163', cat:'cat-dessert', sub:'Add On',                         name:'Extra Flavour (20ml)',               price:'৳50',  desc:'Vanilla / Caramel / Hazelnut / Tiramisu' },
];

// ─── Happenings ──────────────────────────────────────────────────────────────
const happenings = [
  { id:'ev1', title:'Live Acoustic Night',      tag:'Live Music',   date:'Every Friday',         time:'7:00 PM – 10:00 PM',  description:'Unwind with live acoustic performances from local artists. Enjoy your favourite coffee while the music sets the mood.', order:1 },
  { id:'ev2', title:'Weekend Brunch Special',   tag:'Food & Drink', date:'Sat & Sun',             time:'10:00 AM – 1:00 PM',  description:'Exclusive weekend brunch menu with special prices on our set meals, freshly brewed coffee, and mocktails.',         order:2 },
  { id:'ev3', title:'Coffee Tasting Session',   tag:'Workshop',     date:'Last Sunday of Month',  time:'4:00 PM – 6:00 PM',   description:'Explore single-origin beans and brewing methods with our head barista. Seats are limited — book early.',            order:3 },
];

// ─── Seeder ───────────────────────────────────────────────────────────────────
async function seed() {
  console.log('🌱 Seeding Sanity with Cravings data...\n');

  // Site Settings
  await client.createOrReplace(siteSettings);
  console.log('✅ Site Settings');

  // Categories
  for (const cat of categories) {
    await client.createOrReplace(cat);
  }
  console.log('✅ Menu Categories (4)');

  // Menu Items
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    await client.createOrReplace({
      _id:   `menuItem-${item.id}`,
      _type: 'menuItem',
      name:        item.name,
      description: item.desc,
      price:       item.price,
      sub:         item.sub,
      available:   true,
      order:       i + 1,
      category: {
        _type: 'reference',
        _ref:  item.cat,
      },
    });
  }
  console.log(`✅ Menu Items (${items.length})`);

  // Happenings
  for (const ev of happenings) {
    await client.createOrReplace({
      _id:   `happening-${ev.id}`,
      _type: 'happening',
      title:       ev.title,
      tag:         ev.tag,
      date:        ev.date,
      time:        ev.time,
      description: ev.description,
      order:       ev.order,
    });
  }
  console.log(`✅ Happenings (${happenings.length})`);

  console.log('\n🎉 Seed complete! Open your Studio to verify.');
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
