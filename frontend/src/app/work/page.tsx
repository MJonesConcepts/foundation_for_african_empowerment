import type { Metadata } from 'next';
import { areas } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Our Work', description: 'Six areas of work with communities, schools and partners in mainland Tanzania and Zanzibar.' };

export default function WorkPage() {
  return <>
    <PageIntro eyebrow="Our Work" title="Six areas, one goal: every child learning" description="FAE works with communities, schools and partners in mainland Tanzania and Zanzibar." />
    <Section id="tanzania" eyebrow="Tanzania context" title="The situation today" tone="cream"><div className="prose"><p>Children with disabilities are among those most likely to be out of school.</p><DraftNote>One short paragraph with current official figures and sources. Latest figure and source for children with disabilities.</DraftNote></div></Section>
    <Section id="areas" eyebrow="Six areas of work" title="What we do"><div className="areas-grid detailed-areas">{areas.map(area => <article id={area.id} className="area-card" key={area.id}><h3>{area.title}</h3><p className="lead-small">{area.summary}</p><p>{area.body}</p>{area.pending && <DraftNote>{area.pending}</DraftNote>}{area.project && <a className="text-link" href={`/projects/${area.project}`}>Projects in action <span aria-hidden="true">↗</span></a>}</article>)}</div></Section>
    <Section eyebrow="Projects" title="See them in action" tone="cream"><ActionLink href="/projects">Explore the projects</ActionLink></Section>
    <CallToAction />
  </>;
}
