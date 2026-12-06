import { FALLBACK_PORTFOLIO, FALLBACK_SERVICES } from "@/src/data/fallbackData";
import {
  AdminUser,
  ContactInquiry,
  InquiryStatus,
  PortfolioProject,
  ServiceItem,
} from "@/types";

const TOKEN_STORAGE_KEY = "streetview_admin_token";
const INQUIRIES_KEY = "streetview_local_inquiries";
const PORTFOLIO_KEY = "streetview_local_portfolio";
const SERVICES_KEY = "streetview_local_services";

const DEMO_ADMIN: AdminUser = {
  id: "local-admin-1",
  name: "Devang Mistry",
  email: "admin@streetview.studio",
  role: "admin",
};

const INITIAL_INQUIRIES: ContactInquiry[] = [
  {
    _id: "inq-demo-1",
    name: "Elena Vance",
    email: "elena.vance@example.com",
    phone: "+1 (310) 555-0182",
    projectType: "Modern Villa / Estate",
    location: "Beverly Hills, CA",
    budget: "$350,000 – $750,000",
    message:
      "We are breaking ground on a 6,800 sq ft hillside residence and would love a full interior architecture and 3D visualization package with Devang Mistry's team.",
    status: "new",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors in restricted browsing modes
  }
}

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setStoredToken(token: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearStoredToken(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(TOKEN_STORAGE_KEY);
}

export async function submitContactInquiry(data: {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budget: string;
  message: string;
}) {
  const existing = readStorage<ContactInquiry[]>(INQUIRIES_KEY, INITIAL_INQUIRIES);
  const now = new Date().toISOString();
  const created: ContactInquiry = {
    _id: `inq-${Date.now()}`,
    ...data,
    status: "new",
    createdAt: now,
    updatedAt: now,
  };
  writeStorage(INQUIRIES_KEY, [created, ...existing]);
  return { success: true, data: created };
}

export async function fetchPortfolioProjects(category?: string) {
  const stored = readStorage<PortfolioProject[]>(
    PORTFOLIO_KEY,
    FALLBACK_PORTFOLIO.map((p, idx) => ({ ...p, _id: p._id || `proj-${idx + 1}` }))
  );
  const filtered =
    category && category !== "All"
      ? stored.filter((p) => p.category === category)
      : stored;
  return { success: true, data: filtered };
}

export async function fetchPortfolioProjectBySlug(slug: string) {
  const stored = readStorage<PortfolioProject[]>(
    PORTFOLIO_KEY,
    FALLBACK_PORTFOLIO.map((p, idx) => ({ ...p, _id: p._id || `proj-${idx + 1}` }))
  );
  const found = stored.find((p) => p.slug === slug);
  if (!found) {
    throw new Error("Portfolio project not found");
  }
  return { success: true, data: found };
}

export async function fetchServices(includeInactive = false) {
  const stored = readStorage<ServiceItem[]>(
    SERVICES_KEY,
    FALLBACK_SERVICES.map((s, idx) => ({ ...s, _id: s._id || `svc-${idx + 1}` }))
  );
  const filtered = includeInactive ? stored : stored.filter((s) => s.active);
  return { success: true, data: filtered };
}

export async function loginAdminRequest(email: string, password: string) {
  if (
    email.trim().toLowerCase() !== "admin@streetview.studio" ||
    password !== "StreetView!2026"
  ) {
    throw new Error("Invalid email or password.");
  }
  return {
    success: true,
    data: {
      token: "streetview-local-session-token",
      admin: DEMO_ADMIN,
    },
  };
}

export async function fetchCurrentAdmin() {
  const token = getStoredToken();
  if (!token) {
    throw new Error("Not authenticated");
  }
  return { success: true, data: DEMO_ADMIN };
}

export async function fetchAdminInquiries(status?: string) {
  const stored = readStorage<ContactInquiry[]>(INQUIRIES_KEY, INITIAL_INQUIRIES);
  const filtered =
    status && status !== "all"
      ? stored.filter((i) => i.status === status)
      : stored;
  return {
    success: true,
    data: filtered,
    meta: {
      total: stored.length,
      newInquiries: stored.filter((i) => i.status === "new").length,
    },
  };
}

export async function updateAdminInquiry(
  id: string,
  payload: { status?: InquiryStatus; notes?: string }
) {
  const stored = readStorage<ContactInquiry[]>(INQUIRIES_KEY, INITIAL_INQUIRIES);
  let updatedItem: ContactInquiry | undefined;
  const next = stored.map((item) => {
    if (item._id !== id) return item;
    updatedItem = {
      ...item,
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    return updatedItem;
  });
  if (!updatedItem) throw new Error("Inquiry not found");
  writeStorage(INQUIRIES_KEY, next);
  return { success: true, data: updatedItem };
}

export async function deleteAdminInquiry(id: string) {
  const stored = readStorage<ContactInquiry[]>(INQUIRIES_KEY, INITIAL_INQUIRIES);
  writeStorage(
    INQUIRIES_KEY,
    stored.filter((i) => i._id !== id)
  );
  return { success: true, data: null };
}

export async function createAdminPortfolio(
  payload: Omit<PortfolioProject, "_id" | "createdAt">
) {
  const stored = readStorage<PortfolioProject[]>(
    PORTFOLIO_KEY,
    FALLBACK_PORTFOLIO.map((p, idx) => ({ ...p, _id: p._id || `proj-${idx + 1}` }))
  );
  const created: PortfolioProject = {
    ...payload,
    _id: `proj-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  writeStorage(PORTFOLIO_KEY, [created, ...stored]);
  return { success: true, data: created };
}

export async function updateAdminPortfolio(
  id: string,
  payload: Partial<PortfolioProject>
) {
  const stored = readStorage<PortfolioProject[]>(
    PORTFOLIO_KEY,
    FALLBACK_PORTFOLIO.map((p, idx) => ({ ...p, _id: p._id || `proj-${idx + 1}` }))
  );
  let updated: PortfolioProject | undefined;
  const next = stored.map((p) => {
    if (p._id !== id) return p;
    updated = { ...p, ...payload };
    return updated;
  });
  if (!updated) throw new Error("Project not found");
  writeStorage(PORTFOLIO_KEY, next);
  return { success: true, data: updated };
}

export async function deleteAdminPortfolio(id: string) {
  const stored = readStorage<PortfolioProject[]>(
    PORTFOLIO_KEY,
    FALLBACK_PORTFOLIO.map((p, idx) => ({ ...p, _id: p._id || `proj-${idx + 1}` }))
  );
  writeStorage(
    PORTFOLIO_KEY,
    stored.filter((p) => p._id !== id)
  );
  return { success: true, data: null };
}

export async function createAdminService(payload: Omit<ServiceItem, "_id">) {
  const stored = readStorage<ServiceItem[]>(
    SERVICES_KEY,
    FALLBACK_SERVICES.map((s, idx) => ({ ...s, _id: s._id || `svc-${idx + 1}` }))
  );
  const created: ServiceItem = {
    ...payload,
    _id: `svc-${Date.now()}`,
  };
  writeStorage(SERVICES_KEY, [...stored, created]);
  return { success: true, data: created };
}

export async function updateAdminService(
  id: string,
  payload: Partial<ServiceItem>
) {
  const stored = readStorage<ServiceItem[]>(
    SERVICES_KEY,
    FALLBACK_SERVICES.map((s, idx) => ({ ...s, _id: s._id || `svc-${idx + 1}` }))
  );
  let updated: ServiceItem | undefined;
  const next = stored.map((s) => {
    if (s._id !== id) return s;
    updated = { ...s, ...payload };
    return updated;
  });
  if (!updated) throw new Error("Service not found");
  writeStorage(SERVICES_KEY, next);
  return { success: true, data: updated };
}

export async function deleteAdminService(id: string) {
  const stored = readStorage<ServiceItem[]>(
    SERVICES_KEY,
    FALLBACK_SERVICES.map((s, idx) => ({ ...s, _id: s._id || `svc-${idx + 1}` }))
  );
  writeStorage(
    SERVICES_KEY,
    stored.filter((s) => s._id !== id)
  );
  return { success: true, data: null };
}
