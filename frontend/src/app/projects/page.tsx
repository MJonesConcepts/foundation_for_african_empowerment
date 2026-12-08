import type { Metadata } from 'next';
import ProjectDirectory from '@/components/site/ProjectDirectory';
import { PageIntro, Section, ProjectLinks, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Our Projects', description: 'Explore FAE projects in Tanzania: early learning, schools, water and inclusive sports.' };

export default function ProjectsPage() {
  return <>
    <PageIntro eyebrow="Our projects" title="Where we work" description="Click a pin on the map or choose a project." />
    <Section id="directory"><ProjectDirectory /></Section>
    <Section id="visit" eyebrow="Visit our schools" title="Passing by? You are welcome." tone="cream"><p className="prose">Find the project you would like to visit, then contact FAE to arrange your visit.</p><DraftNote>Where to find each school, when to come, who will greet you, and photo and visiting rules to be confirmed.</DraftNote><ProjectLinks /></Section>
    <CallToAction />
  </>;
}
