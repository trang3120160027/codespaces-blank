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
