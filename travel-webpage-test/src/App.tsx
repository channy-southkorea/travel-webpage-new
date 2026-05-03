/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TravelGrid from './components/TravelGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <div id="app-container" className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow flex flex-col">
        <Hero />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-24 w-full">
          <TravelGrid />
        </div>
      </main>

      <Footer />
    </div>
  );
}
