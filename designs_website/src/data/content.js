/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Anything marked  // TODO  is a placeholder — replace it with
 *  your real info. Images live in /public/images; after adding
 *  new ones run `npm run images` to generate optimised WebP files
 *  in /public/images/web.
 * ─────────────────────────────────────────────────────────────
 */

export const person = {
  firstName: 'Noah',
  lastName: 'Da Conceição',
  role: ['Creative Developer', 'UI Designer'],
  city: 'Rotterdam',
  country: 'NL',
  timezone: 'Europe/Amsterdam',
  coords: '51.9225° N — 4.4792° E',
  email: 'noahda.c@outlook.com',
  cv: '/noah-da-conceicao-cv.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' }, // TODO
    { label: 'GitHub', href: 'https://github.com/latino-noah' },
    { label: 'Instagram', href: 'https://www.instagram.com/your-handle' }, // TODO (or remove)
  ],
  available: 'Open for internships & freelance — 2027', // TODO
};

export const nav = [
  { label: 'Index', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Route', href: '#route' },
  { label: 'Hire me', href: '/hire/' },
  { label: 'Contact', href: '#contact' },
];

export const about = {
  // Words wrapped in [brackets] get the sun accent colour.
  statement:
    "I'm Noah — a [creative developer] and [UI designer] from Rotterdam. I design interfaces that feel alive, then build them with code that moves with intent. Half designer, half engineer, fully obsessed with the details nobody asks for.",
  portrait: '/images/web/me.webp',
  portraitAlt: 'Noah in a navy France football shirt, sitting and looking over his shoulder in warm evening light',
  interests: [
    {
      title: 'UI / UX design',
      text: 'Interfaces with a clear point of view. I start with structure and hierarchy, then push typography and composition until the page has a voice of its own.',
    },
    {
      title: 'Front-end development',
      text: 'Semantic, accessible, fast. I build in React and plain JavaScript, and I care about the parts users never see — clean components, sensible state, good performance.',
    },
    {
      title: 'Creative coding',
      text: 'Scroll choreography, WebGL, 3D. GSAP, Three.js and Blender are where design and engineering blur — and where I have the most fun.',
    },
  ],
  approach: [
    { n: '01', title: 'Listen', text: 'Understand the people, the goal and the feeling the site should leave behind.' },
    { n: '02', title: 'Sketch', text: 'Wireframes, moodboards and motion studies before a single pixel is final.' },
    { n: '03', title: 'Build', text: 'Prototype in the browser early. Motion is designed in code, not just in Figma.' },
    { n: '04', title: 'Polish', text: 'Timing, easing, spacing, accessibility. The last 10% is where it becomes memorable.' },
  ],
};

export const fieldNotes = {
  marquee: 'Take the leap',
  images: [
    { src: '/images/web/gallery-9.webp', alt: 'Two people standing on top of a tall sea cliff' },
    { src: '/images/web/gallery-2.webp', alt: 'A backflip off a harbour pier into the sea' },
    { src: '/images/web/gallery-5.webp', alt: 'Parasailing high above the water under a striped canopy' },
    { src: '/images/web/gallery-8.webp', alt: 'Sunset over the sea with mountains on the horizon' },
  ],
};

/** Projects. `image` is shown in the gallery and the case-study view. TODO: replace descriptions, links and years. */
export const projects = [
  {
    id: 'gianni-watson',
    title: 'Gianni Watson',
    kind: 'Personal portfolio — client',
    year: '2025',
    image: '/images/web/site-gianni-watson.webp',
    alt: 'Minimal black portfolio with the words CREATING VISUAL PEACE',
    description:
      'A quiet, typographic portfolio for a visual creator. Black canvas, one statement, letting the work and the vlogs speak.',
    role: 'Art direction, development',
    tech: ['HTML', 'CSS', 'GSAP'],
    challenge: 'Create calm in a genre that is usually loud.',
    solution: 'Radical reduction: one typeface, generous space and slow, deliberate motion.',
    link: 'https://website-gianni.vercel.app/',
  },
  {
    id: 'summit',
    title: 'Hiking Recommendation',
    kind: 'Travel platform — concept',
    year: '2026',
    image: '/images/web/site-summit.webp',
    alt: 'Homepage hero of the Hiking Recommendation site: the word TRAVEL masked behind a snowy mountain peak',
    description:
      'A hiking-travel concept built around one idea: the mountain is the interface. Oversized type slips behind the peaks as you scroll.',
    role: 'Concept, UI design, front-end',
    tech: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    challenge:
      'Make a travel site feel like standing at the trailhead — without heavy video or a slow first load.',
    solution:
      'A layered, cut-out photograph with foreground masking parallax, a restrained UI and a single call to action.',
    link: 'https://hiking-tau.vercel.app/',
  },
  {
    id: 'swarm-cursor',
    title: 'Swarm Cursor',
    kind: 'Interactive particles — 3D',
    year: '2026',
    image: '/images/web/site-swarm-cursor.webp',
    alt: 'A swarm of glowing particles forming a wireframe globe with an orbiting ring, next to the headline "Rust, gevonden in beweging."',
    description:
      'A personal site built from thousands of particles. They spell my name, follow the cursor and reshape into new forms as you scroll through seven chapters.',
    role: 'Concept, creative coding, UI design',
    tech: ['Three.js', 'WebGL', 'GSAP', 'ScrollTrigger'],
    challenge: 'Tell a personal story with nothing but particles, and keep it smooth with over ten thousand of them on screen.',
    solution:
      'A single Three.js particle system that morphs between shapes on scroll and reacts to the cursor, framed by a minimal, editorial UI.',
    link: 'https://swarm-cursor.vercel.app/',
  },
  {
    id: 'urban-digital',
    title: 'VISUAL DEPT',
    kind: 'Agency website',
    year: '2025',
    image: '/images/web/site-urban-digital.webp',
    alt: 'Light agency website hero with the headline WEB DESIGN, video & PHOTOGRAPHY and a photo of a camera tossed in the air',
    description:
      'A conversion-focused site for a small studio offering web design, video and photography — clear services, pricing and trust signals.',
    role: 'UI design, front-end development',
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    challenge: 'Communicate three services and pricing to local businesses in a single scroll.',
    solution: 'A reusable component system in React + Tailwind and a strong, focused hero with two clear paths.',
    link: 'https://webservices-henna.vercel.app/',
  },
  {
    id: 'nts-goons',
    title: 'NTS Goons',
    kind: 'Product experience — 3D',
    year: '2025',
    image: '/images/web/site-nts-goons.webp',
    alt: 'Homepage hero of NTS Goons: a red Air Jordan 1 between the giant words AIR and JORDAN',
    description:
      'A playful sneaker drop page with a floating 3D Air Jordan, physics-y spheres and a 360° viewer to inspect every stitch.',
    role: '3D modelling, UI design, development',
    tech: ['Three.js', 'Blender', 'JavaScript', 'CSS'],
    challenge: 'Let people inspect a product in 3D without turning the page into a heavy tech demo.',
    solution: 'An optimised Blender model in Three.js, lazy-loaded behind a light poster image, with soft pastel art direction.',
    link: 'https://3d-sneaker-website.vercel.app/',
  },
  {
    id: 'nox',
    title: 'NØX — Low Orbit',
    kind: 'Fashion campaign — 3D',
    year: '2026',
    image: '/images/web/site-nox.webp',
    alt: 'Homepage hero of NØX: a white off-shoulder silk dress in 3D between the giant serif words LOW and ORBIT on a deep green background',
    description:
      'A campaign site for a fictional Amsterdam fashion atelier. A 3D silk dress you can turn by hand, annotated like a product sheet, leading into the collection and an editorial campaign.',
    role: 'Concept, art direction, UI design, development',
    tech: ['React', 'Three.js', 'GSAP', 'Lenis'],
    challenge: 'Make a luxury fashion drop feel exclusive and tactile on a screen, without losing the calm of an editorial.',
    solution:
      'An interactive 3D hero with hotspot annotations, oversized serif type, a restrained green-and-gold palette and slow scroll choreography.',
    link: 'https://futureoffashion.vercel.app/',
  },
  {
    id: 'parallax-lab',
    title: 'Parallax Website',
    kind: 'Motion study',
    year: '2024',
    image: '/images/web/site-parallax-lab.webp',
    alt: 'Black and white photo of a person filming with a camcorder on a rooftop, with the words BACKGROUND PARALLAX',
    description:
      'A series of scroll experiments — background parallax, sticky reveals and masking — that became the toolkit behind my later work.',
    role: 'Research, creative coding',
    tech: ['GSAP', 'ScrollTrigger', 'JavaScript'],
    challenge: 'Understand why some scroll effects feel cinematic and others feel cheap.',
    solution: 'Dozens of small studies tuning easing, distance and speed until it clicked.',
    link: 'https://parralax-eta.vercel.app/',
  },
];

/** Skills. level: 1–5, drawn as a peak in the elevation profile. */
export const skills = [
  {
    id: 'design',
    title: 'Design',
    tagline: 'Shaping how it looks, flows and feels.',
    items: [
      { name: 'UI / UX Design', level: 5, note: 'Daily driver' },
      { name: 'Wireframing', level: 4, note: 'Confident' },
      { name: 'Prototyping', level: 4, note: 'Confident' },
      { name: 'Figma', level: 5, note: 'Daily driver' },
      { name: 'Adobe Creative Suite', level: 3, note: 'Comfortable' },
    ],
  },
  {
    id: 'develop',
    title: 'Develop',
    tagline: 'Turning designs into fast, accessible code.',
    items: [
      { name: 'HTML', level: 5, note: 'Daily driver' },
      { name: 'CSS', level: 5, note: 'Daily driver' },
      { name: 'JavaScript', level: 4, note: 'Confident' },
      { name: 'React', level: 4, note: 'Confident' },
      { name: 'Bootstrap', level: 3, note: 'Comfortable' },
      { name: 'Tailwind CSS', level: 4, note: 'Confident' },
    ],
  },
  {
    id: 'create',
    title: 'Create',
    tagline: 'Motion, depth and a bit of magic.',
    items: [
      { name: 'GSAP', level: 5, note: 'Daily driver' },
      { name: 'Three.js', level: 3, note: 'Growing fast' },
      { name: 'Blender', level: 3, note: 'Growing fast' },
      { name: '3D Web Experiences', level: 3, note: 'Growing fast' },
      { name: 'Scroll Animations', level: 5, note: 'Daily driver' },
    ],
  },
];

/** Experience timeline. TODO: replace with your real education, internship and dates. */
export const route = [
  {
    year: '2022',
    type: 'Milestone',
    title: 'First line of code',
    place: 'Self-taught',
    text: 'Rebuilt websites I liked from scratch to understand how they worked. HTML and CSS first, then JavaScript.',
    alt: '+0120 m',
  },
  {
    year: '2023',
    type: 'Education',
    title: 'Creative Media & Development',
    place: 'Grafisch Lyceum Rotterdam', // TODO: confirm school & programme name
    text: 'Design fundamentals, typography, UX research and front-end development. Where design and code first met.',
    alt: '+0480 m',
  },
  {
    year: '2024',
    type: 'Project',
    title: 'Discovering motion',
    place: 'Parallax Website',
    text: 'Fell into GSAP and ScrollTrigger. Built dozens of small scroll studies and my first portfolio.',
    alt: '+0910 m',
  },
  {
    year: '2025',
    type: 'Internship',
    title: 'Front-end & Motion Intern',
    place: 'Studio Name — Rotterdam', // TODO
    text: 'Built production React components, animated marketing pages and worked side-by-side with designers on handoff and prototyping.',
    alt: '+1640 m',
  },
  {
    year: '2026',
    type: 'Now',
    title: 'Creative developer',
    place: 'Freelance & studies',
    text: 'Designing and building cinematic web experiences, going deeper into Three.js, shaders and 3D.',
    alt: '+2210 m',
  },
];

/** "Hire me" page (/hire/). Projects are picked from `projects` above by id — add an id to `work` to show it. */
export const hire = {
  availability: 'Available for new projects',
  heroImage: '/images/web/gallery-9.webp',
  heroAlt: 'Two people standing on the edge of a tall sea cliff above calm water',
  services: [
    {
      n: '01',
      label: 'Interface',
      title: 'Web Design',
      deliverables: ['Website & landing page design', 'Wireframes & clickable prototypes', 'Layouts for desktop and mobile'],
      text: 'Designing modern, visually engaging websites with a strong focus on user experience, aesthetics and usability.',
      image: '/images/web/work-6.webp',
      alt: 'Travel website design with the word TRAVEL masked behind a mountain peak',
    },
    {
      n: '02',
      label: 'Code',
      title: 'Web Development',
      deliverables: ['Custom sites in React or HTML, CSS & JS', 'Animation and 3D (GSAP, Three.js)', 'Fast, responsive and put live'],
      text: 'Turning designs into functional, responsive websites using modern web technologies.',
      image: '/images/web/work-4.webp',
      alt: 'Interactive product page with a floating 3D sneaker',
    },
    {
      n: '03',
      label: 'Stills',
      title: 'Photography',
      deliverables: ['Product and brand photos', 'Portraits and lifestyle', 'Edited, ready-to-use images'],
      text: 'Creating high-quality visual content that captures products, brands, people and atmosphere.',
      image: '/images/web/gallery-7.webp',
      alt: 'Sunlight falling across white sea cliffs above turquoise water',
    },
    {
      n: '04',
      label: 'Motion',
      title: 'Videography',
      deliverables: ['Brand and promo videos', 'Short clips for social media', 'Filmed on location'],
      text: 'Producing cinematic video content for brands, businesses and creative projects.',
      image: '/images/web/gallery-2.webp',
      alt: 'A backflip off a harbour pier, frozen mid-air against a blue sky',
      video: '/video/videography.mp4', // shown instead of the image; image is the fallback poster
    },
    {
      n: '05',
      label: 'Post',
      title: 'Video Editing',
      deliverables: ['Cutting and pacing', 'Colour grading', 'Formats for web and socials'],
      text: 'Editing footage into engaging, polished videos with attention to pacing, transitions, colour grading and storytelling.',
      image: '/images/web/gallery-8.webp',
      alt: 'Golden sunset over the sea with a mountain ridge on the horizon',
      video: '/video/videoediting.mp4',
    },
  ],
  about: {
    image: '/images/web/gallery-4.webp',
    alt: 'Noah standing on a boat deck with his arms spread wide against a blue sky',
    paragraphs: [
      "I'm Noah, a young creative from Rotterdam with a fascination for digital design, technology and visual storytelling.",
      'I like working on both sides of the screen: designing an interface and then building it in code, or framing a shot and then shaping it in the edit. Combining creativity with technical skills lets me take an idea from first sketch to a finished website or video.',
    ],
  },
  work: [
    { id: 'nox', category: 'Art Direction · 3D · Development' },
    { id: 'summit', category: 'Web Design · Development' },
    { id: 'urban-digital', category: 'Web Design · Development' },
    { id: 'nts-goons', category: '3D · Development' },
  ],
  process: [
    { n: '01', title: 'Discover', text: 'Understanding the brand, goals and creative direction.' },
    { n: '02', title: 'Concept', text: 'Developing ideas, references and visual concepts.' },
    { n: '03', title: 'Create', text: 'Designing, developing, photographing or producing the project.' },
    { n: '04', title: 'Deliver', text: 'Polishing the details and delivering the final result.' },
  ],
  projectTypes: ['Web design', 'Web development', 'Photography', 'Videography', 'Video editing', 'Something else'],
  // Access key from https://web3forms.com (free). Messages from the Hire me form are delivered to the email
  // address the key was created for. This key is meant to be public, so it's fine to commit it.
  // Leave empty to fall back to opening the visitor's email app.
  web3formsKey: '3d2671d0-cbe9-42f1-923a-45151cc7340d',
};
