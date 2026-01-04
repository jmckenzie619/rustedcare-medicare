import { CheckCircle, Users, MapPin, Clock } from "lucide-react";

const reasons = [
  {
    icon: Users,
    title: "Personal, Not Corporate",
    description: "You work directly with me—not a call center. I know your name, your situation, and your needs.",
  },
  {
    icon: MapPin,
    title: "Local San Diego Expert",
    description: "I live and work here. I know the local healthcare providers, hospitals, and what plans work best in our area.",
  },
  {
    icon: CheckCircle,
    title: "100% Free Service",
    description: "My service costs you nothing. Insurance companies pay me, so you get expert guidance at no extra cost.",
  },
  {
    icon: Clock,
    title: "Year-Round Support",
    description: "I'm not just here during enrollment. Have a question in March? A problem in July? I'm a phone call away.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4 font-[family-name:var(--font-heading)]">
            Why Work With Me?
          </h2>
          <p className="text-lg text-gray-medium max-w-2xl mx-auto">
            Choosing the right Medicare coverage is important. Here&apos;s why San Diego residents trust me to help.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/10 mb-4">
                <reason.icon className="h-8 w-8 text-navy" />
              </div>
              <h3 className="text-xl font-semibold text-navy mb-2 font-[family-name:var(--font-heading)]">
                {reason.title}
              </h3>
              <p className="text-gray-medium">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
