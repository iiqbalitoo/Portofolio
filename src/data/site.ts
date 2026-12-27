/**
 * Central site configuration.
 * Everything a future stage needs to change lives here — not in components.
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
  ],

  /**
   * About section copy.
   */
  about: {
    eyebrow: 'ABOUT ME / 002',
    title: 'Curious<br>by nature<span class="pink">.</span>',
    copy:
      "I'm Muhammad Iqbal Rizqullah. I enjoy turning ideas into thoughtful digital experiences, exploring visual language, and making things that feel a little different.",
  },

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
