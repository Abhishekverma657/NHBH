import React from 'react';
import { newsData } from '../../../data/hospitalData';
import NewsDetailView from '../../../components/news/NewsDetailView';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const article = newsData.find((n) => n.id === id);
  return {
    title: article ? article.title : 'Hospital News & Update',
    description:
      article?.summary ||
      'Latest clinical milestones, announcements, and medical updates from NHBH Jaipur.',
  };
}

export default async function NewsDetailPage({ params }) {
  const { id } = await params;
  const initialArticle = newsData.find((n) => n.id === id) || null;
  const initialRelated = newsData.filter((n) => n.id !== id).slice(0, 3);
  return (
    <NewsDetailView
      newsId={id}
      initialArticle={initialArticle}
      initialRelated={initialRelated}
    />
  );
}
