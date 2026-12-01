import { TESTIMONIALS } from "@/data/store";
import Reveal from "@/components/Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section id="testimoni" className="px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-sm text-muted">Testimoni</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-ink">
                Kata pelanggan kami
              </h2>
            </div>
            <p className="text-sm text-muted">
              Langganan warung, katering, & rumah tangga.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.name} delay={index * 50}>
              <figure className="card rounded-[16px] p-6 h-full flex flex-col gap-5">
                <blockquote className="text-[15px] leading-relaxed text-ink-soft flex-1">
                  “{item.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-ink/10 pt-4">
                  <span
                    aria-hidden
                    className="w-9 h-9 rounded-full bg-accent-soft text-accent flex items-center justify-center text-xs font-medium shrink-0"
                  >
                    {initials(item.name)}
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">{item.name}</p>
                    <p className="text-xs text-muted truncate">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
