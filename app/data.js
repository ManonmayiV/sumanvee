// Central data for SuManVee: event categories with related decoration images,
// and the core service offerings. Images are sourced from Unsplash (free to use).

export const categories = [
  {
    id: "traditional",
    name: "Traditional",
    emoji: "🪔",
    blurb:
      "Timeless setups rooted in culture — brass lamps, marigold garlands, banana leaves and rangoli that honour ritual and heritage.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1604608672516-f1b9b1d37076?auto=format&fit=crop&w=800&q=70",
        alt: "Traditional lamps and marigold decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1567591414240-e9c1b8f0f0a0?auto=format&fit=crop&w=800&q=70",
        alt: "Marigold flower garland decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=70",
        alt: "Traditional diya and rangoli setup",
      },
    ],
  },
  {
    id: "birthday",
    name: "Birthday Parties",
    emoji: "🎂",
    blurb:
      "Playful balloon arches, themed backdrops and dessert tables that make every candle-lit moment pop with colour.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=70",
        alt: "Colorful birthday balloon decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=70",
        alt: "Birthday cake with candles",
      },
      {
        src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=70",
        alt: "Party balloons and celebration setup",
      },
    ],
  },
  {
    id: "anniversary",
    name: "Wedding Anniversaries",
    emoji: "💞",
    blurb:
      "Romantic candle-lit tables, floral centrepieces and elegant drapery to celebrate years of togetherness.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=70",
        alt: "Elegant anniversary table setting",
      },
      {
        src: "https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=800&q=70",
        alt: "Romantic candle and flower decor",
      },
      {
        src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800&q=70",
        alt: "Floral centrepiece decoration",
      },
    ],
  },
  {
    id: "marriage",
    name: "Marriages",
    emoji: "💍",
    blurb:
      "Grand mandap designs, floral stages and lighting that transform venues into unforgettable wedding celebrations.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=70",
        alt: "Wedding stage floral decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=70",
        alt: "Wedding ceremony decor",
      },
      {
        src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=70",
        alt: "Elegant wedding floral arch",
      },
    ],
  },
  {
    id: "babyshower",
    name: "Baby Showers",
    emoji: "🍼",
    blurb:
      "Soft pastel themes, cloud backdrops and gentle floral accents to welcome the little one with warmth.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=800&q=70",
        alt: "Pastel baby shower decoration",
      },
      {
        src: "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=70",
        alt: "Baby shower balloon and gift setup",
      },
      {
        src: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=800&q=70",
        alt: "Soft floral baby shower table",
      },
    ],
  },
];

export const services = [
  {
    id: "decorations",
    title: "Decorations",
    icon: "🎨",
    desc: "Themed backdrops, floral arrangements, balloon art, drapery and lighting tailored to your event.",
  },
  {
    id: "food",
    title: "Food & Catering",
    icon: "🍽️",
    desc: "Multi-cuisine menus, live counters and traditional feasts prepared and served to delight your guests.",
  },
  {
    id: "transportation",
    title: "Transportation Services",
    icon: "🚗",
    desc: "Comfortable guest transport, decorated cars for the occasion and reliable logistics coordination.",
  },
  {
    id: "priest",
    title: "Priest Services",
    icon: "🕉️",
    desc: "Experienced priests for all rituals and ceremonies, arranged to match your traditions and timing.",
  },
  {
    id: "pooja",
    title: "Pooja Requirements & Flowers",
    icon: "🌸",
    desc: "Complete pooja samagri, fresh flowers, garlands and all sacred essentials sourced and set up for you.",
  },
];
