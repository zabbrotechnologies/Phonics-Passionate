import { NEWS_ITEMS } from '../data/academyData';

export function NewsSection() {
  return (
    <section
      id="news"
      className="relative py-16 md:py-24 px-5 sm:px-8 lg:px-14 md:pr-24 lg:pr-28 bg-card border-y-2 border-ink/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-9">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
            Latest <span className="text-sunny-dark">Announcements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {NEWS_ITEMS.map((item) => (
            <article
              key={item.id}
              className="rounded-[28px] bg-cream border-2 border-ink/15 hover:border-ink shadow-toy p-6 transition-all hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    style={{ backgroundColor: item.color }}
                    className="px-3 py-0.5 rounded-full text-[11px] font-extrabold text-white"
                  >
                    {item.tag}
                  </span>
                  <span className="text-xs font-extrabold text-ink-soft">{item.date}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-ink leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm font-semibold text-ink-soft mt-2.5 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
