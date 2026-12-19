"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { SearchX, Ticket } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { BottomNav } from "./bottom-nav"
import { TixIdHeader } from "./tixid-header"
import { TransactionCard } from "./transaction-card"
import {
  CATEGORY_FILTERS,
  TRANSACTIONS,
  type BottomNavKey,
  type CategoryFilter,
  type MainTab,
  type TransactionItem,
} from "./types"

export function TixIdTicketsPage() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<MainTab>("transaksi")
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("Film")
  const [activeNav, setActiveNav] = useState<BottomNavKey>("tiket")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return TRANSACTIONS.filter((item) => {
      if (item.category !== activeCategory) return false
      if (!query) return true
      return (
        item.title.toLowerCase().includes(query) ||
        item.venue.toLowerCase().includes(query)
      )
    })
  }, [activeCategory, searchQuery])

  const handleShareReview = (item: TransactionItem) => {
    toast.success(`Ulasan "${item.title}" siap dibagikan!`)
  }

  const handleCardClick = (item: TransactionItem) => {
    router.push(`/tiket/${item.id}`)
  }

  const handleNavChange = (key: BottomNavKey) => {
    setActiveNav(key)
    if (key !== "tiket") {
      toast.info(
        key === "beranda"
          ? "Halaman Beranda sedang disiapkan."
          : "Halaman Bioskop sedang disiapkan."
      )
    }
  }

  return (
    <div className="min-h-svh w-full bg-[#F7F8FA]">
      <div className="mx-auto flex min-h-svh w-full max-w-[430px] flex-col bg-white sm:border-x sm:border-[#E5E7EB]">
        {/* Top Search & Action Header */}
        <TixIdHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          notificationCount={35}
          onSupportClick={() =>
            toast.info("Layanan Pelanggan TIX ID tersedia 24/7.")
          }
          onProfileClick={() => toast.info("Membuka profil akun TIX ID.")}
          onNotificationClick={() =>
            toast.info("Kamu memiliki 35 notifikasi belum dibaca.")
          }
        />

        {/* Primary Underline Tabs */}
        <div
          role="tablist"
          aria-label="Kategori Tiket"
          className="grid grid-cols-2 border-b border-[#E5E7EB] bg-white"
        >
          <button
            role="tab"
            type="button"
            aria-selected={activeTab === "aktif"}
            onClick={() => setActiveTab("aktif")}
            className={cn(
              "relative flex h-[48px] items-center justify-center text-[13.5px] uppercase tracking-[0.02em] transition-colors",
              activeTab === "aktif"
                ? "font-bold text-[#111827]"
                : "font-semibold text-[#8A9099] hover:text-[#4B5563]"
            )}
          >
            TIKET AKTIF
            {activeTab === "aktif" && (
              <span className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#1E75B8]" />
            )}
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={activeTab === "transaksi"}
            onClick={() => setActiveTab("transaksi")}
            className={cn(
              "relative flex h-[48px] items-center justify-center text-[13.5px] uppercase tracking-[0.02em] transition-colors",
              activeTab === "transaksi"
                ? "font-bold text-[#111827]"
                : "font-semibold text-[#8A9099] hover:text-[#4B5563]"
            )}
          >
            DAFTAR TRANSAKSI
            {activeTab === "transaksi" && (
              <span className="absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#1E75B8]" />
            )}
          </button>
        </div>

        {/* Main Scrollable Content */}
        <main className="flex flex-1 flex-col bg-white">
          {activeTab === "transaksi" ? (
            <>
              {/* Category Filter Chips */}
              <div className="flex items-center gap-3 px-4 pt-4 pb-2">
                {CATEGORY_FILTERS.map((category) => {
                  const isActive = activeCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={cn(
                        "inline-flex h-[34px] min-w-[78px] items-center justify-center rounded-[7px] px-4 text-[13px] font-semibold transition-all active:scale-[0.98]",
                        isActive
                          ? "border border-[#2E8BC0] bg-[#F8FCFF] text-[#1E75B8] shadow-[0_1px_2px_rgba(30,117,184,0.08)]"
                          : "border border-[#E2E4E8] bg-white text-[#1A2230] shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-slate-300"
                      )}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              {/* Transaction List */}
              <div className="flex flex-1 flex-col divide-y divide-transparent">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((item) => (
                    <TransactionCard
                      key={item.id}
                      item={item}
                      onShareReview={handleShareReview}
                      onCardClick={handleCardClick}
                    />
                  ))
                ) : (
                  <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
                    <div className="flex size-14 items-center justify-center rounded-full bg-[#F3F4F6] text-[#8E95A2]">
                      <SearchX className="size-6" />
                    </div>
                    <h3 className="mt-4 text-[15px] font-semibold text-[#111827]">
                      Belum ada transaksi {activeCategory}
                    </h3>
                    <p className="mt-1 max-w-[260px] text-[13px] text-[#6B7280]">
                      {searchQuery
                        ? `Tidak ditemukan hasil untuk "${searchQuery}".`
                        : `Riwayat transaksi ${activeCategory.toLowerCase()} kamu akan tampil di sini.`}
                    </p>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-20 text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#F0F7FC] text-[#1E75B8]">
                <Ticket className="size-8" />
              </div>
              <h3 className="mt-4 text-[16px] font-bold text-[#111827]">
                Belum Ada Tiket Aktif
              </h3>
              <p className="mt-1.5 max-w-[280px] text-[13.5px] leading-relaxed text-[#6B7280]">
                Tiket film atau event yang akan datang akan muncul di halaman
                ini.
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("transaksi")}
                className="mt-5 rounded-full bg-[#142840] px-5 py-2 text-[13px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Lihat Daftar Transaksi
              </button>
            </div>
          )}
        </main>

        {/* Bottom Navigation Bar */}
        <BottomNav active={activeNav} onChange={handleNavChange} />
      </div>
    </div>
  )
}
