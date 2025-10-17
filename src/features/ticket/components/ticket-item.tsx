import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ticketPath } from "@/paths";
import Link from "next/link";
import { TICKET_ICONS } from "../constants";
import { LucideSquareArrowOutUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

type TicketItemProps = {
  ticket: import("../types").Ticket;
  isDetailed?: boolean;
};

const TicketItem = ({ ticket, isDetailed }: TicketItemProps) => {
  const detailButton = (
    <Button asChild variant="outline" size="icon">
      <Link href={ticketPath(ticket.id)}>
        <LucideSquareArrowOutUpRight />
      </Link>
    </Button>
  );

  return (
    <div
      className={clsx(
        "w-full mx-auto flex gap-x-1",
        isDetailed ? "max-w-3xl" : "max-w-md"
      )}
    >
      <Card key={ticket.id} className="w-full">
        <CardHeader>
          <CardTitle className="flex justify-between items-center overflow-hidden">
            <span className="truncate">{ticket.title}</span>
            <span>{TICKET_ICONS[ticket.status]}</span>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <span
            className={clsx("whitespace-break-spaces", {
              "line-clamp-3": !isDetailed,
            })}
          >
            {ticket.content}
          </span>
        </CardContent>
      </Card>

      {isDetailed ? null : (
        <div className="flex flex-col gap-y-1">{detailButton}</div>
      )}
    </div>
  );
};

export { TicketItem };
