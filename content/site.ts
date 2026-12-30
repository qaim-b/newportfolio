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
import { gmtTour, prxTour, speedmasterTour } from './watchTours';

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
    { label: 'Education', href: '/#education' },
    { label: 'Extracurricular', href: '/#extracurricular' },
    { label: 'Skills', href: '/#skills' },
  ],
};

export const profile: Profile = {
  name: 'Qaim Baaden',
  bio: [
    [
      'I’m a Master’s student in engineering at the University of Tokyo, on a MEXT scholarship. In ',
      { text: 'GVLab', href: 'https://www.gvlab.jp/' },
      ' I work on robots that people can feel at ease around. Outside the lab I work with companies: digital strategy at JAPI, sustainability data at Longevity Partners and a student consulting project for Oki Electric.',
    ],
    [
      'I grew up in Malaysia, Oman and Kazakhstan, then studied software engineering at Universiti Malaya, where I started a football team with players from over 30 countries. I like building things you can see working, and working with people who see them differently. I graduate in September 2027. From October I’m looking for robotics software roles in Tokyo or Malaysia, and internships before then, in teams that work in English.',
    ],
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
    date: 'Dec 2026',
    text: ['Presented a poster on the Empty Room Test at MJVC2026 in Hiroshima, and worked on the conference’s IT committee.'],
  },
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
 * Shipped projects show under Projects, in this order; in-progress ones under
 * Building now, and planned ones under "Next" there. Projects with a `page`
 * get their own page at /projects/<slug>. The MIT guide asks for three or four
 * main projects; more are featured for now. The owner's order (numbered on the
 * home page): card table robot, the three watches as one entry, home-mapping robot, arm,
 * Yomu, Nikaime, then the rest, with Listen Popup last under Building now. Building now and News are
 * parts of the Projects section. The kitchen helper is a section of the arm
 * project's page, not a project of its own.
 */
export const projects: Project[] = [
  {
    name: 'Card table robot',
    title: 'A robot arm that plays UNO against you',
    status: 'shipped',
    tier: 'featured',
    summary:
      'You hold your cards, the robot keeps its own in a wooden rack, and neither of you can peek. It picks up one card at a time with two fingers, reads it with a camera and plays by the rules. If your hand gets too close, it stops and waits. It all runs in simulation for now.',
    role: 'Solo project.',
    stack: 'ROS 2, C++ and Python, MuJoCo, OpenCV; the pictures in Blender',
    links: [],
    video: {
      webm: '/projects/card-table-robot/card-table-robot.webm',
      mp4: '/projects/card-table-robot/card-table-robot.mp4',
      poster: '/projects/card-table-robot/card-table-robot-poster.jpg',
      width: 1280,
      height: 720,
      caption:
        'Playing a game of UNO, in simulation.',
    },
    page: {
      slug: 'card-table-robot',
      targets: {
        heading: 'How well it plays',
        intro: 'The targets were set before testing. After the first round, the robot’s control and its card reader were improved, and it played 60 new games.',
        table: {
          head: ['Test', 'Target', 'Result'],
          rows: [
            // docs of the runs: .ex/games_a (first round), .ex/d3.txt, .ex/stops_61.txt and stops_62.txt
            // docs/results/d4_next_40.txt, d4_last_20.txt, d2_hand.txt; d6_wrong_cards.txt (13 caught in 9 games)
            ['Whole games without a mistake, first round', '20 of 20', '19 of 20'],
            ['Whole games without a mistake, after the changes', 'All', '60 of 60'],
            ['Wrong cards caught, in 9 games where the person sometimes plays one', 'All', '13 of 13'],
            ['Cards handled one by one, from full to nearly empty decks', '99%', '206 of 206'],
            ['Cards read correctly, two cameras', '99%, none wrong', '2,158 of 2,160, none wrong'],
            ['Stops when a hand comes close', 'Within 0.5 s', '0.38 s at most'],
            ['Stops when someone presses STOP', 'Within 0.2 s', '0.16 s'],
          ],
          caption: 'The one failed game, in the first round, ended when the camera couldn’t tell a 9 from a 6. In the two readings it missed, the robot said it wasn’t sure instead of guessing. One wrong-card game failed at first because the test’s simulated person said it had played before its card was down. After that fix all nine passed.',
        },
      },
      learned: [
        'Picking up one thin card was harder than playing the game. Closing the fingers at a fixed spot dropped cards, and pressing harder picked up two. What worked was touch: the fingertip moves in until it feels the card’s edge, and only then pinches.',
        'The fingertips were black at first, and so are UNO’s wild cards. The camera couldn’t tell where the finger ended and the card began. The fingertips are light grey now, and the reader says “not sure” when two cards look alike.',
        'STOP looked fine until the joint speeds were plotted: the arm passed through zero, swung back and settled later than it should. The test now counts it as stopped only if it stays still.',
      ],
      skills: [
        'ROS 2: nodes in C++ and Python with their own messages, services and actions',
        'Inverse kinematics written for this arm, with checked paths',
        'Gripping thin objects with contact and friction in MuJoCo',
        'Reading cards with OpenCV',
        'Safe stops around people',
        'Repeatable tests, with a referee that compares what the robot believed with what really happened',
      ],
      goal: [
        'A card game is a small, honest test of a robot that shares a table with a person. The objects are thin and slippery, half the information is hidden, and a hand is in the way every few seconds.',
        'So the robot gets no help from the simulator. It has to read every card itself, keep count and choose a legal move.',
      ],
      details: {
        heading: 'How it works',
        steps: [
          {
            heading: 'Taking one card',
            text: ['The closed fingertips press lightly on the top card and slide it towards the robot. The arm feels for the edge that now sticks out, and pinches it.'],
          },
          {
            heading: 'Reading it',
            text: ['One camera sits in the table and looks up at the card in the robot’s fingers. Another looks down at the pile. The reader finds the card by its colour, straightens the picture and compares the middle with the symbols it knows.'],
          },
          {
            heading: 'Playing against a person',
            text: ['The person in the test is a program that looks only at its own cards, plays by the rules and now and then hesitates. While a hand is over the middle of the table, the arm slows to a stop, and carries on when the hand is gone.'],
          },
          {
            // card-table-robot docs/uno-rules.md
            heading: 'The rules it plays by',
            text: [
              'Each player starts with seven cards. On your turn you put down a card that matches the colour or the number of the top card, or a Wild. If nothing fits, you draw one, and you may play it if it fits. The first to run out of cards wins.',
              'Skip and Reverse make the other player miss a turn. Draw Two and Wild Draw Four also make them take two or four cards. With a Wild you choose the next colour.',
              'Two small changes for the table: the person shuffles when the deck runs out, and a Wild Draw Four turned up as the first card stays under the next one, because the arm can only take cards off the top of the deck.',
            ],
          },
          {
            heading: 'When a card doesn’t fit',
            text: ['The robot reads every card the person puts down. If it doesn’t fit, the robot’s screen says so. The person takes it back, the robot deals them one more card, and the turn ends.'],
          },
          {
            // card-table-robot src/games/uno.cpp chooseAction: +50 colour, +30 action, +rank, +5 per card of that colour; Wilds 20/10
            heading: 'How it chooses a card',
            text: ['It gives each card that fits a score and plays the highest. Keeping the colour counts most, then Skip, Reverse and Draw Two, then high numbers, and a little for every card it holds in that colour. Wild cards score lowest, so they wait until nothing else fits, and then it names the colour it holds most of. In the video you can see its cards and its reason for each move. The person at the table can’t.'],
          },
        ],
      },
      notDone: [
        'It has never held a real card. The simulated cards are thicker than real ones and never bend or stick together.',
        'The robot follows a simple strategy and doesn’t think ahead.',
        'The arm is a model of the ViperX 300 S. The program hasn’t run on a real arm yet.',
      ],
    },
  },
  // The three watches are one entry. Each has its own page behind it (`partOf`).
  // Facts: docs/facts.md in the watches repository. List prices in Japan, December 2026:
  // Tissot 118,800, Omega 1,342,000 (both the brands' own sites), Rolex 1,747,900 (a dealer's list).
  {
    name: 'Three watches',
    title: 'Three watches in 3D, and why each is worth the money',
    status: 'shipped',
    tier: 'featured',
    summary:
      'Your phone keeps better time than any of these, and people still save up for them. Here is why. The Tissot is the most watch for the money, the Omega went to the Moon, and the Rolex shows the time at home while you’re somewhere else. All three run in 3D. Press the buttons, turn them over, take them apart, and judge for yourself.',
    role: 'Solo project.',
    stack: 'Python and Blender for the models and the films, TypeScript and Three.js for the 3D pages',
    links: [
      { label: 'Tissot PRX', href: '/projects/tissot-prx' },
      { label: 'Omega Speedmaster', href: '/projects/omega-speedmaster' },
      { label: 'Rolex GMT-Master II', href: '/projects/rolex-gmt-master-ii' },
    ],
    video: {
      webm: '/projects/watches/three-watches.webm',
      mp4: '/projects/watches/three-watches.mp4',
      poster: '/projects/watches/three-watches-poster.jpg',
      width: 1280,
      height: 720,
      caption:
        'All three, then what each one does best: the Tissot winds itself, the Omega times you and the Rolex changes time zone. Modelled from photos and public specifications, and not connected to the brands.',
    },
    page: {
      slug: 'watches',
      lineup: {
        heading: 'Which one fits you?',
        intro: 'There are three good reasons to buy a watch, and one of these for each. Start with the one that sounds like you.',
        others: 'The other two watches',
        items: [
          {
            slug: 'tissot-prx',
            name: 'Tissot PRX',
            suits: 'For your first good watch',
            pitch:
              'It costs less than a tenth of the other two and still winds itself as you move. The back is glass, so you can watch it work. Take it off on Friday evening and it’s still running on Monday.',
            tryFirst: 'take it apart, then see it on a wrist.',
            image: {
              src: '/projects/watches/tissot-prx.jpg',
              width: 1080,
              height: 1080,
              alt: 'A steel Tissot PRX with a blue dial in a pattern of small squares.',
            },
          },
          {
            slug: 'omega-speedmaster',
            name: 'Omega Speedmaster',
            suits: 'For people who love how things work',
            pitch:
              'NASA tried to break it, it kept going, and in 1969 it was on the Moon. Its stopwatch has to connect to wheels that are already turning, without a jolt, at the push of a thumb. From behind you can see it happen.',
            tryFirst: 'press start, then turn it over while it runs.',
            image: {
              src: '/projects/watches/omega-speedmaster.jpg',
              width: 1080,
              height: 1080,
              alt: 'An Omega Speedmaster with a black dial, three small counters and two buttons beside the crown.',
            },
          },
          {
            slug: 'rolex-gmt-master-ii',
            name: 'Rolex GMT-Master II',
            suits: 'For a life in two time zones',
            pitch:
              'Land, jump the hour hand, and it shows the time here and at home without losing a second. The ring is one piece of ceramic in two colours, and the finishing goes on behind a steel back where the owner never looks.',
            tryFirst: 'jump the hour hand past midnight and watch the date.',
            image: {
              src: '/projects/watches/rolex-gmt-master-ii.jpg',
              width: 1080,
              height: 1080,
              alt: 'A Rolex GMT-Master II with a black dial, a blue 24-hour hand and a ring that is half blue and half black.',
            },
          },
        ],
      },
      targets: {
        heading: 'The facts, side by side',
        intro: 'The same questions, put to all three.',
        table: {
          head: ['The question', 'Tissot PRX', 'Omega Speedmaster', 'Rolex GMT-Master II'],
          rows: [
            ['What does it cost?', 'The least of the three', 'About 11 times the Tissot', 'About 15 times the Tissot'],
            ['What winds it?', 'Your arm', 'Your fingers, every morning or two', 'Your arm'],
            ['How long does it run by itself?', '80 hours', '50 hours', 'About 70 hours'],
            ['How fast does it beat?', '6 times a second', '6 times a second', '8 times a second'],
            ['How wide is it?', '40 mm', '42 mm', '40 mm'],
            ['How waterproof is it?', 'To 100 m', 'To 50 m', 'To 100 m'],
            ['Can the owner see inside?', 'Yes, through the back', 'Yes, through the back', 'No, but you can here'],
          ],
          caption: 'Prices compared by list price in Japan, December 2026.',
        },
      },
      details: {
        heading: 'What the money buys',
        intro: ['Each watch spends it differently.'],
        steps: [
          {
            heading: 'Every extra trick costs',
            text: [
              'A spring and a handful of wheels will tell the time. Everything on top of that is extra. The Tissot has a weight that winds it while you move. The Rolex has one too, plus an hour hand that jumps without disturbing the minutes. The Omega carries a second machine on top of the first: a stopwatch with its own clutch, brake and hammer.',
            ],
            figure: {
              src: '/projects/watches/omega-from-behind.jpg',
              width: 1600,
              height: 900,
              alt: 'The Speedmaster’s movement from behind, with gold wheels, ruby bearings and steel levers. Four parts are labelled: the brake and the hammer on the left, the clutch and the cam on the right.',
              caption:
                'The Omega from behind, with the stopwatch running. The cam is in charge: turned one way it closes the clutch and lifts the brake, turned back it frees the hammer.',
              labels: [
                { text: 'Brake', x: 43.3, y: 56, side: 'left', lead: 26.8 },
                { text: 'Hammer', x: 43.9, y: 73, side: 'left', lead: 27.4 },
                { text: 'Clutch', x: 62.3, y: 60, side: 'right', lead: 21.2 },
                { text: 'Cam', x: 52.6, y: 81.5, side: 'right', lead: 28.4 },
              ],
            },
          },
          {
            heading: 'The details take the time',
            text: [
              'The Omega’s balance spring is silicon, so the magnet in your phone can’t upset it. The Rolex ring is fired as one piece in two colours, and the line between them has to come out sharp. The Tissot saves here. Its movement is plain apart from the rotor, and at that price it’s a fair trade.',
            ],
            figure: {
              src: '/projects/watches/rolex-ring.jpg',
              width: 1600,
              height: 900,
              alt: 'A close-up of the ring on the Rolex. Black turns to blue in a straight, sharp line that runs through the number 6.',
              caption: 'The line on the Rolex ring, right through the 6. Both colours are the same piece of ceramic.',
            },
          },
          {
            heading: 'A history can’t be copied',
            text: [
              'The Speedmaster was on the Moon. The GMT-Master exists because Pan Am asked for a watch with two times on it. People pay for that as well, and for the Rolex they also wait. With the Tissot you pay for the watch alone.',
            ],
          },
          {
            heading: 'Not sure? Start with the Tissot',
            text: [
              'It’s the cheapest way to find out whether you enjoy wearing a machine. If you already know you do, the Omega shows you the most. The Rolex makes sense once your life is split between two places.',
            ],
          },
        ],
      },
      learned: [
        'The first watch took the longest, because everything around it had to be made as well: the metals, the lighting and the 3D page. The other two use all of it, so the time went into what makes them different.',
        'Small slips only show once the watches stand next to each other. The Tissot’s window said the 21st and the Rolex’s the 28th. That’s fine on two pages and wrong in one picture.',
      ],
      skills: [
        'Explaining a technical product in words a buyer would use',
        'Modelling three real watches from photos and measurements, with Python in Blender',
        'Gear trains, a simulated escapement, a stopwatch and a second time zone',
        'One Three.js viewer for all three, with touch, mouse and keyboard',
      ],
      notDone: [
        'Two more are planned: one you can see through, and one that knows the calendar.',
        'Small parts inside differ from the real ones. The brands don’t publish everything, and each page says what had to be worked out.',
      ],
    },
  },
  {
    name: 'Tissot PRX',
    title: 'A Tissot PRX in 3D that you can turn over and take apart',
    status: 'shipped',
    tier: 'featured',
    summary: 'I like watches, and the best part is usually hidden behind the dial. So here is a Tissot PRX in 3D with its movement running inside. Turn it over, take it apart or see it on a wrist. The hands show your own time.',
    role: 'Solo project.',
    stack: 'Python and Blender for the model and the film, TypeScript and Three.js for the 3D page',
    links: [],
    video: {
      webm: '/projects/tissot-prx/tissot-prx.webm',
      mp4: '/projects/tissot-prx/tissot-prx.mp4',
      poster: '/projects/tissot-prx/tissot-prx-poster.jpg',
      width: 1280,
      height: 720,
      caption: 'The watch, every part of it, its heartbeat slowed down, the back, and two hands putting it on. Modelled from photos and public specifications, and not connected to Tissot.',
    },
    partOf: 'watches',
    page: {
      slug: 'tissot-prx',
      viewer: {
        heading: 'Turn it, open it, see it on a wrist',
        intro:
          'The same watch as in the film. Drag it, zoom in, pull it apart. “Look closer” shows where the money went, and where it was saved.',
        glb: '/projects/tissot-prx/tissot-prx.glb',
        info: '/projects/tissot-prx/tissot-prx.json',
        poster: {
          src: '/projects/tissot-prx/on-a-wrist.jpg',
          width: 1440,
          height: 810,
          alt: 'The 3D watch on a left wrist, with a white shirt cuff and a dark jacket sleeve.',
        },
        tour: prxTour,
      },
      details: {
        heading: 'How the watch keeps time',
        steps: [
          {
            heading: 'A spring that unwinds slowly',
            text: [
              'All the power comes from a long coiled spring in a flat drum, the barrel. As the spring uncoils, the barrel turns once in almost six hours. Four wheels follow, each one faster than the one before, until the last turns once every five seconds.',
              'How fast each wheel turns depends only on the teeth. Tissot doesn’t publish the counts for this movement, so the model uses those of the ETA 2824-2, the older movement it was developed from, and a 15-tooth escape wheel. Together they give exactly 21,600 beats an hour, the figure Tissot’s movement is known for.',
            ],
            table: {
              head: ['Wheel in the model', 'Teeth', 'One full turn'],
              rows: [
                ['Barrel', '101', 'About 6 hours'],
                ['Second wheel', '77', 'About an hour'],
                ['Third wheel', '90', '10 minutes'],
                ['Fourth wheel, which carries the seconds hand', '108', '1 minute'],
                ['Escape wheel', '15', '5 seconds'],
              ],
            },
          },
          {
            heading: 'Six beats a second',
            text: [
              'Left alone, the spring would run down in moments. The balance stops that. It’s a small wheel on a hairspring that swings back and forth, always taking the same time. On each swing it knocks a small lever, and the lever lets the escape wheel move on by half a tooth.',
              'That happens six times a second, so the seconds hand takes six small steps a second and looks almost smooth. It’s also the ticking you hear.',
            ],
          },
          {
            heading: 'Winding itself',
            text: [
              'The half-circle weight on the back is the rotor. It swings when your arm moves, and small wheels under it turn that into winding for the spring. Fully wound, the real watch runs for 80 hours, so it’s still going on Monday if you take it off on Friday evening.',
            ],
          },
        ],
      },
      learned: [
        'The older movement’s gears, used as they are, get the hands right but the beat wrong: 28,800 an hour instead of 21,600. Changing only the escape wheel, from 20 teeth to 15, fixes the beat and leaves the hands alone. The script now refuses to build the watch if the minute hand, the hour hand or the beat is off.',
        'Steel was the hardest part to make believable. It has no colour of its own and only shows what’s around it, so most of the work went into the lamps, the brushed lines and the thin polished edges.',
        'The clasp looked right closed and right open, but halfway the bracelet became narrower than the wrist inside it. Shorter folding arms fixed that. It only showed once the whole movement was measured, not just the first and last picture.',
      ],
      skills: [
        'Modelling from photos and measurements, with Python in Blender',
        'Gear trains: tooth counts, speeds and meshing',
        'Lighting and rendering metal, glass and a patterned dial',
        'A 3D page with Three.js that works with touch, mouse and keyboard',
      ],
      notDone: [
        'The shapes inside follow photos and public specifications, so small parts differ from the real ones.',
        'Where the watch goes over the knuckles, the film cuts to the wrist. The 3D hand can’t fold its thumb flat enough to slip through like a real one.',
      ],
    },
  },
  {
    name: 'Omega Speedmaster',
    title: 'An Omega Speedmaster in 3D, with a stopwatch that runs',
    status: 'shipped',
    tier: 'featured',
    summary: 'This is the watch that went to the Moon. Press the button and the stopwatch starts; turn the watch over and you see the levers that start it. All of it moves the way the real one does, down to the hand that jumps back to zero.',
    role: 'Solo project.',
    stack: 'Python and Blender for the model and the film, TypeScript and Three.js for the 3D page',
    links: [],
    video: {
      webm: '/projects/omega-speedmaster/omega-speedmaster.webm',
      mp4: '/projects/omega-speedmaster/omega-speedmaster.mp4',
      poster: '/projects/omega-speedmaster/omega-speedmaster-poster.jpg',
      width: 1280,
      height: 720,
      caption: 'Start, stop and reset from the front and from behind, every part of the watch, its heartbeat slowed down, and the lights off. Modelled from photos and public specifications, and not connected to Omega.',
    },
    partOf: 'watches',
    page: {
      slug: 'omega-speedmaster',
      viewer: {
        heading: 'Press the buttons',
        intro: 'Start the stopwatch, turn the watch over while it runs, slow it down or switch off the lights. “Look closer” takes you to the details that watch people care about.',
        glb: '/projects/omega-speedmaster/omega-speedmaster.glb',
        info: '/projects/omega-speedmaster/omega-speedmaster.json',
        poster: {
          src: '/projects/omega-speedmaster/on-a-wrist.jpg',
          width: 1440,
          height: 810,
          alt: 'The Speedmaster on a left wrist, with a white shirt cuff and a dark jacket sleeve.',
        },
        tour: speedmasterTour,
      },
      details: {
        heading: 'Why people pay so much for it',
        steps: [
          {
            heading: 'It earned its name',
            text: [
              'In the 1960s NASA bought chronographs from a few makers and tried to break them with heat, cold, shocks and vacuum. Only the Speedmaster was still working well enough at the end. In 1969 Buzz Aldrin wore his on the Moon.',
              'A year later an explosion crippled Apollo 13. The crew shut down almost everything to save power and timed an engine burn of 14 seconds with a Speedmaster. It’s still wound by hand every morning or two, like theirs were.',
            ],
          },
          {
            heading: 'A machine that waits',
            text: [
              'The watch runs all the time. The stopwatch doesn’t, so it has to be connected and disconnected while the wheels are turning, by the push of a thumb.',
            ],
            table: {
              head: ['What moves', 'When you press start', 'When you press reset'],
              rows: [
                ['The cam', 'Turns a few degrees and holds the levers in their new place', 'Stays where it is'],
                ['The coupling wheel', 'Drops in between the running wheel and the stopwatch wheel', 'Already lifted out'],
                ['The brake', 'Lets go of the stopwatch wheel', 'Holds it until the hammer comes'],
                ['The hammer', 'Is held up, so reset does nothing while it runs', 'Falls on the heart-shaped cams'],
              ],
            },
            after: [
              'Try it on the watch above: press reset while the hand is running. Nothing happens, because the cam blocks it.',
            ],
          },
          {
            heading: 'Six beats a second',
            text: [
              'The balance swings at 21,600 beats an hour, so the stopwatch hand moves in sixths of a second. Omega doesn’t publish how many teeth the wheels have, so the ones under the bridges are worked out for this model: the seconds hand has to go round in exactly a minute and the beat has to come out right.',
            ],
          },
        ],
      },
      learned: [
        'The escapement was drawn first and simulated second, and the simulation jammed. Omega’s ruby pins don’t sit evenly around the wheel, and that turned out to matter: with an even spacing the wheel either locked or ran away. Moved to one side, it runs for as long as you like.',
        'In the first version the hands always ran backwards to zero. A real one takes the shorter way, because the hammer pushes the heart towards whichever side is closer. So a hand at 40 seconds goes forwards.',
        'The bridges and levers were traced from a photo of the open back, on a grid of millimetres. The watch in the photo wasn’t quite in the middle, and 0.2 mm was enough to make wheels miss each other.',
      ],
      skills: [
        'Simulating a co-axial escapement tooth by tooth in Python',
        'Tracing real parts from photos into exact shapes',
        'A chronograph with its cam, levers, hammers and heart-shaped cams',
        'A 3D page with Three.js where the parts answer to buttons, touch and keyboard',
        'A ticking sound made in the browser, in step with the beat',
      ],
      notDone: [
        'Small parts differ from the real ones, and the wheels hidden under the bridges are this model’s own.',
        'You can’t set the time or wind it yet. The crown is there, but it doesn’t turn.',
      ],
    },
  },
  {
    name: 'Rolex GMT-Master II',
    title: 'A Rolex GMT-Master II in 3D that knows three time zones',
    status: 'shipped',
    tier: 'featured',
    summary: 'This one was made for people with a life in two places. Click the ring round, jump the hour hand to another country, then take off the steel back to see what owners never get to see.',
    role: 'Solo project.',
    stack: 'Python and Blender for the model and the film, TypeScript and Three.js for the 3D page',
    links: [],
    video: {
      webm: '/projects/rolex-gmt-master-ii/rolex-gmt-master-ii.webm',
      mp4: '/projects/rolex-gmt-master-ii/rolex-gmt-master-ii.mp4',
      poster: '/projects/rolex-gmt-master-ii/rolex-gmt-master-ii-poster.jpg',
      width: 1280,
      height: 720,
      caption: 'The ring and the hour hand clicking round, every part of the watch, its heartbeat slowed down, the inside that the steel back hides, and the lights off. Modelled from photos and public specifications, and not connected to Rolex.',
    },
    partOf: 'watches',
    page: {
      slug: 'rolex-gmt-master-ii',
      viewer: {
        heading: 'Fly somewhere',
        intro: 'Jump the hour hand to where you’ve landed and click the ring to a third place. The times next to the buttons are read from the watch. “Look closer” takes you to the details that watch people care about.',
        glb: '/projects/rolex-gmt-master-ii/rolex-gmt-master-ii.glb',
        info: '/projects/rolex-gmt-master-ii/rolex-gmt-master-ii.json',
        poster: {
          src: '/projects/rolex-gmt-master-ii/on-a-wrist.jpg',
          width: 1440,
          height: 810,
          alt: 'The GMT-Master II with its blue and black ring on a left wrist, with a white shirt cuff and a dark jacket sleeve.',
        },
        tour: gmtTour,
      },
      details: {
        heading: 'Why people wait years for one',
        steps: [
          {
            heading: 'A tool for pilots',
            text: [
              'In the 1950s jets began to cross the Atlantic faster than people could adjust. Pan Am asked for a watch that shows two times at once, and Rolex added a hand that goes round once a day and a ring with 24 hours on it. That is still the whole idea.',
              'Collectors give the colours nicknames. Blue and black is “Batman”.',
            ],
          },
          {
            heading: 'Reading it',
            text: [
              'Three places, one glance. Only the hour hand and the ring ever need touching.',
            ],
            table: {
              head: ['You want', 'You do', 'You read'],
              rows: [
                ['The time where you are', 'Jump the hour hand when you land', 'The white hands'],
                ['The time at home', 'Nothing', 'The blue hand on the ring, triangle at 12'],
                ['The time in a third place', 'Click the ring by the difference in hours', 'The blue hand on the turned ring'],
              ],
            },
          },
          {
            heading: 'Wheels that add up',
            text: [
              'The seconds hand here moves eight times a second. A hobby watchmaker has photographed the real wheels and counted their teeth, and this model uses those counts. Multiplied together they give exactly one minute, one hour and 28,800 beats, which is a good sign that the counting was right.',
            ],
            table: {
              head: ['Wheel', 'Teeth', 'One full turn'],
              rows: [
                ['Barrel', '98', '7 hours'],
                ['Second wheel', '80', '1 hour'],
                ['Third wheel', '99', '9 minutes'],
                ['Fourth wheel, which carries the seconds hand', '120', '1 minute'],
                ['Escape wheel', '20', '5 seconds'],
              ],
            },
          },
        ],
      },
      learned: [
        'The triangle on the ring first came out as an arrowhead. The ring slopes, the triangle was flat, and half of it had sunk into the ceramic. Every mark now follows the slope.',
        'A click has a feel, and it can be drawn. A ring that just turns and stops looks dead. The spring falls into its notch, goes a little too far and comes back, all within about a seventh of a second.',
        'The date has to follow the hour hand and not the clock. Jump back over midnight and it’s yesterday again, on the real watch and on this one.',
      ],
      skills: [
        'Modelling from photos and measurements, with Python in Blender',
        'Two time displays on one gear train, with a jumping hour hand and a date',
        'Rendering gloss black, ceramic, white gold and a magnifying lens',
        'A 3D page with Three.js where the parts answer to buttons, touch and keyboard',
      ],
      notDone: [
        'Small parts differ from the real ones. Rolex shows little of the inside, so the parts under the dial follow the usual way to build such a watch.',
        'You can’t set the minutes or wind it yet, and the clasp doesn’t open.',
      ],
    },
  },
  // Every number in this entry comes from the Yomu repo, which is private, so there's no
  // code link. The file each number is from is named next to it, from that repo's root.
  {
    name: 'Home-mapping robot',
    title: 'A robot that maps a flat it has never seen, then drives to the room you name',
    status: 'shipped',
    tier: 'featured',
    summary: 'Put this small robot down in a flat it has never seen and it works out the floor plan by itself. Then you name a room and it drives there. In simulation it made all 60 of its test trips without bumping into anything.',
    role: 'Solo project.',
    stack: 'ROS 2 Jazzy, Gazebo Harmonic, slam_toolbox and Nav2, C++ and Python, Docker; the pictures in Blender, the robot viewer in Three.js',
    links: [
      { label: 'Turn the robot in 3D', href: '/projects/home-mapper/robot/index.html' },
      { label: 'Code', href: 'https://github.com/qaim-b/home-mapper' },
    ],
    video: {
      webm: '/projects/home-mapper/home-mapper.webm',
      mp4: '/projects/home-mapper/home-mapper.mp4',
      poster: '/projects/home-mapper/home-mapper-poster.jpg',
      width: 1280,
      height: 720,
      caption: 'One recorded run, sped up. The robot’s path and the map in the corner come from the simulation; the furniture is drawn on top.',
    },
    page: {
      slug: 'home-mapper',
      targets: {
        heading: 'Results',
        intro:
          'Three runs in each flat, with ten trips per run to rooms picked at random. The settings were tuned in these same two flats.',
        table: {
          head: ['Measured over all runs', 'Flat A', 'Flat B'],
          rows: [
            ['Runs that finished mapping', '3 of 3', '3 of 3'],
            ['Floor mapped, average (lowest run)', '86.8% (85.7%)', '90.5% (90.1%)'],
            ['Time to map the flat, average (longest run)', '124 s (144 s)', '140 s (162 s)'],
            ['Distance from a mapped wall cell to the real wall, average', '1.5 cm', '1.3 cm'],
            ['Room trips that arrived', '30 of 30', '30 of 30'],
            ['Path driven against the shortest possible, median', '1.02 times', '1.00 times'],
            ['Contacts with walls or furniture', '0', '0'],
          ],
        },
      },
      learned: [
        'In the first full measurement, one run in flat A ended with the robot stuck between the coffee table and the sofa. It failed all ten room trips and still reported the flat as mapped. Flat A scored 20 out of 30. The gap is 55 cm wide and the robot is 34 cm, so it should have been easy.',
        'The first guesses at the cause were wrong. A finer map alone didn’t fix it, and neither did turning on the spot earlier. The real cause was three small errors adding up: 5 cm map cells, laser noise that makes furniture look up to 3 cm closer, and a path that cut the corner. Together they used up the 10 cm the robot has on each side, and then every move looked like a collision, even backing out.',
        'So a test came first: a script that drives the robot in and out of that gap over and over. Paths now keep to the middle of gaps, and the driving check uses 2.5 cm cells. The explorer can also back out the way it came, and when it can’t move it says “stuck” instead of “done”.',
        'Later stress tests found another false “done”. Twice the robot stopped after ten seconds with one room mapped. It could see floor through a doorway, but the edges it could drive to were so short that it threw them away as noise. Now it follows short edges when a wider one shows behind them, and the next nine runs all mapped the flat.',
        'One of those nine touched the kitchen table. The new rule looked guilty, but a replay of the recording showed the normal rule had picked that spot while the far side of the table was still unknown. Now each goal is checked again as the map grows, and dropped if the walls seen since leave too little room.',
      ],
      skills: [
        'ROS 2 Jazzy: nodes in C++ and Python, launch files, actions, transforms',
        'A frontier explorer written in C++, with its search tested apart from ROS',
        'SLAM with slam_toolbox, and tuning Nav2’s planner, cost maps and path follower',
        'Gazebo worlds generated from short layout files, and a robot described in xacro',
        'Scoring a map against ground truth taken from the simulated world',
        'Repeated runs with fixed seeds, in Docker without a screen',
        '3D modelling in Blender with Python, and a Three.js viewer',
      ],
      goal: [
        'A robot vacuum has this problem on its first day in a new home. Nobody gives it a floor plan. It has to decide where to look next, notice when nothing is left to see, and then use its own map to get around.',
        'Two flats were built for the test, each 70 m² with five rooms and laid out differently, so the explorer isn’t fitted to one floor plan. slam_toolbox makes the map and Nav2 does the path planning and driving; both are open-source ROS 2 packages. The explorer that picks where to go, the two worlds, the wheel errors and the measuring are this project’s own.',
      ],
      details: {
        heading: 'How it works',
        steps: [
          {
            heading: 'Choosing where to look next',
            text: [
              'A frontier is a place where mapped floor meets the unknown. Once a second the explorer takes the newest map, finds every frontier the robot could reach, and groups them. Each group is scored by how far the drive is, with a small bonus for a wide one, and the best goes to Nav2 as the next goal.',
              'Spots the robot can’t reach, or has already tried, go on a list so it doesn’t keep returning to them. When five searches in a row find nothing new, the flat is mapped.',
            ],
            figure: {
              src: '/projects/home-mapper/coverage.webp',
              width: 1500,
              height: 510,
              alt: 'Two line charts, flat A and flat B, with three runs each. Every line climbs to about 80% of the floor in the first 100 seconds and then flattens at about 87% in flat A and 90% in flat B. Runs in flat A end after 104, 124 and 144 seconds, and in flat B after 115, 142 and 162.',
              caption: 'How much of the floor was on the map over time, one line per run.',
            },
            after: [
              'The lines stop near 90%, not 100%. About 5% is a thin strip along the walls that the map draws as wall. In flat A another 1.5 m² lies beside the bed. The way in is a 47 cm gap between bed and desk. The robot is 34 cm wide, but the explorer wants about 25 cm free on each side of its centre, so it counts the gap as closed. In one test run with a tighter setting it got in, but mapping took 332 s and the robot came within 3 mm of the bath sink, so the careful setting stayed.',
            ],
          },
          {
            heading: 'Wheels that lie a little',
            text: [
              'The simulator’s wheels are perfect, which makes mapping too easy. A small node spoils them before the mapping sees them: distances come out 1% too long and turns 2% too large, with random slip on top. Those sizes are assumptions, not measurements from a real robot. The laser has 1 cm of noise.',
            ],
          },
          {
            heading: 'Going to a room',
            text: [
              'After mapping, the robot gets ten trips to rooms picked at random. A trip counts only if Nav2 says it arrived and the simulator agrees that the robot is within 35 cm of the point. The robot’s own opinion isn’t enough.',
            ],
          },
          {
            // home-mapper docs/results/stress.md
            heading: 'Making it harder',
            text: [
              'Then came 27 harder runs with the same settings: a third flat it had never seen, closed and half-open doors, other starting rooms, and wheel errors up to four times as large.',
              'In the first round three runs failed. Two stopped far too early, and in one the robot lost its place. After two fixes, a second round finished all 27 runs, every room trip arrived, and the robot touched nothing.',
            ],
          },
          {
            heading: 'What in the video is recorded, and what is drawn',
            text: [
              'The robot’s path, its turning wheels, the red laser dots, the blue route and the map in the corner are all from one recorded run. The furniture and the robot’s looks are drawn afterwards. In the simulator the flat is plain boxes, and each table and wall in the video stands exactly where its box stood. Walls are cut low so you can see over them.',
            ],
            figure: {
              src: '/projects/home-mapper/robot.webp',
              width: 1400,
              height: 875,
              alt: 'The robot from the front: a low, rounded body in off-white with a dark green top, a laser scanner on top, a camera bar in front, a small Malaysian flag and a visible wheel with metal spokes.',
              caption: 'The robot’s 3D model. The camera is only part of the model for now; mapping uses the laser and the wheels.',
            },
          },
        ],
      },
      notDone: [
        'It has never run on a real robot. Real floors have chair legs, cables, rugs and people, and none of those are in the simulation.',
        'The robot says “done” without mentioning places it saw but couldn’t enter, like the floor beside the bed. It also says it when it has lost its place.',
        'The robot doesn’t recognise rooms. Each room is a point given by hand, and the robot finds its own way there.',
        'With wheel errors four times as large, one early run lost its place. Nothing was changed for that, so it could happen again.',
      ],
    },
  },
  {
    name: 'Arm motion control',
    title: 'Arm motion control: a simulated arm that puts the shopping away',
    status: 'shipped',
    tier: 'featured',
    summary: 'A simulated robot arm takes eight groceries off a kitchen counter and finds each one a place on the shelf, staying within 2 mm of its planned path. The planning and control are written from scratch in C++, with no robotics library doing the hard parts. There’s also a phone page: tap an item and the arm fetches it, tap STOP and it stops.',
    role: 'Solo project.',
    stack: 'C++20 on Linux, Eigen, MuJoCo, Docker; for the server, ZeroMQ and msgpack; the viewer in TypeScript and Three.js, fed live over WebSocket',
    links: [
      { label: 'Open the live 3D viewer', href: 'https://arm-motion-control.vercel.app' },
      { label: 'Code', href: 'https://github.com/qaim-b/arm-motion-control' },
      { label: 'Server code', href: 'https://github.com/qaim-b/robot-control-server' },
    ],
    video: {
      webm: '/projects/arm/arm-motion-control.webm',
      mp4: '/projects/arm/arm-motion-control.mp4',
      poster: '/projects/arm/arm-motion-control-poster.jpg',
      width: 1600,
      height: 900,
      caption: 'A recorded run at twice its real speed. The dashed line is the plan, and the dark line is where the arm actually went.',
      href: 'https://arm-motion-control.vercel.app',
    },
    page: {
      slug: 'arm-motion-control',
      contents: [
        { id: 'results', label: 'Results against the targets', text: 'every check, its target and the measured number' },
        { id: 'learned', label: 'Lessons', text: 'what the failed checks taught, and the skills used' },
        { id: 'goal', label: 'The goal', text: 'the shelf-stocking job and the rules for the code' },
        { id: 'details', label: 'How it came together', text: 'planning, timing and control, one problem at a time' },
        { id: 'robot-server', label: 'Running it as a robot server', text: 'the same arm behind a 1 kHz server with an API and two ways to stop' },
        { id: 'kitchen-helper', label: 'Kitchen helper', text: 'a phone page that fetches an item with a tap and stops the arm with one' },
        { id: 'not-done', label: 'Not done yet', text: 'what the arm still can’t do' },
      ],
      targets: {
        intro:
          'Each part had a target before it was built, and a script that measures it.',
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
        'C++20 and Eigen on Linux, built in Docker with gcc and clang: 149 automated tests for the arm, and ASan, UBSan and ThreadSanitizer runs for the server',
        'Forward and inverse kinematics for the UR5e, analytic and numeric',
        'Collision checking with capsule distance and GJK',
        'Motion planning with RRT-Connect to sets of goals, plus shortcutting',
        'Time-optimal trajectories with TOPP-RA, on a small linear-program solver of its own',
        'Rigid-body dynamics (RNEA, CRBA), checked against MuJoCo',
        'Computed-torque control at 1 kHz, with the gain chosen from a sweep, tracking trajectory samples streamed to a real-time loop',
        'MuJoCo simulation, and a browser viewer in TypeScript and Three.js',
        'A 1 kHz real-time loop: SCHED_FIFO, CPU pinning, locked memory, and a guard that aborts on any heap allocation inside it',
        'Lock-free single-producer, single-consumer ring buffers and a seqlock',
        'Shared memory between processes (shm_open, mmap), laid out like a fieldbus',
        'A ZeroMQ API in msgpack, with safe retries and a BUSY reply instead of blocking, fuzzed with libFuzzer',
        'A safety state machine with a heartbeat watchdog, a controlled stop and an emergency brake',
        'A WebSocket server written from RFC 6455, feeding forward kinematics to the viewer',
        'Prometheus metrics, and a binary log with a replay script',
        'A phone page with large touch targets and one always-visible STOP, timed end to end from the tap to the arm at rest',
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
      extensions: [
        // Every number in this section comes from the robot-control-server repo (public, linked
        // from the project's links). The file each number is from is named next to it, as a path
        // from that repo's root.
        {
          id: 'robot-server',
          heading: 'Running it as a robot server',
          intro: [
            // 19 of 20: docs/results/m5_summary.md ("jobs done": 9 / 10 and 10 / 10).
            'The same planner and controller also run as a server, the way a real robot controller runs. A client sends one job over the network and the simulated UR5e clears the kitchen counter, tracked at 1 kHz with computed torque, while the simulation runs as a separate process on the other end of shared memory. Over ten random kitchens, each run two ways, the whole job finished 19 times out of 20. The one failure came from the server’s own check for late control cycles, on a laptop that isn’t a real-time machine.',
            'A real arm’s controller keeps its loop on time for as long as the robot is on, takes jobs from other programs, and has to stop the arm safely when whatever is on the other end goes quiet. The server is that controller, in its own repo, and it pulls in this project at a fixed commit. One rule came with it: the real-time loop never blocks. No heap allocation, lock, file or socket call, or unbounded work happens inside it, and tests enforce that.',
          ],
          // Recorded 2026-12-17 from the demo stack (docker/compose.yml, profile demo) through the
          // hosted viewer's live mode. The stop time in the clip is from the state stream; the
          // server's own log for that stop says a 36 ms brake from 1.31 rad/s.
          video: {
            webm: '/projects/rcs/robot-control-server.webm',
            mp4: '/projects/rcs/robot-control-server.mp4',
            poster: '/projects/rcs/robot-control-server-poster.jpg',
            width: 1600,
            height: 900,
            caption:
              'A recorded session at twice its real speed. The arm project’s browser viewer is connected live to the server, and each item is sent as a job from the Controller panel on the right. After the arm puts the porridge oats on the shelf, the emergency stop is pressed while the arm is moving back. The stream shows it at rest 40 ms later, and Reset clears the stop. The other five items then go on the shelves. The panel readings and the stop time in the corner come from the server’s state stream.',
          },
          parts: [
            {
              heading: 'The server’s results against its targets',
              text: [
                'Each milestone in the server’s plan had acceptance checks, and each check has a script whose output is saved with the code. Every run so far was on a laptop, in Docker on WSL2, which isn’t a real-time kernel. That is why the last two rows are still open.',
              ],
              table: {
                head: ['Check', 'Target', 'Measured'],
                rows: [
                  // docs/results/m3_summary.md, section 2 (kill the plant)
                  ['Kill the simulator process: the server faults', 'Within 3 cycles, 20 trials', '3 cycles at worst, 20 of 20'],
                  // docs/results/m3_summary.md, section 2 (kill the server)
                  ['Kill the server: the simulator brakes the arm', 'Within 3 cycles, 20 trials', '3 cycles at worst, 20 of 20'],
                  // docs/results/m3_summary.md, section 3 (writer process + reader processes)
                  ['Half-written messages read from shared memory: one writer process, two readers, 100 million messages', 'None', 'None in 110,531,714 reads'],
                  // docs/notes/M2-lock-free.md, "10⁸-operation stress"; docs/results/lockfree/stress_tsan.json
                  ['Lock-free queue and seqlock, 10⁸ operations each under ThreadSanitizer', 'No data race, nothing out of order or torn', 'None found'],
                  // docs/results/m4_fuzz.txt
                  ['Fuzzing the API’s message decoder with libFuzzer, ASan and UBSan', 'No crash', 'None in 717,778 inputs'],
                  // docs/results/m6_fault_injection.md
                  ['Fault-injection tests end in their documented state', 'All of them', '5 of 5'],
                  // docs/results/m7_logger.md, row rate_1khz_disk_cpu_stress
                  ['Binary log at 1 kHz, with the disk and CPUs under stress', 'No records dropped', '0 of 30,000 dropped'],
                  // docs/results/m5_summary.md; docs/notes/M5-job-pipeline.md, "Known gaps"
                  ['Whole kitchen job over the API, 10 random kitchens, each run two ways', 'All done, no late cycles', 'Not met: 19 of 20 done, and every run had late cycles'],
                  // Targets: PLAN.md, M1. Only WSL2 runs exist: docs/results/jitter/summary.md.
                  ['Wake-up latency on a real-time (PREEMPT_RT) kernel', 'Worst under 100 µs, 99.9% under 50 µs', 'Not measured yet'],
                ],
              },
            },
            {
              heading: 'A loop that never waits',
              text: [
                'The control loop has its own thread at 1 kHz, with Linux’s real-time scheduler, a CPU of its own and memory locked in RAM. In debug and test builds, any heap allocation on that thread aborts the process, so the rule against allocating is a test and not a promise.',
                // 7.7 and 105: docs/results/lockfree/queue_compare.md.
                'Commands and trajectory samples reach the loop through a ring buffer with one producer and one consumer, which says “full” at once instead of waiting. The arm’s state goes back out through a seqlock. Against a mutex and std::queue on the same messages, the ring moved 7.7 times as many per second, with a 99th-percentile latency 105 times lower.',
                'The simulated arm steps MuJoCo at 1 kHz in a process of its own. It shares one block of memory with the server, laid out like the cyclic exchange of an industrial fieldbus. If the server dies, the simulator holds a brake, and if the simulator dies, the server faults.',
              ],
            },
            {
              heading: 'An API, and two ways to stop',
              text: [
                // 250 a second: docs/notes/M4-api.md, section 1.
                // The 2⁶⁴ bug: docs/notes/M4-api.md, "Fuzzing". 717,778 inputs: docs/results/m4_fuzz.txt.
                'Clients talk to the server over ZeroMQ, in msgpack, and get the arm’s state 250 times a second. A retry with the same request id is answered from a cache, so a lost reply never runs a job twice, and a full job queue gets BUSY back at once. The fuzzer found one real bug on its first run: a reply holding exactly 2⁶⁴ reached a conversion in the msgpack library that is undefined behaviour. The project’s own encoder now writes every float as a float64.',
                // Seven states, 100 ms heartbeat: docs/notes/M6-safety.md, "What it does".
                // 315 ms vs 314.1 predicted, 93 ms vs 93.4: docs/results/m6_stop_table.md, 100% rows.
                'Every cycle, the controller is in one of seven states, with a unit test for each move between them. If the client’s heartbeat stops for 100 ms while the arm moves, the server makes a controlled stop, slowing each joint so they all stop together. The emergency stop brakes as hard as the torque limit allows and skips every queue, so a full queue can’t delay it. At full speed the controlled stop took 315 ms and the brake 93 ms, both within 1 ms of the predicted time. Those were measured on a simple stand-in arm with no gravity or friction.',
                // 60 a second, about 600 lines: docs/notes/bridge-live-viewer.md, sections 1 and 3.
                'The clip above comes through a bridge process. It streams the arm to this project’s browser viewer over WebSocket 60 times a second and turns the viewer’s buttons into API calls. The emergency stop has a connection of its own, so it never waits behind a job. The WebSocket server is about 600 lines, written in the project from RFC 6455.',
              ],
            },
            {
              heading: 'The kitchen job over the API',
              text: [
                // 81 motions: docs/results/m5_summary.md ("motions per job").
                'A client sends RunJob, and a planner thread plans the whole kitchen with this project’s sequencer. Each of the job’s 81 motions is then timed with TOPP-RA and cut into 1 kHz samples, which the loop plays one per cycle and tracks with the computed-torque controller. The bench runs the same ten random kitchens two ways: each motion prepared only once the last one ends, or the next motions prepared while the arm plays the current one.',
              ],
              table: {
                head: ['', 'Prepared one at a time', 'Prepared ahead'],
                // All rows: docs/results/m5_summary.md, "Per mode".
                rows: [
                  ['Jobs done', '10 of 10', '9 of 10'],
                  ['Items placed', '80 of 80', '77 of 80'],
                  ['Time standing still between motions, per job (median)', '2.15 s', '0 s'],
                  ['Longest single wait', '358 ms', '0 ms'],
                  ['Whole job, first motion to done (median)', '43.27 s', '40.78 s'],
                  ['Command to first motion (median)', '0.54 s', '0.58 s'],
                ],
                caption: 'Ten random kitchens, eight items each, 81 motions per job. Release build on WSL2, which isn’t a real-time kernel.',
              },
              after: [
                // 51 of 81, five in a row: docs/notes/M5-job-pipeline.md, "How we know it works".
                'The failed run ended in a fault after 51 of its 81 motions, when five cycles in a row came late and the safety layer stopped trusting its own timing. That is the check working on a machine that stalls, but it is still a failed job. Preparing ahead also left the time from command to first motion where it was, because both ways plan the whole job before the arm moves.',
              ],
            },
            {
              heading: 'What the server taught',
              text: [
                // 1,834 trips: docs/results/m3_summary.md, "Link health" (plant-lost events, tolerance 1).
                // 100 and 102 cycles: docs/notes/M5-job-pipeline.md, "Stale tolerance 100 on this VM".
                'Several lessons were about the machine rather than the code. WSL2 sometimes stalls for tens of milliseconds. With the check for a dead simulator set to trip after one missed cycle, it tripped 1,834 times in a 60 s run with nothing wrong. Jobs needed a tolerance of 100 cycles on this machine, so a dead simulator now takes up to 102 cycles to notice instead of 3.',
                // 22 to 282 late cycles per job and 57.3 µs: docs/results/m5_summary.md.
                // 34, 90 and 170 in 42 s, wake-ups up to 27 ms late: docs/results/m5_idle_baseline.txt.
                'Before blaming the code for late cycles, measure the machine with nothing running. Every kitchen run had late cycles, 22 to 282 per job. The same processes with no job at all had 34, 90 and 170 in 42 s, from wake-ups up to 27 ms late, while the loop’s own work took at most 57.3 µs at the 99th percentile. The late cycles come from the machine, and a claim of none has to wait for a real-time kernel.',
              ],
            },
            {
              heading: 'What the server can’t do yet',
              text: [
                'Nothing has run on a real-time kernel yet, so the latency targets are unmeasured and the check for no late cycles isn’t met. The stop times come from the stand-in arm and haven’t been measured again on the MuJoCo arm. A stop slows each joint where it is rather than along the planned path. The API can’t yet say whether a job finished, failed or was aborted; that is only in the server’s log. There is no collision detection while the arm moves, and no replanning if an item moves during a job.',
              ],
            },
          ],
        },
        // Every number in this section comes from the arm-motion-control (amc) and
        // robot-control-server (rcs) repos, both private, so there's no code link. The file
        // each number is from is named next to it.
        {
          id: 'kitchen-helper',
          heading: 'Kitchen helper: fetch from the shelf with a tap, stop with a tap',
          intro: [
            // 40 of 40: amc docs/results/kitchen_helper/fetch_summary.txt. 16 of 16:
            // rcs docs/results/kitchen_helper/fetch_e2e_summary.txt. 80.5 ms: amc docs/results/kitchen_helper/phone_stop.json.
            'The kitchen helper is the same arm and the same planner, driven through the robot server above, with a phone page in front for a person at home. The page is mounted on the robot and lists what is on the shelves. Tap Rice and the simulated UR5e fetches it to the counter as a normal job on the server. A big red STOP on the page is always in view.',
            'Every item was fetched 40 times out of 40 in the simulator and 16 out of 16 through the full server. STOP stopped the moving arm in 6 presses out of 6, and the arm was at rest 80.5 ms after the tap at the median.',
          ],
          video: {
            webm: '/projects/kitchen/kitchen_helper.webm',
            mp4: '/projects/kitchen/kitchen_helper.mp4',
            poster: '/projects/kitchen/kitchen_helper_poster.jpg',
            width: 1600,
            height: 900,
            caption:
              'A recorded session at 1.5 times its real speed. Every request and the STOP were pressed on the phone page, shown bottom left. The arm brings the rice and the tea to the counter, then STOP is pressed while it is getting the cereal. The box at the bottom shows the time from the stop to the first streamed state with every joint still.',
          },
          parts: [
            {
              heading: 'The kitchen helper’s results',
              text: ['Measured in the simulator, on one laptop, with the phone page and the server on the same machine.'],
              table: {
                head: ['Check', 'Measured'],
                rows: [
                  // amc docs/results/kitchen_helper/fetch_summary.txt
                  ['Single fetches, 8 items × 5 seeds, simulator', '40 of 40'],
                  // rcs docs/results/kitchen_helper/fetch_e2e_summary.txt
                  ['Fetches through the full robot server', '16 of 16, median job 5.24 s'],
                  ['Tap to first motion', '0.05 to 0.15 s'],
                  // amc docs/results/kitchen_helper/phone_stop.json
                  ['STOP presses that stopped the arm', '6 of 6'],
                  ['STOP tap to the server’s reply', '15.4 ms median, 16.4 ms worst'],
                  ['STOP tap to the phone showing the arm at rest', '80.5 ms median, 94.8 ms worst'],
                ],
              },
            },
            {
              heading: 'How the kitchen helper came together',
              text: [],
              list: [
                'One kitchen file lists eight items, each with its shelf spot, and three handover spots on the counter. The loader checks every entry and reports errors with file and line.',
                'A fetch is a normal job on the robot server, so there was no change to its protocol. When all three handover spots are taken, the next request is refused before the arm moves.',
                'The STOP test found a real bug: an arm holding an item slowly crept under emergency stop, because the simulated drive’s gravity compensation left out the item’s weight. Two of six early trials never came to rest within 10 s. After the fix, all six stopped, and the server and arm test suites passed (406 of 406 and 156 of 156).',
              ],
            },
            {
              heading: 'What the kitchen helper can’t do yet',
              text: [
                'After three fetches the counter is full, and nothing takes items away yet. After a STOP the item stays on the suction cup until the kitchen is restarted. The phone page has no login, so it is only for a closed network. The stop times were measured with everything on one PC, so they include no Wi-Fi delay, and it all runs in simulation, not on a real arm.',
              ],
            },
          ],
        },
      ],
      notDone: [
        'The full run has been done on one seed so far, and the plan asks for ten. The controller is given each item’s true mass instead of estimating it from joint torques. There’s also no contact detection yet, either to let go of an item when it touches the shelf or to stop on an unexpected hit. Those are next.',
      ],
    },
  },
  {
    name: 'Yomu',
    title: 'Yomu: Japanese letters from city hall, explained in plain English',
    status: 'shipped',
    tier: 'featured',
    video: {
      webm: '/projects/yomu/yomu.webm',
      mp4: '/projects/yomu/yomu.mp4',
      poster: '/projects/yomu/yomu-poster.jpg',
      width: 1600,
      height: 900,
      caption: 'Yomu with a Japanese resident tax bill. The reading shown is a sample answer, not a live AI reading.',
    },
    // Not deployed, eval not run: README.md ("Status"), docs/results/eval_PENDING.md.
    summary: 'A letter from city hall is hard enough to read in your own language. Take a photo of a Japanese one and Yomu tells you in plain English what it is, what to do, by when and how much. It works from end to end, but it isn’t online yet, and how well the AI reads real letters still has to be tested.',
    role: 'Solo project.',
    stack: 'Go, Postgres, Next.js, TypeScript, Claude API',
    links: [],
    page: {
      slug: 'yomu',
      targets: {
        intro:
          'Targets for the parts that can be tested without the AI model. How well Yomu reads a letter is still open.',
        table: {
          head: ['Check', 'Target', 'Measured'],
          rows: [
            // docs/results/go-checks-2026-12-16.txt, TestEightWorkersThousandJobs
            ['Job queue: 8 workers, 1,000 jobs', 'Every job runs once, none lost', 'Every job ran once, none lost'],
            // docs/results/go-checks-2026-12-16.txt, TestKilledWorkerJobIsReclaimedAfterLease
            ['A worker process killed with SIGKILL mid-job', 'Its job is claimed again once the lease runs out', 'Claimed again 930 ms after the kill'],
            // docs/results/web_lighthouse.md (30 runs: 3 pages, 2 form factors, 5 runs each)
            ['Lighthouse accessibility, landing and result pages', '90 or more', '100 in all 30 runs'],
            // docs/results/web_lighthouse.md, desktop medians
            ['Lighthouse performance on desktop', '90 or more', 'Medians 95, 99 and 100'],
            // docs/results/web_lighthouse.md, mobile medians
            ['Lighthouse performance on a phone', '90 or more', 'Not met: medians 71, 77 and 83'],
            // docs/results/eval_PENDING.md
            ['Reading accuracy on 33 synthetic letters', 'Measured and saved', 'Not run yet: needs an API key'],
          ],
        },
      },
      learned: [
        // docs/results/web-e2e-2026-12-17.md, "Integration problems found, and what was done".
        'Tests against a mock can pass while the real app is wrong. The web app was built against a mock API that served six sample letters of its own. Against the real backend, the links to one sample led nowhere, because the API had no letter with that id, and some of the page copy described the mock’s letters instead of the real ones. The fix was to make the mock read the API’s own sample data, so both sides test the same letters.',
        // 17 failures, all 429: docs/results/web-e2e-2026-12-17.md, "Run 1: why 17 tests failed".
        'A limit that works can still fail a test run, and point at a real problem on the way. The first full run against the real backend failed 17 tests, and every one was a sign-in link refused by the per-address rate limit. The web app forwards every request to the API, so the API sees one address for everyone, and in production all users would share that one limit. The tests passed with only that limit raised. The shared limit is still open.',
        // 405, 390, 365, 358 and 320 px: docs/notes/frontend-design.md, section 7.
        'Text isn’t the same width on every machine. CI on Linux found a page 405 px wide on a 390 px phone. The header’s links didn’t wrap, and on Windows that row already needed 365 of the 358 px it had; Linux draws the same text a little wider. The links now wrap under the name when they don’t fit, and a test draws every page in a deliberately wide stand-in font at 390 and 320 px and fails if anything runs past the edge.',
      ],
      skills: [
        'Go: an HTTP API and a worker, tested with the race detector against real Postgres',
        'A job queue in Postgres: FOR UPDATE SKIP LOCKED, leases with heartbeats, fencing tokens and retries with backoff',
        'Live status over server-sent events, woken by Postgres LISTEN/NOTIFY',
        'Structured output from Claude with a JSON schema, checked by the server, with one repair',
        'Next.js and TypeScript, with the API client generated from an OpenAPI 3.1 contract',
        'Passwordless sign-in by e-mail link, server-side sessions and rate limits',
        'Playwright end-to-end tests with axe accessibility checks, at phone and desktop widths',
        'Docker Compose for the whole stack, and CI on GitHub Actions',
      ],
      // TODO(owner): timeline (the months you started and finished) and one line on why you picked this project.
      goal: [
        'Letters about tax, pension, health insurance and NHK arrive in Japanese, and missing one can cost money. Yomu is for people living in Japan who can’t read them, such as international students and foreign workers. The aim is a page anyone can try on a sample letter without signing up, then use for their own letters from a phone.',
        // 24 hours: README.md, "Privacy".
        'One person has to be able to run it, so Postgres is the only dependency: it holds the data, the job queue and the uploaded files, which are deleted 24 hours after upload. Every letter in the repository is synthetic, with invented names, addresses and amounts. No real letter is used or stored.',
      ],
      details: {
        heading: 'How it came together',
        steps: [
          {
            heading: 'A job queue in the same database',
            text: [
              // 60 s lease: docs/notes/backend-queue.md, "Leases and heartbeats".
              'An upload doesn’t wait for the model. The API saves the files, the letter and a job in one transaction and answers at once. A worker claims the job with FOR UPDATE SKIP LOCKED, so eight workers take eight different jobs instead of queuing behind one row. Each claim is a 60-second lease that a heartbeat keeps extending. If a worker dies, the lease runs out and another worker picks the job up.',
              'The awkward case is a worker that was only paused. It wakes after someone else has claimed its job again and tries to save its old work. Every claim gets a fresh token and every write after it checks the token, so the stale worker’s writes match nothing. The result is saved in the same transaction that completes the job, so a job that runs twice still leaves one result.',
              // 400 letters, 50.3 letters/s, none failed: docs/results/loadcheck-2026-12-16.md.
              'With the model replaced by an instant stand-in, 400 letters went through the whole stack at 50.3 letters a second, and none failed. That measures the API, the queue and the worker on a shared laptop. The real model would add seconds per letter.',
            ],
          },
          {
            heading: 'Reading the letter',
            text: [
              // Up to 8 terms: README.md, "What it does".
              'The worker sends the pages to Claude in one request with a JSON schema: the kind of letter, the sender, a short summary, the things to do with their deadlines and amounts, how urgent it is, and up to 8 Japanese terms with their readings. The server then checks what a schema can’t, such as dates that exist and payments that have an amount. A bad answer gets one chance to repair itself. After that the job fails and goes back to the queue.',
              // 33 letters: docs/results/eval_PENDING.md.
              'Every test, CI run and demo uses an offline extractor that returns hand-written answers, so nothing depends on reaching the model. It also means nothing yet says how well the model reads. An evaluation set of 33 synthetic letters is ready, with scans, dim scans, photos taken at an angle and one blurred photo that should be refused, along with a scorer for deadlines, amounts and the actions found. It hasn’t been run, because it needs an API key.',
            ],
          },
          {
            heading: 'Keeping a My Number out of storage',
            text: [
              // 12 digits, 13-digit company numbers, 1 in 11: docs/notes/backend-extraction.md, "My Number redaction".
              'A My Number is Japan’s 12-digit personal ID number, and some letters show it. Before anything is stored, every text field is scanned for runs of digits in groups, and a 12-digit stretch is removed if its last digit is the right check digit. Phone numbers and 13-digit company numbers stay. When the model says the letter shows a My Number, the check digit isn’t required, so one misread digit doesn’t let it through.',
              'About 1 in 11 random 12-digit numbers also pass the check, so a payment reference can sometimes be hidden too. For personal data, hiding too much is the safer mistake.',
            ],
          },
          {
            heading: 'The result, drawn as a payment slip',
            text: [
              'The result page looks like a Japanese payment slip, with boxes for what it is, by when, how much and what to do. The deadline sits in date boxes and the amount in digit boxes, and the urgency stamp says what it means in words. The page follows the letter live over server-sent events and falls back to polling. Types for every API call are generated from the OpenAPI file, and CI fails if they fall out of date.',
              // 390 and 1280 px, WCAG 2.2 A and AA: README.md, "The web app".
              'Playwright runs every flow at 390 and 1280 px, with axe checking each page against WCAG 2.2 A and AA. The same suite then ran against the real stack: the Go API and worker, Postgres, and a local mail server catching the sign-in e-mails, with the offline extractor in place of the model.',
            ],
            table: {
              head: ['Run', 'Passed', 'Failed', 'Skipped'],
              // All rows: docs/results/web-e2e-2026-12-17.md, "Results".
              rows: [
                ['Against the mock API', '50', '0', '0'],
                ['Real stack, normal limits', '31', '17', '2'],
                ['Real stack, sign-in link limit raised', '48', '0', '2'],
              ],
              caption: 'Each test runs at both widths. The two skipped tests need a failure that a retry fixes, which only the mock can produce on demand.',
            },
            after: [
              'All 17 failures were sign-in links refused by the rate limit. No test changed between the second and third runs.',
            ],
          },
        ],
      },
      notDone: [
        // docs/results/eval_PENDING.md; deploy/RUNBOOK.md ("prepared, not deployed").
        'Yomu isn’t deployed. The settings for running the API and worker on Fly.io and a runbook are written, but none of it has been tried on a host. The reading evaluation hasn’t been run either: it needs an API key, so there are no numbers for accuracy, speed or cost per letter. The six demo samples show hand-written answers, and the app marks them that way.',
        // Mobile medians 71 to 83: docs/results/web_lighthouse.md.
        'Lighthouse performance on a phone is under the target of 90. Behind the web app’s proxy, every user would share one per-address rate limit until the API is set to trust a forwarded address. The Try again button has been tested only against the mock, not the real API.',
      ],
    },
  },
  {
    // The repository is private and the test copy is behind a login, so there are no links yet.
    // When it opens: add the address here and rewrite the last sentence of `summary` and `notDone`.
    // Facts: README.md, docs/ and evidence/ in the nikaime repository.
    name: 'Nikaime',
    title: 'Nikaime: second-hand Japan, searched in English',
    status: 'shipped',
    tier: 'featured',
    video: {
      webm: '/projects/nikaime/nikaime.webm',
      mp4: '/projects/nikaime/nikaime.mp4',
      poster: '/projects/nikaime/nikaime-poster.jpg',
      width: 1600,
      height: 900,
      caption: 'A search in English, then two phones looking at the same armchair. When one person reserves it, the other phone changes by itself. The items are demo ones.',
    },
    summary: 'Second-hand things in Japan are cheap and well kept, if you can read the listings. On Nikaime you search in English and reserve things straight from their owners. When 200 people reserve the same chair at the same moment, exactly one of them gets it. It isn’t open to the public yet.',
    role: 'Solo project.',
    stack: 'Go, PostgreSQL, React, TypeScript',
    links: [],
    page: {
      slug: 'nikaime',
      targets: {
        heading: 'Results',
        intro: 'Each of these is a test that can be run again. They ran on one laptop, against the real program and a real PostgreSQL.',
        table: {
          head: ['Test', 'Goal', 'Result'],
          rows: [
            // server/tests/races/races_test.go, TestOneWinner: 200 people, 50 rounds, with 4 and with 20 connections.
            ['200 people reserve the same thing at once, 50 times', 'One winner each time', 'One winner, all 50 times'],
            // evidence/M-09-planted-mistakes: held_without_one_guard.
            ['The same, with one of the three guards taken out', 'Still one winner', 'One winner, whichever guard is missing'],
            // evidence/M-02-same-words/result.json.
            ['500 people search the same word at once', 'One call to the shop', 'One call, in all 10 runs'],
            // evidence/M-09-planted-mistakes/result.json.
            ['14 mistakes put into the code on purpose', 'The tests notice each one', '14 of 14'],
            // evidence/M-07-attacks/result.json: 4 noticed, 2 refused, 2 missed.
            ['8 attacks on a running copy', 'Refused, or an alert goes out', '6 of 8. Two slow ones went unnoticed'],
          ],
        },
      },
      learned: [
        // docs/architecture.md, "What happens to a request", step 5; evidence/trial/hosting/README.md, check 12.
        'A program in the cloud can be frozen the moment it has answered. The server used to answer first and save its own counts afterwards. On the laptop that worked. On the first test site every one of those saves failed, because the host stops the program once the answer is out. The saving now happens before the answer.',
        // evidence/M-09-planted-mistakes/how.md.
        'A test that has never failed proves little. So a second set of checks breaks the code on purpose, one mistake at a time, and expects the right test to fail. With all three guards against double booking removed, more than one person did get the same thing, and the test said so.',
        // server/internal/words: bike, trainers, stove.
        'English words change their meaning in Japanese. “Bike” spelled in Japanese letters is バイク, a motorcycle. “Trainers” turns into a sweatshirt and “stove” into a room heater. The word list has to know what people mean when they are shopping.',
      ],
      skills: [
        'Go and PostgreSQL: plain SQL, transactions, locks and rules that the database enforces itself',
        'Race conditions, tested with hundreds of people at the same moment',
        'React and TypeScript, designed for phones first, with API types generated from an OpenAPI file',
        'Sign-in with passkeys instead of passwords',
        'Security: an access test for every API call, encrypted contacts, limits and alerts',
        'Browser tests with Playwright and axe, and CI on GitHub Actions',
        'Hosting on Vercel with a Neon database, within the free plans',
      ],
      goal: [
        'Anyone who moves to Japan needs a desk, a rice cooker and a bike, and has to get rid of them again when they leave. But type “desk” into a Japanese shop and little comes up, because sellers write デスク. Nikaime turns English words into the ones sellers use. The name means “the second time” (二回目).',
        'It replaces an earlier, much smaller marketplace of mine. This one had to hold up like a real product: safe with people’s contact details, honest when something is down, and cheap enough for one person to run on free plans.',
      ],
      details: {
        heading: 'How it works',
        steps: [
          {
            heading: 'One thing for one person',
            text: [
              // docs/architecture.md, "Reservations".
              'Two people must never travel for the same chair. The rule lives in the database, not only in the program. A unique index allows one open reservation for each thing, and a second check runs at every commit and undoes anything that leaves a listing and its reservation in disagreement. The program also locks the listing first, so people who arrive together wait their turn.',
              'If the answer gets lost on a bad connection, the browser asks again with the same random key, and nothing is reserved twice.',
            ],
            figure: {
              src: '/projects/nikaime/nikaime-phones.webp',
              width: 1600,
              height: 1160,
              alt: 'Three phone screens: the home page with a search field and category tiles, a search for “bike” that says it searched in Japanese for 自転車, and a ukulele with its price, condition and a red button to reserve it.',
              caption: 'The home page, a search and one item on a phone. The items are demo ones, with photos from public collections.',
            },
          },
          {
            heading: 'Searching without knowing Japanese',
            text: [
              'The site shows which Japanese words it searched for, and you can change them. Under each item it puts the English words it is sure of, such as “sofa, white, cover”, above the original title. It doesn’t translate whole titles, because a wrong translation is worse than none.',
              // docs/architecture.md, "Shop search".
              'Shop items are asked for at the moment you search and never stored. The shop allows 30 calls a minute for the whole site, so equal searches at the same moment become one call, and the rest wait in line.',
            ],
          },
          {
            heading: 'Seeing what others do',
            text: [
              // docs/architecture.md, "Live updates".
              'Every open page asks every five seconds what has changed. An open connection for each visitor would be faster, but it would use up the free plan in about 180 hours a month. When nobody touches the page for a while, it asks less often and then stops.',
            ],
          },
          {
            heading: 'Keeping people safe',
            text: [
              // docs/security.md: contacts, sign-in, access matrix of 40 operations and nine kinds of caller.
              'There are no passwords to steal. You sign in with your phone’s fingerprint or face, and contact details are encrypted and shown only to the other person once a reservation is accepted. One test makes each of the 40 API calls as nine kinds of people, such as the buyer, a stranger or a suspended account, and checks what each of them may see.',
            ],
          },
        ],
      },
      notDone: [
        // README.md, "What is missing".
        'Nikaime isn’t open yet. A test copy runs behind a login with demo listings, and nobody outside has used it. The search in real shops is written but has only met a pretend shop so far, because it needs an ID from the shop first.',
        'No Japanese reader has checked the word list, and nobody has tried the site on a real iPhone or Android phone. It sends no messages either: to see whether a seller said yes, you have to open the site.',
      ],
    },
  },
  {
    name: 'Pepper teleoperation',
    title: 'Driving Pepper’s arm from a game controller at GVLab',
    status: 'shipped',
    tier: 'featured',
    summary: 'Pepper is a humanoid robot, and this tool lets you move its right arm with a game controller. A slow mode keeps the motion safe when people are close by.',
    role: 'I built it in GVLab, where my research is on human–robot interaction.',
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
    name: 'Turtlebot companion',
    title: 'A Turtlebot3 that reads mood from heart rate and remembers past conversations',
    status: 'shipped',
    tier: 'featured',
    summary: 'People in care homes often go without a good conversation. This small robot reads mood from heart rate, remembers what you talked about last time and talks back.',
    stack: 'Python, Turtlebot3, pulse sensor, Gemini API, speech-to-text and text-to-speech',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/ElderlyTurtlebotCompanions' }],
    // TODO(owner): `role` (solo, or your part in the team), `result` (one measured result),
    // and a 60-second video as a link labelled "Video".
    image: {
      src: '/projects/turtlebot/turtlebot-front.webp',
      alt: 'The Turtlebot3 from the front, with its small screen, lidar on top and a plush toy riding on it.',
      width: 900,
      height: 1600,
    },
    page: {
      slug: 'turtlebot-companion',
      images: [
        {
          src: '/projects/turtlebot/turtlebot-front.webp',
          width: 900,
          height: 1600,
          alt: 'The Turtlebot3 from the front, with its small screen, lidar on top and a plush toy riding on it.',
          caption: 'The robot, with a passenger.',
        },
        {
          src: '/projects/turtlebot/turtlebot-desk.webp',
          width: 900,
          height: 1200,
          alt: 'A laptop and a monitor running ROS 2 nodes next to the Turtlebot3 in the lab.',
          caption: 'First ROS 2 messages between the laptop and the robot.',
        },
      ],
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
    name: 'The Empty Room Test',
    // Kept as a smaller project: the guide asks for three or four main ones.
    // To make it a main project again, set tier: 'featured' and add a `page`.
    title: 'The Empty Room Test: how wrong can an occupancy model be before a timetable wins?',
    status: 'shipped',
    tier: 'smaller',
    summary: 'A model guesses whether a room is empty. How wrong can it be before a simple timetable does the job better? I presented the answer as a poster at MJVC2026 in Hiroshima.',
    stack: 'Python, scikit-learn',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/lightedup-rooms' }],
  },
  {
    name: 'Speech emotion recognition',
    status: 'shipped',
    tier: 'smaller',
    summary: 'A PyTorch model that tells eight emotions apart from the sound of a voice, with 84% test accuracy on a public dataset.',
    links: [{ label: 'Code', href: 'https://github.com/qaim-b/SpeechEmo_Recognition_System' }],
  },
  {
    name: 'Green Pulse',
    status: 'shipped',
    tier: 'smaller',
    summary: 'Estimates a building’s CO₂ emissions from its design, using a Random Forest model.',
    links: [
      { label: 'Code', href: 'https://github.com/qaim-b/the-green-pulse' },
      { label: 'demo', href: 'https://the-green-pulse-project.streamlit.app/' },
    ],
  },
  // Building now.
  {
    // The site calls itself "JAN | Japan Alumni Network". The facts and numbers are the
    // ones in the JAPI product and solutions engineer entry under `experience` below.
    name: 'JAN',
    status: 'in-progress',
    tier: 'featured',
    summary: 'JAPI’s career platform for international students in Japan. I was its only developer, from the database to the deployment, and now I help decide where it goes next.',
    links: [{ label: 'ja-network.com', href: 'https://ja-network.com/' }],
  },
  {
    name: 'Listen Popup',
    title: 'Listen Popup: live call captions that never leave your computer',
    status: 'in-progress',
    tier: 'featured',
    summary: 'Live captions for both sides of a call, without your conversation leaving your computer. No account and no cloud. It’s out for Windows and Mac, and meeting notes come next.',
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
          'Puts the time on each turn, and takes a list of the names to expect.',
          'One key copies the conversation as Them and Me lines.',
          'Checks the speech model against a fixed checksum when it downloads.',
          'Released for Windows 10/11 and Apple-silicon Macs.',
        ],
      },
    },
  },
  // Building now, under "Next": planned, not started.
  {
    name: 'Two more watches',
    status: 'planned',
    tier: 'featured',
    summary: 'One you can see through, and one that knows the calendar.',
    links: [],
  },
  {
    // TODO(owner): name the first game once it's chosen.
    name: 'A robot that learns your game',
    status: 'planned',
    tier: 'featured',
    summary: 'It reads the rules, then plays you.',
    links: [],
  },
  {
    name: 'A bridge-checking drone',
    status: 'planned',
    tier: 'featured',
    summary: 'It finds and measures cracks.',
    links: [],
  },
  {
    name: 'A robot dog that hikes',
    status: 'planned',
    tier: 'featured',
    summary: 'It learns to walk trails it has never seen.',
    links: [],
  },
];

/** Committees and volunteer work, newest first. */
export const extracurricular: ExperienceEntry[] = [
  {
    period: '2026',
    logo: 'mjvc',
    title: 'IT committee and poster presenter, Malaysia-Japan Visionaries Conference 2026 (MJVC2026)',
    description: [
      'A conference that brings together researchers, students and companies from Malaysia and Japan, held in Hiroshima in 2026. I was on the IT committee and presented a poster on the Empty Room Test. ',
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
  {
    period: 'Oct 2023 – Feb 2025',
    logo: 'umgb',
    title: 'Founder and president, UMGB XI Football Team, Universiti Malaya',
    description: [
      'I started a football team for exchange and international students. It grew to more than 150 players from over 30 countries, won the Trivela League and came third in the KL Social League. I also designed and sold the jerseys, ran the budget with our treasurer and got funding from the university.',
    ],
    images: [
      {
        src: '/experience/umgb-futsal.webp',
        width: 1206,
        height: 1204,
        alt: 'Collage of a UMGB XI futsal session: players in orange bibs on an indoor pitch, and a team photo of about thirty players.',
        caption: 'A futsal session at Sports Barn, Petaling Jaya, September 2023.',
      },
      {
        src: '/experience/umgb-jersey.webp',
        width: 1080,
        height: 590,
        alt: 'Front and back of the black and pink team jersey.',
        caption: 'The jersey design, front and back.',
      },
    ],
  },
];

/** Current roles first, then past roles, newest first. */
export const experience: ExperienceEntry[] = [
  // TODO(owner): add a line
  {
    period: 'Oct 2026 – now',
    logo: 'japi',
    title: 'Digital strategy consultant, JAPI',
    description: ['Same company, new role. I built the product first, and now I work on where it goes next.'],
  },
  {
    period: 'Oct 2026 – now',
    logo: 'oki',
    title: 'Student consultant, Oki Electric',
    description: [
      'A group of seven, working for OKI’s R&D team. We simulated city traffic on a 2040-class network, and responses quicker than 5G’s made no difference.',
    ],
  },
  // TODO(owner): add a line
  {
    period: 'Jun 2026 – now',
    logo: 'msa',
    title: 'Brand strategy ambassador, MEXT Scholars Association',
    // TODO(owner): numbers, e.g. members, events, people helped.
    description: [
      'Ambassador for the MEXT scholarship in the Tokyo area. I work on the association’s brand strategy and help scholars and the community here.',
    ],
  },
  {
    period: 'Mar 2026 – now',
    logo: 'longevity',
    title: 'Sustainability analyst (data and engineering), Longevity Partners',
    description: [
      'I’ve built data pipelines, benchmarking models and dashboards for global real estate portfolios, including those of Goldman Sachs, Aberdeen and PAG. I also automated reporting and the quality checks on large asset datasets.',
    ],
  },
  {
    period: 'Oct 2025 – now',
    logo: 'utokyo',
    title: 'Graduate research assistant (robotics), GVLab, University of Tokyo',
    description: [
      'My research is on human–robot interaction. In the lab I built ',
      { text: 'Pepper teleoperation', href: '/projects/pepper-teleoperation' },
      '; my own projects are ',
      { text: 'robot mapping (SLAM)', href: '/projects/home-mapper' },
      ', ',
      { text: 'motion control', href: '/projects/arm-motion-control' },
      ' and a ',
      { text: 'card-playing robot', href: '/projects/card-table-robot' },
      '.',
    ],
  },
  {
    period: 'Mar – Oct 2026',
    logo: 'japi',
    title: 'Product and solutions engineer, JAPI',
    description: [
      'I was the only developer on ',
      { text: 'JAPI’s career platform', href: 'https://ja-network.com/' },
      ' for international students in Japan, so everything from the backend to the deployment was mine to get right.',
    ],
  },
  {
    period: 'Apr – Jun 2025',
    logo: '180dc',
    title: 'Associate consultant, 180 Degrees Consulting',
    description: [
      'I handled the data and engineering side of client projects: taking a vague problem, breaking it into parts we could measure, and testing our assumptions before we recommended anything. The work supported a JPY 15M pipeline.',
    ],
  },
  {
    period: 'Feb – Aug 2025',
    logo: 'shibaura',
    title: 'Research intern, DOLY Lab, Shibaura Institute of Technology',
    description: [
      'I worked on emotion-aware robots, using ROS2 on Linux. My part was the sensor processing and ML inference, where I cut latency from over 200 ms to under 50 ms. The code is under NDA, so I can talk about it but not share it.',
    ],
  },
  // TODO(owner): add a line
  {
    period: 'Jul – Sep 2024',
    logo: 'um',
    title: 'Data analyst, Universiti Malaya',
  },
  // TODO(owner): add a line
  {
    period: 'Apr – Jul 2024',
    logo: 'edu360',
    title: 'Robotics tutor, EDU360 Academy',
  },
  // TODO(owner): add a line
  {
    period: 'Sep – Nov 2023',
    logo: 'cempaka',
    title: 'Software engineer, Cempaka Schools',
  },
  {
    period: 'Jul – Aug 2023',
    logo: 'sony',
    title: 'Intern, Sony',
    description: [
      'Product and data analysis for Xperia. I looked for patterns in product and user data, turned them into recommendations and presented them to a non-technical audience.',
    ],
  },
];

export const education: DatedEntry[] = [
  {
    period: '2025 – 2027',
    logo: 'utokyo',
    title: 'Master’s, Mechanical Engineering, University of Tokyo',
    // topuniversities.com, 2027 edition, published 18 June 2026
    description:
      'GVLab, MEXT scholar. University ranked no. 1 in Japan, 39th in the world (QS 2027).',
  },
  {
    period: '2021 – 2025',
    logo: 'um',
    title: 'Bachelor of Software Engineering (Honours), Universiti Malaya',
    // um.edu.my news, June 2026
    description: 'University ranked no. 1 in Malaysia, 56th in the world (QS 2027).',
  },
];

/** Empty until the details are confirmed. The section heading adds "and papers" once one is here. */
export const papers: Paper[] = [];

export const skills: SkillArea[] = [
  {
    area: 'Robotics',
    text: [
      'ROS2 and Linux, human–robot interaction (the ',
      { text: 'companion robot', href: '/projects/turtlebot-companion' },
      ', ',
      { text: 'Pepper', href: '/projects/pepper-teleoperation' },
      '), sensor processing. Learning now, through the ',
      { text: 'arm project', href: '/projects/arm-motion-control' },
      ' and its ',
      { text: 'robot server', href: '/projects/arm-motion-control#robot-server' },
      ': C++, motion planning and real-time control.',
    ],
  },
  {
    area: 'Software',
    text: [
      'TypeScript and JavaScript, Go, Flutter, Python back ends with FastAPI, ',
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
    text: ['Docker, cloud deploys on Vercel and Streamlit Cloud. Automated tests and CI with GitHub Actions.'],
  },
];
