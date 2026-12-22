import type { SVGProps } from "react";
import { Github, Linkedin } from "lucide-react";
import { profile } from "@/lib/resume";

function XLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
    </svg>
  );
}

const links = [
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "X", href: profile.x, icon: XLogo },
];

export function Contact() {
  return (
    <footer id="contact" className="on-field bg-field text-white">
      <div className="wrap pb-8 pt-20 md:pt-28">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Let&rsquo;s talk</h2>
        <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-white/90">
          Have a role or a project in mind? Email is the best way to reach me.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block text-[clamp(1.25rem,5vw,3rem)] font-bold tracking-tight underline decoration-note decoration-4 underline-offset-8 hover:text-note"
        >
          {profile.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-3">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg border border-white/50 px-5 py-3 font-semibold transition-colors hover:bg-white/15"
              >
                <Icon className="size-5" aria-hidden />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-20 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-white/30 pt-6 text-[0.9375rem] text-white/85">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <p>{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
