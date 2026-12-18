const GT = "https://app.gigtools.net";
const slug = "brian-kohatsu-2";

export const site = {
  name: "Brian Kohatsu",
  url: "https://www.briankohatsu.com",
  /** Set SITE_LIVE=1 in Vercel when briankohatsu.com points here: lets search engines in and hides the preview line. */
  live: process.env.SITE_LIVE === "1",
  title: "Brian Kohatsu | Clean Comedian for Events",
  description:
    "Clean stand-up comedian Brian Kohatsu, Telly Award winner for WHAM!! Book him for corporate events, churches, fundraisers, casinos and comedy clubs.",
  email: "brian@briankohatsu.com",
  social: {
    youtube: "https://www.youtube.com/channel/UCz2YCJ8WPz4FtSbSj31Fvwg",
    facebook: "https://www.facebook.com/161947853871837",
    x: "https://x.com/BrianKohatsu",
    linkedin: "https://www.linkedin.com/in/brian-kohatsu",
  },
  links: {
    special: "https://www.disruptorcomedy.com/products/brian-hohatsu-wham",
    teaser: "https://www.youtube.com/watch?v=Ul3bqdbmKi4",
    demo: "https://www.youtube.com/watch?v=Tpi_qei5Iik",
    dryBar: "https://www.drybarcomedy.com/briank",
    spotify: "https://open.spotify.com/album/1j6R2CBJbMsgcIs0P33LMW",
    album: "https://briankohatsu.hearnow.com/",
    collective: "https://cleancomedycollective.com/",
    /** Still the old Weebly store. It stops working when the domain moves here: replace before launch. */
    store: "https://www.briankohatsu.com/store.html",
    coloringPage: "https://www.briankohatsu.com/uploads/7/4/3/9/7439572/3_pigs_coloring_page.pdf",
  },
  gigtools: {
    origin: GT,
    slug,
    shows: `${GT}/embed/acts/${slug}?theme=dark&accent=ffa31a&limit=50`,
    book: `${GT}/embed/acts/${slug}/book?theme=dark&accent=ffa31a&title=0`,
    fans: `${GT}/acts/${slug}/fans`,
    review: `${GT}/acts/${slug}/review`,
    calendar: `webcal://app.gigtools.net/acts/${slug}/calendar.ics`,
  },
};

export const merch: { name: string; price: string; href?: string }[] = [
  { name: "Three Pigs T-shirt", price: "from $23" },
  { name: "WHAM!! T-shirt", price: "from $23.50" },
  { name: "Three Pigs long sleeve", price: "from $28" },
  { name: "WHAM!! mug", price: "from $15" },
  { name: "Three Pigs hoodie", price: "$41.50" },
  { name: "WHAM!! blanket", price: "$43.95" },
  { name: "Insulated tumbler", price: "$22" },
  { name: "Three Pigs coloring page", price: "Free", href: site.links.coloringPage },
];

export const tracks = [
  ["Executive Decision", "4:24"],
  ["Billy's Boulevard", "4:21"],
  ["Taken Again", "3:42"],
  ["The Knit Wits", "5:03"],
  ["If I Had a Ninja", "1:44"],
  ["Carol and Takara", "3:56"],
  ["Home of the Hawks", "3:46"],
  ["The Alphabet Soup", "4:15"],
];

export const rooms = [
  {
    title: "Corporate and charity",
    text: "Company parties, fundraisers and community events where everyone needs to laugh at the same jokes.",
    list: ["Home Depot", "Nissan", "AAA", "Habitat for Humanity", "Banner Thunderbird Medical Center"],
  },
  {
    title: "Churches and schools",
    text: "Outreach events and date nights, with material that suits the kids and the grandparents.",
    list: ["Christ's Church of the Valley", "Grand Canyon University", "Mission Community Church", "Living Streams Church", "Skyway Church"],
  },
  {
    title: "Casinos, clubs and theaters",
    text: "Headline sets, feature spots and emcee work across the Southwest and beyond.",
    list: ["Stir Crazy Comedy Club, his home club", "Tempe Improv", "Stand Up Live", "Hon-Dah Casino", "Pechanga Resort and Casino"],
  },
];
