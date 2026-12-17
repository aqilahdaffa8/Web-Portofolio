import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PhoneFrame, DraggableScroll } from "@/components/ui/scroll-01";
import { PROJECTS } from "@/data";

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => PROJECTS.find((p) => p.id.toLowerCase() === slug.toLowerCase());

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.id.toLowerCase() }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = find((await params).slug);
  return { title: p ? `${p.title} — Projects` : "Project" };
}

export default async function ProjectPage({ params }: Params) {
  const p = find((await params).slug);
  if (!p) notFound();
  const btn = "flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider transition";

  return (
    <main className="min-h-screen bg-ink px-6 pb-24 pt-32 text-[#ececec] sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#ececec]/50">
          <Link href="/projects" className="hover:text-accent">← All projects</Link>
          <span>/</span>
          <span className="text-[#ececec]/85">{p.title}</span>
        </div>

        {/* Judul Proyek di Atas */}
        <div className="mb-10">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            {p.number} · {p.category}
          </p>
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            {p.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-[#ececec]/60 sm:text-xl">{p.subtitle}</p>
        </div>

        {/* Showcase Gambar (Draggable Horizontal) */}
        <div className="rounded-3xl border border-white/10 bg-ink-deep/70 p-4 sm:p-6">
          {p.category === "mobile" ? (
            <DraggableScroll className="flex gap-5 overflow-x-auto pb-1 no-scrollbar sm:gap-6">
              {p.images.map((src, i) => (
                <div key={src} className="relative aspect-[9/19.5] w-52 shrink-0 sm:w-60">
                  <PhoneFrame src={src} alt={`${p.title} ${i + 1}`} />
                </div>
              ))}
            </DraggableScroll>
          ) : (
            <DraggableScroll className="flex gap-5 overflow-x-auto pb-1 no-scrollbar sm:gap-6">
              {p.images.map((src, i) => (
                <div
                  key={src}
                  className={`relative aspect-[16/9] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-ink-raised ${
                    p.images.length === 1
                      ? "w-full"
                      : "w-[82vw] max-w-[720px] sm:w-[580px] lg:w-[680px]"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${p.title} ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 720px, (min-width: 640px) 580px, 82vw"
                    className="object-cover pointer-events-none select-none"
                    draggable={false}
                  />
                </div>
              ))}
            </DraggableScroll>
          )}
        </div>

        {/* Deskripsi 2 Kolom di Bawah Gambar */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.45fr_0.85fr] lg:items-start lg:gap-14">
          <div className="space-y-8">
            <p className="text-base leading-relaxed text-[#ececec]/75 sm:text-lg">
              {p.description}
            </p>

            <div>
              <h2 className="mb-4 font-display text-lg font-semibold tracking-tight text-[#ececec]">
                Highlight
              </h2>
              <ul className="space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[#ececec]/75">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              {p.role && (
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#ececec]/45">Peran</dt>
                  <dd className="mt-1 text-sm font-medium text-[#ececec]">{p.role}</dd>
                </div>
              )}
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#ececec]/45">Kategori</dt>
                <dd className="mt-1 text-sm font-medium capitalize text-[#ececec]">{p.category}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#ececec]/45">Index</dt>
                <dd className="mt-1 font-mono text-sm font-medium text-[#ececec]">#{p.number}</dd>
              </div>
            </dl>
          </div>

          {/* Kartu Tech Stack & Tautan di Kanan */}
          <aside className="rounded-2xl border border-white/10 bg-ink-raised/75 p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-base font-semibold tracking-tight text-[#ececec]">
              Tech Stack
            </h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <li
                  key={t}
                  className="rounded-full border border-white/15 bg-ink-deep/90 px-3.5 py-1.5 font-mono text-xs text-[#ececec]/85"
                >
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-6 space-y-3 border-t border-white/10 pt-6">
              <a
                href={p.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-accent text-ink hover:brightness-110`}
              >
                Source code ↗
              </a>
              {p.demoUrl && (
                <a
                  href={p.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btn} border border-white/20 text-[#ececec] hover:border-accent hover:text-accent`}
                >
                  Live demo ↗
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
