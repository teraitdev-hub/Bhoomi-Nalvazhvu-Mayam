/**
 * Central site configuration.
 * Keep ALL contact placeholders, logo path, photos, and form routing here.
 */
export const siteConfig = {
  // Client's official globe-and-people emblem (transparent dark & light variants)
  logoUrl: '/assets/bhoomi-emblem-dark.png',
  logoLightUrl: '/assets/bhoomi-emblem-light.png',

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
    heroFarm: '/images/hero-chengam-farm.jpg',
    bhoomiCampusCover: '/images/bhoomi/bhoomi-campus-cover.jpg',
    livingSoil: '/images/living-soil.jpg',
    rawFood: '/images/raw-food-harvest.jpg',
    livestockCare: '/images/livestock-care.jpg',

    // Home Bento Mosaic
    seedGerminating: '/images/bhoomi/seed-germinating.jpg',
    ecoFarmTerrace: '/images/bhoomi/sharavathi-2.jpg',
    womenFarmersField: '/images/bhoomi/tvm-women-working.jpg',
    tvmPongalCow: '/images/bhoomi/tvm-pongal-cow.jpg',

    // Home Bottom Portal Cards (also synced in translations/*/portals)
    tvmChengamWinnow: '/images/bhoomi/tvm-cover.jpg',
    kitchenGarden: '/images/kitchen-garden.jpg',
    siddhaHerbs: '/images/siddha-evm-herbs.jpg',
    bhoomiCommunityCircle: '/images/bhoomi/bhoomi-space-1.jpg',

    // About Us Collage
    tvmTransplanting: '/images/bhoomi/tvm-transplanting.jpg',
    gumlapuramCottage: '/images/bhoomi/gumlapuram-farm-1.jpg',

    // The Challenge & AMR Lifecycle Diagram
    tvmFoodStall: '/images/bhoomi/tvm-food-fest-2.jpg',
    gumlapuramPloughCattle: '/images/bhoomi/gumlapuram-farm-2.jpg',
    bhoomiSantheMarket: '/images/bhoomi/bhoomi-santhe.jpg',
    villageWorkshop: '/images/village-workshop.jpg',
    ruralPondWater: '/images/bhoomi/eco-retreat-1.jpg',
    tvmMilletHarvest: '/images/bhoomi/tvm-harvesting.jpg',
    waterChannel: '/images/water-channel-crops.jpg',
    mohfwAmr: '/images/mohfw-amr-impact.jpg',

    // Our Fieldwork (Cycle Toggle & 5 Active Outreach Rows)
    tractorHarvest: '/images/bhoomi/tvm-mulch.jpg',
    stoneMortarHerbs: '/images/bhoomi/tvm-organic-workshop.jpg',
    tvmFestivalOutreach: '/images/bhoomi/tvm-food-fest-4.jpg',
    bhoomiHallWorkshop: '/images/bhoomi/bhoomi-campus-2.jpg',
    tvmAgriTraining: '/images/bhoomi/tvm-agri-students.jpg',
    turmericHerbalRows: '/images/bhoomi/turmeric-crop.jpg',
    communityGrainSort: '/images/bhoomi/food-farming-central.jpg',
  },

  // Real Field Activity Gallery (Kurumapatti Ethno-Veterinary Camp)
  campPhotos: [
    '/images/activities/kurumapatti-camp-gathering.jpg',
    '/images/activities/kurumapatti-bhoomi-poster.jpg',
    '/images/activities/kurumapatti-remedy-table.jpg',
    '/images/activities/kurumapatti-firstaid-chart.jpg',
    '/images/activities/kurumapatti-cattle-ailments-chart.jpg',
    '/images/activities/kurumapatti-display-boards.jpg',
    '/images/activities/kurumapatti-herbal-urundai.jpg',
    '/images/activities/kurumapatti-mathan-oil-desk.jpg',
    '/images/activities/kurumapatti-farmers-engagement.jpg',
  ],
  kurumapattiMapUrl: 'https://www.google.com/maps/search/?api=1&query=Kurumapatti+Chengam+Tiruvannamalai+Tamil+Nadu',

  // Transparent Concept-Matched Botanical & Soil PNG Elements
  elements: {
    soilSprout: '/assets/elements/soil-roots-sprout.png',
    wellbeingIsland: '/assets/elements/wellbeing-living-island.png',
    siddhaCutout: '/assets/elements/siddha-herbs-cutout.png',
    botanicalLeaves: '/assets/elements/botanical-leaves.png',
    livingSoilHorizon: '/assets/elements/living-soil-horizon.png',
    wheatEdge: '/assets/elements/wheat-edge-cluster.png',
    callIcon: '/assets/elements/call-farmer-icon.png',
  },

  // Official Bhoomi Network Sister Organisations (from bhoominetwork.org)
  networkPartners: [
    {
      name: 'Bhoomi College',
      logo: '/assets/network/logo-bhoomi-college.png',
      url: 'https://bhoomicollege.org/',
    },
    {
      name: 'Prakriya Green Wisdom School',
      logo: '/assets/network/logo-prakriya-school.png',
      url: 'https://prakriyaschool.edu.in/',
    },
    {
      name: 'Eternal Bhoomi',
      logo: '/assets/network/logo-bhoomi-magazine.png',
      url: 'http://bhoomimagazine.org/',
    },
    {
      name: 'Share Eco Wisdom',
      logo: '/assets/network/share-eco-wisdom-weblogo.png',
      url: 'https://share-ecowisdom.in/',
    },
  ],

  // Form Delivery Mode: 'auto' | 'api' | 'apps-script'
  formMode: 'auto',
  appsScriptUrl: import.meta.env.VITE_APPS_SCRIPT_URL || '',
};
