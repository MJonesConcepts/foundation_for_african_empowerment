import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { stories } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const dynamicParams = false;
export function generateStaticParams() { return stories.map(story => ({ slug: story.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = stories.find(item => item.slug === slug);
  return { title: story?.title ?? 'Story not found', description: story?.summary };
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = stories.find(item => item.slug === slug);
  if (!story) notFound();
  return <>
    <PageIntro eyebrow={`Stories & News / ${story.category}`} title={story.title} description={story.summary}><p className="article-date">[Publication date to confirm] · Draft article</p></PageIntro>
    <Section><article className="article-content"><PhotoPlaceholder label={story.photo} /><p className="small muted">[Caption · place · date · consent confirmed]</p>{story.paragraphs.map(paragraph => <p className="article-paragraph" key={paragraph}>{paragraph}</p>)}<DraftNote>{story.pending}</DraftNote><ActionLink href={`/projects/${story.project}`}>See the project and how to help</ActionLink><p className="section-end"><Link className="text-link" href="/news">← All stories & news</Link></p></article></Section>
    <CallToAction />
  </>;
}
