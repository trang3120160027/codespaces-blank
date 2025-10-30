import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { ticketEditPath, ticketPath } from "@/paths";
import Link from "next/link";
import { TICKET_ICONS } from "../constants";
import {
  LucidePencil,
  LucideSquareArrowOutUpRight,
  LucideTrash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import clsx from "clsx";
import { Ticket } from "@/generated/prisma";
import { deleteTicket } from "../actions/delete-ticket";
import { toCurrencyFromcent } from "@/utils/currency";

import { TicketMoreMenu } from "./ticket-more-menu";

import { LucideMoreVertical } from "lucide-react";

type TicketItemProps = {
  ticket: Ticket;
  isDetailed?: boolean;
};

const TicketItem = ({ ticket, isDetailed }: TicketItemProps) => {
  const detailButton = (
    <Button asChild variant="outline" size="icon">
      <Link prefetch href={ticketPath(ticket.id)}>
        <LucideSquareArrowOutUpRight />
      </Link>
    </Button>
  );

  const editButton = (
    <Button asChild variant="outline" size="icon">
      <Link prefetch href={ticketEditPath(ticket.id)}>
        <LucidePencil />
      </Link>
    </Button>
  );

  const deleteButton = (
    <form action={deleteTicket.bind(null, ticket.id)}>
      <Button variant="outline" size="icon" className="cursor-pointer">
        <LucideTrash />
      </Button>
    </form>
  );

  const moreMenu = (
    <TicketMoreMenu
      ticket={ticket}
      trigger={
        <Button variant="outline" size="icon" className="cursor-pointer">
          <LucideMoreVertical />
        </Button>
      }
    />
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

        <CardFooter className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">{ticket.deadline}</p>
          <p className="text-sm text-muted-foreground">
            {toCurrencyFromcent(ticket.bounty)}
          </p>
        </CardFooter>
      </Card>

      <div className="flex flex-col gap-y-1">
        {isDetailed ? (
          <>
            {editButton}
            {deleteButton}
            {moreMenu}
          </>
        ) : (
          <>
            {detailButton}
            {editButton}
          </>
        )}
      </div>
    </div>
  );
};

export { TicketItem };
