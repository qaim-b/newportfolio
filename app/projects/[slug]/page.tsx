import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import EntryPictures from '@/components/EntryPictures';
import Lineup from '@/components/Lineup';
import ProjectFigure from '@/components/ProjectFigure';
import ProjectLinks from '@/components/ProjectLinks';
import ProjectTable from '@/components/ProjectTable';
import ProjectVideo from '@/components/ProjectVideo';
import Section from '@/components/Section';
import WatchViewer from '@/components/WatchViewer';
import { site } from '@/content/site';
import type { ProjectStep } from '@/content/types';
import { factLine, findProject, gathering, isListed, projectPath, projectsWithPages } from '@/lib/projects';

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsWithPages().map((p) => ({ slug: p.page.slug }));
}

/** The first sentence of the summary, for search results and link previews. */
function firstSentence(text: string) {
  const end = text.search(/\.\s/);
  return end === -1 ? text : text.slice(0, end + 1);
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = findProject(params.slug);
  if (!project) return {};
  const title = project.name;
  const description = firstSentence(project.summary);
  const url = projectPath(project);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: site.title,
      title: `${title} | ${site.title}`,
      description,
      locale: 'en_US',
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${site.title}`, description },
  };
}

function Paragraphs({ text }: { text: string[] }) {
  return (
    <>
      {text.map((paragraph) => (
        <p key={paragraph.slice(0, 32)}>{paragraph}</p>
      ))}
    </>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** One part of the process: its heading and text, then its figure or table across the page. */
function Step({ step }: { step: ProjectStep }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex max-w-measure flex-col gap-3">
        <h3 className="font-display text-[21px] font-bold leading-[1.35] text-navy">{step.heading}</h3>
        <Paragraphs text={step.text} />
        {step.list ? <Bullets items={step.list} /> : null}
      </div>
      {step.figure ? <ProjectFigure figure={step.figure} /> : null}
      {step.table ? <ProjectTable table={step.table} /> : null}
      {step.after ? (
        <div className="flex max-w-measure flex-col gap-3">
          <Paragraphs text={step.after} />
        </div>
      ) : null}
    </div>
  );
}

/**
 * One project per page, laid out as the MIT Communication Lab's portfolio
 * guide asks: title, outcome and role first, then results, what was learned,
 * the goal, and the technical details last for the readers who want them.
 */
export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = findProject(params.slug);
  if (!project) notFound();
  const { page } = project;
  const clip = project.video;
  const facts = factLine(project);
  const group = gathering(project);
  const others = projectsWithPages().filter((p) => p !== project && p !== group?.page && isListed(p));
  // The home-page section the project is listed in.
  const listedIn =
    project.status === 'shipped'
      ? { label: 'Projects', href: '/#projects' }
      : { label: 'Building now', href: '/#building-now' };

  const details = page.details ? (
    <Section id="details" title={page.details.heading}>
      <div className="flex flex-col gap-12">
        {page.details.intro || page.details.list ? (
          <div className="flex max-w-measure flex-col gap-4">
            {page.details.intro ? <Paragraphs text={page.details.intro} /> : null}
            {page.details.list ? <Bullets items={page.details.list} /> : null}
          </div>
        ) : null}
        {page.details.steps?.map((step) => <Step key={step.heading} step={step} />)}
      </div>
    </Section>
  ) : null;

  return (
    <article>
      <header className="flex flex-col gap-5 pb-10 pt-4">
        <p className="text-[15px] text-muted">
          <a href="/">{site.title}</a>
          {' / '}
          <a href={listedIn.href}>{listedIn.label}</a>
          {group ? (
            <>
              {' / '}
              <a href={projectPath(group.page)}>{group.page.name}</a>
            </>
          ) : null}
        </p>
        <h1 className="max-w-[860px] font-display text-[clamp(28px,3.6vw,38px)] font-bold leading-[1.18] tracking-[-0.015em] text-navy">
          {project.title ?? project.name}
        </h1>
        <div className="flex max-w-measure flex-col gap-3">
          <p className="text-[17px] leading-[1.6] text-navy sm:text-[18px]">{project.summary}</p>
          {project.stack ? <p className="text-[15px] text-muted">{project.stack}</p> : null}
          {facts ? <p className="text-[15px]">{facts}</p> : null}
          {project.links.length > 0 ? <ProjectLinks links={project.links} project={project.name} /> : null}
        </div>
        {page.contents ? (
          <nav aria-labelledby="contents-heading" className="flex max-w-measure flex-col gap-2 pt-2">
            <h2 id="contents-heading" className="text-[17px] font-semibold leading-[1.4] text-navy">
              On this page
            </h2>
            <ul role="list" className="flex flex-col gap-1.5 text-[15px]">
              {page.contents.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`}>{item.label}</a>
                  <span className="text-muted">: {item.text}</span>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>

      {clip ? (
        <div className="pb-12">
          <ProjectVideo video={clip} />
        </div>
      ) : page.images?.length ? (
        <div className="max-w-[760px] pb-12">
          <EntryPictures images={page.images} />
        </div>
      ) : project.image ? (
        <div className="pb-12">
          <figure className="relative overflow-hidden rounded border border-rule bg-slot">
            <Image
              src={project.image.src}
              width={project.image.width}
              height={project.image.height}
              alt={project.image.alt}
              priority
              sizes="(min-width: 1100px) 1060px, 100vw"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      ) : null}

      {page.lineup ? (
        <Section id="lineup" title={page.lineup.heading}>
          <div className="flex flex-col gap-7">
            <p className="max-w-measure">{page.lineup.intro}</p>
            <Lineup items={page.lineup.items} />
          </div>
        </Section>
      ) : null}

      {page.targets ? (
        <Section id="results" title={page.targets.heading ?? 'Results against the targets'}>
          <div className="flex flex-col gap-5">
            <p className="max-w-measure">{page.targets.intro}</p>
            <ProjectTable table={page.targets.table} />
          </div>
        </Section>
      ) : null}

      {page.viewer ? (
        <Section id="viewer" title={page.viewer.heading}>
          <div className="flex flex-col gap-5">
            <p className="max-w-measure">{page.viewer.intro}</p>
            <WatchViewer
              glb={page.viewer.glb}
              info={page.viewer.info}
              poster={page.viewer.poster}
              tour={page.viewer.tour}
              title={project.name}
            />
          </div>
        </Section>
      ) : null}

      {page.lineup ? details : null}

      <Section id="learned" title={page.learned ? 'Lessons' : 'Skills used'}>
        <div className="flex max-w-measure flex-col gap-4">
          {page.learned ? <Paragraphs text={page.learned} /> : null}
          {page.learned ? (
            <h3 className="pt-2 text-[17px] font-semibold leading-[1.4] text-navy">Skills used</h3>
          ) : null}
          <Bullets items={page.skills} />
        </div>
      </Section>

      {page.goal ? (
        <Section id="goal" title="The goal">
          <div className="flex max-w-measure flex-col gap-4">
            <Paragraphs text={page.goal} />
          </div>
        </Section>
      ) : null}

      {page.lineup ? null : details}

      {page.extensions?.map((extension) => (
        <Section key={extension.id} id={extension.id} title={extension.heading}>
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-6">
              <div className="flex max-w-measure flex-col gap-4">
                <Paragraphs text={extension.intro} />
              </div>
              {extension.video ? <ProjectVideo video={extension.video} /> : null}
            </div>
            {extension.parts.map((part) => <Step key={part.heading} step={part} />)}
          </div>
        </Section>
      ))}

      {page.notDone ? (
        <Section id="not-done" title="Not done yet">
          <div className="flex max-w-measure flex-col gap-4">
            <Paragraphs text={page.notDone} />
          </div>
        </Section>
      ) : null}

      {group ? (
        <Section id="group" title={group.page.page.lineup?.others ?? group.page.name}>
          <ul role="list" className="flex max-w-measure flex-col gap-2">
            {group.items
              .filter((p) => p !== project)
              .map((p) => (
                <li key={p.page.slug}>
                  <a href={projectPath(p)}>{p.title ?? p.name}</a>
                </li>
              ))}
            <li>
              <a href={projectPath(group.page)}>All of them, side by side</a>
            </li>
          </ul>
        </Section>
      ) : null}

      {others.length > 0 ? (
        <Section id="more" title="More projects">
          <ul role="list" className="flex max-w-measure flex-col gap-2">
            {others.map((p) => (
              <li key={p.page.slug}>
                <a href={projectPath(p)}>{p.title ?? p.name}</a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </article>
  );
}
