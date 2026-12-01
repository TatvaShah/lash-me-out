import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Lash Me Out",
  tagline: "Customized lash sets, wet sets, wispy volume and lash training in Mississauga.",
  category: "Lash artist and educator",
  schemaType: "BeautySalon",
  area: "Mississauga, ON",
  siteUrl: "https://lash-me-out-ca.vercel.app",

  theme: {
    preset: "salon-chic",
  },

  hero: {
    eyebrow: "Lashes in Mississauga",
    headline: "Customized, seamless, long lasting lash sets",
    subhead: "Lash Me Out is a Mississauga lash artist and educator, 5 minutes from Square One Mall, offering customized wet, wispy and volume sets. The bio lists 7 years of experience and certified lash and PMU artist. Book through the booking page.",
    images: [
      { src: "/images/post-5.jpg", alt: "A client with a lash set and styled hair, posted by Lash Me Out", width: 1080, height: 1439 },
      { src: "/images/post-6.jpg", alt: "A client with a wispy lash set posted by Lash Me Out", width: 640, height: 1136 },
      { src: "/images/post-4.jpg", alt: "A client with a wispy volume lash set posted by Lash Me Out", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "See the work", href: "#gallery" },
  },

  highlights: [
    "Wet, wispy and volume sets",
    "Certified lash and PMU artist, as posted",
    "7 years of experience, as posted",
    "5 minutes from Square One Mall",
  ],

  about: {
    title: "Welcome to Lash Me Out",
    body: [
      "Lash Me Out is a Mississauga lash artist and educator. The bio says each set is customized, seamless and long lasting, lists 7 years of experience, and lists certified lash and PMU artist. It places the studio 5 minutes from Square One Mall.",
      "A posted wet set used lengths of 9 to 13mm with a D curl and an open eye map. Clients book by set type, for example under Wet Set, Light Volume Full Set or Volume Full Set.",
    ],
    image: { src: "/images/post-5.jpg", alt: "A client with a lash set and styled hair, posted by Lash Me Out", width: 1080, height: 1439 },
  },

  menu: {
    label: "Services",
    title: "Lash sets",
    variant: "list",
    showPrices: false,
    priceNote: "Services and pricing are on the booking page.",
    groups: [
      {
        title: "Lash sets",
        items: [
          { name: "Wet set", description: "Posted on November 14 with lengths of 9 to 13mm, a D curl and an open eye map. Book under Wet Set." },
          { name: "Light volume full set", description: "Posted on November 12 as a pretty, wispy look. Book under Light Volume Full Set." },
          { name: "Volume full set", description: "Posted in January, including wispy and cat eye looks. Book under Volume Full Set." },
          { name: "Lash training", description: "The bio describes the artist as a lash educator." },
        ],
      },
    ],
    footnote: "Book through the booking page. Mississauga, 5 minutes from Square One Mall.",
  },

  gallery: {
    title: "Recent sets",
    items: [
      { src: "/images/post-5.jpg", width: 1080, height: 1439, alt: "A client with a lash set and styled hair, posted by Lash Me Out", caption: "Old Hollywood glam", href: "https://www.instagram.com/p/DT3hcPej1lf/" },
      { src: "/images/post-6.jpg", width: 640, height: 1136, alt: "A client with a wispy lash set posted by Lash Me Out", caption: "The perfect wispy set", href: "https://www.instagram.com/reel/DTylfAij7EO/" },
      { src: "/images/post-4.jpg", width: 720, height: 1280, alt: "A client with a wispy volume lash set posted by Lash Me Out", caption: "A wispy volume set", href: "https://www.instagram.com/reel/DUCUikcDPou/" },
      { src: "/images/post-7.jpg", width: 640, height: 640, alt: "A close up of a volume lash set posted by Lash Me Out", caption: "A volume full set", href: "https://www.instagram.com/p/DToJKCwjZdv/" },
      { src: "/images/post-9.jpg", width: 1080, height: 1440, alt: "A client photo posted by Lash Me Out", caption: "Client cam", href: "https://www.instagram.com/p/DSxgol-DkcI/" },
      { src: "/images/post-11.jpg", width: 640, height: 640, alt: "A close up of a cat eye lash set posted by Lash Me Out", caption: "A cat eye set", href: "https://www.instagram.com/p/DFGnN1pR1zS/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "lashmeouut",
    embeds: ["https://www.instagram.com/reel/Dfu0T57Twlx/", "https://www.instagram.com/reel/DfqH7UDTsCz/", "https://www.instagram.com/reel/DUCUikcDPou/"],
  },

  order: {
    label: "How to book",
    title: "Book a lash appointment",
    intro: "Book through the booking page linked in the Instagram bio. Captions name the booking type, such as Wet Set, Light Volume Full Set or Volume Full Set.",
    headerCtaLabel: "Book now",
    dmMessage: "Hi Lash Me Out! I would like to book.\nPreferred day:\nSet type:",
    links: [
      { label: "Book now", href: "https://app.acuityscheduling.com/schedule.php?owner=20736096" },
      { label: "Message on Instagram", href: "https://ig.me/m/lashmeouut" },
    ],
    note: "Mississauga, 5 minutes from Square One Mall.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "Use the booking page linked in the Instagram bio, and choose the set type named in the caption you like." },
    { q: "Where are you?", a: "The bio lists Mississauga, 5 minutes from Square One Mall." },
    { q: "Do you teach lashes?", a: "The bio describes the artist as a lash educator." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON, 5 minutes from Square One Mall",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/lashmeouut/" },
    ],
  },

  seo: {
    title: "Lash Me Out | Lash artist and educator in Mississauga",
    description: "Mississauga lash artist and educator offering customized wet, wispy and volume sets, 5 minutes from Square One Mall. Book online.",
    keywords: ["Lash Me Out", "Mississauga lash artist", "wispy lashes Mississauga", "lash training"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
