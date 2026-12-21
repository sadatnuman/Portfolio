import { academicProjects, certificates, education, faqs, profile, research, roles, siteUrl, skills, workProjects } from "@/lib/data";

export const dynamic = "force-static";

// llms.txt: a plain-text summary of this portfolio for AI assistants (llmstxt.org).
export function GET() {
  const project = (p: (typeof workProjects)[number]) =>
    [
      `### ${p.title}${p.status ? ` (${p.status})` : ""}`,
      `- Case study: ${siteUrl}/projects/${p.slug}`,
      `- Summary: ${p.summary}`,
      `- Role: ${p.role}`,
      ...p.links.map((l) => `- ${l.label}: ${l.href}`),
      `- Technologies: ${p.tech.join(", ")}`,
      ...p.points.map((pt) => `- ${pt}`),
    ].join("\n");

  const body = `# ${profile.name}

> ${profile.role} at ${profile.company} (Dhaka, Bangladesh) since December 2026. Software engineer and final-year BSc CSE student at AIUB, majoring in Software Engineering (CGPA 3.68/4.00).

- Website: ${siteUrl}
- Email: ${profile.email}
- Phone: ${profile.phone}
- LinkedIn: ${profile.linkedin}
- GitHub: ${profile.github}
- WhatsApp: ${profile.whatsapp}
- Facebook: ${profile.facebook}
- Instagram: ${profile.instagram}
- X (Twitter): ${profile.x}
- CV (PDF): ${siteUrl}/cv (redirects to ${profile.cvView})
- Location: ${profile.location}

## Summary

${profile.summary}

## Experience

${roles.map((r) => `- ${r.title}, ${r.company}, ${r.place}: ${r.period}`).join("\n")}

## Work at Byte Innovations

${workProjects.map(project).join("\n\n")}

## Research

${research.map((r) => `### ${r.title}\n- ${r.kind}\n${r.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n")}

## Academic projects

${academicProjects.map(project).join("\n\n")}

## Technical skills

${skills.map((s) => `- ${s.group}: ${s.items.join(", ")}`).join("\n")}

## Education

${education.map((e) => `- ${e.degree}, ${e.school}, ${e.year}. ${e.detail}`).join("\n")}

## Certificates and affiliations

${certificates.map((c) => `- ${c.name}, ${c.issuer}, ${c.date}. ${c.detail} ${c.pdf}`).join("\n")}
- IEEE Student Member and IEEE Computer Society Member (2025)

## FAQ

${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
