import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WorkWithUsForm from "./WorkWithUsForm";

export default function WorkWithUsPage() {
  return (
    <div className="flex flex-1 flex-col bg-[#dcdcdc]">
      <Header />
      <section className="px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-5xl text-[#1a1a1a]">Work with us</h1>
          <p className="mt-4 text-lg text-[#1a1a1a]">
            Share your details below, and we&apos;ll be in touch to learn more about you.
          </p>
          <div className="mt-10">
            <WorkWithUsForm />
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
