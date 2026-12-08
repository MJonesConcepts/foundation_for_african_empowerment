'use client';

import { useState } from 'react';
import Link from 'next/link';
import { projects, type Project } from '@/lib/site-content';
import { ProjectCard } from './SiteParts';

const positions: Record<string, [number, number, string]> = {
  enjoro: [43, 25, 'Enjoro'], chemka: [70, 22, 'Chemka'], esilalei: [49, 37, 'Esilalei'],
  nazaret: [49, 48, 'Nazaret'], moivaro: [33, 58, 'Moivaro'], other: [81, 69, 'Zanzibar'],
};

export function TanzaniaMap({ visibleProjects = projects }: { visibleProjects?: Project[] }) {
  return <figure className="tanzania-map" data-placeholder="graphic" aria-label="Schematic Tanzania project map; artwork and precise locations to follow">
    <span className="map-heading">Tanzania <span>Project map</span></span>
    <div className="map-canvas"><svg className="map-shape" viewBox="0 0 400 420" aria-hidden="true"><path d="M70 65 176 32 301 48 320 127 305 171 324 241 306 355 258 375 179 363 113 374 73 325 91 257 45 192 38 124Z" /></svg>
      {visibleProjects.map(project => {
        const [left, top, label] = positions[project.slug];
        return <Link key={project.slug} href={`/projects/${project.slug}`} className="map-pin" style={{ left: `${left}%`, top: `${top}%` }} aria-label={`View ${project.name} project`}><span className="pin-dot" /><span>{label}</span></Link>;
      })}
    </div><figcaption>Map graphic placeholder · illustrative locations. Select a project to explore.</figcaption>
  </figure>;
}

export default function ProjectDirectory() {
  const [filter, setFilter] = useState('All');
  const visibleProjects = filter === 'All' ? projects : projects.filter(project => project.tags.includes(filter));
  return <>
    <div className="directory-intro"><TanzaniaMap visibleProjects={visibleProjects} /><div><p className="eyebrow">Find a project</p><h2>Communities at the heart of our work.</h2><p>Click a pin on the map or choose a project. From early learning spaces to safe water and inclusive playgrounds, explore the work with each community.</p><p className="small muted">The map is schematic. Final artwork and confirmed project locations will be added.</p></div></div>
    <div className="filter-bar" role="group" aria-label="Filter projects">{['All', 'Early learning', 'Schools', 'Water', 'Sports'].map(label => <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}</div>
    <p className="result-count" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} · {filter}</p>
    <div className="card-grid" data-testid="project-grid">{visibleProjects.map(project => <ProjectCard key={project.slug} project={project} />)}</div>
  </>;
}
