import { ArrowDown, Download } from "lucide-react";
import { SyncDemo } from "@/components/sync-demo";
import { RESUME_FILENAME, RESUME_PATH, profile } from "@/lib/resume";

export function Hero() {
  return (
    <section className="on-field overflow-x-clip bg-field text-white">
      <div className="wrap grid items-center gap-12 pb-16 pt-10 md:pb-20 md:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16">
        <div>
          <h1 className="text-balance text-[clamp(2.5rem,5.2vw,4.25rem)] font-bold leading-[1.03] tracking-[-0.03em]">
            Full-stack engineer for <span className="whitespace-nowrap">real-time</span> web apps
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/90 md:text-xl md:leading-relaxed">
            I&rsquo;m Rishav Chatterjee. For 7 years I&rsquo;ve built and shipped
            production applications with React, Next.js, and Node.js, including
            live chat, whiteboards, and collaboration tools.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3.5 font-semibold text-[#1b319f] transition-colors hover:bg-note hover:text-[#14182b]"
            >
              View projects
              <ArrowDown className="size-4" aria-hidden />
            </a>
            <a
              href={RESUME_PATH}
              download={RESUME_FILENAME}
              className="inline-flex items-center gap-2 rounded-lg border border-white/60 px-5 py-3.5 font-semibold transition-colors hover:bg-white/15"
            >
              Download resume
              <Download className="size-4" aria-hidden />
            </a>
          </div>
          <p className="mt-6 flex gap-6 font-medium">
            <a className="py-2 underline decoration-white/50 underline-offset-4 hover:decoration-white" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="py-2 underline decoration-white/50 underline-offset-4 hover:decoration-white" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="py-2 underline decoration-white/50 underline-offset-4 hover:decoration-white" href={`mailto:${profile.email}`}>Email</a>
          </p>
        </div>
        <SyncDemo />
      </div>
    </section>
  );
}
