import Link from "next/link";
import { ticketsPath } from "@/paths";
import { Heading } from "@/components/heading";

const HomePage = () => {
  return (
    <div className="flex flex-col flex-1 gap-y-8">
      <Heading
        title="Welcome to the Home Page"
        description="This is the main landing page of the application."
      />

      <div className="flex flex-col flex-1 items-center">
        <Link href={ticketsPath()}>Go to Tickets Page</Link>
      </div>
    </div>
  );
};

export default HomePage;
