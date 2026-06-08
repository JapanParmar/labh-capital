import { useState } from "react";

export function Consultation() {
  const [sent, setSent] = useState(false);
  return (
    <div id="consult" className="relative overflow-hidden">
      <div className="relative grid lg:grid-cols-[1fr_1.1fr] gap-12">
        <div>
          <h3 className="text-heading font-medium leading-tight text-obsidian">
            Request access.
          </h3>
          <p className="font-sans text-body text-graphite mt-6 max-w-md leading-relaxed">
            Three pathways. One discreet conversation with a senior strategist at our Ahmedabad desk.
          </p>
          <div className="mt-10 space-y-6">
            {[
              { t: "Wealth Blueprint", d: "Personalized long-horizon compounding plan." },
              { t: "Strategy Session", d: "Deep-dive analysis of your existing portfolio." },
              { t: "Investment Journey", d: "Begin a managed relationship under our private mandate." },
            ].map((p) => (
              <div key={p.t} className="flex items-start gap-4">
                <span className="text-obsidian font-bold select-none mt-1">✓</span>
                <div>
                  <h4 className="text-body-lg font-medium text-obsidian">{p.t}</h4>
                  <p className="text-sm text-graphite mt-0.5 leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {!sent ? (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="space-y-5"
          >
            {[
              { l: "Full name", fName: "name", type: "text" },
              { l: "Email address", fName: "email", type: "email" },
              { l: "Mobile (India)", fName: "phone", type: "tel" },
              { l: "Investable corpus (₹)", fName: "corpus", type: "text" },
            ].map((f) => (
              <label key={f.fName} className="block text-left">
                <span className="text-label uppercase tracking-wider text-graphite">{f.l}</span>
                <input
                  type={f.type} name={f.fName} required
                  data-cursor="Type"
                  className="mt-2 w-full bg-paper border border-obsidian rounded-[160px] px-5 py-3 outline-none focus:bg-sand/20 transition text-obsidian text-base font-normal"
                />
              </label>
            ))}
            <label className="block text-left">
              <span className="text-label uppercase tracking-wider text-graphite">Pathway</span>
              <select 
                name="path" 
                data-cursor="Choose" 
                className="mt-2 w-full bg-paper border border-obsidian rounded-[160px] px-5 py-3 outline-none focus:bg-sand/20 transition text-obsidian text-base font-normal appearance-none"
              >
                <option>Request Wealth Blueprint</option>
                <option>Request Strategy Session</option>
                <option>Start Investment Journey</option>
              </select>
            </label>
            <button
              type="submit"
              data-cursor="Submit"
              className="mt-4 btn-primary w-full md:w-auto cursor-pointer"
            >
              Initiate Access →
            </button>
            <p className="text-caption text-graphite mt-2 leading-relaxed">
              By submitting you consent to be contacted by a Labh Capital strategist. We respect discretion; data is never shared.
            </p>
          </form>
        ) : (
          <div className="flex flex-col items-start justify-center gap-6 py-12 text-left">
            <div className="size-12 rounded-[160px] border border-obsidian flex items-center justify-center text-obsidian font-mono font-medium text-lg">✓</div>
            <h4 className="text-heading text-obsidian">Access requested.</h4>
            <p className="font-sans text-body text-graphite max-w-md leading-relaxed">
              A senior strategist will reach out within one business day from our Ahmedabad desk to set up your private briefing.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
