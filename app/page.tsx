import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ProjectsList from "@/components/ProjectsList";
import About from "@/components/About";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Romeo Culp — Web Developer & Front-End Engineer",
  description:
    "Explore Romeo Culp's portfolio of web development, React and Next.js projects, digital illustration, and brand identity work.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Romeo Culp — Web Developer & Front-End Engineer",
    description:
      "Selected web development, front-end, illustration, and brand identity projects by Romeo Culp.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Romeo Culp — Web Developer & Front-End Engineer",
    description:
      "Selected web development, front-end, illustration, and brand identity projects by Romeo Culp.",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectsList />
      <About />
      <Footer />
    </main>
  );
}
