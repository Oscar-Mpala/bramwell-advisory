import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  InsightCategory,
} from '../data/insights';
import { getNextStatutoryDeadline } from '../utils/statutoryCalendar';

type FilterValue = 'All' | InsightCategory;

export const InsightsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<FilterValue>('All');

  const statutory = useMemo(() => getNextStatutoryDeadline(new Date()), []);
  const { nextDeadline, monthlySchedule } = statutory;

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'All') return INSIGHT_ARTICLES;
    return INSIGHT_ARTICLES.filter((article) => article.category === activeCategory);
  }, [activeCategory]);

  const filterOptions: FilterValue[] = ['All', ...INSIGHT_CATEGORIES];

  return (
    <div>
      {/* 1. Live Interactive Statutory Deadline Countdown Banner */}
      <section className="relative bg-[#122620] text-[#F5F3EE] border-b border-[#A87B36]/40 overflow-hidden">
        <div
          className="absolute inset-0 ledger-grid-dark pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#A87B36]/20 border border-[#A87B36]/60 px-2.5 py-1 text-xs font-medium text-[#E8C98F]">
                  Next Zimbabwe Statutory Filing
                </span>
                <span
                  data-testid="countdown-due-label"
                  className="font-display font-bold text-sm text-[#C69C57] tabular-nums"
                >
                  {nextDeadline.dueLabel} · {nextDeadline.formattedDate}
                </span>
              </div>

              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-[42px] text-[#F5F3EE] tracking-[-0.025em] leading-[1.1]">
                {nextDeadline.title}
              </h1>
              <p className="text-sm sm:text-base text-[#F5F3EE]/80 leading-relaxed max-w-2xl">
                {nextDeadline.description}
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-4">
              <div className="bg-[#F5F3EE]/[0.06] border border-[#F5F3EE]/15 px-5 py-4 lg:w-full">
                <p className="text-xs text-[#F5F3EE]/65">Countdown to cutoff</p>
                <p className="mt-1 font-display font-extrabold text-3xl text-[#F5F3EE] tabular-nums">
                  {nextDeadline.daysRemaining === 0
                    ? 'Today'
                    : `${nextDeadline.daysRemaining} ${
                        nextDeadline.daysRemaining === 1 ? 'Day' : 'Days'
                      }`}
                </p>
                <p className="text-xs text-[#C69C57] mt-1 tabular-nums">
                  Cutoff: {nextDeadline.formattedDate}
                </p>
              </div>
              <Link
                to="/book?topic=Filing%20Rescue"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F3EE] text-[#122620] px-6 py-3 text-sm font-medium hover:bg-[#E9E4D9] transition-colors whitespace-nowrap lg:w-full"
              >
                <span>Need Filing Help? Book Call</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Compact 3-Item Monthly Statutory Dates Strip */}
          <div className="mt-10 pt-8 border-t border-[#F5F3EE]/15 grid grid-cols-1 md:grid-cols-3 gap-4">
            {monthlySchedule.map((item) => (
              <div
                key={item.id}
                className={`p-4 border transition-colors ${
                  item.isNext
                    ? 'bg-[#F5F3EE]/10 border-[#A87B36]'
                    : 'bg-[#122620]/60 border-[#F5F3EE]/15'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-lg text-[#F5F3EE] tabular-nums">
                    {item.dayLabel}
                  </span>
                  {item.isNext && (
                    <span className="rounded-md bg-[#A87B36] text-[#122620] px-2 py-0.5 text-[11px] font-semibold">
                      Up Next
                    </span>
                  )}
                </div>
                <p className="mt-2 font-display font-semibold text-sm text-[#F5F3EE]">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-[#F5F3EE]/70">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CMS-Ready Insights & Briefings Hub */}
      <section className="py-14 sm:py-20 bg-[#F5F3EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 pb-8 border-b border-[#E3DFD5]">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#122620] tracking-[-0.025em]">
                Tax &amp; SME financial briefings.
              </h2>
              <p className="text-base text-[#55615C]">
                Field notes from our Harare tax, payroll, and outsourced accounting desks.
              </p>
            </div>

            {/* Single-Row Horizontal Scrollable Category Filter Strip */}
            <div
              role="tablist"
              aria-label="Filter insights by category"
              className="flex flex-nowrap overflow-x-auto no-scrollbar gap-2 pb-1 -mx-1 px-1"
            >
              {filterOptions.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium border transition-colors duration-150 ${
                      active
                        ? 'bg-[#122620] text-[#F5F3EE] border-[#122620]'
                        : 'bg-[#FFFFFF] text-[#122620] border-[#E3DFD5] hover:border-[#122620]/40'
                    }`}
                  >
                    {category === 'All' ? 'All Briefings' : category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Articles Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-[#FFFFFF] border border-[#E3DFD5] p-6 sm:p-7 flex flex-col justify-between hover:border-[#122620]/45 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md bg-[#F5F3EE] border border-[#E3DFD5] px-2.5 py-1 text-xs font-medium text-[#122620]">
                      {article.category}
                    </span>
                    <span className="text-xs text-[#55615C] tabular-nums">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-editorial font-medium text-2xl leading-snug text-[#122620]">
                    <Link
                      to={`/insights/${article.slug}`}
                      className="hover:text-[#A87B36] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm text-[#55615C] leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E3DFD5] flex items-center justify-between gap-3 text-xs text-[#55615C]">
                  <div>
                    <span className="font-medium text-[#122620] block">
                      {article.author.name}
                    </span>
                    <span className="tabular-nums">{article.publishedDisplay}</span>
                  </div>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="font-medium text-[#122620] hover:text-[#A87B36] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
