import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Margaret T.",
    location: "La Jolla, CA",
    text: "I was so confused about Medicare until I met with TrustedCare. They explained everything in plain English and helped me find a plan that saved me $200 a month!",
    rating: 5,
  },
  {
    name: "Robert & Linda M.",
    location: "Chula Vista, CA",
    text: "We've been with TrustedCare for 3 years now. Every year during enrollment, they review our plans to make sure we're still getting the best deal. That's real service.",
    rating: 5,
  },
  {
    name: "James K.",
    location: "San Diego, CA",
    text: "As a veteran, I had questions about how Medicare works with my VA benefits. TrustedCare took the time to explain everything. No pressure, just helpful guidance.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 font-[family-name:var(--font-heading)]">
            What My Clients Say
          </h2>
          <p className="text-lg text-gray-medium max-w-2xl mx-auto">
            Don&apos;t just take my word for it—hear from real San Diego residents I&apos;ve helped navigate Medicare.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="border-t pt-4">
                  <p className="font-semibold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-gray-medium">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
