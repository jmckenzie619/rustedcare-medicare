import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Calendar } from "lucide-react";

export function ContactCTA() {
  return (
    <section
      id="contact"
      className="bg-navy py-16 md:py-20 lg:py-24"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 font-[family-name:var(--font-heading)]">
            Ready to Get Started?
          </h2>

          {/* Subtext */}
          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Schedule your free, no-obligation Medicare consultation today. Our
            licensed agents are here to help you find the perfect plan for your
            needs and budget.
          </p>

          {/* Phone Number */}
          <div className="mb-8">
            <a
              href="tel:+16195551234"
              className="inline-flex items-center gap-3 text-2xl md:text-3xl font-bold text-white hover:text-white/90 transition-colors"
            >
              <Phone className="h-7 w-7 md:h-8 md:w-8" />
              <span className="font-[family-name:var(--font-heading)]">
                (619) 555-1234
              </span>
            </a>
            <p className="text-white/70 mt-2 text-sm">
              Available Monday - Friday, 8am - 6pm PST
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-red hover:bg-red-dark text-white px-8 py-6 text-lg font-semibold w-full sm:w-auto"
            >
              <Link href="#schedule">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-navy px-8 py-6 text-lg font-semibold w-full sm:w-auto"
            >
              <a href="tel:+16195551234">
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
