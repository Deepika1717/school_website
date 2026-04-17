'use client';
import { useState, useEffect } from 'react';
import { fetchGallery } from '@/lib/api';

const ACADEMIC_CATEGORIES = ['All', 'Hackathons', 'Quizzes', 'Science Expo'];
const NON_ACADEMIC_CATEGORIES = ['All', 'Sports', 'Dance', 'Music', 'Cultural Events', 'Farewell', 'Independence Day', 'Republic Day'];

// Placeholder gallery items shown when DB is empty
const placeholderItems = [
  { id: 1, title: 'Annual Hackathon 2024', type: 'ACADEMIC', category: 'Hackathons', image_url: null },
  { id: 2, title: 'Science Expo — Grade 9', type: 'ACADEMIC', category: 'Science Expo', image_url: null },
  { id: 3, title: 'Inter-School Quiz Bowl', type: 'ACADEMIC', category: 'Quizzes', image_url: null },
  { id: 4, title: 'Sports Day 2024', type: 'NON_ACADEMIC', category: 'Sports', image_url: null },
  { id: 5, title: 'Cultural Night Performances', type: 'NON_ACADEMIC', category: 'Cultural Events', image_url: null },
  { id: 6, title: 'Republic Day Celebration', type: 'NON_ACADEMIC', category: 'Republic Day', image_url: null },
];

const colorMap = {
  Hackathons: 'from-blue-400 to-secondary',
  Quizzes: 'from-purple-400 to-purple-600',
  'Science Expo': 'from-green-400 to-green-600',
  Sports: 'from-orange-400 to-red-500',
  Dance: 'from-pink-400 to-pink-600',
  Music: 'from-yellow-400 to-orange-500',
  'Cultural Events': 'from-teal-400 to-teal-600',
  Farewell: 'from-rose-400 to-rose-600',
  'Independence Day': 'from-amber-400 to-orange-500',
  'Republic Day': 'from-primary to-secondary',
};

export default function GalleryPage() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState('ACADEMIC');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    fetchGallery().then(data => setItems(data.length ? data : placeholderItems)).catch(() => setItems(placeholderItems));
  }, []);

  const categories = type === 'ACADEMIC' ? ACADEMIC_CATEGORIES : NON_ACADEMIC_CATEGORIES;

  const filtered = items.filter(i => {
    if (i.type !== type) return false;
    if (category !== 'All' && i.category !== category) return false;
    return true;
  });

  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="gradient-hero text-white py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-5xl font-black mb-4">School Gallery</h1>
          <p className="text-white/80 text-xl">Moments that define the Edvora spirit</p>
        </div>
      </section>

      {/* Filter Controls */}
      <div className="bg-white border-b border-gray-200 sticky top-20 z-30 py-4">
        <div className="max-w-7xl mx-auto px-4">
          {/* Type Toggle */}
          <div className="flex gap-2 mb-4">
            {['ACADEMIC', 'NON_ACADEMIC'].map(t => (
              <button key={t} onClick={() => { setType(t); setCategory('All'); }}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  type === t ? 'bg-primary text-white' : 'bg-gray-100 text-text-light hover:bg-gray-200'
                }`}>
                {t === 'ACADEMIC' ? '🎓 Academic' : '🎉 Non-Academic'}
              </button>
            ))}
          </div>
          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <button key={c} onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  category === c ? 'bg-secondary text-white' : 'border border-gray-200 text-text-light hover:border-secondary hover:text-secondary'
                }`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-max">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-text-light">No items in this category yet.</div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(item => (
                <div key={item.id} className="rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 group cursor-pointer">
                  {item.image_url ? (
                    <img src={item.image_url} alt={item.title}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <div className={`w-full h-52 bg-gradient-to-br ${colorMap[item.category] || 'from-gray-300 to-gray-500'} flex items-center justify-center`}>
                      <div className="text-white text-center">
                        <div className="text-5xl mb-2">🖼️</div>
                        <div className="text-sm font-medium opacity-80">Event Photo</div>
                      </div>
                    </div>
                  )}
                  <div className="bg-white px-5 py-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-primary text-sm">{item.title}</h3>
                      <span className="badge-blue text-xs">{item.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
