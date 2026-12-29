import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiCheck } from 'react-icons/fi';
import {
  ALL_INSIGHT_ARTICLES,
  INSIGHT_SECTIONS,
} from '../data/insightsArticles';

export default function InsightsArticlePage() {
  const { slug } = useParams();

  const article =
    ALL_INSIGHT_ARTICLES.find((item) => item.slug === slug) ||
    ALL_INSIGHT_ARTICLES[0];

  const parentSection =
    INSIGHT_SECTIONS[article.sectionKey] || INSIGHT_SECTIONS.knowledgeHub;

  const sectionArticles = parentSection.articles;
  const relatedArticles = [
    ...sectionArticles.filter(
      (item) =>
        item.slug !== article.slug && item.category === article.category
    ),
    ...sectionArticles.filter(
      (item) =>
        item.slug !== article.slug && item.category !== article.category
    ),
  ].slice(0, 3);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const previousTitle = document.title;
    document.title = `${article.title} | Vantage BC`;
    return () => {
      document.title = previousTitle;
    };
  }, [article.slug, article.title]);

  return (
    <main className="bg-white">
      <article className="pb-16 pt-10 sm:pb-20 sm:pt-12">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          {/* Back Link */}
          <Link
            to={parentSection.backTo}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1f62d1] transition-colors hover:text-[#184fa9]"
          >
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to {parentSection.backLabel}</span>
          </Link>

          {/* Meta & Title */}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#475569]">
            <span
              className={`inline-block rounded-full px-3 py-1 font-bold ${article.badgeClass}`}
            >
              {article.categoryLabel}
            </span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-instrument mt-4 text-3xl font-normal leading-[1.1] tracking-tight text-[#0b132b] sm:text-5xl">
            {article.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#475569]">
            {article.excerpt}
          </p>

          {/* Main Cover Photo */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={article.image}
              alt={article.title}
              className="h-[260px] w-full object-cover sm:h-[420px]"
            />
          </div>

          {/* Article Content */}
          <div className="mt-10 space-y-8 text-[16px] leading-[1.75] text-[#334155]">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-instrument text-2xl font-normal text-[#0b132b] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.bullets && (
                  <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#f4f7fc] p-5 sm:p-6">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] text-[#0b132b]"
                      >
                        <FiCheck
                          className="mt-1 h-4 w-4 shrink-0 text-[#1f62d1]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles Section */}
      <section
        aria-labelledby="related-articles-heading"
        className="border-t border-slate-200 bg-[#f8faff] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1f62d1]">
                KEEP READING
              </p>
              <h2
                id="related-articles-heading"
                className="font-instrument mt-1 text-3xl font-normal text-[#0b132b] sm:text-4xl"
              >
                Related Articles
              </h2>
            </div>
            <Link
              to={parentSection.backTo}
              className="text-sm font-bold text-[#1f62d1] hover:text-[#184fa9]"
            >
              View all in {parentSection.backLabel} →
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedArticles.map((related) => (
              <article
                key={related.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <Link
                  to={`/insights/article/${related.slug}`}
                  className="block h-44 overflow-hidden bg-slate-100"
                >
                  <img
                    src={related.image}
                    alt={related.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold ${related.badgeClass}`}
                    >
                      {related.categoryLabel}
                    </span>
                    <h3 className="mt-3 text-[16px] font-bold leading-snug text-[#0b132b] transition-colors group-hover:text-[#1f62d1]">
                      <Link
                        to={`/insights/article/${related.slug}`}
                        className="no-underline"
                      >
                        {related.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#475569]">
                      {related.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-[12px]">
                    <span className="font-medium text-[#64748b]">
                      {related.date}
                    </span>
                    <Link
                      to={`/insights/article/${related.slug}`}
                      className="inline-flex items-center gap-1 font-bold text-[#1f62d1] hover:text-[#184fa9]"
                    >
                      <span>Read more</span>
                      <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
