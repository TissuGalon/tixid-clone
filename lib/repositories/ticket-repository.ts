import rawDataset from "@/data/tickets.json"
import {
  TicketDatasetSchema,
  type CompanyInfo,
  type TicketCategory,
  type TicketModel,
} from "@/lib/models/ticket"

const dataset = TicketDatasetSchema.parse(rawDataset)

export function getAllTickets(): TicketModel[] {
  return dataset.tickets
}

export function getTicketById(id: string): TicketModel | undefined {
  return dataset.tickets.find((ticket) => ticket.id === id)
}

export function filterTickets(
  tickets: TicketModel[],
  category: TicketCategory,
  searchQuery = ""
): TicketModel[] {
  const query = searchQuery.trim().toLowerCase()
  return tickets.filter((ticket) => {
    if (ticket.category !== category) return false
    if (!query) return true
    return (
      ticket.title.toLowerCase().includes(query) ||
      ticket.venue.toLowerCase().includes(query)
    )
  })
}

export function getCompanyInfo(): CompanyInfo {
  return dataset.company
}
