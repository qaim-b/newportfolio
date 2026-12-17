# Personal Portfolio Website

Qaim Baaden's homepage: a single, text-first page with a portrait, short bio,
news, projects, work in progress, experience, education and skills.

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

- **Projects**: each has a `status`. `in-progress` projects appear under
  Building now; set `status: 'shipped'` and add `links` to move one up into
  Projects. `tier` chooses a full entry (`featured`) or a one-liner (`smaller`).
- **Project facts**: `role`, `result`, `users` and `paper` render as
  "My part: …", "Result: …", "Users: …" and "Paper: …" once filled in.
  For several results, give `result` a list of `{ label, text }`; they are
  listed under the entry like the Skills list.
- **Project photos**: put the file in `public/images/` and set `image` on the
  project. Without one, the entry is text only.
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
content/
  site.ts              # All page content
  types.ts             # Content types
components/
  Intro.tsx            # Portrait, name, bio, contact links
  News.tsx, Projects.tsx, BuildingNow.tsx,
  Experience.tsx, Education.tsx, Skills.tsx
  ProjectVideo.tsx     # Demo clip: plays on screen, respects reduced motion
  Section.tsx, DatedList.tsx, ProjectLinks.tsx, Rich.tsx   # Shared pieces
  SiteHeader.tsx, SiteFooter.tsx
public/
  images/portrait.jpg  # Portrait
  projects/arm/        # Arm project clip (WebM, MP4) and poster
```

## Deployment

Vercel builds and deploys `main` automatically.

## License

MIT
