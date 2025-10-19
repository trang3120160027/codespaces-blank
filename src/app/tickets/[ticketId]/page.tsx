import { TicketItem } from "@/features/ticket/components/ticket-item";
import { getTicket } from "@/features/ticket/queries/get-ticket";

type TicketPageProps = {
  params: Promise<{ ticketId: string }>;
};

const TicketPage = async ({ params }: TicketPageProps) => {
  const { ticketId } = await params;
  const ticket = await getTicket(ticketId);

  return (
    <>
      {ticket && (
        <div className="flex justify-center animate-fade-in-from-top">
          <TicketItem ticket={ticket} isDetailed />
        </div>
      )}
    </>
  );
};

export default TicketPage;
