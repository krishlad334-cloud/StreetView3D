"use client";

import { Briefcase, FolderKanban, Inbox, Loader2, LogOut } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { AdminKpiGrid } from "@/components/admin/AdminKpiGrid";
import { InquiriesManager } from "@/components/admin/InquiriesManager";
import { PortfolioManager } from "@/components/admin/PortfolioManager";
import { ServicesManager } from "@/components/admin/ServicesManager";
import {
  clearStoredToken,
  createAdminPortfolio,
  createAdminService,
  deleteAdminInquiry,
  deleteAdminPortfolio,
  deleteAdminService,
  fetchAdminInquiries,
  fetchCurrentAdmin,
  fetchPortfolioProjects,
  fetchServices,
  getStoredToken,
  updateAdminInquiry,
  updateAdminService,
} from "@/src/lib/api";
import {
  AdminUser,
  ContactInquiry,
  InquiryStatus,
  PortfolioProject,
  ServiceItem,
} from "@/types";

type AdminTab = "inquiries" | "portfolio" | "services";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<AdminTab>("inquiries");

  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [feedback, setFeedback] = useState("");

  const loadDashboardData = useCallback(async () => {
    const [inqRes, portRes, svcRes] = await Promise.all([
      fetchAdminInquiries(statusFilter),
      fetchPortfolioProjects(),
      fetchServices(true),
    ]);
    setInquiries(inqRes.data);
    setProjects(portRes.data);
    setServices(svcRes.data);
  }, [statusFilter]);

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      router.replace("/admin/login");
      return;
    }

    fetchCurrentAdmin()
      .then(async (res) => {
        setAdmin(res.data);
        await loadDashboardData();
      })
      .catch(() => {
        clearStoredToken();
        router.replace("/admin/login");
      })
      .finally(() => setLoading(false));
  }, [router, loadDashboardData]);

  const handleLogout = () => {
    clearStoredToken();
    router.replace("/admin/login");
  };

  const handleStatusChange = async (id: string, status: InquiryStatus) => {
    try {
      await updateAdminInquiry(id, { status });
      setInquiries((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status } : item))
      );
      setFeedback("Inquiry status updated.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to update inquiry");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      await deleteAdminInquiry(id);
      setInquiries((prev) => prev.filter((item) => item._id !== id));
      setFeedback("Inquiry deleted.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to delete inquiry");
    }
  };

  const handleCreateProject = async (
    payload: Omit<PortfolioProject, "_id" | "createdAt">
  ) => {
    try {
      const res = await createAdminPortfolio(payload);
      setProjects((prev) => [res.data, ...prev]);
      setFeedback("Portfolio project created.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to create project");
    }
  };

  const handleDeleteProject = async (id?: string) => {
    if (!id) return;
    try {
      await deleteAdminPortfolio(id);
      setProjects((prev) => prev.filter((p) => p._id !== id));
      setFeedback("Portfolio project removed.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to delete project");
    }
  };

  const handleCreateService = async (payload: Omit<ServiceItem, "_id">) => {
    try {
      const res = await createAdminService(payload);
      setServices((prev) => [...prev, res.data]);
      setFeedback("Service created.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to create service");
    }
  };

  const handleToggleService = async (svc: ServiceItem) => {
    if (!svc._id) return;
    try {
      const res = await updateAdminService(svc._id, { active: !svc.active });
      setServices((prev) =>
        prev.map((item) => (item._id === svc._id ? res.data : item))
      );
      setFeedback("Service visibility updated.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to update service");
    }
  };

  const handleDeleteService = async (id?: string) => {
    if (!id) return;
    try {
      await deleteAdminService(id);
      setServices((prev) => prev.filter((s) => s._id !== id));
      setFeedback("Service deleted.");
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : "Failed to delete service");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0F141C] text-[#F8FAFC]">
        <Loader2 className="h-7 w-7 animate-spin text-[#B89772]" />
      </div>
    );
  }

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;
  const tabs: { id: AdminTab; label: string; icon: typeof Inbox }[] = [
    { id: "inquiries", label: "Inquiries", icon: Inbox },
    { id: "portfolio", label: "Portfolio", icon: FolderKanban },
    { id: "services", label: "Services", icon: Briefcase },
  ];

  return (
    <div className="min-h-screen bg-[#0F141C] text-[#F8FAFC]">
      <header className="border-b border-white/10 bg-[#171E29] px-6 py-4 lg:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#B89772]">
              StreetView • Admin Console
            </span>
            <h1 className="font-serif-display text-2xl font-light">
              Welcome, {admin?.name}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#CBD5E1] hover:border-[#B89772]"
            >
              View Live Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 border border-red-400/30 px-4 py-2 text-xs uppercase tracking-[0.18em] text-red-300 hover:bg-red-950/40"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <AdminKpiGrid
          totalInquiries={inquiries.length}
          newInquiriesCount={newInquiriesCount}
          projectsCount={projects.length}
          servicesCount={services.length}
        />

        {feedback && (
          <div className="mt-6 flex items-center justify-between border border-[#B89772]/40 bg-[#B89772]/10 px-4 py-3 text-xs text-[#E6DDD0]">
            <span>{feedback}</span>
            <button
              type="button"
              onClick={() => setFeedback("")}
              className="text-[#B89772]"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-3 border-b border-white/10 pb-4">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.2em] ${
                activeTab === id
                  ? "bg-[#B89772] text-[#0F141C]"
                  : "border border-white/15 text-[#CBD5E1]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>

        {activeTab === "inquiries" && (
          <InquiriesManager
            inquiries={inquiries}
            statusFilter={statusFilter}
            onFilterChange={setStatusFilter}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteInquiry}
          />
        )}

        {activeTab === "portfolio" && (
          <PortfolioManager
            projects={projects}
            onCreate={handleCreateProject}
            onDelete={handleDeleteProject}
          />
        )}

        {activeTab === "services" && (
          <ServicesManager
            services={services}
            onCreate={handleCreateService}
            onToggleActive={handleToggleService}
            onDelete={handleDeleteService}
          />
        )}
      </main>
    </div>
  );
}
