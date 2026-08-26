import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PagePlaceholder({ title }: { title: string }) {
  return (
    <div className="flex flex-1 flex-col bg-[#dcdcdc]">
      <Header />
      <section className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 py-32 text-center sm:px-10">
        <h1 className="text-5xl text-[#1a1a1a]">{title}</h1>
        <p className="mt-4 text-lg text-[#1a1a1a]">Content coming soon.</p>
      </section>
      <Footer />
    </div>
  );
}
