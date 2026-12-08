'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { contact } from '@/lib/site-content';

// The draft specifies these forms. Email delivery, consent wording and the
// mailing-list provider remain unconfirmed, so the preview never claims to send.
export function EnquiryForm({ volunteer = false }: { volunteer?: boolean }) {
  const [message, setMessage] = useState('');
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage('This preview does not send submissions yet. Please email info@thefaeafrica.org with your details.');
  }
  return <form className="enquiry-form" onSubmit={handleSubmit}>
    <div className="form-grid"><label>Name<input name="name" autoComplete="name" required minLength={2} /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
    {volunteer ? <><label>Skills<textarea name="skills" rows={2} required /></label><label>Availability<input name="availability" placeholder="When and for how long?" required /></label></> : <label>Topic<select name="topic" aria-label="Topic" defaultValue="general"><option value="donations">Donations</option><option value="partnerships">Partnerships</option><option value="volunteers">Volunteers</option><option value="general">General enquiry</option></select></label>}
    <label>Message<textarea name="message" rows={5} required minLength={10} /></label>
    <p className="form-note">Form preview · delivery is awaiting setup. Please use <a href={`mailto:${contact.email}`}>{contact.email}</a> for enquiries. Read our <Link href="/transparency#privacy">privacy information</Link>.</p>
    <button type="submit" className="button">{volunteer ? 'Send application' : 'Send message'} <span aria-hidden="true">↗</span></button>
    {message && <p className="form-feedback" role="status">{message}</p>}
  </form>;
}

export function NewsletterForm() {
  const [message, setMessage] = useState('');
  return <form className="newsletter-form" onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setMessage('Newsletter sign-up is being prepared. Please email info@thefaeafrica.org to stay in touch.'); }}>
    <label htmlFor="newsletter-email">Email address</label><div className="newsletter-input"><input id="newsletter-email" type="email" name="email" autoComplete="email" placeholder="Your email address" required /><button className="button" type="submit">Sign up <span aria-hidden="true">↗</span></button></div>
    <p className="small">Newsletter preview · mailing-list connection to follow. <Link href="/transparency#privacy">Privacy information</Link></p>
    {message && <p className="form-feedback" role="status">{message}</p>}
  </form>;
}
