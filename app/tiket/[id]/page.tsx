import { notFound } from "next/navigation"

import { TicketDetailPage } from "@/components/tixid/ticket-detail-page"
import { TRANSACTIONS } from "@/components/tixid/types"

export function generateStaticParams() {
  return TRANSACTIONS.map((item) => ({
    id: item.id,
  }))
}

export default async function TiketDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const item = TRANSACTIONS.find((tx) => tx.id === id)

  if (!item) {
    notFound()
  }

  return <TicketDetailPage item={item} />
}
