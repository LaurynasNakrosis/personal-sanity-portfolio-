import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "40 Cakes Wholesale case study | Laurynas Nakrosis",
  description:
    "How I designed, built and run a B2B ordering platform for a London wholesale cake business, replacing phone and paper orders.",
};

const stack = [
  "Next.js 14",
  "React",
  "TypeScript",
  "MongoDB / Mongoose",
  "Tailwind CSS",
  "shadcn/ui",
  "Zustand",
  "Auth.js",
  "React Hook Form + Zod",
  "Stripe",
  "PayPal",
  "Resend + React Email",
  "UploadThing",
  "Vercel",
];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg sm:text-xl font-semibold text-[#F7AB0A]">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base leading-relaxed text-gray-200">{children}</div>
    </section>
  );
}

export default function FortyCakesCaseStudy() {
  return (
    <main className="relative z-10 min-h-screen bg-[rgb(36,36,36)] text-white">
      <div className="max-w-3xl mx-auto px-6 py-16 space-y-12">
        <Link href="/#projects" className="text-sm text-gray-400 hover:text-[#F7AB0A]">
          ← Back to projects
        </Link>

        <header className="space-y-4">
          <p className="uppercase tracking-[6px] text-gray-500 text-xs sm:text-sm">Case study</p>
          <h1 className="text-3xl sm:text-4xl font-bold">40 Cakes Wholesale</h1>
          <p className="text-gray-300 text-base sm:text-lg">
            A B2B ordering platform for a London wholesale cake business. I designed, built and still run it
            on my own, from the first conversation with the client to production.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400">
            <span>Role: sole developer</span>
            <span>2024 to present</span>
            <span>Live in production</span>
          </div>
          <a
            href="https://www.40cakeswholesales.co.uk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-[#F7AB0A] underline underline-offset-4 hover:opacity-80"
          >
            Visit the live site
          </a>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            ["~6x", "monthly sales since launch"],
            ["0", "phone or paper orders needed"],
            ["30 min", "stock hold while ordering"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-lg border border-gray-700 p-4 text-center">
              <p className="text-2xl font-bold text-[#F7AB0A]">{value}</p>
              <p className="text-xs text-gray-400 mt-1">{label}</p>
            </div>
          ))}
        </div>

        <Section title="The problem">
          <p>
            The business took wholesale orders by phone and wrote them down with pen and paper. That worked for
            a handful of customers, but it capped how many orders they could take, made payments hard to track
            and left room for mistakes in what was promised to whom.
          </p>
        </Section>

        <Section title="What I built">
          <ul className="list-disc pl-5 space-y-2">
            <li>A product catalogue with wholesale pricing and a £150 minimum order.</li>
            <li>Customer accounts, sign-in and user roles, so staff and buyers see different things.</li>
            <li>Checkout with Stripe and PayPal, delivery or pickup selection, refunds and store credit.</li>
            <li>An admin dashboard to manage products, stock and orders through preparation, payment and delivery.</li>
            <li>Automatic emails at each step, so customers know where their order is.</li>
          </ul>
        </Section>

        <Section title="The interesting problem: not selling stock twice">
          <p>
            Wholesale buyers order in large quantities, and some products run low. If two customers were
            checking out at the same time, both could buy the last units, and one order would fail after
            the customer thought it was confirmed.
          </p>
          <p>
            I spotted this risk while building the checkout, before it ever happened. When someone starts
            ordering a low-stock item, the platform reserves it and marks it as in progress. A timer then runs
            for 30 minutes, a window the client chose because wholesale orders take longer to put together.
            If the order is paid, the stock is gone. If not, it goes back to available automatically.
          </p>
        </Section>

        <Section title="Decisions and trade-offs">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <span className="font-semibold">Next.js with server-side rendering</span> keeps the catalogue fast
              and always up to date, with caching where data changes rarely.
            </li>
            <li>
              <span className="font-semibold">MongoDB</span> fits products and orders whose shape changed often
              while the client and I worked out the details.
            </li>
            <li>
              <span className="font-semibold">Zod validation on both client and server</span>, so a bad order
              can never reach the database even if someone bypasses the form.
            </li>
            <li>
              <span className="font-semibold">Two payment providers</span> because some trade customers prefer
              PayPal, and losing a wholesale order over payment choice costs more than the extra integration.
            </li>
          </ul>
        </Section>

        <Section title="Results">
          <p>
            The platform fully replaced phone and paper ordering. The business can now take far more orders and
            larger ones, with payments, preparation and delivery tracked in one place. Monthly sales have grown
            roughly sixfold since launch.
          </p>
          <p>
            Working directly with the owner taught me to turn loose requests into clear features, explain
            technical trade-offs in plain language and own a system that a real business depends on every day.
          </p>
        </Section>

        <Section title="Tech stack">
          <div className="flex flex-wrap gap-2">
            {stack.map((item) => (
              <span key={item} className="rounded-full border border-gray-600 px-3 py-1 text-xs text-gray-300">
                {item}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500">The code is private because it belongs to the client.</p>
        </Section>

        <Link href="/#contactme" className="inline-block text-sm text-[#F7AB0A] underline underline-offset-4">
          Want to talk about it? Get in touch
        </Link>
      </div>
    </main>
  );
}
