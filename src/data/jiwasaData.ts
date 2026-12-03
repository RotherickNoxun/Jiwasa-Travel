import { Experience, Destination, Testimonial, FAQItem } from "@/types";
import { driveImage } from "@/lib/driveMedia";

export const COMPANY_INFO = {
  name: "Jiwasa Travel – Ecoturismo",
  tagline: {
    es: "Un camino de aventura, descubrimiento y compromiso con la vida silvestre",
    en: "A journey of adventure, discovery, and commitment to wildlife",
  },
  foundedYear: "2016",
  address: "Sagarnaga #380 Oficina 2, La Paz, Bolivia",
  googleMapsUrl: "https://maps.app.goo.gl/nj27Y5Jbys7c4MY7A",
  phone: "+591 64030065",
  phoneDisplay: "+591 64030065",
  email: "jiwasatravel@gmail.com",
  whatsappUrl:
    "https://wa.me/59164030065?text=Hola%20Jiwasa%20Travel%2C%20quisiera%20recibir%20informaci%C3%B3n%20para%20armar%20mi%20experiencia%20ecotur%C3%ADstica.",
  socials: {
    facebook: {
      name: "Facebook: Jiwasa Travel - Ecoturismo",
      url: "https://www.facebook.com/share/1DCzMvbGGt/",
    },
    instagram: {
      name: "Instagram: @jiwasatravel",
      url: "https://www.instagram.com/jiwasatravel?avpt=emk4dm1qZm9nbTlx",
    },
    tiktok: {
      name: "TikTok: @jiwasatravel",
      url: "https://www.tiktok.com/@jiwasatravel?_r=1&_t=ZS-9BWEbAcTZCR",
    },
    tripadvisor: {
      name: "TripAdvisor: Jiwasa Travel La Paz",
      url: "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    whatsapp: {
      name: "WhatsApp: +591 64030065",
      url: "https://wa.me/59164030065",
    },
  },
  palette: [
    { name: "Verde Bosque", hex: "#314b24", rgb: "49, 75, 36", role: "Naturaleza, cordillera y selva de Yungas" },
    { name: "Azul Petróleo", hex: "#045363", rgb: "4, 83, 99", role: "Fondos contrastados, cabeceras y sobriedad" },
    { name: "Gris Claro", hex: "#c8c9c9", rgb: "200, 201, 201", role: "Bordes, separadores y tarjetas suaves" },
    { name: "Teal Jiwasa", hex: "#0c7e7e", rgb: "12, 126, 126", role: "Color Primario de Marca, agua y botones" },
    { name: "Gris Pizarra", hex: "#55595d", rgb: "85, 89, 93", role: "Tipografía de lectura y subtítulos elegantes" },
    { name: "Verde Hoja / Lima", hex: "#6ba53a", rgb: "107, 165, 58", role: "Acentos vivos, botones de acción (CTA) y fauna" },
  ],
};

export const BILINGUAL_HISTORY = {
  es: [
    "Nuestra historia comenzó en 2016, cuando éramos un equipo de montañistas, nos formamos en técnicas de guiado, trekking, escalada y liderazgo en aventura. Cada recorrido nos permitió descubrir la extraordinaria riqueza natural de Bolivia, pero también nos llevó a mirar más allá de sus paisajes. Al acercarnos a espacios dedicados a la protección de la vida silvestre, como el Santuario Senda Verde, descubrimos una nueva manera de vivir y compartir el turismo: aquella en la que cada visita puede convertirse en una oportunidad para conocer y valorar la vida que nos rodea.",
    "Ese descubrimiento transformó nuestro camino. En 2020, durante uno de los momentos más difíciles para los santuarios de vida silvestre, participamos en campañas de recolección de alimentos y espacios de reflexión para apoyar y visibilizar su situación. Un año después, consolidamos nuestra identidad como Jiwasa Travel – Ecoturismo, orientando nuestro trabajo hacia la conservación, el turismo regenerativo y la lucha contra el tráfico ilegal de fauna silvestre.",
    "Desde entonces, hemos construido experiencias junto a parques nacionales, áreas protegidas y santuarios como Senda Verde y el Parque Nacional Cotapata, acercándonos también a comunidades y proyectos que trabajan por mantener viva nuestra biodiversidad.",
    "Hoy queremos compartir contigo todo aquello que nos hizo enamorarnos de la naturaleza: desde el fascinante mundo de las mariposas, el universo de las abejas nativas, hasta los encuentros con maravillosas especies de aves.",
    "Cada recorrido es una invitación a descubrir algo nuevo, aprender de nuestro entorno y vivir momentos que difícilmente se encuentran en un viaje convencional. En Jiwasa Travel nos apasiona recibirte, compartir lo que conocemos y acompañarte a descubrir Bolivia desde una perspectiva diferente. Queremos que regreses con fotografías, recuerdos y nuevas historias que contar, pero también con una razón más para valorar y proteger la naturaleza.",
  ],
  en: [
    "Our journey began in 2016 as a passionate team of mountaineers trained in high-altitude guiding, trekking, alpine rock climbing, and expedition leadership. Each expedition across Bolivia revealed the country's extraordinary biodiversity, but also inspired us to look far beyond the physical landscape. By engaging directly with dedicated wildlife rehabilitation centers like the Senda Verde Wildlife Sanctuary, we discovered an inspiring new philosophy of travel: one where every visitor's presence becomes an active opportunity to understand, protect, and cherish the living creatures around us.",
    "That profound realization transformed our path. In 2020, during one of the most critical hardship periods for wildlife sanctuaries, we actively organized emergency food drives and educational awareness panels to bring visibility and immediate relief to their situation. A year later, we consolidated our formal identity as Jiwasa Travel – Ecotourism, dedicating our operations to wildlife conservation, regenerative tourism, and the uncompromising fight against illegal animal trafficking.",
    "Since then, we have co-created regenerative journeys in close partnership with national parks, protected habitats, and sanctuaries such as Senda Verde and Cotapata National Park, collaborating hand-in-hand with indigenous communities committed to keeping our ecosystems vibrant.",
    "Today, we are eager to share everything that made us fall in love with Bolivian wilderness: from the mesmerizing world of canopy butterflies and ancestral stingless bees to unforgettable encounters with rare Andean and cloud forest birds.",
    "Every route is an invitation to discover, learn from our environment, and experience moments impossible to find on standard commercial tours. At Jiwasa Travel, we take pride in welcoming you, sharing our technical expertise, and guiding you across Bolivia through an ethical lens. We want you to return home with striking photos, cherished memories, and inspiring stories, but above all, with an enduring conviction to protect our natural world.",
  ],
};

export const BILINGUAL_MISSION = {
  es: "Desarrollar experiencias ecoturísticas especializadas que conecten a las personas con la biodiversidad, mediante la observación, interpretación y valoración de la vida silvestre. Trabajamos con responsabilidad, calidad y compromiso con la conservación, generando experiencias enriquecedoras y un impacto positivo en los territorios y comunidades donde operamos.",
  en: "To develop specialized ecotourism experiences that deeply connect travelers with biodiversity through ethical observation, natural interpretation, and valuation of wildlife. We operate with professional responsibility, top-tier quality, and an unwavering conservation ethos, creating enriching memories and generating a sustainable, positive impact for the territories and indigenous communities where we guide.",
};

export const BILINGUAL_VISION = {
  es: "Consolidarnos como una operadora referente en ecoturismo educativo y conservación de la biodiversidad en Bolivia, reconocida por la calidad e innovación de nuestras experiencias, nuestro compromiso con la vida silvestre y nuestra contribución al desarrollo sostenible de los destinos y comunidades.",
  en: "To establish ourselves as a leading reference in educational ecotourism and biodiversity conservation in Bolivia, recognized for the uncompromising quality and innovation of our expeditions, our fierce dedication to wildlife welfare, and our enduring contribution to the sustainable prosperity of local destinations and communities.",
};

export const BILINGUAL_OBJECTIVES = {
  es: [
    {
      title: "Desarrollar experiencias ecoturísticas especializadas",
      desc: "Diseñar y ofrecer experiencias de viaje educativas, auténticas y de calidad, que permitan a nuestros visitantes descubrir la riqueza natural y cultural de Bolivia.",
      icon: "compass",
    },
    {
      title: "Contribuir a la conservación de la biodiversidad",
      desc: "Promover la observación, interpretación y valoración de la vida silvestre, fomentando una mayor conciencia sobre la protección de las especies y sus hábitats.",
      icon: "leaf",
    },
    {
      title: "Impulsar un turismo responsable e innovador",
      desc: "Crear productos turísticos que integren criterios de sostenibilidad, conservación y resilvestración, adaptándose a las nuevas oportunidades y necesidades del turismo.",
      icon: "sparkles",
    },
    {
      title: "Fortalecer el vínculo con las comunidades y los territorios",
      desc: "Trabajar junto a comunidades locales, áreas protegidas y proyectos de conservación, promoviendo oportunidades económicas y una participación activa en el desarrollo turístico de sus territorios.",
      icon: "users",
    },
    {
      title: "Garantizar experiencias de calidad y confianza",
      desc: "Brindar atención especializada, responsable y personalizada, ofreciendo seguridad, conocimiento y acompañamiento en cada experiencia de viaje.",
      icon: "shield-check",
    },
  ],
  en: [
    {
      title: "Develop specialized ecotourism expeditions",
      desc: "Design and deliver authentic, educational, and high-quality travel experiences that allow visitors to discover Bolivia's immense biodiversity and cultural heritage.",
      icon: "compass",
    },
    {
      title: "Contribute to wildlife & biodiversity conservation",
      desc: "Promote ethical observation, interpretation, and valuation of wild species, fostering deep environmental awareness and protecting critical natural habitats.",
      icon: "leaf",
    },
    {
      title: "Champion responsible and innovative travel",
      desc: "Pioneer regenerative travel itineraries incorporating sustainability, conservation biology, and rewilding ethics, meeting modern environmental travel expectations.",
      icon: "sparkles",
    },
    {
      title: "Empower indigenous communities and host territories",
      desc: "Collaborate transparently with local families, national park rangers, and grassroots initiatives, fostering equitable economic opportunities and self-determination.",
      icon: "users",
    },
    {
      title: "Guarantee technical safety, quality, and trust",
      desc: "Provide certified technical guidance, customized care, and certified mountain gear, ensuring travelers feel secure and well-accompanied throughout every route.",
      icon: "shield-check",
    },
  ],
};

// Curated Google Drive photo galleries per official Jiwasa Travel tour (zero flyers, 100% real photography)
const GALLERY = {
  sendaVerde: [
    driveImage("1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ"), // Jaguar in forest
    driveImage("1n7alkNEYnb9-vBFZYO5noMq-32TOLTkx"), // Jaguar portrait
    driveImage("1nVwjuGvbJAcRE1TlILQ4LQj73uEo4E0V"), // Spectacled bear Jucumari
    driveImage("1_0aOrvjlw7Q_7my5Dxn5ATiWADWsU6WV"), // Blue-and-yellow macaw
    driveImage("15yS95W0u3W0rPm4syyxBHPKLX5KVuVu0"), // Katari waterfall group
    driveImage("1SbdBdykU05GS1rhBabLHeUDqCYvf8MW4"), // Jiwasa guide with visitors
    driveImage("1moz8YTaBzvFINF8KB28qCTXRnSatRA3_"), // Squirrel monkey
    driveImage("1PsWTBO01KJ_UhleIL885we0KQ84fnkcU"), // 88 Butterfly on hand
    driveImage("1GhhFKJ9cEU3WUph8hq_SptJ5wmjzQMZW"), // Katari waterfall panoramic
    driveImage("1PmgOEAKXiPG2JhhJJmKA-GAwh4v5S1wY"), // Ocelot/margay on branch
  ],
  vueloMagico: [
    driveImage("1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9"), // Blue Morpho butterfly
    driveImage("1H5ifhBcfeQTNi2m7_os7t0HyWpU8JZ4g"), // Orange-black butterfly on leaf
    driveImage("1C__D-jEgTPQ2hbqfILlisQxkPpDKgG6K"), // Travelers with butterfly on hand
    driveImage("1qBkwmax-c4v26oKMFvqGcZTm8AazjTQb"), // Owl butterfly
    driveImage("1U0CNS650tz2iy4MUZUtCtjzSHwTboDbx"), // Monarch on orange flower
    driveImage("1FdT8qyyYCuwcDQfh0wy-pGlsIk4QgDBt"), // Two butterflies feeding
    driveImage("1dJGvf1NJBdt2Pv_OEtGOgmPp36eH8ETp"), // Flame butterfly on flower
    driveImage("1_ahMXqxR5qpZ4UbKNnBtbseiEEGxEckI"), // Two butterflies on hands
    driveImage("1oCnv26fwllHz7Ayxxx8icHUpFUwQVckb"), // Dark velvet butterfly close-up
    driveImage("1C85km8a4ArL4x_G_YTyiQaqjXP362-yZ"), // Jiwasa butterfly close-up
  ],
  guardaparque: [
    driveImage("1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS"), // Rangers & visitors with Cotapata badges
    driveImage("1eCQbQHUi7MBiUbPP6sNOjsgMRjjIWHtR"), // Full team in Cotapata highlands
    driveImage("1nfWMjqMPgI8dfb-mElxrKJrT-lCtdI66"), // Sillutinkara cloud forest patrol
    driveImage("13hV6iTXoKk5KXoGNT4a6x7fGlF_X0aMn"), // Wild hummingbird in Cotapata
    driveImage("1FZ7CDBUiMHGWfWIr5qRXLX16DVtlOS_G"), // Forest group expedition
    driveImage("1_TWFNiQmqjFRoGS9T0K5SDGdh_rbhEGB"), // Trail walk with rangers
    driveImage("1JA3vTMvFcYxLYMMenJQLmW96EkwAVrf7"), // Field monitoring & flora inspection
    driveImage("1rThrYzBpl2p-n7hKLIdozA26fSYgY2_7"), // Patrol 4x4 truck team
    driveImage("1oV-j4kS3tVNw9miEPszE2n2xCffltLmx"), // Field briefing in highlands
  ],
  rutaCafe: [
    driveImage("1_gLdJqMzntZctnLGfE1bmn3Pto8P7unI"), // Fresh red coffee cherries in hands
    driveImage("1D0A6qWRouHodPjYHX7AOiBu3GxJndS6G"), // Drying coffee beans in Yungas sun
    driveImage("1o_lm_lq_lw3v-c_0q_lAHJKd769en0DT"), // Community group at Finca Shanti
    driveImage("1cN-xDplsCPqi9Refmt5921hEEDOfva4T"), // Professional coffee cupping
    driveImage("1J1x2bfEZyV_D2oUdjqh5ua29BhSOyKuP"), // Coffee washing process
    driveImage("1gh-2FhSIeTiedvUOc83iM2AdVwkIFAoT"), // Coffee guide in plantation
    driveImage("1xaWUcxJislbrFFG_KTCGoQOtZ3u_YHLL"), // Sun-dried cherries macro
    driveImage("1Ow3GrXSQCBnSc5WNsT4KRoowMqBO6uFO"), // Coffee branch with ripe cherries
    driveImage("1_ZkJcETevtShfOubwaUPGbnzQzOXo3ei"), // Group at coffee farm
  ],
  caminoMuerte: [
    driveImage("16zEJcjyXUw0H4f6CUuF-E6Vvjtlh90Yn"), // Sea of clouds viewpoint in Yungas
    driveImage("1_omtGr21f0eSJemnlFQYF7waVeOC1CJG"), // Misty waterfalls & Yungas cliffs
    driveImage("1fbF-GM4gzIlfOJEmXMOIOKe1Bq6Zl0rD"), // Iconic cross & cliffside road
    driveImage("10n5U0PBXgrNek6Vg2kLLsJbvHwuX8gyM"), // Trail under cliffside waterfall
    driveImage("1GHCxBRPNgWMR8MJL2Ga54m79iYhdV1Eb"), // Canyon waterfalls
    driveImage("1wYxlEog2qXZOBGxJ4AenAVzCacKvyWnF"), // Viewpoint over winding road
    driveImage("1orAxRmBF9L9f5FExDncqGyZ40muQ-GBM"), // Group beneath waterfall
  ],
  charquini: [
    driveImage("1H0-fDlc3ycQk62MnjKjDmxOgvzrgvfhj"), // Emerald Lagoon & glacier wall
    driveImage("1kRzgjJj8xS7PH0A7OfJO25VrKRJxs7Hg"), // Bolivian flag at glacier
    driveImage("169FJlIcc5UQmTbIdY_cLZkhfKYDiHJG4"), // Group jumping at Laguna Esmeralda
    driveImage("1b9aYyHyUiEzlQ341UaajiJBlADVXB-Kt"), // Silhouette with flag & snow peaks
    driveImage("1v_qw78XCvh_fuCnhHcAb0HWd5_Otj4iK"), // Group with Bolivian flag
    driveImage("1cAcehGh3UeY45KaUdrZY9FP_mzFI3s3g"), // Summit viewpoint
    driveImage("1O_PwX0hkUpBZils8a562i5-ketXWL0cp"), // Flag overlooking turquoise lagoon
    driveImage("13eTx2-dwQtAnnCB0pMQI_K-LhjFpWKmq"), // Traveler on boulder by glacier
  ],
  copacabana: [
    driveImage("15umsNWULTywO92g5F-AYtNIW9ynZLVRn"), // Aerial Copacabana bay
    driveImage("1S7XqsgTceucgn1rMJOXTmMCydL46zRk9"), // Pilkokaina Inca Temple overlooking Titicaca
    driveImage("1-r2UT_6sjGJxlbm_0yeDLAADLz3sDE5W"), // Boat cruising toward Cordillera Real
    driveImage("1ama2pt1dz74IPRAigF8X6F21EnJW8IUn"), // Boat approaching Sun Island
    driveImage("12VA2Ij8jAkXLJEukYioxkWsGpR4gGzpz"), // Breakfast overlooking Lake Titicaca
    driveImage("1L-z4BfKJCLiJqU0kT_0GmssThXsYJJLY"), // Basilica of Copacabana
    driveImage("186uYPvjMVjEZDw1iSllek8gbgj2ZPbVp"), // Sun Island agricultural terraces
    driveImage("1vdn-j7J1oWdIvBiMDOfA0h1rzpmnDGQh"), // Inca trail ridge on Sun Island
    driveImage("1uSzYKWjh5hrAEHluFn-1z-DMqchjhIqX"), // Sacred Fountain of the Inca
    driveImage("1kldtXn4JamXA-TixaGqhn_0beSuEjZoM"), // Copacabana coastline vista
  ],
  tiwanaku: [
    driveImage("1mFkcBH4SqUpw_TpkeOutsE34ljpHdVil"), // Kalasasaya Temple
    driveImage("1o0VAu_9F0v-5IngzlSjCcaGtz4Bcne05"), // Gate of the Sun
    driveImage("1yXen0H4zx511CVa5WfsNGQToxceUcRMg"), // Bennett Monolith in museum
    driveImage("105h2Bmmw6ofRIePLhTKKIBOg19qi13Ru"), // Puma Punku carved stone blocks
    driveImage("13l98UrBKC7TtWT1ulMVzOBi7jA5TPt0Z"), // Puma Punku ruins
    driveImage("1AAFPMWiFZ2WWcYPeKwtOF2Jh9BnHfVp5"), // Ponce Monolith
    driveImage("181v0oWRJJsfrl0etRUZ-oyOE6XC9Fh44"), // Ceramic museum artifacts
    driveImage("1dlneieJRiuMM6zaHCzy7LVrklHJmkYTM"), // Gate of the Moon
    driveImage("1TzV7HGFIKlWdw3YJHJyUo_PxrweuoiUn"), // Travelers at Tiwanaku sign
  ],
  valleAnimas: [
    driveImage("1bcXSHS3OgldAgtlT7KrXHO3Hpm3jrh6a"), // Panoramic spires of Valle de las Ánimas
    driveImage("1CmpfAUbg_l0FIb5zP2RJaabUqbZyaN37"), // Guide hiking between formations
    driveImage("1FMRlJwbUPPEhWt8_7VgD21Kru0L9vJur"), // Canyon trail surrounded by spires
    driveImage("1GHfFOt9JC4-U24ZM7pqiGcDIg5BQ7aun"), // Couple overlooking valley & La Paz
    driveImage("1U6CbqTnm8t0nnLyZ2u03vrWPJzbatZKw"), // Vertical spire peaks
  ],
  huaynaPotosi: [
    driveImage("1gUWnaLzCdnIpTITCgkIvgb2jgQrHZh6W"), // High-altitude glaciated peaks & alpine lake
    driveImage("1ODimrMz9r9c6sFOvy4SvFDYTaDv0dIz_"), // Mountaineer facing Cordillera Real snow wall
    driveImage("1zRmH19oeTJkawm5TzFkMyTG7ghX32kyi"), // Glacier terminus & rocky crest
    driveImage("1SlphE4ghXawPT-Dt6qfYVjbBhL677x2o"), // High mountain ascent celebration
  ],
};

export const BILINGUAL_EXPERIENCES: Record<"es" | "en", Experience[]> = {
  es: [
    {
      id: "senda-verde-conservacion",
      title: "Explora Senda Verde + Cascada Katari",
      subtitle: "Santuario de fauna rescatada (osos, felinos y aves) + sendero de mariposas",
      category: "conservacion",
      duration: "Full Day (06:00 – 20:30)",
      difficulty: "Para toda la familia",
      location: "Yungas, Yolosa & PN-ANMI Cotapata",
      altitude: "1,200 msnm",
      image: GALLERY.sendaVerde[0],
      images: GALLERY.sendaVerde,
      videoDriveId: "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
      videoTestimonial: {
        touristName: "Viajeros Jiwasa Travel",
        country: "Testimonios Reales",
        quote:
          "Conocer de cerca a los osos jukumari, jaguares y mariposas junto a guías tan comprometidos con la conservación transforma por completo la forma de viajar.",
        videoThumbnail: driveImage("1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ", 800),
        videoDriveId: "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
        videoDriveIds: [
          "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
          "1b-PxByrsppo-y9HBCHwS9GWh7iy1ILau",
          "18BhTQ9GbMhZzTZDbg_n3iEv5EpskeAaO",
          "11lGrZQK-7o0ulBdAn4HtjFpoIc97P_Zi",
        ],
      },
      description:
        "Una jornada inolvidable en el mayor refugio de vida silvestre de Bolivia. Visitamos las instalaciones del PN-ANMI Cotapata, disfrutamos un desayuno de cacao local, recorremos el sendero de mariposas hasta la Cascada Katari y realizamos el circuito completo de Senda Verde (Recorrido Básico + Osos Jukumari y Felinos) cerrando con una degustación de miel silvestre.",
      highlights: [
        "Recorrido Básico + Área de Osos Jukumari y Felinos (jaguares, pumas, ocelotes)",
        "Sendero de observación de mariposas (Morpho helenor, Diaethria 88) y Cascada Katari",
        "Desayuno de cacao cultivado localmente y degustación de miel silvestre",
        "Aporte económico directo a la manutención de animales rescatados del tráfico ilegal",
      ],
      includes: [
        "Transporte turístico ida y vuelta desde Plaza Isabel la Católica",
        "Ingreso a Senda Verde (Básico + Osos y Felinos) y Cascada Katari",
        "Desayuno de cacao local, almuerzo y degustación de miel",
        "Guía turístico Jiwasa, guía especializado de Senda Verde y souvenir",
      ],
      featured: true,
    },
    {
      id: "vuelo-magico-mariposas",
      title: "Tour de Mariposas: Vuelo Mágico",
      subtitle: "Ecotrekking, mariposarios de Senda Verde y Cascadas de Cedro Mayo",
      category: "conservacion",
      duration: "Full Day (06:20 – 20:00)",
      difficulty: "Para toda la familia",
      location: "Yungas, Cedro Mayo & Senda Verde",
      altitude: "1,200 – 1,800 msnm",
      image: GALLERY.vueloMagico[0],
      images: GALLERY.vueloMagico,
      videoDriveId: "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
      videoTestimonial: {
        touristName: "Viajeros Vuelo Mágico",
        country: "Testimonios Reales",
        quote:
          "Ver las mariposas Morpho azul posarse cerca de nosotros y aprender a identificarlas con guías de campo fue una experiencia mágica para toda la familia.",
        videoThumbnail: driveImage("1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9", 800),
        videoDriveId: "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
        videoDriveIds: [
          "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
          "1ePPxkZo8IhAdO0vz88jNkGmfxq5Mxki7",
          "1IojD_gKkqR3oliPzwJM9jUij-33CP0AS",
        ],
      },
      description:
        "Sumérgete en el fascinante universo de los lepidópteros del bosque nuboso. Visitamos el Mirador Cabeza del Inca, las Cascadas de Cedro Mayo junto a guías comunitarios y el área de resilvestración y mariposarios de Senda Verde, con equipo de campo, registro escrito de especies y fotografía profesional.",
      highlights: [
        "Visita a los mariposarios y área de resilvestración de Senda Verde",
        "Ecotrekking por el sendero de registro de mariposas y Cascadas de Cedro Mayo",
        "Guía escrita y equipo de observación para mariposas y aves silvestres",
        "Desayuno con chocolate del lugar, almuerzo, refrigerio y fotografías profesionales",
      ],
      includes: [
        "Transporte turístico desde Plaza del Estudiante",
        "Ingresos a mariposarios de Senda Verde y sendero de Cedro Mayo",
        "Guía acreditado, guía especializado y guía comunitario",
        "Material de observación, guía escrita, comidas y fotos profesionales",
      ],
      featured: true,
    },
    {
      id: "guardaparque-por-un-dia",
      title: "Guardaparque por un Día — PN-ANMI Cotapata",
      subtitle: "¡Guardianes por un día, defensores para siempre! Con el apoyo de SERNAP",
      category: "conservacion",
      duration: "Full Day (06:30 – 19:30)",
      difficulty: "Moderado",
      location: "Parque Nacional ANMI Cotapata",
      altitude: "2,200 – 4,600 msnm",
      image: GALLERY.guardaparque[0],
      images: GALLERY.guardaparque,
      videoDriveId: "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
      videoTestimonial: {
        touristName: "Participantes Guardaparque",
        country: "Testimonios Reales",
        quote:
          "Vestir el uniforme, patrullar las lagunas altas y el camino prehispánico Sillutinkara junto a los guardaparques de Cotapata nos llenó de respeto por quienes protegen nuestros parques.",
        videoThumbnail: driveImage("1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS", 800),
        videoDriveId: "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
        videoDriveIds: [
          "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
          "1lNyung0YZRsYGiARsMGgIh8UpvAx1mjz",
        ],
      },
      description:
        "Experiencia única de conservación organizada por Jiwasa Travel con el apoyo oficial de SERNAP y el PN-ANMI Cotapata. Recibe vestimenta e identificación de guardaparque, aprende técnicas básicas de bombero forestal, cabuyería y primeros auxilios, y acompaña patrullajes reales de monitoreo de aves y flora en lagunas altoandinas y el camino prehispánico Sillutinkara.",
      highlights: [
        "Entrega de vestimenta e identificación oficial de Guardaparque por un Día",
        "Prácticas básicas de bombero forestal, prevención de incendios y manejo de cuerdas",
        "Patrullaje y monitoreo de aves en lagunas altas y bofedales de Cotapata",
        "Recorrido interpretativo por el camino prehispánico Sillutinkara y plantas medicinales",
      ],
      includes: [
        "Transporte La Paz – PN-ANMI Cotapata – La Paz",
        "Vestimenta e identificación como guardaparque + equipo de campo (radios, mapas)",
        "Desayuno en campamento La Cumbre e ingresos al Parque Nacional",
        "Patrullaje conjunto con guardaparques SERNAP, guía acreditado y souvenir ecológico",
      ],
      featured: true,
    },
    {
      id: "ruta-del-cafe-yungas",
      title: "Ruta del Café: Del Cafetal al Corazón",
      subtitle: "Recorrido por las 8 áreas del café de especialidad en Finca Shanti",
      category: "cultura",
      duration: "Full Day (06:15 – 21:00)",
      difficulty: "Fácil",
      location: "Yungas — Finca Shanti & Chuspipata",
      altitude: "1,400 – 1,800 msnm",
      image: GALLERY.rutaCafe[0],
      images: GALLERY.rutaCafe,
      videoDriveId: "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
      videoTestimonial: {
        touristName: "Viajeros Ruta del Café",
        country: "Testimonios Reales",
        quote:
          "Desde los viveros hasta el tostado artesanal y la cata profesional en Finca Shanti: un recorrido lleno de aroma, aprendizaje y calidez comunitaria.",
        videoThumbnail: driveImage("1_gLdJqMzntZctnLGfE1bmn3Pto8P7unI", 800),
        videoDriveId: "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
        videoDriveIds: [
          "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
          "14J8hCs_tP6OuLkVkbwDV7kw0GZ-UdK5o",
        ],
      },
      description:
        "Descubre el origen del premiado café de altura boliviano en una jornada todo incluido. Desde el Mirador Cabeza del Inca descendemos a Finca Shanti para recorrer las ocho áreas del proceso cafetero: viveros, cafetales, prebeneficiado, secado solar, tostado, envasado y cata guiada, finalizando en el Mirador de Chuspipata.",
      highlights: [
        "Recorrido guiado por las 8 áreas productivas del café en Finca Shanti",
        "Participación en el proceso de beneficiado, carpa de secado y tostado",
        "Sesión profesional de cata y degustación de café de especialidad",
        "Paradas panorámicas en Mirador Cabeza del Inca y Mirador de Chuspipata",
      ],
      includes: [
        "Transporte turístico ida y vuelta desde Plaza Isabel la Católica",
        "Ticket de ingreso a Finca Shanti y recorrido por las 8 áreas",
        "Desayuno, almuerzo, degustación de café y souvenir",
        "Guía especializado en café, guía turístico y botiquín de primeros auxilios",
      ],
      featured: true,
    },
    {
      id: "charquini-laguna-esmeralda",
      title: "Nevado Charquini & Laguna Esmeralda",
      subtitle: "Glaciares milenarios y lagunas turquesas en la Cordillera Real",
      category: "aventura",
      duration: "Full Day (8 horas)",
      difficulty: "Moderado",
      location: "Cordillera Real, La Paz",
      altitude: "4,700 – 5,050 msnm",
      image: GALLERY.charquini[0],
      images: GALLERY.charquini,
      description:
        "Una de las joyas glaciares más espectaculares y accesibles de los Andes bolivianos. Acompañado por nuestros guías montañistas con trayectoria desde 2016, camina hasta la deslumbrante Laguna Esmeralda al pie de las paredes de hielo del Nevado Charquini (5,390 m).",
      highlights: [
        "Aproximación a pie de glaciar a más de 5,000 metros sobre el nivel del mar",
        "Vistas panorámicas de 360° de la Cordillera Real y el Huayna Potosí",
        "Ritmo de aclimatación controlado y supervisión de guías montañistas",
        "Fotografías inolvidables junto a la laguna glaciar turquesa",
      ],
      includes: [
        "Transporte privado de montaña ida y vuelta",
        "Guía montañista acreditado Jiwasa Travel",
        "Bastones de trekking, botiquín de alta montaña y oxígeno",
        "Snack de altura, hidratación y acompañamiento fotográfico",
      ],
      featured: true,
    },
    {
      id: "camino-de-la-muerte",
      title: "Camino de la Muerte & Cascadas de los Yungas",
      subtitle: "Miradores entre nubes, cascadas de montaña y la ruta más icónica de Bolivia",
      category: "aventura",
      duration: "Full Day (12 horas)",
      difficulty: "Moderado",
      location: "La Cumbre (4,700 m) a Yolosa (1,200 m)",
      altitude: "4,700 a 1,200 msnm",
      image: GALLERY.caminoMuerte[0],
      images: GALLERY.caminoMuerte,
      description:
        "Recorre la legendaria transición ecológica desde las cumbres andinas hasta el bosque nuboso subtropical de los Yungas. Cruza cascadas que caen sobre la pared de roca, miradores sobre un mar de nubes y la mítica carretera de los Yungas con logística de seguridad completa.",
      highlights: [
        "Descenso panorámico desde los Andes hasta la exuberante selva de Yungas",
        "Cruce por cascadas naturales y miradores sobre el mar de nubes",
        "Guías líderes capacitados en primeros auxilios y seguridad de ruta",
        "Vehículo de apoyo permanente y paradas fotográficas estratégicas",
      ],
      includes: [
        "Transporte turístico y vehículo de apoyo escolta",
        "Guía acreditado especializado en aventura",
        "Equipo de seguridad completo según modalidad (biking o trekking panorámico)",
        "Alimentación completa y botiquín de primeros auxilios",
      ],
    },
    {
      id: "copacabana-isla-del-sol",
      title: "Copacabana + Isla del Sol (Lago Titicaca)",
      subtitle: "Navegación lacustre, Pilkokaina, Escalinatas del Inca y comunidad Yumani",
      category: "cultura",
      duration: "Full Day o 2 Días / 1 Noche",
      difficulty: "Fácil",
      location: "Copacabana & Lago Titicaca",
      altitude: "3,812 msnm",
      image: GALLERY.copacabana[0],
      images: GALLERY.copacabana,
      description:
        "Conecta con el lago navegable más alto del mundo en modalidad Full Day (07:30 – 21:30) o 2 Días / 1 Noche. Cruzamos el Estrecho de Tiquina, visitamos la Basílica de la Virgen de Copacabana y navegamos hacia la sagrada Isla del Sol para recorrer el Templo de Pilkokaina, las Escalinatas del Inca y la Fuente de la Juventud.",
      highlights: [
        "Navegación lacustre hacia las Islas Flotantes y la mítica Isla del Sol",
        "Visita al Templo de Pilkokaina, Escalinatas del Inca y Fuente de la Juventud",
        "Recorrido por la Basílica de Copacabana y miradores del Lago Titicaca",
        "Opción de hospedaje en la Isla del Sol con amanecer frente a la Cordillera Real",
      ],
      includes: [
        "Transporte terrestre (La Paz – Copacabana – La Paz) y paso Estrecho de Tiquina",
        "Transporte lacustre a Isla del Sol e ingreso comunitario",
        "Desayuno, almuerzo (y cena + hospedaje en modalidad 2D/1N)",
        "Guía profesional acreditado, souvenirs, fotografías y videos",
      ],
      featured: true,
    },
    {
      id: "tiwanaku-arqueologico",
      title: "Sitio Arqueológico de Tiwanaku & Puma Punku",
      subtitle: "Puerta del Sol, Templo de Kalasasaya, Monolito Bennett y museos líticos",
      category: "cultura",
      duration: "Full Day (07:30 – 18:00)",
      difficulty: "Fácil",
      location: "Tiwanaku, Altiplano de La Paz",
      altitude: "3,850 msnm",
      image: GALLERY.tiwanaku[0],
      images: GALLERY.tiwanaku,
      description:
        "Viaja a la capital espiritual y política de una de las civilizaciones preincaicas más avanzadas de América. Recorremos el complejo monumental de Kalasasaya, la Puerta del Sol, la Puerta de la Luna, los misteriosos bloques megalíticos de Puma Punku y los museos Lítico y Cerámico.",
      highlights: [
        "Interpretación histórica en el Templo de Kalasasaya y Templete Semisubterráneo",
        "Visita a la emblemática Puerta del Sol y la Puerta de la Luna",
        "Exploración de la ingeniería megalítica de Puma Punku",
        "Recorrido por el Museo Lítico (Monolito Bennett) y Museo Cerámico",
      ],
      includes: [
        "Transporte terrestre ida y vuelta desde La Paz",
        "Guía de turismo acreditado especialista en arqueología andina",
        "Desayuno y almuerzo tradicional en Tiwanaku",
        "Acompañamiento personalizado durante todo el circuito",
      ],
    },
    {
      id: "valle-animas-palca",
      title: "Valle de las Ánimas & Miradores Andinos",
      subtitle: "Colosales agujas geológicas de arcilla con vistas panorámicas de La Paz",
      category: "naturaleza",
      duration: "Half Day o Full Day",
      difficulty: "Fácil",
      location: "Sur de La Paz / Palca",
      altitude: "3,600 – 4,000 msnm",
      image: GALLERY.valleAnimas[0],
      images: GALLERY.valleAnimas,
      description:
        "Adéntrate en un laberinto natural de agujas y farallones erosionados durante milenios a pocos minutos de La Paz. Caminamos por senderos fotográficos entre torres naturales de decenas de metros con miradores privilegiados hacia el Illimani y los valles del sur.",
      highlights: [
        "Caminata entre monumentales agujas geológicas y quebradas andinas",
        "Miradores fotográficos hacia la cuenca de La Paz y el Nevado Illimani",
        "Interpretación geológica y botánica de la flora nativa de altura",
        "Ruta ideal para aclimatación previa a montañas más altas",
      ],
      includes: [
        "Transporte privado ida y vuelta",
        "Guía acreditado Jiwasa Travel",
        "Snack energizante e hidratación",
        "Ingresos locales y registro fotográfico",
      ],
    },
    {
      id: "huayna-potosi-cumbre",
      title: "Ascenso al Huayna Potosí (6,088 msnm)",
      subtitle: "Alta montaña técnica con refugios, equipo completo UIAA y guías montañistas",
      category: "aventura",
      duration: "2 Días / 1 Noche (o 3D/2N)",
      difficulty: "Desafiante",
      location: "Cordillera Real — Huayna Potosí",
      altitude: "4,700 a 6,088 msnm",
      image: GALLERY.huaynaPotosi[0],
      images: GALLERY.huaynaPotosi,
      description:
        "Alcanza la cumbre de uno de los seismiles más emblemáticos de los Andes acompañado por el equipo montañista fundador de Jiwasa Travel. Partimos desde nuestra oficina hacia Campo Base (4,700 m) y ascendemos a Campo Alto (5,130 m) para iniciar el ataque a cumbre a medianoche y contemplar el amanecer a 6,088 metros.",
      highlights: [
        "Cumbre de alta montaña a 6,088 msnm al amanecer (aprox. 06:00 AM)",
        "Pernocte y comidas completas en Refugio Base y Campo Alto",
        "Equipo técnico completo incluido: grampones, piolet, arnés, botas plásticas y casco",
        "Protocolo de seguridad con radios UHF-VHF, botiquín de altura y oxígeno",
      ],
      includes: [
        "Transporte ida y vuelta desde oficina Jiwasa (08:30 AM)",
        "Todas las comidas en la montaña y hospedaje en Refugio Base y Campo Alto",
        "Equipo de escalada completo (grampones, arnés, botas, piolet, casco, ropa técnica)",
        "Guía profesional de alta montaña + equipo de seguridad (radios y oxígeno)",
      ],
    },
  ],
  en: [
    {
      id: "senda-verde-conservacion",
      title: "Explore Senda Verde + Katari Waterfall",
      subtitle: "Rescued wildlife sanctuary (bears, wild cats & birds) + butterfly trail",
      category: "conservacion",
      duration: "Full Day (06:00 – 20:30)",
      difficulty: "Para toda la familia",
      location: "Yungas, Yolosa & Cotapata National Park",
      altitude: "1,200m ASL",
      image: GALLERY.sendaVerde[0],
      images: GALLERY.sendaVerde,
      videoDriveId: "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
      videoTestimonial: {
        touristName: "Jiwasa Travel Guests",
        country: "Real Video Testimonials",
        quote:
          "Meeting rescued Andean bears, jaguars, and cloud forest butterflies alongside guides deeply dedicated to conservation completely transforms how you travel.",
        videoThumbnail: driveImage("1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ", 800),
        videoDriveId: "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
        videoDriveIds: [
          "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
          "1b-PxByrsppo-y9HBCHwS9GWh7iy1ILau",
          "18BhTQ9GbMhZzTZDbg_n3iEv5EpskeAaO",
          "11lGrZQK-7o0ulBdAn4HtjFpoIc97P_Zi",
        ],
      },
      description:
        "An unforgettable day inside Bolivia's premier wildlife refuge. Visit Cotapata National Park headquarters, enjoy a locally grown cacao breakfast, hike the butterfly observation trail to Katari Waterfall, and experience the complete Senda Verde circuit (Basic + Andean Bears & Felines) ending with wild honey tasting.",
      highlights: [
        "Basic Tour + Andean Spectacled Bears & Wild Cats circuit (jaguars, pumas, ocelots)",
        "Guided butterfly trail (Blue Morpho, 88 butterfly) & Katari Waterfall",
        "Locally harvested cacao breakfast & wild native honey tasting",
        "Direct funding toward daily care for animals rescued from illegal trafficking",
      ],
      includes: [
        "Round-trip tourist transport from Plaza Isabel la Católica",
        "Senda Verde entrance (Basic + Bears & Felines) & Katari Waterfall pass",
        "Local cacao breakfast, lunch & honey tasting",
        "Certified Jiwasa guide, Senda Verde wildlife specialist & souvenir",
      ],
      featured: true,
    },
    {
      id: "vuelo-magico-mariposas",
      title: "Butterfly Tour: Magical Flight (Vuelo Mágico)",
      subtitle: "Ecotrekking, Senda Verde butterfly houses & Cedro Mayo waterfalls",
      category: "conservacion",
      duration: "Full Day (06:20 – 20:00)",
      difficulty: "Para toda la familia",
      location: "Yungas, Cedro Mayo & Senda Verde",
      altitude: "1,200 – 1,800m ASL",
      image: GALLERY.vueloMagico[0],
      images: GALLERY.vueloMagico,
      videoDriveId: "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
      videoTestimonial: {
        touristName: "Magical Flight Guests",
        country: "Real Video Testimonials",
        quote:
          "Watching iridescent Blue Morpho butterflies land gently near us and learning to log species with field guides was pure magic for the entire family.",
        videoThumbnail: driveImage("1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9", 800),
        videoDriveId: "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
        videoDriveIds: [
          "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
          "1ePPxkZo8IhAdO0vz88jNkGmfxq5Mxki7",
          "1IojD_gKkqR3oliPzwJM9jUij-33CP0AS",
        ],
      },
      description:
        "Step into the colorful microcosm of Bolivia's montane cloud forest. Visit Cabeza del Inca viewpoint, hike to Cedro Mayo Waterfalls with community guides, and explore Senda Verde's rewilding area and butterfly sanctuaries equipped with field checklists and professional photography.",
      highlights: [
        "Guided visit to Senda Verde butterfly sanctuaries & rewilding forest",
        "Ecotrekking along butterfly logging trails & Cedro Mayo waterfalls",
        "Printed field checklists & observation tools for butterflies and birds",
        "Local hot chocolate breakfast, lunch, trail snack & professional photos",
      ],
      includes: [
        "Round-trip transport from Plaza del Estudiante",
        "Senda Verde butterfly sanctuary & Cedro Mayo trail entrance fees",
        "Accredited guide, Senda Verde specialist & local community guide",
        "Observation gear, printed species guides, meals & professional photography",
      ],
      featured: true,
    },
    {
      id: "guardaparque-por-un-dia",
      title: "Park Ranger for a Day — Cotapata National Park",
      subtitle: "Guardians for a day, defenders forever! Supported by SERNAP",
      category: "conservacion",
      duration: "Full Day (06:30 – 19:30)",
      difficulty: "Moderado",
      location: "Cotapata National Park (PN-ANMI)",
      altitude: "2,200 – 4,600m ASL",
      image: GALLERY.guardaparque[0],
      images: GALLERY.guardaparque,
      videoDriveId: "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
      videoTestimonial: {
        touristName: "Park Ranger Participants",
        country: "Real Video Testimonials",
        quote:
          "Wearing the ranger vest and patrolling the alpine lagoons and Sillutinkara pre-Hispanic trail alongside Cotapata's park rangers gave us profound respect for conservation.",
        videoThumbnail: driveImage("1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS", 800),
        videoDriveId: "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
        videoDriveIds: [
          "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
          "1lNyung0YZRsYGiARsMGgIh8UpvAx1mjz",
        ],
      },
      description:
        "A one-of-a-kind conservation program organized by Jiwasa Travel with official support from SERNAP and Cotapata National Park. Receive ranger apparel and credentials, train in basic forest fire prevention, ropework, and first aid, and join real wildlife monitoring patrols across highland wetlands and the pre-Hispanic Sillutinkara trail.",
      highlights: [
        "Official Park Ranger for a Day uniform, credentials & field gear",
        "Basic forest firefighting, first aid & technical ropework workshops",
        "Bird & wildlife monitoring patrol across Cotapata alpine lagoons",
        "Guided medicinal plants & patrol walk along pre-Hispanic Sillutinkara trail",
      ],
      includes: [
        "Round-trip transport La Paz – Cotapata National Park – La Paz",
        "Park ranger vest, ID & field materials (radios, maps, field logs)",
        "Breakfast at La Cumbre ranger camp & park entrance passes",
        "Joint patrol with SERNAP park rangers, accredited guide & eco-souvenir",
      ],
      featured: true,
    },
    {
      id: "ruta-del-cafe-yungas",
      title: "Coffee Route: From Plantation to Heart",
      subtitle: "8-stage specialty coffee tour at Finca Shanti in the Bolivian Yungas",
      category: "cultura",
      duration: "Full Day (06:15 – 21:00)",
      difficulty: "Fácil",
      location: "Yungas — Finca Shanti & Chuspipata",
      altitude: "1,400 – 1,800m ASL",
      image: GALLERY.rutaCafe[0],
      images: GALLERY.rutaCafe,
      videoDriveId: "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
      videoTestimonial: {
        touristName: "Coffee Route Guests",
        country: "Real Video Testimonials",
        quote:
          "From mountain nurseries to wood-fire roasting and professional cupping at Finca Shanti — an inspiring day rich in aroma, learning, and community warmth.",
        videoThumbnail: driveImage("1_gLdJqMzntZctnLGfE1bmn3Pto8P7unI", 800),
        videoDriveId: "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
        videoDriveIds: [
          "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
          "14J8hCs_tP6OuLkVkbwDV7kw0GZ-UdK5o",
        ],
      },
      description:
        "Discover the origin of Bolivia's award-winning high-altitude coffee on an all-inclusive day expedition. Descend past Cabeza del Inca viewpoint to Finca Shanti and walk all eight stages of specialty coffee production — nurseries, harvesting, washing, solar drying, roasting, packaging, and cupping — finishing at Chuspipata viewpoint.",
      highlights: [
        "Guided walk across all 8 specialty coffee production areas at Finca Shanti",
        "Hands-on pulping, solar drying beds & artisanal roasting",
        "Professional coffee cupping & specialty tasting session",
        "Scenic stops at Cabeza del Inca & Chuspipata cloud forest viewpoints",
      ],
      includes: [
        "Round-trip tourist transport from Plaza Isabel la Católica",
        "Finca Shanti entrance & full 8-stage guided coffee circuit",
        "Breakfast, farm lunch, coffee cupping & souvenir",
        "Specialty coffee guide, accredited tour guide & first-aid kit",
      ],
      featured: true,
    },
    {
      id: "charquini-laguna-esmeralda",
      title: "Mount Charquini & Emerald Glacier Lagoon",
      subtitle: "Millenary Andean glaciers and turquoise lagoons in Cordillera Real",
      category: "aventura",
      duration: "Full Day (8 hours)",
      difficulty: "Moderado",
      location: "Cordillera Real, La Paz",
      altitude: "4,700 – 5,050m ASL",
      image: GALLERY.charquini[0],
      images: GALLERY.charquini,
      description:
        "One of Bolivia's most awe-inspiring high-altitude glacial hikes. Accompanied by veteran mountaineers guiding since 2016, trek to the striking turquoise Emerald Lagoon right below the hanging glacier walls of Mount Charquini (5,390m).",
      highlights: [
        "High-altitude glacier trek reaching over 5,000 meters above sea level",
        "360° panoramic vistas of the Cordillera Real & Huayna Potosí",
        "Controlled acclimatization pace led by certified mountain guides",
        "Unforgettable photography along the turquoise glacial waters",
      ],
      includes: [
        "Private round-trip mountain transportation",
        "Certified Jiwasa Travel mountain guide",
        "Trekking poles, wilderness first-aid kit & emergency oxygen",
        "Trail snack, hydration & expedition photography",
      ],
      featured: true,
    },
    {
      id: "camino-de-la-muerte",
      title: "Death Road & Yungas Waterfalls",
      subtitle: "Cloud-sea viewpoints, cliffside waterfalls & Bolivia's iconic descent",
      category: "aventura",
      duration: "Full Day (12 hours)",
      difficulty: "Moderado",
      location: "La Cumbre (4,700m) to Yolosa (1,200m)",
      altitude: "4,700 to 1,200m ASL",
      image: GALLERY.caminoMuerte[0],
      images: GALLERY.caminoMuerte,
      description:
        "Experience a dramatic ecological descent from Andean snow passes into the subtropical Yungas cloud forest. Pass beneath cliffside waterfalls and overlooks suspended above a sea of clouds with full safety escort logistics.",
      highlights: [
        "Panoramic descent from glaciated Andes to lush subtropical Yungas",
        "Cliffside waterfall crossings & breathtaking cloud-sea viewpoints",
        "Experienced lead guides trained in wilderness first response",
        "Full-time escort support vehicle & curated photography stops",
      ],
      includes: [
        "Tourist transport & dedicated escort support vehicle",
        "Accredited adventure expedition guide",
        "Full safety gear tailored to biking or scenic trekking modality",
        "Complete meals & wilderness first-aid kit",
      ],
    },
    {
      id: "copacabana-isla-del-sol",
      title: "Copacabana + Sun Island (Lake Titicaca)",
      subtitle: "Private lake cruise, Pilkokaina Temple, Inca Stairs & Yumani community",
      category: "cultura",
      duration: "Full Day or 2 Days / 1 Night",
      difficulty: "Fácil",
      location: "Copacabana & Lake Titicaca",
      altitude: "3,812m ASL",
      image: GALLERY.copacabana[0],
      images: GALLERY.copacabana,
      description:
        "Connect with the highest navigable lake in the world as a Full Day trip (07:30 – 21:30) or 2 Days / 1 Night stay. Cross the Strait of Tiquina, visit the Basilica of Copacabana, and cruise to sacred Sun Island to explore Pilkokaina Temple, the Inca Stairs, and the Fountain of Youth.",
      highlights: [
        "Lake navigation past Floating Islands to legendary Sun Island",
        "Guided walk at Pilkokaina Temple, Inca Stairs & Sacred Fountain",
        "Visit to Copacabana Basilica & panoramic Lake Titicaca viewpoints",
        "Optional overnight Sun Island stay with Cordillera Real sunrise views",
      ],
      includes: [
        "Round-trip land transport (La Paz – Copacabana) & Tiquina Strait ferry",
        "Lake boat transport to Sun Island & community entrance pass",
        "Breakfast & lunch (plus dinner & island lodging on 2D/1N)",
        "Accredited bilingual guide, souvenirs, photos & videos",
      ],
      featured: true,
    },
    {
      id: "tiwanaku-arqueologico",
      title: "Tiwanaku Archaeological Site & Puma Punku",
      subtitle: "Gate of the Sun, Kalasasaya Temple, Bennett Monolith & stone museums",
      category: "cultura",
      duration: "Full Day (07:30 – 18:00)",
      difficulty: "Fácil",
      location: "Tiwanaku, La Paz Altiplano",
      altitude: "3,850m ASL",
      image: GALLERY.tiwanaku[0],
      images: GALLERY.tiwanaku,
      description:
        "Journey into the spiritual capital of one of South America's most advanced pre-Inca civilizations. Explore the monumental Kalasasaya Temple, the Gate of the Sun, the Gate of the Moon, the enigmatic megaliths of Puma Punku, and the Lithic and Ceramic Museums.",
      highlights: [
        "Historical interpretation at Kalasasaya Temple & Semi-Subterranean Courtyard",
        "Close-up visit to the iconic Gate of the Sun & Gate of the Moon",
        "Exploration of precision megalithic stonework at Puma Punku",
        "Guided tour of the Lithic (Bennett Monolith) & Ceramic Museums",
      ],
      includes: [
        "Round-trip land transportation from La Paz",
        "Accredited guide specializing in Andean archaeology",
        "Traditional breakfast & lunch in Tiwanaku",
        "Personalized guidance throughout the archaeological complex",
      ],
    },
    {
      id: "valle-animas-palca",
      title: "Valley of the Spirits (Valle de las Ánimas)",
      subtitle: "Towering eroded clay spires & sweeping Andean panoramas",
      category: "naturaleza",
      duration: "Half Day or Full Day",
      difficulty: "Fácil",
      location: "Southern La Paz / Palca",
      altitude: "3,600 – 4,000m ASL",
      image: GALLERY.valleAnimas[0],
      images: GALLERY.valleAnimas,
      description:
        "Walk through a surreal labyrinth of towering spires carved by millennia of wind and rain just outside La Paz. Follow scenic trails surrounded by dramatic sandstone formations with commanding views of Mount Illimani.",
      highlights: [
        "Scenic hike amidst monumental geological spires & Andean canyons",
        "Sweeping viewpoints overlooking La Paz valley & Mount Illimani",
        "Geological & native high-altitude flora interpretation",
        "Ideal acclimatization hike before high Cordillera Real ascents",
      ],
      includes: [
        "Private round-trip transportation",
        "Accredited Jiwasa Travel guide",
        "Energizing trail snack & hydration",
        "Local access permits & trip photography",
      ],
    },
    {
      id: "huayna-potosi-cumbre",
      title: "Mount Huayna Potosí Summit (6,088m)",
      subtitle: "High-altitude alpine ascent with mountain refuges & full UIAA gear",
      category: "aventura",
      duration: "2 Days / 1 Night (or 3D/2N)",
      difficulty: "Desafiante",
      location: "Cordillera Real — Huayna Potosí",
      altitude: "4,700 to 6,088m ASL",
      image: GALLERY.huaynaPotosi[0],
      images: GALLERY.huaynaPotosi,
      description:
        "Summit one of the Andes' most iconic 6,000-meter peaks alongside Jiwasa Travel's founding mountaineering team. Depart from our La Paz office to Base Camp (4,700m), climb to High Camp (5,130m), and launch your midnight summit bid to witness sunrise at 6,088 meters.",
      highlights: [
        "6,088m Andean summit arrival at sunrise (approx. 06:00 AM)",
        "Overnight stays & hot mountain meals at Base & High Camp refuges",
        "Complete technical gear provided: crampons, ice axe, harness, boots & helmet",
        "High-altitude safety protocol with UHF/VHF radios, medical kit & oxygen",
      ],
      includes: [
        "Round-trip mountain transfer from Jiwasa Office (08:30 AM)",
        "All mountain meals & lodging at Base Camp and High Camp refuges",
        "Full technical climbing gear (crampons, boots, harness, ice axe, shell, helmet)",
        "Certified high-altitude mountain guide + safety equipment (radios & oxygen)",
      ],
    },
  ],
};

export const BILINGUAL_REVIEWS: Record<"es" | "en", Testimonial[]> = {
  es: [
    {
      id: "1",
      author: "Camila Valenzuela",
      country: "Chile",
      rating: 5,
      date: "Octubre 2024",
      experience: "Santuario Senda Verde & Cotapata",
      quote:
        "Viajar con Jiwasa no es solo hacer turismo; es aprender a ver la naturaleza con otros ojos. Su respeto por los animales y la pasión del guía al explicarnos sobre las mariposas y aves fue extraordinaria. Totalmente recomendados.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "2",
      author: "Markus & Sophie Schneider",
      country: "Alemania",
      rating: 5,
      date: "Agosto 2024",
      experience: "Nevado Charquini & Montaña",
      quote:
        "Conocimos a Jiwasa en su oficina de la calle Sagárnaga. Desde el primer minuto nos transmitieron una seguridad impecable gracias a su trayectoria como montañistas. La comida, la logística y la calidez humana fueron insuperables.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "3",
      author: "Diego Morales",
      country: "Bolivia",
      rating: 5,
      date: "Diciembre 2024",
      experience: "Tour de Mariposas: Vuelo Mágico",
      quote:
        "Llevé a mi familia y a mis hijos. Ver a los niños fascinados con las mariposas y el bosque nuboso fue el mejor regalo. Es un orgullo ver una operadora boliviana con tanto compromiso de conservación.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "4",
      author: "Marie Dubois",
      country: "Francia",
      rating: 5,
      date: "Enero 2025",
      experience: "Copacabana & Isla del Sol",
      quote:
        "Un servicio de primer nivel. El respeto por las comunidades locales y el conocimiento histórico de nuestro guía en la Isla del Sol hicieron del viaje algo mágico. Gracias Jiwasa.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
  ],
  en: [
    {
      id: "1",
      author: "Camila Valenzuela",
      country: "Chile",
      rating: 5,
      date: "October 2024",
      experience: "Senda Verde Sanctuary & Cotapata",
      quote:
        "Traveling with Jiwasa is not just sightseeing; it is learning to see nature through completely different eyes. Their genuine respect for animals and the guide's passion when explaining cloud forest butterflies was unmatched. Highly recommended.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "2",
      author: "Markus & Sophie Schneider",
      country: "Germany",
      rating: 5,
      date: "August 2024",
      experience: "Mount Charquini & High Andes",
      quote:
        "We met Jiwasa in their office on Sagárnaga Street. From minute one, they transmitted total safety thanks to their background as certified mountaineers. The food, camp logistics, and human warmth were second to none.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "3",
      author: "Diego Morales",
      country: "Bolivia",
      rating: 5,
      date: "December 2024",
      experience: "Butterfly Tour: Magical Flight",
      quote:
        "I took my wife and young children. Watching the kids fascinated by live butterflies and the cloud forest was priceless. It is truly inspiring to see a Bolivian operator with such serious conservation ethics.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
    {
      id: "4",
      author: "Marie Dubois",
      country: "France",
      rating: 5,
      date: "January 2025",
      experience: "Copacabana & Sun Island",
      quote:
        "A truly first-rate experience. Their deep respect for local indigenous communities and our guide's historical knowledge made Lake Titicaca come alive. Thank you Jiwasa Travel.",
      reviewUrl:
        "https://www.tripadvisor.es/Attraction_Review-g294072-d26325135-Reviews-Jiwasa_Travel-La_Paz_La_Paz_Department.html",
    },
  ],
};

export const BILINGUAL_FAQS: Record<"es" | "en", FAQItem[]> = {
  es: [
    {
      category: "Reservas",
      question: "¿Con cuánta anticipación debo reservar mi experiencia?",
      answer:
        "Recomendamos reservar con al menos 48 a 72 horas de anticipación para tours de un día, y al menos 1 a 2 semanas para expediciones de varios días (como Huayna Potosí o programas completos en Copacabana e Isla del Sol), para asegurar los permisos en áreas protegidas y transporte.",
    },
    {
      category: "Preparación",
      question: "¿Qué condición física se requiere para los tours?",
      answer:
        "Contamos con actividades para todos los perfiles: desde paseos familiares suaves y aptos para niños y adultos mayores en Senda Verde, Vuelo Mágico, Ruta del Café o Tiwanaku, hasta ascensos de alta montaña como Charquini y Huayna Potosí. En cada ficha indicamos el nivel de exigencia.",
    },
    {
      category: "Ética y Conservación",
      question: "¿Cuál es la política de Jiwasa Travel respecto a la fauna silvestre?",
      answer:
        "Tenemos una estricta política de bienestar animal: nunca permitimos contacto físico perjudicial, alimentación no autorizada ni persecución de fauna. Trabajamos de la mano con SERNAP, el PN-ANMI Cotapata y Senda Verde, fomentando la observación respetuosa y luchando contra el tráfico ilegal de especies.",
    },
    {
      category: "Ubicación",
      question: "¿Dónde puedo visitarlos personalmente en La Paz?",
      answer:
        "Nuestra oficina principal está ubicada en la histórica y céntrica calle Sagárnaga #380, Oficina 2, en el corazón turístico de La Paz, a pasos de la Iglesia de San Francisco.",
    },
    {
      category: "Pagos",
      question: "¿Qué métodos de pago aceptan?",
      answer:
        "Aceptamos transferencias bancarias locales (código QR / transferencia directa en Bolivia), pagos con tarjeta de crédito/débito internacional, PayPal y efectivo en nuestra oficina.",
    },
  ],
  en: [
    {
      category: "Bookings",
      question: "How far in advance should I book my expedition?",
      answer:
        "We recommend booking at least 48 to 72 hours in advance for day excursions, and 1 to 2 weeks for multi-day expeditions (such as Huayna Potosí or overnight Copacabana & Sun Island stays), to coordinate protected area permits, certified guides, and private transport.",
    },
    {
      category: "Fitness & Gear",
      question: "What physical fitness level is required for your tours?",
      answer:
        "We offer routes suitable for every fitness profile: from gentle, family-friendly outings at Senda Verde, Magical Flight, Coffee Route, or Tiwanaku, to high-altitude alpine climbs on Mount Charquini and Huayna Potosí. Every tour card displays its exact difficulty level.",
    },
    {
      category: "Conservation Ethics",
      question: "What is Jiwasa Travel's policy regarding wildlife encounters?",
      answer:
        "We adhere to strict animal welfare standards: zero harmful physical contact, no unauthorized feeding, and no harassment of wild fauna. We work exclusively alongside SERNAP, Cotapata National Park, and Senda Verde Sanctuary, fostering non-intrusive observation and combating wildlife trafficking.",
    },
    {
      category: "Location",
      question: "Where can I visit your office in La Paz?",
      answer:
        "Our main office is located on the historic and central Sagárnaga Street #380, Office 2, in the tourist heart of La Paz, just steps away from San Francisco Church.",
    },
    {
      category: "Payments",
      question: "What payment methods do you accept?",
      answer:
        "We accept international credit/debit cards, PayPal, bank wire transfers, local QR payments in Bolivia, and cash in both Bolivianos (BOB) and US Dollars (USD) at our office.",
    },
  ],
};

// Aliases for backwards compatibility
export const EXPERIENCES = BILINGUAL_EXPERIENCES.es;
export const TESTIMONIALS = BILINGUAL_REVIEWS.es;
export const FAQS = BILINGUAL_FAQS.es;
export const HISTORY_PARAGRAPHS = BILINGUAL_HISTORY.es;
export const MISSION = BILINGUAL_MISSION.es;
export const VISION = BILINGUAL_VISION.es;
export const OBJECTIVES = BILINGUAL_OBJECTIVES.es;

export const BILINGUAL_TESTIMONIALS = BILINGUAL_REVIEWS;
export const BILINGUAL_DESTINATIONS: Record<"es" | "en", Destination[]> = {
  es: [
    {
      id: "parque-cotapata",
      name: "Parque Nacional ANMI Cotapata",
      region: "La Paz / Yungas",
      altitude: "1,100 – 5,600 msnm",
      image: driveImage("1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS"),
      description:
        "Un corredor biológico excepcional que conecta las nieves eternas de la Cordillera Real con la selva de montaña.",
      attractions: ["Guardaparque por un Día", "Sillutinkara", "Aves de Bosque Nuboso"],
    },
    {
      id: "senda-verde",
      name: "Santuario Senda Verde",
      region: "Yolosa, Coroico",
      altitude: "1,200 msnm",
      image: driveImage("1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ"),
      description: "El mayor referente de rescate y bienestar animal en Bolivia.",
      attractions: ["Osos Jukumari y Felinos", "Mariposarios", "Cascada Katari"],
    },
  ],
  en: [
    {
      id: "parque-cotapata",
      name: "Cotapata National Park (PN-ANMI)",
      region: "La Paz / Yungas Corridor",
      altitude: "1,100 – 5,600 meters",
      image: driveImage("1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS"),
      description:
        "An extraordinary biological corridor connecting glaciated Andean crests with sub-tropical mountain rainforests.",
      attractions: ["Park Ranger for a Day", "Sillutinkara Trail", "Cloud Forest Birding"],
    },
    {
      id: "senda-verde",
      name: "Senda Verde Wildlife Sanctuary",
      region: "Yolosa, Coroico",
      altitude: "1,200 meters",
      image: driveImage("1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ"),
      description: "Bolivia's leading pioneer in animal rescue, rehabilitation, and wildlife welfare.",
      attractions: ["Andean Bears & Wild Cats", "Butterfly Houses", "Katari Waterfall"],
    },
  ],
};
export const DESTINATIONS = BILINGUAL_DESTINATIONS.es;
