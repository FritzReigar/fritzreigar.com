// El texto de la portada (plan/contenido.md § 1 y § 6), en datos (decisión F1 de plan/fase-2.md):
// la página lo pinta y no escribe nada. Las tarjetas de Missphone, Artemisa, Snugtone y Snugport
// no están aquí: salen de la colección `cases` (src/content.config.ts). Las capturas se nombran por su clave de src/data/shots.ts. El inglés es el de
// plan/contenido-en.md, tal cual.
import { EMAIL, type Lang, profiles } from './ui';
import type { Rich } from './rich';
import type { ShotKey } from './shots';

export interface Link {
  text: string;
  href: string;
}

export interface HomeText {
  meta: {
    title: string;
    description: string;
  };
  jsonLd: Record<string, unknown>;
  hero: {
    name: string;
    avatarAlt: string;
    lede: Rich;
    status: string;
    // El botón principal, a Trabajo, y el enlace a Contacto: los dos en esta misma página
    // (ui.ts, sectionIds).
    work: string;
    contact: string;
  };
  studio: {
    title: string;
    text: string;
    link: Link;
    shots: { desktop: ShotKey; mobile: ShotKey };
  };
  work: {
    title: string;
    // El enlace de cada tarjeta de la colección a su ficha.
    cardLink: string;
  };
  // Las dos bandas de capturas que van tras Trabajo (ShotBands, plan/spec-visual.md § 6.3), en
  // el orden del lienzo; van con alt="".
  bands: readonly [readonly ShotKey[], readonly ShotKey[]];
  projects: {
    title: string;
    cardLink: string;
    more: Link;
  };
  how: {
    title: string;
    items: readonly { title: string; text: Rich }[];
  };
  career: {
    title: string;
    headers: { dates: string; role: string; place: string };
    rows: readonly { dates: string; role: string; text: string; place: string }[];
    education: { title: string; items: readonly string[] };
    languages: { title: string; text: string };
    cv: string;
  };
  contact: {
    title: string;
    lede: Rich;
    // Delante del correo enlazado.
    direct: string;
  };
}

const es: HomeText = {
  meta: {
    title: 'Fritz Reigar · Desarrollador en Valencia: webs y apps',
    description:
      'Soy Fritz Reigar, desarrollador freelance en Valencia. Hago webs para negocios con Estudio Reigar y apps propias como Snugport.',
  },
  // plan/contenido.md § 6.3. Los @id cruzados son los del estudio.
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': 'https://fritzreigar.com/#page',
        url: 'https://fritzreigar.com/',
        name: 'Fritz Reigar · Desarrollador en Valencia: webs y apps',
        inLanguage: 'es-ES',
        mainEntity: { '@id': 'https://fritzreigar.com/#fritz' },
      },
      {
        '@type': 'Person',
        '@id': 'https://fritzreigar.com/#fritz',
        name: 'Fritz Reigar',
        // El nombre real, el que firma lo legal de estudioreigar.com: es la misma persona, con el
        // mismo @id en los dos sitios (auditoría del 2026-12-18, punto 3; Fritz, ese día).
        alternateName: 'Fritz Reif García',
        url: 'https://fritzreigar.com/',
        image: 'https://fritzreigar.com/assets/img/fritz-reigar-avatar.png',
        jobTitle: 'Desarrollador freelance',
        description:
          'Desarrollador freelance en Valencia. Hace webs para negocios con Estudio Reigar y apps propias como Snugport y Snugtone.',
        email: `mailto:${EMAIL}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
        worksFor: { '@id': 'https://estudioreigar.com/#estudio' },
        alumniOf: [
          { '@type': 'EducationalOrganization', name: 'IES El Grao', address: 'Valencia, España' },
          {
            '@type': 'EducationalOrganization',
            name: 'ESAT — Escuela Superior de Arte y Tecnología',
            address: 'Valencia, España',
          },
        ],
        knowsLanguage: [
          { '@type': 'Language', name: 'Español', alternateName: 'es' },
          { '@type': 'Language', name: 'Valenciano', alternateName: 'ca' },
          { '@type': 'Language', name: 'Inglés', alternateName: 'en' },
          { '@type': 'Language', name: 'Alemán', alternateName: 'de' },
        ],
        knowsAbout: [
          'Desarrollo web',
          'TypeScript',
          'JavaScript',
          'Astro',
          'React',
          'Tailwind CSS',
          'Rust',
          'Tauri',
          'Accesibilidad web (WCAG AA)',
          'Playwright',
          'Vitest',
          'Cloudflare Pages',
          'Supabase',
          'PostgreSQL',
          'Stripe',
          'WordPress',
          'WooCommerce',
          'SEO local',
          'Google Business Profile',
          'Evaluación de modelos de IA',
        ],
        sameAs: [profiles.github, profiles.linkedin, profiles.x],
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://estudioreigar.com/#estudio',
        name: 'Estudio Reigar',
        url: 'https://estudioreigar.com/',
        founder: { '@id': 'https://fritzreigar.com/#fritz' },
      },
    ],
  },
  hero: {
    name: 'Fritz Reigar',
    avatarAlt:
      'Dibujo de Fritz Reigar: retrato de línea, con barba y camiseta azul, sobre fondo celeste.',
    lede: [
      'Soy desarrollador freelance en Valencia. Hago webs y tiendas online para negocios con ',
      { link: 'Estudio Reigar', href: 'https://estudioreigar.com/' },
      ', y apps propias como Snugport y Snugtone.',
    ],
    status: 'Acepto proyectos',
    work: 'Ver mi trabajo',
    contact: 'Escríbeme',
  },
  studio: {
    title: 'Estudio Reigar',
    text: "Es mi taller: webs, tiendas online y fichas de Google para negocios pequeños. Detrás no hay un equipo: quien te contesta y quien hace la web soy yo. Te la entrego a la medida de tu negocio, con su velocidad medida y todo a tu nombre. En persona en Valencia y l'Horta; al resto de España, a distancia.",
    link: { text: 'Ver estudioreigar.com ↗', href: 'https://estudioreigar.com/' },
    shots: { desktop: 'estudio-reigar-desktop', mobile: 'estudio-reigar-mobile' },
  },
  work: {
    title: 'Trabajo',
    cardLink: 'Ver el caso →',
  },
  // Ninguna repite lo que ya enseñan las tarjetas de la portada.
  bands: [
    [
      'missphone-after-categories',
      'snugport-deadlines',
      'limpiezas-artemisa-gallery',
      'snugtone-musicbrainz',
      'missphone-design-your-own',
      'limpiezas-artemisa-services',
    ],
    [
      'snugtone-search',
      'missphone-after-cases-page',
      'snugport-tools',
      'limpiezas-artemisa-blog',
      'snugtone-equalizer',
      'missphone-iphone-repair',
    ],
  ],
  projects: {
    title: 'Proyectos',
    cardLink: 'Ver el proyecto →',
    more: { text: 'Todo el código público, en GitHub ↗', href: profiles.github },
  },
  how: {
    title: 'Cómo trabajo',
    items: [
      {
        title: 'A tu medida.',
        text: 'Cada web nueva la hago para ese negocio, sin plantillas. Y si ya tienes una, la arreglo antes que tirarla: así fue con Missphone.',
      },
      {
        title: 'Probado antes de publicar.',
        text: 'Mis apps y la web del estudio pasan pruebas automáticas con cada cambio. Si una falla, no se publica hasta arreglarlo.',
      },
      {
        title: 'Rápido, y medido.',
        text: 'Mido las webs en el móvil con Lighthouse, la herramienta de Google. La de Limpiezas Artemisa saca un 97 sobre 100 en velocidad.',
      },
      {
        title: 'Con IA, pero reviso yo.',
        text: 'Programo con ayuda de la IA (Claude Code). Lo que sale lo reviso y lo pruebo yo antes de darlo por bueno.',
      },
    ],
  },
  career: {
    title: 'Trayectoria',
    headers: { dates: 'Fechas', role: 'Puesto', place: 'Dónde' },
    // Los puestos de desarrollo y de IA que siguen vivos, con las fechas y las organizaciones de
    // docs/cv/cv-es.html; los anteriores quedan en el CV.
    rows: [
      {
        dates: 'Abr 2026 — hoy',
        role: 'Desarrollador freelance',
        text: 'Webs y tiendas online para negocios, de principio a fin: diseño, desarrollo, publicación y mantenimiento.',
        place: 'Estudio Reigar · Autónomo, Valencia',
      },
      {
        dates: 'Ene 2026 — hoy',
        role: 'Evaluación de modelos de IA',
        text: 'Preparo casos para hacer fallar a los modelos de lenguaje y los criterios con los que se puntúan sus respuestas.',
        place: 'DataAnnotation Tech · Autónomo, remoto',
      },
      {
        dates: 'Jul 2025 — hoy',
        role: 'Control de calidad de IA',
        text: 'Reviso lo que responden los modelos, con más de 1.000 respuestas evaluadas, y pruebo videojuegos en varias plataformas.',
        place: 'Lionbridge Technologies · Autónomo, remoto',
      },
    ],
    education: {
      title: 'Formación',
      items: [
        'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM) — IES El Grao, Valencia',
        'Especialización en Diseño y Desarrollo de Videojuegos — ESAT, Valencia',
      ],
    },
    languages: {
      title: 'Idiomas',
      text: 'Español (nativo) · Valenciano (C1) · Inglés (C1) · Alemán (A2)',
    },
    cv: 'CV completo, en PDF ↓',
  },
  contact: {
    title: 'Contacto',
    lede: [
      '¿Un proyecto, una web que has heredado o una pregunta técnica? Escríbeme: te contesto yo, normalmente en menos de 24 horas. Si es para la web de tu negocio, en ',
      { link: 'estudioreigar.com', href: 'https://estudioreigar.com/' },
      ' tienes cómo trabajo y qué cuesta.',
    ],
    direct: 'O directamente a ',
  },
};

// plan/contenido-en.md § 1 y § 6. Los enlaces al estudio van a su inglés.
const en: HomeText = {
  meta: {
    title: 'Fritz Reigar · Developer in Valencia, Spain: web & apps',
    description:
      "I'm Fritz Reigar, a freelance developer in Valencia, Spain. I build websites for businesses with Estudio Reigar, and my own apps, like Snugport.",
  },
  // plan/contenido-en.md § 6.3: cambian la página y los textos; los @id de la persona y del
  // estudio son los mismos en los dos idiomas.
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': 'https://fritzreigar.com/en/#page',
        url: 'https://fritzreigar.com/en/',
        name: 'Fritz Reigar · Developer in Valencia, Spain: web & apps',
        inLanguage: 'en',
        mainEntity: { '@id': 'https://fritzreigar.com/#fritz' },
      },
      {
        '@type': 'Person',
        '@id': 'https://fritzreigar.com/#fritz',
        name: 'Fritz Reigar',
        // El nombre real, como en la portada española.
        alternateName: 'Fritz Reif García',
        url: 'https://fritzreigar.com/',
        image: 'https://fritzreigar.com/assets/img/fritz-reigar-avatar.png',
        jobTitle: 'Freelance developer',
        description:
          'Freelance developer in Valencia, Spain. He builds websites for businesses with Estudio Reigar and his own apps, like Snugport and Snugtone.',
        email: `mailto:${EMAIL}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Valencia', addressCountry: 'ES' },
        worksFor: { '@id': 'https://estudioreigar.com/#estudio' },
        alumniOf: [
          { '@type': 'EducationalOrganization', name: 'IES El Grao', address: 'Valencia, Spain' },
          {
            '@type': 'EducationalOrganization',
            name: 'ESAT — Escuela Superior de Arte y Tecnología',
            address: 'Valencia, Spain',
          },
        ],
        knowsLanguage: [
          { '@type': 'Language', name: 'Spanish', alternateName: 'es' },
          { '@type': 'Language', name: 'Valencian', alternateName: 'ca' },
          { '@type': 'Language', name: 'English', alternateName: 'en' },
          { '@type': 'Language', name: 'German', alternateName: 'de' },
        ],
        knowsAbout: [
          'Web development',
          'TypeScript',
          'JavaScript',
          'Astro',
          'React',
          'Tailwind CSS',
          'Rust',
          'Tauri',
          'Web accessibility (WCAG AA)',
          'Playwright',
          'Vitest',
          'Cloudflare Pages',
          'Supabase',
          'PostgreSQL',
          'Stripe',
          'WordPress',
          'WooCommerce',
          'Local SEO',
          'Google Business Profile',
          'AI model evaluation',
        ],
        sameAs: [profiles.github, profiles.linkedin, profiles.x],
      },
      {
        '@type': 'ProfessionalService',
        '@id': 'https://estudioreigar.com/#estudio',
        name: 'Estudio Reigar',
        url: 'https://estudioreigar.com/',
        founder: { '@id': 'https://fritzreigar.com/#fritz' },
      },
    ],
  },
  hero: {
    name: 'Fritz Reigar',
    avatarAlt:
      'Line drawing of Fritz Reigar, with a beard and a blue T-shirt, on a light blue background.',
    lede: [
      "I'm a freelance developer in Valencia, Spain. I build websites and online stores for businesses with ",
      { link: 'Estudio Reigar', href: 'https://estudioreigar.com/en/' },
      ', and my own apps, like Snugport and Snugtone.',
    ],
    status: 'Taking on projects',
    work: 'See my work',
    contact: 'Get in touch',
  },
  studio: {
    title: 'Estudio Reigar',
    text: "It's my workshop: websites, online stores and Google Business Profiles for small businesses. There's no team behind it: I answer your messages and I build your website. You get it tailored to your business, with its speed measured and everything in your name. In person in Valencia and the towns around it (l'Horta); anywhere else in Spain, remotely.",
    link: { text: 'Visit estudioreigar.com ↗', href: 'https://estudioreigar.com/en/' },
    shots: es.studio.shots,
  },
  work: {
    title: 'Work',
    cardLink: 'See the case study →',
  },
  bands: es.bands,
  projects: {
    title: 'Projects',
    cardLink: 'See the project →',
    more: { text: 'All my public code, on GitHub ↗', href: profiles.github },
  },
  how: {
    title: 'How I work',
    items: [
      {
        title: 'Made to measure.',
        text: 'I build every new website for that one business, with no templates. And if you already have one, I fix it rather than throw it away: that was the case with Missphone.',
      },
      {
        title: 'Tested before it goes live.',
        text: 'My apps and the Estudio Reigar website go through automated tests with every change. If one fails, nothing ships until it is fixed.',
      },
      {
        title: 'Fast, and measured.',
        text: "I measure websites on mobile with Lighthouse, Google's own tool. Limpiezas Artemisa's scores 97 out of 100 for speed.",
      },
      {
        title: 'With AI, but I check it.',
        text: 'I code with help from AI (Claude Code). I review and test whatever comes out before calling it done.',
      },
    ],
  },
  career: {
    title: 'Career',
    headers: { dates: 'Dates', role: 'Role', place: 'Where' },
    // Como en español, con los puestos de docs/cv/cv-en.html.
    rows: [
      {
        dates: 'Apr 2026 — Present',
        role: 'Freelance developer',
        text: 'Websites and online stores for businesses, start to finish: design, development, launch and maintenance.',
        place: 'Estudio Reigar · Self-employed, Valencia',
      },
      {
        dates: 'Jan 2026 — Present',
        role: 'AI Red-Teaming & Prompt Engineer',
        text: 'I write test cases that try to make language models fail, and the criteria used to score their answers.',
        place: 'DataAnnotation Tech · Self-employed, remote',
      },
      {
        dates: 'Jul 2025 — Present',
        role: 'AI QA Analyst / Project Tester',
        text: 'I check what the models answer, with over 1,000 answers evaluated, and test video games on several platforms.',
        place: 'Lionbridge Technologies · Self-employed, remote',
      },
    ],
    education: {
      title: 'Education',
      items: [
        "Multiplatform Application Development (DAM), Spain's two-year higher vocational program in software — IES El Grao, Valencia",
        'Specialization in Video Game Design and Development — ESAT, Valencia',
      ],
    },
    languages: {
      title: 'Languages',
      text: 'Spanish (native) · Valencian (C1) · English (C1) · German (A2)',
    },
    cv: 'Full CV (PDF) ↓',
  },
  contact: {
    title: 'Contact',
    lede: [
      "A project, a website you've inherited, or a technical question? Write to me: I answer personally, usually within 24 hours. If it's about your business's website, ",
      { link: 'estudioreigar.com', href: 'https://estudioreigar.com/en/' },
      ' explains how I work and what it costs.',
    ],
    direct: 'Or email me directly at ',
  },
};

export const home: Record<Lang, HomeText> = { es, en };
