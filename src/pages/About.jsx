import {
  ArrowRight,
  HeartHandshake,
  Package,
  ShieldCheck,
  Star,
  Truck,
  UsersRound,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

const stats = [
  { value: "20K+", label: "Products", Icon: Package },
  { value: "50K+", label: "Happy Customers", Icon: UsersRound },
  { value: "4.9", label: "Avg. Rating", Icon: Star },
  { value: "99%", label: "On-time Delivery", Icon: Truck },
];

const values = [
  {
    title: "Trust",
    description:
      "Every product is verified for quality and authenticity before listing.",
    Icon: ShieldCheck,
  },
  {
    title: "Speed",
    description:
      "We obsess over delivery times so your orders arrive when promised.",
    Icon: Truck,
  },
  {
    title: "Community",
    description:
      "Built around real customer feedback, not just business metrics.",
    Icon: HeartHandshake,
  },
  {
    title: "Quality",
    description:
      "We curate the best — no filler, no junk, just great products.",
    Icon: Star,
  },
];

const team = [
  { name: "Aryan Shah", role: "Founder & CEO", initial: "A", color: "bg-[#c8f400] text-black" },
  { name: "Priya Mehta", role: "Head of Product", initial: "P", color: "bg-blue-500 text-white" },
  { name: "Rohan Verma", role: "Lead Engineer", initial: "R", color: "bg-purple-500 text-white" },
  { name: "Sneha Kapoor", role: "Design Director", initial: "S", color: "bg-rose-500 text-white" },
];

const About = () => {
  return (
    <main className="w-full overflow-hidden bg-[#0b0b0b] px-4 pb-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1440px]">
        <section className="flex flex-col items-center px-2 pb-14 pt-12 text-center sm:px-6 sm:pb-20 sm:pt-16">
          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-[22px] bg-[#c8f400] text-black sm:mb-9 sm:h-20 sm:w-20">
            <Zap size={34} fill="currentColor" strokeWidth={2.5} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            About <span className="text-[#c8f400]">SkyMart</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-[#777] sm:mt-7 sm:text-lg sm:leading-8 md:text-xl">
            SkyMart is a next-generation e-commerce platform built to make online
            shopping fast, fair, and enjoyable — for everyone.
          </p>

          <div className="mt-12 grid w-full max-w-[1220px] grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-4">
            {stats.map(({ value, label, Icon }) => (
              <article
                key={label}
                className="flex min-h-36 flex-col items-center justify-center rounded-[22px] border border-[#d1d1d1] bg-[#111] px-3 py-5 sm:min-h-44 sm:rounded-[25px] sm:py-7"
              >
                <Icon className="mb-3 text-[#c8f400]" size={25} />
                <p className="text-3xl font-bold sm:text-4xl">{value}</p>
                <p className="mt-1 text-sm text-[#666] sm:mt-2 sm:text-base">
                  {label}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] border border-[#d1d1d1] bg-[#111] px-5 py-7 sm:rounded-[32px] sm:px-8 sm:py-10 md:px-12 md:py-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Story
          </h2>
          <div className="mt-5 space-y-4 text-base leading-7 text-[#858585] sm:mt-7 sm:space-y-5 sm:text-lg sm:leading-8">
            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked ourselves:
              what if shopping online was actually <em>enjoyable</em>?
            </p>
            <p>
              Three years later, SkyMart serves over 50,000 customers across the
              country. We stock electronics, fashion, jewelry, and everyday
              essentials — all at prices that don&apos;t require a second
              mortgage.
            </p>
            <p>
              We&apos;re still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight sm:mb-10 sm:text-4xl">
            What We Stand For
          </h2>
          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {values.map(({ title, description, Icon }, index) => (
              <article
                key={title}
                className={`flex items-start gap-4 rounded-[22px] border bg-[#111] p-5 sm:gap-6 sm:rounded-[25px] sm:px-8 sm:py-7 ${
                  index === 1 ? "border-[#465400]" : "border-[#d1d1d1]"
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#23290e] text-[#c8f400] sm:h-[60px] sm:w-[60px]">
                  <Icon size={25} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#777] sm:text-lg sm:leading-8">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pb-14 sm:pb-20">
          <h2 className="mb-8 text-center text-3xl font-bold tracking-tight sm:mb-10 sm:text-4xl">
            Meet the Team
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {team.map(({ name, role, initial, color }) => (
              <article
                key={name}
                className="flex min-h-48 flex-col items-center justify-center rounded-[22px] border border-[#d1d1d1] bg-[#111] px-2 py-6 text-center sm:min-h-52 sm:rounded-[25px]"
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-[20px] text-2xl font-semibold sm:mb-5 sm:h-[72px] sm:w-[72px] sm:rounded-[24px] sm:text-3xl ${color}`}
                >
                  {initial}
                </div>
                <h3 className="text-base font-semibold sm:text-xl">{name}</h3>
                <p className="mt-1 text-sm text-[#666] sm:text-base">{role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[26px] border border-[#465400] px-5 py-10 text-center sm:rounded-[32px] sm:px-8 sm:py-12 md:py-14">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to shop?
          </h2>
          <p className="mt-4 text-base text-[#777] sm:mt-5 sm:text-lg">
            Explore thousands of products at unbeatable prices.
          </p>
          <Link
            to="/products"
            className="mt-7 inline-flex min-h-14 items-center justify-center gap-3 rounded-[20px] bg-[#c8f400] px-7 text-base font-semibold text-black transition-colors hover:bg-[#d7ff00] sm:mt-9 sm:min-h-16 sm:gap-4 sm:px-10 sm:text-xl"
          >
            Browse Products
            <ArrowRight size={22} />
          </Link>
        </section>
      </div>
    </main>
  );
};

export default About;
