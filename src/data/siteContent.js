export const SITE_INFO = {
  name: 'Maverick Metalworks',
  tagline: 'Built tough. Built to last.',
  address: '7054 Christian Light Rd, Fuquay-Varina, NC',
  phoneDisplay: '(919) 555-0148',
  phoneHref: 'tel:+19195550148',
  email: 'quotes@maverickmetalworks.com',
  hours: 'By Appointment Only (Ensures focused workshop time)',
  instagramHandle: '@MaverickMetalworks',
  instagramUrl: 'https://www.instagram.com/maverickmetalworks',
  facebookUrl: 'https://www.facebook.com/maverickmetalworks',
  copyright: '© 2027 Maverick Metalworks. All Rights Reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Custom Fab & Off-Road', to: '/custom-fab' },
  { label: 'Request a Quote', to: '/quote' },
];

export const CORE_CAPABILITIES = [
  {
    id: 'off-road',
    title: 'Custom Off-Road Fabrication',
    description:
      'Bumpers, sliders, roll cages, and complete chassis reinforcement.',
    tag: 'ARMOR & CAGES',
    metric: 'DOM & Chromoly Tubing',
  },
  {
    id: 'cnc-plasma',
    title: 'CNC Plasma Cutting',
    description:
      'High-precision custom parts, bracketry, and decorative metal signs.',
    tag: 'PRECISION CAD/CAM',
    metric: '+/- 0.030" Tolerance',
  },
  {
    id: 'commercial',
    title: 'Commercial & Structural Repair',
    description:
      'Heavy equipment, custom trailer modification, and structural welding.',
    tag: 'HEAVY DUTY',
    metric: 'High-Amp MIG & TIG',
  },
];

export const SHOP_HIGHLIGHTS = [
  {
    id: 'cnc-table',
    title: '4ft x 8ft CNC Plasma Cutting Table',
    caption:
      'High-definition plasma cutting for repeatable production bracketry, gussets, and 16-gauge to 1/2" plate.',
    image: '/images/cnc-plasma.jpg',
    spec: 'UP TO 1/2" STEEL PLATE',
  },
  {
    id: 'tig-mig-rigs',
    title: 'High-Amp MIG & TIG Welding Bays',
    caption:
      'Industrial multi-process welding setups engineered for deep structural penetration and clean stacked-dime finish.',
    image: '/images/roll-cage.jpg',
    spec: 'STRUCTURAL & CHROMOLY',
  },
  {
    id: 'offroad-jig',
    title: 'Custom Off-Road Armor & Jig Bay',
    caption:
      'Dedicated fitment bay for high-clearance winch bumpers, rock sliders, skid plates, and chassis reinforcement.',
    image: '/images/offroad-bumper.jpg',
    spec: 'BESPOKE RIG FITMENT',
  },
  {
    id: 'trailer-bay',
    title: 'Commercial & Utility Trailer Bay',
    caption:
      'Heavy-duty frame fabrication, axle upgrades, and custom expedition trailer builds ready for haul or trail.',
    image: '/images/trailer-fab.jpg',
    spec: 'HEAVY EQUIPMENT SPEC',
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'winch-bumpers',
    title: 'Custom High-Clearance Winch Bumpers',
    category: 'Front & Rear Armor',
    summary:
      'CNC-cut 3/16" and 1/4" P&O steel plate bumpers engineered around your winch footprint, recovery points, and approach angles.',
    specs: ['Integrated 1" thick D-ring shackle mounts', 'Recessed winch cradle up to 12,000 lbs', 'Tight-fit frame tie-in brackets'],
    image: '/images/offroad-bumper.jpg',
  },
  {
    id: 'exo-roll-cages',
    title: 'Exo-Cages & Roll Cages (Built to spec)',
    category: 'Tube Bending & TIG',
    summary:
      'Mandrel-bent DOM and chromoly cages tailored to your cab geometry, harness bars, and gusseted A/B/C-pillar frame tie-ins.',
    specs: ['1.75" & 2.0" .120-wall DOM tubing', 'CNC-notched & TIG-welded intersections', 'Laser-cut corner & tube gussets'],
    image: '/images/roll-cage.jpg',
  },
  {
    id: 'rock-sliders',
    title: 'Heavy-Duty Rock Sliders & Skid Plates',
    category: 'Underbody & Rocker Protection',
    summary:
      'Frame-welded or bolt-on rock sliders and belly pans built to take full vehicle weight on ledges, stumps, and boulders.',
    specs: ['2"x3" rectangular main rail + DOM kickouts', '1/4" steel or 3/8" 6061 aluminum skids', 'High-clearance recessed hardware'],
    image: '/images/cnc-plasma.jpg',
  },
  {
    id: 'custom-trailers',
    title: 'Fully Custom Off-Road & Utility Trailers',
    category: 'Overland & Commercial Haulers',
    summary:
      'From articulated off-road overland trailers to reinforced equipment haulers built to outlast factory frames.',
    specs: ['Heavy-wall tube & channel frames', 'Custom suspension & axle geometry', 'Integrated tool & rack mounting'],
    image: '/images/trailer-fab.jpg',
  },
];

export const CNC_SPECS = [
  {
    parameter: 'Max Sheet Size',
    capability: 'Up to 4ft x 8ft sheets',
    note: 'Full standard industrial plate handling',
  },
  {
    parameter: 'Thickness Limits',
    capability: 'From 16-gauge sheet metal up to 1/2" steel plate',
    note: 'Mild steel, stainless, and aluminum',
  },
  {
    parameter: 'Tolerance Range',
    capability: 'Precision cutting within +/- 0.030" accuracy',
    note: 'Repeatable CAD/DXF production runs',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    image: '/images/offroad-bumper.jpg',
    title: 'High-Clearance Winch Bumper Fitment',
    caption: '3/16" steel shell with 1/4" winch tray and full frame tie-ins wrapping up in Fuquay-Varina.',
    tag: 'OFF-ROAD ARMOR',
    date: 'Recent Build',
  },
  {
    id: 'ig-2',
    image: '/images/cnc-plasma.jpg',
    title: 'Batch Cut: Custom Suspension Tabs',
    caption: '4x8 plate loaded on the CNC table. +/- 0.030" accuracy across 120 link brackets.',
    tag: 'CNC PLASMA',
    date: 'Recent Build',
  },
  {
    id: 'ig-3',
    image: '/images/roll-cage.jpg',
    title: 'Full DOM Roll Cage & Gusset Work',
    caption: 'Tight headliner tuck with dimple-died CNC pillar plates and TIG-finished joints.',
    tag: 'ROLL CAGES',
    date: 'Recent Build',
  },
  {
    id: 'ig-4',
    image: '/images/trailer-fab.jpg',
    title: 'Overland Utility Trailer Chassis',
    caption: 'Boxed tube frame prepped for heavy trail duty and commercial payload.',
    tag: 'CUSTOM TRAILER',
    date: 'Recent Build',
  },
  {
    id: 'ig-5',
    image: '/images/hero-welding.jpg',
    title: 'Late Night Arcs in the Fab Bay',
    caption: 'Burning in structural gussets on a heavy equipment bucket reinforcement job.',
    tag: 'STRUCTURAL WELDING',
    date: 'Shop Life',
  },
  {
    id: 'ig-6',
    image: '/images/maverick-emblem.jpg',
    title: 'Maverick Metalworks Shop Crest',
    caption: 'Custom CNC-cut shop signage and brand plates rolling off the plasma table.',
    tag: 'METAL SIGNS',
    date: 'In-House',
  },
];

export const PROJECT_TYPES = [
  'Off-Road Armor',
  'CNC Production',
  'General Repair',
  'Custom Trailer',
  'Other',
];
