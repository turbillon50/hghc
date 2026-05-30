export type VisitStatus = "active" | "pending" | "expired" | "revoked";

export type VisitorType = "Family" | "Friend" | "Service" | "Delivery" | "Rideshare";

export interface Visit {
  id: string;
  visitorName: string;
  type: VisitorType;
  status: VisitStatus;
  destination: string;
  date: string; // ISO date
  validFrom: string; // "15:00"
  validUntil: string; // "22:00"
  gate?: string;
  plate?: string;
  notes?: string;
  /** Stable payload encoded inside the access QR. */
  accessCode: string;
}

export interface Vehicle {
  id: string;
  label: string;
  plate: string;
  color: string;
  type: "car" | "suv" | "motorcycle";
}

export interface Notice {
  id: string;
  title: string;
  body: string;
  category: "Security" | "Maintenance" | "Community" | "Billing";
  date: string;
  pinned?: boolean;
}

export interface ActivityEvent {
  id: string;
  name: string;
  detail: string;
  kind: "guest" | "package" | "service";
  time: string;
}

export interface Resident {
  name: string;
  unit: string;
  tower: string;
  email: string;
  phone: string;
  avatar: string;
  role: "resident" | "manager";
}
