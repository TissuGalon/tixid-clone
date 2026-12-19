import { TixIdTicketsPage } from "@/components/tixid/tixid-tickets-page"
import { getAllTickets } from "@/lib/repositories/ticket-repository"

export default function HomePage() {
  const tickets = getAllTickets()
  return <TixIdTicketsPage tickets={tickets} />
}
