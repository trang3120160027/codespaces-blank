import { Placeholder } from "@/components/placeholder";
import { Button } from "@/components/ui/button";
import { initialTickets } from "@/data";
import { TicketItem } from "@/features/ticket/components/ticket-item";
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
        <div className="flex justify-center animate-fade-in-from-top">
          <TicketItem ticket={ticket} isDetailed />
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
