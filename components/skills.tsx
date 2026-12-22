import { education, skills } from "@/lib/resume";

export function Skills() {
  return (
    <div className="wrap grid gap-20 py-20 md:py-28 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
      <section id="skills" className="scroll-mt-8">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Skills</h2>
        <dl className="mt-10 border-t">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-1 border-b py-4 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6">
              <dt className="text-[1.0625rem] font-bold leading-relaxed text-primary">{s.group}</dt>
              <dd className="text-[1.0625rem] leading-relaxed">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="education">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Education</h2>
        <ul className="mt-10 border-t">
          {education.map((e) => (
            <li key={e.degree} className="border-b py-5">
              <h3 className="text-lg font-bold leading-snug">{e.degree}</h3>
              <p className="mt-2">{e.school}</p>
              <p className="mt-1 text-muted-foreground">{e.period}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
