import { useState, useEffect } from 'react';
import { Globe, ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const continents = [
  {
    name: 'Asia',
    countries: ['Japan', 'China', 'Vietnam', 'Thailand', 'South Korea']
  },
  {
    name: 'Europe',
    countries: ['France', 'Italy', 'United Kingdom', 'Germany', 'Spain']
  },
  {
    name: 'North America',
    countries: ['USA', 'Canada', 'Mexico', 'Cuba', 'Jamaica']
  },
  {
    name: 'South America',
    countries: ['Brazil', 'Argentina', 'Peru', 'Chile', 'Colombia']
  },
  {
    name: 'Africa',
    countries: ['Egypt', 'South Africa', 'Morocco', 'Kenya', 'Tanzania']
  },
  {
    name: 'Oceania',
    countries: ['Australia', 'New Zealand', 'Fiji', 'Papua New Guinea', 'Samoa']
  }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = () => setActiveDropdown(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <header id="main-header" className="h-20 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="w-8 h-8 bg-black rounded flex items-center justify-center transition-transform group-hover:rotate-6">
          <div className="w-4 h-4 border-2 border-white rounded-full"></div>
        </div>
        <span className="text-2xl font-black text-slate-900 tracking-tight font-display">
          GLOBETROTTER<span className="text-black">.</span>
        </span>
      </div>
      
      <nav className="hidden lg:flex h-full">
        <div className="flex border-l border-slate-200">
          {continents.map((continent) => (
            <div 
              key={continent.name} 
              className="relative group h-full"
              onMouseEnter={() => setActiveDropdown(continent.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className={`px-6 flex items-center h-full border-r border-slate-200 font-bold text-[10px] uppercase tracking-widest transition-colors ${
                activeDropdown === continent.name ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50'
              }`}>
                {continent.name}
              </button>

              <AnimatePresence>
                {activeDropdown === continent.name && (
                  <motion.div 
                    initial={{ opacity: 0, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 0 }}
                    className="absolute left-[-1px] top-full w-48 bg-white border border-slate-200 shadow-2xl py-2 z-50"
                  >
                    {continent.countries.map((country) => (
                      <a 
                        key={country}
                        href="#" 
                        className="block px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                      >
                        {country}
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile toggle */}
      <div className="lg:hidden flex items-center">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-slate-500 p-2"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-20 left-0 right-0 lg:hidden bg-white border-b border-slate-200 z-40 overflow-hidden"
          >
            <div className="p-4 space-y-6">
              {continents.map((continent) => (
                <div key={continent.name + '-mobile'} className="space-y-2">
                  <div className="text-xs font-black uppercase tracking-widest text-blue-600">{continent.name}</div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {continent.countries.map((country) => (
                      <a key={country} href="#" className="text-xs font-bold text-slate-500 hover:text-blue-600">
                        {country}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
