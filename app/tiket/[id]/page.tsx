import { notFound } from "next/navigation"

import { TicketDetailPage } from "@/components/tixid/ticket-detail-page"
import {
  getAllTickets,
  getCompanyInfo,
  getTicketById,
} from "@/lib/repositories/ticket-repository"

export function generateStaticParams() {
  return getAllTickets().map((ticket) => ({
    id: ticket.id,
  }))
}

export default async function TiketDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = getTicketById(id)

  if (!item) {
    notFound()
  }

  return <TicketDetailPage item={item} company={getCompanyInfo()} />
}
