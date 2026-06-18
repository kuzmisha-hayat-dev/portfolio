import { SectionTitle } from "./ui/SectionTitle";
import { SectionBackground } from "./ui/SectionBackground";
import { ExperienceCard } from "./ui/ExperienceCard";

const experiences = [
  {
    title: "Sales Excutive",
    company: "Sookshm Information Services Pvt. Ltd",
    period: "Aug 2025 - May 2026",
    description: `Achieved sales targets consistently through effective client acquisition and relationship management.
     Strong communication, negotiation, and customer relationship management skills.
    Maintained accurate records of sales activities and customer interactions using CRM tools.`,
    skills: ["CRM", "Communication", "MS Excel", "MS Word", "Digital Marketing."],
  },
  {
    title: "Cyber Security Intern",
    company: "GYPR",
    period: "May 2025 - Julty 2025",
    description: `Assisted in monitoring and analyzing security events and alerts to identify potential threats. 
    Conducted vulnerability assessments and basic security testing on systems and networks. 
    Assisted in implementing security controls and cybersecurity best practices.`,
    skills: ["Networking Fundamentals", "Authentication & Authorization", "Web Security", "TailwindCSS", "Cloud Security"],
  },
];

export function Experience() {
  return (
    <SectionBackground>
      <section id="experience">
        <div className="container mx-auto px-8">
          <SectionTitle subtitle="From classrooms to codebases — applying knowledge where it matters most.">Experience</SectionTitle>
          <div className="relative border-l-2 border-blue-600 dark:border-blue-500 max-w-5xl mx-auto space-y-10">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>
      </section>
    </SectionBackground>
  );
}
