export const SITE_URL = "https://akash-sheikh.vercel.app";
export const SITE_NAME = "Akash Sheikh Portfolio";
export const SITE_TITLE = "Akash Sheikh | Software Engineer & Full Stack Developer";
export const SITE_DESCRIPTION =
  "Akash Sheikh is a Software Engineer and Full Stack Developer in Dhaka, Bangladesh with 3+ years of experience in React, Next.js, Node.js, TypeScript and Ruby on Rails. View projects, experience and contact details.";
export const SOCIAL_DESCRIPTION =
  "Software Engineer in Dhaka, Bangladesh with 3+ years of experience in React, Next.js, Node.js, TypeScript and Ruby on Rails.";

/** Structured data: tells Google who this site is about. */
export const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Akash Sheikh",
      givenName: "Akash",
      familyName: "Sheikh",
      alternateName: ["Md Akash Sheikh", "mdakashsheikh"],
      jobTitle: "Software Engineer",
      description:
        "Full Stack Software Engineer with experience in React, Next.js, Node.js, TypeScript and Ruby on Rails.",
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-image.jpg`,
      email: "mailto:nmakashsheikh@gmail.com",
      telephone: "+8801719338025",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Badda, Dhaka",
        addressCountry: "BD",
      },
      worksFor: { "@type": "Organization", name: "WorkersLab" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Information Technology and Sciences",
      },
      award: "Math Olympiad Award, Narail District (2017)",
      knowsAbout: [
        "JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express.js", "Nest.js",
        "Ruby on Rails", "Redux", "MongoDB", "MySQL", "PostgreSQL", "Redis", "Docker", "Tailwind CSS",
      ],
      sameAs: [
        "https://www.linkedin.com/in/nmakash/",
        "https://github.com/mdakashsheikh",
        "https://x.com/sheikh_akash25",
        "https://medium.com/@nmakashsheikh",
        "https://codeforces.com/profile/akash_cse",
        "https://leetcode.com/akash_cse/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en",
      about: { "@id": `${SITE_URL}/#person` },
    },
  ],
};
