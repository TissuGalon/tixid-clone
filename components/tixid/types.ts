export type MainTab = "aktif" | "transaksi"
export type CategoryFilter = "Film" | "Makanan" | "Event"
export type BottomNavKey = "beranda" | "bioskop" | "tiket"

export interface TransactionItem {
  id: string
  category: CategoryFilter
  title: string
  venue: string
  quantityLabel: string
  dateText: string
  timeText: string
  status: "Berhasil" | "Menunggu" | "Dibatalkan"
  rating?: number
  poster: string
  posterAlt: string
}

export const TRANSACTIONS: TransactionItem[] = [
  {
    id: "tx-avengers",
    category: "Film",
    title: "AVENGERS: DOOMSDAY (INFINITY VISION)",
    venue: "RINGROAD CITYWALKS XXI",
    quantityLabel: "Tiket (1)",
    dateText: "Jumat, 18 Des 2026,",
    timeText: "17:25",
    status: "Berhasil",
    rating: 7.0,
    poster: "/posters/avengers-doomsday.jpg",
    posterAlt: "Poster Avengers: Doomsday (Infinity Vision)",
  },
  {
    id: "tx-dune",
    category: "Film",
    title: "DUNE: PART THREE",
    venue: "DELIPARK IMAX",
    quantityLabel: "Tiket (1)",
    dateText: "Rabu, 16 Des 2026,",
    timeText: "15:20",
    status: "Berhasil",
    rating: 9.0,
    poster: "/posters/dune-part-three.jpg",
    posterAlt: "Poster Dune: Part Three",
  },
  {
    id: "tx-odyssey",
    category: "Film",
    title: "THE ODYSSEY",
    venue: "DELIPARK IMAX",
    quantityLabel: "Tiket (2)",
    dateText: "Jumat, 07 Agu 2026,",
    timeText: "11:30",
    status: "Berhasil",
    rating: 8.5,
    poster: "/posters/the-odyssey.jpg",
    posterAlt: "Poster The Odyssey",
  },
]

export const CATEGORY_FILTERS: CategoryFilter[] = ["Film", "Makanan", "Event"]
