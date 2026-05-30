import type {
  ActivityEvent,
  Notice,
  Resident,
  Vehicle,
  Visit,
} from "./types";

/**
 * Demo dataset for HANS SYSTEM.
 * Replace these readers with Neon/Prisma queries once DATABASE_URL is set —
 * the component layer only consumes the typed helpers below.
 */

export const resident: Resident = {
  name: "Ana Restrepo",
  unit: "502",
  tower: "Torre A",
  email: "ana.restrepo@residence.com",
  phone: "+57 310 555 0142",
  avatar:
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
  role: "resident",
};

export const visits: Visit[] = [
  {
    id: "vst_001",
    visitorName: "Juan Pérez García",
    type: "Family",
    status: "active",
    destination: "Torre A — 502",
    date: "2026-05-30",
    validFrom: "15:00",
    validUntil: "22:00",
    gate: "Gate 02",
    plate: "ABC-1234",
    notes: "Family dinner. Please direct to visitor parking.",
    accessCode: "HANS-AX1-9F4C-7Q2",
  },
  {
    id: "vst_002",
    visitorName: "María López",
    type: "Friend",
    status: "active",
    destination: "Torre A — 502",
    date: "2026-05-30",
    validFrom: "18:00",
    validUntil: "23:30",
    gate: "Gate 02",
    plate: "XYZ-9988",
    accessCode: "HANS-BK7-1D2E-5M8",
  },
  {
    id: "vst_003",
    visitorName: "Elevator Maintenance",
    type: "Service",
    status: "pending",
    destination: "Torre A — Common Areas",
    date: "2026-05-31",
    validFrom: "09:00",
    validUntil: "12:00",
    notes: "Quarterly inspection — Otis crew of 2.",
    accessCode: "HANS-CM3-8A6F-2WP",
  },
  {
    id: "vst_004",
    visitorName: "Amazon Logistics",
    type: "Delivery",
    status: "expired",
    destination: "Torre A — 502",
    date: "2026-05-29",
    validFrom: "13:00",
    validUntil: "14:00",
    accessCode: "HANS-DN9-4C1B-6RT",
  },
];

export const vehicles: Vehicle[] = [
  { id: "veh_1", label: "Daily", plate: "GHA-204", color: "Graphite", type: "suv" },
  { id: "veh_2", label: "Weekend", plate: "RST-771", color: "Champagne", type: "car" },
];

export const notices: Notice[] = [
  {
    id: "ntc_1",
    title: "Lobby renovation — East entrance",
    body: "The east lobby will be under refinishing from June 2–6. Please use the north concierge entrance. Valet service remains available.",
    category: "Maintenance",
    date: "2026-05-28",
    pinned: true,
  },
  {
    id: "ntc_2",
    title: "Updated visitor access protocol",
    body: "All visitor passes now require a generated HANS QR. Verbal authorizations at the gate are discontinued effective immediately.",
    category: "Security",
    date: "2026-05-27",
  },
  {
    id: "ntc_3",
    title: "Rooftop lounge — summer hours",
    body: "The rooftop terrace and infinity pool extend to 11:00 PM through August. Reserve cabanas from the amenities desk.",
    category: "Community",
    date: "2026-05-24",
  },
  {
    id: "ntc_4",
    title: "June administration fee",
    body: "Your June maintenance statement is available. Settle before the 10th to keep amenity privileges active.",
    category: "Billing",
    date: "2026-05-20",
  },
];

export const recentActivity: ActivityEvent[] = [
  { id: "act_1", name: "Juan Pérez", detail: "Entry · 14:32", kind: "guest", time: "14:32" },
  { id: "act_2", name: "Amazon Delivery", detail: "Entry · 13:47", kind: "package", time: "13:47" },
  { id: "act_3", name: "Elevator Maintenance", detail: "Exit · 11:15", kind: "service", time: "11:15" },
];

// ── Typed accessors (swap implementations for real DB later) ──────────────
export function getVisits(): Visit[] {
  return visits;
}

export function getVisitById(id: string): Visit | undefined {
  return visits.find((v) => v.id === id);
}

export function getActiveVisitCount(): number {
  return visits.filter((v) => v.status === "active").length;
}
