import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/site.config";

export function QuoteSection() {
  return (
    <section
      id="quote"
      className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8"
      aria-labelledby="quote-heading"
    >
      <div className="mx-auto max-w-xl rounded-lg border border-bone bg-white p-6 shadow-sm sm:p-8">
        <h2
          id="quote-heading"
          className="font-display text-2xl font-bold text-asphalt"
        >
          Get a free quote
        </h2>
        <p className="mt-2 font-body text-sm text-steel">
          Tell us what the truck needs and we&apos;ll get back to you. In a
          hurry? Call{" "}
          <a
            href={`tel:${siteConfig.phoneE164}`}
            data-cta="call"
            className="font-bold underline"
          >
            {siteConfig.phoneDisplay}
          </a>
          .
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
