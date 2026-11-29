export interface MemoryItem {
  id: string;
  number: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  /** Controls the distinct editorial composition for each memory */
  layout:
    | 'cinematic-bleed'
    | 'asymmetric-folio'
    | 'polaroid-study'
    | 'diptych-offset'
    | 'portrait-atelier'
    | 'horizon-spread';
  orientation: 'landscape' | 'portrait';
}

export interface TimelineEntry {
  id: string;
  date: string;
  title: string;
  location?: string;
  description: string;
}

export const anniversaryConfig = {
  recipientName: 'Zainab',
  pageTitle: 'For Zainab — A Story That Is Still Being Written',
  themeLine: "If I Could Relive It, I'd Still Choose You.",

  opening: {
    lines: [
      "Some stories don't need a perfect beginning.",
      'Just the right person.',
      'Zainab, this one is ours.',
    ],
    enterButtonLabel: 'ENTER OUR LITTLE WORLD',
  },

  letter: {
    heading: 'To my favourite person.',
    paragraphs: [
      "Sometimes I wonder how two people, living their completely separate lives, end up becoming such an important part of each other's world.",
      'Out of all the ordinary days, conversations, little moments and unexpected turns, somehow we found each other.',
      'And somewhere along the way, you became someone I want to tell everything to, someone whose presence makes ordinary days feel different.',
      "I don't think love is just about the big moments. It's also about the little things. The conversations, the laughter, the memories, the patience, and choosing each other even when life gets complicated.",
      'Today, I just want to celebrate us.',
      'Not because everything has to be perfect, but because what we share means something to me.',
    ],
    signOff: 'Always yours.',
  },

  memoriesSectionTitle: 'Six Photographs, Six Memories',
  memories: [
    {
      id: 'memory-01',
      number: '01',
      title: 'The Beginning',
      caption:
        'Before we knew how much these ordinary frames would come to mean, there was already a quiet ease in simply being next to you.',
      image: '/photos/memory-01.jpg',
      alt: 'Us together in an early candid moment',
      layout: 'cinematic-bleed',
      orientation: 'landscape',
    },
    {
      id: 'memory-02',
      number: '02',
      title: 'A Moment Worth Keeping',
      caption:
        'The kind of stillness that does not ask for an occasion — just warmth, closeness, and a frame I am grateful we saved.',
      image: '/photos/memory-02.jpg',
      alt: 'A quiet, warm portrait of us together',
      layout: 'asymmetric-folio',
      orientation: 'landscape',
    },
    {
      id: 'memory-03',
      number: '03',
      title: 'Your Smile, My Favourite View',
      caption:
        'Some laughter stays in a room long after the moment has passed. Yours has a way of turning any evening into my favourite place.',
      image: '/photos/memory-03.jpg',
      alt: 'Both of us laughing together under warm lights',
      layout: 'polaroid-study',
      orientation: 'landscape',
    },
    {
      id: 'memory-04',
      number: '04',
      title: 'The Little Things',
      caption:
        'Even the stray light across the lens feels right here — a small reminder that the unscripted moments are the ones I hold onto most.',
      image: '/photos/memory-04.jpg',
      alt: 'A warm evening selfie with soft streaks of light',
      layout: 'diptych-offset',
      orientation: 'portrait',
    },
    {
      id: 'memory-05',
      number: '05',
      title: 'A Memory I Keep Returning To',
      caption:
        'Late-evening light, marigolds behind us, and the effortless joy of forgetting to pose because we were too busy smiling.',
      image: '/photos/memory-05.jpg',
      alt: 'Smiling together at night in front of yellow marigolds',
      layout: 'portrait-atelier',
      orientation: 'portrait',
    },
    {
      id: 'memory-06',
      number: '06',
      title: 'And Here We Are',
      caption:
        'Not the end of the reel, and never just a single chapter — only another quiet proof that I would still choose you, every time.',
      image: '/photos/memory-06.jpg',
      alt: 'A close evening portrait of us together',
      layout: 'horizon-spread',
      orientation: 'portrait',
    },
  ] satisfies MemoryItem[],

  littleThings: {
    heading: 'Things I Hope You Never Forget.',
    statements: [
      "You don't have to be perfect to be loved.",
      'Your happiness matters to me.',
      'I love the little moments just as much as the big ones.',
      "Even ordinary days become memories when they're with you.",
      'I want us to keep growing, learning and becoming better together.',
      'I hope we never stop finding reasons to smile.',
    ],
  },

  timeline: {
    heading: 'Our Story Is Still Being Written',
    entries: [
      {
        id: 'beginning',
        date: 'Date — Chapter I',
        title: 'The beginning of our story.',
        description:
          'Two separate routines crossing paths, and the quiet realization that talking to you was the best part of the day.',
      },
      {
        id: 'concordia-2',
        date: 'Date — Chapter II',
        title: 'Our first tea at Concordia 2.',
        location: 'Concordia 2',
        description:
          'Warm cups, unhurried conversation, and the moment an ordinary campus afternoon turned into a memory I still carry.',
      },
      {
        id: 'nust-nstp',
        date: 'Date — Chapter III',
        title: 'The little memories around NUST Medical Centre and NSTP.',
        location: 'NUST Medical Centre & NSTP',
        description:
          'Walks, brief pauses between busy hours, and familiar paths that now feel different simply because we walked them together.',
      },
      {
        id: 'closer',
        date: 'Date — Chapter IV',
        title: 'The moments that made us closer.',
        description:
          'All the honest talks, shared silences, patience, and small gestures that taught us how to show up for one another.',
      },
      {
        id: 'today',
        date: 'Today',
        title: 'Still choosing each other.',
        description:
          'Looking back with gratitude, and looking forward with the quiet certainty that the best pages are still ahead of us.',
      },
    ] satisfies TimelineEntry[],
  },

  promise: {
    heading: "I can't promise a perfect story.",
    backdropImage: '/photos/promise-bg.jpg',
    lines: [
      'But I can promise that I want to keep writing it with you.',
      'I want to keep learning about you.',
      'I want to celebrate your victories.',
      'I want to stand beside you through difficult days.',
      'I want us to grow, individually and together.',
      'And I want the little things to always matter.',
      "Because this isn't just about how far we've come.",
      "It's about everything we still have to discover.",
    ],
  },

  finalSurprise: {
    leadLines: [
      'Six photographs.',
      'Countless little moments.',
      "One person I'd choose again.",
    ],
    anniversaryMessage: 'Happy Anniversary, Zainab. ❤️',
    closingSubcopy: [
      'Thank you for being part of my story.',
      "Here's to all the pages we haven't written yet.",
    ],
    buttonLabel: 'ONE LAST THING...',
    hiddenMessage: [
      "If I could go back and experience everything again, I wouldn't ask for a different story.",
      "I'd just hope it leads me to you all over again.",
      'I love you.',
    ],
    finalSignOff: 'Forever a work in progress. Forever worth it.',
  },

  music: {
    /**
     * Place your romantic instrumental MP3 at: public/audio/our-song.mp3
     * If no file is present yet, the player gracefully provides a gentle
     * ambient chord soundscape so the control still works smoothly.
     */
    src: '/audio/our-song.mp3',
    title: 'Our Song (Instrumental)',
  },
} as const;

