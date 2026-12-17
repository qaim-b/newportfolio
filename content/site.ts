import type {
  DatedEntry,
  ExperienceEntry,
  NewsItem,
  Paper,
  Profile,
  Project,
  Site,
  SkillArea,
} from './types';

/*
 * Everything the page says lives in this file.
 *
 * Still to fill in. Nothing below is on the page until you add it:
 * - News: the month Listen Popup was released (add a news item with a link).
 * - News: the MJAA paper (title, accepted or presented, month).
 * - Turtlebot: `role` (solo, or your part in the team), `result` (one
 *   measured result), and a 60-second video as a link labelled "Video".
 * - Listen Popup: `users` (downloads or active users).
 * - Empty Room Test: `result` (the break-even error rate), `paper`
 *   ("Title, MJAA year"), and a link labelled "Paper".
 * - Education: one line on the thesis (append to the Master's description).
 * - Papers: title, authors, year, venue, and any talks, posters or awards.
 * - Photos for the other four main projects (`image` on each project).
 * - Experience: a line for each role marked TODO(owner) below.
 */

export const site: Site = {
  url: 'https://qaimbaaden.com',
  title: 'Qaim Baaden',
  description:
    'Qaim Baaden writes software for robots that work with people. Master’s student at the University of Tokyo, finishing September 2027. Projects and experience.',
  lastUpdated: 'December 2026',
  nav: [
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
  ],
};

export const profile: Profile = {
  name: 'Qaim Baaden',
  lead: 'I write software for robots that work with people: robots that sense how someone feels, remember what was said, and respond in real time.',
  bio: [
    'I’m a Master’s student at the University of Tokyo on a MEXT scholarship, and I work in GVLab there as a robotics research assistant. Before GVLab I was a research intern at DOLY Lab, Shibaura Institute of Technology. I did my bachelor’s in software engineering at Universiti Malaya, and I grew up between Malaysia, Oman and Kazakhstan.',
    'I finish in September 2027. I’m looking for robotics software roles in Tokyo and Malaysia from October 2027, and internships before then. I work in English.',
  ],
  portrait: {
    src: '/images/portrait.jpg',
    width: 800,
    height: 1000,
    alt: 'Qaim Baaden standing in front of Yasuda Auditorium at the University of Tokyo',
    caption: 'At Yasuda Auditorium, University of Tokyo',
  },
  contact: [
    { label: 'qaimbaaden@gmail.com', href: 'mailto:qaimbaaden@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/qaim-b' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/qaimbaaden/' },
  ],
};

export const news: NewsItem[] = [
  {
    date: 'Oct 2025',
    text: ['Started my Master’s in GVLab at the University of Tokyo.'],
  },
  {
    date: 'Feb 2025',
    text: ['Joined DOLY Lab at Shibaura Institute of Technology as a research intern.'],
  },
];

/** Shipped projects show under Projects; in-progress ones under Building now. */
export const projects: Project[] = [
  {
    name: 'Arm motion control',
    title: 'Arm motion control: a simulated arm that stocks shelves, from motion planning to motor torques',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A simulated UR5e arm in MuJoCo takes eight grocery items off a kitchen counter and puts each one on a shelf where it fits. Kinematics, collision checking, RRT-Connect motion planning, TOPP-RA time-optimal timing, rigid-body dynamics (RNEA, CRBA) and computed-torque control are written from scratch in C++20, without robotics libraries. The controller runs at 1 kHz on a deliberately imperfect arm, with joint friction, sensor noise and a one-cycle command delay that it doesn’t model. A browser viewer replays a recorded run in 3D, with the planner’s search tree, the planned and executed paths, and joint plots.',
    stack: 'C++20, Eigen, MuJoCo, Docker; the viewer in TypeScript and Three.js',
    links: [{ label: 'Open the live 3D viewer', href: 'https://arm-motion-control.vercel.app' }],
    video: {
      webm: '/projects/arm/arm-motion-control.webm',
      mp4: '/projects/arm/arm-motion-control.mp4',
      poster: '/projects/arm/arm-motion-control-poster.jpg',
      width: 1600,
      height: 900,
      caption:
        'A recorded run at twice its real speed, in the project’s browser viewer. The arm picks the eight items off the counter one at a time and places them on the two shelf levels. The dashed blue line is the planned path; the dark line traces where the tool actually went.',
      href: 'https://arm-motion-control.vercel.app',
    },
    result: [
      {
        label: 'Kitchen run',
        text: 'Eight items shelved in 41.5 s. The tool stayed within 1.88 mm of its reference (0.88 mm RMS) despite the friction, noise and delay, and no carried item touched anything. The first version, with stand-in timing and PD control, took 146.6 s with errors up to 21.8 mm.',
      },
      {
        label: 'Planning',
        text: 'Full sequences planned on 20 of 20 random seeds. A dense 1 mm collision re-check found 0 colliding segments in 2,699,132 samples.',
      },
      {
        label: 'Collision check',
        text: '1.67 µs on average for the whole robot against the scene and itself, forward kinematics included.',
      },
      {
        label: 'Dynamics',
        text: 'Joint torques from RNEA match MuJoCo’s to within 1e-12 N·m.',
      },
      {
        label: 'Timing',
        text: 'TOPP-RA durations match the reference Python toppra on 20 of 20 test paths; the largest difference is 2.22e-5 %.',
      },
    ],
  },
  {
    name: 'Turtlebot companion',
    title: 'A Turtlebot3 that reads mood from heart rate and remembers past conversations',
    status: 'shipped',
    tier: 'featured',
    summary:
      'Built for care homes, where residents often go without supportive conversation. The robot estimates mood from heart-rate variability (pNN50), recalls earlier chats from a memory database, replies through Gemini with speech in and out, shows its mood on a face display, and logs each session to a dashboard for research.',
    stack: 'Python, Turtlebot3, pulse sensor, Gemini API, speech-to-text and text-to-speech',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/ElderlyTurtlebotCompanions' }],
  },
  {
    name: 'Pepper teleoperation',
    title: 'Driving Pepper’s arm from a game controller at GVLab',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A teleoperation tool for Pepper’s right arm. One button locks the current pose and squeezes, the trigger places the arm on a table elbow-first, and a low-speed mode keeps motion safe around people. Keyboard hotkeys do the same without a controller.',
    stack: 'Python, Pepper SDK, Xbox controller input',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/touch_GVLab' }],
  },
  {
    name: 'Listen Popup',
    title: 'Listen Popup: live call captions that never leave your computer',
    status: 'shipped',
    tier: 'featured',
    summary:
      'Captions both sides of a call as chat bubbles, word by word, using whisper.cpp on your own machine. One key copies the conversation as Them and Me lines. Released for Windows 10/11 and Apple-silicon Macs with no account, API key or cloud, and the speech model is checked against a fixed checksum when it downloads.',
    stack: 'JavaScript, whisper.cpp, desktop installers for Windows and macOS',
    links: [
      { label: 'Code', href: 'https://github.com/qaim-b/listen-popup' },
      { label: 'Download', href: 'https://github.com/qaim-b/listen-popup/releases/latest' },
    ],
  },
  {
    name: 'The Empty Room Test',
    title: 'The Empty Room Test: how wrong can an occupancy model be before a timetable wins?',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A reproducible decision analysis on the public UCI Occupancy Detection data. I trained a Random Forest on a chronological 70/30 split, added errors in seeded sweeps, and compared three ways to run a room: a fixed daily schedule, always following the model, and falling back to the schedule when the model is unsure.',
    stack: 'Python, scikit-learn',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/lightedup-rooms' }],
  },
  {
    name: 'Speech emotion recognition',
    status: 'shipped',
    tier: 'smaller',
    summary:
      'A PyTorch model that tells 8 emotions apart from speech, at 83.7% test accuracy on RAVDESS (2,880 clips), served with FastAPI.',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/SpeechEmo_Recognition_System' }],
  },
  {
    name: 'Osidori',
    status: 'shipped',
    tier: 'smaller',
    summary: 'A finance tracker for couples or one person, in Flutter with a PostgreSQL back end.',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/osidori2.0' }],
  },
  {
    name: 'Mini Mercari',
    status: 'shipped',
    tier: 'smaller',
    summary:
      'A marketplace with a separate ML service that suggests listing prices, written up with a PRD, sprint plan and risk register.',
    links: [
      { label: 'Code', href: 'https://github.com/qaim-b/mini-mercari' },
      { label: 'demo', href: 'https://mini-mercari.vercel.app' },
    ],
  },
  {
    name: 'Green Pulse',
    status: 'shipped',
    tier: 'smaller',
    summary: 'Predicts a building’s CO₂ emissions from its design with a Random Forest, R² = 0.92.',
    links: [
      { label: 'Code', href: 'https://github.com/qaim-b/the-green-pulse' },
      { label: 'demo', href: 'https://the-green-pulse-project.streamlit.app/' },
    ],
  },
  {
    name: 'Robot control server',
    status: 'in-progress',
    tier: 'featured',
    summary:
      'The real-time server that runs a robot arm. I’m building its 1 kHz control loop, lock-free queues, a network API with fuzz testing, safety stops and a watchdog, and Prometheus metrics. It now has a shared-memory fieldbus to a separate plant process (the simulated arm), and a WebSocket bridge that streams the arm live into the same 3D viewer as the arm project above. The job pipeline that wires planning and control into the server is in progress.',
    stack: 'C++20, Linux, ZeroMQ, WebSocket',
    links: [],
  },
  {
    name: 'Yomu',
    status: 'in-progress',
    tier: 'featured',
    summary:
      'You photograph a Japanese letter from city hall or the tax office, and Yomu tells you in English what the letter is, the deadline, the amount and what to do. Each photo goes through a Postgres-backed job queue, and you see its progress live.',
    stack: 'Go, Postgres, Next.js, Claude API',
    links: [],
  },
];

export const buildingNowIntro =
  'Two projects I’m in the middle of. They aren’t finished, so there’s no code to link or results to report yet.';

/** Current roles first, then past roles, newest first. */
export const experience: ExperienceEntry[] = [
  // TODO(owner): add a line
  {
    period: 'Oct 2026 – now',
    title: 'Digital strategy consultant, JAPI (Japan Alumni Network)',
    description: ['Before this I was JAPI’s product and solutions engineer; that role is further down.'],
  },
  // TODO(owner): add a line
  {
    period: 'Oct 2026 – now',
    title: 'Student consultant, Oki Electric',
  },
  // TODO(owner): add a line
  {
    period: 'Jun 2026 – now',
    title: 'Brand strategy ambassador, MEXT Scholars Association',
  },
  {
    period: 'Mar 2026 – now',
    title: 'Sustainability analyst (data and engineering), Longevity Partners',
    description: [
      'I’ve built data pipelines, benchmarking models and dashboards for global real estate portfolios, including those of Goldman Sachs, Aberdeen and PAG. I also automated reporting and the quality checks on large asset datasets.',
    ],
  },
  {
    period: 'Oct 2025 – now',
    title: 'Graduate research assistant (robotics), GVLab, University of Tokyo',
    description: [
      'My research is on human–robot interaction. For Pepper I wrote the teleoperation tool listed under ',
      { text: 'Projects', href: '#projects' },
      ', which drives the robot’s arm from a game controller. Alongside that I work on real-time sensing and response systems.',
    ],
  },
  {
    period: 'Mar – Oct 2026',
    title: 'Product and solutions engineer, JAPI (Japan Alumni Network)',
    description: [
      'In practice I was the only developer on ',
      { text: 'JAPI’s career platform', href: 'https://ja-network.com/' },
      ' for international students in Japan, so I built the product by myself: backend, frontend, data and deployment. It grew to 1,000 users, 250 applications and 25 paying customers.',
    ],
  },
  {
    period: 'Apr – Jun 2025',
    title: 'Associate consultant, 180 Degrees Consulting',
    description: [
      'On client projects I built the engineering and data approach. I’d take an ambiguous problem and break it into workstreams we could measure, then model the options and test assumptions with data before presenting recommendations. The work supported a JPY 15M pipeline.',
    ],
  },
  {
    period: 'Feb – Aug 2025',
    title: 'Research intern, DOLY Lab, Shibaura Institute of Technology',
    description: [
      'I worked on emotion-aware robots, using ROS2 on Linux. My part was the sensor processing and ML inference, where I cut latency from over 200 ms to under 50 ms. The code is under NDA, so I can talk about it but not share it.',
    ],
  },
  // TODO(owner): add a line
  {
    period: 'Jul – Sep 2024',
    title: 'Data analyst, Universiti Malaya',
  },
  // TODO(owner): add a line
  {
    period: 'Apr – Jul 2024',
    title: 'Robotics tutor, EDU360 Academy',
  },
  // TODO(owner): add a line
  {
    period: 'Sep – Nov 2023',
    title: 'Software engineer, Cempaka Schools',
  },
  {
    period: 'Jul – Aug 2023',
    title: 'Intern, Sony',
    description: [
      'This was product and data analysis for Xperia. I went through product and user data, built structured comparisons and looked for patterns in large datasets. Then I turned the findings into recommendations and presented the technical results to a non-technical audience.',
    ],
  },
];

export const education: DatedEntry[] = [
  {
    period: '2025 – 2027',
    title: 'Master’s, International Multidisciplinary Engineering, University of Tokyo',
    description: 'GVLab, on a MEXT scholarship.',
  },
  {
    period: '2021 – 2025',
    title: 'Bachelor of Software Engineering (Honours), Universiti Malaya',
  },
];

/** Empty until the details are confirmed. The section heading adds "and papers" once one is here. */
export const papers: Paper[] = [];

export const skills: SkillArea[] = [
  {
    area: 'Robotics',
    text: [
      'ROS2 and Linux (DOLY Lab), human–robot interaction (the companion robot, Pepper), sensor processing. Learning now, through the ',
      { text: 'arm project', href: '#projects' },
      ' and the server under ',
      { text: 'Building now', href: '#building-now' },
      ': C++, motion planning and real-time control.',
    ],
  },
  {
    area: 'Software',
    text: ['JavaScript, Flutter, Python back ends with FastAPI, desktop releases.'],
  },
  {
    area: 'ML',
    text: ['PyTorch, scikit-learn, LLM applications, model evaluation.'],
  },
  {
    area: 'Infrastructure',
    text: ['Docker, cloud deploys on Vercel and Streamlit Cloud. Tests and CI come with the next projects.'],
  },
];
