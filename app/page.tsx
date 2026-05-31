export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR &amp; People Ops
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track New Hire Onboarding<br />
          <span className="text-[#58a6ff]">Completion Rates</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          A dashboard for HR managers and remote team leads to monitor onboarding tasks, identify bottlenecks, and predict hire success based on early engagement.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $12/mo
        </a>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">✓</div>
            <div className="font-semibold text-white mb-1">Task Completion Dashboard</div>
            <div className="text-sm text-[#8b949e]">See every new hire's progress at a glance across all onboarding steps.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">✓</div>
            <div className="font-semibold text-white mb-1">Bottleneck Analytics</div>
            <div className="text-sm text-[#8b949e]">Pinpoint exactly where hires get stuck so you can fix the process fast.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-[#58a6ff] text-2xl font-bold mb-1">✓</div>
            <div className="font-semibold text-white mb-1">Success Predictions</div>
            <div className="text-sm text-[#8b949e]">ML-based signals flag at-risk hires early so you can intervene before they churn.</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited new hire tracking",
              "Bottleneck analytics & reports",
              "ML-based success predictions",
              "CSV export",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors text-center"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="font-semibold text-white mb-2">Who is this for?</div>
            <div className="text-sm text-[#8b949e]">HR managers, remote team leads, and people ops professionals who want data-driven visibility into new hire onboarding.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="font-semibold text-white mb-2">How does the success prediction work?</div>
            <div className="text-sm text-[#8b949e]">We analyze early engagement signals — task completion speed, login frequency, and milestone timing — to flag hires who may need extra support.</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="font-semibold text-white mb-2">Can I cancel anytime?</div>
            <div className="text-sm text-[#8b949e]">Yes. Cancel your subscription at any time with no penalties. You keep access until the end of your billing period.</div>
          </div>
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Remote Onboarding Tracker. All rights reserved.
      </footer>
    </main>
  );
}
