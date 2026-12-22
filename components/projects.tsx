import type { ReactNode } from "react";
import { projects } from "@/lib/resume";

const visuals: Record<(typeof projects)[number]["id"], ReactNode> = {
  commerce: <CommerceVisual />,
  canvas: <CanvasVisual />,
  comments: <CommentsVisual />,
};

export function Projects() {
  return (
    <section id="projects" className="bg-secondary">
      <div className="wrap py-20 md:py-28">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Projects</h2>
        <div className="mt-12 space-y-16 md:space-y-24">
          {projects.map((p, i) => (
            <article key={p.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <div
                aria-hidden
                className={`min-w-0 overflow-hidden rounded-xl ${i % 2 ? "lg:order-last" : ""}`}
              >
                {visuals[p.id]}
              </div>
              <div className="min-w-0">
                <h3 className="text-balance text-2xl font-bold tracking-tight md:text-3xl">{p.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{p.summary}</p>
                <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed marker:text-primary">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <p className="mt-6 font-semibold text-primary">{p.tech.join(", ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommerceVisual() {
  const box = "rounded-lg px-4 py-3 text-center font-semibold";
  return (
    <div className="bg-field p-6 text-white sm:p-10">
      <div className={`${box} bg-white text-[#14182b]`}>React and Redux storefront</div>
      <div className="mx-auto h-7 w-0.5 bg-white/60" />
      <div className={`${box} bg-note text-[#14182b]`}>JWT access and role checks</div>
      <div className="mx-auto h-7 w-0.5 bg-white/60" />
      <div className="rounded-lg border-2 border-white/60 p-4">
        <p className="text-center font-semibold">NestJS modules</p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {["Products", "Accounts", "Cart", "Orders", "Checkout"].map((m) => (
            <span key={m} className="grow rounded-md bg-white/15 px-3 py-2.5 text-center font-medium">
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CanvasVisual() {
  return (
    <svg viewBox="0 0 560 360" className="block w-full bg-[#ffd95a]" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M64 74c58-5 118-4 174-1 4 46 3 88 0 132-58 4-116 4-173 0-4-44-4-88-1-131z" fill="#fff" stroke="#14182b" strokeWidth="4" />
      <path d="M392 64c58-3 100 34 101 80 0 50-44 84-98 82-54-1-94-36-93-82 1-47 40-78 90-80z" fill="#ff6f4e" stroke="#14182b" strokeWidth="4" />
      <path d="M86 176c22-52 38-54 52-18 12 30 26 8 38-20 10-22 24-18 40 6" stroke="#2342d9" strokeWidth="7" />
      <path d="M244 140c16-8 32-8 48-2m-12-10 13 10-13 11" stroke="#14182b" strokeWidth="4" />
      <path d="M92 290c44-34 76 30 122 0s70-24 104 0 62 18 92-10" stroke="#14182b" strokeWidth="7" />
      <g stroke="#fff" strokeWidth="2.5">
        <path d="M212 142l9 34 8-13 15-4z" fill="#2342d9" />
        <path d="M410 278l9 34 8-13 15-4z" fill="#c4371a" />
      </g>
      <g fontSize="17" fontWeight="600" fill="#fff" textAnchor="middle">
        <rect x="236" y="172" width="58" height="29" rx="6" fill="#2342d9" />
        <text x="265" y="192">Sam</text>
        <rect x="434" y="308" width="58" height="29" rx="6" fill="#c4371a" />
        <text x="463" y="328">Alex</text>
      </g>
    </svg>
  );
}

function CommentsVisual() {
  const comments = [
    { name: "Alex", color: "#c4371a", text: "Can we make this label shorter?" },
    { name: "Sam", color: "#2342d9", text: "Sure, updating it now.", reply: true },
    { name: "Alex", color: "#c4371a", text: "Looks good, thanks!", reply: true },
  ];
  return (
    <div className="space-y-3 bg-marker p-6 text-[#14182b] sm:p-10">
      {comments.map((c) => (
        <div key={c.text} className={`flex gap-3 rounded-lg bg-white p-4 ${c.reply ? "ml-8 sm:ml-12" : ""}`}>
          <span
            className="grid size-9 shrink-0 place-items-center rounded-full font-bold text-white"
            style={{ background: c.color }}
          >
            {c.name[0]}
          </span>
          <div className="min-w-0">
            <p className="font-bold">{c.name}</p>
            <p>{c.text}</p>
          </div>
        </div>
      ))}
      <p className="ml-8 pt-1 font-semibold sm:ml-12">Sam is typing…</p>
    </div>
  );
}
