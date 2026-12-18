# Personal Portfolio Website

Qaim Baaden's homepage: a text-first page with a portrait, short bio, news,
projects, work in progress, experience, education and skills. Each main
project also has its own page at `/projects/<slug>`.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Font**: Libre Franklin, loaded with `next/font/google`

## Getting Started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start          # http://localhost:3000
npm run lint
```

## Updating the content

Everything the page says is in `content/site.ts`; the shapes are in
`content/types.ts`. Components only render it.

- **Projects**: each has a `status`. `shipped` projects appear under
  Projects, in the order they are listed. `in-progress` ones (released ones
  still being improved included) appear under Building now with their links,
  and `planned` ones under "Next" there, with no links or page. `tier` chooses
  a full entry (`featured`) or a one-liner (`smaller`) under Projects.
- **Project facts**: `role` is shown as written (for example "Solo
  project."). `users`, `result` and `paper` follow it as "Users: …",
  "Result: …" and "Paper: …" once filled in.
- **Project pages**: a shipped or in-progress project with a `page` gets its
  own page at `/projects/<page.slug>`, and its entry on the home page links
  there. The
  page shows, in order: the summary and facts, the video or photo, a table of
  targets against measured results (`targets`), what the project taught you
  (`learned`), the skills used (`skills`), the goal (`goal`), how it was
  done (`details`, as a bullet `list` or as `steps`), later parts of the
  project with their own clip and results (`extensions`, each shown as a
  section at `#<id>`), and what is not done yet (`notDone`). A long page can
  set `contents`: an "On this page" list under the summary that links to its
  sections by anchor, one line each. Leave out any part you don't have; only
  `slug` and `skills` are required.
- **Old links**: the robot control server and the kitchen helper are now
  the `#robot-server` and `#kitchen-helper` sections of the arm project's
  page. `next.config.js` redirects `/projects/robot-control-server` and
  `/projects/kitchen-helper` there permanently.
- **Figures and tables**: a step can carry a `figure` (an image in
  `public/projects/<name>/` with `alt` and `caption`) or a `table` (`head`,
  `rows`, optional `caption`). Figure `labels` put short call-outs on the
  image: `x` and `y` are percentages of the image size, `side` says which way
  the text sits from that point, and `lead` is the length of the line in
  percent of the image width. Labels are hidden on phones, so the caption
  has to make sense without them. Clicking a figure opens the full-size image.
- **Project photos**: put the file in `public/images/` and set `image` on the
  project. Without one, the entry is text only. On the project's own page,
  `page.images` (one or two figures with `alt` and `caption`) shows side by
  side in its place.
- **Project videos**: put a VP9 WebM, an H.264 MP4 and a poster still in
  `public/projects/<name>/` and set `video` on the project. The clip runs
  across the page under the title, plays muted and looping while on screen,
  and pauses when scrolled away; with reduced motion it shows the poster and
  the player controls instead. Keep the MP4 under about 4 MB.
- **Papers**: add to `papers`; the section heading becomes
  "Education and papers" automatically.
- The comment at the top of `content/site.ts` lists facts still to fill in.

The favicon, Apple touch icon and social card are static files in `app/`
(`favicon.ico`, `apple-icon.png`, `opengraph-image.jpg`). The social card shows
the portrait and the first line of the bio, so regenerate it if that line
changes.

## Project Structure

```
app/
  layout.tsx           # Font, metadata, header and footer
  page.tsx             # Section order
  globals.css          # Base styles: links, focus ring, reduced motion
  projects/[slug]/page.tsx   # One page per project with a `page` field
content/
  site.ts              # All page content
  types.ts             # Content types
components/
  Intro.tsx            # Portrait, name, bio, contact links
  News.tsx, Projects.tsx, BuildingNow.tsx,
  Experience.tsx, Education.tsx, Skills.tsx
  ProjectVideo.tsx     # Demo clip: plays on screen, respects reduced motion
  ProjectFigure.tsx    # Image with caption and optional call-out labels
  ProjectTable.tsx     # Results table; rows stack on phones
  Section.tsx, DatedList.tsx, ProjectLinks.tsx, Rich.tsx   # Shared pieces
  SiteHeader.tsx, SiteFooter.tsx
lib/
  projects.ts          # Which projects have pages, their paths, the facts line
public/
  images/portrait-*.jpg  # Intro photos, rotating every 30 s
  projects/arm/        # Arm project clip (WebM, MP4), poster and page figures
  projects/rcs/        # Clip of the arm project run as a robot server
  projects/kitchen/    # Clip of the kitchen helper, a section of the arm project's page
```

## Deployment

Vercel builds and deploys `main` automatically.

## License

MIT
