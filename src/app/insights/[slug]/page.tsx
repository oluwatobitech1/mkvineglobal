import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { posts } from "@/content/posts";
import { PageHero, Section, wrap } from "@/components/sections/ui";
import { getPostCover } from "@/lib/post-images";
import { site } from "@/config/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

const find = (slug: string) => posts.find((p) => p.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const cover = getPostCover(p.slug);
  return (
    <>
      <PageHero bg="insights" title={p.title} intro={`${p.category} · ${p.date} · ${p.readingMinutes} min read`} />
      {(cover || site.showImagePlaceholders) && (
        <div className={`${wrap} pt-10`}>
          {cover ? (
            <figure className="overflow-hidden rounded-xl border border-line bg-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={cover} alt={`Cover image for ${p.title}`} className="w-full" />
            </figure>
          ) : (
            <div className="grid aspect-[16/9] place-items-center rounded-xl border border-dashed border-line bg-card text-center" role="img" aria-label="Cover image to be added">
              <div><p className="font-display text-lg font-bold text-brand-muted-text sm:text-2xl">Cover image to be added</p><p className="mt-3 font-mono text-xs text-muted">public/insights/{p.slug}/cover.png</p></div>
            </div>
          )}
        </div>
      )}
      <Section>
        <div className="max-w-2xl space-y-4 leading-relaxed">{p.body.map((para, i) => <p key={i}>{para}</p>)}</div>
      </Section>
    </>
  );
}
