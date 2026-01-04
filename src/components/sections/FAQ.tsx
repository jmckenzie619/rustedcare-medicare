"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What's the difference between Medicare Advantage and Medicare Supplement?",
    answer:
      "Medicare Advantage (Part C) replaces Original Medicare and often includes additional benefits like dental, vision, and prescription drug coverage in one plan. Medicare Supplement (Medigap) works alongside Original Medicare to help cover out-of-pocket costs like deductibles and coinsurance. I'll help you understand which option best fits your healthcare needs and budget.",
  },
  {
    question: "When can I enroll in Medicare?",
    answer:
      "Your Initial Enrollment Period begins 3 months before your 65th birthday and ends 3 months after. There's also the Annual Enrollment Period (October 15 - December 7) to make changes to your coverage. Special Enrollment Periods may apply if you're still working or have other qualifying life events. I can help you navigate these timelines to ensure you don't miss important deadlines.",
  },
  {
    question: "Do I need a prescription drug plan?",
    answer:
      "If you have Original Medicare or a Medicare Supplement plan, you'll likely want a standalone Part D prescription drug plan to help cover medication costs. Medicare Advantage plans typically include drug coverage. Without creditable drug coverage, you may face late enrollment penalties. Let's review your current medications to find the most cost-effective option for you.",
  },
  {
    question: "How much does your service cost?",
    answer:
      "My services are completely free to you. I'm compensated by the insurance carriers, not by you. This means you get expert, personalized Medicare guidance at no cost. The plans I recommend cost the same whether you enroll through me or directly with the insurance company - but with me, you get ongoing support and advocacy.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "I proudly serve San Diego County and the surrounding areas. As a local Medicare expert, I understand the healthcare landscape in our community and can help you find plans with the doctors and hospitals you prefer. I'm available for in-person meetings, phone consultations, or virtual appointments - whatever works best for you.",
  },
  {
    question: "How do I know which plan is right for me?",
    answer:
      "Every person's situation is unique. During our consultation, I'll take the time to understand your healthcare needs, preferred doctors, current medications, and budget. I'll then compare plans from multiple carriers to find options that best match your priorities. There's no one-size-fits-all answer, which is why personalized guidance makes such a difference.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="bg-gray-light py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-navy text-center mb-12 md:text-4xl">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-gray-medium/20"
            >
              <AccordionTrigger className="text-navy text-left text-base font-medium hover:no-underline hover:text-navy-light py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-medium text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
