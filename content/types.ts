import type { WatchStop } from '@/components/watchScene';
/**
 * Types for everything the page says. Components only read these shapes;
 * the words themselves live in `content/site.ts`.
 */

/** A run of text, optionally a link. Used where a sentence carries a link. */
export type Inline = string | { text: string; href: string };
export type RichText = Inline[];

export interface Link {
  label: string;
  href: string;
}

export interface Portrait {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface Profile {
  name: string;
  /** Two short paragraphs. Parts may be links. */
  bio: RichText[];
  /** Shown one at a time, the next fading in every 30 seconds. The first loads first. */
  portraits: Portrait[];
  /** Email, GitHub and LinkedIn, in display order. */
  contact: Link[];
}

export interface Site {
  url: string;
  /** The site's name. Project pages are titled "<project> | <title>". */
  title: string;
  description: string;
  nav: Link[];
}

export interface NewsItem {
  /** e.g. "Oct 2025". Items without a confirmed date stay out of the list. */
  date: string;
  text: RichText;
}

/**
 * Where a project is listed:
 * - `shipped`: under Projects.
 * - `in-progress`: under "Building now", with its links. Released projects
 *   that are still being improved count as in progress too.
 * - `planned`: under "Next" in "Building now". Not started, so no links or page.
 */
export type ProjectStatus = 'shipped' | 'in-progress' | 'planned';

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * A short, silent, looping clip of the project. It plays on its own while on
 * screen; with reduced motion it shows the poster and the player controls.
 */
export interface ProjectVideo {
  /** VP9 WebM, tried first. */
  webm: string;
  /** H.264 MP4, for browsers without VP9. */
  mp4: string;
  /** A still from the clip, shown before it plays. */
  poster: string;
  width: number;
  height: number;
  /** What the clip shows, in words. Shown under it as the caption. */
  caption: string;
  /** Where clicking the clip goes, e.g. the live demo. */
  href?: string;
}

/**
 * A short label drawn on a figure, with a thin line to the thing it names.
 * `x` and `y` are the point being labelled, in percent of the picture's
 * width and height. The text sits `lead` percent to the `side` of it.
 */
export interface FigureLabel {
  text: string;
  x: number;
  y: number;
  side: 'left' | 'right';
  lead: number;
}

/** A picture on a project page: a screenshot, photo or plot. */
export interface Figure {
  src: string;
  width: number;
  height: number;
  /** Everything a reader needs from the picture, labels included. */
  alt: string;
  /** What the picture shows and why it is there. Shown under it. */
  caption: string;
  labels?: FigureLabel[];
}

/** A small table of numbers. The first cell of each row is its heading. */
export interface DataTable {
  head: string[];
  rows: string[][];
  caption?: string;
}

/** One part of the story under a project's process heading. */
export interface ProjectStep {
  heading: string;
  /** Paragraphs before the list, figure or table. */
  text: string[];
  /** Bullets after the paragraphs. */
  list?: string[];
  figure?: Figure;
  table?: DataTable;
  /** Paragraphs after the figure or table. */
  after?: string[];
}

/**
 * A later part of the same project that has its own clip, results and story,
 * e.g. the arm project run as a real-time server. Each one is a section after
 * the details, at `#<id>`, with each part under its own subheading.
 */
export interface ProjectExtension {
  /** The section's anchor, so other pages can link straight to it. */
  id: string;
  heading: string;
  /** What this part is and how well it works, before the clip. */
  intro: string[];
  video?: ProjectVideo;
  /** Results, how it works, lessons, limits: each a heading with text and an optional table. */
  parts: ProjectStep[];
}

export interface WatchTourStop extends WatchStop {
  heading: string;
  /** Two or three sentences: what the reader sees, and why it matters. */
  text: string;
}

/** One card of a line-up, for a page that gathers other project pages. */
export interface LineupItem {
  /** The page it opens. */
  slug: string;
  name: string;
  /** Who it suits, in a few words. */
  suits: string;
  /** The case for it, in two or three sentences. */
  pitch: string;
  /** The first thing to do on its page. */
  tryFirst: string;
  image: ProjectImage;
}

/**
 * A project's own page, at /projects/<slug>. Sections follow the MIT
 * Communication Lab's portfolio guide, top to bottom: the outcome (the
 * project's `summary`, role and results), what you learned and the skills
 * used, the goal, then the technical details. Sections left out don't show.
 */
export interface ProjectPage {
  slug: string;
  /**
   * Photos shown side by side under the title, in place of the entry's
   * `image`. For projects without a clip.
   */
  images?: Figure[];
  /**
   * For a page that gathers others: a card for each, right after the clip.
   * Those projects name this page in `partOf`. On such a page the details
   * come before the lessons.
   */
  lineup?: {
    heading: string;
    intro: string;
    items: LineupItem[];
    /** On each gathered page, the heading over the links to the others. */
    others: string;
  };
  /** A 3D model the reader can turn and take apart, shown before the lessons. */
  viewer?: {
    heading: string;
    intro: string;
    /** The .glb model and the .json that says how its parts move. */
    glb: string;
    info: string;
    /** A still, shown until the reader opens the model. */
    poster: ProjectImage;
    /** A tour of the details, one close-up at a time. */
    tour?: WatchTourStop[];
  };
  /** Results against the targets set at the start. */
  targets?: {
    /** For projects without targets, e.g. "Results". */
    heading?: string;
    intro: string;
    table: DataTable;
  };
  /** What the project taught you, a few short paragraphs. */
  learned?: string[];
  /** Skills applied, one per bullet. */
  skills: string[];
  /** The objective, why it matters, who it helps, and constraints such as team size and timeline. */
  goal?: string[];
  /** How it works or how it came together: a list, a run of steps, or both. */
  details?: {
    heading: string;
    intro?: string[];
    list?: string[];
    steps?: ProjectStep[];
  };
  /**
   * A short list near the top of the page, linking to its sections by anchor.
   * Each line is the section's name and a few words on what it holds. For
   * pages long enough to need it, such as one with `extensions`.
   */
  contents?: { id: string; label: string; text: string }[];
  /** Later parts of the project with their own clip and results, shown in order after the details. */
  extensions?: ProjectExtension[];
  /** What isn't done yet, or what didn't work. */
  notDone?: string[];
}

export interface Project {
  /** Short name, used as a run-in heading ("Listen Popup."). */
  name: string;
  /** Headline used when the project is shown in full. Falls back to `name`. */
  title?: string;
  status: ProjectStatus;
  /** `featured`: full entry with its own heading. `smaller`: one line under "Smaller projects". */
  tier: 'featured' | 'smaller';
  /**
   * The outcome: what it is, how well it works, and your part. Shown on the
   * home page and as the first paragraph of the project's page.
   */
  summary: string;
  stack?: string;
  /** Code, demo, download, video, paper. Leave empty while the repo is private. */
  links: Link[];
  /** Your own photo or screenshot. Without one, the entry is text only. */
  image?: ProjectImage;
  /** A demo clip, shown full width above the project's text. Takes the place of `image`. */
  video?: ProjectVideo;
  /** Your role, rendered as written, e.g. "Solo project." */
  role?: string;
  /** Rendered as "Result: …". Name the metric and the dataset. */
  result?: string;
  /** Rendered as "Users: …". */
  users?: string;
  /** Rendered as "Paper: …", e.g. "Title, MJAA 2026". */
  paper?: string;
  /**
   * The slug of the page that gathers this project with others. It keeps its
   * own page, but the home page and the lists of projects show only the
   * gathering one.
   */
  partOf?: string;
  /** The project's own page. Projects with one link to it from the home page. Not for `planned` ones. */
  page?: ProjectPage;
}

/** File name in public/logos, without .webp. Trademarks of their owners, shown only to name the place. */
export type LogoName =
  | '180dc'
  | 'cempaka'
  | 'edu360'
  | 'japi'
  | 'longevity'
  | 'mjvc'
  | 'msa'
  | 'oki'
  | 'shibaura'
  | 'sony'
  | 'um'
  | 'umgb'
  | 'utokyo';

export interface DatedEntry {
  logo?: LogoName;
  period: string;
  title: string;
  description?: string;
}

/** A role under Experience: "Role, organisation" as the title. Parts of the description may be links. */
export interface ExperienceEntry {
  logo?: LogoName;
  period: string;
  title: string;
  description?: RichText;
  /** One or two photos or figures, shown side by side under the text. */
  images?: Figure[];
}

export interface Paper {
  year: string;
  title: string;
  authors: string;
  venue: string;
  /** Talks, posters or awards. */
  notes?: string;
  href?: string;
}

export interface SkillArea {
  area: string;
  text: RichText;
}
