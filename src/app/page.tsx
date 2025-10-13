import Link from "next/link";
import { ticketsPath } from "@/paths";

const HomePage = () => {
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
      <p>This is the main landing page of the application.</p>
      <Link href={ticketsPath()}>Go to Tickets Page</Link>
    </div>
  );
};

export default HomePage;
