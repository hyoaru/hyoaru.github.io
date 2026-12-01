import { CareerPanel } from "./career-panel";
import { CertificationPanel } from "./certification-panel";
import { ContactPanel } from "./contact-panel";
import { ProjectPanel } from "./project-panel";

const SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const SinglePageStack = () => {
  return (
    <div className="w-full min-w-0">
      <nav
        aria-label="Page sections"
        className="bg-default sticky top-0 z-10 mb-2.5 flex w-fit gap-1 rounded-full p-1 shadow-sm"
      >
        {SECTIONS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className="rounded-full px-3 py-1 text-xs font-bold hover:bg-accent hover:text-background aria-[current]:bg-accent aria-[current]:text-background dark:aria-[current]:text-foreground"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="space-y-2.5">
        <section id="projects" aria-labelledby="projects-title" className="bg-background rounded-xl p-4 sm:p-5">
          <h2 id="projects-title" className="pb-3 text-lg font-bold">
            Projects
          </h2>
          <ProjectPanel />
        </section>
        <section id="experience" aria-labelledby="experience-title" className="bg-background rounded-xl p-4 sm:p-5">
          <h2 id="experience-title" className="pb-3 text-lg font-bold">
            Experience
          </h2>
          <CareerPanel />
        </section>
        <section id="certifications" aria-labelledby="certifications-title" className="bg-background rounded-xl p-4 sm:p-5">
          <h2 id="certifications-title" className="pb-3 text-lg font-bold">
            Certifications
          </h2>
          <CertificationPanel />
        </section>
        <section id="contact" aria-labelledby="contact-title" className="bg-background rounded-xl p-4 sm:p-5">
          <h2 id="contact-title" className="pb-3 text-lg font-bold">
            Contact
          </h2>
          <ContactPanel />
        </section>
      </div>
    </div>
  );
};
