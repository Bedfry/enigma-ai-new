import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell, StartCta } from "@/components/site/SiteShell";
import { organizationLd, seo, softwareLd, SITE_URL } from "@/lib/seo";

const FAQ = [
  {
    q: "Is ENIGMA AI really a free AI website builder?",
    a: "Yes. Generating websites with ENIGMA is free and there are no paid subscriptions.",
  },
  {
    q: "Do I need to know how to code?",
    a: "No. You describe the website in plain words, and you change it the same way — by asking.",
  },
  {
    q: "Why do I need an account?",
    a: "Signing in lets ENIGMA save your projects privately, so you can come back to them later. Nobody else can see them.",
  },
  {
    q: "Can I keep the website I generate?",
    a: "Yes. Every project stays saved in your account, and you can download the finished page.",
  },
];

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      path: "/",
      title: "ENIGMA AI — Free AI Website Builder & Generator",
      description:
        "ENIGMA AI is a free AI website builder. Describe the website you want in plain words and the AI website generator builds it live, ready to refine and download.",
      jsonLd: [
        organizationLd,
        softwareLd,
        { "@context": "https://schema.org", "@type": "WebSite", name: "ENIGMA AI", url: SITE_URL },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    }),
  staticData: { sitemap: true },
  component: Index,
});

const STEPS = [
  { n: "01", title: "Describe", body: "Say what you want in plain words, like you would to a designer." },
  { n: "02", title: "Watch", body: "A working website appears beside the chat in about a minute." },
  { n: "03", title: "Refine", body: "Ask for changes, keep every project saved, download when ready." },
];

const HIGHLIGHTS = [
  { title: "Free AI website generator", body: "No subscriptions and no paywall on building websites." },
  { title: "Live preview", body: "See the page as a desktop or phone screen while it is being built." },
  { title: "Private by default", body: "Your projects are saved to your account and visible only to you." },
];

function Index() {
  return (
    <SiteShell>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
        ENIGMA AI · Free AI website builder
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
        Describe it.
        <br />
        <span className="text-primary">Watch it get built.</span>
      </h1>
      <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
        ENIGMA is an AI website builder that turns a sentence into a working website you can see,
        click through and keep improving just by chatting.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          to="/build"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Start building <ArrowRight className="size-4" />
        </Link>
        <Link
          to="/how-it-works"
          className="rounded-lg border px-5 py-3 text-sm font-medium transition-colors hover:bg-accent"
        >
          See how it works
        </Link>
      </div>

      <ol className="mt-20 grid gap-4 sm:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="rounded-xl border bg-card p-5 text-card-foreground">
            <span className="font-mono text-xs text-primary">{s.n}</span>
            <h2 className="mt-2 font-display text-xl font-bold">{s.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
          </li>
        ))}
      </ol>

      <section className="mt-20">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          An AI website generator that stays out of your way
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {HIGHLIGHTS.map((h) => (
            <div key={h.title} className="rounded-xl border p-5">
              <h3 className="font-display text-lg font-bold">{h.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{h.body}</p>
            </div>
          ))}
        </div>
        <Link to="/features" className="mt-5 inline-block text-sm font-medium text-primary hover:underline">
          See all features
        </Link>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-3xl font-bold tracking-tight">Questions people ask</h2>
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
          {FAQ.map((f) => (
            <div key={f.q} className="rounded-xl border bg-card p-5 text-card-foreground">
              <dt className="font-display text-lg font-bold">{f.q}</dt>
              <dd className="mt-1 text-sm text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <StartCta />
    </SiteShell>
  );
}
