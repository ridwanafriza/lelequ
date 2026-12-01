import { ORDER_STEPS } from "@/data/store";
import Reveal from "@/components/Reveal";

export default function HowToOrder() {
  return (
    <section
      id="cara-pesan"
      className="px-4 sm:px-6 lg:px-8 py-14 md:py-20 bg-band border-y border-ink/10"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-sm text-muted">Alur pemesanan</span>
              <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-ink">
                Cara pesan tanpa ribet
              </h2>
            </div>
            <p className="text-sm text-muted">
              Tanpa buat akun atau transfer di website.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 mt-10">
          {ORDER_STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 50}>
              <div className="border-t-2 border-ink/80 pt-5">
                <span className="text-sm font-medium text-accent tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-medium text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
