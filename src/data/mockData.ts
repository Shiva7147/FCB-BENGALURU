import { Screening, Announcement, GalleryItem, CoreMember, Chant, Achievement, Product, TurfEvent } from '../types';

export const INITIAL_SCREENINGS: Screening[] = [
  {
    id: 'sc-1',
    match: 'FC Barcelona vs Real Madrid',
    opponent: 'Real Madrid',
    competition: 'La Liga • El Clásico',
    date: 'Saturday, Oct 26, 2026',
    time: '8:30 PM IST (Gates open 7:30 PM)',
    venue: 'Underdoggs Sports Bar & Grill, Indiranagar',
    venueAddress: '100 Feet Rd, Indiranagar, Bengaluru, Karnataka 560038',
    poster: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/m4e0ttplvvhc3nvl21ss.jpg',
    description: 'The ultimate El Clásico screening experience in Namma Bengaluru! Huge screens, quad stereo surround, chant leaders, stadium lighting, merchandise stalls and exclusive Culé giveaways.',
    isUpcoming: true,
    entryFee: '₹250 (Includes ₹150 cover redeemable on F&B)',
    rsvpCount: 342,
    capacity: 500,
    phase: 'Phase 2 (General)',
    memberDiscount: '10% off for Culer / 25% off for Soci'
  },
  {
    id: 'sc-2',
    match: 'FC Barcelona vs Bayern Munich',
    opponent: 'Bayern Munich',
    competition: 'UEFA Champions League',
    date: 'Wednesday, Nov 12, 2026',
    time: '12:30 AM IST (Midnight Screening)',
    venue: 'Doff Pub & Lounge, Koramangala',
    venueAddress: '80 Feet Rd, Koramangala 4th Block, Bengaluru 560034',
    poster: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/ldmgsgnpqqplvasextek.jpg',
    description: 'Champions League night under the lights! Midnight screening for the die-hard Culés in Bangalore. High energy, collective chants and special Blaugrana mocktails.',
    isUpcoming: true,
    entryFee: '₹200 (Includes welcome drink)',
    rsvpCount: 189,
    capacity: 250,
    phase: 'Phase 1 (Early Bird)',
    memberDiscount: '10% off for Culer / 25% off for Soci'
  },
  {
    id: 'sc-3',
    match: 'FC Barcelona vs Atlético Madrid',
    opponent: 'Atlético Madrid',
    competition: 'La Liga • Matchday 15',
    date: 'Sunday, Dec 03, 2026',
    time: '9:00 PM IST',
    venue: 'Buffalo Wild Wings, Church Street',
    venueAddress: 'Church St, Shanthala Nagar, Ashok Nagar, Bengaluru 560001',
    poster: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/anwp49atacomxqvj0csu.jpg',
    description: 'Crucial top-4 battle! Gather with hundreds of Bengaluru Blaugrana supporters at the heart of Church Street.',
    isUpcoming: true,
    entryFee: '₹200 cover charge',
    rsvpCount: 154,
    capacity: 200,
    phase: 'Phase 1 (Early Bird)',
    memberDiscount: '10% off for Culer / 25% off for Soci'
  },
  {
    id: 'sc-4',
    match: 'FC Barcelona vs Athletic Club',
    opponent: 'Athletic Club',
    competition: 'Copa del Rey Final',
    date: 'May 18, 2026',
    time: '11:30 PM IST',
    venue: 'Koramangala Social, Bengaluru',
    venueAddress: 'Koramangala 7th Block, Bengaluru',
    poster: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/c7cyjp4njgm72k7crnio.jpg',
    description: 'Cup Final screening! 400+ Culés sang Cant del Barça as we lifted the trophy in thrilling fashion.',
    isUpcoming: false,
    entryFee: '₹200',
    rsvpCount: 420,
    capacity: 400
  }
];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'El Clásico Screening Tickets Now Open!',
    description: 'RSVP slots for the biggest match night of the season at Indiranagar are live. Early bird passes include limited edition Bengaluru Culés sticker packs.',
    date: 'August 18, 2026',
    category: 'Match',
    image: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/skx4wbmv6byfsuoi7ix9.jpg',
    ctaText: 'RSVP For Screening',
    ctaLink: '/screenings',
    isUrgent: true
  },
  {
    id: 'ann-2',
    title: 'Weekend 7v7 Turf Game at TurfPark Koramangala',
    description: 'Calling all Bengaluru Culés! Put on your Blaugrana jerseys and join us this Sunday morning for a fun 7v7 tiki-taka scrimmage.',
    date: 'August 15, 2026',
    category: 'Turf',
    ctaText: 'Book Turf Slot',
    ctaLink: '/match-day',
    isUrgent: false
  },
  {
    id: 'ann-3',
    title: 'New Official Supporter Club Kit Pre-Orders Open',
    description: 'Exclusive 2026/27 Supporters Club T-Shirts and Woven Scarves are now available in the official shop with local pickup at screenings.',
    date: 'August 10, 2026',
    category: 'Merch',
    image: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg',
    ctaText: 'Visit Shop',
    ctaLink: '/shop'
  },
  {
    id: 'ann-4',
    title: 'Annual Bengaluru Culés Community Meet & AGM',
    description: 'Join us for our end-of-quarter meetup to discuss upcoming screening venues, fan choreography, and local community charity drives.',
    date: 'August 02, 2026',
    category: 'Community',
    ctaText: 'Read More',
    ctaLink: '/about'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Barça Screening Night — Full House',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/m4e0ttplvvhc3nvl21ss.jpg',
    caption: 'Bengaluru Culés packed together under the lights cheering every pass and goal.',
    date: 'Season 2026'
  },
  {
    id: 'gal-2',
    title: 'Matchday Crowd Celebration',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290437/ldmgsgnpqqplvasextek.jpg',
    caption: 'Blaugrana scarves raised high in Indiranagar as Barça find the back of the net.',
    date: 'Season 2026'
  },
  {
    id: 'gal-3',
    title: 'Betis Matchday Screening',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290436/gxczy5mlndisi3subkyv.jpg',
    caption: 'Chants echoing across the venue during our Real Betis La Liga watch party.',
    date: 'Season 2026'
  },
  {
    id: 'gal-4',
    title: 'Copa del Rey Matchday Atmosphere',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/wftkfgcvmid3qqyrt9hw.jpg',
    caption: 'Electric knockout-night atmosphere with 300+ Bengaluru Culés.',
    date: 'Season 2026'
  },
  {
    id: 'gal-5',
    title: 'Valencia Matchday Watch Party',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290439/qxafzmhnl2n513sfjwoz.jpg',
    caption: 'Pre-match huddle, jerseys on, and Cant del Barça before kickoff.',
    date: 'Season 2026'
  },
  {
    id: 'gal-6',
    title: 'Atlético Madrid Screening Roar',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/kcucfn9dszn85jerhczz.jpg',
    caption: 'Hands in the air after a massive Barça goal in Bengaluru.',
    date: 'Season 2026'
  },
  {
    id: 'gal-7',
    title: 'Culés Together at Koramangala',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/uiu0i1utjr6lpnlxvipl.jpg',
    caption: 'Friends, jerseys, and unmistakable Blaugrana spirit across the room.',
    date: 'Season 2026'
  },
  {
    id: 'gal-8',
    title: 'Full-Time Screening Euphoria',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/bgaabd1rjgknffwrdrd0.jpg',
    caption: 'Celebrating three points together until the final whistle.',
    date: 'Season 2026'
  },
  {
    id: 'gal-9',
    title: 'Big Screen Matchday Setup',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/b6udbrjukviy3uz6dt5j.jpg',
    caption: 'Standing room only as Bengaluru Culés lock in for kickoff.',
    date: 'Season 2026'
  },
  {
    id: 'gal-10',
    title: 'Matchday Flags & Chants',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/lxtxwhn1kohlvhb3oxca.jpg',
    caption: 'Waving the Blaugrana colours loud and proud in Namma Bengaluru.',
    date: 'Season 2026'
  },
  {
    id: 'gal-11',
    title: 'Halftime Banter & Community',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290442/crnzegmqk1m6e4jygypk.jpg',
    caption: 'Breaking down first-half tactics with fellow Bengaluru supporters.',
    date: 'Season 2026'
  },
  {
    id: 'gal-12',
    title: 'Indiranagar Watch Party Crowd',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/anwp49atacomxqvj0csu.jpg',
    caption: 'Hundreds of Culés turning Bengaluru into Spotify Camp Nou.',
    date: 'Season 2026'
  },
  {
    id: 'gal-13',
    title: 'Cup Tie Screening Energy',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/c7cyjp4njgm72k7crnio.jpg',
    caption: 'Tension, chants, and pure passion from kickoff to full time.',
    date: 'Season 2026'
  },
  {
    id: 'gal-14',
    title: 'Post-Match Group Celebration',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/skx4wbmv6byfsuoi7ix9.jpg',
    caption: 'Smiling faces after another unforgettable Barça screening night.',
    date: 'Season 2026'
  },
  {
    id: 'gal-15',
    title: 'La Liga Screening Night',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg',
    caption: 'Chants, claps, and Blaugrana pride filling every corner.',
    date: 'Season 2026'
  },
  {
    id: 'gal-16',
    title: 'Matchday Family Photo',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290445/feereym7z8xlchfkgxid.jpg',
    caption: 'Not just a fan club — a Bengaluru Barça family.',
    date: 'Season 2026'
  },
  {
    id: 'gal-17',
    title: 'Midnight Kickoff Atmosphere',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/y4tebycfhsc7rqfzjwid.jpg',
    caption: 'No matter the kickoff hour, Bengaluru Culés always show up.',
    date: 'Season 2026'
  },
  {
    id: 'gal-18',
    title: 'Goal Reaction Under The Lights',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/sop8nu41t5eaejbvysnb.jpg',
    caption: 'Pure unfiltered joy when the ball hits the back of the net.',
    date: 'Season 2026'
  },
  {
    id: 'gal-19',
    title: 'Supporters Club Watch Party',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/uxvhweiprwy6kb9j1yeo.jpg',
    caption: 'Packed tables and loud chants throughout all 90 minutes.',
    date: 'Season 2026'
  },
  {
    id: 'gal-20',
    title: 'Blaugrana Banner & Crowd',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290448/lm39ey61qkxtpwhm01qa.jpg',
    caption: 'Més Que Un Club alive in the heart of India’s garden city.',
    date: 'Season 2026'
  },
  {
    id: 'gal-21',
    title: 'Screening Night Highlights',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/jpoogrqwqy0ztebhisun.jpg',
    caption: 'Another memorable night with the FCB Bengaluru community.',
    date: 'Season 2026'
  },
  {
    id: 'gal-22',
    title: 'Valencia Screening Roar',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290455/c5aauqrvcsizrdcy6o0z.jpg',
    caption: 'Full-throated support from the first whistle to the last.',
    date: 'Season 2026'
  },
  {
    id: 'gal-23',
    title: 'Culés Matchday Brotherhood',
    category: 'Matchdays',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/the7vibuejfsrrwhmdeg.jpg',
    caption: 'Sharing every high and low together as one club.',
    date: 'Season 2026'
  },
  {
    id: 'gal-24',
    title: 'Visca El Barça • Bengaluru',
    category: 'Screenings',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290463/uoowr6sn3mpxdyyc0q1l.jpg',
    caption: 'Closing out another unforgettable screening night in Bengaluru.',
    date: 'Season 2026'
  }
];

export const INITIAL_CHANTS: Chant[] = [
  {
    id: 'chant-1',
    title: 'Cant del Barça (Official FCB Anthem)',
    catalanLyrics: [
      'Tot el camp és un clam',
      'som la gent blaugrana',
      'Tant se val d’on venim',
      'si del sud o del nord',
      'ara estem d’acord, estem d’acord,',
      'una bandera ens agermana.',
      'Blaugrana al vent, un crit valent',
      'tenim un nom el sap tothom:',
      'Barça, Barça, Baaarça!'
    ],
    englishTranslation: [
      'The whole stadium chants',
      'We are the Blaugrana people',
      'It does not matter where we come from',
      'Whether from the south or the north',
      'Now we are agreed, we are agreed,',
      'One flag unites us in brotherhood.',
      'Blaugrana in the wind, a valiant cry',
      'We have a name known to everyone:',
      'Barça, Barça, Baaarça!'
    ],
    context: 'Sung standing arm-in-arm before every match kickoff and screening start in Bengaluru.'
  },
  {
    id: 'chant-2',
    title: 'Més Que Un Club',
    catalanLyrics: [
      'Oh Barça, el nostre cor,',
      'Orgull de Catalunya,',
      'Des de Barcelona a Bengaluru,',
      'Sempre al teu costat!',
      'Força Barça, Força Barça!'
    ],
    englishTranslation: [
      'Oh Barça, our heart,',
      'Pride of Catalonia,',
      'From Barcelona to Bengaluru,',
      'Always by your side!',
      'Força Barça, Força Barça!'
    ],
    context: 'Echoed during high-intensity match moments when driving the team forward.'
  },
  {
    id: 'chant-3',
    title: 'Blaugrana Bengaluru Chant',
    catalanLyrics: [
      'De Sant Jordi a Garden City,',
      'Sang blaugrana als nostres veins,',
      'Gritem fort a la nit,',
      'Barça és la nostra vida!'
    ],
    englishTranslation: [
      'From Sant Jordi to Garden City,',
      'Blaugrana blood in our veins,',
      'We shout loud into the night,',
      'Barça is our life!'
    ],
    context: 'Created by Bengaluru Culés during local turf tournaments and screenings.'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-01',
    title: '3,000+ Fans Screening for World Cup Final',
    year: '2026 Milestone',
    category: 'Global',
    description: '3,000+ football lovers brought together for the grand final screening in Bengaluru — unmatched atmosphere in the city.',
    trophiesCount: 3000,
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg'
  },
  {
    id: 'ach-02',
    title: '500+ Culés El Clásico Screening',
    year: 'Record Watch Party',
    category: 'Domestic',
    description: '500+ Culés screaming Cant del Barça under one roof — the biggest FC Barcelona watch party in India.',
    trophiesCount: 500,
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290445/feereym7z8xlchfkgxid.jpg'
  },
  {
    id: 'ach-1',
    title: '5 UEFA Champions League Titles',
    year: '1992, 2006, 2009, 2011, 2015',
    category: 'European',
    description: 'From Wembley 1992 Koeman free-kick to Berlin 2015 treble coronation, European football dominance.',
    trophiesCount: 5,
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg'
  },
  {
    id: 'ach-2',
    title: '27 La Liga Championships',
    year: '1929 - Present',
    category: 'Domestic',
    description: 'Decades of domestic mastery defined by possession, style, and iconic victories.',
    trophiesCount: 27
  },
  {
    id: 'ach-3',
    title: '31 Copa del Rey Trophies',
    year: 'King of Cups',
    category: 'Domestic',
    description: 'The undisputed kings of the Spanish cup competition.',
    trophiesCount: 31
  },
  {
    id: 'ach-4',
    title: 'The Historic Sextuple (2009)',
    year: '2009',
    category: 'Legend',
    description: 'The first and only club in Spanish history to win 6 trophies in a single calendar year under Pep Guardiola.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290444/okupylfzfiyrqp5aiwme.jpg'
  },
  {
    id: 'ach-5',
    title: 'La Masia Academy Legacy',
    year: '1979 - Present',
    category: 'La Masia',
    description: 'World-famous youth academy that produced Messi, Xavi, Iniesta, Busquets, Gavi, and Lamine Yamal.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1798290446/sop8nu41t5eaejbvysnb.jpg'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'FCB Bengaluru Scarf',
    price: 799,
    originalPrice: 999,
    description: 'Crafted in official Barça Blaugrana — the deep blue and rich garnet red that defines everything we stand for. Double-layer knit, 160cm × 20cm. Woven "FCB Bengaluru" branding on one end, classic Barça stripes on the reverse. Worn at every screening. Raised at every goal. Tied to every memory.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg',
    images: [
      'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_1_ubozbt.jpg',
      'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571430/Scarf_2_y4gq17.jpg',
      'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_3_cabp5y.jpg',
      'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571429/Scarf_4_qrjsmp.jpg'
    ],
    category: 'Accessories',
    sizes: ['One size (160cm × 20cm)'],
    inStock: true,
    badge: 'OFFICIAL MERCH'
  }
];

export const INITIAL_CORE_MEMBERS: CoreMember[] = [
  {
    id: 'cm-1',
    name: 'Nikhil Dewasi',
    role: 'Founder',
    department: 'Core Team',
    bio: 'Founder of FCB Bengaluru. Instrumental in establishing the supporters club in 2021 and driving official partnerships, brand strategy, and fan community growth across India.',
    imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Lionel Messi',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru',
      twitter: 'https://x.com/fcb_bengaluru'
    }
  },
  {
    id: 'cm-2',
    name: 'Rakshin',
    role: 'Co-Founder',
    department: 'Core Team',
    bio: 'Co-Founder of FCB Bengaluru. Passionate Culé building community foundations, event culture, and fan experiences from the earliest living room screenings.',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Ronaldinho',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru'
    }
  },
  {
    id: 'cm-3',
    name: 'Harroop Singh Gala',
    role: 'CEO',
    department: 'Core Team',
    bio: 'Leads club operations, venue agreements, photo & media collection, and general community relations for all official FCB Bengaluru events.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Xavi Hernández',
    socials: {
      whatsapp: 'https://wa.me/919986899287'
    }
  },
  {
    id: 'cm-4',
    name: 'Aakash Sharma',
    role: 'CMO',
    department: 'Core Team',
    bio: 'Leads marketing, volunteer onboarding, social broadcast channels, and fan acquisition campaigns across Bengaluru and online channels.',
    imageUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Andrés Iniesta',
    socials: {
      whatsapp: 'https://wa.me/919777912631'
    }
  },
  {
    id: 'cm-5',
    name: 'Aryaman Kummamuru',
    role: 'Screening and Membership Head',
    department: 'Core Team',
    bio: 'Heads screening ticketing operations, member tier allocations (Culer & Soci), gate access, and onboarding for 1,500+ Bengaluru Culés.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Sergio Busquets',
    socials: {
      whatsapp: 'https://wa.me/919340923809'
    }
  },
  {
    id: 'cm-6',
    name: 'Anudeep Challa',
    role: 'Financial Advisor & Web Operations',
    department: 'Core Team',
    bio: 'Manages club accounts, financial forecasting, merchandise treasury, and website development operations for FCB Bengaluru.',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Carles Puyol',
    socials: {
      whatsapp: 'https://wa.me/917993866087'
    }
  },
  {
    id: 'cm-7',
    name: 'Ajinkya Gaikar',
    role: 'Content Head',
    department: 'Working Committee',
    bio: 'Oversees matchday editorial previews, social storytelling, chant scripts, and video content for Bengaluru Culés broadcasts.',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Pedri',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru'
    }
  },
  {
    id: 'cm-8',
    name: 'Jolan D’Souza',
    role: 'Graphics Head',
    department: 'Working Committee',
    bio: 'Creates matchday screening posters, merchandise artwork, digital badges, and official visual identity assets for FCB Bengaluru.',
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Lamine Yamal',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru'
    }
  },
  {
    id: 'cm-9',
    name: 'Vineet Raval',
    role: 'Screening Admin',
    department: 'Working Committee',
    bio: 'Coordinates on-ground screening sound systems, entry gates, RSVP lists, and match night logistics at Indiranagar & Koramangala.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571433/Vineet_ewenol.jpg',
    favoritePlayer: 'Marc-André ter Stegen',
    socials: {
      instagram: 'https://www.instagram.com/_vinext_?stkn=ZXlmeHNzN2p6a3N4&utm_source=ig_contact_invite'
    }
  },
  {
    id: 'cm-10',
    name: 'Criston Barboza',
    role: 'Screening Admin',
    department: 'Working Committee',
    bio: 'Screening administrator managing crowd seating, audio-visual display setups, and match night security for 300+ fan gatherings.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571430/Criston_d8e9e2.jpg',
    favoritePlayer: 'Gavi',
    socials: {
      instagram: 'https://www.instagram.com/criston_ab?stkn=MTczYWcxbGJzdndheQ%3D%3D&utm_source=qr'
    }
  },
  {
    id: 'cm-11',
    name: 'Shubham',
    role: 'Screening Admin',
    department: 'Working Committee',
    bio: 'Assists screening operations, ticketing verification, partner venue communications, and member check-ins.',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Robert Lewandowski',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru'
    }
  },
  {
    id: 'cm-12',
    name: 'Sajjad Ali',
    role: 'Screening Admin',
    department: 'Working Committee',
    bio: 'Screening gate marshal, volunteer liaison, and chant coordinator keeping the atmosphere electric during all 90 minutes.',
    imageUrl: 'https://res.cloudinary.com/dy6mwk08r/image/upload/v1792571430/Sajjad_Ali_zkyzip.jpg',
    favoritePlayer: 'Raphinha',
    socials: {
      instagram: 'https://www.instagram.com/sajj__ali?stkn=MWQxZTQxMTZ2bjZ0Mg=='
    }
  },
  {
    id: 'cm-13',
    name: 'Pranav Jhanvar',
    role: 'Content Admin',
    department: 'Working Committee',
    bio: 'Manages live match tweets, screening stories, member highlights, and digital fan engagement for FCB Bengaluru.',
    imageUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Frenkie de Jong',
    socials: {
      twitter: 'https://x.com/fcb_bengaluru'
    }
  },
  {
    id: 'cm-14',
    name: 'Amogh',
    role: 'Football Ops Head',
    department: 'Football & Operations',
    bio: 'Leads FCB Bengaluru weekend turf matches, 7v7 tiki-taka sessions, inter-fan club tournaments, and team roster management.',
    imageUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=600&q=80',
    favoritePlayer: 'Jules Koundé',
    socials: {
      instagram: 'https://www.instagram.com/fcbbengaluru'
    }
  }
];

export const INITIAL_TURF_EVENTS: TurfEvent[] = [
  {
    id: 'tf-1',
    title: 'Weekend Tiki-Taka 7v7 Kickabout',
    date: 'Sunday, Aug 24, 2026',
    time: '7:00 AM - 9:00 AM',
    venue: 'TurfPark Koramangala',
    slotsTotal: 21,
    slotsTaken: 16,
    format: '7v7 (3 Rotation Teams)',
    description: 'Friendly weekend game for all skill levels! Bibs, water, and match video highlights included.'
  },
  {
    id: 'tf-2',
    title: 'Blaugrana Bengaluru Internal Cup 2026',
    date: 'Saturday, Sep 06, 2026',
    time: '4:00 PM - 8:00 PM',
    venue: 'Decathlon Anubhava Turf, Yelahanka',
    slotsTotal: 48,
    slotsTaken: 32,
    format: '5v5 Tournament (8 Teams)',
    description: 'Annual intra-community fan cup. Trophies, medals, and individual awards for top scorer & best playmaker.'
  }
];
