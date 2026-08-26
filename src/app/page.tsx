import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[#dcdcdc]">
      <Header />

      <section className="bg-[#262626] px-6 py-10 text-center sm:px-10">
        <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-white sm:text-6xl">
          Sepheid: Generative AI Solutions for Non-Profits
        </h1>
        <p className="mt-6 text-xl font-medium text-[#e0672a] sm:text-2xl">
          Redefining Impact Without the High Costs
        </p>
      </section>

      <section id="work-with-us" className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-10 sm:grid-cols-2 sm:px-10 sm:pt-12 sm:pb-6">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#c4c4c4]">
          <Image
            src="/WomanServerRoom.webp"
            alt="Sepheid team member reviewing work in a server room"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="flex flex-col justify-center gap-6">
          <h2 className="text-5xl text-[#1a1a1a]">Work with us</h2>
          <p className="text-lg leading-relaxed text-[#1a1a1a]">
            At Sepheid, we&apos;re redefining how traditional consultants engage with the
            non-profit sector. With extensive experience in the Generative AI field, we aim to
            bring this expertise to non-profits in a more accessible and impactful way.
          </p>
          <p className="text-lg leading-relaxed text-[#1a1a1a]">
            Interested in partnering with Sepheid on a Generative AI project? Share your details
            below, and we&apos;ll be in touch to learn more about you.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/work-with-us"
              className="rounded-full bg-[#e0672a] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
            >
              Complete Form
            </Link>
            <Link
              href="/donate"
              className="rounded-full bg-[#9a9a9a] px-8 py-3 text-sm font-semibold text-white hover:opacity-90"
            >
              Donate
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
