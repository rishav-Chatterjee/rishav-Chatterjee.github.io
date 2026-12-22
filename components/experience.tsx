import { experience } from "@/lib/resume";

export function Experience() {
  return (
    <section id="experience" className="wrap py-20 md:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Experience</h2>
          <h3 className="mt-6 text-xl font-bold">{experience.role}</h3>
          <p className="mt-1 text-lg">{experience.company}</p>
          <p className="mt-1 text-muted-foreground">{experience.period}</p>
        </div>
        <ul className="border-t">
          {experience.highlights.map((h) => (
            <li
              key={h.title}
              className="grid gap-2 border-b py-6 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
            >
              <h4 className="text-lg font-bold text-primary">{h.title}</h4>
              <p className="text-[1.0625rem] leading-relaxed">{h.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
