import { Trash2 } from "lucide-react";
import { ContactInquiry, InquiryStatus } from "@/types";

const INQUIRY_STATUSES: InquiryStatus[] = [
  "new",
  "reviewed",
  "contacted",
  "archived",
];

interface InquiriesManagerProps {
  inquiries: ContactInquiry[];
  statusFilter: string;
  onFilterChange: (status: string) => void;
  onStatusChange: (id: string, status: InquiryStatus) => void;
  onDelete: (id: string) => void;
}

export function InquiriesManager({
  inquiries,
  statusFilter,
  onFilterChange,
  onStatusChange,
  onDelete,
}: InquiriesManagerProps) {
  return (
    <section className="mt-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-serif-display text-2xl">Client Inquiries</h2>
        <div className="flex flex-wrap gap-2">
          {["all", ...INQUIRY_STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => onFilterChange(status)}
              className={`border px-3 py-1 text-[11px] uppercase tracking-[0.18em] ${
                statusFilter === status
                  ? "border-[#B89772] bg-[#B89772]/20 text-[#F8FAFC]"
                  : "border-white/15 text-[#A89F94]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {inquiries.length === 0 ? (
        <p className="border border-white/10 bg-[#171E29] p-8 text-center text-sm text-[#A89F94]">
          No contact inquiries found for this filter.
        </p>
      ) : (
        <div className="space-y-4">
          {inquiries.map(
            ({
              _id,
              name,
              projectType,
              budget,
              email,
              phone,
              location,
              message,
              status,
            }) => (
              <div
                key={_id}
                className="border border-white/10 bg-[#171E29] p-6"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif-display text-xl text-[#F8FAFC]">
                        {name}
                      </h3>
                      <span className="border border-[#B89772]/40 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#B89772]">
                        {projectType}
                      </span>
                      <span className="text-xs text-[#A89F94]">{budget}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#CBD5E1]">
                      {email} • {phone} • {location}
                    </p>
                    <p className="mt-4 text-sm font-light leading-relaxed text-[#CFC8BE]">
                      {message}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <select
                      value={status}
                      onChange={(e) =>
                        onStatusChange(_id, e.target.value as InquiryStatus)
                      }
                      className="border border-white/15 bg-[#0F141C] px-3 py-2 text-xs uppercase tracking-wider text-[#F8FAFC]"
                    >
                      {INQUIRY_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => onDelete(_id)}
                      className="border border-red-400/30 p-2 text-red-300 hover:bg-red-950/40"
                      aria-label="Delete inquiry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      )}
    </section>
  );
}
