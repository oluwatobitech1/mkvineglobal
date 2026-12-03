import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { getMainImage } from "@/lib/project-images";
import { site } from "@/config/site";
import { CtaBand, PageHero, Section, wrap } from "@/components/sections/ui";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}

// The one picture for a project. Until main.png is uploaded a labelled frame shows (switch off with site.showImagePlaceholders).
function MainImage({ src, title, noun }: { src?: string; title: string; noun: string }) {
  if (src) {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${title} ${noun} preview`} className="w-full" />
      </figure>
    );
  }
  if (!site.showImagePlaceholders) return null;
  return (
    <div className="grid aspect-[16/9] place-items-center rounded-xl border border-dashed border-line bg-card p-6 text-center" role="img" aria-label={`${title}: image to be added`}>
      <div>
        <p className="font-display text-lg font-bold text-brand-muted-text sm:text-2xl">{title}</p>
        <p className="mt-2 text-sm text-muted">Image to be added</p>
        <p className="mt-3 font-mono text-xs text-muted">main.png</p>
      </div>
    </div>
  );
}

export default async function Project({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const isBranding = p.category === "Branding";
  const noun = isBranding ? "brand identity" : "website";
  const img = getMainImage(p.slug);

  const facts: [string, string | undefined][] = [
    ["Client", p.client],
    ["Sector", p.sector],
    ["Role", p.role],
    ["Category", p.category],
    ...(isBranding ? [] : ([["Delivered", p.servicesDelivered?.join(", ")]] as [string, string | undefined][])),
  ];
  const blocks: [string, string | undefined][] = [["Objective", p.objective], ["Challenge", p.challenge], ["Solution", p.solution]];

  return (
    <>
      <PageHero title={p.title} intro={p.summary} />
      {(img || site.showImagePlaceholders) && (
        <div className={`${wrap} pt-10`}>
          <MainImage src={img} title={p.title} noun={noun} />
        </div>
      )}
      <Section>
        {p.concept && <p className="mb-6 rounded-md border border-line bg-card px-4 py-3 text-sm text-muted">This is a concept project, not a commissioned client project.</p>}
        <div className="mb-10 flex flex-wrap gap-x-12 gap-y-4 border-y border-line py-6">
          {facts.filter(([, v]) => v).map(([k, v]) => (
            <dl key={k}><dt className="text-sm text-muted">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></dl>
          ))}
          {p.url && (
            <div className="sm:ml-auto sm:self-center">
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-1">Visit live site <ArrowUpRight size={16} aria-hidden /></a>
            </div>
          )}
        </div>
        <div className="max-w-2xl space-y-8">
          {blocks.filter(([, v]) => v).map(([h, v]) => (
            <div key={h}><h2 className="font-display text-xl font-bold">{h}</h2><p className="mt-2 text-muted">{v}</p></div>
          ))}
          {isBranding && p.servicesDelivered && p.servicesDelivered.length > 0 && (
            <div>
              <h2 className="font-display text-xl font-bold">What was covered</h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{p.servicesDelivered.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          )}
          {p.outcomes && p.outcomes.length > 0 && (
            <div><h2 className="font-display text-xl font-bold">Outcomes</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-muted">{p.outcomes.map((o) => <li key={o}>{o}</li>)}</ul></div>
          )}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
