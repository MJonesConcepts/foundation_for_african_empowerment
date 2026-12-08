import { PageIntro, Section, ActionLink } from '@/components/site/SiteParts';
export default function NotFound() {
  return <><PageIntro eyebrow="Page not found" title="Let’s find your way back." description="This page could not be found. Explore FAE’s projects or return to the homepage." /><Section><div className="actions"><ActionLink href="/">Back to home</ActionLink><ActionLink href="/projects" secondary>Explore projects</ActionLink></div></Section></>;
}
