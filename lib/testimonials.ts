import type { Localized } from "@/lib/projects";

export type Testimonial = {
  /** The client's words, as they wrote them (translated for the other locale). */
  quote: Localized;
  name: string;
  role: Localized;
  /** Project name as in lib/projects.ts, e.g. "Gando". */
  project: string;
};

/**
 * Real client quotes only, published with the client's permission. The home
 * page shows the testimonials section once this has at least one entry.
 */
export const testimonials: Testimonial[] = [
  {
    quote: {
      en: "Before touching any code, Olivier asked about our users' needs and about security. Those questions caught problems we hadn't thought of. We always knew what was done and what came next.",
      fr: "Avant de toucher au code, Olivier nous a interrogés sur les besoins de nos utilisateurs et sur la sécurité. Ces questions ont révélé des problèmes auxquels nous n’avions pas pensé. Nous savions toujours ce qui était fait et ce qui venait ensuite.",
    },
    name: "Khoi",
    role: { en: "Co-founder", fr: "Équipe fondatrice" },
    project: "Gando",
  },
  {
    quote: {
      en: "Olivier built Kididraw from the live classes to the payments, and he understood what parents and kids need. Every week I had something new to try. I'd work with him again.",
      fr: "Olivier a construit Kididraw, des cours en direct jusqu’aux paiements, et il a compris ce dont les parents et les enfants ont besoin. Chaque semaine, j’avais quelque chose de nouveau à essayer. Je retravaillerais avec lui.",
    },
    name: "Valerie",
    role: { en: "Founder", fr: "À l’origine du projet" },
    project: "Kididraw",
  },
];

/**
 * Invented quotes to preview the section's design while `testimonials` is
 * empty. Development only (`npm run dev`): never shown in production.
 */
export const exampleTestimonials: Testimonial[] = [
  {
    quote: {
      en: "We went from a Figma file to paying customers in eight weeks. Every week we had something working to click through, not a status update.",
      fr: "Nous sommes passés d’une maquette Figma à des clients payants en huit semaines. Chaque semaine, nous avions quelque chose de fonctionnel à tester, pas un simple point d’avancement.",
    },
    name: "Example client",
    role: { en: "Founder", fr: "Fondateur" },
    project: "Example project A",
  },
  {
    quote: {
      en: "He asked the questions our own team hadn't, and cut what didn't matter. The launch was the calmest we've had.",
      fr: "Il a posé les questions que notre propre équipe n’avait pas posées, et coupé ce qui ne comptait pas. Le lancement le plus serein que nous ayons connu.",
    },
    name: "Example client",
    role: { en: "Head of product", fr: "Responsable produit" },
    project: "Example project B",
  },
];
