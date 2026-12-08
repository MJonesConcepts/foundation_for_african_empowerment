import Link from 'next/link';
import type { ReactNode } from 'react';
import { projects, stories, type Project } from '@/lib/site-content';

export function ActionLink({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <Link className={`button ${secondary ? 'button-outline' : ''}`} href={href}>{children}<span aria-hidden="true">↗</span></Link>;
}

export function PhotoPlaceholder({ label, kind = 'photo', portrait = false }: { label: string; kind?: 'photo' | 'graphic' | 'logo' | 'video'; portrait?: boolean }) {
  return <figure className={`media-placeholder ${portrait ? 'media-portrait' : ''} media-${kind}`} data-placeholder={kind} role="img" aria-label={`${kind} placeholder: ${label}`}>
    <div className="placeholder-art" aria-hidden="true">
      <svg viewBox="0 0 72 56" fill="none"><rect x="2" y="2" width="68" height="52" rx="2" /><circle cx="49" cy="17" r="5" /><path d="m3 45 20-20 17 17 10-10 20 21" /></svg>
    </div>
    <figcaption><span>{kind === 'photo' ? 'Photo to add' : `${kind} to add`}</span><strong>{label}</strong></figcaption>
  </figure>;
}

export function DraftNote({ children }: { children: ReactNode }) {
  return <p className="draft-note"><span className="draft-label">To confirm</span>{children}</p>;
}

export function Section({ id, eyebrow, title, children, tone = '', className = '' }: { id?: string; eyebrow?: string; title?: string; children: ReactNode; tone?: string; className?: string }) {
  return <section id={id} className={`section ${tone ? `section-${tone}` : ''} ${className}`}><div className="container">
    {(eyebrow || title) && <header className="section-heading">{eyebrow && <p className="eyebrow">{eyebrow}</p>}{title && <h2>{title}</h2>}</header>}
    {children}
  </div></section>;
}

export function PageIntro({ eyebrow, title, description, photo, children }: { eyebrow: string; title: string; description?: string; photo?: string; children?: ReactNode }) {
  return <section className={`page-intro ${photo ? 'page-intro-split' : ''}`}><div className="container intro-grid">
    <div className="intro-copy"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="intro-description">{description}</p>}{children}</div>
    {photo && <PhotoPlaceholder label={photo} />}
  </div></section>;
}

export function CallToAction() {
  return <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">Take part</p><h2>Be part of the change</h2></div><div className="actions"><ActionLink href="/donate">Donate</ActionLink><ActionLink href="/partner" secondary>Partner with us</ActionLink></div></div></section>;
}

export function ProjectCard({ project }: { project: Project }) {
  return <article className="project-card" data-project={project.slug}>
    <Link href={`/projects/${project.slug}`} className="media-link" aria-label={`Explore ${project.name}`}><PhotoPlaceholder label={project.photo} /></Link>
    <div className="card-body"><p className="card-meta">{project.category} · {project.region}</p><h3><Link href={`/projects/${project.slug}`}>{project.name === 'Esilalei' || project.name === 'Nazaret' ? `${project.name} Early Childhood Project` : project.name}</Link></h3><p>{project.summary}</p><Link href={`/projects/${project.slug}`} className="text-link">See the project <span aria-hidden="true">↗</span></Link></div>
  </article>;
}

export function StoryCard({ story }: { story: typeof stories[number] }) {
  return <article className="story-card"><Link href={`/news/${story.slug}`} className="media-link" aria-label={`Read ${story.title}`}><PhotoPlaceholder label={story.photo} /></Link><div className="card-body"><p className="card-meta">{story.category} · [Date]</p><h3><Link href={`/news/${story.slug}`}>{story.title}</Link></h3><p>{story.summary}</p><Link className="text-link" href={`/news/${story.slug}`}>Read the story <span aria-hidden="true">↗</span></Link></div></article>;
}

export function SupportSteps() {
  return <div className="steps-grid">{[
    ['Choose a project.', 'Pick the school or the need you want to support.'],
    ['Give or sponsor.', 'One-off, monthly, or sponsor a child, a teacher or a classroom.'],
    ['Follow the results.', 'Sponsors are recognised and receive updates and a detailed report when the project is complete.'],
  ].map(([title, body], index) => <article key={title} className="step"><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div>;
}

export function ProjectLinks() {
  return <div className="inline-links">{projects.map(project => <Link key={project.slug} href={`/projects/${project.slug}`}>{project.name} <span aria-hidden="true">↗</span></Link>)}</div>;
}
