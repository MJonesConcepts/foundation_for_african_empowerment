import type { Metadata } from 'next';
import Link from 'next/link';
import { schools } from '@/lib/site-content';
import { PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Our Impact', description: 'Evidence of change: schools, project stories, learning and reports.' };

export default function ImpactPage() {
  return <>
    <PageIntro eyebrow="Our Impact" title="Evidence of change" description="What has changed for children, with the figures, the stories and the lessons." />
    <Section id="results" eyebrow="Results at a glance" title="Key figures" tone="olive"><div className="stats-grid stats-four"><div><strong>85</strong><span>children enrolled in Esilalei</span></div><div><strong>14</strong><span>schools where FAE works</span></div><div><strong>[00]</strong><span>active projects</span></div><div><strong>[00]</strong><span>teachers trained</span></div></div><DraftNote>Each figure requires its reporting period, definition and source.</DraftNote></Section>
    <Section id="schools" eyebrow="Schools" title="Where FAE works"><p>Schools and pupil figures from the supplied content draft.</p><DraftNote>Confirm the reporting year and the figures, including the Moivaro row, before publication.</DraftNote><div className="table-scroll" tabIndex={0} role="region" aria-label="School pupil figures"><table><caption>All 14 schools · draft figures awaiting confirmation</caption><thead><tr><th scope="col">School</th><th scope="col">Total pupils</th><th scope="col">With disabilities</th></tr></thead><tbody>{schools.map(([name, total, disabilities]) => <tr key={name}><th scope="row">{name}</th><td>{total.toLocaleString('en')}</td><td>{disabilities}</td></tr>)}</tbody></table></div></Section>
    <Section id="stories" eyebrow="Stories behind the numbers" title="Case studies" tone="cream"><div className="card-grid">{[
      ['Safe water for Chemka', 'Illness fell and girls could attend school during menstruation.', 'chemka'],
      ['Inclusive sports at Chemka', 'Girls and boys, with and without disabilities, play together.', 'chemka'],
      ['Moivaro inclusive playground', 'A playground for the special needs center and the whole school.', 'moivaro'],
    ].map(([title, text, project]) => <article className="story-card" key={title}><PhotoPlaceholder label={title} /><div className="card-body"><h3>{title}</h3><p>{text}</p><Link className="text-link" href={`/projects/${project}#community`}>Read the story ↗</Link></div></article>)}</div></Section>
    <Section id="learning" eyebrow="What we are learning" title="Honest reporting"><div className="three-columns">{['What worked', 'What was hard', 'What we are changing'].map(title => <article key={title}><h3>{title}</h3><p className="placeholder-copy">[FAE to write]</p></article>)}</div></Section>
    <Section id="reports" eyebrow="Reports" title="Download" tone="cream"><p>2020 Annual Report · [2021 to 2025] · Case statement · Brochure.</p><p className="placeholder-copy">[Each with year and status. Report PDFs to add.]</p><Link className="text-link" href="/transparency#reports">Annual reports and transparency ↗</Link></Section>
    <CallToAction />
  </>;
}
