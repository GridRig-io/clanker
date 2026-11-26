/* CLANKER: the only file you edit for content.
   - SITE: contact details.
   - PROJECTS: one block per project. Copy a block to add one; every page updates.
       kind:   Website | App | Design | Growth | Build   (these become the filter tabs)
       status: Live | Prototype | Concept | In progress | Case study
       cover:  'assets/work/xxx.jpg' or '' (an illustrated tile is drawn from tone + ini)
       media:  { type:'image'|'video', src, poster, caption, ratio:'wide'|'phone'|'4:5'|'9:16' }
       featured: true  puts it in the pinned scroll on the home page.
   - SKILLS and SIDE: shown on the About page (and teasers on Home). */

window.SITE = {
  name: 'Clanker',
  email: 'mbamaluvictor1@gmail.com',
  phone: '+234 903 063 3416',
  tel: '+2349030633416',
  whatsapp: '2349030633416',
  location: 'Abuja, Nigeria. Working worldwide.'
};

window.TOPIC = { Website: 'Website', App: 'App design', Design: 'Brand identity', Growth: 'SEO and analytics', Build: 'Something else' };

window.PROJECTS = [
  {
    slug: 'gridrig', title: 'GridRig', kind: 'Website', status: 'Live', year: '2026', featured: true,
    line: 'Custom PC builds in Abuja, built two ways and priced in full before you commit.',
    about: [
      'GridRig builds two kinds of desktop: Series builds with branded parts and a real warranty, and budget Access builds with a genuine CPU and GPU and off-brand support parts.',
      'The site shows both paths side by side with every part and price disclosed, so the choice is made before pickup, not discovered after.'
    ],
    role: 'Brand and website', tags: ['WordPress', 'Elementor', 'Brand'],
    live: 'https://grid-rig-com.vercel.app', cover: 'assets/work/gridrig-cover.jpg', tone: ['#14122b', '#3a2a8a', '#FFC21A'], ini: 'GR',
    media: [
      { type: 'image', src: 'assets/media/gridrig-1.jpg', caption: 'Home', ratio: 'wide' },
      { type: 'image', src: 'assets/media/gridrig-2.jpg', caption: 'Series builds', ratio: 'wide' },
      { type: 'image', src: 'assets/media/gridrig-3.jpg', caption: 'Access builds', ratio: 'wide' },
      { type: 'image', src: 'assets/media/gridrig-4.jpg', caption: 'Sourcing', ratio: 'wide' },
      { type: 'image', src: 'assets/media/gridrig-5.jpg', caption: 'Warranty', ratio: 'wide' }
    ]
  },
  {
    slug: 'joval', title: 'JOVAL Contractors', kind: 'Website', status: 'Live', year: '2026', featured: true,
    line: 'Builds, rebuilds and repairs homes across South Eastern Nigeria, from the first block to the final coat of paint.',
    about: [
      'JOVAL is a construction company that wins work on trust. The site leads with finished projects, a free quote and a WhatsApp button, and the blog answers the questions clients ask before they sign.',
      'It ships as a custom theme plus a companion plugin for Elementor Pro and Blocksy. Black, safety yellow and a slab serif give it the feel of a site hoarding.'
    ],
    role: 'Theme, plugin and website', tags: ['WordPress theme', 'Elementor Pro', 'Blog'],
    live: 'https://joval.vercel.app', cover: 'assets/work/joval-cover.jpg', tone: ['#0f2a2e', '#1f6a66', '#FF8A1F'], ini: 'JC',
    media: []
  },
  {
    slug: 'spotted', title: 'Spotted', kind: 'App', status: 'Live', year: '2026', featured: true,
    line: 'Places worth staying in Abuja. Power, water, wifi and security spelled out before you book.',
    about: [
      'Many good apartments and guest houses in Abuja have no website and no listing on the big booking sites. Spotted puts them in one app, with list and map views, nightly, weekly and monthly stays, and a 22-item amenity standard so guests know what they are getting.',
      'Guests browse, reserve with a 20-minute hold and pay in the app. The address and wifi details are released only during the stay. Hosts pay a monthly listing fee plus a commission per booking.'
    ],
    role: 'Product design and build', tags: ['Android', 'iOS', 'Web', 'Figma'],
    live: 'https://spotted-gules.vercel.app',
    links: [{ label: 'Figma file', url: 'https://www.figma.com/design/Oq0qZWqPdcHe7pwcxgpapS/Spotted-%E2%80%94-app--owner--admin--web' }],
    cover: 'assets/work/spotted-cover.jpg', tone: ['#1D4CFF', '#0c1f6b', '#FFC21A'], ini: 'SP',
    media: [
      { type: 'image', src: 'assets/media/spotted-1.jpg', caption: 'Splash', ratio: 'phone' },
      { type: 'image', src: 'assets/media/spotted-2.jpg', caption: 'Explore, list', ratio: 'phone' },
      { type: 'image', src: 'assets/media/spotted-3.jpg', caption: 'Explore, map', ratio: 'phone' },
      { type: 'image', src: 'assets/media/spotted-4.jpg', caption: 'Listing', ratio: 'phone' },
      { type: 'image', src: 'assets/media/spotted-flow.jpg', caption: 'The full flow in Figma', ratio: 'wide' }
    ]
  },
  {
    slug: 'labsync', title: 'LabSync', kind: 'App', status: 'Live', year: '2026', featured: true,
    line: 'Lab management for medical labs: stock, blood bank, cold chain and tasks, in one installable web app.',
    about: [
      'LabSync runs the day in a medical lab. Stock and reagent lots are ordered first-expiry-first-out, the blood bank tracks every unit from quarantine to issue, and fridges get temperature rounds with alerts for missed readings.',
      'The look is modelled on a printed lab register, and status always uses a shape and a word as well as a colour, so it reads on a cracked phone at the bench.'
    ],
    role: 'Product design and build', tags: ['PWA', 'Phone and desktop'],
    live: 'https://labsync-ruddy.vercel.app', cover: 'assets/work/labsync-cover.jpg', tone: ['#0e1d33', '#2a4a8a', '#FFC21A'], ini: 'LS',
    media: []
  },
  {
    slug: 'pharmsync', title: 'PharmSync', kind: 'App', status: 'Live demo', year: '2026', featured: true,
    line: 'Inventory for pharmacies: every medication, every prescription and how each one was dispensed, in one place.',
    about: [
      'PharmSync helps a pharmacy keep proper records of all its medications and prescriptions, and of how each medication is dispensed.',
      'It is live as a demo so interested pharmacies can try it. A pharmacy that wants to use it gets its own personal domain.'
    ],
    role: 'Product design and build', tags: ['Inventory', 'Prescriptions', 'Dispensing', 'Demo'],
    live: 'https://pharmsync-ten.vercel.app/', cover: '', tone: ['#052e2b', '#0f7a6b', '#7EE8C8'], ini: 'PS',
    media: []
  },
  {
    slug: 'luxe-with-mj', title: 'Luxe with MJ', kind: 'Website', status: 'Live', year: '2026', featured: true,
    line: 'Human hair wigs, ordered on WhatsApp. A dark-gold storefront for a beauty brand.',
    about: [
      'Luxe with MJ sells bone-straight human hair wigs. The store shows the collection, takes the order and hands it to WhatsApp, where the owner already talks to her customers.',
      'Black, gold and a script logo keep it feeling like a luxury counter, not a marketplace listing.'
    ],
    role: 'Storefront design and build', tags: ['E-commerce', 'WhatsApp orders'],
    live: 'https://luxewithmj.vercel.app', cover: 'assets/work/luxe-cover.jpg', tone: ['#1a1209', '#6b4a14', '#E9B949'], ini: 'LM',
    media: [
      { type: 'image', src: 'assets/media/luxe-1.jpg', caption: 'Product shot', ratio: '4:5' },
      { type: 'image', src: 'assets/media/luxe-2.jpg', caption: 'Product shot', ratio: '4:5' },
      { type: 'image', src: 'assets/media/luxe-3.jpg', caption: 'Product shot', ratio: '4:5' },
      { type: 'image', src: 'assets/media/luxe-4.jpg', caption: 'Product shot', ratio: '4:5' },
      { type: 'image', src: 'assets/media/luxe-5.jpg', caption: 'Product shot', ratio: '4:5' },
      { type: 'image', src: 'assets/media/luxe-6.jpg', caption: 'Product shot', ratio: '4:5' }
    ]
  },
  {
    slug: 'inkora', title: 'INKORA', kind: 'App', status: 'Prototype', year: '2026', featured: true,
    line: 'A manga and manhwa reader where tapping a speech bubble zooms it, and a walk mode steps through the bubbles in order.',
    about: [
      'INKORA is built around one idea: small text in a panel is hard to read on a phone, so the bubble you tap is magnified and enhanced, and the rest of the page is left alone.',
      'The prototype has six interactive screens: Library, Series, Reader with menu, Bubble zoom and walk, Reader settings, and More. Its controls come from the Kiai UI library. The build is planned on top of an open-source reader rather than from scratch.'
    ],
    role: 'Product concept and UI design', tags: ['Mobile', 'Reader', 'Kiai UI'],
    live: '', cover: '', tone: ['#16121f', '#3a1f6b', '#ff3d2e'], ini: 'IK',
    media: []
  },
  {
    slug: 'clanker-identity', title: 'Clanker Brand Identity', kind: 'Design', status: 'Case study', year: '2026',
    line: 'The identity for this studio: a wide, heavy wordmark, a blue CK monogram and a sign-off small enough to sign client work.',
    about: [
      'Clanker needed a look that could sit next to other people’s brands without fighting them. The wordmark is set in Anybody, wide and heavy. The CK monogram works as an app icon, an avatar and a favicon.',
      'The sign-off is the rule that matters most: monogram plus "Made by Clanker." in IBM Plex Mono, 10 to 12 pixels, never bigger than the work it signs.'
    ],
    role: 'Identity, social kit, launch posts', tags: ['Wordmark', 'Monogram', 'Social kit'],
    live: '', cover: 'assets/work/clanker-identity-cover.jpg', tone: ['#0A4EF5', '#0D0D0D', '#FFC21A'], ini: 'CK',
    media: [
      { type: 'video', src: 'assets/media/clanker-tiktok-intro.mp4', poster: 'assets/media/clanker-tiktok-poster.jpg', caption: 'TikTok intro, 8 s', ratio: '9:16' },
      { type: 'image', src: 'assets/media/clanker-ig-intro.jpg', caption: 'Instagram intro post', ratio: '4:5' },
      { type: 'image', src: 'assets/media/clanker-01-intro.jpg', caption: 'Behance module 01', ratio: 'wide' },
      { type: 'image', src: 'assets/media/clanker-02-system.jpg', caption: 'Identity system', ratio: 'wide' },
      { type: 'image', src: 'assets/media/clanker-03-theme.jpg', caption: 'Colour, type and sign-off', ratio: 'wide' },
      { type: 'image', src: 'assets/media/clanker-04-dark.jpg', caption: 'On dark', ratio: 'wide' }
    ]
  },
  {
    slug: 'kiai-ui', title: 'Kiai UI', kind: 'Design', status: 'Case study', year: '2026',
    line: 'Fourteen everyday controls that hit like an anime key frame: springy, inked and loud, in one file.',
    about: [
      'Kiai UI is a component library for people who want buttons, toggles, tabs and toasts to feel like a key frame: squash and overshoot, ink-drawn smoke, bursts, splashes and slashes, and manga sound effects.',
      'It is one file with no dependencies, eight colour themes and four styles. Effects switch off for visitors who ask their device to reduce motion. This site uses it for its buttons, tabs, toggles, likes and toasts, in a Clanker theme.'
    ],
    role: 'Design system and code', tags: ['Components', '8 themes', '4 styles', 'JavaScript'],
    live: '', cover: '', tone: ['#ff3d2e', '#16121f', '#ffd21f'], ini: 'KI',
    media: []
  },
  {
    slug: 'intent-marketplace', title: 'Intent Marketplace', kind: 'App', status: 'Concept', year: '2026',
    line: 'A global marketplace where you say what you need and the platform finds the supply, the service and the delivery.',
    about: [
      'Most marketplaces make you pick the right app and category first. This concept starts from intent instead: "I need X" or "what is around me", and the platform works out who can fulfil it.',
      'It starts from Nigeria and Africa but is designed for any country from day one: currencies, languages, addresses, payments, regulation and patchy connectivity. The work is planned in phases, from research to a Figma-ready design system and prototype.'
    ],
    role: 'Product strategy and UX', tags: ['Marketplace', 'Location-aware', 'Figma-ready'],
    live: '', cover: '', tone: ['#0b3d2e', '#1f8a63', '#FFC21A'], ini: 'IM',
    media: []
  },
  {
    slug: 'panda-portfolio', title: 'PANDA digitalz Portfolio', kind: 'Website', status: 'Live', year: '2026',
    line: 'The predecessor to this site: a black-and-white portfolio with a cursor-reactive logo mark and a hover-preview project list.',
    about: [
      'The portfolio for the studio’s earlier name, PANDA digitalz. It has a logo mark made of connected nodes that follow your cursor, a project list that previews each project on hover, a full CV timeline and a contact form wired to email.',
      'Adding a project is one line in a data array, which is the idea this site grew from.'
    ],
    role: 'Design and build', tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://pandadigitalz.vercel.app/', cover: '', tone: ['#0D0D0D', '#3a3a3a', '#ECECEC'], ini: 'PD',
    media: []
  },
  {
    slug: 'woocommerce-stores', title: 'WooCommerce stores', kind: 'Website', status: 'Case study', year: '2023 on',
    line: 'Online stores built end to end, then watched: what sells, where checkout drops people.',
    about: [
      'Catalogues, payment integrations and custom checkout flows for client stores, followed by conversion tracking after launch so the next change is based on numbers.'
    ],
    role: 'Design, build and tracking', tags: ['WooCommerce', 'Payments', 'Checkout'],
    live: '', cover: '', tone: ['#3a1426', '#8a2a52', '#FFC21A'], ini: 'WC', media: []
  },
  {
    slug: 'seo-growth', title: 'SEO growth', kind: 'Growth', status: 'Case study', year: '2025',
    line: 'Keyword research, metadata and internal linking that lifted a client’s organic traffic by more than 70%.',
    about: [
      'On-page SEO and responsive fixes for a client site: keyword research, metadata, internal linking and search-ready copy, reported in plain English from Google Analytics.'
    ],
    role: 'SEO and reporting', tags: ['On-page SEO', 'Analytics', '70%+ traffic'],
    live: '', cover: '', tone: ['#0f2a1d', '#2a8a4a', '#FFC21A'], ini: 'SEO', media: []
  },
  {
    slug: 'audits-migrations', title: 'Audits and migrations', kind: 'Growth', status: 'Case study', year: '2023 on',
    line: 'Sites reviewed from design to hosting to forms, then moved without losing a row of data.',
    about: [
      'Website audits cover design, hosting, domain, SEO and forms, and end in a visual report with a fix list the client can act on. Site migrations have kept all data intact.'
    ],
    role: 'Audit, report and migration', tags: ['Audit', 'Reports', 'Migration'],
    live: '', cover: '', tone: ['#0e1d33', '#2a4a8a', '#FFC21A'], ini: 'AU', media: []
  },
  {
    slug: 'workstation-build', title: 'CAD workstation build', kind: 'Build', status: 'In progress', year: '2026',
    line: 'A custom desktop for a client who runs architecture and rendering software all day.',
    about: [
      'The client works in Archicad, AutoCAD, Revit, SketchUp, Lumion and Twinmotion on a worn-out laptop. The plan is a desktop built from chosen parts for CAD and rendering, to a fixed budget, instead of a pre-built.'
    ],
    role: 'Spec and build', tags: ['Hardware', 'CAD', 'Rendering'],
    live: '', cover: '', tone: ['#1b1b1f', '#4a4a55', '#FF8A1F'], ini: 'PC', media: []
  }
];

/* Skills: tier is how central it is to the work: core (daily), strong (regular), growing (newer, shipping). */
window.SKILLS = [
  { group: 'Design', note: 'From first sketch to handoff.', items: [
    { n: 'UI/UX design in Figma', tier: 'core' }, { n: 'Wireframes and prototypes', tier: 'core' }, { n: 'App flows and handoff', tier: 'strong' },
    { n: 'Brand identity and logos', tier: 'strong' }, { n: 'Design systems', tier: 'growing' } ] },
  { group: 'Build', note: 'Websites and apps that ship.', items: [
    { n: 'WordPress themes and plugins', tier: 'core' }, { n: 'WooCommerce', tier: 'core' }, { n: 'Elementor Pro', tier: 'strong' },
    { n: 'HTML, CSS and JavaScript', tier: 'strong' }, { n: 'Installable web apps (PWA)', tier: 'growing' } ] },
  { group: 'Growth', note: 'Numbers behind the design.', items: [
    { n: 'On-page SEO', tier: 'core' }, { n: 'Google Analytics reporting', tier: 'strong' }, { n: 'Website audits', tier: 'strong' },
    { n: 'Content writing', tier: 'strong' }, { n: 'Site migrations', tier: 'strong' } ] },
  { group: 'Content', note: 'Ads and short video.', items: [
    { n: 'Ad content for apps and products', tier: 'growing' }, { n: 'Short-form video editing', tier: 'growing' }, { n: 'Graphics and stills', tier: 'strong' } ] },
  { group: 'AI', note: 'Briefing AI so the output is usable.', items: [
    { n: 'Prompt and brief design', tier: 'strong' }, { n: 'AI-assisted product building', tier: 'strong' }, { n: 'Specs, rules and iteration loops', tier: 'strong' } ] }
];

window.AI = {
  title: 'Working with AI',
  text: 'Good output starts with a good brief. Product ideas get turned into written rules, screens and constraints, then built and corrected over rounds until they ship. The proof is in the work: a component library, a six-screen reader prototype, a lab app, an ad studio and this site.',
  proof: ['kiai-ui', 'inkora', 'labsync', 'clanker-identity']
};

window.SIDE = [
  { slug: 'clanker-edits', title: 'Clanker Edits', status: 'Planning', ini: 'CE', tone: ['#0D0D0D', '#1D4CFF', '#FFC21A'],
    line: 'A manga and manhwa edits page for TikTok, Instagram and YouTube Shorts.',
    text: 'Short edits cut from manga and manhwa panels. YouTube Shorts is the hub and the other platforms funnel back to it. Every edit carries a faint CK mark instead of a text watermark.',
    tags: ['TikTok', 'YouTube Shorts', 'Instagram'] },
  { slug: 'ad-content', title: 'Ad content studio', status: 'Taking commissions', ini: 'AD', tone: ['#1D4CFF', '#0c1f6b', '#FFC21A'],
    line: 'Short videos, stills and campaign visuals for apps, products and services.',
    text: 'The content side of the studio: launch films, feature demos, product stills and carousels for TikTok, Instagram and WhatsApp Status. Commissions come in on WhatsApp with a short brief.',
    tags: ['Reels', 'Stills', 'WhatsApp briefs'], cta: 'Ad content' },
  { slug: 'kiai-lib', title: 'Kiai UI library', status: 'Built', ini: 'KI', tone: ['#ff3d2e', '#16121f', '#ffd21f'],
    line: 'A component library of springy, inked controls that now powers parts of this site.',
    text: 'Started as a one-off for a reader prototype and grew into fourteen controls, eight themes and four styles in a single file.',
    tags: ['Components', 'Themes'], project: 'kiai-ui' }
];
