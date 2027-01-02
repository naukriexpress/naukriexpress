"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { JOB_LISTING_CATEGORIES } from "@/lib/types";

type IconName =
  | "jobs"
  | "admit"
  | "results"
  | "online"
  | "forms"
  | "certificate"
  | "schemes"
  | "others";

type NavigationItem = {
  href: string;
  label: string;
  icon: IconName;
  background: string;
  iconColor: string;
  external?: boolean;
};

const ITEMS: NavigationItem[] = [
  {
    href: "/jobs?jobType=government",
    label: "Government Jobs",
    icon: "jobs",
    background: "#eaf2ff",
    iconColor: "#2f6ed1",
  },
  {
    href: "/admit-card",
    label: "Admit Card Download",
    icon: "admit",
    background: "#fff0f3",
    iconColor: "#cc4764",
  },
  {
    href: "/results",
    label: "Results",
    icon: "results",
    background: "#fff6dc",
    iconColor: "#d99a0b",
  },
  {
    href: "https://web.umang.gov.in/",
    label: "Online Services",
    icon: "online",
    background: "#f0edff",
    iconColor: "#6848bb",
    external: true,
  },
  {
    href: "https://aaplesarkar.mahaonline.gov.in/en",
    label: "Forms & Applications",
    icon: "forms",
    background: "#edfbef",
    iconColor: "#22965b",
    external: true,
  },
  {
    href: "https://aaplesarkar.mahaonline.gov.in/en",
    label: "Certificates Download",
    icon: "certificate",
    background: "#e7f8fb",
    iconColor: "#167f9b",
    external: true,
  },
  {
    href: "/scholarship",
    label: "Schemes (योजना)",
    icon: "schemes",
    background: "#ffedf4",
    iconColor: "#be3d71",
  },
  {
    href: "https://www.india.gov.in/services/",
    label: "Others Services",
    icon: "others",
    background: "#f0edff",
    iconColor: "#5f4bc2",
    external: true,
  },
];

function NavIcon({ name, color }: { name: IconName; color: string }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 25,
    height: 25,
    fill: "none",
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "jobs":
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
        </svg>
      );
    case "admit":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <circle cx="9" cy="10" r="2.2" />
          <path d="M5.8 16c.8-2.2 5.6-2.2 6.4 0M14 9h4M14 13h4M14 17h3" />
        </svg>
      );
    case "results":
      return (
        <svg {...common}>
          <path d="M8 4h8v4a4 4 0 0 1-8 0V4Z" />
          <path d="M8 6H5v1a4 4 0 0 0 4 4M16 6h3v1a4 4 0 0 1-4 4M12 12v4m-4 4 4-2 4 2-1-4H9l-1 4Z" />
        </svg>
      );
    case "online":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8M12 17v4M7 8h10M7 12h6" />
        </svg>
      );
    case "forms":
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v5M14 3v5h5M6 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
          <path d="m13 18 5-5 3 3-5 5-4 1 1-4ZM8 11h6M8 15h3" />
        </svg>
      );
    case "certificate":
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v6M14 3v5h5M6 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5" />
          <path d="M16 14v7m-3-3 3 3 3-3M8 11h6M8 15h3" />
        </svg>
      );
    case "schemes":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <circle cx="17" cy="9" r="2.3" />
          <path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5s5 1.5 5.5 4.5M14 15c3.7-.8 6 .8 6.5 3.5" />
        </svg>
      );
    case "others":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.2" />
          <rect x="14" y="3" width="7" height="7" rx="1.2" />
          <rect x="3" y="14" width="7" height="7" rx="1.2" />
          <rect x="14" y="14" width="7" height="7" rx="1.2" />
        </svg>
      );
  }
}

export default function QuickNavigation() {
  const pathname = usePathname();

  return (
    <div className="site-quicknav-shell">
      <nav
        className="container-page grid grid-cols-4 gap-2 sm:grid-cols-8 sm:gap-2.5"
        aria-label="Quick services"
      >
        {ITEMS.map((item) => {
          const active =
            !item.external &&
            (pathname === item.href.split("?")[0] ||
              (item.href.startsWith("/jobs?") && pathname === "/jobs"));

          return (
            <Link
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              className="group flex min-h-[66px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl border border-white/80 px-1.5 py-2 text-center shadow-sm transition duration-150 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              style={{
                backgroundColor: item.background,
                color: "#172c43",
                borderColor: item.background,
              }}
            >
              <span className="flex h-7 items-center justify-center transition-transform duration-150 group-hover:scale-105">
                <NavIcon name={item.icon} color={item.iconColor} />
              </span>
              <span className="max-w-full text-[10px] font-extrabold leading-[1.15] sm:text-[11px]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      <nav
        className="container-page mt-2 flex min-w-0 items-center gap-2 overflow-x-auto pb-1"
        aria-label="Jobs by category"
      >
        <span className="flex shrink-0 items-center gap-1.5 pr-1 text-xs font-extrabold text-ink-800 sm:text-sm">
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          Jobs by Category:
        </span>
        {JOB_LISTING_CATEGORIES.map((category) => (
          <Link
            key={category.value}
            href={`/jobs?jobCategory=${category.value}`}
            className="inline-flex h-8 shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 text-[10px] font-bold text-slate-700 shadow-sm transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 sm:px-4 sm:text-xs"
          >
            {category.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
