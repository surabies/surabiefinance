import React from "react"

import { TicketType } from "@/types/ticket"

interface TicketFilterProps {
  tickets: TicketType[]
  setFilter: (filter: string) => void
}

const TicketFilter: React.FC<TicketFilterProps> = ({ tickets, setFilter }) => {
  const pendingC = tickets.filter((t) => t.Status === "Pending").length
  const openC = tickets.filter((t) => t.Status === "Open").length
  const closeC = tickets.filter((t) => t.Status === "Closed").length

  return (
    <div className="grid grid-cols-12 gap-6">
      <div
        className="bg-lightprimary col-span-12 cursor-pointer rounded-md p-30 text-center md:col-span-6 lg:col-span-3"
        onClick={() => setFilter("total_tickets")}
      >
        <h3 className="text-2xl text-primary">{tickets.length}</h3>
        <h6 className="text-base text-primary">Total Tickets</h6>
      </div>

      <div
        className="bg-lightwarning col-span-12 cursor-pointer rounded-md p-30 text-center md:col-span-6 lg:col-span-3"
        onClick={() => setFilter("Pending")}
      >
        <h3 className="text-warning text-2xl">{pendingC}</h3>
        <h6 className="text-warning text-base">Pending Tickets</h6>
      </div>

      <div
        className="bg-lightsuccess col-span-12 cursor-pointer rounded-md p-30 text-center md:col-span-6 lg:col-span-3"
        onClick={() => setFilter("Open")}
      >
        <h3 className="text-success text-2xl">{openC}</h3>
        <h6 className="text-success text-base">Open Tickets</h6>
      </div>

      <div
        className="bg-lighterror col-span-12 cursor-pointer rounded-md p-30 text-center md:col-span-6 lg:col-span-3"
        onClick={() => setFilter("Closed")}
      >
        <h3 className="text-error text-2xl">{closeC}</h3>
        <h6 className="text-error text-base">Closed Tickets</h6>
      </div>
    </div>
  )
}

export default TicketFilter
