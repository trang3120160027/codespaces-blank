import { initialTickets } from "@/data";
import { ticketsPath } from "@/paths";
import { ticketPath } from "@/paths";

import Link from "next/link";

const TicketsPage = () => {
  return (
    <div>
      <ul>
        {initialTickets.map((ticket) => (
          <li key={ticket.id}>
            <h2>{ticket.title}</h2>
            <Link
              href={ticketPath(ticket.id)}
              className="text-blue-500 hover:underline"
            >
              View Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TicketsPage;
