import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Introduction() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-6 font-[family-name:var(--font-heading)]">
            Medicare Made Simple
          </h2>
          <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
            Navigating Medicare can feel overwhelming. Between Part A, Part B, Medicare Advantage,
            Supplements, and Part D, it&apos;s easy to get lost in the alphabet soup.
          </p>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            That&apos;s where I come in. As your local Medicare expert, I cut through the confusion
            and help you find coverage that fits your health needs and budget—without the sales pressure.
          </p>
          <Button
            size="lg"
            className="bg-red hover:bg-red-dark text-white font-semibold"
          >
            Learn How I Can Help
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
