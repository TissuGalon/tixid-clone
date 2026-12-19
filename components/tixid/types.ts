export type MainTab = "aktif" | "transaksi"
export type BottomNavKey = "beranda" | "bioskop" | "tiket"

export {
  TICKET_CATEGORIES,
  formatFullVenue,
  formatRupiah,
  formatSeats,
  formatShowtime,
  getTicketPricing,
  type CompanyInfo,
  type TicketCategory,
  type TicketModel,
  type TicketStatus,
} from "@/lib/models/ticket"
