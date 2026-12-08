// Jedno zrodlo prawdy dla statusow. Zmien `status`, a kafelki i roadmapa zaktualizuja sie same.
export type Status = 'done' | 'in-progress' | 'next' | 'planned';

export const STATUS_LABEL: Record<Status, string> = {
  done: 'Done',
  'in-progress': 'In progress',
  next: 'Next',
  planned: 'Planned',
};

export const PROJECTS = [
  {
    slug: 'skatesense',
    name: 'SkateSense',
    status: 'done' as Status,
    kind: 'Tool',
    summary: 'Open-source tool for building skate trick datasets and testing trick recognition models on the board.',
    image: '/media/capture-label.gif',
  },
  {
    slug: 'impo',
    name: 'IMPO',
    status: 'in-progress' as Status,
    kind: 'AI model',
    summary: 'On-device skateboard trick recognition model. The Proof of Concept already runs on the board.',
    image: '/media/impo-features.jpg',
    video: '/media/impo-features.mp4',
  },
  {
    slug: 'impo-tracker',
    name: 'IMPO Tracker',
    status: 'in-progress' as Status,
    kind: 'Device',
    summary: 'A small tracker under your deck that runs IMPO and tells you which trick you just landed.',
    image: '/media/impo-tracker-pcb.jpg',
    video: '/media/impo-tracker-pcb.mp4',
  },
];

// Ta sama os co w rolce z roadmapa.
export const ROADMAP: { name: string; detail: string; status: Status; href?: string }[] = [
  { name: 'SkateSense', detail: 'Tool to build the dataset and test the models', status: 'done', href: '/skatesense' },
  { name: 'IMPO Proof of Concept', detail: 'Tricks recognized on-device, on the street', status: 'done', href: '/impo' },
  { name: 'IMPO Tracker v0.1', detail: 'Hardware: custom PCB', status: 'in-progress', href: '/impo-tracker' },
  { name: 'More riders', detail: 'Riders record their tricks with SkateSense to grow the dataset', status: 'next', href: '/contribute' },
  { name: 'IMPO 1.0', detail: '20+ tricks, tested on many riders', status: 'planned', href: '/impo' },
  { name: 'Mobile app', detail: 'For the IMPO Tracker', status: 'planned', href: '/impo-tracker' },
];
