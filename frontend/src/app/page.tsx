import type { Metadata } from 'next';
import { areas, projects, stories } from '@/lib/site-content';
import { ActionLink, DraftNote, ProjectCard, Section, StoryCard, SupportSteps } from '@/components/site/SiteParts';
import { HomeLanding } from '@/components/site/HomeLanding';
import { NewsletterForm } from '@/components/site/Forms';
import areaStyles from './HomeAreas.module.css';

export const metadata: Metadata = { title: 'Every child deserves a place to learn' };

export default function HomePage() {
  return <>
    <HomeLanding />
    <section className="stats-band" aria-label="Figures from the website draft"><div className="container"><div className="stats-grid"><div><strong>85</strong><span>children enrolled in Esilalei</span></div><div><strong>40</strong><span>seats in the first classroom</span></div><div><strong>14</strong><span>schools where FAE works [confirm]</span></div></div><p className="stats-note">Draft figures · reporting dates to be confirmed</p></div></section>
    <Section id="areas" eyebrow="What we do" title="Six areas of work">
      <div className="areas-grid">{areas.map(area => <article className={`area-card ${areaStyles.card}`} key={area.id}>
        <header className={areaStyles.header}><h3><a href={`/work#${area.id}`}>{area.title}</a></h3></header>
        <div className={areaStyles.body}>
          <p>{area.summary}</p>
          <a className="text-link" href={`/work#${area.id}`}>Explore this work <span aria-hidden="true">↗</span></a>
        </div>
      </article>)}</div>
    </Section>
    <Section eyebrow="Our projects" title="Where we work now"><div className="card-grid">{[projects[0], projects[1], projects[5]].map(project => <ProjectCard key={project.slug} project={project} />)}</div><div className="section-end"><ActionLink href="/projects" secondary>Explore all projects</ActionLink></div></Section>
    <Section eyebrow="How your support works" title="From your gift to a classroom" tone="cream"><SupportSteps /></Section>
    <Section id="visit" eyebrow="Visit" title="Passing by? Stop at our school."><div className="split-content"><div><p>Visit the projects and the communities behind them.</p><DraftNote>Where to find us, when to come, how to visit respectfully, photo rules, and how to give on the spot.</DraftNote><ActionLink href="/projects#visit">Plan your visit</ActionLink></div><div className="visit-graphic" data-placeholder="graphic"><span aria-hidden="true">↗</span><p>School visit illustration<br /><small>Graphic to add</small></p></div></div></Section>
    <Section id="updates" eyebrow="Latest updates" title="What is happening now"><div className="card-grid">{stories.map(story => <StoryCard key={story.slug} story={story} />)}</div><div className="section-end"><ActionLink href="/news" secondary>All stories & news</ActionLink></div></Section>
    <Section id="newsletter" eyebrow="Newsletter sign-up" title="Stay Connected" tone="olive"><div className="split-content"><p className="lead">Building inclusive learning spaces with communities in Tanzania. Follow the projects and the people behind them.</p><NewsletterForm /></div></Section>
  </>;
}
