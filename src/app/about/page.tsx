import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SERVICES = [
  {
    title: "AI Strategy & Readiness Assessments",
    description:
      "We help non-profits determine where AI can have the most impact and how to integrate it effectively within their existing operations.",
  },
  {
    title: "Generative AI Implementation",
    description:
      "Whether it's AI-driven chatbots, automated content generation, predictive analytics, or enhanced member engagement, we assist with selecting, deploying, and optimizing AI solutions tailored to non-profit needs.",
  },
  {
    title: "Data-Driven Decision Making",
    description:
      "We enable non-profits to harness AI for deeper insights, predictive modeling, and strategic planning—helping them improve donor retention, optimize outreach, and allocate resources more effectively.",
  },
  {
    title: "Training & Capacity Building",
    description:
      "We ensure teams can confidently use AI tools through hands-on workshops, training programs, and ongoing support.",
  },
  {
    title: "Advocacy & AI Policy Influence",
    description:
      "Non-profits need a voice in how AI is developed and deployed. We help organizations engage in conversations around AI ethics, policy, and governance, ensuring that AI serves the social good.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col bg-[#dcdcdc]">
      <Header />

      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-6xl text-[#1a1a1a]">Who we are</h1>

          <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <div className="space-y-6 text-lg leading-relaxed text-[#1a1a1a]">
              <p>
                At Sepheid, we believe that{" "}
                <span className="text-[#e0672a]">
                  Generative AI should be accessible to all non-profits
                </span>
                —not just organizations with deep pockets.
              </p>
              <p>
                As a <span className="text-[#e0672a]">501(c)(3) non-profit</span>, we exist to
                bridge the gap between mission-driven organizations and cutting-edge AI
                technology. Too often, AI consulting is prohibitively expensive, leaving
                non-profits struggling to keep pace with innovations that could amplify their
                impact. <span className="text-[#e0672a]">We change that</span>.
              </p>
              <p>
                Sepheid provides AI strategy, implementation, and education—
                <span className="text-[#e0672a]">without the traditional consulting costs</span>.
                We help non-profits harness AI to streamline operations, enhance member
                engagement, and drive their missions forward. More than that, we advocate for
                non-profits to have a voice in the development of AI itself, ensuring this
                transformative technology serves the sector&apos;s unique needs. We help with the
                following:
              </p>
              <ul className="list-disc space-y-4 pl-6">
                {SERVICES.map((service) => (
                  <li key={service.title}>
                    <span className="font-semibold">{service.title}</span> – {service.description}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm">
                <Image
                  src="/about.webp"
                  alt="Passion led us here, painted on a sidewalk"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <p className="text-lg leading-relaxed text-[#1a1a1a]">
                At Sepheid, we believe AI should{" "}
                <span className="text-[#e0672a]">empower, not exclude</span>. We make AI
                accessible, ethical, and mission-driven—helping non-profits harness its power to
                create lasting change.
              </p>
              <p className="text-center text-lg font-medium text-[#e0672a]">
                Let&apos;s bring AI into your organization—on your terms.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/work-with-us"
                  className="rounded-full bg-[#e0672a] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
                >
                  Complete Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
