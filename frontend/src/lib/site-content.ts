// Source: FAE Website – Draft.pdf and the companion page-content PDF it references.
// Bracketed content deliberately remains subject to FAE's confirmation.
export const contact = {
  email: 'info@thefaeafrica.org', phone: '+255 767 187299', phoneHref: 'tel:+255767187299',
  whatsapp: 'https://wa.me/255767187299', address: 'P.O. Box 116, Duluti, Arusha, Tanzania',
  instagram: 'https://www.instagram.com/foundation_african_empowerment/',
};

export const navigation = [
  { title: 'About Us', href: '/about', links: [
    ['Why we exist', '/about#why-we-exist'], ['How we work', '/about#how-we-work'],
    ['Values', '/about#values'], ['Leadership & governance', '/about#leadership'], ['Partners', '/about#partners'],
  ] },
  { title: 'Our Work', href: '/work', links: [
    ['Tanzania context', '/work#tanzania'], ['Six areas of work', '/work#areas'],
    ['All projects (map)', '/projects'], ['Esilalei', '/projects/esilalei'], ['Nazaret', '/projects/nazaret'],
    ['Enjoro', '/projects/enjoro'], ['Chemka', '/projects/chemka'], ['Moivaro', '/projects/moivaro'],
    ['Other projects', '/projects/other'], ['Our Impact', '/impact'],
  ] },
  { title: 'Stories & News', href: '/news', links: [
    ['News and updates', '/news#updates'], ['Community voices', '/news#community'],
    ['Lessons from the field', '/news#lessons'], ['Events', '/news#events'], ['Gallery & video', '/news#gallery'],
  ] },
  { title: 'Get Involved', href: '/get-involved', links: [
    ['Donate & sponsor', '/donate'], ['Partner with us', '/partner'], ['Volunteer & intern', '/volunteer'],
    ['Host a fundraiser', '/get-involved#fundraiser'],
  ] },
  { title: 'Transparency', href: '/transparency', links: [
    ['Annual reports', '/transparency#reports'], ['Use of funds', '/transparency#funds'],
    ['Governance', '/transparency#governance'], ['Child protection & photo consent', '/transparency#child-protection'],
    ['Privacy policy', '/transparency#privacy'],
  ] },
  { title: 'Contact Us', href: '/contact', links: [] },
];

export const areas = [
  { id: 'education', title: 'Disability-inclusive education', summary: 'Schools where every child can enrol, take part and learn.',
    body: 'In an inclusive school, all children, with and without disabilities, are enrolled, take part and learn in regular schools, without discrimination.', project: 'enjoro' },
  { id: 'water', title: 'Water, sanitation and hygiene', summary: 'Safe water and clean facilities at school.',
    body: 'Safe water and clean toilets keep children healthy and in class. At Chemka Primary School, FAE helped bring safe water to a school where children had carried water for up to 3 km from ponds that animals also used.', project: 'chemka' },
  { id: 'health', title: 'Healthcare and nutrition', summary: 'Healthy children learn better.',
    body: 'FAE works so that children can reach health care and nutritious food through their schools and communities.', project: 'chemka' },
  { id: 'women', title: 'Women’s economic empowerment', summary: 'Supporting the families behind the children.',
    body: 'FAE works with women in the communities where it works, because families shape children’s chances to learn.', pending: 'FAE to describe the current activities.' },
  { id: 'protection', title: 'Ending violence against children', summary: 'Protection at home, at school and in the community.',
    body: 'FAE’s work includes the parents and caregivers who are primarily responsible for protecting children. FAE runs a Children, Youths and Parents Violence Prevention Project in Arusha City.', project: 'other' },
  { id: 'advocacy', title: 'Awareness and advocacy', summary: 'Changing attitudes towards children with disabilities.',
    body: 'FAE works to change attitudes towards children with disabilities, and to have its approaches included in school, partner and local government policies and programmes.', pending: 'Add current campaigns, events and figures.' },
];

export type Project = {
  slug: string; name: string; title: string; category: string; region: string; tags: string[];
  summary: string; intro: string; why: string; progress: string;
  needs: { title: string; body: string; cost: string }[];
  milestone: string; photo: string; pending?: string;
};

export const projects: Project[] = [
  { slug: 'esilalei', name: 'Esilalei', title: 'Esilalei: 85 children, 40 seats', category: 'Early learning', region: 'Arusha Region', tags: ['Early learning'],
    summary: 'First classroom open since 2025: 85 children enrolled for 40 seats. Next: a second classroom, water and books.',
    intro: 'A community-led early childhood classroom in Esilalei village, Arusha Region, built with the support of FAE and its partner Karava Brothers. It opened in 2025.',
    why: 'For many Maasai children in Esilalei the nearest school is up to 10 km away, so children start late. A classroom close to home lets them begin at the right age and prepares them for primary school, with a first step into Kiswahili and English.',
    progress: 'Maasai elders and mothers welcomed the classroom with enthusiasm. 40 seats were designed. 85 children enrolled.',
    needs: [
      { title: 'More space', body: 'At least one or two more classrooms.', cost: '[Estimated cost]' },
      { title: 'Clean water near the school', body: 'Better hygiene for children and teachers.', cost: '[Estimated cost]' },
      { title: 'Books and materials', body: 'Learning and playing resources.', cost: '[Estimated cost]' },
    ], milestone: '2025 · First classroom opens, 85 children enrolled.', photo: 'Esilalei classroom and community', pending: 'Confirm the reporting date for enrolment and the next classroom’s costs.' },
  { slug: 'nazaret', name: 'Nazaret', title: 'Nazaret Early Childhood Project', category: 'Early learning', region: 'Arusha Region', tags: ['Early learning'],
    summary: '[Short description and one key number]', intro: '[Project overview: location, why the project exists, status, number of seats and children, partners.]',
    why: '[Community priorities and the need for early learning close to home.]', progress: '[Current progress and results, confirmed by FAE.]',
    needs: [{ title: 'Current priorities', body: '[Urgent needs and the next steps.]', cost: '[Estimated cost]' }],
    milestone: '[Date] · [Project milestone]', photo: 'Nazaret school and community', pending: 'Project details and figures to be supplied by FAE.' },
  { slug: 'enjoro', name: 'Enjoro', title: 'Enjoro Primary School', category: 'School classrooms', region: 'Arusha', tags: ['Schools', 'Sports'],
    summary: 'School classrooms and inclusive sports. [Status today]',
    intro: 'Enjoro is a Maasai community in Arusha Rural District, about 45 km from Arusha town, on the hills of Mount Meru. Projects: classroom building, and an inclusive sports field and playground.',
    why: 'After a participatory assessment, the community named access to education as its first priority. Children with disabilities were the most affected, because school buildings could not take them in.',
    progress: 'With Gulf for Good, FAE works to build classrooms so that pupils who studied under a tree can have a classroom. [Update the status.]',
    needs: [{ title: 'Classrooms and learning spaces', body: '[What has been built, what is still needed, and current priorities.]', cost: '[Needs and costs]' }],
    milestone: '[Date] · [Latest classroom or sports milestone]', photo: 'Enjoro classrooms and inclusive sports', pending: 'Update pupil numbers, classroom capacity, partners and project status.' },
  { slug: 'chemka', name: 'Chemka', title: 'Chemka: water and sports', category: 'Water and sports', region: 'Kilimanjaro', tags: ['Water', 'Sports'],
    summary: 'Safe water for the primary school and inclusive sports facilities. [Status today]',
    intro: 'Chemka is a village in the Kilimanjaro region. Projects include safe water for the primary school (2017) and sports facilities (2018).',
    why: 'Needs in water, health care, education and livelihoods, and village leaders ready to collaborate, brought FAE and the community together.',
    progress: 'FAE worked with BAM International, Hai District Council, the school and the village to bring safe water to the school. With two friends of FAE from the United States, FAE built facilities for volleyball, netball and football and supplied equipment.',
    needs: [{ title: 'The community’s next priorities', body: '[A village dispensary and water for irrigation were named as needs; update.]', cost: '[Needs and costs]' }],
    milestone: '2017 · School water project. 2018 · Inclusive sports facilities.', photo: 'Chemka school water and sports facilities', pending: 'Confirm current project status, outcomes and community priorities.' },
  { slug: 'moivaro', name: 'Moivaro', title: 'Moivaro inclusive playground', category: 'Inclusive playground', region: 'Arusha', tags: ['Schools', 'Sports'],
    summary: 'A playground for the special needs center and the whole school. [Status today]',
    intro: 'FAE worked with Moivaro Primary School and the Moivaro Special Needs Children Center in Arumeru, Arusha, to improve the learning environment.',
    why: 'An inclusive playground helps keep and attract pupils with special needs and creates a space for the whole school to play together.',
    progress: 'With the school and the center, and with support from the Australian High Commission’s Direct Aid Program, FAE built an inclusive playground. [Status today.]',
    needs: [{ title: 'An inclusive place to play', body: '[Current needs, equipment, access and maintenance.]', cost: '[Needs and costs]' }],
    milestone: '[Date] · [Playground milestone]', photo: 'Moivaro inclusive playground', pending: 'Update pupil numbers and the playground’s current status.' },
  { slug: 'other', name: 'Other projects', title: 'Other projects', category: 'Community projects', region: 'Zanzibar, Arusha City, Dodoma', tags: ['Schools', 'Sports'],
    summary: 'Classrooms, playgrounds and clean water in Arusha, Kilimanjaro and Zanzibar.',
    intro: 'Other projects include the Zanzibar Primary School Building Project in Paje, the Children, Youths and Parents Violence Prevention Project in Arusha City, and the Buigiri School for the Blind goalball field in Dodoma.',
    why: '[The community priorities behind each project.]', progress: '[Project details, partners, status and results from FAE.]',
    needs: [{ title: 'Current project needs', body: '[Details for Zanzibar, Arusha City and Buigiri.]', cost: '[Needs and costs]' }],
    milestone: '[Date] · [Project milestone]', photo: 'FAE projects in Zanzibar, Arusha City and Dodoma', pending: 'FAE to confirm the details and current status of each project.' },
];

export const values = ['Child-rights approach', 'Respect and humility', 'Accountability', 'Transparency', 'Integrity', 'Excellence'];
export const approach = [
  ['Listen', 'Engage children, schools, local government and communities.'], ['Identify', 'Agree the priority needs together.'],
  ['Design', 'Build partnerships to design the intervention.'], ['Deliver', 'Implement with local partners.'],
  ['Evaluate', 'Evaluate, learn and advocate for lasting change.'],
];

export const stories = [
  { slug: 'esilalei-first-classroom', category: 'Project update', title: 'Esilalei: first classroom, 85 children, next steps',
    summary: 'Early learning close to home, and the next priorities: more space, clean water, books and materials.', project: 'esilalei', photo: 'Esilalei classroom at snack time',
    paragraphs: ['The first classroom of the Esilalei Inclusive Early Childhood Learning and Development Project opened in 2025. It was designed for 40 children, and 85 are enrolled. Maasai elders and mothers welcomed it with enthusiasm.', 'For many children in Esilalei the nearest school is up to 10 km away, and now early learning is close to home. What comes next: at least one or two more classrooms, clean water near the school, and books and materials.'], pending: 'Add a date, a photo with caption, and one line from a teacher or parent, with consent.' },
  { slug: 'why-we-start-by-listening', category: 'Lessons from the field', title: 'Why we start by listening',
    summary: 'Before building anything, FAE sits with the community.', project: 'chemka', photo: 'Community meeting with FAE',
    paragraphs: ['In Chemka in 2016, an FAE team met village leaders and community members in a participatory process to decide which projects to start. The priorities included safe water at the school and a village dispensary, and the water project followed in 2017.'], pending: 'Add what FAE learned: what worked, what was hard, what changed. Add Esilalei as a second example.' },
  { slug: 'dinner-with-a-purpose', category: 'Events and opportunities', title: 'Host a Dinner with a Purpose',
    summary: 'Bring friends, family, colleagues or classmates together to support FAE’s projects in Tanzania.', project: 'esilalei', photo: 'Community fundraiser',
    paragraphs: ['Friends, families, colleagues and classmates can gather around a meal and invite guests to donate to FAE’s projects in Tanzania. Register, receive a host pack, and plan your event.'], pending: 'Add dates and the current campaign. Confirm the event name and hashtag with FAE.' },
];

export const schools = [
  ['Buigiri School for the Blind', 125, 97], ['Enjoro Primary School', 824, 28], ['Moivaro Primary School', 740, 60],
  ['Leganga Primary School', 992, 84], ['Mikuuni Primary School', 304, 24], ['Patandi Primary School', 851, 106],
  ['Chemchem Primary School', 952, 48], ['Nshupu Primary School', 471, 12], ['Tuvaila Primary School', 1087, 36],
  ['Chemka Primary School', 640, 15], ['Rundugai Primary School', 632, 35], ['Pongwe Primary School', 1137, 92],
  ['Kaliua Primary School', 2230, 15], ['Matonyok Primary School', 50, 6],
] as const;

export const searchPages = [
  { title: 'Home', href: '/', summary: 'Every child deserves a place to learn. Inclusive learning spaces in Tanzania.' },
  { title: 'About Us', href: '/about', summary: 'Vision, mission, how we work, values, leadership and partners.' },
  { title: 'Our Work', href: '/work', summary: areas.map(area => area.title).join(', ') },
  { title: 'Our Projects', href: '/projects', summary: 'Find projects on the Tanzania map. Early learning, schools, water and sports.' },
  ...projects.map(project => ({ title: project.name, href: `/projects/${project.slug}`, summary: `${project.category}. ${project.region}. ${project.summary}` })),
  { title: 'Our Impact', href: '/impact', summary: 'Results, schools, case studies, learning and reports.' },
  { title: 'Stories & News', href: '/news', summary: 'Project updates, community voices, lessons, events, gallery and video.' },
  ...stories.map(story => ({ title: story.title, href: `/news/${story.slug}`, summary: story.summary })),
  { title: 'Get Involved', href: '/get-involved', summary: 'Donate, partner, volunteer or host a fundraiser.' },
  { title: 'Donate & Sponsor', href: '/donate', summary: 'Support FAE, support a project, sponsor a child or a teacher.' },
  { title: 'Partner with Us', href: '/partner', summary: 'Fund a project, corporate and institutional partnerships, technical expertise.' },
  { title: 'Volunteer & Intern', href: '/volunteer', summary: 'Skills, roles, safeguarding and applications.' },
  { title: 'Transparency', href: '/transparency', summary: 'Annual reports, use of funds, governance, child protection, photo consent and privacy.' },
  { title: 'Contact Us', href: '/contact', summary: 'Contact FAE in Arusha, Tanzania. Email, phone, WhatsApp and contact form.' },
];
