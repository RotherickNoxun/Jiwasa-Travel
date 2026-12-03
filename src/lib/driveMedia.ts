/**
 * Google Drive direct media helpers (zero local downloads — streams directly from Google Drive CDN).
 *
 * - Images: https://lh3.googleusercontent.com/d/<FILE_ID>=w<WIDTH>
 *   Fast direct CDN JPEG/WebP delivery without cookie/redirect walls.
 * - Videos: https://drive.usercontent.google.com/download?id=<FILE_ID>&export=download&confirm=t
 *   Direct HTTP 206 byte-range MP4 streaming for native HTML5 inline autoplay.
 */

export function driveImage(fileId: string, width = 1400): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w${width}`;
}

export function driveVideo(fileId: string): string {
  return `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`;
}

export function driveVideoPreview(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

export interface DriveVideoItem {
  id: string;
  tourId: string;
  tourLabel: { es: string; en: string };
  caption: { es: string; en: string };
  posterImageId: string;
}

/**
 * All 11 curated MP4 videos directly from Jiwasa Travel's official Google Drive.
 * Mapped coherently to their corresponding tours for inline autoplay.
 */
export const DRIVE_VIDEOS: DriveVideoItem[] = [
  // SENDA VERDE (4 MP4 testimonials)
  {
    id: "1nUwg27b_FJM86vlne0pD2N4z_u5u1lBL",
    tourId: "senda-verde-conservacion",
    tourLabel: { es: "Santuario Senda Verde", en: "Senda Verde Sanctuary" },
    caption: {
      es: "Experiencia real en el Santuario Senda Verde y Cascada Katari",
      en: "Real traveler experience at Senda Verde Sanctuary & Katari Waterfall",
    },
    posterImageId: "1wujeHVS5dyn7CsdpWaKr4zlL_ZG9T4gJ",
  },
  {
    id: "1b-PxByrsppo-y9HBCHwS9GWh7iy1ILau",
    tourId: "senda-verde-conservacion",
    tourLabel: { es: "Santuario Senda Verde", en: "Senda Verde Sanctuary" },
    caption: {
      es: "Testimonio de viajeros tras conocer a los osos jukumari y felinos",
      en: "Traveler testimonial after meeting rescued Andean bears & wild cats",
    },
    posterImageId: "1n7alkNEYnb9-vBFZYO5noMq-32TOLTkx",
  },
  {
    id: "18BhTQ9GbMhZzTZDbg_n3iEv5EpskeAaO",
    tourId: "senda-verde-conservacion",
    tourLabel: { es: "Santuario Senda Verde", en: "Senda Verde Sanctuary" },
    caption: {
      es: "Conservación activa y turismo regenerativo en los Yungas",
      en: "Active conservation and regenerative tourism in the Yungas",
    },
    posterImageId: "1SbdBdykU05GS1rhBabLHeUDqCYvf8MW4",
  },
  {
    id: "11lGrZQK-7o0ulBdAn4HtjFpoIc97P_Zi",
    tourId: "senda-verde-conservacion",
    tourLabel: { es: "Santuario Senda Verde", en: "Senda Verde Sanctuary" },
    caption: {
      es: "Recorrido guiado junto a especialistas de fauna silvestre",
      en: "Guided wildlife tour with sanctuary conservation specialists",
    },
    posterImageId: "1_0aOrvjlw7Q_7my5Dxn5ATiWADWsU6WV",
  },

  // VUELO MÁGICO — TOUR DE MARIPOSAS (3 MP4 testimonials)
  {
    id: "1hafT08hHg5F1Rn5bnCdFxqx36HbtIlIQ",
    tourId: "vuelo-magico-mariposas",
    tourLabel: { es: "Vuelo Mágico (Mariposas)", en: "Magical Flight (Butterflies)" },
    caption: {
      es: "Testimonio real en los mariposarios y senderos de Cedro Mayo",
      en: "Real testimonial along the butterfly houses & Cedro Mayo trails",
    },
    posterImageId: "1xxqdjdnr2M0Y5gkHn2wNLt6hghhTncJ9",
  },
  {
    id: "1ePPxkZo8IhAdO0vz88jNkGmfxq5Mxki7",
    tourId: "vuelo-magico-mariposas",
    tourLabel: { es: "Vuelo Mágico (Mariposas)", en: "Magical Flight (Butterflies)" },
    caption: {
      es: "Encuentro cercano con mariposas vivas del bosque nuboso",
      en: "Up-close encounter with live cloud forest butterflies",
    },
    posterImageId: "1C__D-jEgTPQ2hbqfILlisQxkPpDKgG6K",
  },
  {
    id: "1IojD_gKkqR3oliPzwJM9jUij-33CP0AS",
    tourId: "vuelo-magico-mariposas",
    tourLabel: { es: "Vuelo Mágico (Mariposas)", en: "Magical Flight (Butterflies)" },
    caption: {
      es: "Ecotrekking educativo e interpretación de biodiversidad",
      en: "Educational ecotrekking and living biodiversity interpretation",
    },
    posterImageId: "1H5ifhBcfeQTNi2m7_os7t0HyWpU8JZ4g",
  },

  // GUARDAPARQUE POR UN DÍA — PN-ANMI COTAPATA (2 MP4 testimonials)
  {
    id: "1Z3h2VfcuK0yCMneN1TBye9AzFuw5z7QQ",
    tourId: "guardaparque-por-un-dia",
    tourLabel: { es: "Guardaparque por un Día", en: "Park Ranger for a Day" },
    caption: {
      es: "Patrullaje y monitoreo junto a guardaparques del PN-ANMI Cotapata",
      en: "Patrol & wildlife monitoring alongside Cotapata National Park rangers",
    },
    posterImageId: "1JGsS71sb7WRHnTtZHg3rghoT98yKVUbS",
  },
  {
    id: "1lNyung0YZRsYGiARsMGgIh8UpvAx1mjz",
    tourId: "guardaparque-por-un-dia",
    tourLabel: { es: "Guardaparque por un Día", en: "Park Ranger for a Day" },
    caption: {
      es: "¡Guardianes por un día, defensores para siempre en Cotapata!",
      en: "Guardians for a day, defenders forever in Cotapata!",
    },
    posterImageId: "1eCQbQHUi7MBiUbPP6sNOjsgMRjjIWHtR",
  },

  // RUTA DEL CAFÉ — FINCA SHANTI (2 MP4 testimonials)
  {
    id: "1BmYfyDudHhFHLjS--YCMd9S4qOXpaOpZ",
    tourId: "ruta-del-cafe-yungas",
    tourLabel: { es: "Ruta del Café", en: "Coffee Route" },
    caption: {
      es: "Del cafetal al corazón: cosecha, tostado y cata en Finca Shanti",
      en: "From bean to heart: harvest, roasting & cupping at Finca Shanti",
    },
    posterImageId: "1_gLdJqMzntZctnLGfE1bmn3Pto8P7unI",
  },
  {
    id: "14J8hCs_tP6OuLkVkbwDV7kw0GZ-UdK5o",
    tourId: "ruta-del-cafe-yungas",
    tourLabel: { es: "Ruta del Café", en: "Coffee Route" },
    caption: {
      es: "Experiencia comunitaria de café de especialidad en los Yungas",
      en: "Community specialty coffee experience in the Bolivian Yungas",
    },
    posterImageId: "1o_lm_lq_lw3v-c_0q_lAHJKd769en0DT",
  },
];

export function getTourVideos(tourId: string): DriveVideoItem[] {
  return DRIVE_VIDEOS.filter((v) => v.tourId === tourId);
}
