"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Truck,
  XCircle,
} from "lucide-react";
import { formatEur } from "@/config/catalog.config";
import {
  LEAD_STATUSES,
  LEAD_STATUS_LABELS,
  type LeadRecord,
  type LeadStatus,
} from "@/lib/lead-types";

interface AdminOrdersClientProps {
  initialLeads: LeadRecord[];
}

const STATUS_BADGE_CLASSES: Record<LeadStatus, string> = {
  waitlist_pending: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  confirmed: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  preparing: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  shipped: "bg-indigo-500/15 text-indigo-300 border-indigo-500/30",
  delivered: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  cancelled: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const NEXT_STATUS: Partial<Record<LeadStatus, LeadStatus>> = {
  waitlist_pending: "confirmed",
  confirmed: "preparing",
  preparing: "shipped",
  shipped: "delivered",
};

function getStatusLabel(status: string): string {
  return (LEAD_STATUS_LABELS as Record<string, string>)[status] ?? status;
}

function getStatusBadgeClass(status: string): string {
  return (
    (STATUS_BADGE_CLASSES as Record<string, string>)[status] ??
    "bg-white/10 text-white/80 border-white/20"
  );
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "Europe/Madrid",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function AdminOrdersClient({ initialLeads }: AdminOrdersClientProps) {
  const [leads, setLeads] = useState<LeadRecord[]>(initialLeads);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [editingNotes, setEditingNotes] = useState<Record<string, string>>({});

  const stats = useMemo(() => {
    const total = leads.length;
    const pending = leads.filter((l) => l.status === "waitlist_pending").length;
    const inProgress = leads.filter((l) =>
      ["confirmed", "preparing", "shipped"].includes(l.status),
    ).length;
    const delivered = leads.filter((l) => l.status === "delivered").length;
    return { total, pending, inProgress, delivered };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.city.toLowerCase().includes(q) ||
        `#${lead.waitlistPosition}`.includes(q)
      );
    });
  }, [leads, statusFilter, query]);

  async function refreshLeads() {
    setIsRefreshing(true);
    setErrorMessage("");
    try {
      const res = await fetch("/api/admin/leads", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setLeads(data.leads ?? []);
    } catch (err) {
      console.error(err);
      setErrorMessage("No se pudieron recargar los pedidos.");
    } finally {
      setIsRefreshing(false);
    }
  }

  async function patchLead(
    id: string,
    payload: { status?: LeadStatus; notes?: string },
  ) {
    setBusyId(id);
    setErrorMessage("");
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      if (payload.notes !== undefined) {
        setEditingNotes((prev) => {
          const next = { ...prev };
          delete next[id];
          return next;
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMessage(
        err instanceof Error ? err.message : "Error al actualizar el pedido.",
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    setErrorMessage("");
    try {
      const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setLeads((prev) => prev.filter((l) => l.id !== id));
    } catch (err) {
      console.error(err);
      setErrorMessage("No se pudo eliminar el pedido.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="min-h-screen bg-[#080B10] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFB703] mb-1">
              <Package className="w-4 h-4" />
              Panel de Obrador · Admin
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display">
              Gestión de Pedidos y Lista de Espera
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={refreshLeads}
              disabled={isRefreshing}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              Actualizar
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFB703] hover:bg-[#FB8500] text-black text-xs font-extrabold uppercase tracking-wider transition-colors"
            >
              Ver tienda
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-2xl bg-[#10151E] border border-white/10 p-4">
            <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold block">
              Total Pedidos
            </span>
            <span className="text-2xl font-black font-display text-white">
              {stats.total}
            </span>
          </div>
          <div className="rounded-2xl bg-[#10151E] border border-amber-500/20 p-4">
            <span className="text-[11px] uppercase tracking-wider text-amber-300/80 font-semibold block">
              En Cola
            </span>
            <span className="text-2xl font-black font-display text-amber-300">
              {stats.pending}
            </span>
          </div>
          <div className="rounded-2xl bg-[#10151E] border border-sky-500/20 p-4">
            <span className="text-[11px] uppercase tracking-wider text-sky-300/80 font-semibold block">
              En Proceso
            </span>
            <span className="text-2xl font-black font-display text-sky-300">
              {stats.inProgress}
            </span>
          </div>
          <div className="rounded-2xl bg-[#10151E] border border-emerald-500/20 p-4">
            <span className="text-[11px] uppercase tracking-wider text-emerald-300/80 font-semibold block">
              Entregados
            </span>
            <span className="text-2xl font-black font-display text-emerald-300">
              {stats.delivered}
            </span>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                statusFilter === "all"
                  ? "bg-[#FFB703] text-black border-[#FFB703]"
                  : "bg-[#10151E] text-white/70 border-white/10 hover:border-white/25"
              }`}
            >
              Todos ({leads.length})
            </button>
            {LEAD_STATUSES.map((st) => {
              const count = leads.filter((l) => l.status === st).length;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    statusFilter === st
                      ? "bg-[#FFB703] text-black border-[#FFB703]"
                      : "bg-[#10151E] text-white/70 border-white/10 hover:border-white/25"
                  }`}
                >
                  {LEAD_STATUS_LABELS[st]} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-white/40 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar nombre, email, teléfono..."
              className="w-full bg-[#10151E] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white placeholder-white/40 focus:border-[#FFB703] focus:outline-none"
            />
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/70 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2">
            <XCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Orders List */}
        {filteredLeads.length === 0 ? (
          <div className="rounded-2xl bg-[#10151E] border border-white/10 p-10 text-center text-white/50 text-sm">
            No hay pedidos que coincidan con el filtro actual.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredLeads.map((lead) => {
              const isBusy = busyId === lead.id;
              const nextStatus = NEXT_STATUS[lead.status as LeadStatus];
              const noteDraft =
                editingNotes[lead.id] !== undefined
                  ? editingNotes[lead.id]
                  : lead.notes;
              const notesChanged = noteDraft !== lead.notes;
              const cleanPhone = lead.phone.replace(/[^\d+]/g, "");

              return (
                <div
                  key={lead.id}
                  className="rounded-2xl bg-[#10151E] border border-white/10 p-4 sm:p-5 flex flex-col gap-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-mono font-bold text-[#FFB703] bg-[#FFB703]/10 px-2 py-0.5 rounded-md">
                          #{lead.waitlistPosition}
                        </span>
                        <h2 className="text-base font-extrabold text-white">
                          {lead.name}
                        </h2>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusBadgeClass(
                            lead.status,
                          )}`}
                        >
                          {getStatusLabel(lead.status)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/70">
                        {lead.email && (
                          <a
                            href={`mailto:${lead.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-white"
                          >
                            <Mail className="w-3.5 h-3.5 text-white/40" />
                            {lead.email}
                          </a>
                        )}
                        {lead.phone && (
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="w-3.5 h-3.5 text-white/40" />
                            {lead.phone}
                            {cleanPhone && (
                              <a
                                href={`https://wa.me/${cleanPhone.replace(/^\+/, "")}`}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-semibold ml-1"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                WhatsApp
                              </a>
                            )}
                          </span>
                        )}
                        {lead.city && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-white/40" />
                            {lead.city}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-white/50">
                          <Clock className="w-3.5 h-3.5" />
                          {formatDate(lead.createdAt)}
                        </span>
                      </div>

                      <div className="text-xs text-white/60">
                        <strong className="text-white/90">{lead.product}</strong>
                        {lead.description ? ` · ${lead.description}` : ""} ·{" "}
                        <span className="font-mono font-bold text-[#FFB703]">
                          {formatEur(lead.price)}
                        </span>
                      </div>
                    </div>

                    {/* Status Controls */}
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        aria-label={`Estado de ${lead.name}`}
                        value={lead.status}
                        disabled={isBusy}
                        onChange={(e) =>
                          patchLead(lead.id, {
                            status: e.target.value as LeadStatus,
                          })
                        }
                        className="bg-[#080B10] border border-white/15 rounded-xl px-3 py-2 text-xs font-semibold text-white focus:border-[#FFB703] focus:outline-none cursor-pointer disabled:opacity-50"
                      >
                        {LEAD_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {LEAD_STATUS_LABELS[st]}
                          </option>
                        ))}
                      </select>

                      {nextStatus && (
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            patchLead(lead.id, { status: nextStatus })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFB703] hover:bg-[#FB8500] text-black text-xs font-extrabold transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : nextStatus === "delivered" ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Truck className="w-3.5 h-3.5" />
                          )}
                          Pasar a {LEAD_STATUS_LABELS[nextStatus]}
                        </button>
                      )}

                      {lead.status !== "delivered" &&
                        nextStatus !== "delivered" && (
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() =>
                              patchLead(lead.id, { status: "delivered" })
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Entregado
                          </button>
                        )}

                      <button
                        type="button"
                        disabled={isBusy}
                        title="Eliminar pedido"
                        onClick={() => handleDelete(lead.id)}
                        className="p-2 rounded-xl bg-white/5 hover:bg-rose-950/70 text-white/40 hover:text-rose-300 border border-white/10 transition-colors cursor-pointer disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-white/5">
                    <input
                      type="text"
                      value={noteDraft}
                      onChange={(e) =>
                        setEditingNotes((prev) => ({
                          ...prev,
                          [lead.id]: e.target.value,
                        }))
                      }
                      placeholder="Notas internas (ej. hora de entrega, pagado por Bizum...)"
                      className="flex-1 bg-[#080B10] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-white placeholder-white/30 focus:border-[#FFB703] focus:outline-none"
                    />
                    {notesChanged && (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          patchLead(lead.id, { notes: noteDraft })
                        }
                        className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
                      >
                        Guardar nota
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
