import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import Footer from "@/components/Footer";

const TITLE = "Projects — Romeo Culp";
const DESCRIPTION =
  "Explore Romeo Culp's selected web design, front-end development, digital illustration, and brand identity projects.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/projects/",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <ProjectsGrid />
      <Footer />
    </main>
  );
}
