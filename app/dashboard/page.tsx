import { TixIdTicketsPage } from "@/components/tixid/tixid-tickets-page"
import { getAllTickets } from "@/lib/repositories/ticket-repository"

export default function DashboardPage() {
  const tickets = getAllTickets()
  return <TixIdTicketsPage tickets={tickets} />
}
