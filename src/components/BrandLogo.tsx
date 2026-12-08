import { siteConfig } from "@/config/site";

export function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="24" cy="24" r="21" stroke="#54a418" strokeWidth="3" fill="#f5fbf0" />
        <path
          d="M24 8V28"
          stroke="#164e78"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M19 14L29 18M19 20L29 24"
          stroke="#54a418"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M24 39C27.5 39 30 36.4 30 33.2C30 30.2 26.8 26.6 24 23.5C21.2 26.6 18 30.2 18 33.2C18 36.4 20.5 39 24 39Z"
          fill="#164e78"
        />
        <path
          d="M11 38H37"
          stroke="#54a418"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <span className="block text-[15px] font-bold tracking-wide text-[#164e78] uppercase sm:text-base">
          {siteConfig.businessName}
        </span>
        <span className="block text-[11px] font-semibold tracking-wider text-[#54a418] uppercase">
          Drilling Services
        </span>
      </div>
    </div>
  );
}
