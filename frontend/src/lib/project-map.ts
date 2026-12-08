import { projects } from './site-content';

type Point = readonly [number, number];
type Location = {
  id: string;
  projectSlug: string;
  label: string;
  point: Point;
  labelPoint: Point;
  locationNote: string;
  sources: readonly string[];
};

// Coordinates are calibrated to the printed Arusha city symbol on this raster.
// This is an overview of communities, not a map for navigation to school gates.
function nearArusha(latitude: number, longitude: number): Point {
  return [808 + (longitude - 36.6833) * 111.3, 295 - (latitude + 3.3667) * 111.7];
}

const locations: Location[] = [
  {
    id: 'esilalei', projectSlug: 'esilalei', label: 'Esilalei',
    point: nearArusha(-3.48228, 35.93540), labelPoint: [560, 300],
    locationNote: 'Esilalei community, Arusha Region. Approximate community location.',
    sources: ['https://www.geonames.org/11003823/esilalei.html'],
  },
  {
    id: 'enjoro', projectSlug: 'enjoro', label: 'Enjoro',
    point: nearArusha(-3.45534, 36.60020), labelPoint: [560, 140],
    locationNote: 'Enjoro school area, Arusha. Approximate location.',
    sources: ['https://www.thefaeafrica.org/explore-enjoro-maasai-community/', 'https://www.openstreetmap.org/node/10836698441'],
  },
  {
    id: 'moivaro', projectSlug: 'moivaro', label: 'Moivaro',
    point: nearArusha(-3.37617, 36.75655), labelPoint: [1010, 140],
    locationNote: 'Moivaro Primary School area, Arumeru, Arusha. Approximate location.',
    sources: ['https://www.thefaeafrica.org/our-impact/', 'https://www.openstreetmap.org/node/10837349534'],
  },
  {
    id: 'chemka', projectSlug: 'chemka', label: 'Chemka',
    point: nearArusha(-3.44050, 37.18346), labelPoint: [1010, 300],
    locationNote: 'Chemka village, Hai District, Kilimanjaro. Approximate community location.',
    sources: ['https://www.thefaeafrica.org/our-impact/', 'https://elevationmap.net/chemka-masama-rundugai-hai-tz-1012570282'],
  },
  {
    id: 'nazaret', projectSlug: 'nazaret', label: 'Nazaret',
    // The published initiative identifies Nazaret with the Samaria area southwest
    // of Kilimanjaro airport. Use Samaria's community position, not an invented
    // school coordinate or the unrelated Nazareti Primary School near Usa River.
    point: nearArusha(-3.43437, 36.97144), labelPoint: [1010, 460],
    locationNote: 'Nazaret, Samaria area, southwest of Kilimanjaro airport. Approximate area; exact school location unverified.',
    sources: ['https://platform.ecedcluster.africa/initiative/inclusive-early-childhood-center-nazaret-tanzania', 'https://www.openstreetmap.org/node/7815949046'],
  },
  {
    id: 'arusha-city', projectSlug: 'other', label: 'Arusha City',
    point: [808, 295], labelPoint: [560, 460],
    locationNote: 'Children, Youths and Parents Violence Prevention Project, Arusha City. City-level location.',
    sources: ['https://www.thefaeafrica.org/projects/'],
  },
  {
    id: 'buigiri', projectSlug: 'other', label: 'Buigiri',
    // Local placement relative to the printed Dodoma symbol; the school's mapped
    // position is approximately 36.02568 E, 6.13984 S.
    point: [730, 609], labelPoint: [580, 625],
    locationNote: 'Buigiri School for the Blind, Dodoma Region. Approximate school-area location.',
    sources: ['https://www.thefaeafrica.org/projects/', 'https://www.openstreetmap.org/node/10846043571'],
  },
  {
    id: 'paje', projectSlug: 'other', label: 'Paje · Zanzibar',
    // The island is enlarged on the illustration. Align with its southeast coast
    // rather than placing an uncorrected graticule coordinate in the ocean.
    point: [1113, 627], labelPoint: [960, 770],
    locationNote: 'Primary school building project, Paje, southeast Zanzibar. Approximate community location.',
    sources: ['https://www.thefaeafrica.org/projects/', 'https://www.geonames.org/150839/paje.html'],
  },
];

// Project names and destinations follow the same content as the project pages.
export const projectMapSpots = locations.flatMap(location => {
  const project = projects.find(item => item.slug === location.projectSlug);
  return project ? [{ ...location, project, href: `/projects/${project.slug}` }] : [];
});

export type ProjectMapSpot = (typeof projectMapSpots)[number];
