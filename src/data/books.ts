import dad from '../assets/books/dad.jpg';
import mom from '../assets/books/mom.jpg';
import park from '../assets/books/park.jpg';

export const books = [
  {
    title: 'Adventures with Dad',
    blurb: 'Scrambled eggs, puddle jumping, and wishing on stars.',
    url: 'https://www.amazon.com/dp/B0HQF9P28Q',
    price: '$9.99',
    cover: dad,
    accent: 'var(--coral)',
  },
  {
    title: 'Adventures with Mom',
    blurb: 'Smoothies, cookie dough, dance breaks, and the dog.',
    url: 'https://www.amazon.com/dp/B0HRX2227H',
    price: '$9.99',
    cover: mom,
    accent: 'var(--sunshine)',
  },
  {
    title: 'Adventures at the Park',
    blurb: 'Ducks, a nest in a tree, and one big splash. A real family day outdoors.',
    url: '', // TODO: pega el link de Amazon cuando esté publicado
    price: '$9.99',
    cover: park,
    accent: 'var(--lime)',
  },
];
