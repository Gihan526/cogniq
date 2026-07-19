import Link from "next/link";
import { Logo } from "./logo";

const navItems = [
  { label: "Home", href: "/", active: true },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Lab", href: "/lab" },
  { label: "Blogs", href: "/blogs" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-sm transition-colors ${
                item.active
                  ? "font-medium text-[color:var(--brand-600)]"
                  : "text-zinc-600 hover:text-zinc-900"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[color:var(--brand-600)] px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[color:var(--brand-700)]"
        >
          Contact Us
        </Link>
      </div>
    </header>
  );
}
