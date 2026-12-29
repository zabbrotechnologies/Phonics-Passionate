import { motion } from 'framer-motion';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { ACADEMY, PARENT_REVIEWS } from '../data/academyData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative py-20 md:py-28 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-card border-y-2 border-ink/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
              Loved by <span className="text-pink">{ACADEMY.reviewCount}</span> Happy
              Families
            </h2>
          </div>

          <a
            href={ACADEMY.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-cream border-2 border-ink shadow-toy-ink-sm font-display font-bold text-sm text-ink hover:-translate-y-0.5 transition-transform self-start md:self-auto"
          >
            Read Reviews on Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Review Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PARENT_REVIEWS.map((review, i) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5 }}
              className="rounded-[32px] bg-cream border-2 border-ink shadow-toy p-7 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-5 h-5 fill-sunny text-sunny"
                        strokeWidth={1.8}
                      />
                    ))}
                  </div>
                  <div
                    style={{ backgroundColor: review.color }}
                    className="w-10 h-10 rounded-2xl text-white border border-ink/20 flex items-center justify-center"
                  >
                    <Quote className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[15px] sm:text-base font-bold text-ink leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-ink/10 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-ink-soft">
                  {review.parentLabel}
                </span>
                <span
                  style={{ backgroundColor: `${review.color}20`, color: review.color }}
                  className="px-3 py-1 rounded-full text-[11px] font-extrabold"
                >
                  {review.focusTag}
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-xs sm:text-sm font-bold text-ink-soft">
          Highlights above reflect recurring themes across Phonics Passionate’s public
          5.0-star parent reviews. Visit the{' '}
          <a
            href={ACADEMY.googleProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-coral underline decoration-2 underline-offset-2 hover:text-ink"
          >
            Google Business Profile
          </a>{' '}
          for full reviews, photos & directions.
        </p>
      </div>
    </section>
  );
}
