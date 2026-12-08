'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import type { ProjectMapSpot } from '@/lib/project-map';
import { InteractiveTanzaniaMap } from './InteractiveTanzaniaMap';
import { ActionLink } from './SiteParts';
import styles from '@/app/HomeHero.module.css';

export function HomeLanding() {
  const router = useRouter();
  const [selectedSpot, setSelectedSpot] = useState<ProjectMapSpot | null>(null);
  const [previewSpot, setPreviewSpot] = useState<ProjectMapSpot | null>(null);
  const activeSpot = previewSpot ?? selectedSpot;
  const isSelected = activeSpot != null && activeSpot.id === selectedSpot?.id;

  return <section className={`home-hero ${styles.hero}`}>
    <video autoPlay muted loop playsInline aria-hidden="true" className={styles.video}>
      <source src="/media/hero/hero-video.mp4" type="video/mp4" />
    </video>
    <div className={styles.shade} aria-hidden="true" />
    <div className={`container hero-grid ${styles.content}`}>
      <div className={`hero-copy ${styles.copy}`}>
        <h1 className={styles.headline}>Our vision is of a world that is truly inclusive, supportive, protective and better for all children and young people.</h1>
        <div className={`actions ${styles.actions}`}>
          <div id="hero-project-selection" className={styles.projectSelection} aria-live="polite" aria-atomic="true">
            <Link className={`button ${styles.projectLink}`} href={activeSpot?.href ?? '/projects'} data-testid="hero-project-link">
              {activeSpot ? `${activeSpot.label} project${isSelected ? ' — Click here' : ''}` : 'Support a Project in Tanzania'}<span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ActionLink href="/projects#visit" secondary>View our schools</ActionLink>
        </div>
      </div>
      <InteractiveTanzaniaMap onProjectSelect={setSelectedSpot} onProjectPreview={setPreviewSpot} onProjectOpen={spot => router.push(spot.href)} selectedSpotId={selectedSpot?.id} selectionId="hero-project-selection" />
    </div>
  </section>;
}
