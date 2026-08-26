import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/#work-with-us", label: "Work with us" },
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/donate", label: "Donate" },
];

export default function Header() {
  return (
    <header className="bg-[#dcdcdc]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Link href="/" className="block h-14 w-14" aria-label="Sepheid home">
          <Image
            src="/SepheidLogo.webp"
            alt="Sepheid"
            width={56}
            height={56}
            className="h-14 w-14 rounded-sm"
            priority
          />
        </Link>
        <nav className="flex items-center gap-8 text-lg text-[#1a1a1a]">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:opacity-70">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
