import Link from "next/link";

const NAV_LINKS = [
  { href: "/#work-with-us", label: "Work with us" },
  { href: "/about", label: "About" },
  { href: "/leadership", label: "Leadership" },
  { href: "/donate", label: "Donate" },
];

function SepheidMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.6 4.7 1.9 8 4 10.1 2.1 2 5.4 3.3 10 4-4.6.7-7.9 2-10 4-2.1 2.1-3.4 5.4-4 10.1-.6-4.7-1.9-8-4-10.1-2.1-2-5.4-3.3-10-4 4.6-.7 7.9-2 10-4C10.1 8 11.4 4.7 12 0Z" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="bg-[#dcdcdc]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <Link
          href="/"
          className="flex h-14 w-14 items-center justify-center rounded-sm bg-[#1a1a1a]"
          aria-label="Sepheid home"
        >
          <SepheidMark />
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
