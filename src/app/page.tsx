export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0b] text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0b]/90 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#06b6d4] flex items-center justify-center">
              <span className="text-[#0a0a0b] font-bold text-sm">VS</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">Variation Shield</span>
          </div>
          <a href="#demo" className="bg-white text-[#0a0a0b] px-5 py-2 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
            Book a Demo
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/10 text-[#06b6d4] text-xs font-medium tracking-wide mb-8 uppercase">
            For concreters and civil contractors
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            Scope changes without<br />
            <span className="text-[#06b6d4]">the confrontation</span>
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            Unexpected rock. Extra drainage. Access issues. Every concreter hits variations. 
            Variation Shield makes homeowners sign off digitally before the extra cost becomes a dispute.
          </p>
          <a href="#demo" className="inline-block bg-[#06b6d4] text-[#0a0a0b] px-8 py-4 rounded-full text-base font-semibold hover:bg-[#06b6d4]/90 transition-colors">
            Book a Demo
          </a>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xs font-medium tracking-widest text-[#06b6d4] uppercase mb-12 text-center">
            The Problem
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#18191a] border border-white/10 rounded-xl p-6">
              <div className="text-3xl mb-4 text-[#06b6d4]">1.</div>
              <h3 className="font-semibold text-lg mb-2">You hit a scope change</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                Unexpected rock under the surface. Extra fill needed. A drainage issue nobody could have foreseen.
              </p>
            </div>
            <div className="bg-[#18191a] border border-white/10 rounded-xl p-6">
              <div className="text-3xl mb-4 text-[#06b6d4]">2.</div>
              <h3 className="font-semibold text-lg mb-2">You tell the homeowner</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                "It's going to be $400 extra." They didn't approve it in writing. They're not happy.
              </p>
            </div>
            <div className="bg-[#18191a] border border-white/10 rounded-xl p-6">
              <div className="text-3xl mb-4 text-[#06b6d4]">3.</div>
              <h3 className="font-semibold text-lg mb-2">It becomes a dispute</h3>
              <p className="text-white/50 text-sm leading-relaxed">
                They say you should have known. You say it wasn't in the scope. Arguments, stress, sometimes worse.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xs font-medium tracking-widest text-[#06b6d4] uppercase mb-12 text-center">
            How It Works
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            {[
              {
                step: "01",
                title: "You text the variation in",
                desc: "Hit unexpected rock? One SMS to the agent: \"extra rock needed, $400\". That's it. No forms, no paperwork."
              },
              {
                step: "02",
                title: "Homeowner gets an approval request",
                desc: "The homeowner receives an SMS: \"Variation detected: extra rock removal, $400. Reply YES to approve.\""
              },
              {
                step: "03",
                title: "They reply YES",
                desc: "One word reply. It's captured digitally with a timestamp. The variation is now approved in writing."
              },
              {
                step: "04",
                title: "Job total updates automatically",
                desc: "The variation gets logged to your job record. No disputes. No arguments. Just a paper trail."
              }
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <div className="text-[#06b6d4] font-mono text-sm font-medium w-8 shrink-0 pt-1">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xs font-medium tracking-widest text-[#06b6d4] uppercase mb-12 text-center">
            What You Get
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                title: "Digital variation sign-off",
                desc: "Every variation approval is timestamped and stored. Courts recognise SMS replies."
              },
              {
                title: "One-SMS variation logging",
                desc: "No app to open. No form to fill. Text it in, move on with your day."
              },
              {
                title: "Automatic job total updates",
                desc: "Approved variations roll into the job total. Your records are always accurate."
              },
              {
                title: "Homeowner confidence",
                desc: "They feel consulted, not surprised. Extra costs no longer feel like hidden traps."
              }
            ].map((item) => (
              <div key={item.title} className="bg-[#18191a] border border-white/10 rounded-xl p-6">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6 border-t border-white/5" id="demo">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-xs font-medium tracking-widest text-[#06b6d4] uppercase mb-12 text-center">
            Simple Pricing
          </h2>
          <div className="max-w-sm mx-auto bg-[#18191a] border border-[#06b6d4]/30 rounded-2xl p-8 text-center">
            <div className="text-white/40 text-sm mb-2">Starts at</div>
            <div className="text-5xl font-bold tracking-tight mb-1">
              <span className="text-3xl align-top text-white/60">$</span>397
            </div>
            <div className="text-white/40 text-sm mb-8">per month</div>
            <ul className="text-left space-y-3 mb-8">
              {[
                "Unlimited variation approvals",
                "One-SMS logging",
                "Digital sign-off with timestamp",
                "Automatic job total updates",
                "SMS and voice channels",
                "No dispute, no charge guarantee"
              ].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/70">
                  <svg className="w-4 h-4 text-[#06b6d4] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
            <a href="mailto:jake@emvyai.com" className="block w-full bg-[#06b6d4] text-[#0a0a0b] py-3 rounded-full font-semibold text-sm hover:bg-[#06b6d4]/90 transition-colors">
              Book a Demo
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-white/30 text-xs">
          Built by EmvyAI — AI Consultancy for Australian Tradies and Small Business
        </div>
      </footer>
    </main>
  );
}
