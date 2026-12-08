import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/site/Forms';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Volunteer & Intern', description: 'Contribute your skills and support community-led change with FAE.' };

export default function VolunteerPage() {
  return <>
    <PageIntro eyebrow="Volunteer and intern" title="Contribute your skills. Support community-led change." description="We welcome professionals, students and others whose skills match what our projects need."><div className="actions"><ActionLink href="#apply">How to apply</ActionLink></div></PageIntro>
    <Section id="profiles" eyebrow="Who we are looking for" title="Profiles"><DraftNote>Skills FAE needs now.</DraftNote></Section>
    <Section id="ways" eyebrow="Ways to contribute" title="Choose a path" tone="cream"><div className="three-columns"><article><h3>In Arusha office</h3><p className="placeholder-copy">[Roles, duration]</p></article><article><h3>In projects and partner institutions</h3><p className="placeholder-copy">[Roles, duration]</p></article><article><h3>From a distance</h3><p>Only where someone can coordinate.</p></article></div></Section>
    <Section id="expectations" eyebrow="What to expect" title="Before you apply"><div className="three-columns">{['Duties and supervision', 'Duration and training', 'Costs and what they pay for'].map(title => <article className="path-card" key={title}><h3>{title}</h3><p className="placeholder-copy">[FAE to write]</p></article>)}</div></Section>
    <Section id="safeguarding" eyebrow="Safeguarding and ethics" title="Respect for children and communities" tone="yellow"><DraftNote>Child protection, privacy, photo consent and code of conduct.</DraftNote><ActionLink href="/transparency#child-protection" secondary>Child protection & photo consent</ActionLink></Section>
    <Section id="apply" eyebrow="How to apply" title="Send us your details"><div className="split-content form-section"><div><p className="lead">Name · Email · Skills · Availability · Message</p><DraftNote>Requirements, documents, deadlines and the application contact to confirm.</DraftNote><PhotoPlaceholder label="Volunteers working with the FAE team" /></div><EnquiryForm volunteer /></div></Section>
    <Section id="voices" eyebrow="Volunteer voices" title="An experience to share" tone="cream"><div className="split-content"><PhotoPlaceholder label="Volunteer portrait with permission" /><p className="placeholder-quote">[One short testimonial, with permission.]</p></div></Section>
    <CallToAction />
  </>;
}
