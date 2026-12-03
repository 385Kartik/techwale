import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import { companyContact } from "@/data/company";
import { POPUP_PRODUCTS, saveLead } from "@/lib/leadsStore";

const DISMISS_KEY = "techwale_popup_dismissed_v1";
const COUNTRY_CODES = [
  { code: "+91", label: "IN +91" },
  { code: "+971", label: "AE +971" },
  { code: "+1", label: "US +1" },
  { code: "+44", label: "GB +44" },
  { code: "+65", label: "SG +65" },
];

export const LeadCapturePopup: React.FC = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedDeliverables, setSelectedDeliverables] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (pathname.startsWith("/admin")) return;
    try {
      if (window.sessionStorage.getItem(DISMISS_KEY) === "1") return;
    } catch {
      // ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 7000);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  const activeProducts = useMemo(
    () => POPUP_PRODUCTS.filter((p) => selectedProducts.includes(p.id)),
    [selectedProducts]
  );

  const availableDeliverables = useMemo(() => {
    const items: { productLabel: string; item: string }[] = [];
    for (const prod of activeProducts) {
      for (const d of prod.deliverables) {
        items.push({ productLabel: prod.label, item: d });
      }
    }
    return items;
  }, [activeProducts]);

  const dismiss = () => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
  };

  const toggleProduct = (id: string) => {
    setError("");
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleDeliverable = (item: string) => {
    setError("");
    setSelectedDeliverables((prev) =>
      prev.includes(item) ? prev.filter((d) => d !== item) : [...prev, item]
    );
  };

  const goToStep2 = () => {
    if (selectedProducts.length === 0) {
      setError("Please select at least one product to continue.");
      return;
    }
    setError("");
    // Keep only deliverables still belonging to selected products
    const validSet = new Set(
      POPUP_PRODUCTS.filter((p) => selectedProducts.includes(p.id)).flatMap((p) => p.deliverables)
    );
    setSelectedDeliverables((prev) => prev.filter((d) => validSet.has(d)));
    setStep(2);
  };

  const goToStep3 = () => {
    setError("");
    setStep(3);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, work email, and phone number.");
      return;
    }
    setSubmitting(true);
    setError("");

    const productLabels = activeProducts.map((p) => p.label);
    await saveLead({
      name: name.trim(),
      email: email.trim(),
      countryCode,
      phone: phone.trim(),
      products: productLabels,
      deliverables: selectedDeliverables,
      source: "popup",
    });

    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  if (!open) return null;

  const progressPct = submitted ? 100 : step === 1 ? 33 : step === 2 ? 66 : 100;
  const whatsappSummary = [
    `Hi TechWale! I just requested a personalised strategy.`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${countryCode} ${phone}`,
    `Products: ${activeProducts.map((p) => p.label).join(", ")}`,
    selectedDeliverables.length > 0 ? `Looking for: ${selectedDeliverables.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  const waHref = `https://wa.me/${companyContact.whatsappNumber}?text=${encodeURIComponent(whatsappSummary)}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="techwale-popup-title"
    >
      <div className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.35)] text-ink">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute right-5 top-5 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-ink hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="techwale-popup-title" className="font-display text-2xl sm:text-3xl font-bold tracking-tight pr-8">
          Let&apos;s Grow your Business
        </h2>
        <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
          Fill in the details below and our team will reach out to you with a personalised WhatsApp &amp; Software Strategy
        </p>

        {/* Progress Bar */}
        {!submitted && (
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <span>Step {step} of 3</span>
              <span>{progressPct}%</span>
            </div>
            <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-leaf transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {submitted ? (
          <div className="mt-6 rounded-2xl bg-paper-2 p-6 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-leaf text-white flex items-center justify-center">
              <Check className="w-6 h-6" strokeWidth={2.5} />
            </div>
            <h3 className="mt-4 font-display text-xl font-bold">Strategy Request Saved!</h3>
            <p className="mt-2 text-sm text-slate-600">
              Thank you, <span className="font-semibold text-ink">{name}</span>. Our Mumbai engineering team will reach
              out shortly for{" "}
              <span className="font-semibold text-ink">{activeProducts.map((p) => p.label).join(", ")}</span>.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white text-sm font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" /> Chat on WhatsApp now
              </a>
              <button
                type="button"
                onClick={dismiss}
                className="px-5 py-3 rounded-xl bg-white ring-1 ring-black/10 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Back to website
              </button>
            </div>
          </div>
        ) : step === 1 ? (
          <div className="mt-6">
            <p className="text-sm font-semibold text-ink mb-3">
              What all are you looking for? <span className="text-red-500">*</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {POPUP_PRODUCTS.map((prod) => {
                const checked = selectedProducts.includes(prod.id);
                return (
                  <button
                    key={prod.id}
                    type="button"
                    onClick={() => toggleProduct(prod.id)}
                    className={`flex items-start gap-3 text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      checked
                        ? "border-leaf bg-emerald-50/70 ring-1 ring-leaf"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        checked ? "bg-leaf border-leaf text-white" : "border-slate-300 bg-white"
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-semibold text-ink leading-snug">{prod.label}</span>
                      <span className="block text-[11px] text-slate-500 mt-0.5 leading-snug">{prod.tagline}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {error && <p className="mt-3 text-xs font-medium text-red-600">{error}</p>}

            <button
              type="button"
              onClick={goToStep2}
              className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#111916] hover:bg-leaf text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ) : step === 2 ? (
          <div className="mt-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-semibold text-ink">
                What we can give you for{" "}
                <span className="text-leaf">{activeProducts.map((p) => p.label.split(" (")[0]).join(", ")}</span>
              </p>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-ink cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Change product
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[280px] overflow-y-auto pr-1">
              {availableDeliverables.map(({ productLabel, item }) => {
                const checked = selectedDeliverables.includes(item);
                return (
                  <button
                    key={`${productLabel}-${item}`}
                    type="button"
                    onClick={() => toggleDeliverable(item)}
                    className={`flex items-start gap-2.5 text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      checked
                        ? "border-leaf bg-emerald-50/70 ring-1 ring-leaf"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                        checked ? "bg-leaf border-leaf text-white" : "border-slate-300 bg-white"
                      }`}
                    >
                      {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium text-ink leading-snug">{item}</span>
                      {activeProducts.length > 1 && (
                        <span className="block text-[10px] text-slate-400 mt-0.5">
                          {productLabel.split(" (")[0]}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={goToStep3}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#111916] hover:bg-leaf text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="popup-name" className="block text-sm font-semibold text-ink mb-1.5">
                Your name <span className="text-red-500">*</span>
              </label>
              <input
                id="popup-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
              />
            </div>

            <div>
              <label htmlFor="popup-email" className="block text-sm font-semibold text-ink mb-1.5">
                Work email <span className="text-red-500">*</span>
              </label>
              <input
                id="popup-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
              />
            </div>

            <div>
              <label htmlFor="popup-phone" className="block text-sm font-semibold text-ink mb-1.5">
                Phone number <span className="text-red-500">*</span>
              </label>
              <div className="flex rounded-xl border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-leaf">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="bg-white px-3 py-3 text-sm font-medium text-ink border-r border-slate-200 focus:outline-none"
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <input
                  id="popup-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="98765 43210"
                  className="flex-1 px-4 py-3 text-sm focus:outline-none"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-red-600">{error}</p>}

            <div className="pt-1 flex gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#111916] hover:bg-leaf disabled:opacity-60 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {submitting ? "Saving..." : "Get Started"} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
