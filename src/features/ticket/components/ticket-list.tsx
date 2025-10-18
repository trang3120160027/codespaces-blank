import { getTickets } from "@/features/ticket/queries/get-tickets";
import { TicketItem } from "@/features/ticket/components/ticket-item";

const TicketList = async () => {
  const tickets = await getTickets();

  return (
    <div className="flex flex-col gap-y-4 flex-1 animate-fade-in-from-top">
      {tickets.map((ticket) => (
        <TicketItem key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
};

export { TicketList };
