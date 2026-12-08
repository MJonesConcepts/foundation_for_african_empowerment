import type { Metadata } from 'next';
import { contact } from '@/lib/site-content';
import { ActionLink, PageIntro, Section, PhotoPlaceholder, DraftNote, CallToAction } from '@/components/site/SiteParts';

export const metadata: Metadata = { title: 'Get Involved', description: 'Donate or sponsor, partner with FAE, offer your expertise, or host a fundraiser.' };

export default function GetInvolvedPage() {
  return <>
    <PageIntro eyebrow="Get Involved" title="Be part of the change" description="There are four ways to take part: donate or sponsor, partner with us, offer your expertise as a volunteer or intern, or host a fundraiser. Choose the one that suits you." />
    <Section id="ways" eyebrow="Take part" title="Find your way to help"><div className="four-columns">{[
      ['Donate & sponsor', 'Support FAE, a specific project, a child or a teacher.', '/donate'],
      ['Partner with us', 'Fund a project, collaborate, or share technical expertise.', '/partner'],
      ['Volunteer & intern', 'Contribute your skills. Support community-led change.', '/volunteer'],
      ['Host a fundraiser', 'Bring friends, family, colleagues or classmates together.', '#fundraiser'],
    ].map(([title, body, href], index) => <article className="path-card" key={title}><span className="step-number">0{index + 1}</span><h3>{title}</h3><p>{body}</p><ActionLink href={href} secondary>Find out more</ActionLink></article>)}</div></Section>
    <Section id="fundraiser" eyebrow="Host a fundraiser" title="Host a Dinner with a Purpose" tone="yellow"><div className="split-content"><div><p className="lead">Friends, families, colleagues and classmates can raise funds for FAE with a dinner, lunch or other event.</p><DraftNote>Confirm the event name, dates, campaign, host pack and hashtag.</DraftNote><a className="button" href={`mailto:${contact.email}?subject=Host%20a%20fundraiser`}>Register your interest ↗</a></div><PhotoPlaceholder label="Dinner with a Purpose · community fundraiser" /></div><div className="three-columns section-end">{[['Register', 'Register by form or email.'], ['Receive your host pack', 'Invitations, information about FAE, how to donate, and a guest list.'], ['Plan and share', 'Plan your event, invite guests and share the donation link.']].map(([title, body], index) => <article key={title}><span className="step-number">{index + 1}</span><h3>{title}</h3><p>{body}</p></article>)}</div></Section>
    <Section id="questions" eyebrow="Questions" title="Talk to us"><p>Email <a href={`mailto:${contact.email}`}>{contact.email}</a> or call <a href={contact.phoneHref}>{contact.phone}</a>.</p><DraftNote>Membership and ambassadors are pending FAE’s decision.</DraftNote></Section>
    <CallToAction />
  </>;
}
