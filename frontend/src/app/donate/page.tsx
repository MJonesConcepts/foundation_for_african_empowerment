import type { Metadata } from 'next';
import Link from 'next/link';
import { contact } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, ProjectLinks, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Donate & Sponsor', description: 'Support FAE’s work, a project, a child or a teacher.' };

export default function DonatePage() {
  return <>
    <PageIntro eyebrow="Donate" title="Your support can help make inclusive education possible." description="We promise to be accountable and transparent for every donation we receive."><div className="actions"><ActionLink href="#payment-methods">Donate now</ActionLink><ActionLink href="#sponsor" secondary>Become a sponsor</ActionLink></div></PageIntro>
    <Section id="ways-to-give" eyebrow="Three ways to give" title="Choose how"><div className="three-columns"><article className="path-card"><span className="step-number">01</span><h3>Support FAE’s work</h3><p>Help wherever it is needed most.</p><Link className="text-link" href="#payment-methods">How to donate ↗</Link></article><article className="path-card"><span className="step-number">02</span><h3>Support a project</h3><p>Choose Esilalei, Nazaret or another project.</p><Link className="text-link" href="#project-support">Choose a project ↗</Link></article><article className="path-card"><span className="step-number">03</span><h3>Give skills or goods</h3><p>Offer expertise or materials.</p><Link className="text-link" href="/volunteer">Share your skills ↗</Link></article></div></Section>
    <Section id="payment-methods" eyebrow="How to donate" title="Payment methods" tone="cream"><div className="three-columns"><article className="payment-card"><h3>Online</h3><p className="placeholder-copy">[Amounts, monthly option, payment partner to confirm]</p><button className="button button-outline" type="button" disabled>Online giving · to follow</button></article><article className="payment-card"><h3>Bank transfer (USD)</h3><dl className="bank-details">{['Bank', 'Branch', 'Account name', 'Account number', 'SWIFT code'].map(label => <div key={label}><dt>{label}</dt><dd>[To confirm]</dd></div>)}</dl></article><article className="payment-card"><h3>Mobile money</h3><p className="placeholder-copy">[If available: provider and payment details]</p></article></div><DraftNote>Which organization receives the gift and which receipts are issued. Payment details must be confirmed before accepting donations.</DraftNote></Section>
    <Section id="project-support" eyebrow="Support a project" title="Choose the community you want to support"><ProjectLinks /><p className="section-end">For project-specific giving, contact <a href={`mailto:${contact.email}?subject=Support%20an%20FAE%20project`}>{contact.email}</a>.</p></Section>
    <Section id="sponsor" eyebrow="Sponsor a child or a teacher" title="Be a sponsor" tone="yellow"><div className="prose"><DraftNote>How it works, what it covers, how long. Details and amounts to be supplied by FAE.</DraftNote><p>Sponsors are recognised and receive updates and a detailed report when the project is completed.</p><a className="button" href={`mailto:${contact.email}?subject=FAE%20sponsorship%20enquiry`}>Become a sponsor ↗</a></div></Section>
    <Section id="funds" eyebrow="Where the money goes" title="Open about every gift"><p className="prose">Each project page shows needs, costs and progress. See Transparency.</p><ActionLink href="/transparency#funds" secondary>Where your support goes</ActionLink></Section>
    <Section id="questions" eyebrow="Questions" title="For larger or structured support" tone="cream"><a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a></Section>
    <CallToAction />
  </>;
}
