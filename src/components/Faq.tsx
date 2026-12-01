import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/store";
import Reveal from "@/components/Reveal";

export default function Faq() {
  return (
    <section id="faq" className="px-4 sm:px-6 lg:px-8 py-14 md:py-20">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-sm text-muted">FAQ</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-medium text-ink">
              Pertanyaan yang sering ditanya
            </h2>
          </div>
        </Reveal>

        <div className="mt-8 border-t border-ink/10 max-w-3xl">
          {FAQ_ITEMS.map((item, index) => (
            <Reveal key={item.q} delay={index * 40}>
              <details className="group border-b border-ink/10">
                <summary className="flex items-center justify-between gap-4 py-4">
                  <span className="text-[15px] font-medium text-ink">
                    {item.q}
                  </span>
                  <Plus
                    className="w-4 h-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45"
                    strokeWidth={1.5}
                  />
                </summary>
                <p className="pb-5 text-sm leading-relaxed text-ink-soft max-w-2xl">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
