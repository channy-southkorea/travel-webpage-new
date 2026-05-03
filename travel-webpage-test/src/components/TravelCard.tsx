import { MapPin, ArrowUpRight, Clock, User } from 'lucide-react';
import { motion } from 'motion/react';

interface TravelCardProps {
  key?: string | number;
  id: string;
  location: string;
  region: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  readTime: string;
  delay?: number;
}

export default function TravelCard({ 
  location, 
  title, 
  excerpt, 
  image, 
  delay = 0 
}: TravelCardProps) {
  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden group cursor-pointer hover:border-blue-200 hover:shadow-xl transition-all duration-300"
    >
      <div className="h-56 bg-slate-200 relative overflow-hidden">
        <img 
          src={image} 
          alt={location} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/40 to-transparent group-hover:from-blue-900/60 transition-colors duration-500"></div>
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1.5 bg-white text-[10px] font-black uppercase tracking-widest text-blue-700 rounded shadow-sm">
            {location}
          </span>
        </div>
      </div>

      <div className="p-8">
        <h3 className="text-xl font-black text-slate-900 mb-3 leading-tight group-hover:text-blue-600 transition-colors font-display">
          {title}
        </h3>
        <p className="text-sm font-medium text-slate-500 mb-6 line-clamp-2 leading-relaxed">
          {excerpt}
        </p>
        <div className="flex items-center gap-3 text-blue-600 font-black text-[10px] uppercase tracking-[0.2em] group-hover:gap-5 transition-all">
          Read Review <div className="w-6 h-[2px] bg-blue-600"></div>
        </div>
      </div>
    </motion.article>
  );
}
