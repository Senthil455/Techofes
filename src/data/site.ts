export type Chapter = {
  id: 'music' | 'dance' | 'drama' | 'arts';
  label: string;
  guardian: string;
  value: string;
  caption: string;
  art: string;
  alt: string;
  accent: string;
  ink: string;
};

export const chapters: Chapter[] = [
  {
    id: 'music',
    label: 'Music',
    guardian: 'The Voice',
    value: 'Make the walls answer.',
    caption: 'Amp up. The campus gets loud.',
    art: '/art/hero-music.webp',
    alt: 'Comic illustration of a singer gripping a microphone mid-shout against red and yellow burst lines.',
    accent: 'var(--yellow)',
    ink: 'var(--ink)',
  },
  {
    id: 'dance',
    label: 'Dance',
    guardian: 'The Current',
    value: 'Gravity comes later.',
    caption: 'Feet first. Floor second.',
    art: '/art/hero-dance.webp',
    alt: 'Comic illustration of a dancer leaping with arms wide, silk trails streaming behind her.',
    accent: 'var(--red)',
    ink: 'var(--cream)',
  },
  {
    id: 'drama',
    label: 'Drama',
    guardian: 'The Mask',
    value: 'Every part. No script.',
    caption: 'Curtains up. Everything at stake.',
    art: '/art/hero-drama.webp',
    alt: 'Comic illustration of a masked performer in a dark cloak under a harsh spotlight between red curtains.',
    accent: 'var(--paper)',
    ink: 'var(--ink)',
  },
  {
    id: 'arts',
    label: 'Arts',
    guardian: 'The Mark',
    value: 'Ink first. Questions later.',
    caption: 'A blank wall is a dare.',
    art: '/art/hero-arts.webp',
    alt: 'Comic illustration of an artist swinging a large brush inside a swirl of red and yellow paint.',
    accent: 'var(--yellow)',
    ink: 'var(--ink)',
  },
];

export type EventCategory = {
  id: string;
  title: string;
  blurb: string;
  formats: string;
  tone: 'paper' | 'red' | 'yellow' | 'ink' | 'photo';
  photo?: string;
  span: string;
};

export const events: EventCategory[] = [
  {
    id: 'music',
    title: 'Music',
    blurb: 'Solos, bands and acoustic sets that spill off the stage.',
    formats: 'Solo · Duet · Band · Acoustic',
    tone: 'photo',
    photo: '/art/hero-music.webp',
    span: 'event--music',
  },
  {
    id: 'dance',
    title: 'Dance',
    blurb: 'Classical lines, street energy, group choreography.',
    formats: 'Solo · Duet · Group · Freestyle',
    tone: 'red',
    span: 'event--dance',
  },
  {
    id: 'drama',
    title: 'Drama',
    blurb: 'Stage plays, street theatre, improv and monologues.',
    formats: 'Stage · Street · Improv',
    tone: 'paper',
    span: 'event--drama',
  },
  {
    id: 'literary',
    title: 'Literary',
    blurb: 'Arguments won and stories told out loud.',
    formats: 'Debate · Quiz · Writing · Poetry',
    tone: 'paper',
    span: 'event--literary',
  },
  {
    id: 'fine-arts',
    title: 'Fine Arts',
    blurb: 'Paper, paint and installations that take over a wall.',
    formats: 'Sketch · Paint · Install',
    tone: 'photo',
    photo: '/art/hero-arts.webp',
    span: 'event--finearts',
  },
  {
    id: 'gaming',
    title: 'Gaming',
    blurb: 'Brackets, rematches and one more round.',
    formats: 'Console · PC · Party',
    tone: 'yellow',
    span: 'event--gaming',
  },
  {
    id: 'photography',
    title: 'Photography',
    blurb: 'Photo walks and campus-wide shooting challenges.',
    formats: 'Theme · Photo-walk',
    tone: 'ink',
    span: 'event--photo',
  },
  {
    id: 'workshops',
    title: 'Workshops',
    blurb: 'Learn a craft from people who do it for a living.',
    formats: 'Dance · Design · Photo · DJ',
    tone: 'red',
    span: 'event--workshops',
  },
];

export type Night = {
  time: string;
  title: string;
  copy: string;
};

export const nights: Night[] = [
  {
    time: 'Night one',
    title: 'Concert Night',
    copy: 'The open-air stage, the biggest crowd, the loudest hour of the festival.',
  },
  {
    time: 'Night two',
    title: 'Choreo-Nite',
    copy: 'Dance finalists take the floor and the campus judges every beat.',
  },
  {
    time: 'Final night',
    title: 'Techofes Awards',
    copy: 'The credits roll, the trophies land and the next edition begins.',
  },
];

export type Guardian = {
  name: string;
  domain: string;
  bio: string;
  art: string;
  alt: string;
  tone: string;
};

export const guardians: Guardian[] = [
  {
    name: 'The Voice',
    domain: 'Music',
    bio: 'Holds one note until the whole campus answers.',
    art: '/art/hero-music.webp',
    alt: 'Comic cover portrait of The Voice, a singer in mid-shout with a microphone.',
    tone: 'var(--yellow)',
  },
  {
    name: 'The Current',
    domain: 'Dance',
    bio: 'Has never once touched the ground twice.',
    art: '/art/hero-dance.webp',
    alt: 'Comic cover portrait of The Current, a dancer suspended mid-leap.',
    tone: 'var(--red)',
  },
  {
    name: 'The Mask',
    domain: 'Drama',
    bio: 'Plays every part and keeps none of them.',
    art: '/art/hero-drama.webp',
    alt: 'Comic cover portrait of The Mask, a cloaked performer under a spotlight.',
    tone: 'var(--paper)',
  },
  {
    name: 'The Mark',
    domain: 'Fine Arts',
    bio: 'Draws first. Apologises never.',
    art: '/art/hero-arts.webp',
    alt: 'Comic cover portrait of The Mark, an artist swinging a paintbrush inside a spiral.',
    tone: 'var(--yellow)',
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  size: 'tall' | 'wide' | 'square' | 'large';
};

export const gallery: GalleryItem[] = [
  {
    src: '/art/campus.webp',
    alt: 'Comic illustration of the red-brick CEG campus clock tower with students arriving.',
    caption: 'The campus, drawn as a panel.',
    size: 'large',
  },
  {
    src: '/art/night-concert.webp',
    alt: 'Comic illustration of a night concert crowd under yellow stage lights.',
    caption: 'Concert night, front row.',
    size: 'wide',
  },
  {
    src: '/art/street-play.webp',
    alt: 'Comic illustration of a street theatre troupe performing to students.',
    caption: 'Street play, between classes.',
    size: 'tall',
  },
  {
    src: '/art/courtyard.webp',
    alt: 'Comic illustration of an evening courtyard full of food stalls and students.',
    caption: 'The courtyard at dusk.',
    size: 'tall',
  },
  {
    src: '/art/backstage.webp',
    alt: 'Comic illustration of student crew rigging lights backstage.',
    caption: 'Backstage, ten minutes out.',
    size: 'square',
  },
  {
    src: '/art/drummer.webp',
    alt: 'Comic illustration of a drummer mid-performance under red light.',
    caption: 'Count it in.',
    size: 'square',
  },
];

export const navLinks = [
  { label: 'The story', href: '#story' },
  { label: 'Events', href: '#events' },
  { label: 'Nights', href: '#nights' },
  { label: 'Guardians', href: '#guardians' },
  { label: 'Gallery', href: '#gallery' },
];
