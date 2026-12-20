import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowIcon from "@/components/ArrowIcon";
import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function findProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return { title: "Project not found" };

  const title = `${project.title} — Project by Romeo Culp`;
  const image = new URL(project.image, SITE_URL).toString();

  return {
    title,
    description: project.blurb,
    keywords: [project.title, project.category, "Romeo Culp", "portfolio", "web design", "front-end development"],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
    },
    alternates: {
      canonical: `/projects/${project.slug}/`,
    },
    openGraph: {
      title,
      description: project.blurb,
      type: "website",
      url: `/projects/${project.slug}/`,
      siteName: "Romeo Culp",
      images: [{ url: image, alt: `${project.title} — ${project.category}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.blurb,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];
  if (!project) notFound();

  const projectUrl = new URL(`/projects/${project.slug}/`, SITE_URL).toString();
  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.blurb,
    genre: project.category,
    image: new URL(project.image, SITE_URL).toString(),
    url: projectUrl,
    creator: {
      "@type": "Person",
      name: "Romeo Culp",
      url: SITE_URL,
    },
    ...(project.link ? { sameAs: project.link } : {}),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: new URL("/projects/", SITE_URL).toString(),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: projectUrl,
      },
    ],
  };

  const nextProject = projects[(projectIndex + 1) % projects.length];
  const previousProject = projects[(projectIndex - 1 + projects.length) % projects.length];

  return (
    <main className="min-h-screen bg-ink px-5 pb-20 pt-32 text-paper md:px-10 md:pb-28 lg:px-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }}
      />

      <article className="mx-auto max-w-6xl 2xl:max-w-[1400px]">
        <nav aria-label="Breadcrumb" className="mb-12 font-sans text-xs uppercase tracking-[0.2em]">
          <Link href="/projects/" className="text-paper/60 transition-colors hover:text-paper">
            Projects
          </Link>
          <span className="mx-3 text-paper/30" aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <header className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 font-sans text-xs uppercase tracking-[0.25em] text-paper/50">
              Project {project.index}
            </p>
            <h1 className="font-display text-[clamp(3rem,8vw,7.5rem)] uppercase leading-[1.05]">
              {project.title}
            </h1>
          </div>
          <p className="font-sans text-sm uppercase tracking-[0.18em] text-paper/65 md:pb-2">
            {project.category}
          </p>
        </header>

        <figure>
          <div className="relative aspect-[4/3] overflow-hidden border border-paper/15 bg-[#151515] sm:aspect-video">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.category}`}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-contain"
              style={{ objectPosition: project.imagePosition }}
            />
          </div>
          <figcaption className="flex flex-wrap justify-between gap-2 border-b border-paper/20 py-3 font-sans text-[10px] uppercase tracking-[0.18em] text-paper/55">
            <span>{project.title}</span>
            <span>{project.category}</span>
          </figcaption>
        </figure>

        <section className="grid gap-10 py-12 md:grid-cols-[minmax(0,1.35fr)_minmax(240px,280px)] md:gap-12 md:py-16 lg:gap-16">
          <div>
            <p className="mb-5 font-sans text-xs uppercase tracking-[0.25em] text-paper/50">
              About the project
            </p>
            <p className="max-w-3xl font-sans text-lg leading-[1.75] text-paper/90 sm:text-xl md:text-[21px]">
              {project.blurb}
            </p>
          </div>

          <aside className="border-t border-paper/20 pt-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <dl className="space-y-6 font-sans md:mt-7">
              <div>
                <dt className="mb-2 text-[11px] uppercase tracking-[0.2em] text-paper/45">Category</dt>
                <dd className="text-base leading-relaxed">{project.category}</dd>
              </div>
              <div>
                <dt className="mb-2 text-[11px] uppercase tracking-[0.2em] text-paper/45">Project</dt>
                <dd className="text-base leading-relaxed">{project.index} / {projects.length}</dd>
              </div>
              <div>
                <dt className="mb-2 text-[11px] uppercase tracking-[0.2em] text-paper/45">Creator</dt>
                <dd className="text-base leading-relaxed">Romeo Culp</dd>
              </div>
            </dl>

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 border-b border-paper/50 pb-2 font-sans text-xs font-bold uppercase tracking-[0.18em] transition-colors hover:border-paper hover:text-paper/70"
              >
                Visit live site <span aria-hidden="true">↗</span>
              </a>
            )}
          </aside>
        </section>

        <section aria-label="Next project" className="border-t border-paper/20 pt-8 md:pt-12">
          <div className="mb-5 flex items-center justify-between gap-4">
            <Link
              href={`/projects/${previousProject.slug}/`}
              aria-label={`View previous project: ${previousProject.title}`}
              className="group inline-flex min-w-0 items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-paper/55 transition-colors hover:text-paper"
            >
              <ArrowIcon direction="left" className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Previous project</span>
              <span className="hidden truncate text-paper/35 sm:inline">— {previousProject.title}</span>
            </Link>
            <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-paper/40">
              {nextProject.index} / {projects.length}
            </span>
          </div>

          <Link
            href={`/projects/${nextProject.slug}/`}
            aria-label={`Explore ${nextProject.title}, the next project`}
            className="group grid overflow-hidden border border-paper/15 bg-[#111] transition-colors hover:border-paper/40 md:grid-cols-[1.15fr_0.85fr]"
          >
            <div className="relative min-h-[260px] overflow-hidden bg-[#181818] md:min-h-[360px]">
              <Image
                src={nextProject.image}
                alt={`${nextProject.title} project preview`}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                style={{ objectPosition: nextProject.imagePosition }}
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 font-sans text-[10px] uppercase tracking-[0.2em] text-paper/80 md:bottom-7 md:left-7">
                Next project — {nextProject.index}
              </span>
            </div>

            <div className="flex min-h-[260px] flex-col justify-between gap-8 p-6 sm:p-8 md:min-h-[360px] md:p-10 lg:p-12">
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-paper/50">
                  {nextProject.category}
                </p>
                <h2 className="mt-4 font-display text-4xl uppercase leading-[0.9] sm:text-5xl lg:text-6xl">
                  {nextProject.title}
                </h2>
                <p className="mt-5 line-clamp-3 max-w-lg font-sans text-sm leading-relaxed text-paper/60 sm:text-base">
                  {nextProject.blurb}
                </p>
              </div>
              <span className="inline-flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.18em]">
                Explore project
                <ArrowIcon className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </section>
      </article>
    </main>
  );
}
