import { z } from "zod"

export const TicketCategorySchema = z.enum(["Film", "Makanan", "Event"])
export type TicketCategory = z.infer<typeof TicketCategorySchema>

export const TicketStatusSchema = z.enum([
  "Berhasil",
  "Menunggu",
  "Dibatalkan",
])
export type TicketStatus = z.infer<typeof TicketStatusSchema>

export const TicketModelSchema = z.object({
  id: z.string().min(1),
  category: TicketCategorySchema,
  title: z.string().min(1),
  cinemaBrand: z.string().min(1),
  venue: z.string().min(1),
  format: z.string().min(1),
  studio: z.string().min(1),
  quantityLabel: z.string().min(1),
  ticketCount: z.number().int().positive(),
  dateText: z.string().min(1),
  timeText: z.string().min(1),
  status: TicketStatusSchema,
  statusLabel: z.string().min(1),
  rating: z.number().min(0).max(10).optional(),
  poster: z.string().min(1),
  posterAlt: z.string().min(1),
  bookingCode: z.string().min(1),
  seats: z.array(z.string().min(1)).min(1),
  orderNumber: z.string().min(1),
  ticketPrice: z.number().int().nonnegative(),
  serviceFee: z.number().int().nonnegative(),
  paymentMethod: z.string().min(1),
  fake: z.boolean().default(false),
})

export type TicketModel = z.infer<typeof TicketModelSchema>

export const CompanyInfoSchema = z.object({
  name: z.string().min(1),
  npwp: z.string().min(1),
  building: z.string().min(1),
  street: z.string().min(1),
  cityPostal: z.string().min(1),
  refundPolicy: z.string().min(1),
  taxNote: z.string().min(1),
})

export type CompanyInfo = z.infer<typeof CompanyInfoSchema>

export const TicketDatasetSchema = z.object({
  tickets: z.array(TicketModelSchema),
  company: CompanyInfoSchema,
})

export type TicketDataset = z.infer<typeof TicketDatasetSchema>

export interface TicketPricingBreakdown {
  subtotal: number
  serviceFeeTotal: number
  grandTotal: number
}

export function getTicketPricing(ticket: TicketModel): TicketPricingBreakdown {
  const subtotal = ticket.ticketPrice * ticket.ticketCount
  const serviceFeeTotal = ticket.serviceFee * ticket.ticketCount
  return {
    subtotal,
    serviceFeeTotal,
    grandTotal: subtotal + serviceFeeTotal,
  }
}

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`
}

export function formatSeats(seats: string[]): string {
  return seats.join(", ")
}

export function formatFullVenue(ticket: TicketModel): string {
  return `${ticket.venue}, ${ticket.format}, ${ticket.studio}`
}

export function formatShowtime(ticket: TicketModel): string {
  return `${ticket.dateText} ${ticket.timeText}`
}

export const TICKET_CATEGORIES: TicketCategory[] = ["Film", "Makanan", "Event"]
