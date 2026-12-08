export const LEAD_STATUSES = [
  "waitlist_pending",
  "confirmed",
  "preparing",
  "shipped",
  "delivered",
  "cancelled",
] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  waitlist_pending: "En cola",
  confirmed: "Confirmado",
  preparing: "En obrador",
  shipped: "En reparto",
  delivered: "Entregado",
  cancelled: "Cancelado",
};

export type LeadInput = {
  name: string;
  email: string;
  phone: string;
  city: string;
  product: string;
  description: string;
  price: number;
  notes: string;
};

export type LeadRecord = LeadInput & {
  id: string;
  status: LeadStatus | string;
  waitlistPosition: number;
  createdAt: string;
  updatedAt: string;
};

export function isValidLeadStatus(value: string): value is LeadStatus {
  return (LEAD_STATUSES as readonly string[]).includes(value);
}
