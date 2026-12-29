import { useState } from 'react';
import { motion } from 'framer-motion';
import { GALLERY_ITEMS, type GalleryItem } from '../data/academyData';

const FILTERS: ('All' | GalleryItem['category'])[] = [
  'All',
  'Classroom',
  'Events',
  'Activities',
];

export function GallerySection() {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');

  const visible =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section
      id="gallery"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-storybook-dots overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
          <div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Moments From <span className="text-pink">Class</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-2xl border-2 font-display font-bold text-sm cursor-pointer transition-colors ${
                  filter === cat
                    ? 'bg-pink text-white border-ink shadow-toy-ink-sm'
                    : 'bg-card text-ink border-ink/15 hover:border-ink/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              whileHover={{ y: -4 }}
              className="group rounded-[28px] bg-card border-2 border-ink shadow-toy overflow-hidden"
            >
              <div
                style={{
                  background: `linear-gradient(135deg, ${item.bgFrom}, ${item.bgTo})`,
                }}
                className="h-52 flex items-center justify-center relative overflow-hidden"
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ objectPosition: item.imagePosition || 'center' }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                ) : (
                  <span className="font-display font-bold text-6xl text-white/95 drop-shadow-sm group-hover:scale-110 transition-transform">
                    {item.glyph}
                  </span>
                )}
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/92 text-ink text-[11px] font-extrabold shadow-sm">
                  {item.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-xl text-ink">{item.title}</h3>
                <p className="text-sm font-semibold text-ink-soft mt-1">{item.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs font-bold text-ink-soft">
          Ready to swap in your real classroom & event photos from the Google Business Profile anytime.
        </p>
      </div>
    </section>
  );
}
