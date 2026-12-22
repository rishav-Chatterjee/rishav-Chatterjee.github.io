import { results } from "@/lib/resume";

export function Results() {
  return (
    <section aria-label="Results" className="bg-note text-[#14182b]">
      <dl className="wrap grid gap-x-8 gap-y-8 py-10 min-[480px]:grid-cols-2 lg:grid-cols-4 lg:py-12">
        {results.map((r) => (
          <div key={r.value} className="flex flex-col-reverse justify-end gap-1.5">
            <dt className="max-w-[17rem] leading-snug">{r.label}</dt>
            <dd className="text-4xl font-bold tracking-tight">{r.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
