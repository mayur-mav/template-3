const imageCdnPrefix = 'https://media.justflip.in/builder-brand-pages/';
const manaImage = suffix => `${imageCdnPrefix}${suffix.replace(/^\/+/, '')}`;

export const builderData = [
  {
    id: "the-right-life",
    reraId: "PRM/KA/RERA/1251/308/PR/280324/006766",
    title: "The Right Life",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Child-Centric & Sustainable Integrated Mega Township",
    coordinates: { lat: 12.8972, lon: 77.7415 },
    mapsQuery: "The Right Life, Sarjapur - Varthur Road, Bengaluru",
    location: "Sarjapur - Varthur Road, Chikkadevapura, Dommasandra, East Bengaluru",
    searchLocation: "sarjapur varthur road dommasandra chikkadevapura east bengaluru",
    price: "₹ 1.40 Cr*",
    mainImg: manaImage('mana/the-right-life/thumbnail.webp'),
    gallery: [
      manaImage('mana/the-right-life/gallery/exterior-view.webp'),
      manaImage('mana/the-right-life/gallery/interior-view.webp'),
      manaImage('mana/the-right-life/gallery/amenities-1.webp'),
    ],
    overview: "The Right Life (Mana Skanda The Right Life) is a 100+ acre child-centric mega township co-developed by Mana Projects and Skanda Group on Sarjapur-Varthur Main Road, East Bengaluru. Designed with over 84% open green space, the development is divided into themed provinces (including Lake Province, Sports Province, and Forest Province) offering 2, 3, 3.5, and 4 BHK high-rise residences along with sky homes and world-class integrated amenities.",
    highlights: [
      "Bengaluru's largest child-centric township is on Sarjapur- Varthur Road",
      "20+ World-class lifestyle amenities",
      "Closely located to State Highway 35",
      "Lake-side lifestyle, next to pristine lake",
      "Biophilic landscape design",
      "A central roundabout area to provide a feeling of vastness",
      "Own your dream home with just 15% booking amount"
    ],
    specs: {
      possession: "December 2035",
      landArea: "100.00 Acres",
      config: "2, 3, 3.5 & 4 BHK Apartments & Sky Homes",
    },
    floorPlans: [
      {
        type: "2 BHK",
        sba: "1,249 Sq. Ft.",
        carpet: "",
        price: "₹ 1.40 Cr*",
        img: manaImage('mana/the-right-life/floor-plans/plan-1.webp'),
      },
      {
        type: "3 BHK",
        sba: "1,539 Sq. Ft.",
        carpet: "",
        price: "₹ 1.90 Cr*",
        img: manaImage('mana/the-right-life/floor-plans/plan-2.webp'),
      },
      {
        type: "3.5 BHK",
        sba: "2,067 Sq. Ft.",
        carpet: "",
        price: "₹ 2.47 Cr*",
        img: manaImage('mana/the-right-life/floor-plans/plan-3.webp'),
      },
      {
        type: "4 BHK",
        sba: "2,686 Sq. Ft.",
        carpet: "",
        price: "₹ 2.93 Cr*",
        img: manaImage('mana/the-right-life/floor-plans/plan-4.webp'),
      },
    ],
    amenities: [
      {
        name: "Mega Clubhouse (3.5 Lakh Sq. Ft.)",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Half Olympic Swimming Pool",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Gymnasium & Fitness Studio",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "BWF Badminton Courts",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Sports Courts & Football Pitch",
        icon: "fa-solid fa-basketball",
      },
      {
        name: "Child-Centric Play & Learning Zones",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Amphitheater",
        icon: "fa-solid fa-masks-theater",
      },
      {
        name: "Yoga & Meditation Deck",
        icon: "fa-solid fa-spa",
      },
      {
        name: "Landscaped Themed Gardens & Lake Zone",
        icon: "fa-solid fa-tree",
      },
    ],
    connectivity: [
      {
        label: "Inventure Academy",
        destination: "Inventure Academy, Bengaluru, Karnataka",
        coordinates: { lat: 12.8956, lon: 77.744 },
        distance: "0.4 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Greenwood High International School",
        destination: "Greenwood High International School, Bengaluru, Karnataka",
        distance: "2.0 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Upcoming Dommasandra Metro Station",
        destination: "Upcoming Dommasandra Metro Station, Bengaluru, Karnataka",
        distance: "0.8 km",
        icon: "fa-solid fa-train-subway",
      },
      {
        label: "Sri Lakshmi Multi Speciality Hospital",
        destination: "Sri Lakshmi Multi Speciality Hospital, Bengaluru, Karnataka",
        distance: "2.1 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "Carmelaram Railway Station",
        destination: "Carmelaram Railway Station, Bengaluru, Karnataka",
        coordinates: { lat: 12.9073, lon: 77.7057 },
        distance: "4.0 km",
        icon: "fa-solid fa-train",
      },
      {
        label: "Wipro Corporate Office / Sarjapur IT Hub",
        destination: "Wipro Corporate Office / Sarjapur IT Hub, Bengaluru, Karnataka",
        coordinates: { lat: 12.9136, lon: 77.6856 },
        distance: "6.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Kempegowda International Airport",
        destination: "Kempegowda International Airport, Bengaluru, Karnataka",
        coordinates: { lat: 13.1976, lon: 77.7075 },
        distance: "42.0 km",
        icon: "fa-solid fa-plane",
      },
    ],
  },
  {
    id: "mana-vista",
    reraId: "PRM/KA/RERA/1251/308/PR/150325/007585",
    title: "Mana Vista",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Lakeview Park-Centric Residential Enclave",
    coordinates: { lat: 12.8767, lon: 77.6991 },
    mapsQuery: "Mana Vista, Gattahalli, Bengaluru",
    location: "Gattahalli, Off Sarjapur Road, South-East Bengaluru",
    searchLocation: "gattahalli sarjapur road electronic city south east bengaluru",
    price: "₹ 1.45 Cr*",
    mainImg: manaImage('mana/mana-vista/thumbnail.webp'),
    gallery: [
      manaImage('mana/mana-vista/gallery/exterior-view.webp'),
      manaImage('mana/mana-vista/gallery/interior-view.webp'),
      manaImage('mana/mana-vista/gallery/amenities-1.webp'),
    ],
    overview: "Mana Vista is a high-rise residential project by Mana Projects located at Gattahalli, off Sarjapur Road, South-East Bengaluru. Set on a 5.5 to 6-acre land parcel featuring 3 high-rise towers (2B + G + 14 floors) and 440+ units, the development offers 2, 2.5, and 3 BHK homes designed around 80% open green space and panoramic 180-degree lake views.",
    highlights: [
      "Breathtaking 180-degree panoramic lake views",
      "Low-density living with 440 units spread across 6 acres",
      "Terrace infinity pool and clubhouse with tiered greenery",
      "Walking distance to Anandi International and Prakriya schools",
      "Dedicated Paw Park for pet-friendly living",
      "Pickleball court and cricket practice nets for sports enthusiasts",
      "Just 5 km from the Metro Yellow Line at Hosa Road"
    ],
    specs: {
      possession: "December 2030",
      landArea: "6 Acres",
      config: "2, 2.5 & 3 BHK Apartments",
    },
    floorPlans: [
      {
        type: "3 BHK",
        sba: "1,357 Sq. Ft.",
        carpet: "",
        price: "₹ 1.45 Cr*",
        img: manaImage('mana/mana-vista/floor-plans/plan-1.webp'),
      },
    ],
    amenities: [
      {
        name: "3-Floor Clubhouse (12,000 sq ft)",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Gymnasium",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Swimming Pool & Lakeview Deck",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Outdoor Sports Arena",
        icon: "fa-solid fa-basketball",
      },
      {
        name: "Pickleball Court",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Reflexology Path & Sensory Gardens",
        icon: "fa-solid fa-spa",
      },
      {
        name: "Jogging & Walking Trails",
        icon: "fa-solid fa-person-running",
      },
      {
        name: "Kids Play Area & Tot-Lot",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Pet Park",
        icon: "fa-solid fa-dog",
      },
    ],
    connectivity: [
      {
        label: "National Public School (NPS)",
        destination: "National Public School (NPS), Bengaluru, Karnataka",
        distance: "2.8 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Wipro Corporate Office",
        destination: "Wipro Corporate Office, Bengaluru, Karnataka",
        coordinates: { lat: 12.9136, lon: 77.6856 },
        distance: "5.7 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "RGA Tech Park",
        destination: "RGA Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9015, lon: 77.705 },
        distance: "5.8 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Carmelaram Railway Station",
        destination: "Carmelaram Railway Station, Bengaluru, Karnataka",
        coordinates: { lat: 12.9073, lon: 77.7057 },
        distance: "6.0 km",
        icon: "fa-solid fa-train",
      },
      {
        label: "Cloudnine Hospital",
        destination: "Cloudnine Hospital, Bengaluru, Karnataka",
        distance: "6.3 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "PES University Electronic City",
        destination: "PES University Electronic City, Bengaluru, Karnataka",
        distance: "6.4 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "RMZ Ecoworld / Outer Ring Road",
        destination: "RMZ Ecoworld / Outer Ring Road, Bengaluru, Karnataka",
        coordinates: { lat: 12.9298, lon: 77.6846 },
        distance: "7.3 km",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "Kempegowda International Airport",
        destination: "Kempegowda International Airport, Bengaluru, Karnataka",
        coordinates: { lat: 13.1976, lon: 77.7075 },
        distance: "45.0 km",
        icon: "fa-solid fa-plane",
      },
    ],
  },
  {
    id: "mana-cresta",
    reraId: "PRM/KA/RERA/1251/446/PR/161224/007303",
    title: "Mana Cresta",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Nature-Inspired Contemporary High-Rise Living",
    coordinates: { lat: 12.8891, lon: 77.6935 },
    mapsQuery: "Mana Cresta, Chikkanayakanahalli, Bengaluru",
    location: "Chikkanayakanahalli, Off Sarjapur Road, South-East Bengaluru",
    searchLocation: "chikkanayakanahalli doddakannelli sarjapur road south east bengaluru",
    price: "₹ 1.64 Cr*",
    mainImg: manaImage('mana/mana-cresta/thumbnail.webp'),
    gallery: [
      manaImage('mana/mana-cresta/gallery/exterior-view.webp'),
      manaImage('mana/mana-cresta/gallery/interior-view.webp'),
      manaImage('mana/mana-cresta/gallery/amenities-1.webp'),
    ],
    overview: "Mana Cresta is a premium residential development by Mana Projects located at Chikkanayakanahalli, off Sarjapur Road in South-East Bengaluru. Spread across 2.45 acres, the project consists of 4 high-rise towers (B + G + 7/8 floors) offering 180 residences in 2.5 and 3 BHK configurations designed with curvilinear architecture, zero-dead-space floor plans, and landscaped balconies.",
    highlights: [
      "Nature-inspired design with landscaped balconies",
      "Square-shaped floor plans, with no dead space",
      "Only 6 flats per floor",
      "EV charging station and tree court",
      "Feature wall with lawn and tree planters",
      "An excerpt of green hub",
      "Unobstructed sunrise and sunset views"
    ],
    specs: {
      possession: "December 2028",
      landArea: "2.45 Acres",
      config: "2.5 & 3 BHK Apartments",
    },
    floorPlans: [
      {
        type: "3 BHK Comfort",
        sba: "1,467 Sq. Ft.",
        carpet: "",
        price: "₹ 1.54 Cr*",
        img: manaImage('mana/mana-cresta/floor-plans/plan-1.webp'),
      },
      {
        type: "3 BHK Large",
        sba: "1,619 Sq. Ft.",
        carpet: "",
        price: "₹ 1.70 Cr*",
        img: manaImage('mana/mana-cresta/floor-plans/plan-2.webp'),
      },
      {
        type: "3 BHK Grandeur",
        sba: "1,703 Sq. Ft.",
        carpet: "",
        price: "₹ 1.79 Cr*",
        img: manaImage('mana/mana-cresta/floor-plans/plan-3.webp'),
      },
    ],
    amenities: [
      {
        name: "Gymnasium & Open Gym",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Clubhouse",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Swimming Pool",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Indoor Games Zone",
        icon: "fa-solid fa-gamepad",
      },
      {
        name: "Outdoor Basketball Court",
        icon: "fa-solid fa-basketball",
      },
      {
        name: "Children's Play Area",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "EV Charging Station",
        icon: "fa-solid fa-charging-station",
      },
      {
        name: "Open Theatre & Social Pods",
        icon: "fa-solid fa-masks-theater",
      },
      {
        name: "Tree Plaza & Landscaped Gardens",
        icon: "fa-solid fa-tree",
      },
    ],
    connectivity: [
      {
        label: "Primus Public School",
        destination: "Primus Public School, Bengaluru, Karnataka",
        coordinates: { lat: 12.8885, lon: 77.6968 },
        distance: "0.5 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "NPS East School",
        destination: "NPS East School, Bengaluru, Karnataka",
        coordinates: { lat: 12.9002, lon: 77.6942 },
        distance: "0.9 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Sarjapur Main Road",
        destination: "Sarjapur Main Road, Bengaluru, Karnataka",
        distance: "1.5 km",
        icon: "fa-solid fa-route",
      },
      {
        label: "RGA Tech Park",
        destination: "RGA Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9015, lon: 77.705 },
        distance: "3.9 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Belenus Champion Hospital",
        destination: "Belenus Champion Hospital, Bengaluru, Karnataka",
        distance: "4.1 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "Wipro Corporate Office",
        destination: "Wipro Corporate Office, Bengaluru, Karnataka",
        coordinates: { lat: 12.9136, lon: 77.6856 },
        distance: "5.3 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Manipal Hospital Sarjapur Road",
        destination: "Manipal Hospital Sarjapur Road, Bengaluru, Karnataka",
        distance: "5.3 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "Electronic City Phase 1",
        destination: "Electronic City Phase 1, Bengaluru, Karnataka",
        coordinates: { lat: 12.8464, lon: 77.6691 },
        distance: "5.5 km",
        icon: "fa-solid fa-location-dot",
      },
    ],
  },
  {
    id: "mana-dale",
    reraId: "PRM/KA/RERA/1251/446/PR/091123/006409",
    title: "Mana Dale",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Tropical Nature-Inspired High-Rise Community",
    coordinates: { lat: 12.887, lon: 77.7069 },
    mapsQuery: "Mana Dale, Kodathi, Bengaluru",
    location: "Kodathi, Sarjapur Road, East Bengaluru",
    searchLocation: "kodathi sarjapur road east bengaluru",
    price: "₹ 1.75 Cr*",
    mainImg: manaImage('mana/mana-dale/thumbnail.webp'),
    gallery: [
      manaImage('mana/mana-dale/gallery/exterior-view.webp'),
      manaImage('mana/mana-dale/gallery/interior-view.webp'),
      manaImage('mana/mana-dale/gallery/amenities-1.webp'),
    ],
    overview: "Mana Dale is a luxury residential development by Mana Projects situated in Kodathi, off Sarjapur Road, East Bengaluru. Spread across 6.97 acres with 75% open spaces, the project features 6 high-rise towers (3B + G + 28 floors) and 680 units offering 3 and 4 BHK residences designed around 300+ mature trees, century-old orchards, and a massive 55,000 sq. ft. clubhouse.",
    highlights: [
      "Tropicale paradise themed apartments nestled in the heart of the city",
      "Extensive landscaped gardens and 75% open spaces",
      "Largest clubhouse in the vicinity of 55000 sqft with 45 plus amenities",
      "Just 4 units per floor for more privacy",
      "Outdoor working pods surrounded by the sights and sounds of nature",
      "Designed considering sun and wind path",
      "Construction using Mivan Technology"
    ],
    specs: {
      possession: "December 2032",
      landArea: "6.85 Acres",
      config: "3 & 4 BHK Apartments",
    },
    floorPlans: [
      {
        type: "3 BHK",
        sba: "1,590 - 1,786 Sq. Ft.",
        carpet: "",
        price: "₹ 1.75 Cr*",
        img: manaImage('mana/mana-dale/floor-plans/plan-1.webp'),
      },
      {
        type: "4 BHK",
        sba: "2,145 Sq. Ft.",
        carpet: "",
        price: "₹ 2.38 Cr*",
        img: manaImage('mana/mana-dale/floor-plans/plan-2.webp'),
      },
    ],
    amenities: [
      {
        name: "Grand Clubhouse (55,000 sq ft)",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Gymnasium & Outdoor Gym",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Swimming Pool & Skywalk",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Badminton Court",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Cricket Net Practice",
        icon: "fa-solid fa-baseball-bat-ball",
      },
      {
        name: "Tennis Court",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Sensory Garden & Hammock Garden",
        icon: "fa-solid fa-tree",
      },
      {
        name: "Children's Play Area",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Pet Park",
        icon: "fa-solid fa-dog",
      },
      {
        name: "Amphitheater",
        icon: "fa-solid fa-masks-theater",
      },
    ],
    connectivity: [
      {
        label: "Vidya Siri College of Pharmacy",
        destination: "Vidya Siri College of Pharmacy, Bengaluru, Karnataka",
        distance: "1.2 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Primus Public School",
        destination: "Primus Public School, Bengaluru, Karnataka",
        coordinates: { lat: 12.8885, lon: 77.6968 },
        distance: "2.0 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Ambalipura - Sarjapur Road Junction",
        destination: "Ambalipura - Sarjapur Road Junction, Bengaluru, Karnataka",
        distance: "3.5 km",
        icon: "fa-solid fa-route",
      },
      {
        label: "Decathlon Sarjapur",
        destination: "Decathlon Sarjapur, Bengaluru, Karnataka",
        coordinates: { lat: 12.9012, lon: 77.7073 },
        distance: "4.2 km",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "D-Mart Sarjapur",
        destination: "D-Mart Sarjapur, Bengaluru, Karnataka",
        distance: "4.3 km",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "Wipro Corporate Office",
        destination: "Wipro Corporate Office, Bengaluru, Karnataka",
        coordinates: { lat: 12.9136, lon: 77.6856 },
        distance: "5.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Delhi Public School, Bangalore East",
        destination: "Delhi Public School, Bangalore East, Bengaluru, Karnataka",
        coordinates: { lat: 12.8853, lon: 77.7237 },
        distance: "6.0 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Kempegowda International Airport",
        destination: "Kempegowda International Airport, Bengaluru, Karnataka",
        coordinates: { lat: 13.1976, lon: 77.7075 },
        distance: "46.0 km",
        icon: "fa-solid fa-plane",
      },
    ],
  },
  {
    id: "mana-verdant-terraces",
    reraId: "PRM/KA/RERA/1251/446/PR/041225/008303",
    title: "Mana Verdant Terraces",
    badge: "New Launch",
    category: "new-launch",
    theme: "Vertical Landscape & Stepped Terrace Luxury Residences",
    coordinates: { lat: 12.9115, lon: 77.6934 },
    mapsQuery: "Mana Verdant Terraces, Sarjapur Road, Bengaluru",
    location: "Sarjapur Road, Doddakannelli, South-East Bengaluru",
    searchLocation: "doddakannelli sarjapur road orr tech corridor south east bengaluru",
    price: "₹ 2.52 Cr*",
    mainImg: manaImage('mana/mana-verdant-terraces/thumbnail.webp'),
    gallery: [
      manaImage('mana/mana-verdant-terraces/gallery/exterior-view.webp'),
      manaImage('mana/mana-verdant-terraces/gallery/interior-view.webp'),
      manaImage('mana/mana-verdant-terraces/gallery/amenities-1.webp'),
    ],
    overview: "Mana Verdant Terraces is a ultra-luxury residential development by Mana Projects located off Sarjapur Road in Doddakannelli, South-East Bengaluru. Spread across 8.7 acres with 2 high-rise towers (2B + G + 19 floors) and 318 exclusive residences, the project features expansive 3 BHK format homes designed with signature stepped terraces, vertical landscaping, and 70+ lifestyle amenities.",
    highlights: [
      "Privacy-focused homes with no common walls and extra-large vastu balconies",
      "Strategically located within 7 minutes of RMZ Ecospace and major tech hubs",
      "Unique lifestyle features including stargazing telescopes and butterfly garden",
      "Expansive 5-level clubhouse with mini-theatre, guest suites, and workspace",
      "Green Spires with lush terraces, verandahs, shade and natural ventilation",
      "Enjoy a 2-year payment holiday on your property purchase",
      "Flexible payment plan: 50% now, 50% near possession"
    ],
    specs: {
      possession: "December 2031",
      landArea: "8.70 Acres",
      config: "3 BHK Luxury Apartments",
    },
    floorPlans: [
      {
        type: "3 BHK",
        sba: "1,910 - 2,836 Sq. Ft.",
        carpet: "",
        price: "₹ 2.52 Cr*",
        img: manaImage('mana/mana-verdant-terraces/floor-plans/plan-1.webp'),
      },
    ],
    amenities: [
      {
        name: "Grand Clubhouse (36,000 sq ft)",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Infinity Edge Swimming Pool",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Gymnasium & Outdoor Fitness Arena",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Cricket Pitch & Sports Courts",
        icon: "fa-solid fa-baseball-bat-ball",
      },
      {
        name: "Indoor Games Zone",
        icon: "fa-solid fa-gamepad",
      },
      {
        name: "Yoga Lawn & Meditation Pods",
        icon: "fa-solid fa-spa",
      },
      {
        name: "Children's Play Area",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Pet Park & Walking Trails",
        icon: "fa-solid fa-dog",
      },
      {
        name: "Exclusive Temple Zone",
        icon: "fa-solid fa-place-of-worship",
      },
    ],
    connectivity: [
      {
        label: "RGA Tech Park",
        destination: "RGA Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9015, lon: 77.705 },
        distance: "1.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Wipro SEZ HQ",
        destination: "Wipro SEZ HQ, Bengaluru, Karnataka",
        coordinates: { lat: 12.8968, lon: 77.7124 },
        distance: "2.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Decathlon Sarjapur",
        destination: "Decathlon Sarjapur, Bengaluru, Karnataka",
        coordinates: { lat: 12.9012, lon: 77.7073 },
        distance: "1.8 km",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "National Public School (NPS)",
        destination: "National Public School (NPS), Bengaluru, Karnataka",
        distance: "3.5 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "RMZ Ecoworld / Outer Ring Road",
        destination: "RMZ Ecoworld / Outer Ring Road, Bengaluru, Karnataka",
        coordinates: { lat: 12.9298, lon: 77.6846 },
        distance: "3.8 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Sakra World Hospital",
        destination: "Sakra World Hospital, Bengaluru, Karnataka",
        distance: "4.0 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "Prestige Tech Park",
        destination: "Prestige Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9423, lon: 77.6936 },
        distance: "4.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Kempegowda International Airport",
        destination: "Kempegowda International Airport, Bengaluru, Karnataka",
        coordinates: { lat: 13.1976, lon: 77.7075 },
        distance: "45.0 km",
        icon: "fa-solid fa-plane",
      },
    ],
  },
  {
    id: "daintree-by-mana",
    reraId: "PRM/KA/RERA/1251/308/PR/200924/007052",
    title: "Daintree by Mana",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Climate-Responsive Luxury Villa Community",
    coordinates: { lat: 12.8714, lon: 77.7814 },
    mapsQuery: "Daintree by Mana, V Kallahalli, Bengaluru",
    location: "V Kallahalli, Sarjapur, South-East Bengaluru",
    searchLocation: "v kallahalli sarjapur road south east bengaluru",
    price: "₹ 3.50 Cr*",
    mainImg: manaImage('mana/daintree-by-mana/thumbnail.webp'),
    gallery: [
      manaImage('mana/daintree-by-mana/gallery/exterior-view.webp'),
      manaImage('mana/daintree-by-mana/gallery/interior-view.webp'),
      manaImage('mana/daintree-by-mana/gallery/amenities-1.webp'),
    ],
    overview: "Daintree by Mana is a luxury villa enclave by Mana Projects located at V Kallahalli, off Sarjapur Road in South-East Bengaluru. Spread across 10.5 acres, the project features 116 climate-engineered triplex villas designed around natural sun paths, wind movement, double-height courtyards, and zero-energy rainwater harvesting.",
    highlights: [
      "Walkways with river-finish stone offer acupressure benefits",
      "70% water reduction with 7 Kiloliters per Day rainwater tank for 30 days",
      "Turbo ventilators for natural cooling and insulation tiles for warmth",
      "Villas offer 50% more open spaces than typical homes",
      "Harnesses sun, wind, rain for sustainable, comfortable living",
      "Vastu-compliant villas with ceilings 2-3x average height",
      "Comprehensive amenities: Tennis, Cricket, Golf, Yoga, Pet Corner"
    ],
    specs: {
      possession: "February 2027",
      landArea: "10.50 Acres",
      config: "4 BHK Triplex Villas",
    },
    floorPlans: [
      {
        type: "4 BHK Villa",
        sba: "2,729 - 3,274 Sq. Ft.",
        carpet: "",
        price: "₹ 3.50 Cr*",
        img: manaImage('mana/daintree-by-mana/floor-plans/plan-1.webp'),
      },
    ],
    amenities: [
      {
        name: "Grand Clubhouse",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Swimming Pool",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Gymnasium",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Golf Putting Green",
        icon: "fa-solid fa-golf-ball-tee",
      },
      {
        name: "Tennis & Sports Courts",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Cricket Nets",
        icon: "fa-solid fa-baseball-bat-ball",
      },
      {
        name: "Yoga & Activity Zone",
        icon: "fa-solid fa-spa",
      },
      {
        name: "Children's Play Area",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Pet Park",
        icon: "fa-solid fa-dog",
      },
      {
        name: "Jogging & Acupressure Trail",
        icon: "fa-solid fa-person-running",
      },
    ],
    connectivity: [
      {
        label: "International School of Management Excellence (ISME)",
        destination: "International School of Management Excellence (ISME), Bengaluru, Karnataka",
        coordinates: { lat: 12.8796, lon: 77.7597 },
        distance: "2.5 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Sri Ram Public School",
        destination: "Sri Ram Public School, Bengaluru, Karnataka",
        coordinates: { lat: 12.8653, lon: 77.7872 },
        distance: "3.9 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Spandana Hospital",
        destination: "Spandana Hospital, Bengaluru, Karnataka",
        distance: "4.2 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "D-Mart Sarjapura",
        destination: "D-Mart Sarjapura, Bengaluru, Karnataka",
        distance: "4.3 km",
        icon: "fa-solid fa-location-dot",
      },
      {
        label: "Wipro SEZ HQ",
        destination: "Wipro SEZ HQ, Bengaluru, Karnataka",
        coordinates: { lat: 12.8968, lon: 77.7124 },
        distance: "8.6 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "RGA Tech Park",
        destination: "RGA Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9015, lon: 77.705 },
        distance: "10.0 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "RMZ Ecospace / Outer Ring Road",
        destination: "RMZ Ecospace / Outer Ring Road, Bengaluru, Karnataka",
        coordinates: { lat: 12.9241, lon: 77.6811 },
        distance: "15.0 km",
        icon: "fa-solid fa-briefcase",
      },
    ],
  },
  {
    id: "mana-jardin-neo",
    reraId: "PRM/KA/RERA/1251/446/PR/181223/006500",
    title: "Mana Jardin Neo",
    badge: "Ongoing",
    category: "ongoing",
    theme: "Low-Density Biophilic Sky Residences & Ultra-Luxury Penthouses",
    coordinates: { lat: 12.8949, lon: 77.7083 },
    mapsQuery: "Mana Jardin Neo, Chikkakannalli, Bengaluru",
    location: "Chikkakannalli, Sarjapur Main Road, South-East Bengaluru",
    searchLocation: "chikkakannalli sarjapur main road outer ring road south east bengaluru",
    price: "₹ 4.4 Cr*",
    mainImg: manaImage('mana/mana-jardin-neo/thumbnail.webp'),
    gallery: [
      manaImage('mana/mana-jardin-neo/gallery/exterior-view.webp'),
      manaImage('mana/mana-jardin-neo/gallery/interior-view.webp'),
      manaImage('mana/mana-jardin-neo/gallery/amenities-1.webp'),
    ],
    overview: "Mana Jardin Neo is an ultra-luxury, low-density sky residence enclave by Mana Projects, strategically located on Sarjapur Main Road, Chikkakannalli, South-East Bengaluru. Set across 2.36 acres with over 85% open green spaces, the development comprises 2 high-rise towers (2B + G + 21 floors) housing just 82–83 exclusive residences, offering 3 BHK, 4 BHK, and signature 4 & 5 BHK duplex penthouses with 270-degree panoramic views and private stepped terraces.",
    highlights: [
      "Privacy-focused design with zero common walls between units",
      "Private stepped terraces and expansive balconies up to 653 sq. ft.",
      "Exclusive Krishna Temple located within the residential community",
      "Expansive 5-level clubhouse featuring a rooftop swimming pool",
      "Professional sports zones for pickleball, archery, and squash",
      "Strategic proximity to major IT hubs like Wipro SEZ and RMZ Ecoworld",
      "Unique biophilic retention pond and community orchard"
    ],
    specs: {
      possession: "December 2032",
      landArea: "2.37 Acres",
      config: "3, 4 & 5 BHK Duplex Penthouses",
    },
    floorPlans: [
      {
        type: "3 BHK Luxury",
        sba: "2,764 Sq. Ft.",
        carpet: "",
        price: "₹ 3.43 Cr*",
        img: manaImage('mana/mana-jardin-neo/floor-plans/plan-1.webp'),
      },
      {
        type: "4 BHK",
        sba: "3,384 Sq. Ft.",
        carpet: "",
        price: "₹ 4.20 Cr*",
        img: manaImage('mana/mana-jardin-neo/floor-plans/plan-2.webp'),
      },
      {
        type: "4 BHK Penthouse (Duplex)",
        sba: "5,544–5,697 Sq. Ft.",
        carpet: "",
        price: "₹ 7.28 Cr*",
        img: manaImage('mana/mana-jardin-neo/floor-plans/plan-3.webp'),
      },
      {
        type: "5 BHK Penthouse (Duplex)",
        sba: "6,517–7,162 Sq. Ft.",
        carpet: "",
        price: "₹ 7.93 Cr*",
        img: manaImage('mana/mana-jardin-neo/floor-plans/plan-4.webp'),
      },
    ],
    amenities: [
      {
        name: "5-Level Signature Clubhouse",
        icon: "fa-solid fa-building-user",
      },
      {
        name: "Rooftop & Infinity Swimming Pool",
        icon: "fa-solid fa-person-swimming",
      },
      {
        name: "Gymnasium & Outdoor Gym",
        icon: "fa-solid fa-dumbbell",
      },
      {
        name: "Pickleball & Squash Courts",
        icon: "fa-solid fa-table-tennis-paddle-ball",
      },
      {
        name: "Tennis & Volleyball Courts",
        icon: "fa-solid fa-volleyball",
      },
      {
        name: "Sky Deck & Outdoor Working Pods",
        icon: "fa-solid fa-laptop",
      },
      {
        name: "Biophilic Retention Pond & Community Orchard",
        icon: "fa-solid fa-tree",
      },
      {
        name: "Children's Play Area",
        icon: "fa-solid fa-child-reaching",
      },
      {
        name: "Private Temple Zone",
        icon: "fa-solid fa-place-of-worship",
      },
    ],
    connectivity: [
      {
        label: "Harvest International School",
        destination: "Harvest International School, Bengaluru, Karnataka",
        coordinates: { lat: 12.8843, lon: 77.71 },
        distance: "1.5 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Belenus Champion Hospital",
        destination: "Belenus Champion Hospital, Bengaluru, Karnataka",
        distance: "1.6 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "CMR Gandhi Public School",
        destination: "CMR Gandhi Public School, Bengaluru, Karnataka",
        distance: "1.9 km",
        icon: "fa-solid fa-school",
      },
      {
        label: "Wipro Corporate Office / SEZ",
        destination: "Wipro Corporate Office / SEZ, Bengaluru, Karnataka",
        coordinates: { lat: 12.9136, lon: 77.6856 },
        distance: "2.0 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "RGA Tech Park",
        destination: "RGA Tech Park, Bengaluru, Karnataka",
        coordinates: { lat: 12.9015, lon: 77.705 },
        distance: "2.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Intel / Outer Ring Road Hub",
        destination: "Intel / Outer Ring Road Hub, Bengaluru, Karnataka",
        coordinates: { lat: 12.926, lon: 77.6845 },
        distance: "3.5 km",
        icon: "fa-solid fa-briefcase",
      },
      {
        label: "Karmelaram Railway Station",
        destination: "Karmelaram Railway Station, Bengaluru, Karnataka",
        distance: "4.0 km",
        icon: "fa-solid fa-train",
      },
      {
        label: "Cloudnine Hospital",
        destination: "Cloudnine Hospital, Bengaluru, Karnataka",
        distance: "5.5 km",
        icon: "fa-solid fa-hospital",
      },
      {
        label: "Kempegowda International Airport",
        destination: "Kempegowda International Airport, Bengaluru, Karnataka",
        coordinates: { lat: 13.1976, lon: 77.7075 },
        distance: "45.0 km",
        icon: "fa-solid fa-plane",
      },
    ],
  },
];

export const builderFaq = [
  {
    question: "How many projects has MANA delivered?",
    answer: "MANA Projects has built a large portfolio across more than 26 years, with 30+ projects and 38+ million square feet of development by 2026. The current portfolio covers premium apartments, villas and integrated townships. This delivery record places MANA Projects among the top builders in Bangalore.",
  },
  {
    question: "How old is MANA Projects in real estate development?",
    answer: "MANA Projects was established in 2000 and has more than 26 years of experience in real estate development. The company marked a Silver Jubilee in 2025, completing 25 years of work in the sector. This length of operation is one of the reasons MANA Builders is recognised as an established name across the Bengaluru property market.",
  },
  {
    question: "How is MANA Projects different from other real estate developers?",
    answer: "MANA Projects follows a nature-first design approach, integrating greenery, sustainability and thoughtful architecture into each home. Guided by the “Live Brilliantly” philosophy, this real estate company pairs precise engineering with natural surroundings to build communities focused on quality and everyday wellbeing.",
  },
  {
    question: "How many apartments have been sold by MANA Projects to date?",
    answer: "MANA Projects has delivered homes to more than 15,000 families in Bengaluru, a figure reached alongside 38+ million square feet of completed development. This scale reflects customer trust built over two decades and is one of the reasons MANA Projects remains a considered choice for homebuyers across the city.",
  },
  {
    question: "Are there any ongoing offers at MANA Projects?",
    answer: "Offers and pricing differ by project and change from time to time. For accurate, current details on any available offers, enquire through the website or speak with the sales team. For MANA Projects developments, reach out at +917676555000. For The Right Life by MANA Skanda, contact +9108071175000, since project-specific teams can share the most current information for your chosen home.",
  },
  {
    question: "What time can I go for site visits at MANA Projects?",
    answer: "Site visits can be booked through the “Book a Site Visit” option on the MANA Projects website, where you choose a preferred date and time. The team then confirms your slot and arranges the visit. This lets you view the project at a time that suits your schedule.",
  },
  {
    question: "Does MANA Projects provide construction updates to homebuyers?",
    answer: "Yes. MANA Projects shares progress with homebuyers throughout the construction period, publishing project updates and previews in the Mana Magazine (Manazine) as well as across its social media platforms. For detailed, unit-specific updates, homeowners can contact the team directly and receive the latest status on their chosen home.",
  },
  {
    question: "What awards and recognitions has MANA Projects received?",
    answer: "MANA Projects has received notable industry recognition, including Best Realty Brand at the ET Edge Awards and Asia Pacific Property Awards for landscape architecture at MANA Verdant Terraces and MANA Dale, with MANA Foresta recognised as India’s vertical forest tower. The Right Life has also won multiple accolades, including Asia Pacific Property Awards and Indian Green Building Council honours, rising MANA Projects’ credibility among Bangalore’s top builders.",
  },
  {
    question: "What is The Right Life by MANA Skanda?",
    answer: "The Right Life is a 100-acre child-centric township on Whitefield-Sarjapur Road, developed by MANA Skanda. It offers 2, 3, 3.5, and 4 BHK residences with 84% open space, designed for family living. The township is thoughtfully divided into distinct precincts, including Sports Province, Lake Province, Forest Province, Lagoon Province, and The Solitaire, each offering a unique lifestyle experience within the larger community. Launched in 2024, the township marks a move by MANA Projects into large-scale, integrated community development, with over 1,500 apartments sold as of June 2026.",
  },
  {
    question: "Are there any properties by MANA Projects under construction?",
    answer: "Yes. MANA Projects has several residential developments underway across Bengaluru, mainly along the Sarjapur Road corridor, spanning apartments, integrated townships, penthouses and villas. Current projects include MANA Verdant Terraces, Mana Dale, Mana Cresta, MANA Vista, MANA Jardin Neo, and The Right Life by Mana Skanda. The projects page lists under-construction real estate options in Bangalore with full details.",
  },
];

export const builderName = "MANA";

export const popularLocations = [
  "Sarjapur Road",
  "Doddakannelli",
  "Gattahalli",
];
