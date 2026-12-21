import {
  academicProjects,
  certifications,
  description,
  education,
  faqs,
  profile,
  research,
  siteUrl,
  skills,
  workProjects,
} from "./data";

export function buildJsonLd() {
  const personId = `${siteUrl}/#person`;
  const orgId = `${siteUrl}/#byte-innovations`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        alternateName: [profile.shortName, "Sadat Numan Portfolio"],
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: `${profile.name}, ${profile.role}`,
        description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        dateModified: new Date().toISOString(),
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Organization",
        "@id": orgId,
        name: profile.company,
        url: profile.companyUrl,
        address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        alternateName: ["Sadat Numan", "Nazmus Sadat Numan", "Numan"],
        givenName: "Nazmus Sadat",
        familyName: "Numan",
        url: siteUrl,
        image: `${siteUrl}${profile.photo}`,
        email: `mailto:${profile.email}`,
        telephone: "+8801724972425",
        contactPoint: [
          { "@type": "ContactPoint", contactType: "personal", email: profile.email, telephone: "+8801724972425", availableLanguage: ["English", "Bengali"] },
          { "@type": "ContactPoint", contactType: "WhatsApp", url: profile.whatsapp, telephone: "+8801724972425" },
        ],
        jobTitle: profile.role,
        description: profile.summary,
        worksFor: { "@id": orgId },
        hasOccupation: {
          "@type": "Occupation",
          name: "Software Engineer",
          occupationLocation: { "@type": "City", name: "Dhaka" },
          skills: skills.flatMap((s) => s.items).join(", "),
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Bashundhara R/A",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        nationality: { "@type": "Country", name: "Bangladesh" },
        alumniOf: education.map((e) => ({
          "@type": "CollegeOrUniversity",
          name: e.school,
          ...(e.schoolUrl ? { url: e.schoolUrl } : {}),
        })),
        hasCredential: certifications.map((c) => ({
          "@type": "EducationalOccupationalCredential",
          name: c.name,
          dateCreated: c.year,
        })),
        memberOf: [
          { "@type": "Organization", name: "IEEE" },
          { "@type": "Organization", name: "IEEE Computer Society" },
        ],
        knowsAbout: [
          "Full-stack web development",
          "REST APIs",
          "Relational databases",
          "Document databases",
          "Deployment",
          "Reinforcement learning",
          "Requirements engineering",
          ...skills.flatMap((s) => s.items).slice(0, 30),
        ],
        knowsLanguage: ["English", "Bengali"],
        sameAs: [profile.github, profile.linkedin, profile.facebook, profile.instagram, profile.x],
      },
      ...[...workProjects, ...academicProjects]
        .filter((p) => p.links[0])
        .map((p) => ({
          "@type": "CreativeWork",
          "@id": `${siteUrl}/#${p.slug}`,
          name: p.title,
          url: p.links[0].href,
          abstract: p.points.join(" "),
          keywords: p.tech.join(", "),
          creator: { "@id": personId },
          ...(p.image ? { image: `${siteUrl}${p.image.src}` } : {}),
        })),
      ...research.map((r, i) => ({
        "@type": "ScholarlyArticle",
        "@id": `${siteUrl}/#research-${i + 1}`,
        headline: r.title,
        genre: r.kind,
        abstract: r.points.join(" "),
        author: { "@id": personId },
      })),
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
