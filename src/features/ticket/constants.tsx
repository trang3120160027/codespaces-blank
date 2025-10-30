import {
  LucideCircleCheckBig,
  LucideCircleDashed,
  LucideExternalLink,
} from "lucide-react";

export const TICKET_ICONS = {
  OPEN: <LucideExternalLink className="text-blue-500" />,
  IN_PROGRESS: <LucideCircleDashed className="text-yellow-500" />,
  CLOSED: <LucideCircleCheckBig className="text-green-500" />,
};

export const TICKET_STATUSES = {
  OPEN: "Open",
  IN_PROGRESS: "In Progress",
  CLOSED: "Closed",
};
