import { Placeholder } from "@/components/placeholder";
import { Button } from "@/components/ui/button";
import { initialTickets } from "@/data";
import { ticketsPath } from "@/paths";
import Link from "next/link";

type TicketPageProps = {
  params: { ticketId: string };
};

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params;
  const ticket = initialTickets.find((t) => t.id === ticketId);

  return (
    <>
      {ticket ? (
        <div>
          <h1>Ticket number {ticket.id}</h1>
          <h2>{ticket.title}</h2>
          <p>{ticket.content}</p>
          <p>Status: {ticket.status}</p>
        </div>
      ) : (
        <Placeholder
          label="No ticket found"
          button={
            <Button asChild variant="outline">
              <Link href={ticketsPath()}>Back to tickets</Link>
            </Button>
          }
        />
      )}
    </>
  );
};

export default TicketPage;
