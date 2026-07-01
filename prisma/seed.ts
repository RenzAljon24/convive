import { PrismaClient, PRICE } from "@prisma/client";
import { randomUUID } from "crypto";

const prisma = new PrismaClient();

// open/close values must exist in data/times.ts ("HH:MM:00.000Z").
const OPEN = "14:00:00.000Z";
const CLOSE = "21:30:00.000Z";

const img = (seed: string, w = 800, h = 500) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const demoUsers = [
  { firstName: "Amara", lastName: "Lopez" },
  { firstName: "Theo", lastName: "Nakamura" },
  { firstName: "Priya", lastName: "Sharma" },
];

const restaurants = [
  {
    slug: "the-gilded-fork-ottawa",
    name: "The Gilded Fork",
    cuisine: "italian",
    location: "ottawa",
    price: PRICE.EXPENSIVE,
    description:
      "Candlelit fine dining with a seasonal tasting menu, house-made pasta, and a cellar of rare Italian reds.",
    items: [
      ["Truffle Tagliatelle", "$32", "Fresh egg pasta, black truffle, aged parmesan."],
      ["Osso Buco", "$41", "Slow-braised veal shank, saffron risotto, gremolata."],
      ["Burrata & Heirloom", "$18", "Creamy burrata, heirloom tomato, basil oil."],
      ["Tiramisu", "$14", "Espresso-soaked ladyfingers, mascarpone, cocoa."],
    ],
  },
  {
    slug: "casa-mariposa-toronto",
    name: "Casa Mariposa",
    cuisine: "mexican",
    location: "toronto",
    price: PRICE.REGULAR,
    description:
      "A lively cantina serving wood-grilled tacos, mezcal flights, and tableside guacamole.",
    items: [
      ["Al Pastor Tacos", "$16", "Spit-roasted pork, pineapple, charred salsa."],
      ["Tableside Guacamole", "$13", "Avocado, lime, serrano, crisp totopos."],
      ["Mole Poblano", "$24", "Chicken in a 20-ingredient mole, sesame."],
      ["Churros", "$10", "Cinnamon sugar, dark chocolate, dulce de leche."],
    ],
  },
  {
    slug: "saffron-house-montreal",
    name: "Saffron House",
    cuisine: "indian",
    location: "montreal",
    price: PRICE.REGULAR,
    description:
      "Contemporary Indian cooking with clay-oven breads, regional curries, and a spice-forward bar.",
    items: [
      ["Butter Chicken", "$22", "Tandoori chicken, tomato-fenugreek cream."],
      ["Lamb Rogan Josh", "$26", "Kashmiri chilies, yogurt, warm spices."],
      ["Garlic Naan", "$6", "Clay-oven flatbread, roasted garlic, butter."],
      ["Gulab Jamun", "$9", "Cardamom syrup dumplings, pistachio."],
    ],
  },
  {
    slug: "harbour-and-vine-toronto",
    name: "Harbour & Vine",
    cuisine: "italian",
    location: "toronto",
    price: PRICE.EXPENSIVE,
    description:
      "Coastal Italian on the waterfront — crudo, blistered pizza, and an all-Italian wine list.",
    items: [
      ["Branzino Crudo", "$21", "Sea bass, citrus, chili, olive oil."],
      ["Margherita DOC", "$19", "San Marzano, fior di latte, basil."],
      ["Cacio e Pepe", "$24", "Tonnarelli, pecorino, cracked pepper."],
      ["Affogato", "$11", "Vanilla gelato, hot espresso."],
    ],
  },
  {
    slug: "el-farolito-ottawa",
    name: "El Farolito",
    cuisine: "mexican",
    location: "ottawa",
    price: PRICE.CHEAP,
    description:
      "Neighborhood taqueria with overstuffed burritos, fresh salsas, and cold cervezas.",
    items: [
      ["Carne Asada Burrito", "$14", "Grilled steak, rice, beans, pico."],
      ["Quesabirria", "$15", "Crispy cheese tacos, consommé for dipping."],
      ["Elote", "$7", "Grilled corn, crema, cotija, lime."],
      ["Flan", "$8", "Silky caramel custard."],
    ],
  },
  {
    slug: "tamarind-and-clove-montreal",
    name: "Tamarind & Clove",
    cuisine: "indian",
    location: "montreal",
    price: PRICE.EXPENSIVE,
    description:
      "An upscale South Indian kitchen pairing dosas and coastal curries with craft cocktails.",
    items: [
      ["Masala Dosa", "$17", "Crisp rice crêpe, spiced potato, chutneys."],
      ["Goan Fish Curry", "$28", "Coconut, tamarind, kokum, steamed rice."],
      ["Paneer Tikka", "$16", "Charred cottage cheese, mint, peppers."],
      ["Kulfi", "$9", "Saffron-pistachio frozen custard."],
    ],
  },
];

const reviewTexts = [
  "Unforgettable evening — every dish was plated like art and the service was effortless.",
  "Cozy, romantic, and the flavors were spot on. Already planning to come back.",
  "Great atmosphere and generous portions. A new favorite in the neighborhood.",
  "The tasting menu was a journey. Worth every minute and every dollar.",
];

async function clear() {
  await prisma.bookingsOnTables.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.review.deleteMany();
  await prisma.item.deleteMany();
  await prisma.table.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.cuisine.deleteMany();
  await prisma.location.deleteMany();
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();
}

async function main() {
  await clear();

  // Locations & cuisines -----------------------------------------------------
  const locationNames = ["ottawa", "toronto", "montreal"];
  const cuisineNames = ["italian", "mexican", "indian"];

  const locations: Record<string, number> = {};
  for (const name of locationNames) {
    const loc = await prisma.location.create({ data: { name } });
    locations[name] = loc.id;
  }

  const cuisines: Record<string, number> = {};
  for (const name of cuisineNames) {
    const c = await prisma.cuisine.create({ data: { name } });
    cuisines[name] = c.id;
  }

  // Demo review authors (Better Auth `user` rows) ----------------------------
  const userIds: string[] = [];
  for (const u of demoUsers) {
    const user = await prisma.user.create({
      data: {
        id: randomUUID(),
        name: `${u.firstName} ${u.lastName}`,
        email: `${u.firstName.toLowerCase()}.${u.lastName.toLowerCase()}@example.com`,
        emailVerified: true,
        firstName: u.firstName,
        lastName: u.lastName,
        city: "Toronto",
        phone: "555-0100",
      },
    });
    userIds.push(user.id);
  }

  // Restaurants + items + reviews + tables -----------------------------------
  const cityMeta: Record<string, { area: string; code: string; street: string }> = {
    ottawa: { area: "Ottawa, ON", code: "613", street: "Elgin St" },
    toronto: { area: "Toronto, ON", code: "416", street: "King St W" },
    montreal: { area: "Montréal, QC", code: "514", street: "Rue Saint-Paul" },
  };

  for (let idx = 0; idx < restaurants.length; idx++) {
    const r = restaurants[idx];
    const meta = cityMeta[r.location];
    const restaurant = await prisma.restaurant.create({
      data: {
        name: r.name,
        slug: r.slug,
        description: r.description,
        price: r.price,
        open_time: OPEN,
        close_time: CLOSE,
        address: `${110 + idx * 13} ${meta.street}, ${meta.area}`,
        phone: `(${meta.code}) 555-0${String(120 + idx).slice(-3)}`,
        main_image: img(`${r.slug}-main`),
        images: [
          img(`${r.slug}-1`, 600, 400),
          img(`${r.slug}-2`, 600, 400),
          img(`${r.slug}-3`, 600, 400),
          img(`${r.slug}-4`, 600, 400),
          img(`${r.slug}-5`, 600, 400),
        ],
        location_id: locations[r.location],
        cuisine_id: cuisines[r.cuisine],
        items: {
          create: r.items.map(([name, price, description]) => ({
            name,
            price,
            description,
          })),
        },
      },
    });

    // Reviews from the demo users.
    for (let i = 0; i < demoUsers.length; i++) {
      await prisma.review.create({
        data: {
          first_name: demoUsers[i].firstName,
          last_name: demoUsers[i].lastName,
          text: reviewTexts[i % reviewTexts.length],
          rating: 4 + (i % 2 === 0 ? 1 : 0.5),
          restaurant_id: restaurant.id,
          user_id: userIds[i],
        },
      });
    }

    // A spread of tables so availability has something to book.
    const seatPlan = [2, 2, 4, 4, 6, 8];
    await prisma.table.createMany({
      data: seatPlan.map((seats) => ({
        seats,
        restaurant_id: restaurant.id,
      })),
    });
  }

  console.log(
    `Seeded ${restaurants.length} restaurants, ${demoUsers.length} users, ${cuisineNames.length} cuisines, ${locationNames.length} locations.`
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
