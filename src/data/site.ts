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

  nav: [
    { id: 'projects', label: 'PROJECTS' },
    { id: 'about', label: 'ABOUT' },
    { id: 'notes', label: 'NOTES' },
    { id: 'contact', label: 'CONTACT ↗' },
  ],

  projects: [
    {
      id: 'kem',
      title: 'kemahasiswaan.tech',
      desc: 'Platform pengaduan dan aspirasi mahasiswa BEM UPNVJ.',
      caption: 'Student Advocacy · Digital Platform',
      url: 'https://kemahasiswaan.tech',
      image: '/assets/images/projects/kemahasiswaan-874.webp',
      problem: 'Mahasiswa kesulitan menyampaikan aspirasi dan pengaduan ke BEM secara terstruktur.',
      role: 'Frontend developer & UI designer — membangun platform dari nol.',
      tools: 'Astro, Tailwind, Vercel.',
      outcome: 'Terintegrasi dengan sistem BEM UPNVJ, digunakan oleh ribuan mahasiswa untuk pelaporan aspirasi.',
    },
    {
      id: 'samas',
      title: 'samas.my.id',
      desc: 'Platform aspirasi mahasiswa dengan mode anonim dan pelacakan tiket.',
      caption: 'Student Voice · Anonymous Reporting',
      url: 'https://samas.my.id',
      image: '/assets/images/projects/samas-1200.webp',
      problem: 'Mahasiswa takut melaporkan masalah karena identitas terbuka dan tidak ada pelacakan status pengaduan.',
      role: 'Full-stack developer — frontend, backend, dan desain antarmuka.',
      tools: 'Next.js, Prisma, PostgreSQL, Tailwind.',
      outcome: 'Mode anonim melindungi pelapor; pelacakan tiket memberikan transparansi status pengaduan.',
    },
  ],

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

  about: {
    eyebrow: 'ABOUT ME / 002',
    title: 'Curious<br>by nature<span class="pink">.</span>',
    copy:
      "I'm Muhammad Iqbal Rizqullah. I enjoy turning ideas into thoughtful digital experiences, exploring visual language, and making things that feel a little different.",
    values: [
      { title: 'Curiosity', body: 'I ask questions before I build.' },
      { title: 'Craft', body: 'I care about how things feel, not just how they work.' },
      { title: 'Play', body: 'I experiment with colour, type, and motion.' },
    ],
  },

  contact: {
    eyebrow: 'HAVE AN IDEA IN MIND?',
    title: 'Let\'s make<br>something matter<span class="pink">.</span>',
    button: 'Say hello ↗',
    buttonAlert: 'Klik amplop untuk membuka dan melihat link kontak.',
    email: 'iqbalrizqullah@example.com',
  },

  footer: {
    left: 'MUHAMMAD IQBAL RIZQULLAH',
    right: 'MADE OF IDEAS, ALWAYS.',
  },

  doodles: [
    { id: 'doodle-1', label: '✳', message: 'Ideas flow like water — catch them before they float away.', color: '#12358b' },
    { id: 'doodle-2', label: '◍', message: 'Colour is mood, not decoration.', color: '#e99bb2' },
    { id: 'doodle-3', label: '♪', message: 'Rhythm is just motion with a heartbeat.', color: '#142f78' },
  ],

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

  music: {
    enabled: true,
    title: 'Mr. Eclectic',
    artist: 'Laufey',
    src: '/assets/audio/mr-eclectic.m4a',
    volume: 0.3,
    fadeInSec: 1,
  },

  entrance: {
    kicker: 'SKETCHBOOK / 000',
    title: 'Illustrated<br>Mind<span class="pink">.</span>',
    blurb: 'A personal collection of visual experiments, digital things, music and ideas.',
    withMusic: 'Masuk dengan musik',
    withoutMusic: 'Masuk tanpa suara',
  },
} as const;

export type ProjectId = (typeof site.projects)[number]['id'];
