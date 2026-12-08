import Link from 'next/link';
import { contact, navigation } from '@/lib/site-content';

export default function Footer() {
  return <footer className="site-footer"><div className="container">
    <div className="footer-top"><div><Link href="/" className="footer-brand"><img src="/shared/fae-logo.svg" width="260" height="90" alt="Foundation for African Empowerment home" /></Link><p>Building inclusive learning spaces<br />with communities in Tanzania.</p></div><div><h2>Contact</h2><p>P.O. Box 116, Duluti<br />Arusha, Tanzania</p><a href={contact.phoneHref}>{contact.phone}</a><a href={contact.whatsapp}>Call / WhatsApp ↗</a><a href={`mailto:${contact.email}`}>{contact.email}</a></div><div><h2>Follow</h2><a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a><p className="small">@foundation_african_empowerment</p><Link href="/#newsletter">Newsletter sign-up ↗</Link></div></div>
    <div className="footer-navigation">{navigation.map(group => <div key={group.href}><h3><Link href={group.href}>{group.title}</Link></h3>{group.links.slice(0, 5).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</div>)}</div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} Foundation for African Empowerment</p><div><Link href="/transparency#privacy">Privacy</Link><Link href="/transparency#child-protection">Child protection</Link><Link href="/transparency#reports">Reports</Link></div></div>
  </div></footer>;
}
