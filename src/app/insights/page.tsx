import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/content/posts";
import { getPostCover } from "@/lib/post-images";
import { site } from "@/config/site";
import { CtaBand, PageHero, Section } from "@/components/sections/ui";

export const metadata: Metadata = { title: "Insights", description: "Articles and resources from MKVine Design Agency." };

function Cover({ slug, title }: { slug: string; title: string }) {
  const src = getPostCover(slug);
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={`Cover image for ${title}`} loading="lazy" className="aspect-[16/9] w-full border-b border-line object-cover" />;
  }
  return site.showImagePlaceholders ? <div className="grid aspect-[16/9] place-items-center border-b border-dashed border-line text-sm text-muted">Cover image to be added</div> : null;
}

export default function Insights() {
  return (
    <>
      <PageHero bg="insights" title="Insights" intro="Articles and resources on branding, web, apps and motion." />
      <Section srTitle="Articles">
        {posts.length === 0 ? (
          <p className="max-w-xl text-muted">We haven’t published any articles yet. Check back soon.</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3" data-stagger>
            {posts.map((p) => (
              <Link key={p.slug} href={`/insights/${p.slug}`} className="overflow-hidden rounded-xl border border-line bg-card lift">
                <Cover slug={p.slug} title={p.title} />
                <div className="p-6">
                  <p className="text-sm text-muted">{p.category} · {p.readingMinutes} min read</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
