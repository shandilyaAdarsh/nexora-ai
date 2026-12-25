import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock, CheckCircle2 } from "lucide-react";
import { RESOURCES, getResourceBySlug } from "@/data/resources";
import { Badge, DemoBadge } from "@/components/ui/badge";
import { formatDateLong } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return RESOURCES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) return { title: "Resource Not Found" };
  return {
    title: resource.title,
    description: resource.excerpt,
    alternates: { canonical: `/resources/${resource.slug}` },
  };
}

export default async function ResourceArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const resource = getResourceBySlug(slug);
  if (!resource) notFound();

  const related = RESOURCES.filter((r) => r.slug !== resource.slug).slice(0, 3);

  return (
    <div className="pt-32 pb-24">
      <article className="nexora-container max-w-4xl space-y-10">
        <Link
          href="/resources"
          className="inline-flex items-center gap-2 text-sm text-[#A0A4B4] hover:text-[#F5F5FA]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resources
        </Link>

        <header className="space-y-5 pb-8 border-b border-white/[0.08]">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="violet">{resource.category}</Badge>
            <DemoBadge label="ILLUSTRATIVE ARTICLE" />
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#6B7085]">
              <Clock className="h-3.5 w-3.5" />
              {resource.readingTime}
            </span>
          </div>
          <h1 className="display-section text-[#F5F5FA] leading-tight">
            {resource.title}
          </h1>
          <p className="text-lg leading-relaxed text-[#A0A4B4]">
            {resource.excerpt}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B7085] font-mono">
            <span>{resource.author}</span>
            <span>·</span>
            <span>{formatDateLong(resource.publishedAt)}</span>
          </div>
        </header>

        <div className="space-y-10">
          {resource.content.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#F5F5FA]">
                {section.heading}
              </h2>
              {section.body.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-[#C8CBD6]"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="rounded-2xl border border-[#9C7BFF]/30 bg-[#9C7BFF]/[0.06] p-6 space-y-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C7B4FF]">
            Key Takeaways
          </span>
          <ul className="space-y-2.5">
            {resource.keyTakeaways.map((takeaway) => (
              <li
                key={takeaway}
                className="flex items-start gap-2.5 text-sm text-[#F5F5FA]"
              >
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[#42D99B]" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </aside>

        <div className="pt-10 border-t border-white/[0.08] space-y-6">
          <h2 className="font-display text-xl font-semibold text-[#F5F5FA]">
            Related Resources
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/resources/${item.slug}`}
                className="nexora-hairline rounded-2xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <Badge variant="default">{item.category}</Badge>
                  <h3 className="font-display text-sm font-semibold text-[#F5F5FA] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs text-[#9C7BFF]">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
}
