import Image from "next/image";
import Link from "next/link";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { ArrowRightIcon, BoltIcon } from "./components/icons";

const services = [
  {
    icon: "/HomePage/OurServicesCustomer.svg",
    title: "AI-Powered Customer Service",
    description:
      "Automate 80% of routine queries and turn your support center into a revenue driver.",
  },
  {
    icon: "/HomePage/OurServicesScheduling.svg",
    title: "Automated Scheduling & Operations",
    description:
      "Eliminate no-shows and recover thousands in lost revenue with intelligent automation.",
  },
  {
    icon: "/HomePage/OurServicesInventory.svg",
    title: "Intelligent Inventory Management",
    description:
      "Prevent stockouts and make data-driven decisions with predictive forecasting.",
  },
  {
    icon: "/HomePage/OurServicesTools.svg",
    title: "Micro Tools & Extensions",
    description:
      "Lightweight tools powered by AI to boost productivity.",
  },
];

const whyChooseUs = [
  {
    icon: "/HomePage/WhyUsHandshake.svg",
    title: "High-Trust Engineering",
    description: "Research-backed methods with transparent communication.",
  },
  {
    icon: "/HomePage/WhyUsScale.svg",
    title: "Built for Scale",
    description: "Your product grows without breaking.",
  },
  {
    icon: "/HomePage/WhyUsAI.svg",
    title: "Gen AI Expertise",
    description: "Deep experience with LLMs and custom AI.",
  },
  {
    icon: "/HomePage/WhyUsDesign.svg",
    title: "User-Centered Design",
    description: "Every feature is intuitive and purposeful.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "Understand challenges and design a strategic AI roadmap.",
    image: "/HomePage/ProcessDiscovery.png",
  },
  {
    step: "02",
    title: "Design & Prototype",
    description: "Detailed wireframes and interactive prototypes.",
    image: "/HomePage/ProcessDesign.png",
  },
  {
    step: "03",
    title: "Development & Testing",
    description: "Rigorous testing and continuous collaboration.",
    image: "/HomePage/ProcessDevelopment.png",
  },
  {
    step: "04",
    title: "Launch & Growth",
    description: "Deploy and optimize for continued success.",
    image: "/HomePage/ProcessLaunch.png",
  },
];

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] bg-no-repeat"
            style={{
              backgroundImage: "url('/HomePage/HeroSectionBG.svg')",
              backgroundSize: "100% 100%",
              backgroundPosition: "top center",
            }}
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-32 sm:pt-32 sm:pb-40">
            {/* Floating icon badges */}
            <div className="absolute left-2 top-36 hidden h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-zinc-200/60 sm:flex animate-drift">
              <Image
                src="/HomePage/MagicSparklesHero.svg"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6"
              />
            </div>
            <div className="absolute right-2 top-44 hidden h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-zinc-200/60 sm:flex animate-drift [animation-delay:1.5s]">
              <Image
                src="/HomePage/BullsEyeHero.svg"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7"
              />
            </div>
            <div className="absolute right-10 top-72 hidden h-10 w-10 items-center justify-center rounded-xl bg-white shadow-md shadow-zinc-200/60 md:flex">
              <Image
                src="/HomePage/MagicSparklesHero.svg"
                alt=""
                width={18}
                height={18}
                className="h-[18px] w-[18px]"
              />
            </div>

            <div className="relative mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl md:text-[56px] md:leading-[1.1]">
                Building{" "}
                <span className="text-[color:var(--brand-600)]">Intelligent</span>
                , scalable AI solutions for the{" "}
                <span className="text-[color:var(--brand-600)]">Next</span>{" "}
                Generation
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg">
                Your premier AI &amp; Software engineering partner — transforming
                ideas into reliable, high-performance products.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                <Link
                  href="/services"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-900 shadow-sm transition-colors hover:border-[color:var(--brand-300)] hover:text-[color:var(--brand-700)]"
                >
                  Explore our services
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[color:var(--brand-600)] px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[color:var(--brand-700)]"
                >
                  Book a Strategy Call
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section-soft">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
            <div className="relative">
              <div className="absolute -left-2 top-1/2 hidden h-40 w-2 -translate-y-1/2 rounded-full bg-[color:var(--brand-600)] sm:block" />
              <div className="overflow-hidden rounded-2xl bg-zinc-200 shadow-lg">
                <Image
                  src="/HomePage/HomeAboutUsRobotHandImage.png"
                  alt="Robotic hand with AI circuitry"
                  width={720}
                  height={520}
                  className="h-[340px] w-full object-cover"
                />
              </div>
            </div>
            <div>
              <span className="inline-flex items-center rounded-full bg-[color:var(--brand-100)] px-3 py-1 text-xs font-medium tracking-wide text-[color:var(--brand-700)]">
                ABOUT US
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
                <span className="text-[color:var(--brand-600)]">
                  Engineering Trust
                </span>
                .{" "}
                <span className="text-[color:var(--brand-600)]">
                  Delivering Intelligence.
                </span>
              </h2>
              <h3 className="mt-5 text-xl font-semibold text-zinc-900">
                At Cogniq AI
              </h3>
              <p className="mt-4 text-[15px] leading-7 text-zinc-600">
                we don&apos;t just develop features, we build{" "}
                <span className="font-semibold text-zinc-900">full-scale</span>{" "}
                AI systems designed for clarity, transparency, and long-term
                growth. From startups to enterprises, we partner with teams that
                want to innovate without compromising on{" "}
                <span className="font-semibold text-zinc-900">quality</span>.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex h-11 items-center gap-2 rounded-full bg-[color:var(--brand-600)] px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[color:var(--brand-700)]"
              >
                Know more about Us
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <h2 className="inline-flex items-center text-sm font-semibold tracking-[0.18em] text-zinc-900">
              OUR SERVICES
              <span className="ml-3 inline-block h-0.5 w-10 bg-[color:var(--brand-600)]" />
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] text-zinc-500">
              Solve your biggest challenges with end-to-end AI solutions.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl bg-[color:var(--brand-soft)] p-6 transition-shadow hover:shadow-md"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[color:var(--brand-600)]">
                    <Image
                      src={service.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 brightness-0 invert"
                    />
                  </div>
                  <h3 className="mt-5 text-[15px] font-semibold text-[color:var(--brand-700)]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--brand-600)] hover:text-[color:var(--brand-700)]"
              >
                View all Services
                <Image
                  src="/HomePage/Arrow 2.svg"
                  alt=""
                  width={14}
                  height={14}
                  className="h-3.5 w-3.5"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="section-soft">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
              <div>
                <h2 className="inline-flex items-center text-sm font-semibold tracking-[0.18em] text-zinc-900">
                  WHY CHOOSE US
                  <span className="ml-3 inline-block h-0.5 w-10 bg-[color:var(--brand-600)]" />
                </h2>
                <p className="mt-5 text-[15px] text-zinc-500">
                  Passion for precision, commitment to quality.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {whyChooseUs.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm"
                  >
                    <div
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        background:
                          "linear-gradient(135deg, #5b3ee0 0%, #794cfa 100%)",
                      }}
                    >
                      <Image
                        src={item.icon}
                        alt=""
                        width={22}
                        height={22}
                        className="h-[22px] w-[22px] brightness-0 invert"
                      />
                    </div>
                    <div className="pt-0.5">
                      <h3 className="text-sm font-semibold text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-zinc-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* OUR PROCESS */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
              <h2 className="inline-flex items-center text-sm font-semibold tracking-[0.18em] text-zinc-900">
                OUR PROCESS
                <span className="ml-3 inline-block h-0.5 w-10 bg-[color:var(--brand-600)]" />
              </h2>
              <p className="max-w-xs text-sm text-zinc-500">
                From concept to creation, seamlessly.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {process.map((item) => (
                <div
                  key={item.step}
                  className="group relative overflow-hidden rounded-2xl bg-zinc-900"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={800}
                    height={500}
                    className="h-[260px] w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/30 to-transparent" />
                  <div className="absolute left-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-semibold text-zinc-900">
                    {item.step}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* UNLOCK AI POTENTIAL BANNER */}
        <section className="bg-[color:var(--brand-soft)]">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--brand-600)] text-white">
                <BoltIcon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-zinc-900">
                  Unlock AI Potential
                </p>
                <p className="text-xs text-zinc-500">
                  Discover how we can transform your operations
                </p>
              </div>
            </div>
            <Link
              href="/services"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[color:var(--brand-300)] bg-white px-5 text-sm font-medium text-[color:var(--brand-700)] transition-colors hover:border-[color:var(--brand-600)] hover:bg-[color:var(--brand-50)]"
            >
              Explore Solutions
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src="/HomePage/ReadyToTransform.jpg"
                alt="Team collaborating around a whiteboard"
                width={1600}
                height={600}
                className="h-[340px] w-full object-cover"
              />
              <div className="absolute inset-0 bg-zinc-950/55" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Ready to transform Your Workflow?
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-6 text-zinc-200 sm:text-base">
                  Let&apos;s build a clear, actionable roadmap to solve your
                  biggest operational challenges with AI
                </p>
                <Link
                  href="/contact"
                  className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-[color:var(--brand-600)] px-6 text-sm font-medium text-white shadow-lg transition-colors hover:bg-[color:var(--brand-700)]"
                >
                  Book a Strategy Call
                  <Image
                    src="/OurLabPage/Arrow 1.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="h-3.5 w-3.5 invert"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
