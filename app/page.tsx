import { SearchCheck } from "lucide-react";

const foundingOfferFeatures = [
  "Bank connection",
  "Gig income detection",
  "Likely driving expense detection",
  "Real take-home estimate",
  "Estimated tax set-aside",
  "Weekly and monthly profit summaries",
  "Ask GigBooks questions about your numbers",
];

const gigSignals = [
  "DoorDash and other gig-work deposits",
  "Gas purchases",
  "Car repairs",
  "Oil changes",
  "Tires",
  "Insurance",
  "Tolls and parking",
  "Other likely driving expenses",
  "Estimated tax set-aside",
];

const benefits = [
  {
    title: "Real take-home pay",
    body: "See what you actually kept after expenses and estimated taxes - not just what DoorDash deposited.",
  },
  {
    title: "Tax set-aside estimate",
    body: "Know how much you may want to set aside before tax season surprises you.",
  },
  {
    title: "Driving expense clarity",
    body: "Find likely gas, repair, insurance, toll, and car-related expenses without digging through every transaction manually.",
  },
  {
    title: "Profit by week or month",
    body: "See whether gig work is actually worth it over time, not just whether one shift felt busy.",
  },
  {
    title: "Ask questions anytime",
    body: "Ask what you made this week, how much to save for taxes, whether DoorDash was profitable this month, and more.",
  },
];

const faqs = [
  {
    question: "Is GigBooks only for DoorDash drivers?",
    answer:
      "GigBooks is starting with DoorDash drivers, but it is built for gig workers. Over time, it may support Uber Eats, Instacart, Spark, Lyft, Uber, and other gig platforms.",
  },
  {
    question: "Do I need a separate business bank account?",
    answer:
      "No. Most gig workers use a personal bank account. GigBooks is designed to find gig-related income and expenses while ignoring unrelated personal transactions by default.",
  },
  {
    question: "Will GigBooks file my taxes?",
    answer:
      "No. GigBooks does not file your taxes. It helps you understand your gig income, likely driving expenses, real take-home pay, and estimated tax set-aside so you are more prepared.",
  },
  {
    question: "Is this tax advice?",
    answer:
      "No. GigBooks gives estimates and organization tools. For tax advice specific to your situation, you should talk to a qualified tax professional.",
  },
  {
    question: "What makes this different from mileage trackers?",
    answer:
      "Mileage trackers help you track miles. GigBooks helps you understand what you actually kept after gig income, expenses, mileage-related costs, and estimated taxes. The goal is not just tracking. The goal is clarity.",
  },
];

const questions = [
  "What did I actually make this week?",
  "How much should I save for taxes?",
  "Was DoorDash profitable this month?",
  "How much did I spend on gas?",
  "Am I making enough per hour after expenses?",
];

export default function Home() {
  return (
    <main className="bg-[#fbfaf4] text-[#151812]">
      <Hero />
      <SimpleValue />
      <PainSection />
      <DemoSection />
      <HowItWorks />
      <Benefits />
      <EmotionalPain />
      <Pricing />
      <FAQ />
      <FinalCTA />
    </main>
  );
}

function Header() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
      <a
        href="#top"
        className="flex items-center gap-3 rounded-full focus:outline-none focus:ring-2 focus:ring-[#1f5138] focus:ring-offset-4 focus:ring-offset-[#fbfaf4]"
        aria-label="GigBooks home"
      >
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[#1f5138] text-sm font-bold text-[#f6c86d] shadow-sm">
          GB
        </span>
        <span className="text-xl font-bold tracking-tight">GigBooks</span>
        <span className="hidden text-sm font-normal text-[#727060] sm:inline">
          by Olive
        </span>
      </a>
      <nav className="hidden items-center gap-7 text-sm font-bold text-[#585746] md:flex">
        <a className="hover:text-[#1f5138]" href="#how-it-works">
          How it works
        </a>
        <a className="hover:text-[#1f5138]" href="#pricing">
          Pricing
        </a>
        <a className="hover:text-[#1f5138]" href="#faq">
          FAQ
        </a>
      </nav>
      <a
        href="#pricing"
        className="rounded-full bg-[#151812] px-4 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(22,23,18,0.18)] transition hover:bg-[#14302d] focus:outline-none focus:ring-2 focus:ring-[#1f5138] focus:ring-offset-4 focus:ring-offset-[#fbfaf4]"
      >
        Get Early Access
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="overflow-hidden">
      <Header />
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] w-full max-w-7xl items-center gap-10 px-5 pb-12 pt-6 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pb-14">
        <div className="max-w-3xl">
          <h1 className="max-w-4xl text-5xl font-bold leading-[0.95] tracking-normal text-[#151812] sm:text-5xl lg:text-5xl">
            Know what you actually make from gig work.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-8 text-[#525143] sm:text-xl">
            Connect your bank. GigBooks finds your gig income, likely driving expenses, and estimated tax set-aside so you can see what you actually keep.
          </p>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#pricing"
              className="rounded-full bg-[#1f5138] px-6 py-4 text-center text-base font-bold text-white shadow-[0_16px_34px_rgba(31,81,56,0.24)] transition hover:bg-[#183f2c] focus:outline-none focus:ring-2 focus:ring-[#f6c86d] focus:ring-offset-4 focus:ring-offset-[#fbfaf4]"
            >
              Get Early Access
            </a>
            <p className="max-w-xs text-sm font-bold leading-6 text-[#565344]">
              Less than one decent shift to understand your numbers all year.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-10 top-10 h-56 w-56 rounded-full bg-[#f6c86d]/30 blur-3xl" />
          <div className="absolute -right-8 bottom-8 h-56 w-56 rounded-full bg-[#1f5138]/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-[#ded7bc] bg-[#fffefa] p-4 shadow-[0_30px_90px_rgba(44,40,24,0.18)] sm:p-5">
            <div className="rounded-[1.5rem] bg-[#151812] p-5 text-white">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#f6c86d]">
                    This week
                  </p>
                  <p className="text-sm text-white/60">Gig income summary</p>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-white/80">
                  Live estimate
                </span>
              </div>
              <div className="grid gap-3">
                <Metric label="Gig income found" value="$1,240" />
                <Metric label="Likely gig expenses" value="-$211" muted />
                <Metric label="Estimated tax set-aside" value="-$345" muted />
              </div>
              <div className="mt-6 rounded-2xl bg-[#f6c86d] p-5 text-[#151812]">
                <p className="text-sm font-bold uppercase tracking-[0.16em]">
                  You kept about
                </p>
                <p className="mt-2 text-5xl font-bold tracking-tight">$684</p>
                <p className="mt-4 text-sm font-bold leading-6">
                  Transfer $345 to savings and review your highest-profit days
                  before your next shift.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3">
      <span className={muted ? "text-white/62" : "font-bold text-white"}>
        {label}
      </span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function SimpleValue() {
  return (
    <section className="border-y border-[#e2dcc7] bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
          You work hard for your money.
        </h2>
        <div className="space-y-5 text-xl leading-8 text-[#525143]">
          <p>
            But after gas, car costs, mileage, insurance, repairs, and taxes,
            the number DoorDash deposits into your account is not the number you
            actually keep.
          </p>
          <p className="text-2xl font-bold text-[#151812]">
            GigBooks helps you see the real number.
          </p>
        </div>
      </div>
    </section>
  );
}

function PainSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <div className="max-w-4xl">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#f6c86d]">
          The deposit is not the answer
        </p>
        <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          You made money. But how much did you actually keep?
        </h2>
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <p className="rounded-3xl bg-white p-7 text-xl leading-8 shadow-sm ring-1 ring-[#e2dcc7]">
          Most gig workers know what they earned. Very few know what they kept.
        </p>
        <p className="rounded-3xl bg-white p-7 text-xl leading-8 shadow-sm ring-1 ring-[#e2dcc7]">
          You might see a $142 DoorDash deposit and think it was a good day.
          But once you factor in gas, car expenses, mileage, and taxes, your
          real profit may be much lower.
        </p>
        <p className="rounded-3xl bg-[#1f5138] p-7 text-xl font-bold leading-8 text-white shadow-sm">
          GigBooks gives you the number that actually matters: your real
          take-home pay.
        </p>
      </div>
    </section>
  );
}

function DemoSection() {
  return (
    <section className="bg-[#151812] px-5 py-20 text-white sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#f6c86d]">
            Ask GigBooks
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            What did I actually make from DoorDash this week?
          </h2>
        </div>
        <div className="rounded-[2rem] bg-white p-5 text-[#151812] shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#1f5138]">
            Answer
          </p>
          <p className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
            You kept about <span className="text-[#151812]">$684</span>.
          </p>
          <p className="mt-6 text-xl leading-8 text-[#525143]">
            DoorDash paid you <strong>$1,240</strong>. GigBooks found about{" "}
            <strong>$211</strong> in driving-related expenses and estimates you
            should set aside around <strong>$345</strong> for taxes.
          </p>
          <div className="mt-6 rounded-2xl bg-[#fbfaf4] p-5 text-base font-bold leading-7 ring-1 ring-[#e2dcc7]">
            Your next move: transfer <strong>$345</strong> to savings and
            review your highest-profit days before your next shift.
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#f6c86d]">
            How it works
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Connect your bank. GigBooks filters out the noise.
          </h2>
          <div className="mt-7 space-y-5 text-xl leading-8 text-[#525143]">
            <p>
              Most gig workers use a personal bank account, which means
              DoorDash deposits, gas, groceries, rent, coffee, subscriptions,
              and random personal spending all live in the same place.
            </p>
            <p>
              GigBooks does not try to become your personal finance app. It
              looks for the transactions that matter to your gig work and
              ignores the rest.
            </p>
          </div>
        </div>
        <div className="rounded-[2rem] border border-[#ded7bc] bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-2xl font-bold">GigBooks looks for:</h3>
          <ul className="mt-6 grid gap-3">
            {gigSignals.map((signal) => (
              <li
                key={signal}
                className="flex items-start gap-3 text-base font-bold leading-7 text-[#343328]"
              >
                <SearchCheck
                  aria-hidden="true"
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#1f5138]"
                  strokeWidth={2.6}
                />
                <span>{signal}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 rounded-2xl bg-[#f6c86d] p-5 text-xl font-bold text-[#151812]">
            Then it turns that into a simple answer: what did you actually keep?
          </p>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#1f5138]">
            Benefits
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            See the numbers that actually matter.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <article
              key={benefit.title}
              className="rounded-3xl border border-[#e2dcc7] bg-[#fbfaf4] p-5"
            >
              <h3 className="text-xl font-bold">{benefit.title}</h3>
              <p className="mt-4 text-sm leading-6 text-[#565344]">
                {benefit.body}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-[2rem] bg-[#151812] p-6 text-white sm:p-8">
          <h3 className="text-2xl font-bold">Ask questions anytime</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {questions.map((question) => (
              <p
                key={question}
                className="rounded-2xl bg-white/8 p-4 text-sm font-bold leading-6 text-white/82"
              >
                {question}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EmotionalPain() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 lg:px-10">
      <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
        Stop guessing if the work is worth it.
      </h2>
      <div className="mx-auto mt-7 max-w-3xl space-y-5 text-xl leading-8 text-[#525143]">
        <p>
          Gig work can feel productive because money keeps coming in. But
          deposits do not tell the full story.
        </p>
        <p>
          You are also spending gas, adding miles, wearing down your car, and
          building a tax bill in the background.
        </p>
      </div>
      <p className="mx-auto mt-9 max-w-3xl rounded-[2rem] bg-[#1f5138] p-7 text-3xl font-bold leading-tight text-white">
        Am I actually making money, or just turning my car into cash?
      </p>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="bg-[#f1ead3] px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-[#1f5138]">
            Founding Driver Access
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Less than one decent shift to understand what you actually keep.
          </h2>
          <p className="mt-6 text-xl leading-8 text-[#525143]">
            For a one-time <strong>$50 payment</strong>, GigBooks gives founding
            drivers early access for their first year. Track your gig income,
            likely driving expenses, estimated taxes, and real take-home pay
            before the public <strong>$99/year</strong> launch.
          </p>
        </div>
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_24px_70px_rgba(83,70,34,0.14)] sm:p-8">
          <h3 className="text-2xl font-bold">Founding Driver Access</h3>
          <p className="mt-3 text-5xl font-bold tracking-tight">
            $50 one-time
          </p>
          <p className="mt-5 text-base leading-7 text-[#565344]">
            Get your first year of GigBooks early access for $50. Track your
            gig income, likely driving expenses, estimated taxes, and what you
            actually keep all year.
          </p>
          <ul className="mt-6 grid gap-3 text-sm font-bold text-[#343328] sm:grid-cols-2">
            {foundingOfferFeatures.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-[#1f5138]">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href="mailto:hello@olivefinance.app?subject=GigBooks%20Early%20Access"
            className="mt-8 block rounded-full bg-[#1f5138] px-6 py-4 text-center text-base font-bold text-white shadow-[0_16px_34px_rgba(31,81,56,0.24)] transition hover:bg-[#183f2c] focus:outline-none focus:ring-2 focus:ring-[#f6c86d] focus:ring-offset-4 focus:ring-offset-white"
          >
            Get Founding Access &mdash; $50
          </a>
          <p className="mt-4 text-sm leading-6 text-[#565344]">
            No subscription today. Founding access covers your first year.
            Future public pricing is planned at $99/year.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10">
      <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Frequently Asked Questions
      </h2>
      <div className="mt-8 divide-y divide-[#e2dcc7] rounded-[2rem] border border-[#e2dcc7] bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group p-6">
            <summary className="cursor-pointer list-none text-xl font-bold marker:hidden">
              <span className="flex items-center justify-between gap-6">
                {faq.question}
                <span className="text-2xl text-[#1f5138] transition group-open:rotate-45">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-4 max-w-3xl text-base leading-7 text-[#565344]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="px-5 pb-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#151812] px-6 py-16 text-center text-white sm:px-10">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Know what you actually keep.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-white/72">
          Gig work should not feel like a guessing game. Connect your bank. See
          your gig income, driving expenses, estimated taxes, and real take-home
          pay in one place.
        </p>
        <a
          href="#pricing"
          className="mt-8 inline-flex rounded-full bg-[#f6c86d] px-6 py-4 text-base font-bold text-[#151812] shadow-[0_16px_34px_rgba(246,200,109,0.16)] transition hover:bg-[#ffd77f] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-4 focus:ring-offset-[#151812]"
        >
          Get Founding Access &mdash; $50
        </a>
      </div>
    </section>
  );
}
