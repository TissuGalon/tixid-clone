"use client"

import Image from "next/image"
import { MapPin, Star, Ticket } from "lucide-react"

import { cn } from "@/lib/utils"
import type { TicketModel } from "./types"

interface TransactionCardProps {
  item: TicketModel
  onShareReview?: (item: TicketModel) => void
  onCardClick?: (item: TicketModel) => void
}

export function TransactionCard({
  item,
  onShareReview,
  onCardClick,
}: TransactionCardProps) {
  return (
    <article
      className="border-b border-[#E5E7EB] bg-white px-4 py-4.5 transition-colors hover:bg-slate-50/40"
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onCardClick?.(item)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            onCardClick?.(item)
          }
        }}
        className="flex cursor-pointer gap-3.5 text-left outline-none focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-[#1E75B8]/40"
      >
        {/* Poster Thumbnail */}
        <div className="relative h-[132px] w-[92px] shrink-0 overflow-hidden rounded-[12px] bg-[#EFEFF1] shadow-[0_2px_6px_rgba(15,23,42,0.08)]">
          {item.poster === "placeholder" ? (
            <div className="flex h-full w-full items-center justify-center bg-[#EFEFF1]">
              <span className="text-[15px] font-extrabold tracking-[0.06em] text-[#B8BCC4]">
                TIX ID
              </span>
            </div>
          ) : (
            <Image
              src={item.poster}
              alt={item.posterAlt}
              fill
              sizes="92px"
              className="object-cover"
              priority={item.id === "tx-avengers" || item.id === "tx-dune"}
            />
          )}
        </div>

        {/* Details */}
        <div className="flex min-w-0 flex-1 flex-col pt-0.5">
          <h2 className="text-[15.5px] font-bold leading-[1.24] tracking-[-0.01em] text-[#0D1B2A]">
            {item.title}
          </h2>

          <div className="mt-2 flex items-center gap-1.5 text-[12.5px] font-normal text-[#5C6470]">
            <MapPin
              className="size-[13.5px] shrink-0 fill-[#6E7681] text-[#6E7681]"
              strokeWidth={1.6}
            />
            <span className="truncate uppercase tracking-[0.01em]">
              {item.venue}
            </span>
          </div>

          <div className="mt-1 flex items-center gap-1.5 text-[12.5px] font-normal text-[#5C6470]">
            <Ticket
              className="size-[13.5px] shrink-0 fill-[#6E7681] text-[#6E7681]"
              strokeWidth={1.6}
            />
            <span>{item.quantityLabel}</span>
          </div>

          <p className="mt-1.5 text-[12.5px] text-[#8E95A2]">
            <span>{item.dateText} </span>
            <span className="font-semibold text-[#6E7681]">{item.timeText}</span>
          </p>

          <div className="mt-auto flex justify-end pt-2">
            <span
              className={cn(
                "text-[13.5px] font-semibold leading-none",
                item.status === "Berhasil" && "text-[#1E75B8]",
                item.status === "Menunggu" && "text-amber-600",
                item.status === "Dibatalkan" && "text-rose-600"
              )}
            >
              {item.status}
            </span>
          </div>
        </div>
      </div>

      {/* Rating & Share Review Bar */}
      {typeof item.rating === "number" && (
        <div className="mt-4 flex items-center justify-between rounded-[10px] border border-[#F0F1F4] bg-[#F7F8FA] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <Star
              className="size-[15px] fill-[#142033] text-[#142033]"
              strokeWidth={1.5}
            />
            <span className="text-[13.5px] font-bold text-[#142033]">
              {item.rating === 10 ? "10" : item.rating.toFixed(1)}
            </span>
            <span className="text-[13px] font-normal text-[#5C6470]">
              Nilaimu
            </span>
          </div>

          <button
            type="button"
            onClick={() => onShareReview?.(item)}
            className="rounded-full border border-[#1E293B] bg-white px-4 py-1 text-[12px] font-medium text-[#142033] transition-colors hover:bg-[#142033] hover:text-white active:scale-[0.98]"
          >
            Bagikan ulasan
          </button>
        </div>
      )}
    </article>
  )
}
