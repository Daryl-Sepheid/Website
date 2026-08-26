export default function Footer() {
  return (
    <footer className="bg-[#dcdcdc]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-6 py-8 text-center text-sm text-[#1a1a1a] sm:flex-row sm:justify-between sm:text-left">
        <p>© {new Date().getFullYear()} by Sepheid</p>
        <p>Oak Park, IL</p>
        <a href="mailto:contactus@sepheid.org" className="text-[#e0672a] underline">
          contactus@sepheid.org
        </a>
      </div>
    </footer>
  );
}
