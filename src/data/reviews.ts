export interface Review {
  id: string;
  quote: string;
  name: string;
  context?: string;
}

export const reviews: Review[] = [
  {
    id: 'r1',
    quote:
      'One of the best restaurants I had ever visited, great food and lovely staff.',
    name: 'Amrutasnata Ray',
  },
  {
    id: 'r2',
    quote:
      'The atmosphere and food was really good. The staff was very cordial and sweet.',
    name: 'Swati Samal',
  },
  {
    id: 'r3',
    quote: 'Beautiful ambience, amazing food and attentive service.',
    name: 'Ainarani Behera',
  },
  {
    id: 'r4',
    quote:
      'The rooftop view at sunset is unreal. We stayed for dinner and the night only got better.',
    name: 'Debasish Mohanty',
    context: 'Visited for dinner',
  },
  {
    id: 'r5',
    quote:
      'Perfect place for a celebration. The cocktails were balanced and the service never missed a beat.',
    name: 'Priyanka Das',
    context: 'Birthday dinner',
  },
];
