export const initialTickets = [
  {
    id: "1",
    title: "Issue with login",
    content: "Cannot log in with correct credentials.",
    status: "OPEN" as const,
  },
  {
    id: "2",
    title: "Page not loading",
    content: "The dashboard page is not loading properly.",
    status: "IN_PROGRESS" as const,
  },
  {
    id: "3",
    title: "Notification not working",
    content: "Users are not receiving notifications for new messages.",
    status: "CLOSED" as const,
  },
];
