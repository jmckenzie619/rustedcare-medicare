import Link from "next/link";
import { Shield, Heart, Pill } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const services = [
  {
    icon: Shield,
    title: "Medicare Advantage",
    description:
      "All-in-one plans that combine hospital, medical, and often prescription drug coverage. Many plans include extra benefits like dental, vision, and fitness programs.",
    href: "#medicare-advantage",
  },
  {
    icon: Heart,
    title: "Medicare Supplements",
    description:
      "Also known as Medigap, these plans help cover out-of-pocket costs that Original Medicare doesn't pay, like copayments, coinsurance, and deductibles.",
    href: "#medicare-supplements",
  },
  {
    icon: Pill,
    title: "Prescription Drug Plans",
    description:
      "Part D plans help cover the cost of prescription medications. I'll help you find a plan that covers your specific medications at the lowest cost.",
    href: "#prescription-drug-plans",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-navy text-center mb-12 font-[family-name:var(--font-heading)]">
          Medicare Plans I Can Help You With
        </h2>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card
                key={service.title}
                className="flex flex-col h-full hover:shadow-md transition-shadow"
              >
                <CardHeader>
                  <div className="mb-4">
                    <IconComponent className="h-12 w-12 text-navy" />
                  </div>
                  <CardTitle className="text-xl text-navy">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Link
                    href={service.href}
                    className="text-navy font-semibold hover:text-navy/80 transition-colors inline-flex items-center group"
                  >
                    Learn More
                    <span className="ml-1 group-hover:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
