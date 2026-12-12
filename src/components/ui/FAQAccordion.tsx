import React, { useState, useMemo } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_CATEGORIES } from '../../data/faqs';

export function FAQAccordion({ initialCategory = 'all' }: { initialCategory?: string }) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [openIndices, setOpenIndices] = useState<Record<string, boolean>>({ '0-0': true });

  const filteredItems = useMemo(() => {
    let items = FAQ_CATEGORIES.flatMap((cat, catIdx) =>
      cat.items.map((item, itemIdx) => ({
        ...item,
        categoryId: cat.id,
        categoryName: cat.name,
        key: `${catIdx}-${itemIdx}`
      }))
    );

    if (activeCategory !== 'all') {
      items = items.filter((i) => i.categoryId === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (i) => i.question.toLowerCase().includes(q) || i.answer.toLowerCase().includes(q)
      );
    }

    return items;
  }, [activeCategory, searchQuery]);

  const toggleItem = (key: string) => {
    setOpenIndices((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Category Pills / Segmented Filters & Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-[#15181E] border border-neutral-800 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
              activeCategory === 'all'
                ? 'bg-amber-400 text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Questions
          </button>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors ${
                activeCategory === cat.id
                  ? 'bg-amber-400 text-black shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative min-w-[220px]">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. Tesla, insurance)..."
            className="w-full bg-[#15181E] border border-neutral-800 rounded pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-amber-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center bg-[#15181E] border border-neutral-800 rounded text-slate-400 text-sm">
            No questions matching &quot;{searchQuery}&quot;. Call our 24/7 dispatch at (512) 890-8690 for immediate answers.
          </div>
        ) : (
          filteredItems.map((item) => {
            const isOpen = !!openIndices[item.key];
            return (
              <div
                key={item.key}
                className="bg-[#15181E] border border-neutral-800 rounded-lg overflow-hidden transition-colors hover:border-neutral-700"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.key)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-display text-base sm:text-lg font-bold text-white tracking-wide"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-amber-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-neutral-800/80 pt-3">
                    <p>{item.answer}</p>
                    <div className="mt-3 text-[11px] text-amber-400/80 font-mono">
                      Category: {item.categoryName}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
