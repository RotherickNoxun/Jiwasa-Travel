export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  category: 'conservacion' | 'aventura' | 'naturaleza' | 'cultura' | 'montana' | 'biodiversidad';
  duration: string;
  difficulty: 'Fácil' | 'Moderado' | 'Desafiante' | 'Para toda la familia';
  location: string;
  image: string;
  images: string[]; // Carousel of high-res photos
  videoDriveId?: string; // Primary inline autoplay preview MP4 ID from Google Drive
  videoUrl?: string; // Video preview on hover
  videoTestimonial?: {
    touristName: string;
    country: string;
    quote: string;
    videoThumbnail: string;
    videoDriveId?: string;
    videoDriveIds?: string[];
    videoUrl?: string;
  };
  altitude?: string;
  priceFrom?: string;
  description: string;
  highlights: string[];
  includes: string[];
  featured?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  altitude: string;
  image: string;
  description: string;
  attractions: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  country: string;
  avatar?: string;
  rating: number;
  date: string;
  experience: string;
  quote: string;
  reviewUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  experienceInterest: string;
  travelDate: string;
  groupSize: string;
  message: string;
}
