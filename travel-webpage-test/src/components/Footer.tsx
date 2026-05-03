import { Globe, Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="h-auto lg:h-32 bg-slate-900 text-white flex flex-col lg:flex-row items-center px-6 lg:px-12 py-8 lg:py-0 justify-between mt-auto">
      <div className="flex flex-col md:flex-row items-center gap-6 lg:gap-12 mb-6 lg:mb-0">
        <div className="flex items-center gap-3 opacity-60">
          <div className="w-5 h-5 border border-white rounded-full flex items-center justify-center">
            <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
          </div>
          <span className="text-[10px] uppercase font-black tracking-[0.3em]">Est. 2024</span>
        </div>
        <div className="hidden md:block h-6 w-[1px] bg-slate-700"></div>
        <span className="text-slate-400 text-[11px] font-bold uppercase tracking-wider max-w-sm text-center md:text-left">
          Global travel insights and monetization platform
        </span>
      </div>
      
      <div className="text-center lg:text-right">
        <div className="text-sm font-black uppercase tracking-[0.2em] mb-2 text-slate-300">감사합니다</div>
        <div className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">
          &copy; {currentYear} GLOBETROTTER. ALL RIGHTS RESERVED.
        </div>
      </div>
    </footer>
  );
}
