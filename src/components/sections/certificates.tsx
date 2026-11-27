import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import { CERTIFICATES } from "@/data";
import type { Certificate } from "@/types";

function Card({ c, hidden = false }: { c: Certificate; hidden?: boolean }) {
  return (
    <a
      href={c.pdfUrl}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={hidden ? -1 : undefined}
      className="group block w-80 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-ink-raised transition hover:border-accent/60 sm:w-96"
    >
      <div className="relative aspect-[7/5] overflow-hidden bg-ink-deep">
        <Image
          src={c.image}
          alt={hidden ? "" : c.title}
          fill
          sizes="384px"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-5">
        <p className="truncate font-mono text-xs uppercase tracking-wider text-accent">{c.issuer}</p>
        <h3 className="line-clamp-2 font-display text-lg font-semibold leading-snug text-[#ececec]">{c.title}</h3>
        <p className="font-mono text-xs text-[#ececec]/45">{c.date}</p>
      </div>
    </a>
  );
}

export function Certificates() {
  const featured = CERTIFICATES.filter((c) => c.featured);
  return (
    <section id="certificates" className="px-6 py-20 sm:px-10 md:py-28 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" label="Certificates">
          Belajar terus, dengan bukti resmi.
        </SectionHeading>

        <div className="cert-marquee -mx-6 px-6 sm:-mx-10 sm:px-10 md:mx-0 md:px-0">
          <div className="cert-track flex w-max">
            <div className="flex shrink-0 gap-5 pr-5">
              {featured.map((c) => (
                <Card key={c.id} c={c} />
              ))}
            </div>
            {/* salinan untuk putaran mulus; hanya tampil saat marquee berjalan */}
            <div className="cert-dup shrink-0 gap-5 pr-5" aria-hidden>
              {featured.map((c) => (
                <Card key={c.id} c={c} hidden />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex justify-center">
          <Link href="/certificates" className="rounded-full border border-white/20 px-7 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#ececec] transition hover:border-accent hover:text-accent">
            View all certificates →
          </Link>
        </div>
      </div>
    </section>
  );
}
