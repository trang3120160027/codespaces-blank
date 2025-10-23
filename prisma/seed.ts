import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

const tickets = [
  {
    title: "Ticket 1",
    content: "This is the first ticket.",
    status: "OPEN" as const,
    deadline: new Date().toISOString().split('T')[0],
    bounty: 100,
  },
  {
    title: "Ticket 2",
    content: "This is the second ticket.",
    status: "IN_PROGRESS" as const,
    deadline: new Date().toISOString().split('T')[0],
    bounty: 200,
  },
  {
    title: "Ticket 3",
    content: "This is the third ticket.",
    status: "CLOSED" as const,
    deadline: new Date().toISOString().split('T')[0], 
    bounty: 300,
  },
];

const seed = async () => {
  const t0 = performance.now();
  console.log("Seeding database...");

  await prisma.ticket.deleteMany({});

  await prisma.ticket.createMany({
    data: tickets,
  });

  const t1 = performance.now();
  console.log(`Seeding completed in ${(t1 - t0).toFixed(2)} ms`);
};

seed();
