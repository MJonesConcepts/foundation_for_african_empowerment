import type { Metadata } from 'next';
import { contact } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Partner with Us', description: 'Fund a project, build an institutional partnership, or share technical expertise with FAE.' };

export default function PartnerPage() {
  return <>
    <PageIntro eyebrow="Partner with us" title="Partner with FAE to build lasting change." description="We welcome partners who share our priorities and want sustainable results." photo="FAE and partners working with a community" />
    <Section id="partnerships" eyebrow="Three partnership paths" title="Work with us"><div className="three-columns">{[
      ['Fund a project', 'Foundations and donors.'], ['Corporate and institutional partnerships', 'Companies, schools, universities and public bodies.'], ['Technical expertise and collaboration', 'Research, training and professional support.'],
    ].map(([title, body], index) => <article className="path-card" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></Section>
    <Section id="why-fae" eyebrow="Why FAE" title="Partnerships built with communities" tone="cream"><ul className="check-list">{['A measurable impact on children', 'Solutions built with communities', 'Direct involvement of partners', 'Accountability and open records', 'Public recognition of partners', 'A focused choice of project'].map(item => <li key={item}>{item}</li>)}</ul><div className="section-end"><ActionLink href="/projects" secondary>Explore the projects</ActionLink></div></Section>
    <Section id="partners" eyebrow="Our partners" title="Who we work with"><div className="partner-grid">{[1, 2, 3, 4].map(index => <PhotoPlaceholder key={index} kind="logo" label={`Approved partner ${index}`} />)}</div><p className="small section-end">Only partners who approve are shown.</p></Section>
    <Section id="contact" eyebrow="Start a conversation" title="Let’s explore a partnership" tone="yellow"><DraftNote>Named partnership contact, downloadable profile and case statement to add.</DraftNote><a className="button" href={`mailto:${contact.email}?subject=Partnership%20enquiry`}>Contact FAE ↗</a><div className="download-placeholders"><button className="button button-outline" type="button" disabled>FAE profile · PDF to add</button><button className="button button-outline" type="button" disabled>Case statement · PDF to add</button></div></Section>
    <CallToAction />
  </>;
}
