import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ThankYouPage() {
  return (
    <div className="flex flex-1 flex-col bg-[#dcdcdc]">
      <Header />
      <section className="flex flex-1 flex-col items-center justify-center gap-8 bg-[#1a1a1a] px-6 py-32 text-center sm:px-10">
        <h1 className="text-6xl text-white sm:text-7xl">Thank you.</h1>
        <p className="max-w-xl text-lg text-white/90">
          We have your completed form. We will review this and contact you regarding next steps.
        </p>
        <Link
          href="/"
          className="rounded-full bg-[#e0672a] px-10 py-3 text-sm font-semibold uppercase tracking-wide text-white hover:opacity-90"
        >
          Home
        </Link>
      </section>
      <Footer />
    </div>
  );
}
