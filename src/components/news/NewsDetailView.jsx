'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, User, ArrowRight, PhoneCall } from 'lucide-react';
import { newsData } from '../../data/hospitalData';
import { siteConfig } from '../../config/siteConfig';
import { fetchPublicNewsById } from '../../lib/publicApi';

export default function NewsDetailView({ newsId, initialArticle, initialRelated }) {
  const [article, setArticle] = useState(
    initialArticle || newsData.find((n) => n.id === newsId) || null
  );
  const [related, setRelated] = useState(
    initialRelated || newsData.filter((n) => n.id !== newsId).slice(0, 3)
  );
  const [loading, setLoading] = useState(!initialArticle);

  useEffect(() => {
    fetchPublicNewsById(newsId)
      .then((res) => {
        if (res?.article) setArticle(res.article);
        if (res?.related) setRelated(res.related);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [newsId]);

  if (loading && !article) {
    return (
      <div className="nhbh-container py-24 text-center">
        <div className="w-8 h-8 border-4 border-[var(--nhbh-primary)] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-xs font-bold text-slate-500 mt-3">Loading Article...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="nhbh-container py-24 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-slate-900">Article Not Found</h1>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
          style={{ background: 'var(--nhbh-primary)' }}
        >
          <ArrowLeft size={16} />
          <span>Back to All News</span>
        </Link>
      </div>
    );
  }

  const paragraphs = (article.details || article.summary || '')
    .split(/\n\s*\n/)
    .filter(Boolean);

  return (
    <div>
      {/* Editorial Article Header */}
      <section
        className="py-12 sm:py-16 text-white"
        style={{ background: 'linear-gradient(120deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
      >
        <div className="nhbh-container max-w-4xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All News &amp; Events</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold mb-4">
            <span
              className="px-3 py-1 rounded-full text-white"
              style={{ background: 'var(--nhbh-accent)' }}
            >
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <Calendar size={13} />
              {article.date}
            </span>
            {article.readTime && (
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Clock size={13} />
                {article.readTime}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            {article.title}
          </h1>

          <div className="mt-5 inline-flex items-center gap-2 text-xs sm:text-sm text-slate-200 font-semibold">
            <User size={15} className="text-rose-300" />
            <span>{article.author || 'NHBH Editorial Desk'}</span>
          </div>
        </div>
      </section>

      {/* Full Article Body + Related Updates */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="nhbh-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <article className="lg:col-span-8 space-y-8">
            {article.image && (
              <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg bg-slate-100">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full max-h-[460px] object-cover object-top"
                />
              </div>
            )}

            {article.summary && (
              <div className="p-5 sm:p-6 rounded-2xl bg-[var(--nhbh-surface)] border-l-4 border-[var(--nhbh-accent)] text-slate-800 font-semibold text-base sm:text-lg leading-relaxed">
                {article.summary}
              </div>
            )}

            <div className="space-y-5 text-slate-700 text-base sm:text-lg leading-relaxed">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </article>

          {/* Right Sidebar: Related News & Quick Consultation */}
          <aside className="lg:col-span-4 space-y-6">
            <div
              className="rounded-3xl p-6 text-white space-y-4 shadow-xl"
              style={{ background: 'linear-gradient(135deg, var(--nhbh-primary-dark), var(--nhbh-primary))' }}
            >
              <h2 className="text-lg font-extrabold">Need Specialist Consultation?</h2>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Book an in-person OPD or video consultation with NHBH Heart &amp; Brain super-specialists.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <Link
                  href="/book-appointment"
                  className="w-full text-center py-3 rounded-xl text-xs sm:text-sm font-bold text-white"
                  style={{ background: 'var(--nhbh-accent)' }}
                >
                  Book OPD Appointment
                </Link>
                <a
                  href={siteConfig.contact.emergencyTel}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs sm:text-sm font-bold bg-white/10 border border-white/20 hover:bg-white/20"
                >
                  <PhoneCall size={14} />
                  <span>24×7 Helpline: {siteConfig.contact.emergencyPhone}</span>
                </a>
              </div>
            </div>

            {related.length > 0 && (
              <div className="rounded-3xl p-6 border border-slate-200 bg-[var(--nhbh-surface)] space-y-4">
                <h3 className="text-base font-extrabold text-[var(--nhbh-primary)]">
                  More from NHBH News
                </h3>
                <div className="space-y-3">
                  {related.map((item) => (
                    <Link
                      key={item.id}
                      href={`/news/${item.id}`}
                      className="group block p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-md transition-all"
                    >
                      <div className="text-[11px] font-bold text-[var(--nhbh-accent)] mb-1">
                        {item.category} • {item.date}
                      </div>
                      <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[var(--nhbh-primary)] leading-snug">
                        {item.title}
                      </h4>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--nhbh-primary)] mt-2">
                        Read <ArrowRight size={12} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
