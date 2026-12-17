/**
 * Central site configuration.
 * Keep ALL contact placeholders, logo path, photos, and form routing here.
 */
export function assetUrl(path) {
  if (!path || /^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}

export const siteConfig = {
  // Client's official globe-and-people emblem (transparent dark & light variants)
  logoUrl: assetUrl('/assets/bhoomi-emblem-dark.png'),
  logoLightUrl: assetUrl('/assets/bhoomi-emblem-light.png'),

  // Test Contact Details (swap before final handover)
  contact: {
    phone: '+91 98765 43210',
    email: 'test.nalvazhvumayam@example.org',
    hours: 'Mon – Sat · 9:00 AM – 5:00 PM IST',
    addressLine1: 'Manikkal & Kurumapatti Villages, Chengam Taluk',
    addressLine2: 'Tiruvannamalai District, Tamil Nadu, India',
    addressMapUrl: 'https://www.google.com/maps/search/?api=1&query=Chengam+Tiruvannamalai+Tamil+Nadu',
    trustName: 'KN Ananthasivan Foundation for Education (Est. 1995), Bengaluru',
    trustMapUrl: 'https://www.google.com/maps/search/?api=1&query=Bhoomi+College+Sarjapur+Road+Bengaluru',
    registeredOfficeMapUrl: 'https://www.google.com/maps/search/?api=1&query=No+70+Chikkanayakanahalli+Sarjapura+Road+Bengaluru+560035',
  },

  // Google Maps Links for all 4 Bhoomi Network Centres
  centreMapUrls: [
    'https://www.google.com/maps/search/?api=1&query=Manikkal+Kurumapatti+Chengam+Tiruvannamalai+Tamil+Nadu',
    'https://www.google.com/maps/search/?api=1&query=Bhoomi+College+Sarjapur+Road+Bengaluru',
    'https://www.google.com/maps/search/?api=1&query=Bhoomi+Eco+Village+Gumlapuram+Tamil+Nadu',
    'https://www.google.com/maps/search/?api=1&query=Sharavathi+Rainforest+Education+and+Research+Centre+Karnataka',
  ],

  // Social Media Links (Test placeholders — replace with real client handles later)
  social: {
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    youtube: 'https://www.youtube.com',
    whatsapp: 'https://wa.me/919876543210',
  },

  // Optional Original Portraits for People on About Us (drop photos in /public/images/people/ and set paths)
  peoplePhotos: {
    parvathi: '',
    punniamurthy: '',
    parthasarathy: '',
  },

  // Real Documentary & Bhoomi Network Photography Assets (zero duplicates across pages)
  photos: {
    // Home Hero & Olive Triad
    heroFarm: assetUrl('/images/hero-chengam-farm.jpg'),
    bhoomiCampusCover: assetUrl('/images/bhoomi/bhoomi-campus-cover.jpg'),
    livingSoil: assetUrl('/images/living-soil.jpg'),
    rawFood: assetUrl('/images/raw-food-harvest.jpg'),
    livestockCare: assetUrl('/images/livestock-care.jpg'),

    // Home Bento Mosaic
    seedGerminating: assetUrl('/images/bhoomi/seed-germinating.jpg'),
    ecoFarmTerrace: assetUrl('/images/bhoomi/sharavathi-2.jpg'),
    womenFarmersField: assetUrl('/images/bhoomi/tvm-women-working.jpg'),
    tvmPongalCow: assetUrl('/images/bhoomi/tvm-pongal-cow.jpg'),

    // Home Bottom Portal Cards (also synced in translations/*/portals)
    tvmChengamWinnow: assetUrl('/images/bhoomi/tvm-cover.jpg'),
    kitchenGarden: assetUrl('/images/kitchen-garden.jpg'),
    siddhaHerbs: assetUrl('/images/siddha-evm-herbs.jpg'),
    bhoomiCommunityCircle: assetUrl('/images/bhoomi/bhoomi-space-1.jpg'),

    // About Us Collage
    tvmTransplanting: assetUrl('/images/bhoomi/tvm-transplanting.jpg'),
    gumlapuramCottage: assetUrl('/images/bhoomi/gumlapuram-farm-1.jpg'),

    // The Challenge & AMR Lifecycle Diagram
    tvmFoodStall: assetUrl('/images/bhoomi/tvm-food-fest-2.jpg'),
    gumlapuramPloughCattle: assetUrl('/images/bhoomi/gumlapuram-farm-2.jpg'),
    bhoomiSantheMarket: assetUrl('/images/bhoomi/bhoomi-santhe.jpg'),
    villageWorkshop: assetUrl('/images/village-workshop.jpg'),
    ruralPondWater: assetUrl('/images/bhoomi/eco-retreat-1.jpg'),
    tvmMilletHarvest: assetUrl('/images/bhoomi/tvm-harvesting.jpg'),
    waterChannel: assetUrl('/images/water-channel-crops.jpg'),
    mohfwAmr: assetUrl('/images/mohfw-amr-impact.jpg'),

    // Our Fieldwork (Cycle Toggle & 5 Active Outreach Rows)
    tractorHarvest: assetUrl('/images/bhoomi/tvm-mulch.jpg'),
    stoneMortarHerbs: assetUrl('/images/bhoomi/tvm-organic-workshop.jpg'),
    tvmFestivalOutreach: assetUrl('/images/bhoomi/tvm-food-fest-4.jpg'),
    bhoomiHallWorkshop: assetUrl('/images/bhoomi/bhoomi-campus-2.jpg'),
    tvmAgriTraining: assetUrl('/images/bhoomi/tvm-agri-students.jpg'),
    turmericHerbalRows: assetUrl('/images/bhoomi/turmeric-crop.jpg'),
    communityGrainSort: assetUrl('/images/bhoomi/food-farming-central.jpg'),
  },

  // Real Field Activity Gallery (Kurumapatti Ethno-Veterinary Camp)
  campPhotos: [
    assetUrl('/images/activities/kurumapatti-camp-gathering.jpg'),
    assetUrl('/images/activities/kurumapatti-bhoomi-poster.jpg'),
    assetUrl('/images/activities/kurumapatti-remedy-table.jpg'),
    assetUrl('/images/activities/kurumapatti-firstaid-chart.jpg'),
    assetUrl('/images/activities/kurumapatti-cattle-ailments-chart.jpg'),
    assetUrl('/images/activities/kurumapatti-display-boards.jpg'),
    assetUrl('/images/activities/kurumapatti-herbal-urundai.jpg'),
    assetUrl('/images/activities/kurumapatti-mathan-oil-desk.jpg'),
    assetUrl('/images/activities/kurumapatti-farmers-engagement.jpg'),
  ],
  kurumapattiMapUrl: 'https://www.google.com/maps/search/?api=1&query=Kurumapatti+Chengam+Tiruvannamalai+Tamil+Nadu',

  // Transparent Concept-Matched Botanical & Soil PNG Elements
  elements: {
    soilSprout: assetUrl('/assets/elements/soil-roots-sprout.png'),
    wellbeingIsland: assetUrl('/assets/elements/wellbeing-living-island.png'),
    siddhaCutout: assetUrl('/assets/elements/siddha-herbs-cutout.png'),
    botanicalLeaves: assetUrl('/assets/elements/botanical-leaves.png'),
    livingSoilHorizon: assetUrl('/assets/elements/living-soil-horizon.png'),
    wheatEdge: assetUrl('/assets/elements/wheat-edge-cluster.png'),
    callIcon: assetUrl('/assets/elements/call-farmer-icon.png'),
  },

  // Official Bhoomi Network Sister Organisations (from bhoominetwork.org)
  networkPartners: [
    {
      name: 'Bhoomi College',
      logo: assetUrl('/assets/network/logo-bhoomi-college.png'),
      url: 'https://bhoomicollege.org/',
    },
    {
      name: 'Prakriya Green Wisdom School',
      logo: assetUrl('/assets/network/logo-prakriya-school.png'),
      url: 'https://prakriyaschool.edu.in/',
    },
    {
      name: 'Eternal Bhoomi',
      logo: assetUrl('/assets/network/logo-bhoomi-magazine.png'),
      url: 'http://bhoomimagazine.org/',
    },
    {
      name: 'Share Eco Wisdom',
      logo: assetUrl('/assets/network/share-eco-wisdom-weblogo.png'),
      url: 'https://share-ecowisdom.in/',
    },
  ],

  // Form Delivery Mode: 'auto' | 'api' | 'apps-script'
  formMode: 'auto',
  appsScriptUrl: import.meta.env.VITE_APPS_SCRIPT_URL || '',
};
