"use client";

import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { ServiceItem } from "@/types";

interface ServicesManagerProps {
  services: ServiceItem[];
  onCreate: (payload: Omit<ServiceItem, "_id">) => Promise<void>;
  onToggleActive: (service: ServiceItem) => Promise<void>;
  onDelete: (id?: string) => Promise<void>;
}

export function ServicesManager({
  services,
  onCreate,
  onToggleActive,
  onDelete,
}: ServicesManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    shortDescription: "",
    description: "",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    features: "Spatial Planning, Material Curation",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { title, features, ...rest } = draft;
    await onCreate({
      ...rest,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      features: features.split(",").map((s) => s.trim()).filter(Boolean),
      order: services.length + 1,
      active: true,
    });
    setShowForm(false);
  };

  return (
    <section className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif-display text-2xl">Studio Services</h2>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 bg-[#B89772] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#0F141C]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Service
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 border border-[#B89772]/30 bg-[#171E29] p-6"
        >
          <input
            required
            placeholder="Service Title"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Short Description"
            value={draft.shortDescription}
            onChange={(e) =>
              setDraft({ ...draft, shortDescription: e.target.value })
            }
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <textarea
            required
            rows={2}
            placeholder="Full Service Description"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-[#B89772] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#0F141C]"
            >
              Save Service
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.2em]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {services.map((service) => {
          const { _id, slug, title, shortDescription, active } = service;
          return (
            <div
              key={_id || slug}
              className="flex flex-wrap items-center justify-between gap-4 border border-white/10 bg-[#171E29] p-5"
            >
              <div>
                <h3 className="font-serif-display text-xl">{title}</h3>
                <p className="mt-1 max-w-2xl text-xs text-[#A89F94]">
                  {shortDescription}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onToggleActive(service)}
                  className={`border px-3 py-1.5 text-[11px] uppercase tracking-wider ${
                    active
                      ? "border-[#B89772] text-[#B89772]"
                      : "border-white/20 text-[#A89F94]"
                  }`}
                >
                  {active ? "Active" : "Hidden"}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(_id)}
                  className="border border-red-400/30 p-2 text-red-300 hover:bg-red-950/40"
                  aria-label={`Delete ${title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
