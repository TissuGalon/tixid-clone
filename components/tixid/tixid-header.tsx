"use client"

import { CircleUserRound, Search } from "lucide-react"

interface TixIdHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  notificationCount?: number
  onSupportClick?: () => void
  onProfileClick?: () => void
  onNotificationClick?: () => void
}

function SupportHeadsetIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-[25px] text-[#142033]"
      aria-hidden="true"
    >
      <path
        d="M5.5 14.5C5.5 9.80558 9.30558 6 14 6C18.6944 6 22.5 9.80558 22.5 14.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <rect
        x="3.75"
        y="13"
        width="3.8"
        height="6.4"
        rx="1.9"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="20.45"
        y="13"
        width="3.8"
        height="6.4"
        rx="1.9"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21.5 19.5C21.5 21.8 19.6 23.2 17 23.2H15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="13.5" cy="23.2" r="1.4" fill="currentColor" />
      <path
        d="M11 16.2C11.9 17.3 13 17.8 14 17.8C15 17.8 16.1 17.3 17 16.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="11.2" cy="13.2" r="1" fill="currentColor" />
      <circle cx="16.8" cy="13.2" r="1" fill="currentColor" />
      {/* Gold sparkle accent */}
      <path
        d="M23.5 2.5L24.1 4.4L26 5L24.1 5.6L23.5 7.5L22.9 5.6L21 5L22.9 4.4L23.5 2.5Z"
        fill="#F2C22C"
      />
      <circle cx="20.2" cy="2.9" r="0.8" fill="#F2C22C" />
    </svg>
  )
}

function NotificationBellIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-[24px] text-[#142033]"
      aria-hidden="true"
    >
      <path
        d="M13 3.2C9.2 3.2 6.8 6.1 6.8 9.6V13.8L4.9 17.2C4.5 17.9 5 18.8 5.8 18.8H20.2C21 18.8 21.5 17.9 21.1 17.2L19.2 13.8V9.6C19.2 6.1 16.8 3.2 13 3.2Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 19.1C10.8 20.6 11.8 21.6 13 21.6C14.2 21.6 15.2 20.6 15.5 19.1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TixIdHeader({
  searchQuery,
  onSearchChange,
  notificationCount = 35,
  onSupportClick,
  onProfileClick,
  onNotificationClick,
}: TixIdHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#EFEFEF] bg-white px-4 py-2.5">
      <div className="flex h-[38px] flex-1 items-center gap-2.5 rounded-full bg-[#EFEFF1] px-3.5 transition-shadow focus-within:ring-2 focus-within:ring-[#1E75B8]/25">
        <Search className="size-[19px] shrink-0 text-[#142033]" strokeWidth={2.2} />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari di TIX ID"
          aria-label="Cari di TIX ID"
          className="w-full bg-transparent text-[14.5px] font-normal text-[#142033] placeholder:text-[#8E95A2] focus:outline-none"
        />
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onSupportClick}
          aria-label="Layanan Pelanggan"
          className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-slate-100 active:scale-95"
        >
          <SupportHeadsetIcon />
        </button>

        <button
          type="button"
          onClick={onProfileClick}
          aria-label="Profil Saya"
          className="flex size-8 items-center justify-center rounded-full text-[#142033] transition-colors hover:bg-slate-100 active:scale-95"
        >
          <CircleUserRound className="size-[25px]" strokeWidth={2} />
        </button>

        <button
          type="button"
          onClick={onNotificationClick}
          aria-label={`Notifikasi (${notificationCount})`}
          className="relative flex size-8 items-center justify-center rounded-full transition-colors hover:bg-slate-100 active:scale-95"
        >
          <NotificationBellIcon />
          {notificationCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F5C71A] px-1 text-[10px] font-bold leading-none text-[#142033]">
              {notificationCount > 99 ? "99+" : notificationCount}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
