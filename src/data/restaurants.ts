import type { Restaurant } from "@/types";

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=84`;

const baseCustomizations = [
  { id: "size", name: "Choose your portion", required: true, options: [{ id: "regular", label: "Regular", price: 0 }, { id: "large", label: "Make it large", price: 90 }] },
  { id: "extras", name: "Make it extra special", options: [{ id: "raita", label: "House raita", price: 45 }, { id: "naan", label: "Butter naan", price: 55 }] },
];

export const restaurants: Restaurant[] = [
  {
    id: "r1", slug: "maison-mirchi", name: "Maison Mirchi", descriptor: "Modern Indian, done slowly.", cuisines: ["North Indian", "Biryani"], rating: 4.9, reviews: 2480, deliveryMins: 28, deliveryFee: 29, minOrder: 199, priceForTwo: 750, image: photo("photo-1585937421612-70a008356fbe"), accent: "#e98a56", offer: "20% off up to ₹125", badge: "ZIOR favourite",
    menu: [
      { id: "signature", name: "House signatures", items: [
        { id: "mm-dal", name: "Dal Makhani, 18-hour slow cook", description: "Black lentils, cultured butter, a little patience. Served with jeera rice.", price: 345, image: photo("photo-1631452180519-c014fe946bc7", 720), isVeg: true, bestseller: true, customizations: baseCustomizations },
        { id: "mm-chicken", name: "Old Delhi butter chicken", description: "Charred chicken tikka in a velvet tomato and cashew gravy.", price: 425, image: photo("photo-1603894584373-5ac82b2ae398", 720), isVeg: false, bestseller: true, spicy: true, customizations: baseCustomizations },
        { id: "mm-biryani", name: "Saffron dum biryani", description: "Aged basmati, fragrant whole spices, crisp onions, mint raita.", price: 395, image: photo("photo-1563379091339-03246963d96c", 720), isVeg: false, spicy: true, customizations: baseCustomizations },
      ] },
      { id: "smallplates", name: "To begin", items: [
        { id: "mm-paneer", name: "Tandoori paneer tikka", description: "Hung curd, kasuri methi, charred at the edges.", price: 285, image: photo("photo-1599487488170-d11ec9c172f0", 720), isVeg: true, bestseller: true },
        { id: "mm-naan", name: "Truffle garlic naan", description: "Tandoor-fired, brushed with cultured butter and garlic.", price: 125, image: photo("photo-1601050690597-df0568f70950", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r2", slug: "little-italia", name: "Little Italia", descriptor: "A very good reason to stay in.", cuisines: ["Italian", "Pizza"], rating: 4.8, reviews: 1860, deliveryMins: 32, deliveryFee: 19, minOrder: 249, priceForTwo: 900, image: photo("photo-1579751626657-72bc17010498"), accent: "#da7653", offer: "Free tiramisu over ₹999", badge: "Stone-oven baked",
    menu: [
      { id: "pizza", name: "The good stuff", items: [
        { id: "li-burrata", name: "Burrata & heirloom tomato", description: "San Marzano, basil, aged balsamic, handmade burrata.", price: 625, image: photo("photo-1574071318508-1cdbab80d002", 720), isVeg: true, bestseller: true, customizations: [{ id: "crust", name: "Choose your crust", required: true, options: [{ id: "classic", label: "Classic Neapolitan", price: 0 }, { id: "sourdough", label: "48-hour sourdough", price: 85 }] }] },
        { id: "li-truffle", name: "Wild mushroom truffle pizza", description: "Forest mushrooms, fior di latte, black truffle cream.", price: 565, image: photo("photo-1565299624946-b28f40a0ae38", 720), isVeg: true, bestseller: true },
        { id: "li-pasta", name: "Silky rigatoni alla vodka", description: "Slow tomato, parmesan, a splash of cream, fresh basil.", price: 485, image: photo("photo-1473093295043-cdd812d0e601", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r3", slug: "bao-and-beyond", name: "Bao & Beyond", descriptor: "A little heat. A lot of happy.", cuisines: ["Chinese", "Street food"], rating: 4.7, reviews: 920, deliveryMins: 24, deliveryFee: 25, minOrder: 179, priceForTwo: 620, image: photo("photo-1563245372-f21724e3856d"), accent: "#be7b55", offer: "₹100 off your first order", badge: "Popular near you",
    menu: [
      { id: "bao", name: "Bao bar", items: [
        { id: "bb-chicken-bao", name: "Crispy chilli chicken bao", description: "Two pillowy bao, gochujang glaze, pickled cucumber.", price: 295, image: photo("photo-1563245372-f21724e3856d", 720), isVeg: false, bestseller: true, spicy: true },
        { id: "bb-tofu-bao", name: "Sichuan tofu bao", description: "Five-spice tofu, sesame slaw, chilli crisp.", price: 265, image: photo("photo-1546833999-b9f581a1996d", 720), isVeg: true, spicy: true },
        { id: "bb-noodles", name: "Wok-tossed garlic noodles", description: "Springy noodles, wok hei, scallions, toasted sesame.", price: 325, image: photo("photo-1569718212165-3a8278d5f624", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r4", slug: "goodside-club", name: "Goodside Club", descriptor: "Feel-good food. Full-stop delicious.", cuisines: ["Healthy", "Italian"], rating: 4.8, reviews: 1120, deliveryMins: 22, deliveryFee: 0, minOrder: 299, priceForTwo: 680, image: photo("photo-1512621776951-a57141f2eefd"), accent: "#93a07a", offer: "Free delivery today", badge: "Fresh picks",
    menu: [
      { id: "bowls", name: "Bowls for better days", items: [
        { id: "gs-greens", name: "Green goddess grain bowl", description: "Avocado, quinoa, crunchy greens, lemon tahini.", price: 385, image: photo("photo-1546069901-ba9599a7e63c", 720), isVeg: true, bestseller: true },
        { id: "gs-salmon", name: "Miso-glazed salmon bowl", description: "Wild rice, edamame, cucumber, ginger dressing.", price: 525, image: photo("photo-1512621776951-a57141f2eefd", 720), isVeg: false },
        { id: "gs-paneer", name: "Tandoori paneer power bowl", description: "Millet, spiced paneer, charred broccoli, mint yoghurt.", price: 365, image: photo("photo-1547592180-85f173990554", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r5", slug: "the-burger-dept", name: "The Burger Dept.", descriptor: "Proper burgers. No shortcuts.", cuisines: ["Burgers", "American"], rating: 4.6, reviews: 3050, deliveryMins: 26, deliveryFee: 35, minOrder: 199, priceForTwo: 590, image: photo("photo-1568901346375-23c9450c58cd"), accent: "#c47547", offer: "Buy 1, get fries on us", badge: "Comfort food",
    menu: [
      { id: "burgers", name: "Built to satisfy", items: [
        { id: "bd-smash", name: "Double smash & sharp cheddar", description: "Two crisp-edged patties, secret sauce, potato bun.", price: 395, image: photo("photo-1568901346375-23c9450c58cd", 720), isVeg: false, bestseller: true },
        { id: "bd-crispy", name: "Hot honey crispy chicken", description: "Buttermilk fried, hot honey, dill pickle, slaw.", price: 355, image: photo("photo-1571091718767-18b5b1457add", 720), isVeg: false, spicy: true },
        { id: "bd-shroom", name: "The big portobello", description: "Grilled portobello, smoked provolone, onion jam.", price: 325, image: photo("photo-1555939594-58d7cb561ad1", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r6", slug: "filter-coffee-house", name: "Filter Coffee House", descriptor: "South Indian comfort, the proper way.", cuisines: ["South Indian", "Desserts"], rating: 4.9, reviews: 1410, deliveryMins: 29, deliveryFee: 15, minOrder: 149, priceForTwo: 420, image: photo("photo-1630383249896-424e482df921"), accent: "#b3845c", offer: "Free filter coffee over ₹399", badge: "Since 1987",
    menu: [
      { id: "classics", name: "The classics", items: [
        { id: "fc-dosa", name: "Ghee podi masala dosa", description: "Golden, crisp, generously ghee-brushed. Potato masala within.", price: 245, image: photo("photo-1668236543090-82eba5ee5976", 720), isVeg: true, bestseller: true },
        { id: "fc-idli", name: "Thatte idli & house sambar", description: "Cloud-soft rice cakes, slow-simmered sambar, three chutneys.", price: 195, image: photo("photo-1589301760014-d929f3979dbc", 720), isVeg: true },
        { id: "fc-coffee", name: "Degree filter coffee", description: "Single-origin chicory blend, pulled high, served hot.", price: 95, image: photo("photo-1509042239860-f550ce710b93", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r7", slug: "sugar-and-sage", name: "Sugar & Sage", descriptor: "A little something lovely.", cuisines: ["Desserts", "Italian"], rating: 4.8, reviews: 780, deliveryMins: 31, deliveryFee: 20, minOrder: 199, priceForTwo: 520, image: photo("photo-1488477181946-6428a0291777"), accent: "#bd7a83", offer: "Add a brownie for ₹99", badge: "Made fresh daily",
    menu: [
      { id: "treats", name: "Little luxuries", items: [
        { id: "ss-tiramisu", name: "Cloud-nine tiramisu", description: "Espresso-soaked sponge, mascarpone, cocoa. No shortcuts.", price: 285, image: photo("photo-1571877227200-a0d98ea607e9", 720), isVeg: true, bestseller: true },
        { id: "ss-cheesecake", name: "Basque burnt cheesecake", description: "Caramelised top, creamy centre, vanilla bean.", price: 315, image: photo("photo-1533134242443-d4fd215305ad", 720), isVeg: true },
        { id: "ss-brownie", name: "Sea salt fudge brownie", description: "Dark chocolate, a soft middle, flaky sea salt.", price: 195, image: photo("photo-1606313564200-e75d5e30476c", 720), isVeg: true },
      ] },
    ],
  },
  {
    id: "r8", slug: "bombay-bun-co", name: "Bombay Bun Co.", descriptor: "Big city flavour. Small-batch buns.", cuisines: ["Street food", "Burgers"], rating: 4.7, reviews: 2090, deliveryMins: 21, deliveryFee: 19, minOrder: 149, priceForTwo: 390, image: photo("photo-1601050690597-df0568f70950"), accent: "#da7547", offer: "Flat ₹75 off", badge: "Local legend",
    menu: [
      { id: "bombay", name: "Mumbai, between a bun", items: [
        { id: "bbc-vada", name: "The OG vada pav", description: "Spiced potato fritter, dry garlic chutney, soft pav.", price: 95, image: photo("photo-1606491956689-2ea866880c84", 720), isVeg: true, bestseller: true, spicy: true },
        { id: "bbc-maska", name: "Anda bhurji maska pav", description: "Soft-scrambled masala eggs, buttered pav, green chilli.", price: 165, image: photo("photo-1525351484163-7529414344d8", 720), isVeg: false, spicy: true },
        { id: "bbc-fries", name: "Bombay masala fries", description: "Crisp fries, the house spice, lime, coriander.", price: 145, image: photo("photo-1573080496219-bb080dd4f877", 720), isVeg: true },
      ] },
    ],
  },
];

export const allMenuItems = restaurants.flatMap((restaurant) => restaurant.menu.flatMap((section) => section.items.map((item) => ({ ...item, restaurant }))));
export const findRestaurant = (slug: string) => restaurants.find((restaurant) => restaurant.slug === slug);
export const findMenuItem = (id: string) => allMenuItems.find((item) => item.id === id);
