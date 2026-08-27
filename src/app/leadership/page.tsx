import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const OFFICERS = [
  {
    name: "Michael Loss",
    title: "Chief Technical Architect and CEO",
    image: "/MikeLoss.webp",
    bio: "As a Principal Generative AI Solutions Architect, Mike specializes in building cutting-edge AI solutions that transform business operations. With deep expertise in Generative AI, Retrieval-Augmented Generation (RAG), and Cloud AI architectures, Mike helps organizations design, implement, and scale AI applications that drive real business impact. Mike serves as the Chief Technology Architect, bringing strategic vision and leadership to AI-driven innovation.",
  },
  {
    name: "Daryl Hogg",
    title: "Chief Information Officer",
    image: "/DarylHogg.webp",
    bio: "Daryl drives organizational success through innovative, cost-effective technology solutions, with a focus on delivering Generative AI tools that create meaningful value for non-profits. He excels at aligning technology with mission-driven objectives, leveraging data-driven decision-making and strategic leadership to foster sustainable growth. His deep understanding of technology's role in advancing non-profit missions enables him to design impactful GenAI solutions while enhancing operational efficiency and strategic outcomes.",
  },
  {
    name: "Adrienne Guldin",
    title: "Board President",
    image: "/AdrienneGuldin.webp",
    bio: "Adrienne Guldin is a results-driven leader who, as Board President, has guided organizations in achieving their mission through strategic oversight and governance. Drawing on experience in the legal and entertainment industries, she has led initiatives that enhanced growth and community engagement. As Board President of The Alliance of Local Service Organizations and Chicago Tap Theatre, Adrienne leveraged her expertise in general management and passion for the arts to foster collaboration, improve operations, and create lasting community impact.",
  },
];

const DIRECTORS = [
  {
    name: "Chris Gonzales",
    title: "Director, AI Governance and Policy",
    image: "/ChrisGonzales.webp",
    bio: "Chris Gonzales specializes in developing frameworks that ensure effective, ethical, and strategic AI governance, driving responsible data use and policy implementation across organizations.",
  },
];

export default function LeadershipPage() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <Header />

      <section className="bg-[#dcdcdc] px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {OFFICERS.map((leader) => (
            <div key={leader.name} className="flex flex-col">
              <div className="relative mx-auto aspect-square w-full max-w-xs overflow-hidden rounded-full sm:mx-0">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="mt-6 text-2xl font-bold text-[#e0672a]">{leader.name}</h2>
              <p className="mt-1 text-lg text-[#e0672a]">{leader.title}</p>
              <p className="mt-3 text-base leading-relaxed text-[#1a1a1a]">{leader.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:px-10 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {DIRECTORS.map((leader) => (
            <div key={leader.name} className="flex flex-col">
              <div className="relative aspect-square w-full max-w-[15rem] overflow-hidden rounded-full">
                <Image
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h2 className="mt-6 text-2xl text-[#1a1a1a]">{leader.name}</h2>
              <p className="mt-2 text-base font-semibold text-[#1a1a1a]">{leader.title}</p>
              <p className="mt-2 text-base leading-relaxed text-[#1a1a1a]">{leader.bio}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
