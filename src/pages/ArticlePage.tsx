import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { INSIGHT_ARTICLES, getArticleBySlug } from '../data/insights';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <section className="py-20 sm:py-28 bg-[#F5F3EE]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h1 className="font-display font-bold text-3xl text-[#122620] tracking-tight">
            Briefing not found
          </h1>
          <p className="text-base text-[#55615C]">
            The statutory guide you requested may have moved or the link is incomplete.
            Return to our full Harare tax calendar and insights library below.
          </p>
          <div className="pt-2">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 rounded-full bg-[#122620] text-[#F5F3EE] px-6 py-3 text-sm font-medium hover:bg-[#1B362E] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Tax Calendar &amp; Insights</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const relatedArticles = INSIGHT_ARTICLES.filter(
    (item) => item.slug !== article.slug
  ).slice(0, 2);

  return (
    <article className="py-12 sm:py-16 bg-[#F5F3EE]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back link */}
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#55615C] hover:text-[#122620] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>All Tax &amp; SME Briefings</span>
        </Link>

        {/* Article Header */}
        <header className="mt-8 pb-8 border-b border-[#E3DFD5] space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-md bg-[#FFFFFF] border border-[#E3DFD5] px-2.5 py-1 font-medium text-[#122620]">
              {article.category}
            </span>
            <span className="text-[#55615C] tabular-nums">{article.publishedDisplay}</span>
            <span className="text-[#55615C]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#55615C] tabular-nums">{article.readTime}</span>
          </div>

          <h1 className="font-editorial font-medium text-3xl sm:text-5xl text-[#122620] leading-[1.12] tracking-[-0.015em]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#55615C] leading-relaxed">
            {article.excerpt}
          </p>

          <div className="pt-2 text-sm text-[#122620]">
            <span className="font-semibold">{article.author.name}</span>
            <span className="text-[#55615C]"> — {article.author.role}</span>
          </div>
        </header>

        {/* Bordered Key Takeaways Box */}
        <section
          aria-label="Key takeaways"
          className="mt-8 bg-[#FFFFFF] border border-[#E3DFD5] border-t-2 border-t-[#A87B36] p-6 sm:p-7"
        >
          <h2 className="font-display font-bold text-base text-[#122620]">
            Key takeaways
          </h2>
          <ul className="mt-4 space-y-3">
            {article.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1C2522] leading-relaxed"
              >
                <Check
                  className="w-4 h-4 text-[#A87B36] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Structured Article Body */}
        <div className="mt-10 space-y-9">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#122620] tracking-tight">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base text-[#1C2522] leading-[1.75]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="pt-1 space-y-2.5">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-[15px] text-[#1C2522] leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-sm bg-[#A87B36] shrink-0 mt-2.5"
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

        {/* Applicable Statutory Dates Card */}
        <section
          aria-label="Applicable statutory dates"
          className="mt-12 bg-[#FFFFFF] border border-[#E3DFD5] p-6 sm:p-7"
        >
          <h2 className="font-display font-bold text-base text-[#122620] pb-4 border-b border-[#E3DFD5]">
            Applicable statutory dates
          </h2>
          <dl className="divide-y divide-[#E3DFD5]">
            {article.statutoryDates.map((item) => (
              <div
                key={`${item.dateLabel}-${item.obligation}`}
                className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4"
              >
                <dt className="sm:col-span-4 font-display font-semibold text-sm text-[#A87B36] tabular-nums">
                  {item.dateLabel}
                </dt>
                <dd className="sm:col-span-8">
                  <span className="block font-semibold text-sm text-[#122620]">
                    {item.obligation}
                  </span>
                  <span className="block text-sm text-[#55615C] mt-0.5">
                    {item.detail}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Bottom Partner CTA */}
        <section className="mt-10 bg-[#122620] text-[#F5F3EE] p-7 sm:p-9 border border-[#122620]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-lg">
              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#F5F3EE] tracking-tight">
                Need help applying this to your ledger?
              </h2>
              <p className="text-sm text-[#F5F3EE]/75 leading-relaxed">
                Speak directly with a Bramwell partner in Harare about your filings,
                reconciliations, or monthly close schedule.
              </p>
            </div>
            <Link
              to={`/book?topic=${encodeURIComponent(article.bookingTopic)}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F3EE] text-[#122620] px-6 py-3 text-sm font-medium hover:bg-[#E9E4D9] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Discuss This With a Partner</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Related Briefings */}
        <section className="mt-14 pt-10 border-t border-[#E3DFD5]">
          <h2 className="font-display font-bold text-lg text-[#122620]">
            Related briefings
          </h2>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {relatedArticles.map((related) => (
              <Link
                key={related.slug}
                to={`/insights/${related.slug}`}
                className="group bg-[#FFFFFF] border border-[#E3DFD5] p-5 hover:border-[#122620]/45 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium text-[#A87B36]">
                    {related.category}
                  </span>
                  <h3 className="mt-2 font-editorial font-medium text-xl text-[#122620] group-hover:text-[#A87B36] transition-colors leading-snug">
                    {related.title}
                  </h3>
                </div>
                <span className="mt-4 text-xs text-[#55615C] tabular-nums">
                  {related.publishedDisplay} · {related.readTime}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
};
