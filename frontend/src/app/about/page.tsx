import type { Metadata } from 'next';
import { approach, values } from '@/lib/site-content';
import { PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'About Us', description: 'Why FAE exists, how we work, our values, leadership and partners.' };

export default function AboutPage() {
  return <>
    <div id="why-we-exist"><PageIntro eyebrow="About Us" title="Who we are" description="FAE is dedicated to changing the lives of the most marginalized children and young people in Tanzania, including children with disabilities, so that they can reach their full potential." /></div>
    <Section id="vision" eyebrow="Vision and mission" title="Where we want to go" tone="cream"><div className="two-columns"><article><h3>Our vision</h3><p className="lead">A world that is truly inclusive, supportive, protective and better for all children and young people.</p></article><article><h3>Our mission</h3><p className="lead">To improve the quality of life for the most marginalized children in Tanzania through six areas of work.</p></article></div></Section>
    <Section id="how-we-work" eyebrow="How we work" title="From listening to evaluation"><div className="approach-grid">{approach.map(([title, body], index) => <article className="step" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></Section>
    <Section id="values" eyebrow="Our values" title="What guides us" tone="cream"><div className="areas-grid">{values.map(value => <article className="area-card" key={value}><h3>{value}</h3><p className="placeholder-copy">[One sentence: what it means in practice]</p></article>)}</div></Section>
    <Section id="leadership" eyebrow="Leadership" title="People and governance"><div className="card-grid">{[1, 2, 3].map(person => <article key={person}><PhotoPlaceholder label={`Leadership portrait ${person}`} portrait /><h3 className="person-name">[Name]</h3><p>[Role]</p></article>)}</div><p className="section-end">General Assembly, Board of Directors, Management Team.</p><DraftNote>Registration: type, number, year. Leadership names, roles and approved photographs.</DraftNote></Section>
    <Section id="partners" eyebrow="Partners" title="Who we work with" tone="cream"><div className="partner-grid">{Array.from({ length: 8 }, (_, index) => <PhotoPlaceholder key={index} kind="logo" label={`Partner ${index + 1} · logo or name`} />)}</div><p className="small section-end">Only partners who approve are shown.</p></Section>
    <CallToAction />
  </>;
}
