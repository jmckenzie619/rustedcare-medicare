import { Button } from "@/components/ui/button";

const steps = [
  {
    number: 1,
    title: "Schedule a Call",
    description:
      "Book a free, no-obligation consultation at a time that works for you. We'll discuss your Medicare questions and goals.",
  },
  {
    number: 2,
    title: "We Review Your Needs",
    description:
      "I'll take the time to understand your health needs, medications, preferred doctors, and budget to find the best fit.",
  },
  {
    number: 3,
    title: "Compare Your Options",
    description:
      "Together, we'll review plans from top carriers side-by-side so you can make an informed decision with confidence.",
  },
  {
    number: 4,
    title: "Enroll With Confidence",
    description:
      "Once you've chosen the right plan, I'll handle the enrollment process and remain your advocate year after year.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-cream py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-navy mb-12 md:mb-16 font-[family-name:var(--font-heading)]">
          How Working With Me Works
        </h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8 mb-12 md:mb-16">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center"
            >
              {/* Step Number */}
              <div className="w-14 h-14 rounded-full bg-navy text-white flex items-center justify-center text-xl font-bold mb-4 font-[family-name:var(--font-heading)]">
                {step.number}
              </div>

              {/* Step Title */}
              <h3 className="text-xl font-semibold text-navy mb-3 font-[family-name:var(--font-heading)]">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-navy/70 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button className="bg-red hover:bg-red-dark text-white px-8 py-3 text-lg h-auto">
            Get Started Today
          </Button>
        </div>
      </div>
    </section>
  );
}
