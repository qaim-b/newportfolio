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
  /** The first line under the name: what kind of work, in one sentence. */
  lead: string;
  bio: string[];
  portrait: Portrait;
  /** Email, GitHub and LinkedIn, in display order. */
  contact: Link[];
}

export interface Site {
  url: string;
  title: string;
  description: string;
  /** Shown in the footer, e.g. "December 2026". */
  lastUpdated: string;
  nav: Link[];
}

export interface NewsItem {
  /** e.g. "Oct 2025". Items without a confirmed date stay out of the list. */
  date: string;
  text: RichText;
}

/**
 * `in-progress` projects are listed under "Building now".
 * Change to `shipped` (and add links) to move one up into Projects.
 */
export type ProjectStatus = 'in-progress' | 'shipped';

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

/** One measured result with a short label, e.g. "Collision check". */
export interface LabelledResult {
  label: string;
  text: string;
}

export interface Project {
  /** Short name, used as a run-in heading ("Listen Popup."). */
  name: string;
  /** Headline used when the project is shown in full. Falls back to `name`. */
  title?: string;
  status: ProjectStatus;
  /** `featured`: full entry with its own heading. `smaller`: one line under "Smaller projects". */
  tier: 'featured' | 'smaller';
  summary: string;
  stack?: string;
  /** Code, demo, download, video, paper. Leave empty while the repo is private. */
  links: Link[];
  /** Your own photo or screenshot. Without one, the entry is text only. */
  image?: ProjectImage;
  /** A demo clip, shown full width above the project's text. Takes the place of `image`. */
  video?: ProjectVideo;
  /** Rendered as "My part: …". */
  role?: string;
  /**
   * One result is rendered as "Result: …". Several, each with a label, are
   * listed under the entry. Name the metric and the dataset.
   */
  result?: string | LabelledResult[];
  /** Rendered as "Users: …". */
  users?: string;
  /** Rendered as "Paper: …", e.g. "Title, MJAA 2026". */
  paper?: string;
}

export interface DatedEntry {
  period: string;
  title: string;
  description?: string;
}

/** A role under Experience: "Role, organisation" as the title. Parts of the description may be links. */
export interface ExperienceEntry {
  period: string;
  title: string;
  description?: RichText;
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
