import { ArrowRight, Sparkles } from "lucide-react";

/**
 * Follow CTA. This replaced a newsletter form that collected nothing
 * (submit only flipped local state and claimed a welcome email was sent).
 * Until a real mailing list exists, point people at the real Pinterest
 * account instead of pretending to subscribe them.
 */
export default function Newsletter() {
  return (
    <section className="py-10 sm:py-14 lg:py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div
          className="relative overflow-hidden rounded-2xl sm:rounded-3xl p-6 sm:p-10 lg:p-12 text-center"
          style={{ background: "linear-gradient(135deg, #3D1F0A 0%, #5C2E10 50%, #3D1F0A 100%)" }}
        >
          <div className="absolute -top-10 -right-10 sm:-top-16 sm:-right-16 w-40 h-40 sm:w-64 sm:h-64 rounded-full bg-henna-400/10" />
          <div className="absolute -bottom-8 -left-8 sm:-bottom-12 sm:-left-12 w-32 h-32 sm:w-48 sm:h-48 rounded-full bg-henna-300/8" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-henna-400/15 border border-henna-400/20 text-henna-400 text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-3 sm:mb-4">
              <Sparkles size={10} /> Fresh design ideas
            </div>
            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-semibold text-white mb-2 sm:mb-3 leading-tight">
              Weekly Mehndi Inspiration
            </h2>
            <p className="text-henna-200/70 text-xs sm:text-sm lg:text-base mb-6 sm:mb-8 max-w-md mx-auto leading-relaxed">
              Follow our Pinterest boards for bridal, Arabic, Eid and minimal mehndi ideas, saved by style.
            </p>
            <a
              href="https://www.pinterest.com/mehndidesignpics/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-henna-400/30"
              style={{ background: "linear-gradient(135deg, #C8946A, #9A6838)", color: "#FDF8F2" }}
            >
              Follow on Pinterest <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
