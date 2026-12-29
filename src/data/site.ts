/**
 * Central site configuration.
 * Edit copy, projects, notes, and links here — components read from this file.
 */

export const site = {
  name: 'Muhammad Iqbal Rizqullah',
  tagline: 'Creating things beyond imagination.',
  edition: 'PORTFOLIO / 2026',
  catalogueNo: '001',
  language: 'en',

  /**
   * Main navigation sections.
   */
  nav: [
    { id: 'projects', label: 'PROJECTS' },
    { id: 'about', label: 'ABOUT' },
    { id: 'notes', label: 'NOTES' },
    { id: 'contact', label: 'CONTACT ↗' },
  ],

  /**
   * Creative projects — real work supplied by the owner.
   */
  projects: [
    {
      id: 'kem',
      title: 'kemahasiswaan.tech',
      desc: 'Platform pengaduan dan aspirasi mahasiswa BEM UPNVJ.',
      caption: 'Student Advocacy · Digital Platform',
      url: 'https://kemahasiswaan.tech',
      image: '/assets/images/projects/kemahasiswaan-874.webp',
    },
    {
      id: 'samas',
      title: 'samas.my.id',
      desc: 'Platform aspirasi mahasiswa dengan mode anonim dan pelacakan tiket.',
      caption: 'Student Voice · Anonymous Reporting',
      url: 'https://samas.my.id',
      image: '/assets/images/projects/samas-1200.webp',
    },
    {
      id: 'sketch-01',
      title: 'Sketch study no. 01',
      desc: 'Observational sketch exploring line weight and negative space.',
      caption: 'Illustration · 2025',
      url: '#',
      image: '/assets/images/placeholder-project-01.svg',
    },
    {
      id: 'sketch-02',
      title: 'Rhythm in blue',
      desc: 'A bossa nova-influenced composition of abstract waveforms.',
      caption: 'Music-inspired · 2025',
      url: '#',
      image: '/assets/images/placeholder-project-02.svg',
    },
  ],

  /**
   * Hero section copy.
   */
  hero: {
    kicker: 'A STUDY OF A CURIOUS MIND',
    title: 'THINGS<br><span class="outline">IN MY</span><br>HEAD<span class="pink">.</span>',
    number: '01 /',
    tagline: 'Creating things<br>beyond imagination.',
    blurb:
      'A personal collection of visual experiments, digital things, music and ideas.',
    sideNote: 'a curious mind ✳',
    vertical: 'FIGURE / 001 — IQB',
  },

  /**
   * About section copy.
   */
  about: {
    eyebrow: 'ABOUT ME / 002',
    title: 'Curious<br>by nature<span class="pink">.</span>',
    copy:
      "I'm Muhammad Iqbal Rizqullah. I enjoy turning ideas into thoughtful digital experiences, exploring visual language, and making things that feel a little different.",
    values: [
      {
        title: 'Curiosity',
        body: 'I ask questions before I build.',
      },
      {
        title: 'Craft',
        body: 'I care about how things feel, not just how they work.',
      },
      {
        title: 'Play',
        body: 'I experiment with colour, type, and motion.',
      },
    ],
  },

  /**
   * Notes / inspirations.
   */
  notes: [
    {
      id: 'note-01',
      type: 'Music',
      title: 'Bossa nova on a rainy afternoon',
      body: 'Warm, relaxed, intimate. The space between the notes matters more than the notes themselves.',
      foot: '01 · Listening',
      icon: '♪',
      color: '#e99bb2',
    },
    {
      id: 'note-02',
      type: 'Reference',
      title: 'Vintage album artwork',
      body: 'Hand-drawn sleeves, worn edges, colors that fade like memory.',
      foot: '02 · Visual',
      icon: '◍',
      color: '#a9c8f5',
    },
    {
      id: 'note-03',
      type: 'Thought',
      title: 'Made of ideas',
      body: 'A curious mind collects fragments — a line, a chord, a shade of blue.',
      foot: '03 · Personal',
      icon: '✳',
      color: '#f1bfd0',
    },
  ],

  /**
   * Contact section copy.
   */
  contact: {
    eyebrow: 'HAVE AN IDEA IN MIND?',
    title: 'Let\'s make<br>something matter<span class="pink">.</span>',
    button: 'Say hello ↗',
    buttonAlert:
      'Tambahkan alamat email kontak lo di bagian ini sebelum website dipublikasikan.',
  },

  /**
   * Footer copy.
   */
  footer: {
    left: 'MUHAMMAD IQBAL RIZQULLAH',
    right: 'MADE OF IDEAS, ALWAYS.',
  },

  /**
   * Interactive doodle elements with messages.
   */
  doodles: [
    {
      id: 'doodle-1',
      label: '✳',
      message: 'Ideas flow like water — catch them before they float away.',
      color: '#12358b',
    },
    {
      id: 'doodle-2',
      label: '◍',
      message: 'Colour is mood, not decoration.',
      color: '#e99bb2',
    },
    {
      id: 'doodle-3',
      label: '♪',
      message: 'Rhythm is just motion with a heartbeat.',
      color: '#142f78',
    },
  ],

  /**
   * Music configuration — no autoplay. User must click to play.
   * Replace `src` with your own audio file path.
   */
  music: {
    enabled: true,
    title: 'Mr. Eclectic',
    artist: ' Laufey',
    src: '/assets/audio/mr-eclectic.m4a',
  },
} as const;

export type ProjectId = (typeof site.projects)[number]['id'];
