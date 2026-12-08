import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { projects } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const dynamicParams = false;
export function generateStaticParams() { return projects.map(project => ({ slug: project.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  return { title: project?.name ?? 'Project not found', description: project?.intro };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return <>
    <PageIntro eyebrow={`Projects / ${project.name}`} title={project.title} description={project.intro} photo={project.photo}><div className="actions"><ActionLink href="/donate#project-support">Give to this project</ActionLink><Link className="text-link" href="/projects">All projects ↗</Link></div></PageIntro>
    <section id="funding" className="funding-band"><div className="container funding-inner"><div><p className="eyebrow">{slug === 'esilalei' ? 'Next classroom' : 'The next step'}</p><h2>[00]% funded</h2><div className="funding-track" aria-label="Funding graphic placeholder: confirmed amounts to follow" /><p>[$ raised] of [$ goal]</p></div><ActionLink href="/donate#project-support">Fund the next step</ActionLink></div></section>
    <Section id="overview"><div className="project-facts"><div><span>Place</span><strong>{project.region}</strong></div><div><span>Area of work</span><strong>{project.category}</strong></div><div><span>Status</span><strong>{slug === 'esilalei' ? 'First classroom open since 2025' : '[Current status to confirm]'}</strong></div></div>{project.pending && <DraftNote>{project.pending}</DraftNote>}</Section>
    <Section id="community"><div className="two-columns"><article><p className="eyebrow">Why this project</p><h2>{slug === 'esilalei' ? 'Too far to learn' : 'The community’s priorities'}</h2><p>{project.why}</p></article><article><p className="eyebrow">The first step</p><h2>{slug === 'esilalei' ? 'A community built it' : 'What FAE and its partners are doing'}</h2><p>{project.progress}</p></article></div></Section>
    <Section id="needs" eyebrow="What the school needs now" title={slug === 'esilalei' ? 'Three urgent needs' : 'What comes next'} tone="yellow"><div className="needs-grid">{project.needs.map((need, index) => <article className="need-card" key={need.title}><span className="step-number">{index + 1}</span><h3>{need.title}</h3><p>{need.body}</p><p className="placeholder-copy">{need.cost}</p></article>)}</div></Section>
    <Section id="timeline" eyebrow="Timeline" title="Where we are"><ol className="timeline"><li>{project.milestone}</li><li className="placeholder-copy">[Date] · [Next milestone]</li></ol></Section>
    <Section id="gallery" eyebrow="Gallery" title="The school in pictures"><div className="card-grid">{['The community', 'The learning space', 'Children learning and playing'].map(label => <figure className="gallery-item" key={label}><PhotoPlaceholder label={`${project.name} · ${label}`} /><figcaption>[Caption · place · date · consent confirmed]</figcaption></figure>)}</div></Section>
    <Section id="visit" eyebrow="Visit this school" title="Passing by? You are welcome." tone="cream"><div className="split-content"><div><p>Please visit with respect.</p><DraftNote>Ask before taking photos. Never photograph children without permission. Follow the staff’s guidance. Where to find us and who will greet you.</DraftNote><button type="button" className="button button-outline" disabled>Brochure PDF · to add</button></div><PhotoPlaceholder label={`QR code to the ${project.name} project page`} kind="graphic" /></div></Section>
    <Section id="help" eyebrow="Take part" title="How you can help"><div className="three-columns"><article><h3>Sponsor a child or a teacher</h3><p className="placeholder-copy">[Details and amounts]</p><ActionLink href="/donate#sponsor">Sponsor</ActionLink></article><article><h3>Fund the next steps</h3><p>Classroom, water, materials. Donations are made through FAE.</p><ActionLink href="/donate">Donate</ActionLink></article><article><h3>Share your expertise</h3><p>Volunteer with the project.</p><ActionLink href="/volunteer">Volunteer</ActionLink></article></div></Section>
    <CallToAction />
  </>;
}
