interface AdminKpiGridProps {
  totalInquiries: number;
  newInquiriesCount: number;
  projectsCount: number;
  servicesCount: number;
}

export function AdminKpiGrid({
  totalInquiries,
  newInquiriesCount,
  projectsCount,
  servicesCount,
}: AdminKpiGridProps) {
  const cards = [
    { label: "Total Inquiries", value: totalInquiries, accent: false },
    { label: "New Inquiries", value: newInquiriesCount, accent: true },
    { label: "Portfolio Projects", value: projectsCount, accent: false },
    { label: "Studio Services", value: servicesCount, accent: false },
  ];

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ label, value, accent }) => (
        <div
          key={label}
          className={`border bg-[#161B22] p-6 ${
            accent ? "border-[#C86D44]/40" : "border-white/10"
          }`}
        >
          <span
            className={`text-[10px] uppercase tracking-[0.24em] ${
              accent ? "text-[#C86D44]" : "text-[#A89F94]"
            }`}
          >
            {label}
          </span>
          <p
            className={`font-serif-display mt-2 text-4xl ${
              accent ? "text-[#C86D44]" : "text-[#F7F8FA]"
            }`}
          >
            {value}
          </p>
        </div>
      ))}
    </div>
  );
}
