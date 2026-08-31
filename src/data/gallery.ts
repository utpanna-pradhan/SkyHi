export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  span: 'tall' | 'wide' | 'normal';
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.pexels.com/photos/14471525/pexels-photo-14471525.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Stylish rooftop bar at night with city skyline',
    title: 'Rooftop Bar',
    span: 'tall',
  },
  {
    id: 'g2',
    src: 'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Gourmet plated meal with vegetables and sauce',
    title: 'Plated to Perfection',
    span: 'wide',
  },
  {
    id: 'g3',
    src: 'https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two vibrant cocktails with berries and ice',
    title: 'Signature Cocktails',
    span: 'normal',
  },
  {
    id: 'g4',
    src: 'https://images.pexels.com/photos/4997854/pexels-photo-4997854.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Dark atmospheric restaurant interior with candles',
    title: 'Evening Ambience',
    span: 'normal',
  },
  {
    id: 'g5',
    src: 'https://images.pexels.com/photos/38036202/pexels-photo-38036202.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two hands clinking wine glasses at a dimly lit restaurant',
    title: 'Good Nights',
    span: 'tall',
  },
  {
    id: 'g6',
    src: 'https://images.pexels.com/photos/10802332/pexels-photo-10802332.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Wood-fired margherita pizza with fresh basil',
    title: 'From the Kitchen',
    span: 'wide',
  },
  {
    id: 'g7',
    src: 'https://images.pexels.com/photos/35005900/pexels-photo-35005900.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Warm dimly lit rooftop bar with patrons enjoying drinks',
    title: 'Golden Hour',
    span: 'normal',
  },
  {
    id: 'g8',
    src: 'https://images.pexels.com/photos/17303315/pexels-photo-17303315.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Two people celebrating with a toast over appetizers',
    title: 'Celebrations',
    span: 'normal',
  },
];

export const instagramImages: string[] = [
  'https://images.pexels.com/photos/14471525/pexels-photo-14471525.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/36630828/pexels-photo-36630828.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/4997854/pexels-photo-4997854.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/5031943/pexels-photo-5031943.jpeg?auto=compress&cs=tinysrgb&w=600',
  'https://images.pexels.com/photos/34932080/pexels-photo-34932080.jpeg?auto=compress&cs=tinysrgb&w=600',
];
