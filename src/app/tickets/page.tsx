import { Heading } from "@/components/heading";
import { Suspense } from "react";
import { TicketList } from "@/features/ticket/components/ticket-list";
import Spinner from "@/components/spinner";
import ClientErrorBoundary from "@/components/error/client-error-boundary";
import { CardCompact } from "@/components/card-compact";
import { TicketUpsertForm } from "@/features/ticket/components/ticket-upsert-form";
import { RedirectToast } from "@/components/redirect-toast";

const TicketsPage = () => {
  return (
    <>
      <div className="flex flex-col flex-1 gap-y-8">
        <Heading
          title="Welcome to the Tickets Page"
          description="Here you can view and manage all your tickets."
        />

        <CardCompact
          title="Create a New Ticket"
          description="Fill out the form below to create a new ticket."
          content={<TicketUpsertForm />}
          className="w-full max-w-md mx-auto"
        />

        <ClientErrorBoundary>
          <Suspense fallback={<Spinner />}>
            <TicketList />
          </Suspense>
        </ClientErrorBoundary>
      </div>

      <RedirectToast />
    </>
  );
};

export default TicketsPage;
