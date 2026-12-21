import { ChevronDown } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";

interface FAQ {
  question: string;
  answer: string;
}

interface Props {
  faqs: FAQ[];
  title?: string;
  /** Emit FAQPage JSON-LD. Off on design pages, where the same category
   *  FAQs repeat across ~20 pages (duplicate schema bloat). */
  schema?: boolean;
}

/**
 * Server-rendered FAQ using native <details>/<summary>: every answer is in
 * the HTML and reachable by keyboard, crawlers and answer engines without
 * JavaScript, and the FAQPage schema matches content a visitor can open.
 * (Previously a client accordion kept closed answers in a hidden div.)
 */
export default function FAQSection({ faqs, title = "Frequently Asked Questions", schema = true }: Props) {
  return (
    <section className="py-10 max-w-3xl mx-auto px-4 sm:px-6" aria-labelledby="faq-heading">
      {schema && <JsonLd data={faqSchema(faqs)} />}
      <h2 id="faq-heading" className="font-serif text-2xl font-semibold text-henna-900 dark:text-henna-100 mb-6">
        {title}
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <details key={faq.question} open={i === 0} className="group border border-henna-200 dark:border-henna-800 rounded-xl overflow-hidden bg-white dark:bg-henna-900">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-left [&::-webkit-details-marker]:hidden">
              <span className="font-medium text-sm text-henna-900 dark:text-henna-100">{faq.question}</span>
              <ChevronDown size={16} aria-hidden="true" className="text-henna-400 flex-shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="px-5 py-4 bg-henna-50 dark:bg-henna-800 border-t border-henna-200 dark:border-henna-700">
              <p className="text-sm text-henna-700 dark:text-henna-300 leading-relaxed">{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
