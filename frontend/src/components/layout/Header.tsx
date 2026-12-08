'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation, searchPages } from '@/lib/site-content';
import homeStyles from './HeaderHome.module.css';

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState('');
  const navRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDialogElement>(null);
  const results = searchPages.filter(page => `${page.title} ${page.summary}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 10);

  function closeMenus() {
    setMenuOpen(false);
    navRef.current?.querySelectorAll('details[open]').forEach(item => item.removeAttribute('open'));
  }
  useEffect(() => { closeMenus(); }, [pathname]);
  useEffect(() => {
    if (pathname !== '/') {
      setScrolled(false);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);
  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        navRef.current.querySelectorAll('details[open]').forEach(item => item.removeAttribute('open'));
      }
    }
    document.addEventListener('click', closeOutside);
    return () => document.removeEventListener('click', closeOutside);
  }, []);

  return <>
    {pathname === '/' && <div className={homeStyles.spacer} aria-hidden="true" />}
    <header className={pathname === '/' ? `site-header ${homeStyles.header}${scrolled ? ` ${homeStyles.scrolled}` : ''}` : 'site-header'} data-scrolled={pathname === '/' ? scrolled : undefined}>
      <div className="brand-stripe" aria-hidden="true" />
      <div className="container brand-row">
        <Link href="/" className="brand-logo" aria-label="FAE home" onClick={closeMenus}>
          <img src="/shared/fae-logo.svg" width="260" height="90" alt="The Foundation for African Empowerment" />
        </Link>
        <p className="brand-tagline">Building inclusive learning spaces<br />with communities in Tanzania.</p>
        <div className="header-tools">
          <button className="icon-button" type="button" aria-label="Search the site" onClick={() => { closeMenus(); searchRef.current?.showModal(); }}><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 5 5" /></svg><span className="tool-label">Search</span></button>
          <details className="language-menu"><summary aria-label="Language: English">EN <span aria-hidden="true">⌄</span></summary><div className="language-panel"><strong>English</strong><p>Italiano · translation to follow</p><p>Kiswahili · subject to FAE’s decision</p></div></details>
          <Link className="button header-donate" href="/donate" onClick={closeMenus}>Donate <span aria-hidden="true">↗</span></Link>
          <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}><span aria-hidden="true">{menuOpen ? '×' : '☰'}</span></button>
        </div>
      </div>
      <nav id="primary-navigation" ref={navRef} aria-label="Main navigation" className={`primary-nav ${menuOpen ? 'nav-open' : ''}`}>
        <div className="container nav-row">{navigation.map(group => group.links.length ? <details className="nav-group" key={group.href}>
          <summary className={pathname.startsWith(group.href) || (group.href === '/work' && (pathname.startsWith('/projects') || pathname === '/impact')) ? 'nav-active' : ''}>{group.title}<span aria-hidden="true">⌄</span></summary>
          <div className="nav-dropdown"><Link href={group.href} className="nav-overview" onClick={closeMenus}>{group.title} overview <span aria-hidden="true">↗</span></Link>{group.links.map(([title, href]) => <Link key={href} href={href} onClick={closeMenus}>{title}</Link>)}</div>
        </details> : <Link key={group.href} className={`nav-direct ${pathname === group.href ? 'nav-active' : ''}`} href={group.href} onClick={closeMenus}>{group.title}</Link>)}<span className="nav-location">Tanzania · East Africa</span></div>
      </nav>
    </header>
    <dialog ref={searchRef} className="search-dialog" aria-labelledby="search-title" onClose={() => setQuery('')} onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); searchRef.current?.close(); } }} onClick={event => { if (event.target === event.currentTarget) searchRef.current?.close(); }}>
      <div className="search-panel"><div className="search-heading"><h2 id="search-title">Search FAE</h2><button className="icon-button" type="button" aria-label="Close search" onClick={() => searchRef.current?.close()}>×</button></div>
        <form role="search" onSubmit={event => { event.preventDefault(); if (results[0]) { router.push(results[0].href); searchRef.current?.close(); } }}><label htmlFor="site-search">Find a project, story or page</label><input autoFocus id="site-search" type="search" value={query} placeholder="Try Esilalei, water or volunteering" onChange={event => setQuery(event.target.value)} /></form>
        <p className="small muted" role="status">{query ? `${results.length} matching pages` : 'Explore the site'}</p>
        <ul className="search-results">{results.map(result => <li key={result.href}><Link href={result.href} onClick={() => searchRef.current?.close()}><strong>{result.title} <span aria-hidden="true">↗</span></strong><span>{result.summary}</span></Link></li>)}</ul>{!results.length && <p>No pages found. Try another word or <Link href="/contact" onClick={() => searchRef.current?.close()}>contact us</Link>.</p>}
      </div>
    </dialog>
  </>;
}
