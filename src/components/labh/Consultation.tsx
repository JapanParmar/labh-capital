import { useState } from "react";

export function Consultation() {
  const [sent, setSent] = useState(false);
  return (
    <div id="consult" className="relative overflow-hidden bg-white text-forest p-8 rounded-3xl border border-sage/10 shadow-sm">
      <div className="relative grid lg:grid-cols-[1.1fr_1fr] gap-12">
        <div className="text-left space-y-6">
          <div className="inline-block bg-emerald/10 text-emerald text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
            Initiate Access
          </div>
          <h3 className="text-3xl font-display font-medium leading-tight text-forest">
            Request an audience.
          </h3>
          <p className="font-sans text-base text-sage leading-relaxed max-w-md">
            Three distinct pathways. One private briefing with a senior strategist at our Ahmedabad desk (Astra House, CG Road).
          </p>
          <div className="space-y-6 pt-4">
            {[
              { t: "Wealth Blueprint", d: "A structured, long-horizon allocation model matching your asset size." },
              { t: "Strategy Audit", d: "A comprehensive deep-dive into your existing mutual funds, PMS, and direct stocks." },
              { t: "Managed Mandate", d: "Establish a private advisory relationship with our execution rails." },
            ].map((p) => (
              <div key={p.t} className="flex items-start gap-4">
                <span className="size-6 bg-emerald/10 text-emerald rounded-full flex items-center justify-center font-bold text-xs shrink-0 select-none mt-1">✓</span>
                <div>
                  <h4 className="text-lg font-bold text-forest">{p.t}</h4>
                  <p className="text-sm text-sage mt-1 leading-relaxed">{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-canvas/30 p-6 rounded-2xl border border-sage/10">
          {!sent ? (
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="space-y-5"
            >
              {[
                { l: "Full Name", fName: "name", type: "text", p: "e.g. Rajesh Patel" },
                { l: "Email Address", fName: "email", type: "email", p: "e.g. rajesh@patelholding.com" },
                { l: "Mobile Number", fName: "phone", type: "tel", p: "e.g. +91 98250 12345" },
                { l: "Investable Corpus (₹)", fName: "corpus", type: "text", p: "e.g. ₹5 Crores" },
              ].map((f) => (
                <label key={f.fName} className="block text-left">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-2 block">{f.l}</span>
                  <input
                    type={f.type} name={f.fName} required placeholder={f.p}
                    data-cursor="Type"
                    className="w-full bg-white border border-sage/20 rounded-xl px-4 py-3 outline-none focus:border-emerald transition text-forest text-sm font-sans placeholder:text-sage/40"
                  />
                </label>
              ))}
              <label className="block text-left">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-2 block">Requested Pathway</span>
                <select 
                  name="path" 
                  data-cursor="Choose" 
                  className="w-full bg-white border border-sage/20 rounded-xl px-4 py-3 outline-none focus:border-emerald transition text-forest text-sm font-sans appearance-none"
                >
                  <option>Request Wealth Blueprint</option>
                  <option>Request Strategy Audit</option>
                  <option>Start Private Managed Mandate</option>
                </select>
              </label>
              
              <button
                type="submit"
                data-cursor="Submit"
                className="btn-primary w-full mt-4"
              >
                Initiate Private Audit
              </button>
              <p className="text-[11px] text-sage/80 mt-3 leading-relaxed text-center font-sans">
                We respect your discretion. Your data is encrypted and remains strictly confidential.
              </p>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-center gap-6 py-12 text-center">
              <div className="size-16 bg-emerald/10 text-emerald rounded-full flex items-center justify-center text-2xl font-bold">✓</div>
              <h4 className="text-xl text-forest font-bold">Audit Request Sent.</h4>
              <p className="font-sans text-sm text-sage max-w-sm leading-relaxed">
                Thank you. A senior wealth manager will call you within one business day from our Ahmedabad desk to schedule your strategy briefing.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
