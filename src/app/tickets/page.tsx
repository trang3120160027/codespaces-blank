import { initialTickets } from "@/data";

import { Heading } from "@/components/heading";
import { TicketItem } from "@/features/ticket/components/ticket-item";

const TicketsPage = () => {
  return (
    <div className="flex flex-col flex-1 gap-y-8">
      <Heading
        title="Welcome to the Tickets Page"
        description="Here you can view and manage all your tickets."
      />

      <div className="flex flex-col gap-y-4 flex-1 animate-fade-in-from-top">
        {initialTickets.map((ticket) => (
          <TicketItem key={ticket.id} ticket={ticket} />
        ))}
      </div>
    </div>
  );
};

export default TicketsPage;
