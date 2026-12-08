import type { Metadata } from 'next';
import Link from 'next/link';
import { stories } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, StoryCard, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Stories & News', description: 'Project updates, community voices, lessons from the field, events, gallery and video.' };

export default function NewsPage() {
  return <>
    <PageIntro eyebrow="Stories & News" title="The people and projects behind the change" description="Project updates, community voices, lessons from the field, events and opportunities." />
    <Section id="updates" eyebrow="News and updates" title="What is happening now"><div className="card-grid">{stories.map(story => <StoryCard key={story.slug} story={story} />)}</div></Section>
    <Section id="community" eyebrow="Community voices" title="What early learning means to a mother in Esilalei" tone="cream"><div className="split-content"><PhotoPlaceholder label="Approved community portrait and interview" /><div><p>What was it like before the classroom? What changed? What do you hope for your child?</p><DraftNote>Interview to be done with FAE staff. Include only words and a photograph approved by the person.</DraftNote><p className="placeholder-copy">[Community voice, name or approved attribution, and date]</p></div></div></Section>
    <Section id="lessons" eyebrow="Lessons from the field" title="Why we start by listening"><div className="prose"><p>Before building anything, FAE sits with the community.</p><ActionLink href="/news/why-we-start-by-listening" secondary>Read the story</ActionLink></div></Section>
    <Section id="events" eyebrow="Events and opportunities" title="Host a Dinner with a Purpose" tone="yellow"><p className="prose">Friends, families, colleagues and classmates can gather around a meal and invite guests to donate to FAE’s projects in Tanzania.</p><DraftNote>Dates and the current campaign to be confirmed.</DraftNote><ActionLink href="/get-involved#fundraiser">Plan a fundraiser</ActionLink></Section>
    <Section id="gallery" eyebrow="Gallery & video" title="From the communities"><div className="card-grid">{['Community meeting in Esilalei', 'Foundations of the classroom', 'The classroom at snack time'].map(label => <PhotoPlaceholder key={label} label={label} />)}</div><div className="section-end"><PhotoPlaceholder kind="video" label="FAE video · title and date to add" /></div><p className="small muted">Every photo will carry a place, date, caption and confirmation that consent was given.</p><Link className="text-link" href="/transparency#child-protection">Child protection & photo consent ↗</Link></Section>
    <CallToAction />
  </>;
}
