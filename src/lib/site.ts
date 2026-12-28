// Single source of truth for Cafe Snackioz business facts and menu.
// Facts come from the cafe's Google listing, Instagram profile and online menu listing.

export const site = {
  name: "Cafe Snackioz",
  tagline: "Crunch Into Happiness!!",
  phoneDisplay: "+91 75037 86317",
  phoneHref: "tel:+917503786317",
  whatsappHref: "https://wa.me/917503786317",
  instagramHandle: "@snackioz",
  instagramHref: "https://www.instagram.com/snackioz?avpt=Z3RvZDlzdnF1cWIw",
  mapsHref: "https://share.google/oHzlcHIwHP40kLEcr",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=Cafe+Snackioz+-+The+Best+Burgers+in+Town%2C+Vijay+Vihar+Phase+I%2C+Rohini%2C+New+Delhi+110085",
  mapEmbedSrc:
    "https://www.google.com/maps?q=Cafe+Snackioz+-+The+Best+Burgers+in+Town%2C+Vijay+Vihar+Phase+I%2C+Sector+4%2C+Rohini%2C+New+Delhi+110085&output=embed",
  zomatoHref: "https://www.zomato.com/ncr/cafe-snackioz-rohini-new-delhi/order",
  addressLines: [
    "Shop No. 1, House No. 189, Ground Floor",
    "Vijay Vihar Phase I, Block E, Sector 4",
    "Rohini, New Delhi, Delhi 110085",
  ],
  landmark: "Near Shani Bazaar Road",
  hours: { days: "Monday – Sunday", time: "3:00 PM – 11:00 PM" },
  rating: { value: "4.9", count: 30 },
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export type MenuItem = { name: string; veg: boolean; note?: string };
export type MenuGroup = { title: string; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  label: string;
  blurb: string;
  image: "pizza" | "burger" | "snacks" | "wrap" | "drinks";
  groups: MenuGroup[];
};

const v = (name: string, note?: string): MenuItem => (note ? { name, veg: true, note } : { name, veg: true });
const n = (name: string, note?: string): MenuItem => (note ? { name, veg: false, note } : { name, veg: false });

export const menu: MenuCategory[] = [
  {
    id: "burgers",
    label: "Burgers",
    blurb: "Crispy patties, butter-toasted buns and house sauces — the reason people find us.",
    image: "burger",
    groups: [
      {
        title: "Chicken Burgers",
        items: [
          n("Snackioz Special Burger", "Crispy chicken fillet, double cheese and fries inside the bun"),
          n("Tandoori Crispy Chicken Burger", "With smoky tandoori sauce"),
          n("Crispy Chicken Cheese Burger"),
          n("Peri Peri Crispy Chicken Burger"),
          n("Crispy Chicken Burger"),
        ],
      },
      {
        title: "Veg Burgers",
        items: [
          v("Cheese Veg Burger"),
          v("Peri Peri Veg Burger", "Crispy aloo patty with peri peri glaze"),
          v("Tandoori Veg Burger", "Crispy aloo patty in tandoori sauce"),
          v("Classic Veg Burger"),
        ],
      },
      { title: "On the Side", items: [v("Cheesy Garlic Bread")] },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    blurb: "Freshly baked with pan sauce and plenty of mozzarella.",
    image: "pizza",
    groups: [
      {
        title: "Veg Pizza",
        items: [
          v("Tandoori Paneer Pizza", "Spiced paneer, onions and tandoori sauce"),
          v("Supreme FarmHouse Pizza", "Olives, capsicum, paneer and onion"),
          v("Onion Sweet Corn Pizza"),
          v("Classic Onion Capsicum Pizza"),
          v("Onion Tomato Pizza"),
          v("Sweet Corn Pizza"),
          v("Classic Onion Pizza"),
          v("Margherita Classic Cheese Pizza"),
        ],
      },
      {
        title: "Chicken Pizza",
        items: [
          n("Crispy Chicken Pizza"),
          n("Peri Peri Chicken Pizza"),
          n("Cheese Chicken Tandoori Pizza"),
        ],
      },
    ],
  },
  {
    id: "snacks",
    label: "Snacks",
    blurb: "Crunchy sharing plates for the table.",
    image: "snacks",
    groups: [
      {
        title: "Chicken",
        items: [
          n("Chicken Popcorn", "8 pieces"),
          n("Chicken Strips", "4 pieces"),
          n("Chicken Chizza", "A crispy chicken fillet topped like a pizza"),
          n("Chicken Loaded Fries"),
          n("Chicken Kabab Roll"),
        ],
      },
      {
        title: "Fries",
        items: [v("Cheesy Loaded Fries"), v("Peri Peri Fries"), v("Salted Fries")],
      },
    ],
  },
  {
    id: "wraps",
    label: "Wraps",
    blurb: "Soft tortillas, generous fillings.",
    image: "wrap",
    groups: [
      {
        title: "Wraps",
        items: [
          v("Makhani Paneer Wrap"),
          v("Paneer Tikka Wrap"),
          n("Chicken Tandoori Wrap"),
          n("Crispy Chicken Wrap"),
        ],
      },
    ],
  },
  {
    id: "drinks",
    label: "Mojitos & Shakes",
    blurb: "Cool, minty mojitos and thick, creamy shakes.",
    image: "drinks",
    groups: [
      {
        title: "Mojitos (non-alcoholic)",
        items: [
          v("Green Apple Mojito"),
          v("Virgin Mojito"),
          v("Watermelon Mojito"),
          v("Blue Lagoon Mojito"),
          v("Bubblegum Mojito"),
          v("Kala Khatta Mojito"),
        ],
      },
      {
        title: "Shakes",
        items: [
          v("Oreo Shake"),
          v("KitKat Shake"),
          v("Chocolate Shake"),
          v("Strawberry Shake"),
          v("Mango Shake"),
          v("Banana Shake"),
          v("Blueberry Shake"),
          v("Bubblegum Shake"),
          v("Peanut Butter Shake"),
          v("Khajoor Shake"),
          v("Anjeer Shake"),
          v("Dry Fruits Shake"),
        ],
      },
    ],
  },
];

// Excerpts from public Google reviews of the cafe, quoted as written.
export const reviews = [
  "Very neat and clean cafe... Food is also tasty delicious and at reasonable price... Must try them.",
  "This cafe very good and polite behavior, food is really good. My best food is chicken popcorn and mojito green apple.",
  "From the perspective of taste I really liked it 5/5 and service was also good.",
  "The Onion Sweet Corn Large Pizza was perfectly baked.",
  "Really enjoyed their cold coffee and chicken pizza.",
] as const;
