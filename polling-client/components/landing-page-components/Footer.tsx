import { BarChart3, CheckCircle2, Share2, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";


export default function Footer  ()  {
  return (
    <>
      {/* How it works */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-10">
            How it works
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {[
              {
                step: "1",
                title: "Create a poll",
                body: "Write your question, add options, set an expiry date. Done in under a minute.",
              },
              {
                step: "2",
                title: "Share the link",
                body: "Copy your poll link and send it anywhere — Slack, WhatsApp, email, anywhere.",
              },
              {
                step: "3",
                title: "See live results",
                body: "Watch votes come in and view a full breakdown on your analytics dashboard.",
              },
            ].map((s) => (
              <div key={s.step} className="space-y-3">
                <span className="text-3xl font-bold text-muted-foreground/30">
                  {s.step}
                </span>
                <h3 className="font-semibold text-base">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Features */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-10">
          Features
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            {
              icon: BarChart3,
              title: "Live analytics",
              body: "Real-time vote counts with percentage breakdowns for every option.",
            },
            {
              icon: ShieldCheck,
              title: "Anonymous voting",
              body: "Let people vote freely without logging in, tracked by browser fingerprint.",
            },
            {
              icon: Share2,
              title: "Instant sharing",
              body: "One link, shareable anywhere. No account needed for voters.",
            },
            {
              icon: Zap,
              title: "Auto-expiry",
              body: "Set polls to expire automatically so results stay timely and relevant.",
            },
          ].map((f) => (
            <div
              key={f.title}
              className="flex gap-4 p-5 rounded-xl border border-border bg-card"
            >
              <div className="mt-0.5 shrink-0">
                <f.icon className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-sm">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* CTA */}
      <section className="border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to get answers?
          </h2>
          <p className="text-muted-foreground max-w-sm mx-auto">
            Create your first poll for free. No credit card required.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/signup">
              <Button size="lg" className="px-10">
                Get started free
              </Button>
            </Link>
          </div>
          <div className="flex items-center justify-center gap-4 pt-2 text-xs text-muted-foreground">
            {["Free forever", "No credit card", "Setup in 60s"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between text-xs text-muted-foreground">
          <span>© 2026 Opinio</span>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="hover:text-foreground transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="hover:text-foreground transition-colors"
            >
              Sign up
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}

