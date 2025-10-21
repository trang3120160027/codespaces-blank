import { CardCompact } from "@/components/card-compact";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";
import { getTicket } from "@/features/ticket/queries/get-ticket";
import { notFound } from "next/navigation";

type TicketEditPageProps = {
  params: {
    ticketId: string;
  };
};

const TicketEditPage = async ({ params }: TicketEditPageProps) => {
  const { ticketId } = await params;
  const ticket = await getTicket(ticketId);

  if (!ticket) {
    notFound();
  }

  return (
    <div className="flex flex-col flex-1 justify-center items-center">
      <CardCompact
        title="Edit Ticket"
        description="Edit the details of your ticket here."
        content={<TicketUpsertForm ticket={ticket} />}
        className="w-full max-w-md animate-fade-in-from-top"
      />
    </div>
  );
};

export default TicketEditPage;
