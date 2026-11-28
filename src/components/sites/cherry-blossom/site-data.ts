export type BundleId = "single" | "duo" | "trio";

export type Bundle = {
  id: BundleId;
  name: string;
  desc: string;
  price: number;
  was: number;
  img: string;
  note: string;
  flag?: string;
};

export const PRODUCT = "Cherry Blossom Light";

export const BUNDLES: Bundle[] = [
  {
    id: "single",
    name: "Single",
    desc: "One branch with 72 blossoms, plus remote, clips, tape and USB cable.",
    price: 3500,
    was: 7269,
    img: "/sites/cherry-blossom/images/image-09.jpg",
    note: "Free shipping",
  },
  {
    id: "duo",
    name: "Duo",
    desc: "Two branches to cover a larger wall or two rooms.",
    price: 6500,
    was: 14538,
    img: "/sites/cherry-blossom/images/image-14.jpg",
    note: "2 branches",
    flag: "Popular pick",
  },
  {
    id: "trio",
    name: "Trio",
    desc: "Three branches for a statement wall or to gift.",
    price: 9500,
    was: 21807,
    img: "/sites/cherry-blossom/images/image-15.jpg",
    note: "3 branches",
    flag: "Top saving",
  },
];

export type Review = {
  name: string;
  city: string;
  stars: number;
  text: string;
};

export const REVIEWS: Review[] = [
  {
    name: "Ayesha K.",
    city: "Lahore",
    stars: 5,
    text: "The light looks beautiful in my bedroom and it arrived safely in 2 days. The quality feels premium and the remote is super easy to use.",
  },
  {
    name: "Hamza R.",
    city: "Karachi",
    stars: 5,
    text: "I ordered it for my living room and the overall look is amazing. The pink glow is soft and classy, and the cash on delivery option made it easy.",
  },
  {
    name: "Sana M.",
    city: "Islamabad",
    stars: 5,
    text: "Exactly like the photos. It was simple to fix on the wall and gives a very elegant look. My family loved it immediately.",
  },
  {
    name: "Usman A.",
    city: "Rawalpindi",
    stars: 4,
    text: "Beautiful product, very good packaging, and delivery was quick. It adds a nice romantic vibe to my room and the LED effect is really smooth.",
  },
  {
    name: "Mariam N.",
    city: "Faisalabad",
    stars: 5,
    text: "This is the perfect gift idea for a bedroom or study corner. Pakistani customers will definitely love the design, brightness and price.",
  },
  {
    name: "Zainab S.",
    city: "Multan",
    stars: 5,
    text: "I bought it for my bedside wall and it made the room look premium instantly. The branch is easy to shape and the lights are very soft and pretty.",
  },
  {
    name: "Bilal H.",
    city: "Peshawar",
    stars: 5,
    text: "Packaging was neat and the item looked even better in person. Delivery was fast and the product quality is excellent for the price.",
  },
  {
    name: "Hina F.",
    city: "Sialkot",
    stars: 4,
    text: "Very nice aesthetic for my study area. The multiple light modes are useful and the remote works perfectly. Highly recommended.",
  },
  {
    name: "Omer T.",
    city: "Gujranwala",
    stars: 5,
    text: "It gives such a cozy and luxurious vibe. My wife loved it and the installation took only a few minutes. Great value for money.",
  },
  {
    name: "Nadia C.",
    city: "Quetta",
    stars: 5,
    text: "The design is gorgeous and it matches the pictures perfectly. I also appreciate the smooth delivery and easy cash on delivery process.",
  },
];

export const CITIES = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Hyderabad",
  "Sialkot",
  "Gujranwala",
  "Sargodha",
  "Bahawalpur",
  "Sukkur",
];

export const GALLERY = [
  {
    src: "/sites/cherry-blossom/images/image-01.jpg",
    alt: "Cherry blossom light glowing pink above a bed headboard",
  },
  {
    src: "/sites/cherry-blossom/images/image-02.jpg",
    alt: "Close-up of the glowing LED cherry blossoms on the branch",
  },
  {
    src: "/sites/cherry-blossom/images/image-03.jpg",
    alt: "Cherry blossom light plugged in beside a bed",
  },
  {
    src: "/sites/cherry-blossom/images/image-04.jpg",
    alt: "Cherry blossom light as bedroom wall decor",
  },
  {
    src: "/sites/cherry-blossom/images/image-05.jpg",
    alt: "Pink blossoms glowing close up",
  },
  {
    src: "/sites/cherry-blossom/images/image-06.jpg",
    alt: "Two cherry blossom lights on a living room wall",
  },
  {
    src: "/sites/cherry-blossom/images/image-07.jpg",
    alt: "Warm glow of the cherry blossom light above a bed",
  },
  {
    src: "/sites/cherry-blossom/images/image-08.jpg",
    alt: "Large cherry blossom tree display on a bedroom wall",
  },
];

export const ROOMS = [
  { src: "/sites/cherry-blossom/images/image-08.jpg", alt: "Large cherry blossom tree display" },
  { src: "/sites/cherry-blossom/images/image-01.jpg", alt: "Pink glow above the headboard" },
  { src: "/sites/cherry-blossom/images/image-02.jpg", alt: "Glowing LED blossoms close up" },
  { src: "/sites/cherry-blossom/images/image-03.jpg", alt: "Plugged in beside the bed" },
  { src: "/sites/cherry-blossom/images/image-04.jpg", alt: "Bedroom wall decor" },
  { src: "/sites/cherry-blossom/images/image-05.jpg", alt: "Pink flowers close up" },
  { src: "/sites/cherry-blossom/images/image-06.jpg", alt: "Living room wall decor" },
  { src: "/sites/cherry-blossom/images/image-07.jpg", alt: "Warm glow above the bed" },
];

export const REELS = [
  {
    src: "/sites/cherry-blossom/images/image-10.jpg",
    alt: "Cherry blossom light curving around a bed",
  },
  {
    src: "/sites/cherry-blossom/images/image-11.jpg",
    alt: "Cherry blossom lights over a dark headboard",
  },
  {
    src: "/sites/cherry-blossom/images/image-12.jpg",
    alt: "Cherry blossom branch running up a room corner",
  },
];

export const TICKS = [
  "72 LED blossoms that light up any corner",
  "Remote with 8 effects, brightness control and a timer",
  "Mounts with the supplied clips and tape, no holes in the wall",
  "Runs on USB from a phone charger, laptop or power bank",
];

export const BOX_ITEMS = [
  { label: "LED branch", text: "Flexible, 1.6 m (around 5 ft) long, with 72 LEDs" },
  { label: "Flower set", text: "One blossom fits over each LED" },
  { label: "Remote control", text: "8 effects, dimming and a daily 6-hour timer" },
  { label: "Clips and tape", text: "Wall clips plus double-sided tape" },
  { label: "USB power", text: "USB-A cable, no batteries needed" },
];

export const MODES = [
  "Mixed",
  "Waves",
  "Step by step",
  "Gentle glow",
  "Chase",
  "Fade",
  "Twinkle",
  "Always on",
];

export const STEPS = [
  {
    title: "Fit the blossoms",
    text: "Push a blossom over every LED on the branch, arranging them the way you like.",
  },
  {
    title: "Shape it",
    text: "Bend the branch into your chosen curve for a bedhead, corner or feature wall.",
  },
  {
    title: "Fix and switch on",
    text: "Secure it with the clips and tape, connect the USB to a charger and press ON.",
  },
];

export const FAQS = [
  {
    q: "How is it mounted?",
    a: "Shape the branch first, then fix it in place with the wall clips and double-sided tape that come in the box. No drill or nails required.",
  },
  {
    q: "Are the blossoms already attached?",
    a: "No, they are packed separately so they arrive undamaged. Fitting one over each LED only takes a few minutes.",
  },
  {
    q: "What does the remote control?",
    a: "Power on and off, all 8 lighting effects, brightness up and down, and a daily timer that keeps the light on for 6 hours before switching it off for 18.",
  },
  {
    q: "What power does it need?",
    a: "A standard USB port, such as a mobile charger, laptop or power bank. No batteries are required for the light.",
  },
  {
    q: "Is it safe to keep on overnight?",
    a: "Yes. The LEDs run cool even after long use. You can also set the timer so it turns off automatically.",
  },
  {
    q: "How do payment and shipping work?",
    a: "We deliver nationwide through PostEx. Orders are dispatched within 1–2 working days and usually reach you 2–4 working days later. Pay the rider in cash when your parcel arrives.",
  },
  {
    q: "Can I return it?",
    a: "Yes, within 30 days, as long as it is in its original condition. Every order also comes with a 1-year warranty.",
  },
];

export const formatPrice = (value: number) =>
  `Rs. ${value.toLocaleString("en-US")}`;

export const averageRating =
  REVIEWS.reduce((sum, review) => sum + review.stars, 0) / REVIEWS.length;

export const starString = (count: number) =>
  "★★★★★".slice(0, count) + "☆☆☆☆☆".slice(0, 5 - count);
