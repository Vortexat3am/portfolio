export type Project = {
  id: string;
  slug: string;
  index: string;
  title: string;
  category: string;
  blurb: string;
  image: string;
  rotate: string;
  link?: string;
  imagePosition?: string;
};

export const projects: Project[] = [
  {
    id: "kage",
    slug: "kage",
    index: "01",
    title: "Kage",
    category: "Concept Website",
    blurb: "An independently developed website concept for KAGE, an anime-inspired co-op action roguelite. The experience introduces the game's identity and atmosphere through bold visuals, motion-driven interactions, and immersive storytelling built with GSAP (GreenSock Animation Platform). Created as a speculative portfolio project rather than a commissioned or officially adopted concept, it demonstrates my approach to web design, frontend development, and interactive presentation.",
    image: "/images/projects/KageOG.jpg",
    rotate: "rotate-1",
    link: "https://kage-liart.vercel.app/",
    imagePosition: "8% center",
  },
  {
    id: "gandhi",
    slug: "mahatma-gandhi",
    index: "02",
    title: "Mahatma Gandhi",
    category: "Educational Website",
    blurb: "A multi-page educational website exploring the life, struggles, and lasting legacy of Mahatma Gandhi. The experience presents his biography and philosophy through cinematic monochrome imagery, warm orange accents, and clear, structured navigation. Designed to make historical information approachable while encouraging reflection on Gandhi's principles of nonviolence, perseverance, and peaceful resistance.",
    image: "/images/projects/GandhiWebsite.webp",
    rotate: "rotate-1",
    link: "https://gandhiwebsite.vercel.app/",
    imagePosition: "42% center",
  },
  {
    id: "mustang",
    slug: "ford-mustang",
    index: "03",
    title: "Ford Mustang",
    category: "Automotive Website Concept",
    blurb: "An independently created, single-page automotive website concept centered around the iconic Ford Mustang. The experience combines premium branding, strong typography, and striking vehicle imagery to present Mustang trims, dealership offerings, testimonials, and frequently asked questions in one cohesive, responsive layout. This self-initiated project demonstrates my ability to translate an automotive aesthetic into a polished digital experience and is not affiliated with or sponsored by Ford.",
    image: "/images/projects/MustangWebsite.png",
    rotate: "-rotate-1",
    link: "https://mustang-website-six.vercel.app/",
  },
  {
    id: "eye-heart",
    slug: "love-at-first-sight",
    index: "04",
    title: "Love At First Sight",
    category: "Digital Illustration",
    blurb: "An original halftone study, built from scratch — a single eye rendered in stark black and white, with a heart standing in for the pupil. Minimal and graphic, with the concept doing most of the talking.",
    image: "/images/projects/EyeHeartGFX.webp",
    rotate: "rotate-2",
  },
  {
    id: "falling-into-eye",
    slug: "losing-focus",
    index: "05",
    title: "Losing Focus",
    category: "Digital Illustration",
    blurb: "An original piece — a portrait pushed through halftone and noise until it starts to break apart. Grain and a blown-out red spark in the pupil give it a glitchy, off-balance feel, like the moment right before you look away.",
    image: "/images/projects/FallingintoEyeGFX.webp",
    rotate: "-rotate-2",
  },
  {
    id: "veil",
    slug: "veil",
    index: "06",
    title: "Veil",
    category: "Brand Identity / App",
    blurb: "An original brand identity for Veil, a reminder app concept — mark, name, color, and tone all designed from scratch to feel friendly rather than naggy. The bell mascot does double duty as a logo and as the personality for the whole product.",
    image: "/images/projects/ReminderBot.webp",
    rotate: "-rotate-1",
    imagePosition: "15% center",
  },
];
