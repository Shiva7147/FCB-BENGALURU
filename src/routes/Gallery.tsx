import React, { useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Lightbox } from '../components/Lightbox';
import { useAdmin } from '../context/AdminContext';
import { Maximize2, Calendar, Tag } from 'lucide-react';

export const Gallery: React.FC = () => {
  const { gallery } = useAdmin();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Screenings', 'Matchdays'];

  const filteredItems = gallery.filter(item =>
    selectedCategory === 'All' ? true : item.category === selectedCategory
  );

  return (
    <div className="pt-24 pb-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <SectionHeader
        badge="BENGALURU CULÉS MEDIA"
        title="FC Barcelona Supporters Gallery"
        subtitle="Unforgettable matchday moments, screening celebrations, pyro atmosphere, and turf battles captured in Namma Bengaluru."
      />

      {/* Photo Collection Point of Contact Banner */}
      <div className="p-4 rounded-2xl bg-white/5 border border-[#EDBB00]/40 text-center text-xs text-gray-300 max-w-2xl mx-auto flex items-center justify-center space-x-2">
        <span className="font-bold text-[#EDBB00]">📸 Photo Submissions:</span>
        <span>Have matchday photos or videos? Contact <strong className="text-white font-mono">Anudeep (+91 7993866087)</strong> to feature in our gallery.</span>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
              selectedCategory === cat
                ? 'bg-gradient-to-r from-[#EDBB00] to-[#B8860B] text-[#060e1a] shadow-lg scale-105'
                : 'bg-white/5 text-gray-300 hover:bg-white/10'
            }`}
          >
            {cat === 'All' ? `View All Photos (${gallery.length})` : cat}
          </button>
        ))}
      </div>

      {/* Pure Photo Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredItems.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setLightboxIndex(idx)}
            className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#071120] cursor-pointer shadow-xl transition-all duration-300 hover:border-[#EDBB00]/60 hover:-translate-y-1 aspect-[4/3]"
          >
            <img
              src={item.imageUrl}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors" />
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-4 h-4 text-[#EDBB00]" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Viewer (Rule #13) */}
      {lightboxIndex !== null && (
        <Lightbox
          items={filteredItems}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={(newIdx) => setLightboxIndex(newIdx)}
        />
      )}

    </div>
  );
};
