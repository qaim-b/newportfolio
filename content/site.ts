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
 * - Project pages: each TODO(owner) in `projects` names what its page is
 *   missing (role, result, photo, goal, what you learned, timeline).
 * - Empty Room Test: `result` (the break-even error rate), `paper`
 *   ("Title, MJAA year"), and a link labelled "Paper".
 * - Education: one line on the thesis (append to the Master's description).
 * - Papers: title, authors, year, venue, and any talks, posters or awards.
 * - Experience: a line for each role marked TODO(owner) below.
 */

export const site: Site = {
  url: 'https://qaimbaaden.com',
  title: 'Qaim Baaden',
  description:
    'Qaim Baaden writes software for robots that work with people. Master’s student at the University of Tokyo, finishing September 2027. Projects and experience.',
  nav: [
    { label: 'Projects', href: '/#projects' },
    { label: 'Experience', href: '/#experience' },
  ],
};

export const profile: Profile = {
  name: 'Qaim Baaden',
  lead: 'I write software for robots that work with people: robots that sense how someone feels, remember what was said, and respond in real time.',
  bio: [
    'I’m a Master’s student at the University of Tokyo on a MEXT scholarship, and I work in GVLab there as a robotics research assistant. Before GVLab I was a research intern at DOLY Lab, Shibaura Institute of Technology. I did my bachelor’s in software engineering at Universiti Malaya, and I grew up between Malaysia, Oman and Kazakhstan.',
    'I finish in September 2027. I’m looking for robotics software roles in Tokyo and Malaysia from October 2027, and internships before then. I work in English.',
  ],
  portraits: [
    {
      src: '/images/portrait-mjvc.jpg',
      width: 800,
      height: 1000,
      alt: 'Qaim Baaden in a black sweater with a white collar, wearing an MJVC 2026 lanyard and badge',
      caption: 'MJVC 2026, Hiroshima',
    },
    {
      src: '/images/portrait-tokyo.jpg',
      width: 800,
      height: 1000,
      alt: 'Qaim Baaden in glasses on a Tokyo street at night, under trees strung with lights',
      caption: 'Tokyo',
    },
  ],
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

/**
 * Shipped projects show under Projects; in-progress ones under Building now.
 * Featured projects with a `page` get their own page at /projects/<slug>.
 * The MIT guide asks for three or four main projects, so four are featured.
 */
export const projects: Project[] = [
  {
    name: 'Arm motion control',
    title: 'Arm motion control: a simulated arm that stocks shelves, from motion planning to motor torques',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A simulated UR5e arm takes eight grocery items off a kitchen counter and puts each one on a shelf where it fits. The run takes 41.5 s, and the tool stays within 1.88 mm of where it should be, on an arm with joint friction, sensor noise and a command delay that the controller doesn’t model. Kinematics, collision checking, RRT-Connect planning, TOPP-RA timing, rigid-body dynamics and computed-torque control are all written from scratch in C++20, without robotics libraries.',
    role: 'Solo project.',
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
    page: {
      slug: 'arm-motion-control',
      targets: {
        intro:
          'Each part of the project had a target in its plan and a script that measures it. These numbers are copied from the saved output of those scripts.',
        table: {
          head: ['Check', 'Target', 'Measured'],
          rows: [
            ['Tool error, 20 test trajectories at full speed', 'Under 5 mm', '2.21 mm at worst'],
            ['Plan all 8 items onto the shelves, 20 random kitchens', 'All 20', '20 of 20'],
            ['Collisions in those plans, re-checked every 1 mm', 'None', 'None in 2,699,132 samples'],
            ['Random planning queries solved within 1 s', 'At least 98%', '1,000 of 1,000 (median 0.59\u00a0ms)'],
            ['Collision check, whole robot against the scene', 'Under 20 µs', '1.67 µs on average'],
            ['Speed, acceleration and torque limits, every 1 kHz sample of 20 test paths', 'At most 1% over', '0.21% over at worst'],
            ['TOPP-RA duration against the Python toppra package, 20 paths', 'Within 2%', 'Within 2.22e-5%'],
            ['Joint torques against MuJoCo’s inverse dynamics, with and without a 4 kg payload', 'Within 1e-6 N·m', 'Within 8.0e-13\u00a0N·m'],
          ],
        },
      },
      learned: [
        'Most of the lessons came from checks that failed. The project had one rule for those: the code changes and the target stays. No tolerance or limit was loosened to get a pass, and several of the steps further down came straight out of that rule.',
        'Another: don’t trust a solver’s own status. TOPP-RA reported success on a plan that broke the acceleration limit by 3.4 times. It was caught only because every run re-checks its own 1 kHz samples against the limits.',
        'Changing one part at a time paid off too. On the kitchen run, a new controller on its own removed most of the error, while faster timing on its own made it worse. So the controller is what removes the error, and the faster timing is what exposes it.',
      ],
      skills: [
        'C++20 and Eigen, built in Docker, with 149 automated tests',
        'Forward and inverse kinematics for the UR5e, analytic and numeric',
        'Collision checking with capsule distance and GJK',
        'Motion planning with RRT-Connect to sets of goals, plus shortcutting',
        'Time-optimal trajectories with TOPP-RA, on a small linear-program solver of its own',
        'Rigid-body dynamics (RNEA, CRBA), checked against MuJoCo',
        'Computed-torque control at 1 kHz, with the gain chosen from a sweep',
        'MuJoCo simulation, and a browser viewer in TypeScript and Three.js',
      ],
      // TODO(owner): timeline (the months you started and finished) and one line on why you picked this project.
      goal: [
        'The arm is a home helper putting the shopping away, a job anyone can picture. Underneath, the problem is collision-free, time-optimal pick-and-place for a six-joint arm with model-based control. A seeded random set of eight grocery items stands on the counter. Each item has to go onto a free shelf spot it fits, heavy ones low and light ones high.',
        'One rule for the code: every core algorithm lives in the project. Eigen does the linear algebra, and MuJoCo loads the robot model and simulates the physics. MuJoCo’s own dynamics and the Python toppra package appear only in tests, as references to check against. Every number on this page comes from a script whose output is saved with the code.',
      ],
      details: {
        heading: 'How it came together',
        steps: [
          {
            heading: 'Where the shelf unit stands',
            text: [
              'To put an item on the low shelf, the wrist has to get under the middle board, with the forearm coming in almost level. That needs room between the robot and the shelf unit, so the unit’s distance came from a scan rather than a guess. The scan counted the ways each size of item could be placed at every spot, with the unit at five distances from the robot.',
              'Closer in, some items had no low-shelf spot at all. Farther out, the middle shelf lost its outer spots for tall, deep items, and the middle shelf is the only one those fit. At 0.52 m from the robot’s axis, the middle shelf reaches every spot, and every item short enough for the low shelf has a spot there.',
            ],
            figure: {
              src: '/projects/arm/low-shelf.webp',
              width: 1600,
              height: 1013,
              alt: 'The arm reaching into the shelf unit from the counter. Its elbow is level with the middle board, which holds six grocery items, and its wrist is below that board, lowering a cream-coloured box, the rice bag, onto the low board.',
              caption:
                'The rice bag going onto the low board, 38 s into the run. To get there, the wrist has to pass under the middle board above it.',
              labels: [
                { text: 'Middle board', x: 31, y: 25.5, side: 'left', lead: 11 },
                { text: 'Low board', x: 32, y: 74, side: 'left', lead: 12 },
              ],
            },
            after: [
              'It isn’t perfect. Items 0.20 m deep fit only some low-shelf spots (20 of 30 cases), so the sequencer plans to every free spot at once and tries the other shelf when none of them works. Over 20 random kitchens that happened to 11 of 160 items.',
            ],
          },
          {
            heading: 'Planning moves around the shelf',
            text: [
              'Each move between the counter and the shelves is planned with RRT-Connect in joint space. The goal isn’t one arm pose. It’s every free spot, item rotation and arm configuration that works, and the planner takes whichever it reaches first. An edge is accepted only once the collision checker proves it clear, and afterwards a separate check samples every finished path every 1 mm in its own copy of the scene.',
            ],
            figure: {
              src: '/projects/arm/planner-tree.webp',
              width: 1100,
              height: 697,
              alt: 'The arm beside the open shelf unit, holding the rice bag on its suction cup. Thin grey lines spread over the counter and up the wall: the planner’s start tree. A tight tangle of teal lines sits at the low shelf: the goal tree.',
              caption:
                'The planner’s search for the rice bag’s move to the low shelf, drawn as the paths the tool point would take. Grey edges grow from the start and teal ones from the goal spots on the low shelf. The bag is on the suction cup, partway through the move.',
              labels: [
                { text: 'Start tree', x: 75.5, y: 31.5, side: 'right', lead: 5 },
                { text: 'Goal tree', x: 36.5, y: 61.5, side: 'left', lead: 15 },
              ],
            },
          },
          {
            heading: 'A timing grid that stepped over the problem',
            text: [
              'Each planned segment becomes a smooth spline through the planner’s waypoints. TOPP-RA then finds the fastest timing along that spline that stays inside the joint speed, acceleration and torque limits.',
              'On the kitchen plan, TOPP-RA reported success, but the 1 kHz samples reached 3.4 times the acceleration limit on joint 5. TOPP-RA only enforces limits at its grid points. The spline bends hardest at its knots, and where the planner had left two waypoints close together, a uniform grid of 1,000 steps jumped straight over the bend.',
              'The fix puts every knot on the grid and gives each stretch between knots at least 16 steps. The worst sample dropped from 3.445 to 1.003 times the limit, and the whole motion got 13 ms slower.',
            ],
          },
          {
            heading: 'The first controller gain missed the target',
            text: [
              'The controller is computed torque at 1 kHz. Each millisecond, one inverse-dynamics call cancels the arm’s inertia, Coriolis and gravity torques, and a PD term on the error handles what’s left. The simulated arm adds joint friction, encoder noise and a one-cycle command delay, and the controller knows about none of them.',
              'With the first gain, a textbook natural frequency of 40 rad/s, the worst tool error was 8.4 mm against the 5 mm target. Rather than move the target, a sweep over the gain looked for the cause. The error fell about as 1/ωn² and barely changed when the controller’s masses were 10% wrong, which pointed at the friction it doesn’t model. Higher gains cost more torque jitter. The kitchen run uses 80 rad/s: 2.2 mm, and the highest gain at which the plain PD controller used for comparison still doesn’t saturate.',
            ],
            figure: {
              src: '/projects/arm/gain-sweep.webp',
              width: 1248,
              height: 520,
              alt: 'Two log-scale plots against the controller’s natural frequency, from 10 to 240 rad/s. Left: worst tool error for computed torque falls steadily from about 106 mm to under 1 mm, crossing the 5 mm target line between 40 and 80 rad/s, while PD plus gravity levels off near 2 mm. Right: the torque change per cycle rises with the gain, and the PD markers turn hollow, meaning saturated, from 100 rad/s up.',
              caption:
                'Left: worst tool error against the controller’s natural frequency, over 20 test trajectories on the arm with friction, noise and delay. Right: how much the torque changes from one cycle to the next. Hollow markers mean the torque hit its limit in some cycle, and the grey line is the chosen 80 rad/s.',
            },
          },
          {
            heading: 'A tool error read one step late',
            text: [
              'On an ideal simulated arm, with no friction, noise or delay, the kitchen run once reported millimetres of tool error while the joint error was 0.0003 rad. That joint error can only move the tool a fraction of a millimetre. The tool position was being read from MuJoCo after each step, and MuJoCo computes positions before it integrates, so the reading was 1 ms old. At 1 m/s, that’s a millimetre.',
              'The run now computes the tool position from the true joint angles with the project’s own forward kinematics. For the first version of the run, the worst tool error went from 23.2 mm to 21.78 mm while its joint error stayed at 0.0191 rad, so only the measurement had changed.',
            ],
          },
          {
            heading: 'The first version against the last',
            text: [
              'Before the timing and control parts existed, the kitchen run used stand-ins: simple smooth timing capped at 1.6 rad/s per joint, and a joint PD controller without gravity compensation, on an ideal arm. The arm sagged. The plan keeps 1 cm of clearance, the sag used it up, and the rice bag touched the counter for 22 ms while it was being carried.',
            ],
            table: {
              head: ['', 'First version', 'Now'],
              rows: [
                ['Timing and control', 'Stand-in timing, PD without gravity compensation', 'TOPP-RA, computed torque'],
                ['Simulated arm', 'Ideal', 'Friction, noise, 1 ms delay'],
                ['Total time', '146.6 s', '41.5 s'],
                ['Worst tool error', '21.78 mm', '1.88 mm'],
                ['RMS tool error', '11.19 mm', '0.88 mm'],
                ['Held item touching anything on the way to the shelf', '22 ms (the rice bag on the counter)', 'Never'],
                ['Worst placement error on the shelf', '9.3 mm', '2.5 mm'],
                ['Peak torque, as a share of the limit', '0.43', '0.94, never saturated'],
              ],
              caption: 'The same plan in both runs: seed 0, eight items, 49 segments.',
            },
            after: [
              'Running each change on its own showed what did the work. Computed torque with the old timing already cut the worst error on the realistic arm from 26.22 to 1.45 mm. TOPP-RA with the old PD made it worse, 40.39 mm, because the motion is 3.5 times faster and the PD has no model of it.',
            ],
          },
        ],
      },
      notDone: [
        'The full run has been done on one seed so far, and the plan asks for ten. The controller is given each item’s true mass instead of estimating it from joint torques. There’s also no contact detection yet, either to let go of an item when it touches the shelf or to stop on an unexpected hit. Those are next.',
      ],
    },
  },
  {
    name: 'Turtlebot companion',
    title: 'A Turtlebot3 that reads mood from heart rate and remembers past conversations',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A companion robot for care homes, where residents often go without supportive conversation. It reads mood from heart rate, remembers earlier chats and talks back through Gemini.',
    stack: 'Python, Turtlebot3, pulse sensor, Gemini API, speech-to-text and text-to-speech',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/ElderlyTurtlebotCompanions' }],
    // TODO(owner): `role` (solo, or your part in the team), `result` (one measured result),
    // and a 60-second video as a link labelled "Video". A photo of the robot as `image`.
    page: {
      slug: 'turtlebot-companion',
      // TODO(owner): `learned` (what the project taught you) and `goal` (team size, timeline,
      // and whether it was tried in a care home or only in the lab).
      skills: [
        'Python on a Turtlebot3',
        'Heart-rate variability (pNN50) from a pulse sensor',
        'Replies from an LLM through the Gemini API',
        'Speech-to-text and text-to-speech',
      ],
      details: {
        heading: 'How it works',
        list: [
          'A pulse sensor gives the heart-rate variability, and the robot turns pNN50 into a mood estimate.',
          'Earlier chats are kept in a memory database, so the robot can bring them back up.',
          'Gemini writes the reply. Speech-to-text listens, and text-to-speech answers.',
          'A face display shows the robot’s mood.',
          'Each session is logged to a dashboard for research.',
        ],
      },
    },
  },
  {
    name: 'Pepper teleoperation',
    title: 'Driving Pepper’s arm from a game controller at GVLab',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A teleoperation tool that drives Pepper’s right arm from a game controller, with a low-speed mode that keeps the motion safe around people.',
    role: 'I wrote it in GVLab at the University of Tokyo, where my research is on human–robot interaction.',
    stack: 'Python, Pepper SDK, Xbox controller input',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/touch_GVLab' }],
    // TODO(owner): a photo or short clip of Pepper's arm being driven, as `image` or `video`,
    // and a `result` (what it has been used for in the lab so far).
    page: {
      slug: 'pepper-teleoperation',
      // TODO(owner): `goal` (why the lab needed the tool, who uses it, timeline) and
      // `learned` (what working with Pepper taught you).
      skills: [
        'Python and the Pepper SDK',
        'Game-controller and keyboard input',
        'Teleoperation that stays safe around people',
        'Working with a real humanoid robot in a research lab',
      ],
      details: {
        heading: 'What the controls do',
        list: [
          'One button locks the arm’s current pose and squeezes.',
          'The trigger places the arm on a table, elbow first.',
          'Keyboard hotkeys do the same without a controller.',
        ],
      },
    },
  },
  {
    name: 'Listen Popup',
    title: 'Listen Popup: live call captions that never leave your computer',
    status: 'shipped',
    tier: 'featured',
    summary:
      'A desktop app that captions both sides of a call while you talk. The speech recognition runs on your own machine with whisper.cpp, so it needs no account, API key or cloud.',
    stack: 'JavaScript, whisper.cpp, desktop installers for Windows and macOS',
    links: [
      { label: 'Code', href: 'https://github.com/qaim-b/listen-popup' },
      { label: 'Download', href: 'https://github.com/qaim-b/listen-popup/releases/latest' },
    ],
    // TODO(owner): `users` (downloads or active users), `role`, and a screenshot of the
    // caption window as `image`.
    page: {
      slug: 'listen-popup',
      // TODO(owner): `goal` (why you built it and for whom, timeline) and `learned`.
      skills: [
        'JavaScript desktop app',
        'Speech recognition on the device with whisper.cpp',
        'Installers for Windows and macOS',
        'Checksum-verified model download',
      ],
      details: {
        heading: 'What it does',
        list: [
          'Shows both sides of the call as chat bubbles, word by word.',
          'One key copies the conversation as Them and Me lines.',
          'Checks the speech model against a fixed checksum when it downloads.',
          'Released for Windows 10/11 and Apple-silicon Macs.',
        ],
      },
    },
  },
  {
    name: 'The Empty Room Test',
    // Kept as a smaller project: the guide asks for three or four main ones.
    // To make it a main project again, set tier: 'featured' and add a `page`.
    title: 'The Empty Room Test: how wrong can an occupancy model be before a timetable wins?',
    status: 'shipped',
    tier: 'smaller',
    summary:
      'A reproducible decision analysis on the public UCI Occupancy Detection data: how wrong can an occupancy model be before a fixed timetable runs a room better?',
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
      'The real-time server that runs a robot arm: a 1 kHz control loop, lock-free queues, a network API with fuzz testing, safety stops and a watchdog, and Prometheus metrics. It now has a shared-memory fieldbus to a separate plant process (the simulated arm), and a WebSocket bridge that streams the arm live into the same 3D viewer as the arm project above. The job pipeline that wires planning and control into the server is in progress.',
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

/** Committees and volunteer work, newest first. */
export const extracurricular: ExperienceEntry[] = [
  {
    period: '2026',
    title: 'IT committee, Malaysia-Japan Visionaries Conference 2026 (MJVC2026)',
    description: [
      'The Malaysia-Japan Academic Association’s conference, run to build academic, technological and cultural ties between the two countries. Researchers, students and people from industry present papers and posters, swap what they know and meet others working on the same problems. The 2026 edition ran 5 to 7 December at the International Conference Center Hiroshima, on the theme “Academia, Industry, and Society: Towards Co-Creating a Sustainable Future”. ',
      { text: 'Conference site', href: 'https://mjaa.jp/mjvc2026/' },
      '.',
    ],
    images: [
      {
        src: '/experience/mjvc-main-hall.webp',
        width: 900,
        height: 1200,
        alt: 'Qaim Baaden in a grey sweater and conference lanyard, standing beside the MJVC2026 Main Hall sign at the International Conference Center Hiroshima.',
        caption: 'Outside the Main Hall, International Conference Center Hiroshima.',
      },
    ],
  },
];

/** Current roles first, then past roles, newest first. */
export const experience: ExperienceEntry[] = [
  // TODO(owner): add a line
  {
    period: 'Oct 2026 – now',
    title: 'Digital strategy consultant, JAPI (Japan Alumni Network)',
    description: ['Before this I was JAPI’s product and solutions engineer; that role is further down.'],
  },
  {
    period: 'Oct 2026 – now',
    title: 'Student consultant, Oki Electric',
    description: [
      'Course project with OKI’s R&D team, in a group of seven UTokyo students. We asked whether a 2040-class network would make city traffic smoother and safer. To test it, we ran a traffic simulator (SUMO) and a network simulator (ns-3) together on 1 km² of central Luxembourg at rush hour: 8 cases, 2 runs each. A 3 ms network did no better than 15 ms 5G. Our simple junction rules caused jams and collisions, so there’s no safety result yet. In December we took the model to OKI’s Warabi System Center for feedback from their engineers. Budget ¥200,000.',
    ],
    images: [
      {
        src: '/experience/oki-team.webp',
        width: 1600,
        height: 1200,
        alt: 'Seven UTokyo students and their OKI host around a meeting table, with the day’s agenda on a screen behind them.',
        caption: 'Our team with our OKI host at the Warabi System Center, Saitama, 11 December 2026.',
      },
      {
        src: '/experience/oki-junction.webp',
        width: 1400,
        height: 1050,
        alt: 'Two top-down views of the same simulated junction. Left, 2030: half the cars connected, each car decides. Right, 2040: every car connected, a roadside server decides. More cars are stopped at the junction on the right.',
        caption: 'The same junction at 8:00:55 in two of the eight cases. Blue cars are moving, grey are stopped.',
      },
    ],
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
      'ROS2 and Linux (DOLY Lab), human–robot interaction (the ',
      { text: 'companion robot', href: '/projects/turtlebot-companion' },
      ', ',
      { text: 'Pepper', href: '/projects/pepper-teleoperation' },
      '), sensor processing. Learning now, through the ',
      { text: 'arm project', href: '/projects/arm-motion-control' },
      ' and the server under ',
      { text: 'Building now', href: '#building-now' },
      ': C++, motion planning and real-time control.',
    ],
  },
  {
    area: 'Software',
    text: [
      'JavaScript, Flutter, Python back ends with FastAPI, ',
      { text: 'desktop releases', href: '/projects/listen-popup' },
      '.',
    ],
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
