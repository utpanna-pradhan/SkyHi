export const WHATSAPP_NUMBER = '919827464640';
export const PHONE = '+91 98274 64640';
export const PHONE_TEL = '+919827464640';
export const ADDRESS =
  'Plot No 461, K3, Kalinga Nagar, above Stark The Muscle Factory, Ghatikia, Bhubaneswar, Odisha 751029';
export const MAPS_QUERY = 'SKY HI Rooftop Restaurant Ghatikia Bhubaneswar Odisha 751029';
export const INSTAGRAM_URL = 'https://instagram.com';
export const INSTAGRAM_HANDLE = '@SKYHI';
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/search?q=SKY+HI+Rooftop+Restaurant+Bhubaneswar';

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAPS_QUERY
)}`;
