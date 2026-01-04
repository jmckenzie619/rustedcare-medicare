import { Button } from "@/components/ui/button";
import { Calendar, Phone } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
          {/* Agent Photo Placeholder - Left Side (40%) */}
          <div className="w-full md:w-2/5 flex justify-center md:justify-start">
            <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gray-light border-4 border-navy/10 overflow-hidden flex items-center justify-center">
              {/* Placeholder for agent photo */}
              <div className="text-center text-gray-medium">
                <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-2 rounded-full bg-navy/10 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 md:w-16 md:h-16 text-navy/30"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>
                <p className="text-sm font-medium">Agent Photo</p>
              </div>
            </div>
          </div>

          {/* Content - Right Side (60%) */}
          <div className="w-full md:w-3/5 text-center md:text-left">
            {/* Headline */}
            <h1 className="font-[family-name:var(--font-heading)] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-navy leading-tight mb-4 md:mb-6">
              Medicare Doesn&apos;t Have to Be Confusing
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl lg:text-2xl text-navy/80 mb-8 md:mb-10 max-w-xl mx-auto md:mx-0">
              Get personalized guidance from a trusted local expert in San Diego.
              I&apos;ll help you find the right plan—no pressure, no jargon.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              {/* Primary CTA */}
              <Button
                size="lg"
                className="bg-red hover:bg-red-dark text-white font-semibold px-6 py-3 h-auto text-base md:text-lg"
              >
                <Calendar className="w-5 h-5" />
                Schedule Free Consultation
              </Button>

              {/* Secondary CTA */}
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-6 py-3 h-auto text-base md:text-lg"
              >
                <Phone className="w-5 h-5" />
                Call (619) 555-1234
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
