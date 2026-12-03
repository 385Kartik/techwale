import React, { useEffect, useMemo, useState } from "react";
import { Download, Lock, RefreshCw, Search, Trash2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/Icons";
import {
  deleteLead,
  exportLeadsCsv,
  fetchRemoteLeads,
  getLeads,
  hasRemoteWebhook,
  updateLeadStatus,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/leadsStore";

const ADMIN_PIN =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_ADMIN_PIN ?? "techwale2026";
const AUTH_KEY = "techwale_admin_auth_v1";
const STATUS_OPTIONS: LeadStatus[] = ["New", "Contacted", "Demo Scheduled", "Closed"];

export const AdminLeadsPage: React.FC = () => {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [syncing, setSyncing] = useState(false);

  const loadAll = async () => {
    setSyncing(true);
    const local = getLeads();
    const remote = await fetchRemoteLeads();
    if (remote && remote.length > 0) {
      const merged = new Map<string, LeadRecord>();
      for (const item of [...remote, ...local]) {
        merged.set(item.id, item);
      }
      setLeads(Array.from(merged.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    } else {
      setLeads(local);
    }
    setSyncing(false);
  };

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(AUTH_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    if (unlocked) {
      void loadAll();
    }
  }, [unlocked]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setUnlocked(true);
      setPinError("");
      try {
        window.sessionStorage.setItem(AUTH_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setPinError("Incorrect passcode.");
    }
  };

  const filteredLeads = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leads.filter((l) => {
      if (statusFilter !== "All" && l.status !== statusFilter) return false;
      if (!q) return true;
      return (
        l.name.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.phone.toLowerCase().includes(q) ||
        l.products.some((p) => p.toLowerCase().includes(q)) ||
        l.deliverables.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [leads, search, statusFilter]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newCount = leads.filter((l) => l.status === "New").length;
    const demoCount = leads.filter((l) => l.status === "Demo Scheduled").length;
    const productCounts = new Map<string, number>();
    for (const l of leads) {
      for (const p of l.products) {
        productCounts.set(p, (productCounts.get(p) ?? 0) + 1);
      }
    }
    let topProduct = "—";
    let max = 0;
    for (const [k, v] of productCounts.entries()) {
      if (v > max) {
        max = v;
        topProduct = k.split(" (")[0];
      }
    }
    return { total, newCount, demoCount, topProduct };
  }, [leads]);

  if (!unlocked) {
    return (
      <div className="min-h-[75vh] bg-paper flex items-center justify-center px-4 py-20">
        <form
          onSubmit={handleUnlock}
          className="w-full max-w-md rounded-2xl bg-white p-8 shadow-[var(--shadow-lift)] ring-1 ring-black/5"
        >
          <div className="w-11 h-11 rounded-xl bg-haldi flex items-center justify-center text-ink">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold">TechWale Admin Panel</h1>
          <p className="mt-2 text-sm text-slate-600">
            Enter your admin passcode to view customer strategy &amp; demo leads.
          </p>
          <input
            type="password"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="Admin passcode"
            autoFocus
            className="mt-5 w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
          />
          {pinError && <p className="mt-2 text-xs font-medium text-red-600">{pinError}</p>}
          <button
            type="submit"
            className="mt-4 w-full py-3 rounded-xl bg-leaf hover:bg-[#095c42] text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Unlock Leads Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="w-full min-h-[80vh] bg-paper text-ink px-4 sm:px-8 py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">TechWale Leads Admin</h1>
            <p className="mt-1 text-sm text-slate-600">
              Customer enquiries captured from the 7-second strategy popup and contact form.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void loadAll()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white ring-1 ring-black/10 text-sm font-semibold hover:bg-paper-2 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button
              type="button"
              onClick={() => exportLeadsCsv(filteredLeads)}
              disabled={filteredLeads.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-leaf hover:bg-[#095c42] disabled:opacity-50 text-white text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export CSV
            </button>
          </div>
        </div>

        {/* Remote sync info banner */}
        {!hasRemoteWebhook() && (
          <div className="mt-6 rounded-xl bg-haldi/50 px-4 py-3 text-xs sm:text-sm text-ink/90">
            <strong>Local Browser Mode:</strong> Leads are currently saved in this browser&apos;s storage. To sync leads
            from all live website visitors into this panel across devices, set{" "}
            <code className="font-mono bg-white/70 px-1.5 py-0.5 rounded">VITE_LEADS_WEBHOOK_URL</code> in your build
            environment.
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Leads", value: String(stats.total) },
            { label: "New / Uncontacted", value: String(stats.newCount) },
            { label: "Demos Scheduled", value: String(stats.demoCount) },
            { label: "Top Requested Product", value: stats.topProduct },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-ink truncate">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email, phone, product, or feature..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white ring-1 ring-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-leaf"
            />
          </div>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-white ring-1 ring-black/10 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-leaf"
          >
            <option value="All">All Statuses</option>
            {STATUS_OPTIONS.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl bg-white ring-1 ring-black/10">
          {filteredLeads.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">
              No leads captured yet. Wait 7 seconds on the homepage to test the popup, or submit the contact form.
            </div>
          ) : (
            <table className="w-full min-w-[920px] text-left text-sm">
              <thead>
                <tr className="bg-paper-2 text-slate-600 border-b border-black/10">
                  <th className="py-3.5 px-4 font-semibold">Date</th>
                  <th className="py-3.5 px-4 font-semibold">Customer</th>
                  <th className="py-3.5 px-4 font-semibold">Products Selected</th>
                  <th className="py-3.5 px-4 font-semibold">Features / Needs</th>
                  <th className="py-3.5 px-4 font-semibold">Status</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {filteredLeads.map((lead) => {
                  const fullPhone = `${lead.countryCode.replace(/\D/g, "")}${lead.phone.replace(/\D/g, "")}`;
                  const waReply = `https://wa.me/${fullPhone}?text=${encodeURIComponent(
                    `Hi ${lead.name}, thanks for reaching out to TechWale regarding ${lead.products.join(", ")}!`
                  )}`;
                  return (
                    <tr key={lead.id} className="hover:bg-paper/50 align-top">
                      <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-500 font-mono">
                        {new Date(lead.createdAt).toLocaleString("en-IN", {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                        <span className="block mt-1 uppercase text-[10px] text-slate-400">{lead.source}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-ink">{lead.name}</div>
                        <div className="text-xs text-slate-600">{lead.email}</div>
                        <div className="text-xs font-mono text-slate-700 mt-0.5">
                          {lead.countryCode} {lead.phone}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex flex-wrap gap-1.5 max-w-[240px]">
                          {lead.products.map((p) => (
                            <span
                              key={p}
                              className="inline-block px-2 py-0.5 rounded-md bg-emerald-50 text-leaf text-xs font-medium"
                            >
                              {p.split(" (")[0]}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 max-w-[260px]">
                        {lead.deliverables.length > 0 ? (
                          <ul className="list-disc list-inside text-xs text-slate-600 space-y-0.5">
                            {lead.deliverables.map((d) => (
                              <li key={d}>{d}</li>
                            ))}
                          </ul>
                        ) : (
                          <span className="text-xs text-slate-400">—</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) => setLeads(updateLeadStatus(lead.id, e.target.value as LeadStatus))}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-leaf"
                        >
                          {STATUS_OPTIONS.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          {fullPhone && (
                            <a
                              href={waReply}
                              target="_blank"
                              rel="noreferrer"
                              title="Reply on WhatsApp"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-leaf text-white text-xs font-semibold hover:bg-[#095c42]"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" /> Reply
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => setLeads(deleteLead(lead.id))}
                            title="Delete lead"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
