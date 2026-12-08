import type { Metadata } from 'next';
import { contact } from '@/lib/site-content';
import { EnquiryForm } from '@/components/site/Forms';
import { ActionLink, PageIntro, Section, PhotoPlaceholder } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Contact Us', description: 'Contact the Foundation for African Empowerment in Arusha, Tanzania.' };

export default function ContactPage() {
  return <>
    <PageIntro eyebrow="Contact Us" title="We would like to hear from you." description="Write or call us with your questions or comments. Visiting a school? See the project pages." />
    <Section id="contact-details"><div className="split-content"><div className="contact-details"><h2>The Foundation for African Empowerment</h2><address>P.O. Box 116, Duluti<br />Arusha, Tanzania</address><a href={contact.phoneHref}>{contact.phone}</a><a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">Call / WhatsApp ↗</a><a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram @foundation_african_empowerment ↗</a></div><PhotoPlaceholder kind="graphic" label="Arusha location map" /></div></Section>
    <Section id="message" eyebrow="Get in touch" title="Send a message" tone="cream"><div className="split-content form-section"><div><p className="lead">Donations, partnerships, volunteers or a general question.</p><p>Choose a topic and tell us how we can help.</p><ActionLink href="/projects#visit" secondary>Visiting a school?</ActionLink></div><EnquiryForm /></div></Section>
  </>;
}
