"use client"

import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowLeft, Copy, RefreshCwOff } from "lucide-react"
import { toast } from "sonner"

import {
  formatFullVenue,
  formatRupiah,
  formatSeats,
  formatShowtime,
  getTicketPricing,
  type CompanyInfo,
  type TicketModel,
} from "./types"

interface TicketDetailPageProps {
  item: TicketModel
  company: CompanyInfo
}

function SudahTayangStamp() {
  return (
    <svg
      width="86"
      height="86"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="size-[84px] shrink-0 -rotate-12 select-none"
      aria-label="Sudah Tayang"
    >
      {/* Outer ring */}
      <circle
        cx="55"
        cy="55"
        r="46"
        stroke="#5E6774"
        strokeWidth="2.4"
        strokeOpacity="0.85"
      />
      {/* Inner ring */}
      <circle
        cx="55"
        cy="55"
        r="34"
        stroke="#5E6774"
        strokeWidth="1.6"
        strokeOpacity="0.8"
      />
      {/* Top arc stars */}
      <g fill="#5E6774" fillOpacity="0.85">
        <path d="M55 12L56.1 15.1L59.4 15.1L56.7 17L57.7 20.1L55 18.2L52.3 20.1L53.3 17L50.6 15.1L53.9 15.1L55 12Z" />
        <path d="M35 18L36 20.6L38.8 20.6L36.5 22.2L37.4 24.8L35 23.2L32.6 24.8L33.5 22.2L31.2 20.6L34 20.6L35 18Z" transform="scale(0.9) translate(5 2)" />
        <path d="M75 18L76 20.6L78.8 20.6L76.5 22.2L77.4 24.8L75 23.2L72.6 24.8L73.5 22.2L71.2 20.6L74 20.6L75 18Z" transform="scale(0.9) translate(8 2)" />
      </g>
      {/* Bottom arc stars */}
      <g fill="#5E6774" fillOpacity="0.85">
        <path d="M55 89L56.1 92.1L59.4 92.1L56.7 94L57.7 97.1L55 95.2L52.3 97.1L53.3 94L50.6 92.1L53.9 92.1L55 89Z" />
        <path d="M35 84L36 86.6L38.8 86.6L36.5 88.2L37.4 90.8L35 89.2L32.6 90.8L33.5 88.2L31.2 86.6L34 86.6L35 84Z" transform="scale(0.9) translate(5 9)" />
        <path d="M75 84L76 86.6L78.8 86.6L76.5 88.2L77.4 90.8L75 89.2L72.6 90.8L73.5 88.2L71.2 86.6L74 86.6L75 84Z" transform="scale(0.9) translate(8 9)" />
      </g>
      {/* Center banner rectangle */}
      <rect
        x="8"
        y="42"
        width="94"
        height="26"
        rx="2"
        fill="#ECC366"
        stroke="#5E6774"
        strokeWidth="2.4"
        strokeOpacity="0.9"
      />
      <text
        x="55"
        y="59.5"
        textAnchor="middle"
        fill="#5E6774"
        fontSize="10.8"
        fontWeight="800"
        letterSpacing="0.4"
      >
        SUDAH TAYANG
      </text>
    </svg>
  )
}

function ScallopedEdge() {
  return (
    <div
      className="relative -mt-[6px] h-[10px] w-full overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-full w-full"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10px 10px, #ffffff 6px, transparent 6.5px)",
          backgroundSize: "20px 10px",
          backgroundRepeat: "repeat-x",
        }}
      />
    </div>
  )
}

export function TicketDetailPage({ item, company }: TicketDetailPageProps) {
  const router = useRouter()
  const { grandTotal } = getTicketPricing(item)

  const handleCopyOrder = async () => {
    try {
      await navigator.clipboard.writeText(item.orderNumber)
      toast.success("Nomor order berhasil disalin!")
    } catch {
      toast.info(`Nomor order: ${item.orderNumber}`)
    }
  }

  return (
    <div className="min-h-svh w-full bg-[#F7F8FA]">
      <div className="mx-auto flex min-h-svh w-full max-w-[430px] flex-col bg-white sm:border-x sm:border-[#E5E7EB]">
        {/* Top App Bar */}
        <header className="sticky top-0 z-30 flex h-[56px] items-center gap-4 border-b border-[#EFEFEF] bg-white px-4">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Kembali"
            className="-ml-1.5 flex size-9 items-center justify-center rounded-full text-[#142033] transition-colors hover:bg-slate-100 active:scale-95"
          >
            <ArrowLeft className="size-[22px]" strokeWidth={2.3} />
          </button>
          <h1 className="text-[19px] font-bold tracking-[-0.01em] text-[#222934]">
            {item.statusLabel}
          </h1>
        </header>

        {/* Scrollable Content */}
        <main className="flex flex-1 flex-col pb-8">
          {/* Main Ticket Card */}
          <section className="mx-4 mt-4 overflow-hidden rounded-[12px] border border-[#EAECF0] bg-white shadow-[0_4px_16px_rgba(15,23,42,0.08)]">
            {/* Top Navy Section */}
            <div className="flex gap-4 bg-gradient-to-br from-[#18386F] to-[#132E5C] px-4 py-4.5">
              <div className="relative h-[144px] w-[100px] shrink-0 overflow-hidden rounded-[10px] bg-slate-800 shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                {item.poster === "placeholder" ? (
                  <div className="flex h-full w-full items-center justify-center bg-[#EFEFF1]">
                    <span className="text-[16px] font-extrabold tracking-[0.06em] text-[#B8BCC4]">
                      TIX ID
                    </span>
                  </div>
                ) : (
                  <Image
                    src={item.poster}
                    alt={item.posterAlt}
                    fill
                    sizes="100px"
                    className="object-cover"
                    priority
                  />
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center py-0.5">
                <span className="font-serif text-[22px] font-bold leading-none tracking-[0.06em] text-white">
                  {item.cinemaBrand}
                </span>

                <h2 className="mt-2.5 text-[15.5px] font-bold uppercase leading-[1.25] tracking-[0.01em] text-[#E9C76C]">
                  {item.title}
                </h2>

                <p className="mt-2 text-[12px] font-medium uppercase leading-[1.35] text-white/95">
                  {formatFullVenue(item)}
                </p>

                <p className="mt-2.5 text-[13px] font-semibold text-white">
                  {formatShowtime(item)}
                </p>
              </div>
            </div>

            {/* Middle Gold Booking Band */}
            <div className="relative bg-gradient-to-r from-[#F0C66A] via-[#EEBF5F] to-[#E6B856] px-4 pt-4 pb-6">
              <div className="flex items-center justify-between gap-2">
                <div className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-2.5 text-[13.5px]">
                  <span className="font-normal text-[#6C5830]">
                    Kode Booking
                  </span>
                  <span className="inline-flex w-fit items-center rounded-[6px] bg-[#E5D2A5]/75 px-2 py-0.5 font-mono text-[15px] font-bold tracking-[0.08em] text-[#9A8861]">
                    {item.bookingCode}
                  </span>

                  <span className="font-normal text-[#5E4D2B]">
                    {item.ticketCount} Tiket
                  </span>
                  <span className="text-[15px] font-bold tracking-[0.01em] text-[#1A1A1A]">
                    {formatSeats(item.seats)}
                  </span>
                </div>

                <SudahTayangStamp />
              </div>
            </div>

            {/* Scalloped Perforation */}
            <ScallopedEdge />

            {/* Bottom White Receipt Section */}
            <div className="bg-white px-4 pt-3 pb-4.5">
              {/* Order Number Row */}
              <div className="flex items-center justify-between gap-2 pb-4">
                <span className="text-[11.5px] font-medium uppercase tracking-[0.02em] text-[#8E95A2]">
                  NOMOR ORDER
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[13.5px] font-bold tracking-[0.01em] text-[#142033] tabular-nums">
                    {item.orderNumber}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    aria-label="Salin Nomor Order"
                    className="flex size-6 items-center justify-center rounded text-[#A6822E] transition-colors hover:bg-amber-50 active:scale-95"
                  >
                    <Copy className="size-[16px]" strokeWidth={2.2} />
                  </button>
                </div>
              </div>

              <div className="h-px w-full bg-[#F0F1F4]" />

              {/* Price Breakdown */}
              <div className="space-y-3 py-4 text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium uppercase text-[#8E95A2]">
                    {item.format} KURSI
                  </span>
                  <div className="flex items-center gap-2 text-[13.5px] tabular-nums">
                    <span className="font-bold text-[#142033]">
                      {formatRupiah(item.ticketPrice)}
                    </span>
                    <span className="text-[#8E95A2]">×</span>
                    <span className="w-3 text-right font-medium text-[#8E95A2]">
                      {item.ticketCount}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium uppercase text-[#8E95A2]">
                    BIAYA LAYANAN*
                  </span>
                  <div className="flex items-center gap-2 text-[13.5px] tabular-nums">
                    <span className="font-bold text-[#142033]">
                      {formatRupiah(item.serviceFee)}
                    </span>
                    <span className="text-[#8E95A2]">×</span>
                    <span className="w-3 text-right font-medium text-[#8E95A2]">
                      {item.ticketCount}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="font-medium uppercase text-[#8E95A2]">
                    METODE PEMBAYARAN
                  </span>
                  <span className="text-[13.5px] font-bold uppercase text-[#142033]">
                    {item.paymentMethod}
                  </span>
                </div>
              </div>

              <div className="h-px w-full bg-[#F0F1F4]" />

              {/* Total Row */}
              <div className="flex items-center justify-between gap-2 pt-4">
                <span className="text-[12px] font-medium uppercase tracking-[0.02em] text-[#8E95A2]">
                  TOTAL PEMBAYARAN
                </span>
                <span className="text-[17px] font-bold text-[#142033] tabular-nums">
                  {formatRupiah(grandTotal)}
                </span>
              </div>
            </div>
          </section>

          {/* Footer Meta Info */}
          <div className="mt-5 px-4">
            <p className="text-[11.5px] font-medium uppercase tracking-[0.01em] text-[#8E95A2]">
              {company.taxNote}
            </p>
          </div>

          <div className="mx-4 my-4 h-px bg-[#EFEFEF]" />

          <div className="px-4 text-[11.5px] leading-[1.55] text-[#8E95A2]">
            <p>{company.name}</p>
            <p>NPWP: {company.npwp}</p>
            <p>{company.building}</p>
            <p>{company.street}</p>
            <p>{company.cityPostal}</p>
          </div>

          <div className="mx-4 my-4 h-px bg-[#EFEFEF]" />

          {/* Non-refundable Notice */}
          <div className="flex items-center gap-2.5 px-4">
            <RefreshCwOff
              className="size-[17px] shrink-0 text-[#D96B6B]"
              strokeWidth={2}
            />
            <p className="text-[13px] font-medium text-[#D96B6B]">
              {company.refundPolicy}
            </p>
          </div>

          <div className="mx-4 my-4 h-px bg-[#EFEFEF]" />

          {/* Help CTA */}
          <div className="px-4 text-[13.5px]">
            <span className="text-[#142033]">Butuh bantuan? </span>
            <button
              type="button"
              onClick={() =>
                toast.info("Menghubungkan ke Layanan Pelanggan TIX ID...")
              }
              className="font-medium text-[#2A87C4] hover:underline"
            >
              Hubungi Kami
            </button>
          </div>
        </main>
      </div>
    </div>
  )
}
