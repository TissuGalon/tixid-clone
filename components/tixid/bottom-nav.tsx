"use client"

import { cn } from "@/lib/utils"
import type { BottomNavKey } from "./types"

interface BottomNavProps {
  active: BottomNavKey
  onChange: (key: BottomNavKey) => void
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-[24px]", active ? "text-[#142840]" : "text-[#CBCED4]")}
      aria-hidden="true"
    >
      <path
        d="M3.8 10.6C3.8 9.95 4.1 9.33 4.62 8.93L10.72 4.21C11.47 3.63 12.53 3.63 13.28 4.21L19.38 8.93C19.9 9.33 20.2 9.95 20.2 10.6V18.6C20.2 19.7 19.3 20.6 18.2 20.6H5.8C4.7 20.6 3.8 19.7 3.8 18.6V10.6Z"
        fill="currentColor"
      />
    </svg>
  )
}

function CinemaIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-[24px]", active ? "text-[#142840]" : "text-[#CBCED4]")}
      aria-hidden="true"
    >
      <path
        d="M11 4.2C11 3.54 11.54 3 12.2 3H18.8C19.46 3 20 3.54 20 4.2V20.5H11V4.2Z"
        fill="currentColor"
      />
      <rect x="4" y="8.5" width="7" height="12" rx="1" fill="currentColor" />
      <rect x="13" y="5.5" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="16.2" y="5.5" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="13" y="9" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="16.2" y="9" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="13" y="12.5" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="16.2" y="12.5" width="1.8" height="2" rx="0.4" fill="white" />
      <rect x="6.5" y="11" width="1.8" height="1.8" rx="0.4" fill="white" />
      <rect x="6.5" y="14.5" width="1.8" height="1.8" rx="0.4" fill="white" />
    </svg>
  )
}

function TicketNavIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="26"
      height="24"
      viewBox="0 0 26 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-[26px]", active ? "text-[#142840]" : "text-[#CBCED4]")}
      aria-hidden="true"
    >
      <path
        d="M3 7.2C3 5.98 3.98 5 5.2 5H20.8C22.02 5 23 5.98 23 7.2V9.7C21.7 9.7 20.65 10.73 20.65 12C20.65 13.27 21.7 14.3 23 14.3V16.8C23 18.02 22.02 19 20.8 19H5.2C3.98 19 3 18.02 3 16.8V14.3C4.3 14.3 5.35 13.27 5.35 12C5.35 10.73 4.3 9.7 3 9.7V7.2Z"
        fill="currentColor"
      />
      <rect x="10.2" y="9.2" width="5.6" height="1.8" rx="0.9" fill="white" />
      <rect x="10.2" y="13" width="5.6" height="1.8" rx="0.9" fill="white" />
    </svg>
  )
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  const navItems: { key: BottomNavKey; label: string }[] = [
    { key: "beranda", label: "Beranda" },
    { key: "bioskop", label: "Bioskop" },
    { key: "tiket", label: "Tiket" },
  ]

  return (
    <nav
      aria-label="Navigasi Utama"
      className="sticky bottom-0 z-30 border-t border-[#E5E7EB] bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-2px_10px_rgba(15,23,42,0.04)]"
    >
      <div className="grid h-[62px] grid-cols-3">
        {navItems.map((item) => {
          const isActive = active === item.key
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              className="flex flex-col items-center justify-center gap-1 transition-transform active:scale-95"
            >
              {item.key === "beranda" && <HomeIcon active={isActive} />}
              {item.key === "bioskop" && <CinemaIcon active={isActive} />}
              {item.key === "tiket" && <TicketNavIcon active={isActive} />}
              <span
                className={cn(
                  "text-[11.5px] leading-none",
                  isActive
                    ? "font-semibold text-[#142840]"
                    : "font-normal text-[#8E95A2]"
                )}
              >
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
