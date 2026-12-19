export type MainTab = "aktif" | "transaksi"
export type CategoryFilter = "Film" | "Makanan" | "Event"
export type BottomNavKey = "beranda" | "bioskop" | "tiket"

export interface TransactionItem {
  id: string
  category: CategoryFilter
  title: string
  cinemaBrand: string
  venue: string
  format: string
  studio: string
  quantityLabel: string
  ticketCount: number
  dateText: string
  timeText: string
  status: "Berhasil" | "Menunggu" | "Dibatalkan"
  statusLabel: string
  rating?: number
  poster: string
  posterAlt: string
  bookingCode: string
  seats: string
  orderNumber: string
  ticketPrice: number
  serviceFee: number
  paymentMethod: string
}

export const TRANSACTIONS: TransactionItem[] = [
  {
    id: "tx-avengers",
    category: "Film",
    title: "AVENGERS: DOOMSDAY (INFINITY VISION)",
    cinemaBrand: "XXI",
    venue: "RINGROAD CITYWALKS XXI",
    format: "REGULER 2D",
    studio: "STUDIO 3",
    quantityLabel: "Tiket (1)",
    ticketCount: 1,
    dateText: "Jumat, 18 Des 2026,",
    timeText: "17:25",
    status: "Berhasil",
    statusLabel: "Sudah Tayang",
    rating: 7.0,
    poster: "/posters/avengers-doomsday.jpg",
    posterAlt: "Poster Avengers: Doomsday (Infinity Vision)",
    bookingCode: "84219",
    seats: "G12",
    orderNumber: "2128814009341276418",
    ticketPrice: 45000,
    serviceFee: 4000,
    paymentMethod: "QRIS",
  },
  {
    id: "tx-dune",
    category: "Film",
    title: "DUNE: PART THREE",
    cinemaBrand: "XXI",
    venue: "DELIPARK IMAX",
    format: "IMAX 2D",
    studio: "STUDIO 1",
    quantityLabel: "Tiket (1)",
    ticketCount: 1,
    dateText: "Rabu, 16 Des 2026,",
    timeText: "15:20",
    status: "Berhasil",
    statusLabel: "Sudah Tayang",
    rating: 9.0,
    poster: "/posters/dune-part-three.jpg",
    posterAlt: "Poster Dune: Part Three",
    bookingCode: "75736",
    seats: "H15",
    orderNumber: "2128792007859585024",
    ticketPrice: 55000,
    serviceFee: 4000,
    paymentMethod: "QRIS",
  },
  {
    id: "tx-odyssey",
    category: "Film",
    title: "THE ODYSSEY",
    cinemaBrand: "XXI",
    venue: "DELIPARK IMAX",
    format: "IMAX 2D",
    studio: "STUDIO 1",
    quantityLabel: "Tiket (2)",
    ticketCount: 2,
    dateText: "Jumat, 07 Agu 2026,",
    timeText: "11:30",
    status: "Berhasil",
    statusLabel: "Sudah Tayang",
    rating: 8.5,
    poster: "/posters/the-odyssey.jpg",
    posterAlt: "Poster The Odyssey",
    bookingCode: "63904",
    seats: "F10, F11",
    orderNumber: "2128411005218940112",
    ticketPrice: 55000,
    serviceFee: 4000,
    paymentMethod: "QRIS",
  },
]

export function formatRupiah(amount: number) {
  return `Rp${amount.toLocaleString("id-ID")}`
}

export const CATEGORY_FILTERS: CategoryFilter[] = ["Film", "Makanan", "Event"]
