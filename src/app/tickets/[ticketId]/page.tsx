import { initialTickets } from "@/data";

type TicketPageProps = {
  params: { ticketId: string };
};

const TicketPage = ({ params }: TicketPageProps) => {
  const { ticketId } = params;
  const ticket = initialTickets.find((t) => t.id === ticketId);

  return (
    <div>
      <h1>Ticket number {ticketId}</h1>
      {ticket ? (
        <div>
          <h2>{ticket.title}</h2>
          <p>{ticket.content}</p>
          <p>Status: {ticket.status}</p>
        </div>
      ) : (
        <p>Ticket not found</p>
      )}
    </div>
  );
};

export default TicketPage;
