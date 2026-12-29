import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiChevronLeft,
  FiChevronRight,
  FiCompass,
  FiFileText,
  FiGlobe,
  FiGrid,
  FiHeart,
  FiHome,
  FiLayers,
  FiStar,
  FiTrendingUp,
  FiUsers,
} from 'react-icons/fi';
import { INSIGHT_SECTIONS } from '../data/insightsArticles';

const PAGE_SIZE = 15;

const CATEGORY_ICONS = {
  all: FiGrid,
  npo: FiHeart,
  intl: FiGlobe,
  mining: FiLayers,
  legal: FiBriefcase,
  finance: FiBarChart2,
  small: FiStar,
  workspace: FiBookOpen,
  market: FiTrendingUp,
  realestate: FiHome,
  economy: FiCompass,
  policy: FiFileText,
  expansion: FiGlobe,
  spotlights: FiStar,
  events: FiCalendar,
  founders: FiUsers,
  nonprofit: FiHeart,
  shared: FiBookOpen,
};

export default function InsightsArticlesSection({
  sectionData = INSIGHT_SECTIONS.knowledgeHub,
  searchQuery = '',
  onClearSearch,
}) {
  const { categories, articles, sectionHeading } = sectionData;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  const categoryCounts = useMemo(() => {
    const counts = { all: articles.length };
    for (const article of articles) {
      counts[article.category] = (counts[article.category] || 0) + 1;
    }
    return counts;
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.categoryLabel.toLowerCase().includes(query)
      );
    });
  }, [articles, selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedArticles = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredArticles.slice(start, start + PAGE_SIZE);
  }, [filteredArticles, safePage]);

  const handleSelectCategory = (id) => {
    setSelectedCategory(id);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="articles"
      aria-labelledby="insights-articles-heading"
      className="scroll-mt-24 bg-[#f8faff] py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Bar Info */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2
              id="insights-articles-heading"
              className="font-instrument text-3xl font-normal tracking-tight text-[#0b132b] sm:text-[38px]"
            >
              {selectedCategory === 'all'
                ? sectionHeading
                : categories.find((c) => c.id === selectedCategory)?.label}
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Showing {paginatedArticles.length} of {filteredArticles.length}{' '}
              {filteredArticles.length === 1 ? 'article' : 'articles'}
              {searchQuery ? ` for “${searchQuery}”` : ''}
            </p>
          </div>

          {searchQuery && (
            <button
              type="button"
              onClick={onClearSearch}
              className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-semibold text-[#0b132b] transition-colors hover:border-[#1f62d1] hover:text-[#1f62d1]"
            >
              Clear search ×
            </button>
          )}
        </div>

        {/* Two-Column Layout: Left Articles Grid (15/page) + Right Table-of-Contents Categories */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Side: Cards Grid + Pagination */}
          <div className="order-2 lg:order-1 lg:col-span-9">
            {paginatedArticles.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-2xs">
                <p className="text-lg font-bold text-[#0b132b]">
                  No matching articles found
                </p>
                <p className="mt-2 text-sm text-[#475569]">
                  Try clearing your search or choosing another category from the
                  right.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    onClearSearch?.();
                  }}
                  className="mt-5 inline-flex items-center rounded-lg bg-[#1f62d1] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#184fa9]"
                >
                  Show All Articles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {paginatedArticles.map((article) => (
                  <article
                    key={article.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <Link
                      to={`/insights/article/${article.slug}`}
                      className="block h-44 overflow-hidden bg-slate-100"
                    >
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${article.badgeClass}`}
                        >
                          {article.categoryLabel}
                        </span>

                        <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#0b132b] transition-colors group-hover:text-[#1f62d1]">
                          <Link
                            to={`/insights/article/${article.slug}`}
                            className="no-underline"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-[12px]">
                        <span className="font-medium text-[#64748b]">
                          {article.date}
                        </span>
                        <Link
                          to={`/insights/article/${article.slug}`}
                          className="inline-flex items-center gap-1 font-bold text-[#1f62d1] transition-colors hover:text-[#184fa9]"
                        >
                          <span>Read more</span>
                          <FiArrowRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination Navigation when > 15 items */}
            {totalPages > 1 && (
              <nav
                aria-label="Articles pagination"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#0b132b] transition-colors hover:border-[#1f62d1] hover:text-[#1f62d1] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (page) => {
                    const isActive = page === safePage;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`h-10 min-w-[40px] rounded-lg border px-3 text-sm font-bold transition-colors ${
                          isActive
                            ? 'border-[#0b132b] bg-[#0b132b] text-white'
                            : 'border-slate-200 bg-white text-[#0b132b] hover:border-[#1f62d1] hover:text-[#1f62d1]'
                        }`}
                      >
                        {page}
                      </button>
                    );
                  }
                )}

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#0b132b] transition-colors hover:border-[#1f62d1] hover:text-[#1f62d1] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  <span>Next</span>
                  <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </div>

          {/* Right Side: Browse by Category (Table of Contents Style) */}
          <aside className="order-1 lg:order-2 lg:sticky lg:top-28 lg:col-span-3">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
                TABLE OF CONTENTS
              </p>
              <h3 className="font-instrument mt-1 text-2xl font-normal text-[#0b132b]">
                Browse by category
              </h3>

              <ul className="mt-4 space-y-2">
                {categories.map((category) => {
                  const Icon = CATEGORY_ICONS[category.id] || FiBookOpen;
                  const count = categoryCounts[category.id] || 0;
                  const isActive = selectedCategory === category.id;

                  return (
                    <li key={category.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory(category.id)}
                        aria-pressed={isActive}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'border-[#0b132b] bg-[#0b132b] text-white shadow-xs'
                            : 'border-slate-200/80 bg-white text-[#0b132b] hover:border-[#1f62d1]/50 hover:bg-[#f4f7fc]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isActive ? 'text-[#93c5fd]' : 'text-[#1f62d1]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="text-[13.5px] font-bold leading-tight">
                            {category.label}
                          </span>
                        </span>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                            isActive
                              ? 'bg-white/15 text-white'
                              : 'bg-slate-100 text-[#475569]'
                          }`}
                        >
                          {count} {count === 1 ? 'article' : 'articles'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
