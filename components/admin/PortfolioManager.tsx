"use client";

import { Plus, Trash2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { PortfolioCategory, PortfolioProject } from "@/types";

const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "Luxury Apartments",
  "Modern Villas",
  "Residential",
  "Commercial",
  "Office",
  "Kitchen",
  "Bedroom",
];

interface PortfolioManagerProps {
  projects: PortfolioProject[];
  onCreate: (payload: Omit<PortfolioProject, "_id" | "createdAt">) => Promise<void>;
  onDelete: (id?: string) => Promise<void>;
}

export function PortfolioManager({
  projects,
  onCreate,
  onDelete,
}: PortfolioManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    category: "Modern Villas" as PortfolioCategory,
    location: "",
    area: "5,000 sq ft",
    year: "2026",
    client: "Private Commission",
    shortDescription: "",
    description: "",
    materials: "Calacatta Marble, Fluted Walnut",
    featuredImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { title, materials, featuredImage, ...rest } = draft;
    await onCreate({
      ...rest,
      title,
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      materials: materials.split(",").map((s) => s.trim()).filter(Boolean),
      featuredImage,
      images: [featuredImage],
      featured: false,
      order: projects.length + 1,
    });
    setShowForm(false);
  };

  return (
    <section className="mt-8 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif-display text-2xl">Portfolio Projects</h2>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 bg-[#B89772] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#0F141C]"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Project
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="grid gap-4 border border-[#B89772]/30 bg-[#171E29] p-6 md:grid-cols-2"
        >
          <input
            required
            placeholder="Project Title"
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <select
            value={draft.category}
            onChange={(e) =>
              setDraft({ ...draft, category: e.target.value as PortfolioCategory })
            }
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          >
            {PORTFOLIO_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <input
            required
            placeholder="Location (e.g. Ahmedabad, India)"
            value={draft.location}
            onChange={(e) => setDraft({ ...draft, location: e.target.value })}
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Featured Image URL"
            value={draft.featuredImage}
            onChange={(e) =>
              setDraft({ ...draft, featuredImage: e.target.value })
            }
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm"
          />
          <input
            required
            placeholder="Short Description"
            value={draft.shortDescription}
            onChange={(e) =>
              setDraft({ ...draft, shortDescription: e.target.value })
            }
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm md:col-span-2"
          />
          <textarea
            required
            rows={3}
            placeholder="Full Architectural Description"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            className="border border-white/15 bg-[#0F141C] px-3 py-2.5 text-sm md:col-span-2"
          />
          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              className="bg-[#B89772] px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#0F141C]"
            >
              Save Project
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

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map(({ _id, slug, category, title, location, area }) => (
          <div
            key={_id || slug}
            className="flex items-start justify-between gap-4 border border-white/10 bg-[#171E29] p-5"
          >
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#B89772]">
                {category}
              </span>
              <h3 className="font-serif-display mt-1 text-xl">{title}</h3>
              <p className="mt-1 text-xs text-[#A89F94]">
                {location} • {area}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onDelete(_id)}
              className="border border-red-400/30 p-2 text-red-300 hover:bg-red-950/40"
              aria-label={`Delete ${title}`}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
