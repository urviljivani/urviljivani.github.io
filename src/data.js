// Central content: edit here to update the entire site.

export const profile = {
  name: 'Urvil Jivani',
  role: 'Senior Software Engineer',
  tagline: 'I build high-throughput ML inference systems and the tooling around them.',
  about: [
    `I'm a Senior Software Engineer at Microsoft in Bangalore, working on the C++ online inference platform that serves ranking and selection models, from GPU encoders to small language models, for Bing, Audience Network and Copilot ads at millions of requests per second. I care about making large-scale ML serving fast, cheap, and reliable.`,
    `Before Microsoft, I spent three years at Nutanix building hybrid-cloud management services in Go and Python. I also did research at the MIT Media Lab's Fluid Interfaces group, where I worked on deep-learning sleep staging and the architecture of the FASCIA sleep-data platform.`,
    `I studied Computer Science at BITS Pilani, Goa Campus, and have published at IJCNN and IEEE EMBC. These days I'm especially interested in LLM inference, AI agents and how to evaluate them, and distributed systems.`,
  ],
  location: 'Bangalore, India',
  email: 'urviljivani007@gmail.com',
}

// Photos shown in a row under the name. Add more here; keep them the same aspect ratio.
export const photos = [
  { src: 'urvil.jpg', alt: 'Urvil in sunglasses, petting a golden retriever under a tree' },
  { src: 'urvil-sea.jpg', alt: 'Urvil at a wooden table on a cliff above the sea' },
]

export const socials = [
  { name: 'GitHub', handle: 'urviljivani', url: 'https://github.com/urviljivani', icon: 'github' },
  { name: 'LinkedIn', handle: 'urviljivani007', url: 'https://www.linkedin.com/in/urviljivani007', icon: 'linkedin' },
  { name: 'Google Scholar', handle: 'Publications', url: 'https://scholar.google.com/citations?user=F1YFZ2gAAAAJ', icon: 'scholar' },
  { name: 'Email', handle: 'urviljivani007@gmail.com', url: 'mailto:urviljivani007@gmail.com', icon: 'mail' },
]

export const experience = [
  {
    company: 'Microsoft',
    title: 'Senior Software Engineer',
    period: '2024 - Now',
    summary: 'GPU inference behind ads ranking for Bing and Copilot.',
    tags: ['C++', 'ONNX Runtime', 'TensorRT'],
    icon: 'microsoft',
    url: 'https://www.microsoft.com',
  },
  {
    company: 'Nutanix',
    title: 'Member of Technical Staff',
    period: '2021 - 2024',
    summary: 'Hybrid-cloud management used by 1,000+ customers.',
    tags: ['Go', 'Python'],
    icon: 'nutanix',
    url: 'https://www.nutanix.com',
  },
  {
    company: 'MIT Media Lab',
    title: 'Research Intern',
    period: '2021 - 2022',
    summary: 'Deep-learning sleep staging and the FASCIA data platform.',
    tags: ['PyTorch', 'EEG'],
    icon: 'medialab',
    url: 'https://www.media.mit.edu/groups/fluid-interfaces/overview/',
  },
  {
    company: 'BITS Pilani',
    title: 'Teaching Assistant',
    period: '2018 - 2021',
    summary: 'Labs and assignments for AI, OOP and data structures.',
    tags: ['Teaching', 'Mentoring'],
    icon: 'bits',
    url: 'https://www.bits-pilani.ac.in/goa/',
  },
]

export const publications = [
  {
    year: '2023',
    title: 'Fascia Ecosystem: A Step Forward in Sleep Engineering and Research',
    venue: 'IEEE EMBC',
    icon: 'medialab',
    url: 'https://www.media.mit.edu/publications/fascia-ecosystem-a-step-forward-in-sleep-engineering-and-research/',
  },
  {
    year: '2021',
    title: 'A Swarm Variant for the Schrödinger Solver',
    venue: 'IJCNN',
    icon: 'atom',
    url: 'https://arxiv.org/abs/2104.04795',
  },
]

export const projects = [
  {
    name: 'Raft',
    tagline: 'Fault-tolerant KV store',
    summary: 'Raft consensus with a replicated key/value service.',
    tags: ['Go', 'Distributed Systems'],
    icon: 'nodes',
    url: 'https://github.com/urviljivani/raft',
  },
  {
    name: 'MapReduce',
    tagline: 'Distributed jobs',
    summary: 'A coordinator and workers that split and merge tasks.',
    tags: ['Go', 'Distributed Systems'],
    icon: 'split',
    url: 'https://github.com/urviljivani/map-reduce',
  },
  {
    name: 'CartPole RL',
    tagline: 'Control under noise',
    summary: 'DQN and policy-gradient agents with randomized physics.',
    tags: ['Python', 'Reinforcement Learning'],
    icon: 'cartpole',
    url: 'https://github.com/urviljivani/CartPole-RL-in-Noisy-Conditions',
  },
  {
    name: 'Document Ranking',
    tagline: 'Search, from scratch',
    summary: 'Boolean, TF-IDF and PageRank retrieval, compared.',
    tags: ['Python', 'Information Retrieval'],
    icon: 'ranking',
    url: 'https://github.com/urviljivani/Document_Ranking',
  },
  {
    name: 'Meme Sentiment',
    tagline: 'Hateful Memes',
    summary: 'Three multimodal models for the Facebook challenge.',
    tags: ['Deep Learning', 'Multimodal'],
    icon: 'smile',
    url: 'https://github.com/urviljivani/Meme_Sentiment_Analysis',
  },
  {
    name: 'Land Cover',
    tagline: 'Satellite segmentation',
    summary: 'Sentinel-2 imagery mapped into land, water and vegetation.',
    tags: ['Deep Learning', 'Remote Sensing'],
    icon: 'layers',
    url: 'https://github.com/urviljivani/LULC-land-use-land-classification-deeplearning-based-model-sementic-segmentation-',
  },
  {
    name: 'Paraphrase Detection',
    tagline: 'Sentence similarity',
    summary: 'A Siamese LSTM against a CNN on a Kaggle dataset.',
    tags: ['NLP', 'Kaggle'],
    icon: 'chat',
    url: 'https://github.com/urviljivani/Paraphrase_Detection',
  },
  {
    name: '8-Puzzle',
    tagline: 'A* search',
    summary: 'A* with Manhattan and mismatch heuristics.',
    tags: ['C++', 'Search'],
    icon: 'grid',
    url: 'https://github.com/urviljivani/AStar-for-8-puzzle-problem',
  },
  {
    name: 'WalkSAT',
    tagline: 'SAT solver',
    summary: 'Local search with a modified flip strategy.',
    tags: ['Python', 'Algorithms'],
    icon: 'walk',
    url: 'https://github.com/urviljivani/Walksat-Algorithm',
  },
]
