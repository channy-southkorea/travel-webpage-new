import TravelCard from './TravelCard';

const reviews = [
  {
    id: '1',
    location: 'Japan',
    region: 'Asia',
    title: 'A Perfect 3-Day Business Trip in Tokyo',
    excerpt: 'Discover the best local spots for dining and relaxing after a busy day in Tokyo\'s business district. From hidden ramen bars in Ginza to rooftop lounges with skyline views.',
    image: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    author: 'Kenji Suzuki',
    readTime: '5 min read'
  },
  {
    id: '2',
    location: 'France',
    region: 'Europe',
    title: 'Hidden Gems of Parisian Alleys',
    excerpt: 'Escape the tourist traps and explore the authentic, quiet streets of Paris like a true local. Find out where to get the freshest croissants and the best vintage books.',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    author: 'Marie Dubois',
    readTime: '7 min read'
  },
  {
    id: '3',
    location: 'USA',
    region: 'North America',
    title: 'Road Trip Through the American Southwest',
    excerpt: 'An unforgettable journey through the grand canyons and vast deserts of the United States. Tips for the best camping spots and scenic lookout points.',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    author: 'James Wilson',
    readTime: '12 min read'
  },
  {
    id: '4',
    location: 'Morocco',
    region: 'Africa',
    title: 'The Magic of the Sahara Desert',
    excerpt: 'Experience the silence of the dunes and the hospitality of the Berber people. A guide to stargazing and camel trekking in the heart of Morocco.',
    image: 'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80',
    author: 'Amira Saidi',
    readTime: '9 min read'
  },
  {
    id: '5',
    location: 'Italy',
    region: 'Europe',
    title: 'Under the Tuscan Sun: A Culinary Journey',
    excerpt: 'Exploring the vineyards and olive groves of Tuscany. Learn the secrets of authentic home-cooked Italian pasta and world-class wine tasting.',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80',
    author: 'Luca Rossi',
    readTime: '6 min read'
  },
  {
    id: '6',
    location: 'New Zealand',
    region: 'Oceania',
    title: 'Hiking the Southern Alps',
    excerpt: 'A firsthand account of traversing the dramatic landscapes of New Zealands South Island. Glaciers, turquoise lakes, and mountain peaks await.',
    image: 'https://images.unsplash.com/photo-1440445622501-1907cb5b7501?auto=format&fit=crop&w=800&q=80',
    author: 'Sarah Jenkins',
    readTime: '15 min read'
  }
];

export default function TravelGrid() {
  return (
    <section id="reviews-grid" className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {reviews.map((review, index) => (
          <TravelCard 
            key={review.id}
            id={review.id}
            location={review.location}
            region={review.region}
            title={review.title}
            excerpt={review.excerpt}
            image={review.image}
            author={review.author}
            readTime={review.readTime}
            delay={index * 0.1}
          />
        ))}
      </div>
      
      <div className="mt-24 text-center">
        <button className="px-12 py-5 bg-slate-900 text-white font-black text-xs uppercase tracking-[0.3em] rounded-full hover:bg-blue-600 transition-all hover:shadow-2xl active:scale-95 cursor-pointer">
          View More Stories
        </button>
      </div>
    </section>
  );
}
