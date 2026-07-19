import Link from "next/link";
import Image from "next/image";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blogs", href: "/blogs" },
    ],
  },
  {
    title: "AI Solutions",
    links: [
      { label: "Custom AI Agents", href: "/solutions/agents" },
      { label: "Voice AI", href: "/solutions/voice" },
      { label: "Customer Support AI", href: "/solutions/support" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Workflow Automation", href: "/services/workflow" },
      { label: "Predictive Analytics", href: "/services/analytics" },
      { label: "All Services →", href: "/services" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "All Products", href: "/products" },
      { label: "JobMail AI", href: "/products/jobmail" },
      { label: "PostGenius AI", href: "/products/postgenius" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/cogniq_ai",
    src: "/HeaderFooter/SocialInstagram.svg",
  },
  {
    label: "X",
    href: "https://x.com/cogniq_ai",
    src: "/HeaderFooter/SocialX.svg",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/the-cogniq-ai",
    src: "/HeaderFooter/SocialLinkedin.svg",
  },
];

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="brightness-0 invert">
              <Image
                src="/HeaderFooter/FooterCompanyLogo.svg"
                alt="Cogniq AI"
                width={140}
                height={30}
                className="h-[28px] w-auto"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-wider text-zinc-500">
              A Cogniq Labs Division
            </p>
            <p className="mt-5 max-w-xs text-sm leading-6 text-zinc-400">
              Building intelligent AI apps that transform how you interact with
              technology.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-zinc-900 transition-colors hover:bg-[color:var(--brand-600)]"
                >
                  <Image
                    src={s.src}
                    alt={s.label}
                    width={16}
                    height={16}
                    className="h-4 w-4 invert"
                  />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold text-white">{col.title}</h4>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-zinc-800 pt-6 text-xs text-zinc-500 md:flex-row md:items-center">
          <p>© 2026 Cogniq AI. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-zinc-300">
              Terms of service
            </Link>
            <span className="text-zinc-700">·</span>
            <Link href="#" className="hover:text-zinc-300">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
